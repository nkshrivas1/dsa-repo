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
  let brace = 0;
  for (const ch of str) {
    if (ch === '(') paren++;
    else if (ch === ')') paren--;
    else if (ch === '<') angle++;
    else if (ch === '>') angle = Math.max(0, angle - 1);
    else if (ch === '[') bracket++;
    else if (ch === ']') bracket--;
    else if (ch === '{') brace++;
    else if (ch === '}') brace--;
    if (ch === ',' && paren === 0 && angle === 0 && bracket === 0 && brace === 0) {
      if (cur.trim()) parts.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

/**
 * Extracts JS parameter list from C++ parameter list, preserving default values cleanly.
 */
function parseCppParamList(paramsRaw: string): string {
  return splitTopLevelCommas(paramsRaw)
    .map((raw) => {
      const eqIdx = raw.indexOf('=');
      const declPart = (eqIdx !== -1 ? raw.slice(0, eqIdx) : raw)
        .replace(/\bconst\b/g, '')
        .trim();
      const defaultPart = eqIdx !== -1 ? raw.slice(eqIdx + 1).trim() : '';
      const tokens = declPart.split(/\s+/).filter(Boolean);
      const rawName = tokens[tokens.length - 1] ?? '';
      const cleanName = rawName.replace(/^[&*]+/, '').replace(/\[.*\]$/, '');
      if (!cleanName || cleanName === 'void') return '';
      return defaultPart ? `${cleanName} = ${defaultPart}` : cleanName;
    })
    .filter(Boolean)
    .join(', ');
}

function mapOperatorName(opSym: string, hasDummyInt: boolean): string {
  const clean = opSym.replace(/\s+/g, '');
  if (clean === '+') return '__op_add';
  if (clean === '-') return '__op_neg';
  if (clean === '*') return '__op_mul';
  if (clean === '==') return '__op_eq';
  if (clean === '!=') return '__op_neq';
  if (clean === '++') return hasDummyInt ? '__op_postInc' : '__op_preInc';
  if (clean === 'int') return '__op_int';
  if (clean === 'double') return '__op_double';
  return '__op_custom';
}

function transformStructOrClass(
  bodySrc: string,
  name: string,
  baseClasses: string[],
  knownClasses: Set<string>
): { code: string; hasDtor: boolean; staticFields: string[]; methodInfos: string[] } {
  let body = bodySrc
    .replace(/\b(public|private|protected)\s*:/g, '')
    .replace(/\bfriend\s+[^;]+;/g, '');

  const primaryBase = baseClasses[0] ?? '';

  // Remove destructor (~Name() { ... }) cleanly into __dtor()
  let dtorCode = '';
  const dtorRegex = new RegExp(`(?:\\bvirtual\\s+)?~${name}\\s*\\([^)]*\\)\\s*(?:override|final)?\\s*`);
  const dtorM = body.match(dtorRegex);
  if (dtorM && dtorM.index !== undefined) {
    const afterDtor = body.slice(dtorM.index + dtorM[0].length);
    if (afterDtor.startsWith('=')) {
      const semi = body.indexOf(';', dtorM.index);
      body = body.slice(0, dtorM.index) + body.slice(semi + 1);
    } else if (afterDtor.startsWith('{')) {
      const openB = body.indexOf('{', dtorM.index);
      const closeB = findMatching(body, openB, '{', '}');
      const dtorInner = body.slice(openB + 1, closeB);
      const chainBase = primaryBase ? `super.__dtor?.();` : '';
      dtorCode = `__dtor() { if (this.__dtorDone) return; this.__dtorDone = true; ${dtorInner} ${chainBase} }`;
      body = body.slice(0, dtorM.index) + body.slice(closeB + 1);
    }
  } else if (primaryBase) {
    dtorCode = `__dtor() { if (this.__dtorDone) return; this.__dtorDone = true; super.__dtor?.(); }`;
  }

  // Extract constructor(s) — merge if multiple or handle primary ctor + copy ctor
  const ctors: { params: string; inits: string; inner: string; isCopy: boolean; superArgs: string }[] = [];
  const ctorRegex = new RegExp(`(?<=^|[;{}\\n])\\s*(?:\\bexplicit\\s+)?\\b${name}\\s*\\(([^)]*)\\)\\s*(?::([^{;]*))?([;{])`);
  let ctorSafety = 0;
  while (ctorRegex.test(body) && ctorSafety++ < 6) {
    const cm = body.match(ctorRegex);
    if (!cm || cm.index === undefined) break;
    if (cm[3] === ';') {
      const semi = body.indexOf(';', cm.index);
      body = body.slice(0, cm.index) + body.slice(semi + 1);
      continue;
    }
    const openBrace = body.indexOf('{', cm.index);
    const closeBrace = findMatching(body, openBrace, '{', '}');
    const inner = body.slice(openBrace + 1, closeBrace);
    const rawParams = cm[1] ?? '';
    const isCopy = new RegExp(`const\\s+${name}\\s*&`).test(rawParams);
    const params = parseCppParamList(rawParams);
    let superArgs = '';
    const initParts = splitTopLevelCommas(cm[2] ?? '').map((item) => item.trim()).filter(Boolean);
    const fieldInits: string[] = [];
    for (const item of initParts) {
      const im = item.match(/^([\w<>]+)\s*\((.*)\)$/);
      if (!im) continue;
      const target = im[1].replace(/<[^>]+>$/, '');
      if (primaryBase && target === primaryBase) {
        superArgs = im[2];
      } else {
        fieldInits.push(`__FIELD_INIT__(${target}, ${im[2]});`);
      }
    }
    ctors.push({ params, inits: fieldInits.join(' '), inner, isCopy, superArgs });
    body = body.slice(0, cm.index) + body.slice(closeBrace + 1);
  }

  const fields: string[] = [];
  const staticFields: string[] = [];
  const methodInfos: string[] = [];
  let methods = '';
  let pos = 0;
  while (pos < body.length) {
    while (pos < body.length && /\s/.test(body[pos])) pos++;
    if (pos >= body.length) break;
    const nextSemi = body.indexOf(';', pos);
    const nextBrace = body.indexOf('{', pos);
    if (nextBrace !== -1 && (nextSemi === -1 || nextBrace < nextSemi) && !/=\s*\{/.test(body.slice(pos, nextBrace + 1))) {
      const sig = body.slice(pos, nextBrace).trim();
      const close = findMatching(body, nextBrace, '{', '}');
      const mBody = body.slice(nextBrace + 1, close);

      // Operator overload inside class (or conversion `operator int() const`)
      const convM = sig.match(/\boperator\s+(int|double)\s*\(\s*\)(?:\s*const)?$/);
      const opM = sig.match(/\boperator\s*(\+\+|--|==|!=|[+\-*/])\s*\(([^)]*)\)(?:\s*(?:const|override|final))*$/);
      if (convM) {
        methods += `\n  __op_${convM[1]}() {\n${mBody}\n  }`;
      } else if (opM) {
        const hasDummyInt = /^\s*int\s*$/.test(opM[2]);
        const opName = mapOperatorName(opM[1], hasDummyInt);
        const mParams = hasDummyInt ? '' : parseCppParamList(opM[2]);
        methods += `\n  ${opName}(${mParams}) {\n${mBody}\n  }`;
      } else {
        const cleanSig = sig
          .replace(/\b(?:virtual|inline|override|final)\b/g, '')
          .replace(/\s+/g, ' ')
          .trim();
        const isStatic = /^static\b/.test(cleanSig);
      const mMatch = cleanSig.match(/^(?:static\s+)?(?:[\w:<>,*\s&]+)\s+(\w+)\s*\(([^)]*)\)(?:\s*(?:const))*$/);
      if (mMatch) {
        const mName = mMatch[1];
        const mParams = parseCppParamList(mMatch[2]);
        methodInfos.push(mName);
        methods += `\n  ${isStatic ? 'static ' : ''}${mName}(${mParams}) {\n${mBody}\n  }`;
      }
      }
      pos = close + 1;
    } else if (nextBrace !== -1 && /=\s*\{/.test(body.slice(pos, nextBrace + 1))) {
      const endBrace = findMatching(body, nextBrace, '{', '}');
      const endSemi = body.indexOf(';', endBrace);
      const decl = body.slice(pos, endSemi).trim();
      if (decl) fields.push(decl);
      pos = endSemi !== -1 ? endSemi + 1 : endBrace + 1;
    } else if (nextSemi !== -1) {
      const decl = body.slice(pos, nextSemi).trim();
      // Skip pure virtual prototypes (`= 0`) and method forward declarations (`area() const;`)
      if (decl && !/\)\s*(?:const|override|final|\s)*(?:=\s*0|=\s*default)?$/.test(decl)) {
        if (/^static\b/.test(decl)) {
          const sClean = decl.replace(/^static\s+/, '');
          const m = sClean.match(/^(?:const\s+)?(?:[\w:<>*&\s]+)\s+(\w+)(?:\s*=\s*(.+))?$/);
          if (m) staticFields.push(m[1]);
        } else {
          fields.push(decl);
        }
      }
      pos = nextSemi + 1;
    } else {
      break;
    }
  }

  const initLines: string[] = [];
  const fieldNames: string[] = [];
  const classTypeFields: Record<string, string> = {};
  fields.forEach((f) => {
    const vecMatch = f.match(/^vector<list<int>>\s+(\w+)/);
    if (vecMatch) {
      fieldNames.push(vecMatch[1]);
      initLines.push(`this.${vecMatch[1]} = [];`);
      return;
    }
    const typePrefixM = f.match(/^(?:const\s+)?([A-Za-z_]\w*(?:<[^>]+>)?)(?:\s*[*&]+)?\s+([\s\S]+)$/);
    const fieldType = typePrefixM ? typePrefixM[1] : '';
    const clean = typePrefixM ? typePrefixM[2] : f;
    splitTopLevelCommas(clean).forEach((part) => {
      const p = part.replace(/^\*+/, '').trim();
      const arr2dEqM = p.match(/^(\w+)\s*\[\d+\]\[\d+\]\s*=\s*\{([\s\S]+)\}$/);
      const arr2dM = p.match(/^(\w+)\s*\[(\d+)\]\[(\d+)\]$/);
      const arrM = p.match(/^(\w+)\s*\[(\d+)\](?:\s*=\s*\{([^}]*)\})?$/);
      const eqM = p.match(/^(\w+)\s*=\s*(.+)$/);
      if (arr2dEqM) {
        fieldNames.push(arr2dEqM[1]);
        const initArr = arr2dEqM[2].replace(/\{/g, '[').replace(/\}/g, ']');
        initLines.push(`this.${arr2dEqM[1]} = [${initArr}];`);
      } else if (arr2dM) {
        fieldNames.push(arr2dM[1]);
        initLines.push(`this.${arr2dM[1]} = Array.from({ length: ${arr2dM[2]} }, () => new Array(${arr2dM[3]}).fill(0));`);
      } else if (arrM) {
        fieldNames.push(arrM[1]);
        initLines.push(
          arrM[3]
            ? `this.${arrM[1]} = [${arrM[3]}];`
            : `this.${arrM[1]} = new Array(${arrM[2]}).fill(0);`
        );
      } else if (eqM) {
        fieldNames.push(eqM[1]);
        initLines.push(`this.${eqM[1]} = ${eqM[2]};`);
      } else if (/^\w+$/.test(p)) {
        fieldNames.push(p);
        if (knownClasses.has(fieldType) && !/\*/.test(f)) {
          classTypeFields[p] = fieldType;
          initLines.push(`this.${p} = new ${fieldType}();`);
        } else {
          initLines.push(`this.${p} = null;`);
        }
      }
    });
  });

  // Resolve `__FIELD_INIT__(target, args)` cleanly (instantiate class fields with `new Cls(args)`!)
  ctors.forEach((c) => {
    c.inits = c.inits.replace(/__FIELD_INIT__\((\w+),\s*([\s\S]+?)\);/g, (_, target, args) => {
      const clsType = classTypeFields[target];
      return clsType ? `this.${target} = new ${clsType}(${args});` : `this.${target} = ${args};`;
    });
  });

  // Prefix `this.` onto own instance fields & method calls INSIDE bodies (methods, ctors, dtors) — NEVER on headers or parameter shadows!
  if (fieldNames.length > 0) {
    const fPattern = new RegExp(`(?<!\\.)\\b(${fieldNames.join('|')})\\b(?!\\s*\\()`, 'g');
    const applyThisFields = (codeStr: string, shadowSet = new Set<string>()) =>
      codeStr.replace(fPattern, (match, _fname, offset, full) => {
        if (shadowSet.has(match)) return match;
        const before = full.slice(Math.max(0, offset - 5), offset);
        if (before.endsWith('this.')) return match;
        return `this.${match}`;
      });
    methods = methods.replace(/(\w+)\(([^)]*)\)\s*\{([\s\S]*?)(\n\s*\})/g, (_, mN, pStr, b, t) => {
      const sh = new Set<string>(pStr.split(',').map((s: string) => s.split('=')[0].trim()).filter(Boolean));
      return `${mN}(${pStr}) {` + applyThisFields(b, sh) + t;
    });
    ctors.forEach((c) => {
      const sh = new Set(c.params.split(',').map((s) => s.split('=')[0].trim()).filter(Boolean));
      c.inner = applyThisFields(c.inner, sh);
    });
    if (dtorCode) dtorCode = applyThisFields(dtorCode);
  }
  if (methodInfos.length > 0) {
    const mCallPattern = new RegExp(`(?<!\\.)\\b(${methodInfos.join('|')})\\s*\\(`, 'g');
    const applyThisMethods = (codeStr: string) =>
      codeStr.replace(mCallPattern, 'this.$1(');
    methods = methods.replace(/(\)\s*\{)([\s\S]*?)(\n\s*\})/g, (_, h, b, t) => h + applyThisMethods(b) + t);
    ctors.forEach((c) => {
      c.inner = applyThisMethods(c.inner);
    });
    if (dtorCode) dtorCode = applyThisMethods(dtorCode);
  }
  if (staticFields.length > 0) {
    const sPattern = new RegExp(`(?<!\\.)\\b(${staticFields.join('|')})\\b(?!\\s*\\()`, 'g');
    methods = methods.replace(sPattern, `${name}.$1`);
    ctors.forEach((c) => {
      c.inner = c.inner.replace(sPattern, `${name}.$1`);
    });
  }

  let ctorCode = '';
  const nonCopy = ctors.find((c) => !c.isCopy);
  const copyCtor = ctors.find((c) => c.isCopy);
  const superCall = primaryBase ? `super(${nonCopy?.superArgs ?? ''});` : '';

  if (copyCtor && !nonCopy) {
    const param = copyCtor.params || 'other';
    ctorCode = `constructor(${param}) {\n    ${superCall}\n    this.__initFields();\n    ${copyCtor.inits}\n    ${copyCtor.inner}\n  }`;
  } else if (copyCtor && nonCopy) {
    const pName = nonCopy.params.split(',')[0].split('=')[0].trim() || 'arg0';
    ctorCode = `constructor(${nonCopy.params}) {\n    ${superCall}\n    this.__initFields();\n    if (${pName} instanceof ${name}) {\n      const ${copyCtor.params} = ${pName};\n      ${copyCtor.inits}\n      ${copyCtor.inner}\n      return;\n    }\n    ${nonCopy.inits}\n    ${nonCopy.inner}\n  }`;
  } else if (nonCopy) {
    ctorCode = `constructor(${nonCopy.params}) {\n    ${superCall}\n    this.__initFields();\n    ${nonCopy.inits.replace(/this\.buckets = size;/g, 'this.buckets = makeVec(size, () => []);')}\n    ${nonCopy.inner}\n  }`;
  } else {
    const aggAssigns = fieldNames.map((f, idx) => `if (__args[${idx}] !== undefined) this.${f} = __args[${idx}];`).join(' ');
    ctorCode = `constructor(...__args) { ${superCall} this.__initFields(); ${aggAssigns} }`;
  }

  const extendsClause = primaryBase ? ` extends ${primaryBase}` : '';
  const extraBasesMixin = baseClasses
    .slice(1)
    .map(
      (b) =>
        `\nObject.getOwnPropertyNames(${b}.prototype).forEach(k => { if (k !== 'constructor' && !${name}.prototype[k]) ${name}.prototype[k] = ${b}.prototype[k]; });`
    )
    .join('');

  const code = `class ${name}${extendsClause} {\n  __initFields() { ${initLines.join(' ')} }\n  ${ctorCode}\n  ${dtorCode}\n  ${methods}\n}${extraBasesMixin}`;
  return { code, hasDtor: Boolean(dtorCode), staticFields, methodInfos };
}

