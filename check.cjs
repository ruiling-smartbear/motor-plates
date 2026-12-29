const fs=require('node:fs'),assert=require('node:assert/strict')
const cars=JSON.parse(fs.readFileSync(__dirname+'/cars.js','utf8').trim().replace(/^const cars = /,'').replace(/;$/,''))
for(const key of ['id','image','url']) assert.equal(new Set(cars.map(c=>c[key])).size,cars.length,key)
for(const c of cars){
 for(const key of ['name','brand','hall','credit','detail','body'])assert(c[key]?.trim(), key+' '+c.id)
 for(const key of ['licenseUrl','reference','url'])assert(new URL(c[key]).protocol==='https:',key+' '+c.id)
 assert(Number.isSafeInteger(c.id)&&c.id>0)
 assert(/^[\w-]+\.(jpg|png)$/.test(c.image)&&fs.statSync(__dirname+'/photos/'+c.image).size>10000)
}
console.log(cars.length+' entries OK')
