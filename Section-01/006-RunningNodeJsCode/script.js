const fs=require('fs')

process.chdir(__dirname)
//Writing the File 

fs.writeFileSync("C:\\Users\\tusha\\Downloads\\text.txt",'Writing in the file ')
//Reading the File 
//const text= fs.readFileSync("./text.txt")
const text= fs.readFileSync("C:\\Users\\tusha\\Downloads\\text.txt")

console.log(text.toString())
console.log(global)
console.log(globalThis) //browser has windown obj and node has global obj 
console.log('End')


// Access to File System
// We can runn apps throuhg node js 

// start chrome 
// we can also use file path of exe of any path 
// start "C:\Program Files\Microsoft Office\root\Office16\WINWORD.EXE"  on powersell or teminal

require('child_process').exec('start "" "C:\\Program Files\\Microsoft Office\\root\\Office16\\WINWORD.EXE"')