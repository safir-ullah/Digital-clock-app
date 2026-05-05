function updateClock() {

    let now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // add 0 if less than 10
    if (hours < 10) hours = "0" + hours;
    if (minutes < 10) minutes = "0" + minutes;
    if (seconds < 10) seconds = "0" + seconds;

    document.getElementById("time").innerHTML =
        hours + ":" + minutes + ":" + seconds;
}

// update every second
setInterval(updateClock, 1000);

// first load
updateClock();