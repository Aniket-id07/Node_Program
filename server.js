const http =  require("http");

const server = http.createServer((req,res)=>{
    res.writeHead(200,{"content-type": "text/plain"});
    res.write("Hello Its Aniket");
    res.end();
});
server.listen(3000,()=>{
    console.log("Server Running at http://localhost:3000");
});