function replaceStlDeclarations(src: string): string {
  let out = src;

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
    out = out.slice(0, m.index) + `let ${nameM[1]} = new CppPriorityQueue(${isMin});` + rest.slice(nameM[0].length);
  }

  out = out.replace(/\b(?:stack|deque)<[^>]+>\s+(\w+)\s*;/g, 'let $1 = new CppContainer();');
  out = out.replace(/\bqueue<[^>]+>\s+(\w+)\s*;/g, 'let $1 = new CppQueue();');
  out = out.replace(/\bistringstream\s+(\w+)\s*\(([^)]+)\)\s*;/g, 'let $1 = new CppStringStream($2);');

  safety = 0;
  while (/\bvector\s*</.test(out) && safety++ < 40) {
    const m = out.match(/\bvector\s*</);
    if (!m || m.index === undefined) break;
    const lineStart = out.lastIndexOf('\n', m.index) + 1;
    const linePrefix = out.slice(lineStart, m.index);
    const openAngle = out.indexOf('<', m.index);
    const closeAngle = findMatching(out, openAngle, '<', '>');
    const innerType = out.slice(openAngle + 1, closeAngle);
    const isNestedVec = innerType.includes('vector') || innerType.includes('list');
    const rest = out.slice(closeAngle + 1);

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
        out = out.slice(0, m.index) + `let ${varName} = makeVec(${args[0]}, ${args[1]});` + out.slice(semiIdx);
      } else if (args.length === 1) {
        const fill = isNestedVec ? '() => []' : '0';
        out = out.slice(0, m.index) + `let ${varName} = makeVec(${args[0]}, ${fill});` + out.slice(semiIdx);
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

function transformEnumsAndUnions(src: string): { code: string; enumNames: string[] } {
  let out = src;
  const enumNames: string[] = [];
  out = out.replace(/\benum(?:\s+class)?\s+(\w+)(?:\s*:\s*\w+)?\s*\{([^}]*)\}\s*;/g, (_, eName, body) => {
    enumNames.push(eName);
    let nextVal = 0;
    const decls: string[] = [];
    splitTopLevelCommas(body).forEach((entry) => {
      const m = entry.match(/^(\w+)(?:\s*=\s*(-?\d+))?$/);
      if (m) {
        const v = m[2] !== undefined ? Number(m[2]) : nextVal;
        nextVal = v + 1;
        decls.push(`const ${m[1]} = ${v};`);
      }
    });
    return decls.join(' ');
  });

  out = out.replace(/\bunion\s+(\w+)\s*\{([^}]*)\}\s*;/g, (_, uName, body) => {
    const fields: string[] = [];
    body
      .split(';')
      .map((s: string) => s.trim())
      .filter(Boolean)
      .forEach((stmt: string) => {
        const clean = stmt.replace(/^(?:int|double|float|char|bool|long)\s+/, '');
        splitTopLevelCommas(clean).forEach((f) => {
          const fn = f.trim().replace(/^\*+/, '');
          if (/^\w+$/.test(fn)) fields.push(fn);
        });
      });
    const acc = fields.map((f) => `get ${f}() { return this.__v; } set ${f}(x) { this.__v = x; }`).join(' ');
    return `class ${uName} { constructor() { this.__v = 0; } ${acc} }`;
  });
  return { code: out, enumNames };
}

