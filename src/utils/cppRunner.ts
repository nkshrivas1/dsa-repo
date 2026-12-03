export interface CppRunResult {
  success: boolean;
  output: string;
  error?: string;
  durationMs: number;
}

class CppPriorityQueue {
  private data: unknown[] = [];
  private isMin: boolean;
  constructor(isMin = false) {
    this.isMin = isMin;
  }
  private cmp(a: unknown, b: unknown): number {
    if (Array.isArray(a) && Array.isArray(b)) {
      const len = Math.min(a.length, b.length);
      for (let i = 0; i < len; i++) {
        if (a[i] !== b[i]) return a[i] < b[i] ? -1 : 1;
      }
      return 0;
    }
    return (a as number) < (b as number) ? -1 : (a as number) > (b as number) ? 1 : 0;
  }
  push(v: unknown) {
    this.data.push(v);
    this.data.sort((a, b) => (this.isMin ? this.cmp(a, b) : -this.cmp(a, b)));
  }
  pop() {
    this.data.shift();
  }
  top() {
    return this.data[0];
  }
  empty() {
    return this.data.length === 0;
  }
  size() {
    return this.data.length;
  }
  get length() {
    return this.data.length;
  }
}

class CppContainer {
  private items: unknown[] = [];
  push(v: unknown) {
    this.items.push(v);
  }
  push_back(v: unknown) {
    this.items.push(v);
  }
  push_front(v: unknown) {
    this.items.unshift(v);
  }
  pop() {
    this.items.pop();
  }
  pop_back() {
    this.items.pop();
  }
  pop_front() {
    this.items.shift();
  }
  top() {
    return this.items[this.items.length - 1];
  }
  front() {
    return this.items[0];
  }
  back() {
    return this.items[this.items.length - 1];
  }
  empty() {
    return this.items.length === 0;
  }
  size() {
    return this.items.length;
  }
  get length() {
    return this.items.length;
  }
}

class CppQueue {
  private items: unknown[] = [];
  push(v: unknown) {
    this.items.push(v);
  }
  pop() {
    this.items.shift();
  }
  front() {
    return this.items[0];
  }
  back() {
    return this.items[this.items.length - 1];
  }
  empty() {
    return this.items.length === 0;
  }
  size() {
    return this.items.length;
  }
  get length() {
    return this.items.length;
  }
}

function makeVec(size: number, fill: unknown = 0): unknown[] {
  return Array.from({ length: Math.max(0, size) }, () =>
    typeof fill === 'function' ? (fill as () => unknown)() : Array.isArray(fill) ? [] : fill
  );
}

function extractStringsAndStripComments(src: string): { code: string; strings: string[] } {
  const strings: string[] = [];
  let out = '';
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (ch === '/' && src[i + 1] === '/') {
      while (i < src.length && src[i] !== '\n') i++;
      continue;
    }
    if (ch === '/' && src[i + 1] === '*') {
      i += 2;
      while (i < src.length && !(src[i] === '*' && src[i + 1] === '/')) i++;
      i += 2;
      continue;
    }
    if (ch === '"' || ch === "'") {
      const quote = ch;
      let lit = ch;
      i++;
      while (i < src.length) {
        if (src[i] === '\\' && i + 1 < src.length) {
          lit += src[i] + src[i + 1];
          i += 2;
        } else if (src[i] === quote) {
          lit += quote;
          i++;
          break;
        } else {
          lit += src[i++];
        }
      }
      const idx = strings.length;
      strings.push(lit);
      out += `__STR_${idx}__`;
      continue;
    }
    out += ch;
    i++;
  }
  return { code: out, strings };
}

function restoreStrings(code: string, strings: string[]): string {
  return code.replace(/__STR_(\d+)__/g, (_, idx) => strings[Number(idx)]);
}

function findMatching(src: string, openIdx: number, openChar: string, closeChar: string): number {
  let depth = 0;
  for (let i = openIdx; i < src.length; i++) {
    if (src[i] === openChar) depth++;
    else if (src[i] === closeChar) {
      depth--;
      if (depth === 0) return i;
    }
  }
  return src.length - 1;
}

