import fs from 'fs/promises'

//btoa() in node js 
const a = await fs.readFile('text.txt','utf-8')

console.log(a);


//atob ()

fs.writeFile('file.txt','YWJj','base64')



// or 

const a1 = await fs.readFile('text.txt')

const buffercontxt= a1.toString('base64')


fs.writeFile('file.txt',buffercontxt)
console.log(buffercontxt);


//for base64Url 
//1  = is not used for padding , if it is in last it will be removed in the url 
// base64 use + / it will be replaced with - and _ in url 

