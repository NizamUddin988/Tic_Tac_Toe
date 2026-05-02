 let boxes = document.querySelectorAll(".box");
        let resetbtn = document.querySelector("#reset");
        let newbtn = document.querySelector("#new");
        let msgcon = document.querySelector(".can");
        let winn = document.querySelector("#msg");
        let turnO = true;
        const winpatt = [
            [0,1,2],
            [0,3,6],
            [0,4,8],
            [1,4,7],
            [2,5,8],
            [2,4,6],
            [3,4,5],
            [6,7,8],
    ];
    const resetgame = () => {
        turnO = true;
        enableboxes();
        msgcon.classList.add("hide");
    };
    boxes.forEach((box)=>{
box.addEventListener("click",()=>{
    if(turnO){
        box.innerText = "O";
        turnO = false;
    }
    else{
        box.innerText = "X";
        turnO = true;
    }
    box.disabled = true;
    checkwin();
  });
});
const disableboxes = () => {
    for(let box of boxes){
        box.disabled = true;
        
    }
};
const enableboxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";    }
};
const showWinner = (winner) => {
    winn.innerText = `Congratulations, winner is ${winner}`;
    msgcon.classList.remove("hide");
    disableboxes();
};
    const checkwin = () => {
        for(pattern of winpatt){
            let pos1val = boxes[pattern[0]].innerText;
            let pos2val = boxes[pattern[1]].innerText;
            let pos3val = boxes[pattern[2]].innerText;
            if(pos1val !="" && pos2val !="" && pos3val!=""){
                if(pos1val===pos2val && pos2val===pos3val){
                    console.log("winner",pos1val);
                    showWinner(pos1val);
                }
            }

        }

    }
    newbtn.addEventListener("click",resetgame);
    resetbtn.addEventListener("click",resetgame);