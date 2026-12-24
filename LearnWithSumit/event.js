const EventEmitter=require("events");

const emitter=new EventEmitter();


emitter.on('bellRing',()=>{
    console.log("We should run");
});


emitter.emit('bellRing');

