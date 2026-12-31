import fsPromisess from 'fs/promises'  //async Io  
import fs from 'fs'

setTimeout(()=>{
  console.log('hi');
})

//async Io non bloking
// const buffer = await fsPromisess.readFile('file.txt','utf-8')

// console.log(buffer)


//sync Io  bloking
const data = fs.readFileSync('file.txt','utf-8')
console.log(data);
