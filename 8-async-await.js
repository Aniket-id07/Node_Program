function doTask(){
    return new Promise(resolve =>{
        setTimeout(()=>{
            resolve("Task Completed")
        },2000);
    });
}

async function runTask() {
    const result = await doTask();
    console.log(result);
    
}
runTask();


//await waits for promises
//code looks synchronous
//still non-blocking