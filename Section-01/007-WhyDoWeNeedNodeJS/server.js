
const http=require('http')

const server =http.createServer((req,res)=>{
  res.end('Hello Form Node Js Server')
})


server.listen(3000,()=>{
  console.log('Server conneted at 3000')
})