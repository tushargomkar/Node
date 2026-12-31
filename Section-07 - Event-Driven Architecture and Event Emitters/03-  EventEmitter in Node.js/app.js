import EventEmmiter from 'events'

const emmiter = new EventEmmiter()
 emmiter.setMaxListeners=2


emmiter.on('abc',()=>{
  console.log('hi ')
})
// only emit onecs
emmiter.once('one',()=>{
  console.log('one')
})

emmiter.on('y',()=>{
  console.log('y is fired 2 ')
})
emmiter.on('x',()=>{
  console.log('x is fired ')
})

emmiter.on('y',()=>{
  console.log('y is fired ')
})




emmiter.emit('abc')
emmiter.emit('one')
emmiter.emit('one')
emmiter.emit('one')
emmiter.emit('x')
emmiter.emit('y')



console.log('hi1');

