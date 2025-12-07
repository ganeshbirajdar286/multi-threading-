import worker_threads, { parentPort, workerData } from "node:worker_threads"
import  path from "node:path"
import { fileURLToPath } from "node:url";
import { mkdir, readdir } from "node:fs/promises";
import { Jimp } from "jimp";

const __filename=fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename)
const output_dir ="multi-thread-output"
const OUTPUT_DIR=path.join(__dirname,output_dir)




async function processingImage(){
    const {imagepath,filename}=workerData;
    const outputsubdirpath=path.join(OUTPUT_DIR,filename.split(
      "."
    )[0])
     await mkdir(outputsubdirpath,{recursive:true})  //  
    const image = await Jimp.read(imagepath);

     const tasks=[
      {
        name:"thumbnail",
        operation:async()=>{
          const cloned =image.clone() // to clone image 
          image.resize({ w: 150,h:150 });
          await cloned.write(path.join(outputsubdirpath,"thumbnail.jpg"));
        }
      },
      {
        name:"small",
        operation:async()=>{
          const cloned =image.clone() // to clone image 
          image.resize({ w: 300,h:300 });
          await cloned.write(path.join(outputsubdirpath,"small.jpg"));
        }
      },
       {
        name:"medium",
        operation:async()=>{
          const cloned =image.clone() // to clone image 
          image.resize({ w: 600,h:600 });
          await cloned.write(path.join(outputsubdirpath,"medium.jpg"));
        }
      },
      {
        name:"large",
        operation:async()=>{
          const cloned =image.clone() // to clone image 
          image.resize({ w: 1200,h:1200 });
          await cloned.write(path.join(outputsubdirpath,"large.jpg"));
        }
      },
       {
        name:"grayscale",
        operation:async()=>{
          const cloned =image.clone() // to clone image 
          cloned.greyscale();
          await cloned.write(path.join(outputsubdirpath,"grayscale.jpg"));
        }
      },
       {
        name:"blur",
        operation:async()=>{
          const cloned =image.clone() // to clone image 
          cloned.blur(5);
          await cloned.write(path.join(outputsubdirpath,"blur.jpg"));
        }
      },
     ]
     tasks.map(async(task)=>{
     await task.operation();
     })

     parentPort.postMessage({success:true,filename})

}


processingImage()