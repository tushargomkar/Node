import fs from 'fs/promises'

const contextBuffer =await fs.readFile('./text.txt')

console.log(contextBuffer)

let binaryString=''

contextBuffer.forEach((el)=>{
  binaryString+=el.toString(2) + " "
})

console.log(binaryString)