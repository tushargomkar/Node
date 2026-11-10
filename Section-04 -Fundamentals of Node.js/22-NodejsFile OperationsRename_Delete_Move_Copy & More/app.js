import { copyFile } from 'node:fs/promises'
import {rename} from 'node:fs/promises'

//rename 
rename('app.js','index.js')


//copy
await copyFile('index.js','app.js')
