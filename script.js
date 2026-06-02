
// Variables

let seconds = 0;

let minutes = 0;

let hours = 0;

let timer = null;


// Select Elements

const display = document.getElementById("display");

const startBtn = document.getElementById("startBtn");

const pauseBtn = document.getElementById("pauseBtn");

const resetBtn = document.getElementById("resetBtn");

const lapBtn = document.getElementById("lapBtn");

const lapList = document.getElementById("lapList");


// Start Stopwatch

startBtn.addEventListener("click", function(){

    if(timer !== null){

        clearInterval(timer);

    }

    timer = setInterval(stopwatch, 1000);

});


// Stopwatch Function

function stopwatch(){

    seconds++;

    if(seconds == 60){

        seconds = 0;

        minutes++;

    }

    if(minutes == 60){

        minutes = 0;

        hours++;

    }

    let h = hours < 10 ? "0" + hours : hours;

    let m = minutes < 10 ? "0" + minutes : minutes;

    let s = seconds < 10 ? "0" + seconds : seconds;

    display.innerHTML = `${h} : ${m} : ${s}`;

}


// Pause Stopwatch

pauseBtn.addEventListener("click", function(){

    clearInterval(timer);

});


// Reset Stopwatch

resetBtn.addEventListener("click", function(){

    clearInterval(timer);

    seconds = 0;

    minutes = 0;

    hours = 0;

    display.innerHTML = "00 : 00 : 00";

    lapList.innerHTML = "";

});


// Record Lap Time

lapBtn.addEventListener("click", function(){

    if(display.innerHTML !== "00 : 00 : 00"){

        let li = document.createElement("li");

        li.innerText = display.innerHTML;

        lapList.appendChild(li);

    }

});