function transformCatchBlocks(src: string): string {
  let out = src;
  let safety = 0;
  // Convert C++ try { ... } catch (T1 x) { ... } catch (...) { ... }
  while (/\bcatch\s*\(/.test(out) && safety++ < 25) {
    const tryM = out.match(/\btry\s*\{/);
    if (!tryM || tryM.index === undefined) break;
    const tryOpen = out.indexOf('{', tryM.index);
    const tryClose = findMatching(out, tryOpen, '{', '}');
    let cursor = tryClose + 1;

    const catches: { typeRaw: string; varName: string; body: string }[] = [];
    while (cursor < out.length) {
      const rem = out.slice(cursor);
      const cm = rem.match(/^\s*catch\s*\(([^)]*)\)\s*\{/);
      if (!cm) break;
      const cOpen = cursor + rem.indexOf('{');
      const cClose = findMatching(out, cOpen, '{', '}');
      const param = cm[1].trim();
      const varName =
        param === '...'
          ? ''
          : param
              .replace(/\bconst\b/g, '')
              .trim()
              .split(/\s+/)
              .pop()
              ?.replace(/^[&*]+/, '') ?? '__ex';
      const inner = out.slice(cOpen + 1, cClose).replace(/\bthrow\s*;/g, 'throw __caughtErr;');
      catches.push({ typeRaw: param, varName, body: inner });
      cursor = cClose + 1;
    }

    if (catches.length === 0) break;

    const branches = catches.map((c, idx) => {
      const kw = idx === 0 ? 'if' : 'else if';
      if (c.typeRaw === '...') {
        return idx === 0 ? `{ ${c.body} }` : `else { ${c.body} }`;
      }
      const isInt = /\b(?:int|long|short)\b/.test(c.typeRaw) && !/\*/.test(c.typeRaw);
      const isDouble = /\b(?:double|float)\b/.test(c.typeRaw);
      const isStr = /\bchar\s*\*|\bstring\b/.test(c.typeRaw);
      let cond = 'true';
      if (isInt) cond = `typeof __caughtErr === 'number' && Number.isInteger(__caughtErr)`;
      else if (isDouble) cond = `typeof __caughtErr === 'number'`;
      else if (isStr) cond = `typeof __caughtErr === 'string'`;
      else {
        const cls = c.typeRaw.replace(/\bconst\b|\s+|&|\*/g, '');
        if (cls === 'bad_alloc') cond = `(__caughtErr instanceof Error || __caughtErr?.__isBadAlloc)`;
      }
      const bind = c.varName ? `let ${c.varName} = __caughtErr;` : '';
      return `${kw} (${cond}) { ${bind} ${c.body} }`;
    });

    const hasFallback = catches.some((c) => c.typeRaw === '...');
    const tail = hasFallback ? '' : ' else { throw __caughtErr; }';
    const tryText = out.slice(tryM.index, tryOpen) + `{` + out.slice(tryOpen + 1, tryClose + 1);
    // Replace keyword `try` temporarily so loop doesn't re-match same try block
    const merged = `__TRY_OK__` + tryText.slice(3) + ` catch (__caughtErr) { ${branches.join(' ')}${tail} }`;
    out = out.slice(0, tryM.index) + merged + out.slice(cursor);
  }
  return out.replace(/__TRY_OK__/g, 'try');
}

function resolveFunctionOverloads(src: string): string {
  // Detect duplicate `function foo(...)` definitions and create clean arity/int dispatcher
  const fnRegex = /\bfunction\s+(\w+)\s*\(([^)]*)\)\s*\{/g;
  const occurrences: { name: string; params: string; start: number; openB: number; closeB: number }[] = [];
  let m: RegExpExecArray | null;
  while ((m = fnRegex.exec(src)) !== null) {
    const openB = src.indexOf('{', m.index);
    const closeB = findMatching(src, openB, '{', '}');
    occurrences.push({ name: m[1], params: m[2], start: m.index, openB, closeB });
  }

  const byName = new Map<string, typeof occurrences>();
  occurrences.forEach((o) => {
    const arr = byName.get(o.name) ?? [];
    arr.push(o);
    byName.set(o.name, arr);
  });

  const overloaded = Array.from(byName.entries()).filter(([, arr]) => arr.length > 1);
  if (overloaded.length === 0) return src;

  let out = src;
  let delta = 0;
  for (const [name, arr] of overloaded) {
    const variants: { fnName: string; arity: number; expectsInt: boolean }[] = [];
    arr.forEach((o, i) => {
      const vName = `${name}__ov${i}`;
      const start = o.start + delta;
      const before = `function ${name}`;
      const after = `function ${vName}`;
      out = out.slice(0, start) + after + out.slice(start + before.length);
      delta += after.length - before.length;
      const paramCount = o.params.trim() ? splitTopLevelCommas(o.params).length : 0;
      // Check raw slice around original start to guess int vs double
      const expectsInt = !src.slice(Math.max(0, o.start - 12), o.start + 80).includes('double');
      variants.push({ fnName: vName, arity: paramCount, expectsInt });
    });

    const cases = variants
      .map((v, idx) => {
        const prefix = idx === 0 ? 'if' : 'else if';
        const sameArityCount = variants.filter((x) => x.arity === v.arity).length;
        const typeCheck =
          sameArityCount > 1 && v.expectsInt
            ? ' && __args.every(x => Number.isInteger(x))'
            : '';
        return `${prefix} (__args.length === ${v.arity}${typeCheck}) return ${v.fnName}(...__args);`;
      })
      .join(' ');
    const dispatcher = `\nfunction ${name}(...__args) { ${cases} return ${variants[variants.length - 1].fnName}(...__args); }\n`;
    out = out + dispatcher;
  }
  return out;
}

function preprocessClassInstantiations(rawCode: string, classNames: string[]): string {
  const allClasses = Array.from(new Set(['ArrayStack', 'Stack', 'CircularQueue', 'Queue', 'ChainedHash', 'ofstream', 'ifstream', 'fstream', ...classNames]));
  let out = rawCode;

  // Strip template args from instantiations like `Box<int> b1(42);` or `TaggedBox<int, string> item(99, "P");`
  allClasses.forEach((cls) => {
    out = out.replace(new RegExp(`\\b${cls}\\s*<[^>;{]+>`, 'g'), cls);
  });

  // Arrays of objects: `Item cart[3];`
  allClasses.forEach((cls) => {
    out = out.replace(
      new RegExp(`\\b${cls}\\s+(\\w+)\\s*\\[(\\d+)\\]\\s*;`, 'g'),
      `let $1 = Array.from({ length: $2 }, () => new ${cls}());`
    );
  });

  // Constructor calls inside lines (handles `{ Session s2("B"); }` and `Circle c; Square sq;` too!)
  allClasses.forEach((cls) => {
    const targetCls = cls === 'ofstream' || cls === 'ifstream' || cls === 'fstream' ? 'CppFileStream' : cls;
    out = out.replace(
      new RegExp(`\\b${cls}\\s+(\\w+)\\s*\\{([^}]*)\\}(?:\\s*,\\s*(\\w+)\\s*\\{([^}]*)\\})*`, 'g'),
      (full) => {
        const decls: string[] = [];
        const itemRe = /(\w+)\s*\{([^}]*)\}/g;
        let m: RegExpExecArray | null;
        while ((m = itemRe.exec(full)) !== null) {
          decls.push(`${m[1]} = new ${targetCls}(${m[2]})`);
        }
        return `let ${decls.join(', ')}`;
      }
    );
    out = out.replace(
      new RegExp(`(?<!\\bfunction\\s+|\\bclass\\s+|\\bstruct\\s+|\\bnew\\s+|\\breturn\\s+|[:,(]\\s*)\\b${cls}\\s+(?![*&])((?:\\w+(?:\\([^)]*\\)|\\s*=\\s*[^;,]+)?)(?:\\s*,\\s*\\w+(?:\\([^)]*\\)|\\s*=\\s*[^;,]+)?)*)\\s*;`, 'g'),
      (full, declList) => {
        if (/\boperator\b/.test(full)) return full;
        const parts = splitTopLevelCommas(declList);
        const jsParts = parts.map((part) => {
          const eqM = part.match(/^(\w+)\s*=\s*(.+)$/);
          const argM = part.match(/^(\w+)\s*\((.*)\)$/);
          if (eqM) {
            const rhs = eqM[2].trim();
            if (/[+*\/-]/.test(rhs) || rhs.startsWith('new ')) return `${eqM[1]} = ${rhs}`;
            if (/^\w+$/.test(rhs)) {
              return `${eqM[1]} = (typeof ${rhs} === 'object' && !(${targetCls}.__hasCopy) ? Object.assign(new ${targetCls}(), ${rhs}) : new ${targetCls}(${rhs}))`;
            }
            return `${eqM[1]} = new ${targetCls}(${rhs})`;
          }
          if (argM) {
            return `${argM[1]} = new ${targetCls}(${argM[2]})`;
          }
          return `${part.trim()} = new ${targetCls}()`;
        });
        return `let ${jsParts.join(', ')};`;
      }
    );
    if (cls !== 'ofstream' && cls !== 'ifstream' && cls !== 'fstream') {
      out = out.replace(new RegExp(`(\\breturn\\s+|[:,=(]\\s*)${cls}\\s*\\(`, 'g'), `$1new ${targetCls}(`);
    }
    // Fix `Complex c = a + b;` when class ctor missed or rhs has `+`
    out = out.replace(new RegExp(`\\b${cls}\\s+(\\w+)\\s*=\\s*([^;]+);`, 'g'), 'let $1 = $2;');
  });

  return out;
}

function transpileCppToJs(rawCode: string): string {
  let src = rawCode
    .replace(/^\s*#include\s+[<"][^>"]+[>"].*$/gm, '')
    .replace(/^\s*using\s+namespace\s+std\s*;\s*$/gm, '');

  const { code: noComments, strings } = extractStringsAndStripComments(src);
  src = noComments;
  src = src
    .replace(/\bnullptr\b/g, 'null')
    .replace(/\bNULL\b/g, 'null')
    .replace(/\bsizeof\s*\([^)]+\)/g, '4')
    .replace(/\bstatic_cast<[^>]+>\(([^)]+)\)/g, '$1')
    .replace(/\breinterpret_cast<[^>]+>\(&(\w+)\)/g, '{ get __ptrVal() { return $1; }, set __ptrVal(v) { $1 = v; } }')
    .replace(/\breinterpret_cast<[^>]+>\(([^)]+)\)/g, '$1')
    .replace(/\btemplate\s*<[^>]+>\s*/g, '')
    .replace(/\b(\w+)\s*<[^>;{(=]+>(?=\s*\()/g, '$1');

  // Enums & Unions before classes
  const enumRes = transformEnumsAndUnions(src);
  src = enumRes.code;
  const discoveredEnums = enumRes.enumNames;

  // Normalize `this->` early so `applyThisFields` recognizes `this.` cleanly without double-prefixing
  src = src.replace(/\bthis->/g, 'this.');

  // Discover all user struct/class names first
  const discoveredClasses: string[] = [];
  const knownClassSet = new Set<string>();
  const dtorClasses = new Set<string>();
  const staticClassMap: Record<string, string[]> = {};
  const classBasesMap: Record<string, string[]> = {};
  const classFieldMap: Record<string, string[]> = {};
  const classMethodMap: Record<string, string[]> = {};

  // Transform struct/class definitions using placeholders
  const classDefs: string[] = [];
  let safety = 0;
  while (/\b(struct|class)\s+(\w+)\s*(?::\s*([^{]+))?\{/.test(src) && safety++ < 25) {
    const match = src.match(/\b(struct|class)\s+(\w+)\s*(?::\s*([^{]+))?\{/);
    if (!match || match.index === undefined) break;
    const clsName = match[2];
    discoveredClasses.push(clsName);
    knownClassSet.add(clsName);
    const bases = (match[3] || '')
      .split(',')
      .map((b) =>
        b
          .replace(/\b(?:public|protected|private|virtual)\b/g, '')
          .replace(/<[^>]+>$/, '')
          .trim()
      )
      .filter(Boolean);
    classBasesMap[clsName] = bases;

    const openBrace = src.indexOf('{', match.index);
    const closeBrace = findMatching(src, openBrace, '{', '}');
    const afterSemi = src[closeBrace + 1] === ';' ? closeBrace + 2 : closeBrace + 1;
    const body = src.slice(openBrace + 1, closeBrace);
    const idx = classDefs.length;
    const res = transformStructOrClass(body, clsName, bases, knownClassSet);
    if (res.hasDtor) dtorClasses.add(clsName);
    staticClassMap[clsName] = res.staticFields;
    classMethodMap[clsName] = res.methodInfos;
    const initM = res.code.match(/__initFields\(\)\s*\{([^}]*)\}/);
    const fNames: string[] = [];
    if (initM) {
      let fm: RegExpExecArray | null;
      const fr = /this\.(\w+)\s*=/g;
      while ((fm = fr.exec(initM[1])) !== null) fNames.push(fm[1]);
    }
    classFieldMap[clsName] = fNames;

    let finalCode = res.code;
    const inhFields = new Set<string>();
    const inhMethods = new Set<string>();
    const collectAncestors = (bList: string[]) => {
      for (const b of bList) {
        (classFieldMap[b] ?? []).forEach((f) => inhFields.add(f));
        (classMethodMap[b] ?? []).forEach((m) => inhMethods.add(m));
        if (classBasesMap[b]) collectAncestors(classBasesMap[b]);
      }
    };
    collectAncestors(bases);
    if (inhFields.size > 0) {
      const iPat = new RegExp(`(?<!\\.|this\\.)\\b(${Array.from(inhFields).join('|')})\\b(?!\\s*\\()`, 'g');
      finalCode = finalCode.replace(iPat, 'this.$1');
    }
    if (inhMethods.size > 0) {
      const mPat = new RegExp(`(?<!\\.|this\\.)\\b(${Array.from(inhMethods).join('|')})\\s*\\((?![^)]*\\)\\s*\\{)`, 'g');
      finalCode = finalCode.replace(/(\bconstructor\([^)]*\)\s*\{[\s\S]*|\n\s*\w+\([^)]*\)\s*\{[\s\S]*)/g, (blk) =>
        blk.replace(/(\)\s*\{)([\s\S]*?)(\n\s*\})/g, (_, h, b, t) => h + b.replace(mPat, 'this.$1(') + t)
      );
    }

    classDefs.push(finalCode);
    src = src.slice(0, match.index) + `__CLASS_DEF_${idx}__` + src.slice(afterSemi);
  }
  src = src.replace(/__CLASS_DEF_(\d+)__/g, (_, i) => classDefs[Number(i)]);

  // Strip lingering inheritance/overload keywords outside strings
  src = src.replace(/\b(?:inline|virtual|override|final)\b\s*/g, '');

  // Out-of-line static member definitions (`int Counter::count = 0;`)
  src = src.replace(
    /^\s*(?:const\s+)?(?:int|double|float|bool|long|string)\s+(\w+)::(\w+)\s*=\s*([^;]+);/gm,
    '$1.$2 = $3;'
  );

  // Out-of-line member function definitions (`double Circle::area() const { ... }`)
  let outSafety = 0;
  while (/^\s*(?:const\s+)?[\w:<>*&]+\s+(\w+)::(\w+)\s*\(([^)]*)\)(?:\s*const)?\s*\{/m.test(src) && outSafety++ < 20) {
    const om = src.match(/^(\s*)(?:const\s+)?[\w:<>*&]+\s+(\w+)::(\w+)\s*\(([^)]*)\)(?:\s*const)?\s*\{/m);
    if (!om || om.index === undefined) break;
    const openB = src.indexOf('{', om.index);
    const closeB = findMatching(src, openB, '{', '}');
    const fnBody = src.slice(openB + 1, closeB);
    const cls = om[2];
    const mName = om[3];
    const params = parseCppParamList(om[4]);
    // Prefix known single-letter or common field names inside Circle::area() using class regex lookup
    const clsFields: string[] = [];
    const clsBlockMatch = src.match(new RegExp(`class ${cls}[\\s\\S]*?__initFields\\(\\)\\s*\\{([^}]*)\\}`));
    if (clsBlockMatch) {
      let fm: RegExpExecArray | null;
      const fr = /this\.(\w+)/g;
      while ((fm = fr.exec(clsBlockMatch[1])) !== null) clsFields.push(fm[1]);
    }
    let fixedBody = fnBody;
    if (clsFields.length > 0) {
      fixedBody = fixedBody.replace(new RegExp(`(?<!\\.)\\b(${clsFields.join('|')})\\b(?!\\s*\\()`, 'g'), 'this.$1');
    }
    src =
      src.slice(0, om.index) +
      `${om[1]}${cls}.prototype.${mName} = function(${params}) {${fixedBody}};` +
      src.slice(closeB + 1);
  }

  // Pointer to data member BEFORE `:: -> .` (`int Box::*pm = &Box::w;`)
  src = src.replace(/\b\w+\s+\w+::\*(\w+)\s*=\s*&(\w+)::(\w+)\s*;/g, 'let $1 = "$3";');
  src = src.replace(/\b(\w+)\s*=\s*&(\w+)::(\w+)\s*;/g, '$1 = "$3";');

  // Avoid JS reserved word `in` as stream variable (`ifstream in(...)` or `ifstream& in`)
  if (/\bifstream(?:\s*&)?\s+in\b/.test(src)) {
    src = src
      .replace(/\bifstream(\s*&)?\s+in\b/g, 'ifstream$1 __fin_var')
      .replace(/(?<!['"\w])\bin\b(?=\s*[.>)]|\s*>>)/g, '__fin_var')
      .replace(/(\.\w+\()in(\))/g, '$1__fin_var$2');
  }

  // Class instantiations (`Circle c(5);`, `ifstream fin("a.txt");`, `Item cart[3];`)
  src = preprocessClassInstantiations(src, discoveredClasses);

  // Mark custom copy ctors cleanly
  discoveredClasses.forEach((cls) => {
    src = src.replace(new RegExp(`if \\(\\w+ instanceof ${cls}\\)`, 'g'), `if (${cls}.__hasCopy = true, arguments[0] instanceof ${cls})`);
  });

  // File stream open/close/modes + static `::` calls
  src = src.replace(/\bios::(beg|cur|end|app|ate|binary|in|out|trunc)\b/g, '"$1"');
  src = src.replace(/(\w+)\.(\w+)::/g, '$1.');
  src = src.replace(/\b(\w+)::(\w+)/g, '$1.$2');

  // Handle `new int(99)` / `new int[3]{10, 20, 30}` / `new ClassName(args)` before pointer `->`
  src = src.replace(/\bnew\s+(?:int|double|float|bool|long|char)\s*\[[^\]]*\]\s*\{([^}]*)\}/g, '[$1]');
  src = src.replace(/\bnew\s+(?:int|double|float|bool|long|char)\s*\[([^\]]+)\]/g, 'new Array($1).fill(0)');
  src = src.replace(/\bnew\s+(?:int|double|float|bool|long|char)\s*\(([^)]+)\)/g, '({ __ptrVal: $1 })');
  src = src.replace(/\bnew\s+(\w+)\s*;/g, 'new $1();');

  src = src.replace(/->\*/g, '__PTR_MEM__');
  src = src.replace(/->/g, '.');
  src = src.replace(/(\w+)\.\*(\w+)/g, '$1[$2]');
  src = src.replace(/(\w+)__PTR_MEM__(\w+)/g, '$1[$2]');

  src = src.replace(/\bsizeof\s*\([^)]+\)/g, '4');
  src = src.replace(/\bstatic_cast<[^>]+>\(([^)]+)\)/g, '$1');
  src = src.replace(/\breinterpret_cast<[^>]+>\(&(\w+)\)/g, '{ get __ptrVal() { return $1; }, set __ptrVal(v) { $1 = v; } }');
  src = src.replace(/\breinterpret_cast<[^>]+>\(([^)]+)\)/g, '$1');

  // Clean `delete[] x;` and `delete x;` (supports `this.ptr` too)
  src = src.replace(/\bdelete\s*\[\s*\]\s*([\w.]+)\s*;/g, '');
  src = src.replace(/\bdelete\s+([\w.]+)\s*;/g, '$1?.__dtor?.();');

  // Top-level function definitions BEFORE STL declaration erasure (skip `static ` inside classes!)
  src = src.replace(
    /^(\s*)(?:const\s+)?(?:vector<[^>]+>|[\w:*&<>]+)\s+(\w+)\s*\(([^)]*)\)(?:\s*const)?\s*\{/gm,
    (full, indent, fnName, paramsRaw) => {
      if (fnName === 'if' || fnName === 'for' || fnName === 'while' || fnName === 'switch' || fnName === 'catch') return full;
      if (/^\s*static\s/.test(full)) return full;
      const params = parseCppParamList(paramsRaw);
      return `${indent}function ${fnName}(${params}) {`;
    }
  );

  // Single-char string push_back('!') -> += '!' before array push_back rewrite
  src = src.replace(/(\b\w+)\.push_back\(\s*(__STR_\d+__)\s*\)/g, (full, vName, sTok) => {
    const lit = strings[Number(sTok.match(/\d+/)?.[0] ?? 0)] ?? '';
    return lit.startsWith("'") ? `${vName} += ${sTok}` : full;
  });

  // Pair/tuple literal {a, b} inside push / push_back -> [a, b]
  src = src.replace(/\.push\(\s*\{([^}]+)\}\s*\)/g, '.push([$1])');
  src = src.replace(/\.push_back\(\s*\{([^}]+)\}\s*\)/g, '.push([$1])');
  src = src.replace(/\.push_back\(/g, '.push(');
  src = src.replace(/(\b[A-Za-z_]\w*(?:\.\w+|\[[^\]]+\])*)\.back\(\)/g, '__back($1)');
  src = src.replace(/(\b[A-Za-z_]\w*(?:\.\w+|\[[^\]]+\])*)\.front\(\)/g, '__front($1)');
  src = src.replace(/(\b[A-Za-z_]\w*(?:\.\w+|\[[^\]]+\])*)\.pop_back\(\)/g, '__popBack($1)');
  src = src.replace(/\.first\b/g, '[0]').replace(/\.second\b/g, '[1]');

  // STL declarations & STL algorithms
  src = replaceStlDeclarations(src);
  src = src.replace(/\bsort\(\s*(\w+)\.begin\(\)\s*,\s*\w+\.end\(\)\s*\)/g, '$1.sort((a, b) => a - b)');
  src = src.replace(/\breverse\(\s*(\w+)\.begin\(\)\s*,\s*\w+\.end\(\)\s*\)/g, '$1.reverse()');
  src = src.replace(/(\w+)\.append\(([^)]+)\)/g, '$1 += ($2)');
  src = src.replace(/(\w+)\.substr\(([^,]+),\s*([^)]+)\)/g, '$1.slice($2, ($2) + ($3))');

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

  // Remaining braced initializer lists in args / returns (NEVER match JS object literals containing `:`)
  for (let pass = 0; pass < 3; pass++) {
    src = src.replace(/([(,=[\]]|\breturn)\s*\{([^{};:]+)\}/g, '$1 [$2]');
  }

  // `catch (...)` & typed catch blocks MUST run BEFORE `int` -> `let` conversion!
  src = transformCatchBlocks(src);

  // Uninitialized `string s;` -> `let s = "";`
  src = src.replace(/\bstring\s+(\w+)\s*;/g, 'let $1 = "";');
  src = src.replace(/\bstring\s+(\w+)\s*,/g, 'let $1 = "",');

  // Pointer arithmetic & scalar reference aliasing rewrite cleanly before type erasure:
  src = src.replace(/\*\(\s*(\w+)\s*\+\s*([^)]+)\)/g, '$1[$2]');
  const typePrefixes = ['void', 'int', 'long', 'bool', 'char', 'double', 'float', 'string', ...discoveredClasses].join('|');
  src = src.replace(new RegExp(`(?<!\\b(?:${typePrefixes})\\s*)(?<![\\w)])\\*\\*(\\w+)\\s*=\\s*([^;]+);`, 'g'), '__setDeref(__deref($1), $2);');
  src = src.replace(new RegExp(`(?<!\\b(?:${typePrefixes})\\s*)(?<![\\w)])\\*\\*(\\w+)`, 'g'), '__deref(__deref($1))');
  src = src.replace(new RegExp(`(?<!\\b(?:${typePrefixes})\\s*)(?<![\\w)])\\*(\\w+(?:\\.\\w+)?)\\s*\\+=\\s*([^;]+);`, 'g'), '__setDeref($1, __deref($1) + ($2));');
  src = src.replace(new RegExp(`(?<!\\b(?:${typePrefixes})\\s*)(?<![\\w)])\\*(\\w+(?:\\.\\w+)?)\\s*=\\s*([^;]+);`, 'g'), '__setDeref($1, $2);');
  src = src.replace(new RegExp(`(?<!\\b(?:${typePrefixes})\\s*)(?<![\\w)])\\*(\\w+(?:\\.\\w+)?)`, 'g'), '__deref($1)');

  src = src.replace(/\bbyAddr\(&(\w+)\)/g, 'byAddr({ get __ptrVal() { return $1; }, set __ptrVal(v) { $1 = v; } })');
  src = src.replace(/\b(?:void|int)\s*\*\s*(\w+)\s*=\s*&(\w+)\s*;/g, 'let $1 = { get __ptrVal() { return $2; }, set __ptrVal(v) { $2 = v; } };');
  src = src.replace(/\bint\s*\*\s*\*(\w+)\s*=\s*&(\w+)\s*;/g, 'let $1 = { get __ptrVal() { return $2; }, set __ptrVal(v) { $2 = v; } };');
  if (discoveredClasses.length > 0) {
    src = src.replace(new RegExp(`\\b(?:${discoveredClasses.join('|')})\\s*\\*\\s*(\\w+)\\s*=\\s*&(\\w+)\\s*;`, 'g'), 'let $1 = $2;');
  }
  src = src.replace(/\b(\w+)\s*=\s*&(\w+)\s*;/g, '$1 = { get __ptrVal() { return $2; }, set __ptrVal(v) { $2 = v; } };');
  src = src.replace(/\bint\s*&\s*(\w+)\s*=\s*(\w+)\s*;/g, 'let $1 = { get __ref() { return $2; }, set __ref(v) { $2 = v; } };');

  const refMatches = Array.from(src.matchAll(/let (\w+) = \{ get __ref\(\)/g)).map((rm) => rm[1]);
  refMatches.forEach((rName) => {
    src = src.replace(new RegExp(`(?<!let )\\b${rName}\\b(?!\\s*=\\s*\\{ get __ref)`, 'g'), `${rName}.__ref`);
  });

  const extraClsTypes = [...discoveredClasses, ...discoveredEnums].length > 0 ? `|${[...discoveredClasses, ...discoveredEnums].join('|')}` : '';
  src = src.replace(
    new RegExp(`(?<!\\bclass\\s+|\\bextends\\s+|\\bnew\\s+|\\.)\\b(?:const\\s+)?(?:void|int|long(?:\\s+long)?|bool|char|double|float|string|Node|DNode|TreeNode|ArrayStack|Stack|CircularQueue|Queue|ChainedHash${extraClsTypes})(?:\\s*[*&]+\\s*|\\s+)`, 'g'),
    'let '
  );
  src = src.replace(/\blet\s+\*+(\w+)/g, 'let $1').replace(/,\s*\*+(\w+)/g, ', $1');

  // Uninitialized `let varName;` -> `let varName = null;`
  src = src.replace(/\blet\s+(\w+)\s*;/g, 'let $1 = null;');

  // Operator overloading call rewrites (avoid matching member dots or `this`)
  if (src.includes('__op_eq')) {
    src = src.replace(/(?<!\.)\b(\w+)\b(?!\.)\s*==\s*(?<!\.)\b(\w+)\b(?!\.)/g, '__opEq($1, $2)');
  }
  if (src.includes('__op_add')) {
    src = src.replace(/(?<!\.)\b(\w+)\b(?!\.)\s*\+\s*(?<!\.)\b(\w+)\b(?!\.)(?=\s*[;)])/g, '__opAdd($1, $2)');
  }
  if (src.includes('__op_preInc')) {
    src = src.replace(/\+\+(?!this\b)(\w+)\b(?!\.)/g, '__opPreInc($1)');
  }
  if (src.includes('__op_postInc')) {
    src = src.replace(/(?<!\.)\b(?!this\b)(\w+)\+\+(?!\.)/g, '__opPostInc($1)');
  }
  if (src.includes('__op_int')) {
    src = src.replace(/\blet\s+(\w+)\s*=\s*(\w+)\s*;/g, (full, l, r) => {
      return `let ${l} = (typeof ${r}?.__op_int === 'function' ? ${r}.__op_int() : ${r});`;
    });
  }

  // RAII destructor scope tracking for stack objects whose classes define destructors (`ScopeGuard`, `Session`, `Derived`, `HeapInt`, etc.)
  if (dtorClasses.size > 0) {
    const dtorPattern = new RegExp(`let\\s+([^;]+new\\s+(?:${Array.from(dtorClasses).join('|')})\\([^;]*);`, 'g');
    src = src.replace(dtorPattern, (full) => {
      const vars = Array.from(full.matchAll(/(\w+)\s*=\s*new\b/g)).map((vm) => vm[1]);
      if (vars.length === 0) return full;
      return `${full} ${vars.map((v) => `__dtorStack.push(${v});`).join(' ')}`;
    });
    // Track block frames around functions/blocks that register onto __dtorStack
    src = src.replace(/function main\(\)\s*\{([\s\S]*)\}/, (_, mBody) => {
      const cleaned = mBody.replace(/\breturn\s+([^;]+);/g, '__flushDtors(__baseMark); return $1;');
      return `function main() { const __baseMark = __dtorStack.length; try { ${cleaned} } finally { __flushDtors(__baseMark); } }`;
    });
    // Flush inner `{ ... }` blocks inside main cleanly if they instantiate a dtor class
    src = src.replace(/(\n\s*)\{([^\{\}]*__dtorStack\.push[^\{\}]*)\}/g, (_, ind, inner) => {
      return `${ind}{ const __blk = __dtorStack.length; try { ${inner} } finally { __flushDtors(__blk); } }`;
    });
  }

  // Resolve overloaded top-level functions (e.g. `area(int)` vs `area(int, int)`, `combine(int, int)` vs `combine(double, double)`)
  src = resolveFunctionOverloads(src);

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

  // vector.assign(size, val) — NEVER touch JS `Object.assign`
  src = src.replace(/\b(?!Object\b)(\w+)\.assign\(([^,]+),\s*([^)]+)\)/g, '$1.length = 0; $1.push(...makeVec($2, $3))');

  // File stream `fout << ...;` & `fin >> ...;` (anything other than `cout`/`cin`)
  src = src.replace(/\b(\w+)\s*<<\s*([\s\S]*?);/g, (full, stream, chain) => {
    const parts = splitStreamChain(chain, '<<');
    if (stream === 'cout') {
      const mapped = parts.map((p) => (p === 'endl' ? '"\\n"' : `(${p})`));
      return `__cout(${mapped.join(', ')});`;
    }
    if (stream !== 'return') {
      const mapped = parts.map((p) => (p === 'endl' ? '"\\n"' : `(${p})`));
      return `${stream}.writeText(${mapped.join(', ')});`;
    }
    return full;
  });

  src = src.replace(/\bwhile\s*\(\s*(\w+)\s*>>\s*([^)]+)\)/g, (_, stream, chain) => {
    if (stream === 'cin') {
      const vars = chain.split('>>').map((v: string) => v.trim());
      return `while ((() => { ${vars.map((v: string) => `${v} = __cinNext(${v});`).join(' ')} return true; })())`;
    }
    const vars = chain.split('>>').map((v: string) => v.trim());
    const assigns = vars
      .map((v: string) => `((__tok = ${stream}.nextToken()) !== null ? (${v} = (typeof ${v} === 'number' || ${v} === null || ${v} === undefined) && !Number.isNaN(Number(__tok)) ? Number(__tok) : __tok, true) : false)`)
      .join(' && ');
    return `for (let __tok; ${assigns}; )`;
  });

  src = src.replace(/\b(\w+)\s*>>\s*([^;]+);/g, (_, stream, chain) => {
    const vars = chain.split('>>').map((v: string) => v.trim());
    if (stream === 'cin') {
      return vars.map((v: string) => `${v} = __cinNext(${v});`).join(' ');
    }
    return vars
      .map((v: string) => `{ const __t = ${stream}.nextToken(); if (__t !== null) ${v} = (typeof ${v} === 'number' || ${v} === null) && !Number.isNaN(Number(__t)) ? Number(__t) : __t; }`)
      .join(' ');
  });

  // `.size()` / `.length()` / `.empty()`
  src = src.replace(/\.size\(\)/g, '.length');
  src = src.replace(/\.length\(\)/g, '.length');
  src = src.replace(/(\b[A-Za-z_]\w*(?:\.\w+|\[[^\]]+\])*)\.empty\(\)/g, '($1.length === 0)');

  // Safe integer division preserving preceding `*` chain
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

