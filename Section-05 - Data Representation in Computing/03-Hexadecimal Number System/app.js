const hexanum=[2,3,'a']
const num=[7,3,2]






// A(10)*16^0=10
// 5*16=80
// 4*256=1024=1114


function digitTONumer(digit,type=10){
  let nums=0
  for(let i=0;i<digit.length;i++){
    if(typeof digit[i]==='string'){
      nums=nums+parseInt(digit[i],type)*Math.pow(type,i)
    }else{
    nums=nums+digit[i]*Math.pow(type,i)}
  }
  return nums;
}

console.log(digitTONumer(hexanum,16))
console.log(digitTONumer(num,16))