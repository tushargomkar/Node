const a =new ArrayBuffer(0.5 *1024 *1024 *1024)

const view =new DataView(a)


for( i=0;i<view.byteLength; i++){
    view.setUint8(i, i+1)

}

console.log(view)