import fs from 'node:fs/promises'

const filePath=process.argv[2]
const wordToFind = process.argv[3]?.toLocaleLowerCase()
const data = await fs.readFile(filePath)
const content =data.toString()
const words = content.toLocaleLowerCase().split(/\W/).filter(Boolean)
const result = {}

for (const word of words) {
  result[word] = Object.hasOwn(result, word) ? result[word] + 1 : 1  
}
if (wordToFind) {
  if (Object.hasOwn(result, wordToFind)) {
    console.log(result[wordToFind])
  } else {
    console.log('word not found ' + wordToFind)
  }
} else {
  console.log(result)
}