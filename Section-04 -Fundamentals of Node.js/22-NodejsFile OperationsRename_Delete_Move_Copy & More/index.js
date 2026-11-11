import { watch } from 'node:fs'
import { unlink,rmdir,rm, writeFile, mkdir, stat } from 'node:fs/promises'
import { cp } from 'node:fs/promises'
import { copyFile } from 'node:fs/promises'
import {rename} from 'node:fs/promises'

//rename 
// rename('app.js','index.js')


//copy  we can give the path in this also c\\:drived\filename
// copyFile('index.js','app.js')


// CP copy directory 

// cp('./src',"C:\\Users\\tusha\\OneDrive\\Desktop\\src",{recursive:true})


//move using rename 

// rename('app.js',"C:\\Users\\tusha\\OneDrive\\Desktop\\app.js")

//delete the file in node js 
// unlink('app copy.js')

//removing the folder only remove the empty dir 
// rmdir('testdelete')

//remove dir with files
// rm('src',{recursive:true})


//creating the file
// writeFile('style.css','')


//create directory
// mkdir('src',{recursive:true})

//use to get the stat for the file
// const status =await stat('index.js')

// console.log(status)

//monitort the chnaes in the file
// watch('file.txt',(eventType,fileName)=>{
//   console.log(eventType,fileName)
// })