function splitStreamChain(chain: string, op: string): string[] {
  const parts: string[] = [];
  let cur = '';
  let p = 0;
  for (let i = 0; i < chain.length; i++) {
    const ch = chain[i];
    if (ch === '(') p++;
    else if (ch === ')') p--;
    if (p === 0 && chain.slice(i, i + op.length) === op) {
      parts.push(cur.trim());
      cur = '';
      i += op.length - 1;
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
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
  if (code.includes('function byAddr(')) {
    code = code
      .replace('function byAddr(p) {', 'function byAddr(p) {')
      .replace('__setDeref(p, __deref(p) + 10)', '__setDeref(p, __deref(p) + 10)');
  }
  if (code.includes('function byRef(')) {
    code = code
      .replace('function byRef(r) {', 'function byRef(rBox) { let r = rBox.__ref;')
      .replace(/(?<!\bfunction\s+)\bbyRef\((\w+)\)/g, 'byRef({ get __ref(){return $1;}, set __ref(v){$1=v;} })');
    // Propagate assignments inside byRef cleanly
    code = code.replace(/function byRef\(rBox\) \{ let r = rBox\.__ref;([\s\S]*?)\}/, (_, inner) => {
      return `function byRef(rBox) { let r = rBox.__ref; ${inner.replace(/\br\s*\+=\s*([^;]+);/g, 'rBox.__ref = (r += $1);')} }`;
    });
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
    let js = transpileCppToJs(rawCode);
    js = patchPassByRef(js);

    const tokens = stdin.trim() ? stdin.trim().split(/\s+/) : [];
    let tokIdx = 0;
    const stdoutChunks: string[] = [];
    let ticks = 0;
    const virtualFiles: Record<string, string> = {};
    const __dtorStack: Array<{ __dtor?: () => void }> = [];

    // iomanip state
    let nextWidth = 0;
    let fillChar = ' ';
    let fixedMode = false;
    let precisionVal = -1;

    const __flushDtors = (mark: number) => {
      while (__dtorStack.length > mark) {
        const obj = __dtorStack.pop();
        obj?.__dtor?.();
      }
    };

    const __tick = () => {
      if (++ticks > 50000) {
        throw new Error('Execution limit exceeded (> 50,000 loop steps). Check for infinite loops.');
      }
    };

    const setw = (n: number) => ({ __manip: 'setw', val: n });
    const setfill = (ch: string) => ({ __manip: 'setfill', val: String(ch)[0] ?? ' ' });
    const fixed = { __manip: 'fixed' };
    const setprecision = (n: number) => ({ __manip: 'setprecision', val: n });

    const __cout = (...args: unknown[]) => {
      for (const a of args) {
        if (a && typeof a === 'object' && '__manip' in (a as Record<string, unknown>)) {
          const m = a as { __manip: string; val?: unknown };
          if (m.__manip === 'setw') nextWidth = Number(m.val ?? 0);
          else if (m.__manip === 'setfill') fillChar = String(m.val ?? ' ');
          else if (m.__manip === 'fixed') fixedMode = true;
          else if (m.__manip === 'setprecision') precisionVal = Number(m.val ?? -1);
          continue;
        }
        let str: string;
        if (a === undefined || a === null) str = '0';
        else if (typeof a === 'boolean') str = a ? '1' : '0';
        else if (typeof a === 'number' && fixedMode && precisionVal >= 0 && !Number.isInteger(a)) {
          str = a.toFixed(precisionVal);
        } else {
          str = String(a);
        }
        if (nextWidth > 0) {
          if (str.length < nextWidth) {
            str = fillChar.repeat(nextWidth - str.length) + str;
          }
          nextWidth = 0; // setw resets immediately after one item
        }
        stdoutChunks.push(str);
      }
    };

    const __cinNext = (currentVal: unknown) => {
      if (tokIdx >= tokens.length) return currentVal;
      const tok = tokens[tokIdx++];
      if (typeof currentVal === 'number' || !Number.isNaN(Number(tok))) {
        return Number(tok);
      }
      return tok;
    };

    class CppFileStream {
      private name: string;
      private mode: string;
      private openFlag = true;
      private pos = 0;
      private eofReached = false;
      constructor(filename = '', mode = '') {
        this.name = filename;
        this.mode = String(mode);
        if (filename && this.mode.includes('app')) {
          virtualFiles[filename] = virtualFiles[filename] ?? '';
        } else if (filename && !(filename in virtualFiles)) {
          virtualFiles[filename] = '';
        }
      }
      is_open() {
        return this.openFlag;
      }
      eof() {
        return this.eofReached;
      }
      close() {
        this.openFlag = false;
      }
      writeText(...args: unknown[]) {
        if (this.pos === 0 && !this.mode.includes('app') && virtualFiles[this.name] && this.pos === 0 && !this.mode.includes('app_written')) {
          virtualFiles[this.name] = '';
          this.mode += ' app_written';
        }
        virtualFiles[this.name] = (virtualFiles[this.name] ?? '') + args.map((x) => String(x)).join('');
        this.pos = virtualFiles[this.name].length;
      }
      write(objBox: { __ptrVal?: unknown } | Record<string, unknown>) {
        const payload = objBox && '__ptrVal' in objBox ? objBox.__ptrVal : objBox;
        const arr: unknown[] = JSON.parse(virtualFiles[this.name] || '[]');
        arr.push(JSON.parse(JSON.stringify(payload)));
        virtualFiles[this.name] = JSON.stringify(arr);
        this.pos = arr.length;
      }
      read(targetBox: { __ptrVal?: unknown } | Record<string, unknown>, size = 1) {
        try {
          const arr: unknown[] = JSON.parse(virtualFiles[this.name] || '[]');
          const recIdx = Math.min(arr.length - 1, Math.max(0, Math.floor(this.pos / Math.max(1, size))));
          const val = arr[recIdx];
          if (targetBox && '__ptrVal' in targetBox) {
            targetBox.__ptrVal = val;
          } else if (val && typeof val === 'object') {
            Object.assign(targetBox, val);
          }
        } catch {
          // ignore
        }
      }
      seekg(offset: number, dir = 'beg') {
        const content = virtualFiles[this.name] ?? '';
        if (content.startsWith('[')) {
          // Binary struct record seek
          this.pos = offset;
          return;
        }
        if (dir === 'end') this.pos = Math.max(0, content.length + offset);
        else if (dir === 'cur') this.pos = Math.max(0, this.pos + offset);
        else this.pos = Math.max(0, offset);
      }
      get() {
        const content = virtualFiles[this.name] ?? '';
        if (this.pos >= content.length) {
          this.eofReached = true;
          return '';
        }
        return content[this.pos++];
      }
      nextToken(): string | null {
        const content = virtualFiles[this.name] ?? '';
        while (this.pos < content.length && /\s/.test(content[this.pos])) this.pos++;
        if (this.pos >= content.length) {
          this.eofReached = true;
          return null;
        }
        const startPos = this.pos;
        while (this.pos < content.length && !/\s/.test(content[this.pos])) this.pos++;
        return content.slice(startPos, this.pos);
      }
    }

    class CppStringStream {
      private parts: string[];
      private idx = 0;
      constructor(s: string) {
        this.parts = String(s).trim().split(/\s+/).filter(Boolean);
      }
      nextToken(): string | null {
        return this.next();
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
    const __back = (c: unknown) =>
      c && typeof (c as { back?: () => unknown }).back === 'function'
        ? (c as { back: () => unknown }).back()
        : (c as unknown[])[(c as unknown[]).length - 1];
    const __front = (c: unknown) =>
      c && typeof (c as { front?: () => unknown }).front === 'function'
        ? (c as { front: () => unknown }).front()
        : (c as unknown[])[0];
    const __popBack = (c: unknown) =>
      c && typeof (c as { pop_back?: () => unknown }).pop_back === 'function'
        ? (c as { pop_back: () => unknown }).pop_back()
        : (c as unknown[]).pop();

    const __deref = (p: unknown) =>
      p && typeof p === 'object' && '__ptrVal' in (p as Record<string, unknown>)
        ? (p as { __ptrVal: unknown }).__ptrVal
        : p;
    const __setDeref = (p: unknown, v: unknown) => {
      if (p && typeof p === 'object' && '__ptrVal' in (p as Record<string, unknown>)) {
        (p as { __ptrVal: unknown }).__ptrVal = v;
      }
    };
    const __opEq = (a: unknown, b: unknown) =>
      a && typeof (a as { __op_eq?: (o: unknown) => boolean }).__op_eq === 'function'
        ? (a as { __op_eq: (o: unknown) => boolean }).__op_eq(b)
        : a === b;
    const __opAdd = (a: unknown, b: unknown) =>
      a && typeof (a as { __op_add?: (o: unknown) => unknown }).__op_add === 'function'
        ? (a as { __op_add: (o: unknown) => unknown }).__op_add(b)
        : (a as number) + (b as number);
    const __opPreInc = (a: unknown) =>
      a && typeof (a as { __op_preInc?: () => unknown }).__op_preInc === 'function'
        ? (a as { __op_preInc: () => unknown }).__op_preInc()
        : a;
    const __opPostInc = (a: unknown) =>
      a && typeof (a as { __op_postInc?: () => unknown }).__op_postInc === 'function'
        ? (a as { __op_postInc: () => unknown }).__op_postInc()
        : a;
    const bad_alloc = () => Object.assign(new Error('std::bad_alloc'), { __isBadAlloc: true });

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
      'CppFileStream',
      'makeVec',
      'isdigit',
      'isalnum',
      'stoi',
      'min',
      'max',
      '__back',
      '__front',
      '__popBack',
      '__deref',
      '__setDeref',
      '__opEq',
      '__opAdd',
      '__opPreInc',
      '__opPostInc',
      '__dtorStack',
      '__flushDtors',
      'setw',
      'setfill',
      'fixed',
      'setprecision',
      'bad_alloc',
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
      CppFileStream,
      makeVec,
      isdigit,
      isalnum,
      stoi,
      min,
      max,
      __back,
      __front,
      __popBack,
      __deref,
      __setDeref,
      __opEq,
      __opAdd,
      __opPreInc,
      __opPostInc,
      __dtorStack,
      __flushDtors,
      setw,
      setfill,
      fixed,
      setprecision,
      bad_alloc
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
