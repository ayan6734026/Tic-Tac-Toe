let boxes=document.querySelectorAll(".box");
let msgContainer=document.querySelector(".msg_container")
let msg=document.querySelector("#msg");
let newBtn=document.querySelector(".new-btn");
let resetBtn=document.querySelector(".reset-btn");


let turnO=true;

const winPatterns= [ //2D array (Also called as array in array)
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

boxes.forEach((box)=>{
    box.addEventListener("click",(h)=>{
        if(turnO){
            box.innerText="O";
            turnO=false;
        } else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        checkWinner();
    })
})

const showWinner=(player)=>{
    msg.innerText = `Congratulations, The Winner is ${player} `;
    msgContainer.classList.remove("hide");
    console.log(msgContainer.classList);
    dissableBoxes();
}

const dissableBoxes=()=>{
    for (let box of boxes){
        box.disabled=true;
    }
}
 const enableBoxes=()=>{
    let turnO=true;
    for (let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
 }

const newGame =()=>{
    enableBoxes();
    msgContainer.classList.add("hide");

}

const checkWinner = ()=>{
    for (patterns of winPatterns){ //Take each array from winPatterns one by one and store it in the variable patterns
        let pos1val=boxes[patterns[0]].innerText;
        let pos2val=boxes[patterns[1]].innerText;
        let pos3val=boxes[patterns[2]].innerText;

        if(pos1val !="" && pos2val !="" && pos3val !=""){
            if(pos1val === pos2val && pos2val === pos3val){
                showWinner(pos1val);
            }
        }
    }
}

resetBtn.addEventListener("click",newGame);
newBtn.addEventListener("click",newGame);



