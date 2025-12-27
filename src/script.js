document.querySelectorAll(".nav-btn").forEach((button) => {
  button.addEventListener("click", () => {
    section = document.querySelector("section");
    section.classList.remove("animate-slideSection");
    void button.offsetWidth;
    section.classList.add("animate-slideSection");
  });
});

console.log("Wareesha Yousaf");
function styleSwitcher() {
  let styleSwitcherToggler = document.querySelector(".style-switcher-toggle ");
  styleSwitcherToggler.addEventListener("click", function () {
    document.querySelector(".style-switcher").classList.toggle("open");
  });
  window.addEventListener("scroll", function () {
    if (document.querySelector(".style-switcher").classList.toggle("open")) {
      document.querySelector(".style-switcher").classList.remove("open");
    }
  });
}
styleSwitcher();
const alternateStyles = document.querySelectorAll(".alternate-style");
function setActiveStyle(color) {
  alternateStyles.forEach((style) => {
    if (color === style.getAttribute("title")) {
      style.removeAttribute("disabled");
    } else {
      style.setAttribute("disabled", "true");
    }
  });
}

let dayNight = document.querySelector(".day-night");
dayNight.addEventListener("click", () => {
  dayNight.querySelector("i").classList.toggle("fa-sun");
  dayNight.querySelector("i").classList.add("fa-moon");
  document.body.classList.toggle("dark");
});
window.addEventListener("load", () => {
  if (document.body.classList.contains("dark")) {
    dayNight.querySelector("i").classList.add("fa-sun");
  } else {
    dayNight.querySelector("i").classList.add("fa-moon");
  }
});
var typed = new Typed(".typing-text", {
  strings: ["", "Website Developer", "Programmer", "Designer", "YouTuber"],
  typeSpeed: 180,
  backSpeed: 180,
  backDelay: 500,
  startDelay: 500,
  loop: true,
  showCursor: true,
});

const nav = document.querySelector(".nav"),
  navList = nav.querySelectorAll("li"),
  totalNavList = navList.length;
(allSection = document.querySelector(".section")),
  (totalSection = allSection.length);
for (let index = 0; index < totalNavList; index++) {
  {
    const a = navList[index].querySelector("a");

    a.addEventListener("click", function () {
      for (let j = 0; j < totalNavList; j++) {
        navList[j].querySelector("a").classList.remove("active");
      }
      this.classList.add("active");
      showSection(this);
    });
  }
}

function showSection(element) {
  for (let i = 0; i < totalSection; i++) {
    allSection[i].classList.remove("active");
  }
  const target = element.getAttribute("href").split("#")[1];
  document.querySelector("#" + target).classList.add("active");
}
