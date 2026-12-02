const ab = new ArrayBuffer(1);
const view = new DataView(ab);
view.setUint8(0, 255);
console.log(view.getUint8(0));
console.log(view.getInt8(0));