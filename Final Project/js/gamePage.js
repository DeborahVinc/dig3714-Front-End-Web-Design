// JavaScript source code
let imageOne = document.getElementById("imageOne");
let imageTwo = document.getElementById("imageTwo");
let bodySection = document.getElementById("bodySection");
let introText = document.getElementById("introText");
let exitButton = document.getElementById("exitButton");

let savedValues = JSON.parse(localStorage.getItem("userProfile"));
if(savedValues){
    introText.textContent = "Hey " + savedValues.gameName + "! This is a Demo Game Page!";

}

imageOne.addEventListener("click",function(){
    bodySection.innerHTML = "";
    let demoBox = document.createElement("div");
    demoBox.style.backgroundColor = "darkslategrey";
    demoBox.style.display = "flex";
    demoBox.style.justifyContent = "center";
    demoBox.style.alignItems = "center";
    demoBox.style.height = "300px";
    demoBox.style.margin = "70px";
    demoBox.style.marginBottom = "10px";
    bodySection.appendChild(demoBox);
    let demoBoxText = document.createElement("p");
    let demoBoxTextWords = document.createTextNode("Numbers Game Demo!");
    demoBoxText.style.color = "burlywood";
    demoBoxText.appendChild(demoBoxTextWords);
    demoBox.appendChild(demoBoxText);
})

imageTwo.addEventListener("click",function(){
    bodySection.innerHTML = "";
    let demoBox = document.createElement("div");
    demoBox.style.backgroundColor = "darkslategrey";
    demoBox.style.display = "flex";
    demoBox.style.justifyContent = "center";
    demoBox.style.alignItems = "center";
    demoBox.style.height = "300px";
    demoBox.style.margin = "70px";
    demoBox.style.marginBottom = "10px";
    bodySection.appendChild(demoBox);
    let demoBoxText = document.createElement("p");
    let demoBoxTextWords = document.createTextNode("Coin Flip Demo!");
    demoBoxText.style.color = "burlywood";
    demoBoxText.appendChild(demoBoxTextWords);
    demoBox.appendChild(demoBoxText);
})

exitButton.addEventListener("click",function(){
    window.location.href = "main.html";
})