const $ = document;

let hourElem = $.querySelector("#hour");
let minutesElem = $.querySelector("#minutes");
let secondElem = $.querySelector("#second");

setInterval(() => {
  let time = new Date();
  let hour = time.getHours();
  let min = time.getMinutes();
  let sec = time.getSeconds();

  hourElem.innerHTML = hour < 10 ? "0" + hour : hour;
  minutesElem.innerHTML = min < 10 ? "0" + min : min;
  secondElem.innerHTML = sec < 10 ? "0" + sec : sec;
}, 1000);
