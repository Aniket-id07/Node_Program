setTimeout(()=>{
    console.log("Task1");

    setTimeout(()=>{
        console.log("Task2");

        setTimeout(()=>{
            console.log("Task3");
        },1000);
    },1000);

},1000);

//callbacks inside callbacks
//to many nested callbacks create callback hell 
