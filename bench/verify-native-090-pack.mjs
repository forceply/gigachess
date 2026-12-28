import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,existsSync} from 'node:fs';
const dir='tmp/native-pack';
const packages=[
 ['gigachess','0.9.0','sha512-M6QYmBFTTVZm+1bQH8C7KwMfgK32YpRqYY/SDKbHago7bfbojfli+Lewt27MnQR3n8qZcN5hCSwP6OXqGeLFBQ=='],
 ['chess.js','1.4.0','sha512-BBJgrrtKQOzFLonR0l+k64A98NLemPwNsCskwb+29bRwobUa4iTm51E1kwGPbWXAcfdDa18nad6vpPPKPWarqw=='],
 ['chessops','0.15.2','sha512-hmszjYaj+ANrWja8NZdo9qEHP/CDMcfsrR6WDHaZ9qYdI+YIeE9HIydt9T/qMS9Sug1QZ3bpGleb+RB7lR8usA==']
];
for(const [name,version,integrity] of packages){
 const actual='sha512-'+createHash('sha512').update(readFileSync(dir+'/'+name+'-'+version+'.tgz')).digest('base64');assert.equal(actual,integrity);
 if(existsSync(dir+'/package-lock.json')){
  const row=JSON.parse(readFileSync(dir+'/package-lock.json')).packages['node_modules/'+name];assert.equal(row.version,version);assert.equal(row.integrity,integrity);
  assert.equal(JSON.parse(readFileSync(dir+'/node_modules/'+name+'/package.json')).version,version);
 }
 console.log(name,version,actual);
}
if(existsSync(dir+'/package-lock.json')){
 const dependency=JSON.parse(readFileSync(dir+'/package-lock.json')).packages['node_modules/@badrap/result'];
 assert.equal(dependency.version,'0.3.1');assert.equal(dependency.integrity,'sha512-ECvpsyZYknoRD0peG1K+UkX5llld3TyK1Ot9Cq2epSoWK19nyzpGKVl98sadSmohu5wHNuiDl+Ex9SVdcIjiFg==');
}
