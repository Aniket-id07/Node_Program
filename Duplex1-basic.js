const {Duplex} = require("stream");

const duplex = new Duplex({
    write(chunk,encoding,callBack){
        console.log("writing" ,chunk.toString());
        callBack();//tell Stream writing is done
    },

    //chunk incoming data (Buffer)
    //encoding data format 
    //callback - for work completion 

    read(size){
        this.push("hello from duplex stream \n ");
        this.push(null);//end read
    }
});
//write data into duplex 
duplex.write("hello its from write");


//read data from duplex 
duplex.pipe(process.stdout);  //stdout-for output

