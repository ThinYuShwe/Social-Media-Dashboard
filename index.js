// const themeSwitcher = document.querySelector(".theme-switcher");
// const toggle = document.querySelector(".toggle");
// const backgroundBody = document.querySelector("body");
// const socialCards = document.querySelector(".card");
// const overviewCard = document.querySelector(".overview-card");
// const countNumber = document.querySelector(".count");

// function toggleLightMode() {
//   themeSwitcher.classList.toggle("theme-switcher-active");
//   backgroundBody.classList.toggle("light-theme");
//   if (themeSwitcher.classList.contains("theme-switcher-active")) {
//     toggle.style.backgroundColor = "white";
//   } else {
//     toggle.style.backgroundColor = "black";
//   }
// }

// themeSwitcher.addEventListener("click", toggleLightMode);

const themeSwitcher = document.querySelector(".theme-switcher");
const toggle = document.querySelector(".toggle");
const backgroundBody = document.querySelector("body");

if (localStorage.getItem("theme") === "light") {
  backgroundBody.classList.add("light-theme");
  themeSwitcher.classList.add("theme-switcher-active");
  toggle.style.backgroundColor = "white";
} else {
  toggle.style.backgroundColor = "black";
}

function toggleLightMode() {
  themeSwitcher.classList.toggle("theme-switcher-active");
  backgroundBody.classList.toggle("light-theme");

  if (themeSwitcher.classList.contains("theme-switcher-active")) {
    toggle.style.backgroundColor = "white";
    localStorage.setItem("theme", "light");
  } else {
    toggle.style.backgroundColor = "black";
    localStorage.setItem("theme", "dark");
  }
}

themeSwitcher.addEventListener("click", toggleLightMode);
