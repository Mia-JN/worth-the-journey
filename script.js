let oceanButton = document.getElementById("ocean");
let historyButton = document.getElementById("history");
let cityButton = document.getElementById("city");
let artButton = document.getElementById("art");
let chillButton = document.getElementById("chill");
let resetButton = document.getElementById("reset-button");

let result = document.getElementById("result");
let resultTitle = document.getElementById("result-title");

// AI helped me use style.display to show the recommended destination when a button is clicked and hide it when the reset button is clicked.
function showDestination(destination) {
    resultTitle.textContent = destination;
    result.style.display = "block";
}

function showSydney() {
    showDestination("Sydney");
}

function showLondon() {
    showDestination("London");
}

function showTokyo() {
    showDestination("Tokyo");
}

function showParis() {
    showDestination("Paris");
}

function showHawaii() {
    showDestination("Hawaii");
}


function resetDestination() {
    resultTitle.textContent = "";
    result.style.display = "none";
}

oceanButton.addEventListener("click", showSydney);
historyButton.addEventListener("click", showLondon);
cityButton.addEventListener("click", showTokyo);
artButton.addEventListener("click", showParis);
chillButton.addEventListener("click", showHawaii);
// AI helped debug the reset button by correcting the function reference in addEventListener.
resetButton.addEventListener("click", resetDestination);