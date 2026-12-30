// console.log("Hello World")
// console.log("3+6="+(3+6))
// console.log("This is a log message")
// console.log("Goodbye!")
// console.error("This is an error message")
// console.warn("This is a wrning message")
// console.info("This is an iformation message")
// console.debug("This is a debug message")
// console.log(process.platform)
// console.log(global.Lnumber)
// global.Lnumber="51"
// console.log(global.Lnumber)
// process.on('exit',function(){
//     console.log('good')
// })

// const{EventEmitter}=require('events');
// const eventEmitter=new EventEmitter();
// eventEmitter.on('lunch', ()=>{
//     console.log('Welcome')
// });
// eventEmitter.emit('lunch');
// eventEmitter.emit('lunch');

// const shyam = require("./xyz");
// console.log("hello",shyam);

const os = require("os");
console.log("Free Memory :", os.freemem());
console.log("Total Memory:", os.totalmem());
console.log("Platform:", os.platform());
console.log("Architecture :", os.arch());
console.log("CPU Info :", os.cpus());
console.log("Home Directory:", os.homedir());
console.log("Hostname:", os.hostname());