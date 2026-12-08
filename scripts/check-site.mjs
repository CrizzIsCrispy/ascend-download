import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
const read=p=>fs.readFileSync(p,'utf8');
const release=JSON.parse(read('latest.json'));
if(!Number.isInteger(release.versionCode)||!/^\d+\.\d+(?:\.\d+)*(?:-[a-z0-9]+(?:-[a-z0-9]+)*)?$/i.test(release.versionName)||release.apk!=='ASCEND.apk')throw Error('Invalid release metadata');
const version=release.versionName.split('-')[0];
for(const p of [release.apk,'ASCEND-V'+version+'.apk']){
 const bytes=fs.readFileSync(p);
 if(bytes.length!==release.bytes||crypto.createHash('sha256').update(bytes).digest('hex')!==release.sha256.toLowerCase())throw Error('APK mismatch: '+p);
}
for(const page of ['index.html','ascend.html','preview-v13.html','horizon-preview-11.html']){
 const html=read(page);
 for(const [,src] of html.matchAll(/(?:src|href)="(assets\/[^"?]+)(?:\?[^"]*)?"/g)){
  if(!fs.existsSync(src))throw Error('Missing asset: '+src);
  if(src.endsWith('.js'))new vm.Script(read(src),{filename:src});
 }
 for(const [,code] of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi))new vm.Script(code,{filename:page});
}
console.log('Website assets, script syntax and release APK checks passed.');
