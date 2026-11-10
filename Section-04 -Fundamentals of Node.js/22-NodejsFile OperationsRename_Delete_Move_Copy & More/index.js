import { unlink,rmdir,rm, writeFile } from 'node:fs/promises'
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

writeFile('style.css','')