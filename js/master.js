// check if there is local storage color option
let mainColors = localStorage.getItem("color_option");
if (mainColors !== null) {
  // set color on root
  document.documentElement.style.setProperty("--main-color", mainColors);

  // remove active class from all colors list items
  document.querySelectorAll(".colors-list li").forEach((element) => {
    element.classList.remove("active");

    // add active class on element with data-color === local storage item
    if (element.dataset.color === mainColors) {
      // add active class
      element.classList.add("active");
    }
  });
}

// background option
let backgroundOption = true;

// variable to control the interval
let backgroundInterval;

// check if there is local storage random background item
let backgroundLocalItem = localStorage.getItem("backgrond_option");

// check if random backgroung local storage is not empty
if (backgroundLocalItem !== null) {
  if (backgroundLocalItem === "true") {
    backgroundOption = true;
  } else {
    backgroundOption = false;
  }
  // remove Active class from All spans
  document.querySelectorAll(".random-backgrounds span").forEach((element) => {
    element.classList.remove("active");
  });

  if (backgroundLocalItem === "true") {
    document.querySelector(".random-backgrounds .yes").classList.add("active");
  } else {
    document.querySelector(".random-backgrounds .no").classList.add("active");
  }
}

// Toggle spin class on icon
document.querySelector(".toggle-settings .fa-gear").onclick = function () {
  // Toggle class fa-spin for rotation on self
  this.classList.toggle("fa-spin");
  // Toggle class open on main settings box
  document.querySelector(".setting-box").classList.toggle("open");
};

// switch colors
const colorsLi = document.querySelectorAll(".colors-list li");

colorsLi.forEach((li) => {
  li.addEventListener("click", (e) => {
    // set color on root
    document.documentElement.style.setProperty(
      "--main-color",
      e.target.dataset.color
    );

    // set color on local storage
    localStorage.setItem("color_option", e.target.dataset.color);

    handleActive(e);
  });
});

// switch background
const randomBackEl = document.querySelectorAll(".random-backgrounds span");

// loop on all spans
randomBackEl.forEach((span) => {
  // click on every span
  span.addEventListener("click", (e) => {
    handleActive(e);

    if (e.target.dataset.background === "yes") {
      backgroundOption = true;
      randomizeImgs();
      localStorage.setItem("backgrond_option", true);
    } else {
      backgroundOption = false;
      clearInterval(backgroundInterval);
      localStorage.setItem("backgrond_option", false);
    }
  });
});

// select landing page
let landingPage = document.querySelector(".landing-page");
// array of images
let imagesArray = [
  "img-1.jpg",
  "img-2.jpg",
  "img-3.jpg",
  "img-4.jpg",
  "img-5.jpg",
];

//function to randomize images
function randomizeImgs() {
  if (backgroundOption === true) {
    backgroundInterval = setInterval(() => {
      //Get Random number
      let randomNumber = Math.floor(Math.random() * imagesArray.length);

      // change background image every 5 seconds
      landingPage.style.backgroundImage =
        'url("images/' + imagesArray[randomNumber] + '")';
    }, 1000);
  }
}
document.addEventListener("DOMContentLoaded", function () {
  const section = document.querySelector(".skills");
  if (!section) return;

  const bars = section.querySelectorAll(".skill-box .skill-progress span");
  const fill = () =>
    bars.forEach((b) => {
      b.style.width = b.dataset.progress;
    });

  // يشتغل حتى لو الـ skills ظاهر من أول ما الصفحة تفتح
  const runOnce = (() => {
    let done = false;
    return () => {
      if (!done) {
        fill();
        done = true;
      }
    };
  })();

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runOnce();
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    io.observe(section);
  } else {
    // فولباك للمتصفحات القديمة
    const check = () => {
      const rect = section.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (inView) {
        runOnce();
        window.removeEventListener("scroll", check);
      }
    };
    window.addEventListener("scroll", check, { passive: true });
    check(); // تفحص فورًا عند التحميل
  }
});

//Create Popup with the image
let ourGallery = document.querySelectorAll(".gallery img");

ourGallery.forEach((img) => {
  img.addEventListener("click", (e) => {
    let overlay = document.createElement("div");

    overlay.className = "popup-overlay";

    document.body.appendChild(overlay);

    let popupBox = document.createElement("div");

    popupBox.className = "popup-box";

    if (img.alt !== null) {
      let imgHeading = document.createElement("h3");

      let imgText = document.createTextNode(img.alt);

      imgHeading.appendChild(imgText);

      popupBox.appendChild(imgHeading);
    }

    let popupImage = document.createElement("img");

    popupImage.src = img.src;

    popupBox.appendChild(popupImage);

    document.body.appendChild(popupBox);

    let closeButton = document.createElement("span");

    let closeButtonText = document.createTextNode("X");

    closeButton.appendChild(closeButtonText);

    closeButton.className = "close-button";

    popupBox.appendChild(closeButton);
  });
});

//close popup
document.addEventListener("click", function (e) {
  if (e.target.className == "close-button") {
    e.target.parentNode.remove();

    document.querySelector(".popup-overlay").remove();
  }
});
// select all bullets
const allBullets = document.querySelectorAll(".nav-bullets .bullet");
// select all Links
const allLinks = document.querySelectorAll(".links a");
function scrollToSomewhere(elements) {
  elements.forEach((ele) => {
    ele.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelector(e.target.dataset.section).scrollIntoView({
        behavior: "smooth",
      });
    });
  });
}
scrollToSomewhere(allBullets);
scrollToSomewhere(allLinks);

function handleActive(ev) {
  // remove active class from all li
  ev.target.parentElement.querySelectorAll(".active").forEach((element) => {
    element.classList.remove("active");
  });

  // add active class on self
  ev.target.classList.add("active");
}
let bulletsSpan = document.querySelectorAll(".bullets-option span");

let bulletsContainer = document.querySelector(".nav-bullets");

let bulletLocalItem = localStorage.getItem("bullets_option");

if (bulletLocalItem !== null) {
  bulletsSpan.forEach((span) => {
    span.classList.remove("active");
  });
  if (bulletLocalItem === "block") {
    bulletsContainer.style.display = "block";
    document.querySelector(".bullets-option .yes").classList.add("active");
  } else {
    bulletsContainer.style.display = "none";
    document.querySelector(".bullets-option .no").classList.add("active");
  }
}

bulletsSpan.forEach((span) => {
  span.addEventListener("click", (e) => {
    if (span.dataset.display === "show") {
      bulletsContainer.style.display = "block";
      localStorage.setItem("bullets_option", "block");
    } else {
      bulletsContainer.style.display = "none";
      localStorage.setItem("bullets_option", "none");
    }
    handleActive(e);
  });
});

// Reset button
document.querySelector(".reset-options").onclick = function () {
  localStorage.removeItem("color_option");
  localStorage.removeItem("backgrond_option");
  localStorage.removeItem("bullets_option");
  window.location.reload();
};
// toggle menu

let toggleButton = document.querySelector(".toggle-menu");
let linksList = document.querySelector(".links");

toggleButton.onclick = function (e) {
  e.stopPropagation();
  linksList.classList.toggle("open");
};

document.addEventListener("click", (e) => {
  if (e.target !== toggleButton && e.target !== linksList) {
    if (linksList.classList.contains("open")) {
      linksList.classList.remove("open");
    }
  }
});
