import { TopicDefinition } from '../../../types/syllabus';
import { makeOopTopic } from './factory';

export const OOPS_MODULE4_TOPICS: TopicDefinition[] = [
  makeOopTopic({
    id: 'oop-file-open-close',
    moduleNumber: 4,
    title: 'Opening and Closing of Files',
    shortTitle: 'File Open & Close',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    subtopics: ['<fstream> Header', 'ofstream / ifstream / fstream', 'open() vs Constructor', 'close() Flushing'],
    learningObjectives: [
      'Open files using either constructor syntax or explicit `.open()` on `<fstream>` objects.',
      'Check `is_open()` and close streams deterministically to flush buffers and release OS handles.',
    ],
    whatIsIt:
      'File I/O in C++ uses `<fstream>` stream classes (`ofstream` for writing, `ifstream` for reading, `fstream` for both) to connect programs to persistent disk files.',
    definition:
      'Opening associates an fstream object with an OS file descriptor; closing (`close()` or RAII destructor exit) flushes buffered bytes to disk and releases the descriptor.',
    whyNeedIt:
      'Variables in RAM vanish when a program exits; persistent file streams save logs, student records, and configuration across runs without handle leaks.',
    detailedExplanation: [
      'Method 1 (Constructor): `ofstream fout("notes.txt");` opens immediately.',
      'Method 2 (`.open()`): Useful when reusing one stream variable sequentially across multiple files (`fin.open("a.txt"); ... fin.close(); fin.open("b.txt");`).',
      'Always check `if (!fout.is_open())` before writing so permission or missing-path failures do not fail silently.',
    ],
    syntax: `#include <fstream>
ofstream fout("log.txt");
if (fout.is_open()) {
    fout << "Saved!" << endl;
    fout.close();
}`,
    workingPrinciple: [
      'Stream requests file handle from OS kernel, writes into an internal buffer, and commits to storage on flush/close.',
    ],
    realWorldAnalogy:
      'Checking out a notebook from a library shelf (`open`), writing notes, returning & locking it (`close`) so others can read your updates safely.',
    diagramNote: 'Program Buffer -> ofstream/ifstream Channel -> Disk File handle open/close.',
    algorithmSteps: ['Construct ofstream fout("notes.txt").', 'Verify is_open().', 'Write text and close().'],
    cppCode: `#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ofstream fout("notes.txt");
    if (fout.is_open()) {
        fout << "OOP_File_Saved";
        fout.close();
    }
    ifstream fin("notes.txt");
    string line;
    fin >> line;
    cout << "Read from file: " << line << endl;
    fin.close();
    return 0;
}`,
    cppInputOutput: { input: 'notes.txt', output: 'Read from file: OOP_File_Saved' },
    codeExplanations: [
      { statement: 'fout.is_open()', detail: 'Verifies OS successfully opened the file handle.' },
      { statement: 'fout.close();', detail: 'Flushes output buffer to disk before reading with ifstream.' },
    ],
    dryRun: {
      sampleInput: 'notes.txt',
      steps: [
        { step: '1', variables: 'is_open=1', state: 'Opened Write', note: 'notes.txt created/truncated' },
        { step: '2', variables: 'closed=1', state: 'Flushed', note: 'Contents committed before ifstream open' },
        { step: '3', variables: 'line="OOP_File_Saved"', state: 'Read Back', note: 'Printed from disk cleanly' },
      ],
      finalOutput: 'Read from file: OOP_File_Saved',
    },
    timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)', explanation: 'Proportional to bytes written or read.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Fixed stream buffer size.' },
    commonMistakes: ['Reading immediately with `ifstream` before calling `fout.close()`, losing unflushed data!'],
    interviewQuestions: [{ question: 'Why does C++ still close a file automatically even if you omit `fout.close()` at scope end?', answer: 'Because `ofstream`/`ifstream` destructors follow RAII and flush/close automatically when leaving scope.' }],
    mcq: [{ id: 'mcq-foc-1', question: 'Which header provides `ifstream`, `ofstream`, and `fstream`?', options: ['<iostream>', '<fstream>', '<file>', '<cstdio>'], correctIndex: 1, explanation: '<fstream> declares C++ file stream classes.' }],
    practicePrompts: [{ id: 'pp-foc-1', question: 'Reuse one `ifstream fin` variable cleanly for two files in sequence.', hint: 'Call `fin.close(); fin.clear();` before `fin.open("second.txt");`.', solution: 'Always clear EOF flags before reusing a stream!' }],
    revisionNotes: ['Check `.is_open()` always; call `.close()` before reopening on another stream/file.'],
  }),

  makeOopTopic({
    id: 'oop-file-modes',
    moduleNumber: 4,
    title: 'Modes of Files',
    shortTitle: 'File Open Modes (ios::)',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    subtopics: ['ios::in / ios::out', 'ios::app / ios::ate', 'ios::trunc', 'ios::binary'],
    learningObjectives: [
      'Combine `std::ios` bitmask flags cleanly using bitwise OR `|`.',
      'Distinguish `ios::app` (append always at EOF) vs `ios::ate` (start at end, allow seeking).',
    ],
    whatIsIt:
      'File modes (`ios::in`, `ios::out`, `ios::app`, `ios::ate`, `ios::trunc`, `ios::binary`) specify permissions, initial cursor placement, truncation behavior, and text vs binary translation.',
    definition:
      'Bitmask flags defined in `std::ios_base` passed as the second parameter to `open()` or stream constructors and combined via `|`.',
    whyNeedIt:
      'Opening a log file with default `ofstream` (`ios::out | ios::trunc`) accidentally wipes all previous logs unless `ios::app` is specified!',
    detailedExplanation: [
      '`ios::in`: Open for reading (default on `ifstream`).',
      '`ios::out`: Open for writing; implies `ios::trunc` (wipe existing) on `ofstream`.',
      '`ios::app`: Preserve existing data and force EVERY write to the end of file.',
      '`ios::ate`: Seek to end initially, but still permits `seekp` backward.',
      '`ios::binary`: Disable OS newline (`\\n` <-> `\\r\\n`) translation for raw struct/array bytes.',
    ],
    syntax: `ofstream log("events.txt", ios::out | ios::app);
fstream bin("data.bin", ios::in | ios::out | ios::binary);`,
    workingPrinciple: ['Bitwise OR merges flags passed to OS open flags (`O_APPEND`, `O_TRUNC`, `O_BINARY`).'],
    realWorldAnalogy: 'Choosing between a fresh blank whiteboard (`ios::trunc`) vs writing a new line at the bottom of an audit ledger (`ios::app`).',
    diagramNote: 'Mode bitmasks configure truncation, append lock, and binary byte-mode cleanly.',
    algorithmSteps: ['Open log file and write line 1.', 'Reopen with `ios::app` and append line 2.', 'Read merged content.'],
    cppCode: `#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ofstream f1("app.txt");
    f1 << "First ";
    f1.close();

    ofstream f2("app.txt", ios::app);
    f2 << "Second";
    f2.close();

    ifstream fin("app.txt");
    string w1, w2;
    fin >> w1 >> w2;
    cout << w1 << " + " << w2 << endl;
    return 0;
}`,
    cppInputOutput: { input: 'app.txt with ios::app', output: 'First + Second' },
    codeExplanations: [{ statement: 'ofstream f2("app.txt", ios::app);', detail: 'Preserves `"First "` instead of overwriting the file.' }],
    dryRun: {
      sampleInput: 'app.txt',
      steps: [
        { step: '1', variables: 'file="First "', state: 'Created', note: 'Initial write' },
        { step: '2', variables: 'file="First Second"', state: 'Appended', note: 'ios::app added Second safely' },
      ],
      finalOutput: 'First + Second',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Flag resolution at open time.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Single integer bitmask.' },
    commonMistakes: ['Using `fstream f("missing.txt", ios::in | ios::out);` — fails if the file does not exist yet unless `ios::trunc` or `ofstream` creates it!'],
    interviewQuestions: [{ question: 'Difference between `ios::app` and `ios::ate`?', answer: '`ios::app` forces ALL writes to EOF even after seek; `ios::ate` only positions cursor at EOF upon open, allowing subsequent seeks backward.' }],
    mcq: [{ id: 'mcq-fm-1', question: 'Which mode preserves existing content and appends every write at the end of file?', options: ['ios::trunc', 'ios::app', 'ios::binary', 'ios::in'], correctIndex: 1, explanation: '`ios::app` opens in append-only-at-end mode.' }],
    practicePrompts: [{ id: 'pp-fm-1', question: 'Why should Windows C++ programs pass `ios::binary` when saving raw integers?', hint: 'Think about byte `0x0A` (`\\n`) translation.', solution: 'Text mode may translate `0x0A` into `0x0D 0x0A`, corrupting raw binary integers!' }],
    revisionNotes: ['`ios::app` = always end; `ios::ate` = start at end; `ios::binary` = raw bytes; `ios::trunc` = clear existing.'],
  }),

  makeOopTopic({
    id: 'oop-file-stream-functions',
    moduleNumber: 4,
    title: 'File Stream Functions',
    shortTitle: 'Stream State & Helpers',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    subtopics: ['good() / eof() / fail() / bad()', 'clear()', 'get() / put() / getline()'],
    learningObjectives: [
      'Inspect stream state bits (`good()`, `eof()`, `fail()`, `bad()`) properly.',
      'Avoid the classic `while (!fin.eof())` off-by-one loop bug.',
    ],
    whatIsIt:
      'File stream functions include state-checking predicates (`is_open`, `good`, `eof`, `fail`, `bad`, `clear`) and unformatted character/line I/O functions (`get`, `put`, `getline`).',
    definition:
      'Stream status flags (`eofbit`, `failbit`, `badbit`) record stream health during I/O and control loop termination cleanly.',
    whyNeedIt:
      'Detecting corrupt input (letters when expecting ints) or EOF properly prevents infinite loops and duplicate last-line processing.',
    detailedExplanation: [
      'Classic Trap: `while (!fin.eof())` checks EOF BEFORE reading—so the last line gets printed TWICE! Idiomatic C++ ALWAYS writes `while (fin >> val)` or `while (getline(fin, line))`.',
      '`clear()` resets error flags (`eofbit`/`failbit`) so you can seek back to start or reuse the stream.',
    ],
    syntax: `while (getline(fin, line)) { /* process line */ }
fin.clear(); // reset flags before seekg(0)`,
    workingPrinciple: ['Failed extraction sets `failbit` and converts stream boolean truthiness cleanly to `false`.'],
    realWorldAnalogy: 'Dashboard warning lights on a vehicle (`good` = green, `eof` = empty tank, `fail` = wrong input fuel type).',
    diagramNote: 'Stream health state bits updated on every read/write operation.',
    algorithmSteps: ['Open file stream.', 'Read tokens via idiomatic `while (fin >> tok)`.', 'Verify `fin.eof()` becomes true cleanly afterward.'],
    cppCode: `#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ofstream fout("nums.txt");
    fout << "10 20 30";
    fout.close();

    ifstream fin("nums.txt");
    int x, sum = 0;
    while (fin >> x) sum += x;
    cout << "Sum=" << sum << " | eof=" << fin.eof() << endl;
    return 0;
}`,
    cppInputOutput: { input: 'nums.txt ("10 20 30")', output: 'Sum=60 | eof=1' },
    codeExplanations: [{ statement: 'while (fin >> x)', detail: 'Stops cleanly as soon as EOF is reached without processing stale x twice.' }],
    dryRun: {
      sampleInput: '10 20 30',
      steps: [
        { step: '1', variables: 'x=10, sum=10', state: 'good()', note: 'Reads first int' },
        { step: '2', variables: 'x=20..30, sum=60', state: 'Reading', note: 'Accumulates 60' },
        { step: '3', variables: 'eof=1', state: 'Exited Loop', note: 'Clean termination' },
      ],
      finalOutput: 'Sum=60 | eof=1',
    },
    timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)', explanation: 'One sequential pass over n tokens.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Constant loop state.' },
    commonMistakes: ['Writing `while (!fin.eof()) { fin >> x; sum += x; }` which processes the last number twice!'],
    interviewQuestions: [{ question: 'Why is `while (!fin.eof())` considered an anti-pattern in C++?', answer: '`eofbit` is set AFTER a failed read attempt past the end, causing one extra stale loop body iteration.' }],
    mcq: [{ id: 'mcq-fsf-1', question: 'Which loop header safely reads all integers from an `ifstream fin` without double-counting the last integer?', options: ['while (!fin.eof())', 'while (fin >> x)', 'while (fin.good())', 'while (true)'], correctIndex: 1, explanation: '`while (fin >> x)` tests extraction success before entering the loop body.' }],
    practicePrompts: [{ id: 'pp-fsf-1', question: 'When must you call `fin.clear()` before `fin.seekg(0)`?', hint: 'What happens if `eofbit` is still set from an earlier loop?', solution: 'In pre-C++11 or error states, calling `clear()` clears `eofbit`/`failbit` before seeking.' }],
    revisionNotes: ['Always use `while (fin >> x)` or `while (getline(fin, s))` — never `while (!fin.eof())`!'],
  }),

  makeOopTopic({
    id: 'oop-file-read-write',
    moduleNumber: 4,
    title: 'Reading and Writing of Files',
    shortTitle: 'File Reading & Writing',
    difficulty: 'Beginner',
    estimatedMinutes: 18,
    subtopics: ['Text Formatted I/O', 'Line-by-Line getline', 'File Copying'],
    learningObjectives: [
      'Write structured text records cleanly with `<<` and read them with `>>` or `getline()`.',
    ],
    whatIsIt:
      'Text file reading and writing transfers formatted strings and numbers between C++ variables and human-readable text files.',
    definition:
      'Formatted text I/O converts binary numbers to ASCII text on output (`fout << score`) and parses ASCII tokens back into numbers on input (`fin >> score`).',
    whyNeedIt:
      'CSV tables, configuration files, and readable reports rely on text serialization for cross-platform debugging.',
    detailedExplanation: [
      '`fin >> word` stops at whitespace; `getline(fin, fullLine)` preserves spaces across an entire line.',
      'Always separate written fields with spaces or newlines so subsequent extraction can distinguish adjacent tokens!',
    ],
    syntax: `ofstream out("grades.txt");
out << "Asha 94" << endl;
out.close();
ifstream in("grades.txt");
in >> name >> score;`,
    workingPrinciple: ['Converts native ints/doubles into ASCII bytes on write and parses digits back on read.'],
    realWorldAnalogy: 'Recording ledger rows in plain English on paper so both humans and computers can inspect them.',
    diagramNote: 'Formatted fields flow cleanly between variables and text lines.',
    algorithmSteps: ['Write paired key/score records.', 'Read them back into variables and print.'],
    cppCode: `#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ofstream out("scores.txt");
    out << "Asha 95\\nRavi 88\\n";
    out.close();

    ifstream in("scores.txt");
    string name; int marks;
    while (in >> name >> marks) {
        cout << name << ":" << marks << " ";
    }
    cout << endl;
    return 0;
}`,
    cppInputOutput: { input: 'scores.txt', output: 'Asha:95 Ravi:88' },
    codeExplanations: [{ statement: 'while (in >> name >> marks)', detail: 'Extracts paired string + int cleanly per record.' }],
    dryRun: {
      sampleInput: 'Asha 95 / Ravi 88',
      steps: [{ step: '1', variables: 'name=Asha, marks=95', state: 'Record 1', note: 'Printed Asha:95' }, { step: '2', variables: 'name=Ravi, marks=88', state: 'Record 2', note: 'Printed Ravi:88' }],
      finalOutput: 'Asha:95 Ravi:88',
    },
    timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)', explanation: 'Linear in file byte count n.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Streams record-by-record in constant RAM.' },
    commonMistakes: ['Writing adjacent numbers without spaces (`fout << a << b;`), making them parse back merged into one giant number!'],
    interviewQuestions: [{ question: 'How do you read full lines containing spaces instead of single words?', answer: 'Use `std::getline(fin, line)` instead of `fin >> word`.' }],
    mcq: [{ id: 'mcq-frw-1', question: 'Why might `fin >> name` stop halfway through `"Asha Rao"`?', options: ['File corrupt', '`>>` stops at whitespace', 'String too long', 'Missing binary flag'], correctIndex: 1, explanation: 'Stream extraction `>>` treats spaces as token delimiters.' }],
    practicePrompts: [{ id: 'pp-frw-1', question: 'Copy all lines from `src.txt` to `dst.txt` counting total lines copied.', hint: 'Use `while (getline(in, line))`.', solution: 'Write `out << line << "\\n"; lines++;` inside loop.' }],
    revisionNotes: ['Always put spaces/newlines between serialized fields; use `getline()` for multi-word lines.'],
  }),

  makeOopTopic({
    id: 'oop-file-sequential-random',
    moduleNumber: 4,
    title: 'Sequential Access and Random Access File Processing',
    shortTitle: 'Sequential & Random Access',
    difficulty: 'Intermediate',
    estimatedMinutes: 24,
    subtopics: ['Sequential Scan', 'seekg & tellg (Get Pointer)', 'seekp & tellp (Put Pointer)', 'ios::beg / cur / end'],
    learningObjectives: [
      'Move file get/put pointers directly using `seekg()`, `seekp()`, `tellg()`, and `tellp()`.',
      'Contrast `O(n)` sequential scan vs `O(1)` fixed-width random-access record lookup.',
    ],
    whatIsIt:
      'Sequential access reads/writes bytes from start to finish in order, whereas Random Access jumps directly to any byte offset using `seekg()` (input pointer) and `seekp()` (output pointer).',
    definition:
      '`seekg(offset, dir)` repositions the read cursor relative to `ios::beg`, `ios::cur`, or `ios::end`; `tellg()` reports the current read byte offset.',
    whyNeedIt:
      'Database indexes and fixed-record files jump directly to record #10,000 in `O(1)` without scanning records 0..9,999 first.',
    detailedExplanation: [
      'Remember `g` = Get (reading: `seekg`/`tellg`); `p` = Put (writing: `seekp`/`tellp`).',
      'Three anchor directions: `ios::beg` (from byte 0), `ios::cur` (from current position), `ios::end` (relative to end of file, usually negative offset).',
    ],
    syntax: `ifstream fin("alphabet.txt");
fin.seekg(3, ios::beg); // Jump directly to 4th byte (index 3)
cout << (char)fin.get() << " pos=" << fin.tellg();`,
    workingPrinciple: ['Updates internal byte cursor immediately without reading preceding bytes.'],
    realWorldAnalogy: 'Cassette tape fast-forward scanning linearly (Sequential) vs clicking timestamp 32:10 directly on an MP3 scrub bar (Random Access).',
    diagramNote: 'File cursor jumps directly to offset 3 via seekg(3, ios::beg).',
    algorithmSteps: ['Write "ABCDEFG" to file.', 'Call seekg(4, ios::beg).', 'Read byte -> \'E\'.'],
    cppCode: `#include <iostream>
#include <fstream>
using namespace std;

int main() {
    ofstream fout("alpha.txt");
    fout << "ABCDEFG";
    fout.close();

    ifstream fin("alpha.txt");
    fin.seekg(4, ios::beg);
    char ch = fin.get();
    cout << "Offset 4 char = " << ch << endl;
    return 0;
}`,
    cppInputOutput: { input: '"ABCDEFG", seekg(4, beg)', output: 'Offset 4 char = E' },
    codeExplanations: [{ statement: 'fin.seekg(4, ios::beg);', detail: 'Repositions read cursor straight to 0-based byte 4 (\'E\').' }],
    dryRun: {
      sampleInput: 'ABCDEFG, seekg(4)',
      steps: [{ step: '1', variables: 'cursor=4, ch=E', state: 'Random Seek', note: 'Skipped A,B,C,D cleanly in O(1)' }],
      finalOutput: 'Offset 4 char = E',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'OS lseek repositions cursor in O(1).' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Reads only target byte/record.' },
    commonMistakes: ['Confusing `seekg` (for reading) with `seekp` (for writing).'],
    interviewQuestions: [{ question: 'What do the letters g and p stand for in `seekg` and `seekp`?', answer: '`g` = get pointer (input/reading); `p` = put pointer (output/writing).' }],
    mcq: [{ id: 'mcq-sr-1', question: 'Which call moves the read pointer 10 bytes backward from the end of an open `ifstream`?', options: ['fin.seekp(-10, ios::end)', 'fin.seekg(-10, ios::end)', 'fin.tellg(-10)', 'fin.seekg(10, ios::beg)'], correctIndex: 1, explanation: 'Use `seekg` for input reading with negative offset relative to `ios::end`.' }],
    practicePrompts: [{ id: 'pp-sr-1', question: 'Compute total file size in bytes using `seekg(0, ios::end)` and `tellg()`.', hint: 'Open at end and read cursor position.', solution: 'fin.seekg(0, ios::end); auto bytes = fin.tellg();' }],
    revisionNotes: ['g = get (read); p = put (write); `ios::beg`, `ios::cur`, `ios::end`.'],
  }),

  makeOopTopic({
    id: 'oop-file-binary-ops',
    moduleNumber: 4,
    title: 'Binary File Operations',
    shortTitle: 'Binary File I/O',
    difficulty: 'Intermediate',
    estimatedMinutes: 22,
    subtopics: ['ios::binary', 'write() & read()', 'reinterpret_cast<char*>', 'Fixed-Width Bytes'],
    learningObjectives: [
      'Store raw fixed-width memory representations via `write()` and `read()` with `ios::binary`.',
      'Compare space & speed benefits of binary files vs variable-width text files.',
    ],
    whatIsIt:
      'Binary file operations transfer exact raw in-memory bytes (`reinterpret_cast<char*>`) directly to/from disk using `.write()` and `.read()` without ASCII conversion.',
    definition:
      '`fout.write(reinterpret_cast<const char*>(&obj), sizeof(obj));` writes exact fixed bytes in `ios::binary` mode; `.read()` restores them symmetrically.',
    whyNeedIt:
      'Writing `1000000` in text costs 7+ bytes plus formatting CPU time, whereas binary stores it in fixed 4 bytes, enabling `O(1)` record indexing via `seekg(k * sizeof(T))`!',
    detailedExplanation: [
      'Always pass `ios::binary` so OS does not corrupt byte `0x0A` into `\\r\\n`.',
      'Never serialize raw pointers (`int*` or `std::string`) blindly as raw bytes—pointers store temporary RAM addresses invalid on the next run!',
    ],
    syntax: `fout.write(reinterpret_cast<const char*>(&rec), sizeof(rec));
fin.read(reinterpret_cast<char*>(&rec), sizeof(rec));`,
    workingPrinciple: ['Copies contiguous `sizeof(T)` bytes verbatim between variable memory and disk stream.'],
    realWorldAnalogy: 'Snapshotting a physical box exactly as packed rather than typing out an itemized inventory sheet and re-boxing it later.',
    diagramNote: 'Raw fixed-byte record serialization & deserialization via write/read.',
    algorithmSteps: ['Open binary output file.', 'Write int record raw bytes.', 'Read back into fresh variable.'],
    cppCode: `#include <iostream>
#include <fstream>
using namespace std;

int main() {
    int outVal = 2026;
    ofstream fout("num.bin", ios::binary);
    fout.write(reinterpret_cast<const char*>(&outVal), sizeof(outVal));
    fout.close();

    int inVal = 0;
    ifstream fin("num.bin", ios::binary);
    fin.read(reinterpret_cast<char*>(&inVal), sizeof(inVal));
    cout << "Binary Restored = " << inVal << endl;
    return 0;
}`,
    cppInputOutput: { input: 'outVal=2026', output: 'Binary Restored = 2026' },
    codeExplanations: [{ statement: 'fout.write(..., sizeof(outVal));', detail: 'Stores exact raw memory bytes without text parsing.' }],
    dryRun: {
      sampleInput: 'outVal=2026',
      steps: [{ step: '1', variables: 'bytes=4', state: 'Serialized', note: '2026 saved directly in binary buffer' }, { step: '2', variables: 'inVal=2026', state: 'Deserialized', note: 'Restored exact int value' }],
      finalOutput: 'Binary Restored = 2026',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Fixed `sizeof(T)` copy without decimal-string conversion.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Compact fixed 4 bytes for int.' },
    commonMistakes: ['Writing an object containing `std::string` or `Node*` with raw `.write()` (writes heap pointer address instead of characters!).'],
    interviewQuestions: [{ question: 'Why is it unsafe to write a class containing a `std::string` directly with `fout.write((char*)&obj, sizeof(obj))`?', answer: '`std::string` holds internal pointers to heap memory; writing the pointer bits saves a dead memory address instead of the string text!' }],
    mcq: [{ id: 'mcq-fbin-1', question: 'Which methods perform raw unformatted binary file transfers in C++?', options: ['<< and >>', 'write() and read()', 'get() and put()', 'getline() and print()'], correctIndex: 1, explanation: '`write()` and `read()` copy raw bytes cleanly.' }],
    practicePrompts: [{ id: 'pp-fbin-1', question: 'How many bytes does an array of 5 ints take in binary vs `"1000000 "` in text?', hint: 'Compare `5 * 4 = 20` vs `5 * 8 = 40`.', solution: 'Binary always guarantees fixed `5 * sizeof(int) = 20` bytes regardless of digit count!' }],
    revisionNotes: ['Binary `.write()`/`.read()` works great ONLY for trivially copyable (POD) fixed-size types without raw pointers.'],
  }),

  makeOopTopic({
    id: 'oop-classes-file-ops',
    moduleNumber: 4,
    title: 'Classes and File Operations',
    shortTitle: 'Classes & Serialization',
    difficulty: 'Intermediate',
    estimatedMinutes: 24,
    subtopics: ['save() / load() Methods', 'Fixed char[] Buffers', 'Object Persistence'],
    learningObjectives: [
      'Equip a class with encapsulated `save()` and `load()` serialization methods cleanly.',
      'Persist object fields safely using either structured text format or fixed POD buffers.',
    ],
    whatIsIt:
      'Classes and file operations combine OOP encapsulation with persistent storage so objects know how to serialize and deserialize their own private state.',
    definition:
      'Providing `save(ostream&)` and `load(istream&)` member methods keeps private members protected while allowing objects containing `std::string` or complex invariants to persist cleanly.',
    whyNeedIt:
      'Encapsulated `save()`/`load()` guarantees even objects with `std::string` fields serialize their actual characters safely rather than dangling pointer bits.',
    detailedExplanation: [
      'When objects own non-POD members like `std::string`, prefer formatted `save(fout)` / `load(fin)` methods writing lengths/tokens rather than raw `sizeof(*this)`.',
      'Encapsulation stays intact because `save` and `load` are member functions inside the class!',
    ],
    syntax: `class User {
    string name; int level;
public:
    void save(ofstream& out) const { out << name << " " << level << "\\n"; }
    void load(ifstream& in)        { in >> name >> level; }
};`,
    workingPrinciple: ['Object delegates its own field persistence cleanly through stream methods.'],
    realWorldAnalogy: 'Smart luggage packing itself neatly into storage crates and unpacking back into full setup automatically.',
    diagramNote: 'Object save() -> fstream channel -> Disk -> load() reconstructs Object cleanly.',
    algorithmSteps: ['Construct Employee object.', 'Call emp.save(fout).', 'Restore fresh Employee via restored.load(fin).'],
    cppCode: `#include <iostream>
#include <fstream>
#include <string>
using namespace std;

class Employee {
    string name;
    int salary;
public:
    Employee(string n = "", int s = 0) : name(n), salary(s) {}
    void save(ofstream& out) const { out << name << " " << salary << "\\n"; }
    void load(ifstream& in) { in >> name >> salary; }
    void show() const { cout << name << " -> $" << salary << endl; }
};

int main() {
    Employee e1("Neha", 75000);
    ofstream out("emp.txt");
    e1.save(out); out.close();

    Employee e2;
    ifstream in("emp.txt");
    e2.load(in);
    e2.show();
    return 0;
}`,
    cppInputOutput: { input: 'Employee("Neha", 75000)', output: 'Neha -> $75000' },
    codeExplanations: [{ statement: 'e1.save(out); ... e2.load(in);', detail: 'Safe object serialization preserving encapsulation and `std::string` safety.' }],
    dryRun: {
      sampleInput: 'Employee("Neha", 75000)',
      steps: [{ step: '1', variables: 'emp.txt="Neha 75000"', state: 'Saved', note: 'Private fields persisted cleanly' }, { step: '2', variables: 'e2.name=Neha, salary=75000', state: 'Loaded', note: 'Reconstructed in new object e2' }],
      finalOutput: 'Neha -> $75000',
    },
    timeComplexity: { best: 'O(k)', average: 'O(k)', worst: 'O(k)', explanation: 'Linear in serialized object field size k.' },
    spaceComplexity: { auxiliary: 'O(k)', explanation: 'Holds deserialized string name.' },
    commonMistakes: ['Passing `ifstream` / `ofstream` by value instead of by reference (`ofstream&`) — streams are non-copyable!'],
    interviewQuestions: [{ question: 'Why must `ofstream` parameters ALWAYS be passed by reference (`ofstream&`)?', answer: 'Standard C++ stream objects delete their copy constructor because duplicating an active OS file handle makes no sense.' }],
    mcq: [{ id: 'mcq-cfo-1', question: 'How must `ofstream` be passed into `void save(ofstream ...)`?', options: ['By value `ofstream`', 'By reference `ofstream&`', 'As `const int`', 'Via static cast'], correctIndex: 1, explanation: 'Stream classes are non-copyable; always pass by reference.' }],
    practicePrompts: [{ id: 'pp-cfo-1', question: 'Validate `salary >= 0` inside `load()` so corrupted files cannot create negative salaries.', hint: 'Read into temporary variables first before assigning.', solution: 'Read `s`; assign only if `s >= 0`.' }],
    revisionNotes: ['Always pass streams by reference (`ostream&`/`istream&`); prefer save/load methods for objects with `std::string`.'],
  }),

  makeOopTopic({
    id: 'oop-structs-file-ops',
    moduleNumber: 4,
    title: 'Structures and File Operations',
    shortTitle: 'Structs & Binary Records',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    subtopics: ['POD Struct Records', 'Fixed-Length char[] Fields', 'Random Record Seek'],
    learningObjectives: [
      'Design POD (Plain Old Data) fixed-size structs suitable for binary file record tables.',
      'Calculate direct byte offsets `(recordIndex * sizeof(Record))` for `O(1)` lookup.',
    ],
    whatIsIt:
      'Structures with fixed-width fields (POD structs) map directly onto fixed-byte disk records, making sequential dumps and random-access binary updates fast and predictable.',
    definition:
      'A trivially copyable `struct` using fixed primitive fields (no pointers or `std::string`) can be written, indexed (`n * sizeof(Struct)`), and read as uniform fixed-length file records.',
    whyNeedIt:
      'Classic database record storage systems use fixed-size structs so record #50 can be updated in place with `seekp(50 * sizeof(Rec))` without rewriting the whole file.',
    detailedExplanation: [
      'Notice why POD structs in binary databases use `int id; double gpa;` instead of `std::string`—every record takes identical bytes (`sizeof(Record)`).',
      'To update record `k` (0-indexed), compute `k * sizeof(Record)` and jump directly using `seekg` / `seekp`.',
    ],
    syntax: `struct Record { int id; int score; };
fout.write(reinterpret_cast<const char*>(&r), sizeof(r));`,
    workingPrinciple: ['Uniform record stride guarantees `seekg(index * sizeof(Record))` lands cleanly on record `index`.'],
    realWorldAnalogy: 'Numbered safety deposit boxes all identical in width—finding Box #42 takes zero searching because every box is 10 cm wide (`42 * 10`).',
    diagramNote: 'Fixed-width POD Struct records aligned cleanly in binary file slots.',
    algorithmSteps: ['Write two POD struct records.', 'Seek directly to Record #1.', 'Verify fields match Record #1.'],
    cppCode: `#include <iostream>
#include <fstream>
using namespace std;

struct Record {
    int id;
    int score;
};

int main() {
    Record r1{101, 88}, r2{102, 96};
    ofstream fout("recs.bin", ios::binary);
    fout.write(reinterpret_cast<const char*>(&r1), sizeof(r1));
    fout.write(reinterpret_cast<const char*>(&r2), sizeof(r2));
    fout.close();

    Record target{0, 0};
    ifstream fin("recs.bin", ios::binary);
    fin.seekg(sizeof(Record), ios::beg); // Jump directly to 2nd record!
    fin.read(reinterpret_cast<char*>(&target), sizeof(target));
    cout << "Record #1: id=" << target.id << ", score=" << target.score << endl;
    return 0;
}`,
    cppInputOutput: { input: 'r1{101,88}, r2{102,96}', output: 'Record #1: id=102, score=96' },
    codeExplanations: [{ statement: 'fin.seekg(sizeof(Record), ios::beg);', detail: 'Skips Record #0 directly in O(1) to read Record #1.' }],
    dryRun: {
      sampleInput: '2 fixed binary records',
      steps: [{ step: '1', variables: 'offset=sizeof(Record)', state: 'Seeked', note: 'Jumped straight to Record #1' }, { step: '2', variables: 'id=102, score=96', state: 'Read', note: 'Restored second struct cleanly' }],
      finalOutput: 'Record #1: id=102, score=96',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Random access record lookup is O(1).' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Holds single struct in RAM.' },
    commonMistakes: ['Putting `std::string` inside a binary POD struct written raw—breaks cross-run loading and fixed record sizes.'],
    interviewQuestions: [{ question: 'How do you overwrite only the 4th (0-indexed 3) record in a binary file?', answer: 'Open with `ios::in | ios::out | ios::binary`, call `f.seekp(3 * sizeof(Record))`, then call `f.write(...)`.' }],
    mcq: [{ id: 'mcq-sfo-1', question: 'In a binary file of `struct Student { int id; double gpa; };`, which byte offset starts the 5th record (index 4)?', options: ['4', '4 * sizeof(Student)', '5 * sizeof(Student)', 'sizeof(int) * 4'], correctIndex: 1, explanation: 'Zero-based record `i` always begins at `i * sizeof(Record)` bytes.' }],
    practicePrompts: [{ id: 'pp-sfo-1', question: 'Count total records in `recs.bin` dynamically.', hint: 'Seek to `ios::end` and divide `tellg() / sizeof(Record)`.', solution: 'long count = fin.tellg() / sizeof(Record);' }],
    revisionNotes: ['Fixed-size POD structs + `ios::binary` + `seekg(i * sizeof(T))` power `O(1)` record databases.'],
  }),
];
