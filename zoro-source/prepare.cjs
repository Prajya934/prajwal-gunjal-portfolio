const fs=require('fs'),{embed}=require('@ternlight/base')
const facts=eval(fs.readFileSync('facts.js','utf8')+';facts')
const a=[]
for (let [i,f] of facts.entries()){
 const examples=f[2].split('|')
 for (const query of [examples.join(' '),f[3],...examples.filter(s=>s.includes(' '))]) a.push([i,Array.from(embed(query),n=>Math.round(n*3000))])
}
fs.writeFileSync('indexvec.txt','const vectors='+JSON.stringify(a))
