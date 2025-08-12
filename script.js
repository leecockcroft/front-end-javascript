

const app=(()=>{

const detailsCta = document.querySelectorAll(".shareButton");
const shareDiv = document.querySelector(".share-div");
const shareDivCta = document.querySelector(".shareDivCta");






const showDiv =()=>{
    
    shareDiv.classList.toggle('showDiv');
      
   

}


const hideDiv =()=>{
    
    shareDiv.classList.toggle('none');
    

}

const EventHandler =()=>{

detailsCta.forEach(()=>{

addEventListener("click",showDiv);




})



}


return {
    init:()=>{
        EventHandler()
    }
}


})()

app.init();