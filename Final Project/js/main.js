// JavaScript source code
let startbuttonPlace = document.getElementById("startButton");
let startDivArea = document.getElementById("startDiv");

startbuttonPlace.addEventListener("click",function(event){
    startDivArea.innerHTML = "";

    ////////////////////////////////////////////////////////////////////////////
    let nameArea = document.createElement("span");
    let nameAreaText = document.createTextNode("Name: ");
    nameArea.appendChild(nameAreaText);
    startDivArea.appendChild(nameArea);
    let nameInput = document.createElement("input");
    nameInput.type = "text"; 
    nameInput.placeholder = "Enter your name...";
    nameInput.name = "Name";
    nameArea.appendChild(nameInput);
    nameInput.style.marginBottom = "30px"
    nameInput.style.marginTop = "60px"

    let lineBreak = document.createElement("br");
    startDivArea.appendChild(lineBreak);

    let ageArea = document.createElement("span");
    let ageAreaText = document.createTextNode("Age: ");
    ageArea.appendChild(ageAreaText); 
    startDivArea.appendChild(ageArea);
    let ageInput = document.createElement("input");
    ageInput.type = "number"; 
    ageInput.placeholder = "Enter your age...";
    ageInput.name = "Age";
    ageArea.appendChild(ageInput);
    ageInput.style.marginBottom = "30px"

    let lineBreakTwo = document.createElement("br");
    startDivArea.appendChild(lineBreakTwo);

    let gameNameArea = document.createElement("span");
    let gameNameAreaText = document.createTextNode("Game Name: ");
    gameNameArea.appendChild(gameNameAreaText); 
    startDivArea.appendChild(gameNameArea);
    let gameNameInput = document.createElement("input");
    gameNameInput.type = "text"; 
    gameNameInput.placeholder = "Enter your game name...";
    gameNameInput.name = "Game Name";
    gameNameArea.appendChild(gameNameInput); 
    gameNameInput.style.marginBottom = "30px"

    let lineBreakThree = document.createElement("br");
    startDivArea.appendChild(lineBreakThree);

    let buttonOne = document.createElement("button");
    startDivArea.appendChild(buttonOne);
    buttonOne.textContent = "Create Account"; 
    buttonOne.style.fontSize = "20px";

    ////////////////////////////////////////////////////////////////////////////
    // Functions
    function validate(data){
        if(data.name == "Name"){
            if(data.value == "" || !/^[A-Za-z]+$/.test(data.value)){
                return -1;
            }
        } else if(data.name == "Age"){
            if(data.value == ""){
                return -1;
            }
        } else if(data.name == "Game Name"){
            if(data.value == ""){
                return -1;
            }
        }
        return 0;
    }

    ////////////////////////////////////////////////////////////////////////////
    let allInput = document.querySelectorAll("input");
    for(let data of allInput){
        let hintMessage = null;
        data.addEventListener("blur",function(event){
            if(hintMessage){
                hintMessage.remove();
            }
            hintMessage = document.createElement("span");
            if(validate(data) == "-1"){
                let disapproveMessage = document.createTextNode("Invalid: " + data.name);
                hintMessage.appendChild(disapproveMessage);
                data.parentElement.appendChild(hintMessage);
                hintMessage.style.color = "rgb(150, 15, 15)";
            } else{
                let approvedMessage = document.createTextNode("Valid"); 
                hintMessage.appendChild(approvedMessage); 
                data.parentElement.appendChild(hintMessage);
                hintMessage.style.color = "rgb(25, 85, 65)";
                
            }
        })

    }
    ////////////////////////////////////////////////////////////////////////////
    let errorMessage = null;
    buttonOne.addEventListener("click",function(event){
        let flag = 0;
        for(let data of allInput){
            if(validate(data) == -1){
                flag = -1;
                break;
            }
        }
        if(flag == 0){
            let userProfile = {name: nameInput.value.trim(), age: ageInput.value.trim(), gameName: gameNameInput.value.trim(), }
            localStorage.setItem("userProfile",JSON.stringify(userProfile));
            startDivArea.innerHTML = "";
            startDivArea.style.padding = "50px"

            ////////////////////////////////////////////////////////////////////////////
            let backstoryOne = document.createElement("p");
            let backstoryOneText = document.createTextNode("Hey " + nameInput.value.trim() + "!");
            backstoryOne.appendChild(backstoryOneText);
            startDivArea.appendChild(backstoryOne); 
            backstoryOne.style.marginBottom = "30px";
            backstoryOne.style.fontSize = "30px";

            let backstoryTwo = document.createElement("p");
            let backstoryTwoText = document.createTextNode(" Welcome to Gamz Play! Your game name is "+ gameNameInput.value + "!You are " + ageInput.value + " years old huh! That's amazing!");
            backstoryTwo.appendChild(backstoryTwoText); 
            startDivArea.appendChild(backstoryTwo); 
            backstoryTwo.style.marginBottom = "30px";
            backstoryTwo.style.fontSize = "20px";
        
            let backstoryThree = document.createElement("p");
            let backstoryThreeText = document.createTextNode("Are you ready to start the games? (if so click ready)");
            backstoryThree.appendChild(backstoryThreeText); 
            startDivArea.appendChild(backstoryThree); 
            backstoryThree.style.marginBottom = "30px"

            let buttonTwo = document.createElement("button");
            startDivArea.appendChild(buttonTwo);
            buttonTwo.textContent = "Ready!"; 
            buttonTwo.style.fontSize = "20px";

            buttonTwo.addEventListener("click",function(event){
                startDivArea.remove();
                window.location.href = "gamesPage.html";
            })
        } else{
            if(errorMessage){
                errorMessage.remove();
            }
            errorMessage = document.createElement("span");
            let errorMessageText = document.createTextNode("Please enter the info or fix error(s)");
            errorMessage.appendChild(errorMessageText);
            startDivArea.appendChild(errorMessage);
            errorMessage.style.display = "flex";
            errorMessage.style.justifyContent = "center";
            errorMessage.style.marginTop = "7px";
            errorMessage.style.color = "rgb(150, 15, 15)";
        }
    })
})


/////////////////////////////////////////////////////////////////////////////////////////////////////