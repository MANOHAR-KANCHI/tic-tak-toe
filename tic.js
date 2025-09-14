let boxes=document.querySelectorAll(".box");
let reset=document.querySelector("#reset");
let newb=document.querySelector("#newgame");
let winmsg=document.querySelector(".winmsg");
let msg=document.querySelector("#msg");
let container=document.querySelector("main");
let turnO=true;
let count=0;
//arrays is used to store winning patterns{ex:{0,1,2},{3,4,5},{6,7,8}}-2D array
const winpatterns=[
    [0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,5,8],[2,4,6,],[3,4,5],[6,7,8]
];
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO===true){
            //playerO
            box.innerText="O";
            box.style.color="white";
            turnO=false;
            count++;
        }else{
             box.innerText="X"
             box.style.color="#b0413e";
             turnO=true;
             count++;
        }
        box.disabled=true;//to make sure a button can be clicked only once
      let isWinner= checkwinnner();
      if(count===9 && !isWinner ){
       draw();}
    });
});
const checkwinnner=()=>{
        for(let pattern of winpatterns){
        
            let pos1=boxes[pattern[0]].innerText;
            let pos2=boxes[pattern[1]].innerText;
            let pos3=boxes[pattern[2]].innerText;
            if(pos1!=""&&pos2!=""&&pos3!=""){
                if(pos1==pos2&&pos2==pos3){
                    console.log("Winner!",pos1);
                    showwinner(pos1);
                    for(let box of boxes){
                        box.disabled=true;
                    }
                    return true;
                }
            }

        }
       };
       const draw=()=>{
        if(count==9){
        msg.innerText=`Match is draw,Play again!!`;
        winmsg.classList.remove("hide");
        container.classList.add("hide");
        }
       }

 const showwinner=(winner)=>{
        msg.innerText=`Congratulations!!,Winner is ${winner}`;
        winmsg.classList.remove("hide");
        container.classList.add("hide");
        };
 const resetgame=()=> {
         turnO=true;
         count=0;
         for(let box of boxes){
            box.disabled=false;
            box.innerText="";
         }
         winmsg.classList.add("hide");
         container.classList.remove("hide");
        };
       reset.addEventListener("click",resetgame);
       newb.addEventListener("click",resetgame);