function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let ampm = "AM";

  if (hours >= 12) {
    ampm = "PM";
    if (hours > 12) hours -= 12;
  }

  if (hours === 0) hours = 12;

  document.getElementById("hours").innerText =
    hours.toString().padStart(2, "0");
  document.getElementById("minutes").innerText =
    minutes.toString().padStart(2, "0");
  document.getElementById("seconds").innerText =
    seconds.toString().padStart(2, "0");
  document.getElementById("ampm").innerText = ampm;
}

setInterval(updateClock, 1000);
updateClock();
