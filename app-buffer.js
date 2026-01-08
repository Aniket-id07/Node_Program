const http = require("http");

const fs = require("fs");

const server =  http.createServer((req,res)=>{
    if(req.url == "/video.mp4"){
        res.writeHead(200,{
            "content-type" : "video/mp4"
        });


        const readStream = fs.createReadStream("video.mp4",{
            highWaterMark: 64 * 1024
        });



        readStream.on("data",(chunk)=>{
            console.log("chunk Recieved");
            console.log("chunk Size",chunk.length,"bytes");
            console.log("is Buffer?",Buffer.isBuffer(chunk));
            console.log("-------------------");

            res.write(chunk);
        });
        readStream.on("end",()=>{
            console.log("video Stream Completed");
            res.end();

        });
    }

    //HTML PAGE 

    else{
        res.writeHead(200,{
            "content-type": "text/html"
        });
        res.end(`<h2>Vedio Streaming (Using Buffer)</h2>
            <video width = "600" controls>
            <source src= "/video.mp4" type = "video/mp4">
            </video>

            `);

    }
});


server.listen(3000,()=>{
    console.log("Server Running on http://localhost:3000");
});