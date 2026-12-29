// Temporary qualification-only screening: exact v3, but defer the existing
// iterator class, state symbol and prototype wiring until first reverse.
// No candidate runtime source is changed in this research commit.
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const file=process.argv[2];
let s=readFileSync(file,'utf8');
const method='reversed(): Iterable<Square> { return new DescendingIterator(this); }';
assert(s.includes(method));
s=s.replace(method,'reversed(): Iterable<Square> { return descendingIterator(this); }');
const start=s.indexOf('type DescendingState=');
assert(start>=0);
const prefix=s.slice(0,start),body=s.slice(start);
const end='Object.setPrototypeOf(DescendingIterator.prototype,Object.getPrototypeOf(Object.getPrototypeOf([][Symbol.iterator]())));';
assert(body.trimEnd().endsWith(end));
s=prefix+'let descendingFactory: ((source:SquareSet)=>IterableIterator<Square>)|undefined;\n'
 +'function descendingIterator(source:SquareSet):IterableIterator<Square>{\n'
 +'  return (descendingFactory??=createDescendingFactory())(source);\n'
 +'}\nfunction createDescendingFactory() {\n'+body
 +'  return (source:SquareSet)=>new DescendingIterator(source);\n}\n';
writeFileSync(file,s);
