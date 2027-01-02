import fs, { fstat } from 'fs'

const readStrem = fs.createReadStream('chars.txt',{highWaterMark:4})
let readCount= 0
readStrem.on('data',(chunk)=>{   
  readCount++;
  // if(readStrem.readableHighWaterMark === readStrem.bytesRead) with out usign the var
  if(readCount ==1){
     fs.writeFileSync('new.txt',chunk)
  }else{
     fs.appendFileSync('new.txt',chunk)
  }
 
  readStrem.pause() 
 setTimeout(() => readStrem.resume(), 500);
})



setInterval(()=>{
  readStrem.resume()
},200)


readStrem.on('pause',()=>{
  console.log('stream is paused ');
})

readStrem.on('resume',()=>{
  console.log('stream is resume ');
})