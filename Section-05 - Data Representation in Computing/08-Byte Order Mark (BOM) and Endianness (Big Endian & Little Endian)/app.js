import fs from 'fs/promises'


const contentBuffer =await fs.readFile('./text.txt')

const data=contentBuffer.toString('utf-16le')

console.log(data)