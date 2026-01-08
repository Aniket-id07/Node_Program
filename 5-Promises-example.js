const task = new Promise((resolve,reject)=>{
    let Success = true;
    if(Success){
        resolve("Task Completed");
    } else{
        reject("Task Failed");
    }
});
task
.then(result => console.log("result"))
.catch(error=> console.log("error"));

//Promises handels async results.