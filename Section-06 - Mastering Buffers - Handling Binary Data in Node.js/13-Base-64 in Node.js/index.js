import fs from 'fs/promises'


const img =await fs.readFile('./favicon/favicon-16x16.png','base64')

fs.writeFile('imgText.txt',img)

console.log(img)


//above i have read the file in base64 formate and added that in the text file 

// now i will read that text and wriet in the PNg file 


const text =await fs.readFile('imgText.txt','utf-8')

fs.writeFile('a.png',text,'base64')


//''''''''''''''''''''''''''''''''''''''''''''''''''''''''''


const readingScript= await fs.readFile('script.js','base64')

fs.writeFile('script.txt',readingScript)



// dowing that for video 

const readingVideo =await fs.readFile('video/6353275-hd_1920_1080_30fps.mp4','base64')

fs.writeFile('videoBase64.txt',readingVideo)