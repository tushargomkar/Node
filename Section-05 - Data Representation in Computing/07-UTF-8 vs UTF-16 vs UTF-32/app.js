import fs, { readFile } from 'fs/promises'


const contentBuffer =await readFile('./text.txt')
let result =""
 contentBuffer.forEach((el)=>{
    result+=String.fromCharCode(el)
 })
console.log(result)