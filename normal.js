import { Jimp } from "jimp";
import  path from "node:path"
import { fileURLToPath } from "node:url";
import { mkdir, readdir } from "node:fs/promises";

const __filename=fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename)
const output_dir ="normal-output"
const OUTPUT_DIR=path.join(__dirname,output_dir)



async function processingImage(imagepath,filename){
    const outputsubdirpath=path.join(OUTPUT_DIR,filename.split(
      "."
    )[0])
     await mkdir(outputsubdirpath,{recursive:true})  // this use create folder and but i want  to  create folder/subfolder/childfolder it is not normally create we have to write recursive true to do it and $ mkdir -p  folder/subfloder this commond for terminal 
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

}

async function main(){
  const INPUT_DIR=path.join(__dirname,"input-images")
  const files =await readdir(INPUT_DIR)// read the content inside  a folder
  const imageFiles=files.filter((file)=>/\.(jpg|jpeg|png|webp)$/i.test(file));

  const startTime=Date.now()
     imageFiles.map(async(file)=>{
       const filepath=path.join(INPUT_DIR,file)
  await  processingImage(filepath,file)
   })
  const totaltime=Date.now()-startTime
console.log("=".repeat(46));
console.log("NORMAL PROCESSING");
console.log("=".repeat(46));
console.log(`Total time:${totaltime}ms (${(totaltime / 1000).toFixed(2)}s)`);
console.log("=".repeat(46));

    
}

main()