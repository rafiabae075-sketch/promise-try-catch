function calculateBMI(){
try{
const heightRef=document.querySelector("#height");
const weightRef =document.querySelector("#weight");
console.log("success run")
} catch (err){
    console.log(err);
    alert("something went wrong");
}}
Promises

const weatherPromise= new Promise((resolve,reject)=>
    {
    if(5 == 5) {
        resolve({Message:"lahore weather is 30 degree"});
    } else {
        reject({error:"something went wrong"});
}
}, 2000)
console.log(weatherPromise);

weatherPromise
.then((data)=>{
    console.log(data);
})
.catch((error)=>{
    console.log(err)  })  


