let boxes = document.querySelectorAll(".boxone");
let resetbutton = document.querySelector("#reset");
let msgContainer = document.querySelector(".msgcontainer");
let msg = document.querySelector("#msg");

let turnO = true;

let arr = [["apple", "litchi"], ["potatoe", "mushroom"], ["pants", "shirts"]];


const winpatterns = [[0,1,2], [0,3,6], [0,4,8],[1,4,7], [2,5,8], [2,4,6], [3,4,5], [6,7,8]];

const resetGame = () => {
     turnO = true;
    enableboxes();
    msgContainer.classList.add("hide");
}

boxes.forEach( (boxone) => {
    boxone.addEventListener("click", () => {
        console.log(" the button was clicked");
        if(turnO === true) {
            boxone.innerText = "O";
            turnO = false;
        } else {
            boxone.innerText = "X";
            turnO = true;
        }
        boxone.disabled = true;
        checkWinner();
    } );
});

const disableboxes = () => {
    for(let boxone of boxes){
        boxone.disabled = true;
    }

}

const enableboxes = () => {
    for(let boxone of boxes){
        boxone.disabled = false;
        boxes.innerText = "";
    }

}

const showWinner = (winner) => {
    msg.innerText = `Congratulation, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableboxes();
}

const checkWinner = () => {
    for(pattern of winpatterns) {
        console.log(
            boxes[pattern[0]].innerText,
            boxes[pattern[1]].innerText,
            boxes[pattern[2]].innerText 
        );

        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if(pos1val != ""  && pos2val != "" && pos3val != "") {
            if(pos1val === pos2val && pos2val === pos3val){
                console.log("winner", pos1val);
                showWinner(pos1val);
            }
        }
    };
};


resetBtn.addEventListener("click", resetGame);