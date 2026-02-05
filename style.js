let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");

const cmpchoice = () => {
    const options = ["rock", "paper", "scissor"];
    const randindx = Math.floor(Math.random() * 3);
    return options[randindx];
}

const drawGame = () => {
    msg.innerText = "Game was Draw. Play again.";
    msg.style.backgroundColor = "#081b31";
};




const playgame = (userchoice) => {
    let msg = document.querySelector("#msg");
    
    //Generate computer choice
    const compchoice = cmpchoice();
    


    const userwin = () => {
    msg.innerText = `You Win ! ${userchoice} beats ${compchoice}`;
    msg.style.backgroundColor = "Green";
    }
    const userlose = () => {
        msg.innerText = `You Lose ! ${compchoice} beats ${userchoice}`;;
        msg.style.backgroundColor = "red";
    }

    if (userchoice === compchoice) {
        //Draw The Game
        drawGame();
    }
    else if (userchoice === "rock" && compchoice === "scissor") {
        //user win the game
        userscore++;
        userwin();
        
    }
    else if (userchoice === "rock" && compchoice === "paper") {
        //user lose the game
        compscore++;
        userlose();
    }
    
    else if (userchoice === "paper" && compchoice === "scissor") {
        //comp win the game
        compscore++;
        userlose();
        
    }
    else if (userchoice === "paper" && compchoice === "rock") {
        //user wins the game
        userscore++;
        userwin();
        
    }
    
    else if (userchoice === "scissor" && compchoice === "rock") {
        //comp win the game
        compscore++;
        userlose();
        
    }
    else if (userchoice === "scissor" && compchoice === "paper") {
        //user wins the game
        userscore++;
        userwin();
        
    }
    
    else {
        console.log("invalid input");
    }
    let user_score = document.querySelector("#user-score");
    user_score.innerText = userscore;
    let comp_score = document.querySelector("#comp-score");
    comp_score.innerText = compscore;


    let endbtn = document.querySelector("button");
    endbtn.addEventListener("click", () => {
        if(userscore > compscore){
            alert(" Congratulation,You Win The Game ")
        }else if(userscore<compscore){
            alert("So Sad ! You Lose The Game");
        }else{
            alert("Game is Draw !");
        }
        endbutn = false;
    })
}
endbutn = true;
const disableBoxes = () => {
  for (let choice of choices) {
    choice.disabled = true;
  }
};
if(endbutn === true){
    choices.forEach((choice) => {
        choice.addEventListener("click", () => {
            const userchoice = choice.getAttribute("id");
            // console.log("choice was clicked", userchoice);
            playgame(userchoice);
        })
    })
}else{
    disableBoxes();

}