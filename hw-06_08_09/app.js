const readline = require('readline');
const k = 33

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Please enter your weight: ",(answer)=> {

    console.log(`${answer*k} cc`)
    console.log(`${(answer*k)/100} L`)

    

    rl.close();
});
