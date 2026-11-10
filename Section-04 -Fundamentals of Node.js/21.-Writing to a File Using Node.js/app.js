import fs from 'node:fs/promises'

//const data = fs.writeFile('./text.txt','Hi i am adding in the file')
//reading it from the desttop
const contentBuffer = await fs.readFile("C:\\Users\\tusha\\OneDrive\\Desktop\\507555653_1652096865166.jpg")
console.log(contentBuffer)
const data1 = fs.appendFile('./imgae.jpg',contentBuffer)



// setInterval(()=>{
//   fs.writeFile('./text.txt',new Date().toLocaleTimeString())
// },500)



// how to log the error ?

try{
  const contentBuffers = await fs.readFile("C:\\Users\\tusha\\OneDrive\\Desktop\\507555653_165209686fdgfdg5166.jpg")
  const data2 = fs.writeFile('./imgae2.jpg',contentBuffers)
}catch(err){
   fs.appendFile('./error.log',
   `\n\n ${new Date().toLocaleTimeString()}\n${err.message}\n${err.stack}\n ` 
   )
}


