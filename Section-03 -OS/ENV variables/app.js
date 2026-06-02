
//This is done when we are running on admin mode in VS code we change the System var 	


const exec =require('child_process')

exec(`powershell -Command "setx Variable_Name 'Node.js '"`)


