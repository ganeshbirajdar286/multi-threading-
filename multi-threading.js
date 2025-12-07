import  path from "node:path"
import { fileURLToPath } from "node:url";
import {Worker} from "node:worker_threads"
import { readdir } from "node:fs/promises";
// the multi-threading can be achieve a=by tw ways 
//1)send data to worker by workerData 
// 2)send data t worker useing message-port vice vasa
     // if we use messageport then if worker wnt send data to to it parent mean multi-theerating.js  it uses parentPort.postmessage()



const __filename=fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename)
const WORKER_FILE_PATH=path.join(__dirname,"worker.js")

function runWorker({filepath,filename}){
      return new Promise((resolve, reject) => {
    const worker =new Worker(WORKER_FILE_PATH,{
        workerData:{
            imagepath:filepath,
            filename
        },   // in workerData write that data that we have to share to worker  
    })
    worker.on("message", resolve);
      worker.on("error", reject);
      worker.on("exit", code => {
        if (code !== 0) reject(new Error(`Exit code: ${code}`));
      });
      })
    }

async function main() {
   const INPUT_DIR=path.join(__dirname,"input-images")
   
 const files =await readdir(INPUT_DIR)// read the content inside  a folder
 console.log(
  files
 );
  const imageFiles=files.filter((file)=>/\.(jpg|jpeg|png|webp)$/i.test(file));

  const startTime=Date.now()


   // this is problematic ==>100files-->100worker ==>worker pool should be use
     const imagepromises=imageFiles.map(async(file)=>{
       const filepath=path.join(INPUT_DIR,file)
       const data =await  runWorker({
        filepath,filename:file
       })
               return data
    })

    const result =await Promise.all(imagepromises)

  const totaltime=Date.now()-startTime
console.log("=".repeat(46));
console.log("multi-threading PROCESSING");
console.log("=".repeat(46));
console.log(`Total time:${totaltime}ms (${(totaltime / 1000).toFixed(2)}s)`);
console.log("=".repeat(46));

    
}
main()