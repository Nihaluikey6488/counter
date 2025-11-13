let h1=document.querySelector("h1")
let increase=document.querySelector("#increase")
let decrease=document.querySelector("#decrease")
let reset=document.querySelector("#reset")
let count=0;


increase.addEventListener("click",function(){
    count++;
    h1.innerHTML=count
    if(count>=0){    
        h1.style.color="black"
    }
})
decrease.addEventListener("click",function(){
    count--;
    h1.innerHTML=count

    if(count<0){
        h1.style.color="red"
    }
})


reset.addEventListener("click",function(){
    h1.innerHTML=0
    count=0
})




