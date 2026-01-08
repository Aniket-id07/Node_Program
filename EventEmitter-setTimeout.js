const EventEmitter = require("events") 

const emitter = new  EventEmitter();

emitter.on("Payment" , ()=>{
    console.log("Payment Succefully");
});

setTimeout(()=>{
    emitter.emit("Payment");
},3000);