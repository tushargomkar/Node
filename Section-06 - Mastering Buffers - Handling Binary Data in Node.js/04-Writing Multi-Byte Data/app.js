const a = new ArrayBuffer(4)

const view = new DataView(a)

//int16 will take 2byte  to writte the char  

view.setUint16(0,256)
view.setUint16(2,260)

console.log(a,view.getInt16(0))
console.log(a,view.getInt16(2))



//we can set the endines of this how to write we can set LE and BE 
view.setUint16(0,260)    //Big endian 
view.setUint16(2,260,true)  //Little endian 


console.log(a,view.getInt16(0))
console.log(a,view.getInt16(2,true))



//int 32 will take 4 byte of char to writ in memory 


//we can set the endines of this how to write we can set LE and BE 
view.setUint32(0,2600)    //Big endian 
// view.setUint16(2,260,true)  //Little endian 


console.log(a,view.getInt32(0))
console.log(a,view.getInt32(0))
// console.log(a,view.getInt16(2,true))
