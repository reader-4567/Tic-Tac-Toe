let boxes = document.querySelectorAll(".box");
let main = document.querySelector("main");
let newGame = document.querySelector(".new");
let msgContainer = document.querySelector(".WinnerMsg");
let msg = document.querySelector("#msg");
let reset = document.querySelector(".rst");

let turnO = true;
let count = 0;
let winPattern = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;
        count++;
      
    let isWinner = CheckWinner();

    if (count === 9 && !isWinner) {
      gameDraw();
    }
  });
});

const gameDraw = () => {
  msg.innerText = `Game was a Draw.`;
  msgContainer.classList.remove("hide1");
  main.classList.add("hide2")
  disableBoxes();
};


const CheckWinner = () => {
    for (let pattern of winPattern) {

        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val != "" && pos2val != "" && pos3val != "") {

            if (pos1val === pos2val && pos2val === pos3val) {
                showWinner(pos1val);
                return true;
            }
        }
    }
    return false;
};


const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
}

const showWinner = (winner) => {
    msg.innerText = `Horray!! The Winner is ${winner}`
    msgContainer.classList.remove("hide1");
    main.classList.add("hide2");
    disableBoxes();
};

newGame.addEventListener("click", () => {
    msgContainer.classList.add("hide1");
    main.classList.remove("hide2");
    turnO = true;
    count = 0;
    enableBoxes();
});

const resetGame = () => {
    turnO = true;
    count = 0;
    enableBoxes();
}

reset.addEventListener("click", resetGame);