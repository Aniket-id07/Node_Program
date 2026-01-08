const {Transform} = require("stream");

//create transform stream

const uppercaseStream =  new Transform({
    transform(chunk,encoding,callBack){
        const result = chunk.toString().toUpperCase();
        callBack(null,result);
    }
});

process.stdin
.pipe(uppercaseStream)
.pipe(process.stdout);