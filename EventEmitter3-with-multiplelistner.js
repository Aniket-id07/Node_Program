const EventEmitter = require("events") 

const emitter = new  EventEmitter();

//first Order
emitter.on("order",()=>{
    console.log("Order Recieved");
});
//Second Order
emitter.on("order",()=>{
    console.log("Preparing Food");
});
//Third Order
emitter.on("order",()=>{
    console.log("Order Served");
});

emitter.emit("order");