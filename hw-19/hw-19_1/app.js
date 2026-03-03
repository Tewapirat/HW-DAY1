const readline = require('readline')

rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Please input",(ans)=>{
    if(ans >= 90){
        console.log("A")
    }else{
        console.log("Method not implement")
    }

    rl.close()
})

