

function sum (...args){
  return args.reduce((curr,acc)=>curr+acc)
}


function product (...args){
  return args.reduce((curr,acc)=>curr*acc)
}


module.exports={
  sum,
  product
}

//Another way to use it 
// module.exports.sum=sum;
// module.exports.product=product



console.log(module)