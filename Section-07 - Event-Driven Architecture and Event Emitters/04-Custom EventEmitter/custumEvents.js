class MyEventEmitter{

  constructor(){
    this._events={}
  }

  on(eventName , handler){
    if(this._events[eventName]){
      this._events[eventName].push(handler)
    }else{
      this._events[eventName]=[handler]
    }

  }

  emmit(eventName,...arg){
    if(this._events[eventName]){
      this._events[eventName].forEach(event => {
        event(...arg)
      });
    }
  }
}


const abd = new MyEventEmitter()
  
abd.on('abc',(a=0,b=0,c=0)=>{
  console.log('hi',a,b,c);
})


abd.emmit('abc',1,2,3)

console.log(abd);