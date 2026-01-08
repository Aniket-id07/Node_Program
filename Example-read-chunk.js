// const fs = require("fs");


// //create readable Stream (for 20bytes per chunk)
// const readStream =  fs.createReadStream("input.txt",{
//         highWaterMark:20 , // chunk size
//             encoding : "utf8"  //for converting txt file
// });
// console.log("reading File in chunks");


// //data event chunk recieved
// readStream.on("data",(chunk)=>{
//     console.log("chunk Reacieved");
//     console.log(chunk);
//     console.log("--------");
// });

// readStream.on("end",()=>{
//     console.log("File Reading Is complete");
// });

  

const buff = Buffer.from("Hello");

console.log(buff);

console.log(buff.toString());  // tostring  is used to convert buffer to normal form.