function splitTopLevelCommas(str: string): string[] {
  const parts: string[] = [];
  let cur = '';
  let paren = 0;
  let angle = 0;
  let bracket = 0;
  for (const ch of str) {
    if (ch === '(') paren++;
    else if (ch === ')') paren--;
    else if (ch === '<') angle++;
    else if (ch === '>') angle = Math.max(0, angle - 1);
    else if (ch === '[') bracket++;
    else if (ch === ']') bracket--;
    if (ch === ',' && paren === 0 && angle === 0 && bracket === 0) {
      if (cur.trim()) parts.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function transformStructOrClass(bodySrc: string, name: string): string {
  let body = bodySrc.replace(/\b(public|private|protected)\s*:/g, '');
  const ctorRegex = new RegExp(`\\b${name}\\s*\\(([^)]*)\\)\\s*(?::([^{]*))?\\{`);
  let ctorCode = '';
  const ctorMatch = body.match(ctorRegex);
  if (ctorMatch && ctorMatch.index !== undefined) {
    const openBrace = body.indexOf('{', ctorMatch.index);
    const closeBrace = findMatching(body, openBrace, '{', '}');
    const inner = body.slice(openBrace + 1, closeBrace);
    const params = (ctorMatch[1] ?? '')
      .split(',')
      .map((p) => p.trim().split(/\s+/).pop()?.replace(/[&*]/g, '') ?? '')
      .filter(Boolean)
      .join(', ');
    const inits = (ctorMatch[2] ?? '')
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
      .map((item) => {
        const im = item.match(/^(\w+)\s*\((.+)\)$/);
        return im ? `this.${im[1]} = ${im[2]};` : '';
      })
      .join(' ');
    ctorCode = `constructor(${params}) {\n    this.__initFields();\n    ${inits}\n    ${inner}\n  }`;
    body = body.slice(0, ctorMatch.index) + body.slice(closeBrace + 1);
  }

  const fields: string[] = [];
  let methods = '';
  let pos = 0;
  while (pos < body.length) {
    while (pos < body.length && /\s/.test(body[pos])) pos++;
    if (pos >= body.length) break;
    const nextSemi = body.indexOf(';', pos);
    const nextBrace = body.indexOf('{', pos);
    if (nextBrace !== -1 && (nextSemi === -1 || nextBrace < nextSemi)) {
      const sig = body.slice(pos, nextBrace).trim();
      const close = findMatching(body, nextBrace, '{', '}');
      const mBody = body.slice(nextBrace + 1, close);
      const mMatch = sig.match(/^(?:[\w:<>,*\s&]+)\s+(\w+)\s*\(([^)]*)\)$/);
      if (mMatch) {
        const mName = mMatch[1];
        const mParams = splitTopLevelCommas(mMatch[2])
          .map((p) => p.split(/\s+/).pop()?.replace(/[&*]/g, '') ?? '')
          .filter(Boolean)
          .join(', ');
        methods += `\n  ${mName}(${mParams}) {\n${mBody}\n  }`;
      }
      pos = close + 1;
    } else if (nextSemi !== -1) {
      const decl = body.slice(pos, nextSemi).trim();
      if (decl) fields.push(decl);
      pos = nextSemi + 1;
    } else {
      break;
    }
  }

  const initLines: string[] = [];
  const fieldNames: string[] = [];
  fields.forEach((f) => {
    const vecMatch = f.match(/^vector<list<int>>\s+(\w+)/);
    if (vecMatch) {
      fieldNames.push(vecMatch[1]);
      initLines.push(`this.${vecMatch[1]} = [];`);
      return;
    }
    const clean = f.replace(/^(?:(?:int|bool|char|string|double|float|auto|void)\s+\*?\s*|\w+\s*\*+\s*)/, '');
    splitTopLevelCommas(clean).forEach((part) => {
      const p = part.replace(/^\*+/, '').trim();
      const arrM = p.match(/^(\w+)\[(\d+)\]$/);
      const eqM = p.match(/^(\w+)\s*=\s*(.+)$/);
      if (arrM) {
        fieldNames.push(arrM[1]);
        initLines.push(`this.${arrM[1]} = new Array(${arrM[2]}).fill(0);`);
      } else if (eqM) {
        fieldNames.push(eqM[1]);
        initLines.push(`this.${eqM[1]} = ${eqM[2]};`);
      } else if (/^\w+$/.test(p)) {
        fieldNames.push(p);
        initLines.push(`this.${p} = null;`);
      }
    });
  });

  if (fieldNames.length > 0) {
    const fPattern = new RegExp(`(?<!\\.)\\b(${fieldNames.join('|')})\\b(?!\\s*\\()`, 'g');
    methods = methods.replace(fPattern, (match, _fname, offset, full) => {
      const before = full.slice(Math.max(0, offset - 5), offset);
      if (before.endsWith('this.')) return match;
      return `this.${match}`;
    });
    ctorCode = ctorCode.replace(/this\.buckets = size;/g, 'this.buckets = makeVec(size, () => []);');
  }

  const defaultCtor = ctorCode || `constructor() { this.__initFields(); }`;
  return `class ${name} {\n  __initFields() { ${initLines.join(' ')} }\n  ${defaultCtor}\n  ${methods}\n}`;
}

/**
 * Replaces STL type declarations (`vector<...> name...`, `priority_queue<...> name...`) cleanly even with nested angle brackets.
 */
function replaceStlDeclarations(src: string): string {
  let out = src;

  // Replace priority_queue<...> name;
  let safety = 0;
  while (/\bpriority_queue\s*</.test(out) && safety++ < 20) {
    const m = out.match(/\bpriority_queue\s*</);
    if (!m || m.index === undefined) break;
    const openAngle = out.indexOf('<', m.index);
    const closeAngle = findMatching(out, openAngle, '<', '>');
    const typeInside = out.slice(openAngle + 1, closeAngle);
    const isMin = typeInside.includes('greater');
    const rest = out.slice(closeAngle + 1);
    const nameM = rest.match(/^\s*(\w+)\s*;/);
    if (!nameM) break;
    out =
      out.slice(0, m.index) +
      `let ${nameM[1]} = new CppPriorityQueue(${isMin});` +
      rest.slice(nameM[0].length);
  }

  // Replace stack<...> / deque<...> / queue<...>
  out = out.replace(/\b(?:stack|deque)<[^>]+>\s+(\w+)\s*;/g, 'let $1 = new CppContainer();');
  out = out.replace(/\bqueue<[^>]+>\s+(\w+)\s*;/g, 'let $1 = new CppQueue();');
  out = out.replace(/\bistringstream\s+(\w+)\s*\(([^)]+)\)\s*;/g, 'let $1 = new CppStringStream($2);');

  // Replace vector<...> declarations cleanly with nested angle brackets
  safety = 0;
  while (/\bvector\s*</.test(out) && safety++ < 40) {
    const m = out.match(/\bvector\s*</);
    if (!m || m.index === undefined) break;
    // Skip if inside function parameter list (preceded by `,` or `(` without `;`) or `const vector`
    const lineStart = out.lastIndexOf('\n', m.index) + 1;
    const linePrefix = out.slice(lineStart, m.index);
    const openAngle = out.indexOf('<', m.index);
    const closeAngle = findMatching(out, openAngle, '<', '>');
    const innerType = out.slice(openAngle + 1, closeAngle);
    const isNestedVec = innerType.includes('vector') || innerType.includes('list');
    const rest = out.slice(closeAngle + 1);

    // Check if it's a function parameter or return type rather than a variable declaration
    if (/\bfunction\b/.test(linePrefix) || /^\s*[&*]/.test(rest)) {
      out = out.slice(0, m.index) + '__VEC_TYPE__' + rest;
      continue;
    }

    const nameM = rest.match(/^\s*(\w+)\s*/);
    if (!nameM) {
      out = out.slice(0, m.index) + '__VEC_TYPE__' + rest;
      continue;
    }
    const varName = nameM[1];
    const afterName = rest.slice(nameM[0].length);

    if (afterName.startsWith('=') && afterName.slice(1).trimStart().startsWith('{')) {
      const bOpen = closeAngle + 1 + rest.indexOf('{', nameM[0].length);
      const bClose = findMatching(out, bOpen, '{', '}');
      let arrInit = out.slice(bOpen + 1, bClose);
      if (innerType.includes('vector') || innerType.includes('pair') || innerType.includes('tuple')) {
        arrInit = arrInit.replace(/\{/g, '[').replace(/\}/g, ']');
      }
      const semiIdx = out[bClose + 1] === ';' ? bClose + 2 : bClose + 1;
      out = out.slice(0, m.index) + `let ${varName} = [${arrInit}];` + out.slice(semiIdx);
    } else if (afterName.startsWith('(')) {
      const pOpenRel = rest.indexOf('(', nameM[0].length);
      const pOpenAbs = closeAngle + 1 + pOpenRel;
      const pCloseAbs = findMatching(out, pOpenAbs, '(', ')');
      const args = splitTopLevelCommas(out.slice(pOpenAbs + 1, pCloseAbs));
      const semiIdx = out[pCloseAbs + 1] === ';' ? pCloseAbs + 2 : pCloseAbs + 1;
      if (args.length >= 2) {
        out =
          out.slice(0, m.index) +
          `let ${varName} = makeVec(${args[0]}, ${args[1]});` +
          out.slice(semiIdx);
      } else if (args.length === 1) {
        const fill = isNestedVec ? '() => []' : '0';
        out =
          out.slice(0, m.index) +
          `let ${varName} = makeVec(${args[0]}, ${fill});` +
          out.slice(semiIdx);
      } else {
        out = out.slice(0, m.index) + `let ${varName} = [];` + out.slice(semiIdx);
      }
    } else if (afterName.startsWith(';')) {
      const semiAbs = closeAngle + 1 + rest.indexOf(';', nameM[0].length) + 1;
      out = out.slice(0, m.index) + `let ${varName} = [];` + out.slice(semiAbs);
    } else {
      out = out.slice(0, m.index) + '__VEC_TYPE__' + rest;
    }
  }

  return out;
}

function replaceSwapCalls(src: string): string {
  let out = src;
  let safety = 0;
  while (/\bswap\s*\(/.test(out) && safety++ < 40) {
    const m = out.match(/\bswap\s*\(/);
    if (!m || m.index === undefined) break;
    const openP = out.indexOf('(', m.index);
    const closeP = findMatching(out, openP, '(', ')');
    const args = splitTopLevelCommas(out.slice(openP + 1, closeP));
    if (args.length !== 2) break;
    const [a, b] = args;
    let rep: string;
    const incMatch = a.match(/^(\w+)\[\s*\+\+(\w+)\s*\]$/);
    if (incMatch) {
      const arr = incMatch[1];
      const idxVar = incMatch[2];
      rep = `(() => { ++${idxVar}; const __t = ${arr}[${idxVar}]; ${arr}[${idxVar}] = ${b}; ${b} = __t; })()`;
    } else {
      rep = `[${a}, ${b}] = [${b}, ${a}]`;
    }
    out = out.slice(0, m.index) + rep + out.slice(closeP + 1);
  }
  return out;
}

function injectLoopGuards(src: string): string {
  let out = src;
  let idx = 0;
  while (idx < out.length) {
    const sub = out.slice(idx);
    const m = sub.match(/\b(for|while)\s*\(/);
    if (!m || m.index === undefined) break;
    const kwStart = idx + m.index;
    const openP = out.indexOf('(', kwStart);
    const closeP = findMatching(out, openP, '(', ')');
    // Check if next non-space char is `{`
    let after = closeP + 1;
    while (after < out.length && /\s/.test(out[after])) after++;
    if (out[after] === '{') {
      out = out.slice(0, after + 1) + ' __tick();' + out.slice(after + 1);
      idx = after + 12;
    } else {
      idx = closeP + 1;
    }
  }
  return out;
}

function preprocessClassInstantiations(rawCode: string): string {
  const classes = ['ArrayStack', 'Stack', 'CircularQueue', 'Queue', 'ChainedHash'];
  let out = rawCode;
  classes.forEach((cls) => {
    const withArgs = new RegExp(`\\b${cls}\\s+(\\w+)\\s*\\(([^)]+)\\)\\s*;`, 'g');
    out = out.replace(withArgs, `let $1 = new ${cls}($2);`);
    const noArgs = new RegExp(`\\b${cls}\\s+(\\w+)\\s*;`, 'g');
    out = out.replace(noArgs, `let $1 = new ${cls}();`);
  });
  return out;
}

function transpileCppToJs(rawCode: string): string {
  let src = rawCode
    .replace(/^\s*#include\s+[<"][^>"]+[>"].*$/gm, '')
    .replace(/^\s*using\s+namespace\s+std\s*;\s*$/gm, '');

  const { code: noComments, strings } = extractStringsAndStripComments(src);
  src = noComments;
  src = src.replace(/\bnullptr\b/g, 'null').replace(/\bNULL\b/g, 'null');

  // Transform struct/class definitions first using placeholders to avoid re-matching generated `class`
  const classDefs: string[] = [];
  let safety = 0;
  while (/\b(struct|class)\s+(\w+)\s*\{/.test(src) && safety++ < 20) {
    const match = src.match(/\b(struct|class)\s+(\w+)\s*\{/);
    if (!match || match.index === undefined) break;
    const openBrace = src.indexOf('{', match.index);
    const closeBrace = findMatching(src, openBrace, '{', '}');
    const afterSemi = src[closeBrace + 1] === ';' ? closeBrace + 2 : closeBrace + 1;
    const body = src.slice(openBrace + 1, closeBrace);
    const idx = classDefs.length;
    classDefs.push(transformStructOrClass(body, match[2]));
    src = src.slice(0, match.index) + `__CLASS_DEF_${idx}__` + src.slice(afterSemi);
  }
  src = src.replace(/__CLASS_DEF_(\d+)__/g, (_, i) => classDefs[Number(i)]);

  src = src.replace(/->/g, '.');

  // Transform top-level function definitions BEFORE STL declaration erasure
  src = src.replace(
    /^(\s*)(?:const\s+)?(?:vector<[^>]+>|[\w:*&<>]+)\s+(\w+)\s*\(([^)]*)\)\s*\{/gm,
    (full, indent, fnName, paramsRaw) => {
      if (fnName === 'if' || fnName === 'for' || fnName === 'while' || fnName === 'switch') return full;
      const params = splitTopLevelCommas(paramsRaw).map((p) => {
        const clean = p.replace(/^const\s+/, '').trim();
        const tokens = clean.split(/\s+/);
        const rawName = tokens[tokens.length - 1] ?? '';
        return rawName.replace(/^[&*]+/, '').replace(/\[\]$/, '');
      });
      return `${indent}function ${fnName}(${params.join(', ')}) {`;
    }
  );

  // Pair/tuple literal {a, b} inside push / push_back -> [a, b]
  src = src.replace(/\.push\(\s*\{([^}]+)\}\s*\)/g, '.push([$1])');
  src = src.replace(/\.push_back\(\s*\{([^}]+)\}\s*\)/g, '.push([$1])');
  src = src.replace(/\.push_back\(/g, '.push(');
  src = src.replace(/(\b[A-Za-z_]\w*(?:\.\w+|\[[^\]]+\])*)\.back\(\)/g, '__back($1)');
  src = src.replace(/(\b[A-Za-z_]\w*(?:\.\w+|\[[^\]]+\])*)\.pop_back\(\)/g, '__popBack($1)');
  src = src.replace(/\.first\b/g, '[0]').replace(/\.second\b/g, '[1]');

  // STL declarations
  src = replaceStlDeclarations(src);

  // C-style arrays
  src = src.replace(
    /\b(?:int|bool|char|double|float|long)\s+(\w+)\s*\[[^\]]*\]\s*=\s*\{([^}]*)\}\s*;/g,
    'let $1 = [$2];'
  );
  src = src.replace(
    /\b(?:int|bool|char|double|float|long)\s+(\w+)\s*\[(\d+)\]\s*;/g,
    'let $1 = new Array($2).fill(0);'
  );

  // auto [a, b] and auto x
  src = src.replace(/\bauto\s*\[([^\]]+)\]/g, 'let [$1]');
  src = src.replace(/\bauto\b/g, 'let');

  // Range-based for loops
  src = src.replace(
    /\bfor\s*\(\s*(?:const\s+)?(?:int|char|auto|let|string)\s+(\[[^\]]+\]|\w+)\s*:\s*\{([^}]+)\}\s*\)/g,
    'for (let $1 of [$2])'
  );
  src = src.replace(
    /\bfor\s*\(\s*(?:const\s+)?(?:int|char|auto|let|string)\s+(\[[^\]]+\]|\w+)\s*:\s*([^)]+)\)/g,
    'for (let $1 of $2)'
  );

  // Remaining braced initializer lists in function arguments / return / assignment (e.g. mergeSorted({5, 14}, {9, 18}))
  for (let pass = 0; pass < 3; pass++) {
    src = src.replace(/([(,=[\]]|\breturn)\s*\{([^{};]+)\}/g, '$1 [$2]');
  }

  // Uninitialized `string s;` -> `let s = "";` and `int a, b;` -> `let a = 0, b = 0;`
  src = src.replace(/\bstring\s+(\w+)\s*;/g, 'let $1 = "";');
  src = src.replace(/\bstring\s+(\w+)\s*,/g, 'let $1 = "",');

  // Scalar / pointer declarations (NEVER match after `class ` or `new `!)
  src = src.replace(
    /(?<!\bclass\s+|\bnew\s+)\b(?:const\s+)?(?:int|long(?:\s+long)?|bool|char|double|float|string|Node\*?|DNode\*?|TreeNode\*?|ArrayStack|Stack|CircularQueue|Queue|ChainedHash)\s+/g,
    'let '
  );
  src = src.replace(/\blet\s+\*(\w+)/g, 'let $1').replace(/,\s*\*(\w+)/g, ', $1');

  // Casts & swap
  src = src.replace(
    /\(\s*int\s*\)\s*(\([^)]*\)|[A-Za-z_]\w*(?:\([^)]*\)|\.\w+(?:\([^)]*\))?|\[[^\]]+\])*)/g,
    'Math.trunc($1)'
  );
  src = replaceSwapCalls(src);

  // char('A' + expr)
  src = src.replace(/\bchar\s*\(\s*__STR_(\d+)__\s*\+\s*([^)]+)\)/g, (_, sIdx, expr) => {
    const ch = strings[Number(sIdx)].slice(1, -1);
    return `String.fromCharCode(${ch.charCodeAt(0)} + (${expr}))`;
  });

  // Address-of &arr[i]
  src = src.replace(/&(\w+)\[([^\]]+)\]/g, (_, _arr, idx) => `"0x" + (0x1000 + (${idx}) * 4).toString(16)`);

  // vector.assign(size, val)
  src = src.replace(/(\w+)\.assign\(([^,]+),\s*([^)]+)\)/g, '$1.length = 0; $1.push(...makeVec($2, $3))');

  // cout & cin
  src = src.replace(/\bcout\s*<<\s*([\s\S]*?);/g, (_, chain) => {
    const parts = chain.split('<<').map((p: string) => p.trim());
    const mapped = parts.map((p: string) => (p === 'endl' ? '"\\n"' : `(${p})`));
    return `__cout(${mapped.join(', ')});`;
  });
  src = src.replace(/\bcin\s*>>\s*([^;]+);/g, (_, chain) => {
    const vars = chain.split('>>').map((v: string) => v.trim());
    return vars.map((v: string) => `${v} = __cinNext(${v});`).join(' ');
  });
  src = src.replace(/\bwhile\s*\(\s*(\w+)\s*>>\s*(\w+)\s*\)/g, 'while (($2 = $1.next()) !== null)');

  // .size() / .empty()
  src = src.replace(/\.size\(\)/g, '.length');
  src = src.replace(/(\b[A-Za-z_]\w*(?:\.\w+|\[[^\]]+\])*)\.empty\(\)/g, '($1.length === 0)');

  // Safe integer division preserving preceding `*` chain without swallowing enclosing `]`
  const termPattern = '(?:[\\w.]+\\[[^\\]]*\\]|[\\w.]+|\\([^()]*\\))';
  const divRegex = new RegExp(
    `(${termPattern}(?:\\s*\\*\\s*${termPattern})*)\\s*\\/\\s*(${termPattern})`,
    'g'
  );
  src = src.replace(divRegex, 'Math.trunc(($1) / ($2))');

  // Balanced loop guards
  src = injectLoopGuards(src);

  return restoreStrings(src, strings);
}

