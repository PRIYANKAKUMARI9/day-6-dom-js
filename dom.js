

// <!-- 1. Change Text on Button Click -->

// let update=document.querySelector("#hading")
//         let btn=document.getElementById("button")
        

//         btn.addEventListener("click", function(){
//             update.textContent="vivek ji"

//         })



//2. Change Background Color Randomly 

// let btn= document.getElementById("btn");
     
//  btn.addEventListener("click",function(){
//     let color=["pink","yellow","green","black"]
//     document.body.style.backgroundColor=color[Math.floor(Math.random()*color.length)];
//  })




        
//3. Show and Hide Text
// let txt = document.getElementById("txt");
// let btn = document.getElementById("btn");


// btn.addEventListener("click", function() {
//     if(txt.style.display === "none"){
//         txt.style.display = "block";   // Show text
//         btn.innerText = "Hide";        // Button says Hide
//     } else {
//         txt.style.display = "none";    // Hide text
//         btn.innerText = "Show";        // Button says Show
//     }
// });


//another way toggle

// let headding=document.getElementById("txt")
// let btn=document.getElementById("btn")

// btn.addEventListener("click",function(){

//    headding.classList.toggle("hidden");

//    if(headding.classList.contains("hidden")){
//       btn.innerText="show"
//    }
//    else{
//       btn.innerText="hide"
//    }


// })





//4. Counter App

// let count=document.getElementById("count")
// let inc=document.getElementById("inc")
// let dic=document.getElementById("dic")

// let num=0;
// inc.addEventListener("click",function(){
//    num++;
//    count.textContent=num;//textContent replace text words
// })

// dic.addEventListener("click",function(){
//    num --;
//    count.textContent=num;
// })



//5. Change Image on Click


// let btn=document.getElementById("btn")
// let img=document.getElementById("img")

// btn.addEventListener("click",function(){
//    img.src="img2.png"
// })



//6. Simple Light Bulb On/Off
// let btn=document.getElementById("btn");
// let img=document.getElementById("img");

// btn.addEventListener("click",function(){
//    if(img.src.includes("o")){
//       img.src="https://www.w3schools.com/js/pic_bulbon.gif"
//       btn.textContent="off"
//    }
//    else{
//       img.src="https://www.w3schools.com/js/pic_bulboff.gif"
//       btn.textContent="on"
//    }
// })


let pare=document.getElementById("para")
console.log(pare.setAttribute("para","hello"));








