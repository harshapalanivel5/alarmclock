let hr = document.getElementById("hr");
let min = document.getElementById("min");
let sec = document.getElementById("sec");

setInterval(()=>{
    
    let time = new Date();

    hr.innerText  =(time.getHours()<10)?"0" + time.getHours() :time.getHours(); 
    min.innerText  =(time.getMinutes()<10)?"0" + time.getMinutes() :time.getMinutes();
    sec.innerText  =(time.getSeconds()<10)?"0" + time.getSeconds() :time.getSeconds();
    
    
    },1000)


let alarm = setInterval( ()=>{
   let text = document.getElementById("time").value;
   let message = document.getElementById("message");

   


   let hrs = hr.innerText;
   let mins = min.innerText;
   let text1 =hrs + ":"+mins ;
   let text2 = text.slice(0,5);
   
   
   console.log(text1);
   console.log(text2);
   
   if(text1 ==text2){
    
    document.getElementById("alarmsound").play().catch(err => console.log("Audio blocked:", err));;
    message.textContent = "Get up";
    clearInterval(alarm);
    
   }
   
   

},1000);



function night(){
  console.log("clicked");
  document.body.classList.toggle("dark");
};