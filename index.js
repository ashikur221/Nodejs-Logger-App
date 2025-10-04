const path = require('path');
const fs = require('fs');
const inputArguments = process.argv.slice(2);
const text = inputArguments.join(" ");

console.log(text);

if(!text){
    console.log('X please provide a message to log')
    console.log("Example: node index.js Hello world !")
    process.exit(1);
}

const filePath = path.join(__dirname, 'log.txt');
console.log(filePath)
fs.appendFile(filePath, text + '\n', {encoding: 'utf-8'}, () => {
    console.log('Your log added successfully !')
})