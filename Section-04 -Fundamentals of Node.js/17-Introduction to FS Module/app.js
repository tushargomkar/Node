import fs from 'node:fs/promises'




  //  Learning from topic : INTRO TO FS MODUlE 
  //  -------------------
  //  1. fs is a built-in module providing an API to interact with files in a system.
  //  2. It provides both synchronous and asynchronous methods to read, write, and manipulate files.
  //  3. There is another method to read file content without using above methods, which is by using promises;
  //  4. Our promised method is performant as it doesn't block other operations to be performed. 
  //  5. It is recommended to create a performant application by using promises readfile method as it runs on seperate thread
  //  6. It doesn't block your main thread allowing other operation to be performed meanwhile.
  //  7. If, not using character encoding as second parameter, we get buffer which we will cover in further lesson. 
  //  8. If we use character encoding , it returns a string code which is human readable.

// const contentBuffer=fs.readFileSync('./index.html')
// console.dir(contentBuffer.toString())


// // or 

// const content=fs.readFileSync('./index.html','utf-8')
// console.log(content)


// fs.readFile(new URL('./text.txt', import.meta.url), (err, data) => {
//   if (err) {
//     console.error(err)
//     return
//   }

//   console.log(data.toString())
// })

let a =0
setInterval(()=>{
  if(a<15){

  a++
  console.log(a)}
},5)

const data=await fs.readFile('./text.txt')

console.log("reading done")

console.log('End')

