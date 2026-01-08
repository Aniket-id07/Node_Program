const {Duplex} = require("stream");

const duplex = new Duplex({
    write(chunk,encoding,callBack){
        console.log("You typed:" ,chunk.toString());
        callBack();//tell Stream writing is done
    },


    read(size){
        this.push("type something.....  \n ");
        this.push(null);//end read
    }



});

//read from keyboard - write to duplex
process.stdin.pipe(duplex);

//Duplex Output -> console
duplex.pipe(process.stdout)