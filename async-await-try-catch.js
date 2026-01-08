function checkAge(Age){
    return new Promise((resolve,reject)=>{
        if(Age>18){
            console.log('Access allowed');
        }else{
            console.log("Access Denied");
        }
    });
}

async function verify() {
    try{
        const result = await checkAge(18);
        console.log(result);
    }catch(error){
        console.log(error);
    }
    
}
verify();