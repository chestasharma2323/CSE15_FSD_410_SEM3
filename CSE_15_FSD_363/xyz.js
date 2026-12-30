// ram ={
//     name: "ram",
//     Lnumber: 1,
//     developer: true
// }
// module.exports=ram

const fs=require("fs");
fs.readFile("file.txt","utf8",(err,data)=>{
    console.log(err,data)
})