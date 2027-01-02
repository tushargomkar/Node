import fs from 'fs'

const readStream = fs.createReadStream('chars.txt')

console.log('----------initial state----------------');
console.log(readStream.readableFlowing);  // initial   null
console.log(readStream.readableEnded);  // ended       false
console.log(readStream.isPaused())     // paused       false


console.log('-------flowing state -------------------');

readStream.on('data',(chunks)=>{
  //console.log(chunks);
})


console.log(readStream.readableFlowing);  //     true
console.log(readStream.readableEnded);  //       false
console.log(readStream.isPaused())     //        false



console.log('--------paused state ------------------');

// readStream.on('data',(chunks)=>{
//   readStream.pause()
//   console.log(readStream.readableFlowing);  //     false
//   console.log(readStream.readableEnded);  //       false
//   console.log(readStream.isPaused())      //       true
// }) 


console.log('--------ended state ------------------');


readStream.on('end',(chunks)=>{  
  console.log(readStream.readableFlowing);  //     true  // this should not be true but this how it is t
  console.log(readStream.readableEnded);  //       true
  console.log(readStream.isPaused())      //       false
}) 