function patchPassByRef(jsCode: string): string {
  let code = jsCode;
  if (code.includes('function insertAt(')) {
    code = code.replace('function insertAt(arr, n, cap, pos, val) {', 'function insertAt(arr, nRef, cap, pos, val) { let n = nRef.v;');
    code = code.replace(/n\+\+;/g, 'nRef.v = ++n;');
    code = code.replace(/insertAt\(arr,\s*n,/g, 'insertAt(arr, { get v(){return n;}, set v(x){n=x;} },');
  }
  if (code.includes('function deleteAt(')) {
    code = code.replace('function deleteAt(arr, n, pos) {', 'function deleteAt(arr, nRef, pos) { let n = nRef.v;');
    code = code.replace(/n--;/g, 'nRef.v = --n;');
    code = code.replace(/deleteAt\(arr,\s*n,/g, 'deleteAt(arr, { get v(){return n;}, set v(x){n=x;} },');
  }
  if (code.includes('function insertAtPos(')) {
    code = code
      .replace('function insertAtPos(head, pos, val) {', 'function insertAtPos(headRef, pos, val) { let head = headRef.v;')
      .replace(/head = newNode;/g, 'headRef.v = head = newNode;')
      .replace(/insertAtPos\(head,/g, 'insertAtPos({ get v(){return head;}, set v(x){head=x;} },');
  }
  if (code.includes('function deleteAtPos(')) {
    code = code
      .replace('function deleteAtPos(head, pos) {', 'function deleteAtPos(headRef, pos) { let head = headRef.v;')
      .replace(/head = head\.next;/g, 'headRef.v = head = head.next;')
      .replace(/deleteAtPos\(h,/g, 'deleteAtPos({ get v(){return h;}, set v(x){h=x;} },')
      .replace(/deleteAtPos\(head,/g, 'deleteAtPos({ get v(){return head;}, set v(x){head=x;} },');
  }
  code = code.replace(/\bdelete\s+\w+\s*;/g, '');
  return code;
}

export function runCppInBrowser(rawCode: string, stdin = ''): CppRunResult {
  const start = performance.now();
  try {
    const pre = preprocessClassInstantiations(rawCode);
    let js = transpileCppToJs(pre);
    js = patchPassByRef(js);

    const tokens = stdin.trim() ? stdin.trim().split(/\s+/) : [];
    let tokIdx = 0;
    const stdoutChunks: string[] = [];
    let ticks = 0;

    const __tick = () => {
      if (++ticks > 50000) {
        throw new Error('Execution limit exceeded (> 50,000 loop steps). Check for infinite loops.');
      }
    };

    const __cout = (...args: unknown[]) => {
      for (const a of args) {
        if (a === undefined || a === null) stdoutChunks.push('0');
        else if (typeof a === 'boolean') stdoutChunks.push(a ? '1' : '0');
        else stdoutChunks.push(String(a));
      }
    };

    const __cinNext = (currentVal: unknown) => {
      if (tokIdx >= tokens.length) return typeof currentVal === 'number' ? 0 : '';
      const tok = tokens[tokIdx++];
      if (typeof currentVal === 'number' || !Number.isNaN(Number(tok))) {
        return Number(tok);
      }
      return tok;
    };

    class CppStringStream {
      private parts: string[];
      private idx = 0;
      constructor(s: string) {
        this.parts = String(s).trim().split(/\s+/).filter(Boolean);
      }
      next(): string | null {
        return this.idx < this.parts.length ? this.parts[this.idx++] : null;
      }
    }

    const isdigit = (ch: string) => /^[0-9]$/.test(String(ch)[0] ?? '');
    const isalnum = (ch: string) => /^[A-Za-z0-9]$/.test(String(ch)[0] ?? '');
    const stoi = (s: string) => parseInt(s, 10);
    const min = Math.min;
    const max = Math.max;
    const __back = (c: unknown) => {
      if (c && typeof (c as { back?: () => unknown }).back === 'function') {
        return (c as { back: () => unknown }).back();
      }
      const arr = c as unknown[];
      return arr[arr.length - 1];
    };
    const __popBack = (c: unknown) => {
      if (c && typeof (c as { pop_back?: () => unknown }).pop_back === 'function') {
        return (c as { pop_back: () => unknown }).pop_back();
      }
      return (c as unknown[]).pop();
    };

    const runnerBody = `
      "use strict";
      ${js}
      if (typeof main === 'function') {
        return main();
      }
      return 0;
    `;

    const fn = new Function(
      '__cout',
      '__cinNext',
      '__tick',
      'CppContainer',
      'CppQueue',
      'CppPriorityQueue',
      'CppStringStream',
      'makeVec',
      'isdigit',
      'isalnum',
      'stoi',
      'min',
      'max',
      '__back',
      '__popBack',
      runnerBody
    );

    fn(
      __cout,
      __cinNext,
      __tick,
      CppContainer,
      CppQueue,
      CppPriorityQueue,
      CppStringStream,
      makeVec,
      isdigit,
      isalnum,
      stoi,
      min,
      max,
      __back,
      __popBack
    );

    const output = stdoutChunks.join('').trimEnd();
    return {
      success: true,
      output: output || '(Program exited with code 0 and no stdout output)',
      durationMs: Math.max(1, Math.round(performance.now() - start)),
    };
  } catch (err) {
    return {
      success: false,
      output: '',
      error: err instanceof Error ? err.message : String(err),
      durationMs: Math.max(1, Math.round(performance.now() - start)),
    };
  }
}
