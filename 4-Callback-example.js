function Hello(name,callback){
    console.log("hello" + name);
    callback();

}
 function message(){
    console.log("Welcome to Pune");
 }

 Hello( 
    "Aniket",message
 );
