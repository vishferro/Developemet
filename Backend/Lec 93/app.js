


//const fs = require("fs")   //common js

 const { writeFile } = require("fs");
const fs = require("fs/promises"); // promise based
// console.log("1")

//fs.writeFileSync("hello.text" , " fggjdf ghkfdf fgj vishal")

//console.log(" fhdsfiu")



//this is callback -based  method
// fs.writeFileSync("hello.text" , " fggjdf  jdfh hdskh  khuf ghkfdf fgj vishal" , () =>{
//     if(err){
//         console.log("error");
//     }
//     console.log(" write");
// },);


//promise based asynchronus

// async function writeFile(data){
//     try{

//     const data = await fs.writeFile("hello.texr" , " this is promise")
//     }
//     catch(error){

//     }
// }
// writeFile()
// console.log("2")


async function readFile(params) {
    try {

        const data = await fs.readFile("hello.text")
        console.log(data);
    }
    catch (error) {
        console.log(error.message)

    }
}
//readFile()
 let student  = {
    name:"vishal",
    age : 20,
    gender: " male"
 };

async function writejson(){
    try{
        await fs.writeFile("student.json" , JSON.stringify(student, null , 3))

    }
    catch(error){
        console.log(error.message)
    }
}
//writejson();

async function readjson(){
    try{
        const data = await fs.readFile("student.json" , "utf8");
        console.log(JSON.parse(data));
    }
    catch(error){
        console.log(error.message);

    }
}
readFile()
