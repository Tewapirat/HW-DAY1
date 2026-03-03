const readline = require('readline')

rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Please enter your score: ",(answer)=>{
    
    
    if(answer > 100 || answer < 0){
        console.log("ERROR")
    }
    else if(answer>=90){
        console.log("4")
    } else if (answer>= 80 && answer <= 89){
        console.log("3")
    }else if (answer>= 70 && answer <= 79){
        console.log("2")
    }else if (answer>= 60 && answer <= 69){
        console.log("1")
    }else{
         console.log("0")
    }

    rl.close()
});