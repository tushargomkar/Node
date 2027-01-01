// import fs from 'fs/promises'
import fs from 'fs'


//time 67.5 mls
// memeory 130mb
//cpu 1%
// console.time()
// const charData = await fs.readFile('../../Utils/7.Arrays - Copy.mp4')

// console.timeEnd()
// console.log(charData);
// console.log(charData.byteLength);

console.time()


const readBuffer =fs.createReadStream("../../Utils/7.Arrays - Copy.mp4",{
  highWaterMark: 1*1024*1024  // default is 64 kb but we can set it , i have set it to 1 mb
})

readBuffer.on('data',(chunkBufer)=>{
  fs.appendFileSync('base64.mp4',chunkBufer)
})

readBuffer.on('end', () => {
  console.timeEnd()
})




const charBuff = fs.createReadStream('chars.txt',{highWaterMark:8})
let readCount =0
let bytesRead =0
const totalBytes = fs.statSync('chars.txt').size
charBuff.on('data',(chunk)=>{
  bytesRead += chunk.length
  readCount++;
  console.log('[.....copying',(bytesRead/totalBytes)*100,'%]');
})

charBuff.on('end',()=>{
  console.log(readCount)
})