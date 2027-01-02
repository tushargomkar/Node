import fs from 'fs'
import { createGunzip } from 'zlib';


const readStream = fs.createReadStream('chars.txt' ,{highWaterMark:4})

//highWaterMark is the actually internal buffer for the stream

// readStream.on('data',(chunk)=>{
//   console.log(chunk);
// })

readStream.on('readable',()=>{
  console.log(readStream.readableLength);
  console.log(readStream.read(1));
  console.log(readStream.readableLength);

})


