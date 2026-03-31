const bulb = document.getElementById("bulb");
const on = document.getElementById("on");

on.addEventListener("click", onclick);

function onclick() {
  bulb.src = "on_bulb.jpg.png";
}
const off = document.getElementById("off");

off.addEventListener("click", offclick);

function offclick() {
  bulb.src = "off_bulb.jpg.png";
}
