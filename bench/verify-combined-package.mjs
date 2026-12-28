// Verify actual candidate archive identity, installed bytes and export boundary.
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,statSync,existsSync,writeFileSync} from 'node:fs';
import {resolve,join,relative} from 'node:path';
import {createHash} from 'node:crypto';
const hash=(path,algorithm='sha256',encoding='hex')=>createHash(algorithm).update(readFileSync(path)).digest(encoding);
const json=p=>JSON.parse(readFileSync(p,'utf8'));
const evidence=resolve(process.env.COMBINED_EVIDENCE??'tmp/combined-evidence');
const report=json(join(evidence,'candidate-pack.json'))[0],archive=resolve('tmp/candidate-pack',report.filename),consumer=resolve('tmp/candidate-pack/consumer'),installed=join(consumer,'node_modules/gigachess');
const manifest=json(join(installed,'package.json')),source=json('package.json'),baseline=json('tmp/parent-src/package.json'),lock=json(join(consumer,'package-lock.json')).packages['node_modules/gigachess'];
const sri='sha512-'+hash(archive,'sha512','base64');
assert.equal(report.integrity,sri);assert.equal(lock.integrity,sri);assert.equal(lock.version,manifest.version);assert.equal(manifest.name,source.name);assert.equal(manifest.version,source.version);
assert.deepEqual(manifest.exports,baseline.exports);assert.deepEqual(manifest.dependencies??{},{});assert.deepEqual(manifest.optionalDependencies??{},{});assert.deepEqual(manifest.peerDependencies??{},{});
function checkExports(x){if(typeof x==='string'){if(x.includes('*'))return;assert(existsSync(resolve(installed,x)),x);}else if(x&&typeof x==='object')for(const v of Object.values(x))checkExports(v);}
checkExports(manifest.exports);
for(const p of ['README.md','LICENSE','CHANGELOG.md','THIRD_PARTY_NOTICES.md','docs/MIGRATION-v0.9.0.md'])assert(existsSync(join(installed,p)),p);
const walk=(dir)=>readdirSync(dir).flatMap(n=>{const p=join(dir,n);return statSync(p).isDirectory()?walk(p):[p]});
assert(!existsSync(join(installed,'src')),'Unexpected raw source in archive');
const files=walk(join(installed,'dist')).filter(p=>p.endsWith('.js')||p.endsWith('.d.ts')||p.endsWith('.d.ts.map')).map(p=>{
 const name=relative(installed,p),compiled=resolve(name),a=hash(p),b=hash(compiled);assert.equal(a,b,name);return {file:name,sha256:a};
});
assert(files.length>40);
writeFileSync(join(evidence,'candidate-package-identity.json'),JSON.stringify({version:manifest.version,archiveFilename:report.filename,archiveSRI:sri,archiveSha256:hash(archive),runtimeDependencies:0,installedFiles:files,exports:manifest.exports},null,2)+'\n');
console.log('Exact candidate archive integrity, installed build bytes, stable exports and zero runtime dependencies verified',sri);
