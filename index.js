let time = 0;
let isdownloading = false;
let interaval;

// let second = 10;

let progressbar = document.querySelector("#progress");
let button = document.querySelector("#btn");
let percenttext = document.querySelector("#percent");
let iconbar = document.querySelector(".icon");

button.addEventListener("click", function () {
  if (isdownloading) return;

  isdownloading = true;
  //   alert("Button was clicked!");
  interaval = setInterval(function () {
    if (time < 100) {
      time++;

      progressbar.style.width = `${time}%`;
      percenttext.textContent = `${time}%`;
      button.textContent = "downloading.....";

      iconbar.style.color = "red";
    } else {
      clearInterval(interaval);
      button.textContent = "downloaded completed";

      setTimeout(function () {
        isdownloading = false;
        time = 0;
        progressbar.style.width = "0%";
        percenttext.textContent = "0";
        button.textContent = "download";
        iconbar.style.color = "white";
      }, 2000);
    }
  }, 100);
});
