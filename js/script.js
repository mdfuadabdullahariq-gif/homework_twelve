
// let heading = document.querySelector("h1")
// console.log(heading.innerText);


// let headingtwo = document.querySelector("headingtwo")
// console.log(headingtwo.innerHTML);


// let color = document.getElementById("color")
// console.log(color);


// let clickBtn = document.getElementById("clickBtn")
// clickbtn.addEventListener("click", ()=>{
//     alert("Why are you pressing the button?");
//     colors.style.background =" tomato";
// });


let darkclickBtn = document.getElementById("darkclickBtn")
let whiteclickBtn = document.getElementById("whiteclickBtn")

darkclickBtn.addEventListener("click", ()=>{
    document.body.style.background = "#000";
});
whiteclickBtn.addEventListener("click", ()=>{
    document.body.style.background = "pink";
});

// function Dark() {
//     document.body.style.background = "#000"
// }