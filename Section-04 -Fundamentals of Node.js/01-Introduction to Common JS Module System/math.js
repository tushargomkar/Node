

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


// module.exports.sum=sum;
// module.exports.product=product