const timer = document.getElementById("timer");

const updateTimer = () => {
    const liveTime = new Date();

    const hrs = liveTime.getHours();
    const mins = liveTime.getMinutes();
    const secs = liveTime.getSeconds();

    timer.innerHTML = `${hrs}:${mins}:${secs}`
}
//Runs once when page starts
updateTimer();
//Updates with each second
setInterval(updateTimer, 1000);