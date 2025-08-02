document.addEventListener("DOMContentLoaded", () => {
  const popupContainer = document.getElementById("popupContainer");
  const closeBtn = document.getElementById("closeBtn");
  const openBtn = document.getElementById('openBtn')
  // Show popup after 3 seconds
  setTimeout(() => {
    popupContainer.classList.add("active");
  }, 3000);
  openBtn.addEventListener('click',()=>{
    popupContainer.classList.add('active');
  })
  // Close popup on button click
  closeBtn.addEventListener("click", () => {
    popupContainer.classList.remove("active");
  });
});



const header = document.getElementById("header");

if (header) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 10) {
      header.classList.add("absolute-header");
      header.classList.add('primary-bg-color');
    } else {
      header.classList.remove("absolute-header");
      header.classList.remove('primary-bg-color');
    }
  });
} else {
  console.error("Header element not found");
}

// nav link active class transition

const tabs = document.querySelectorAll(".nav-item>a");
// console.log(tabs);

if (tabs.length > 0) {
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((tab1, index) => {
        tab1.classList.remove("active");
        tab1.classList.remove("rounded");
      });
      tab.classList.add("active");
      tab.classList.add("rounded");
    });
  });
}

// mobile-Navbar
const navbar = document.getElementById("navbar");
const hamburgerBtn = document.getElementById("hamburger-btn");
const body = document.getElementById("body");
const mobileNav = () => {
  navbar.classList.toggle("navbar-show");
  navbar.classList.toggle("primary-bg-color");
  const icon = hamburgerBtn.querySelector("i");

  if (icon.classList.contains("fa-bars")) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-xmark");
    body.style.overflow = "hidden";
  } else {
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
    body.style.overflow = "";
  }
};
// Hover rotate with clicks in phone and tablet

const rotateElements = document.querySelectorAll(".rotate-on-click");
rotateElements.forEach((element) => {
  element.addEventListener("click", () => {
    element.classList.toggle("group-hover:rotate-y-180");
    element.classList.toggle("rotate-y-180");
  });
});



$('[data-fancybox="gallery"]').fancybox({
        buttons: [
            "slideShow",
            "thumbs",
            "zoom",
            "fullScreen",
            "share",
            "close"
        ],
        loop: false,
        protect: true
    });