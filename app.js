
//   const video = document.getElementById("autoVideo");

//   const observer = new IntersectionObserver((entries) => {
//     entries.forEach(entry => {
//       if (entry.isIntersecting) {
//         video.play();    // scroll par play
//       } else {
//         video.pause();   // bahir jay to pause
//       }
//     });
//   });

//   observer.observe(video);

// video

const video = document.getElementById("autoVideo");

// Har 5 second check karen ki video chal rahi hai
setInterval(() => {
  if (video.paused) {
    video.play();
  }
}, 2000);

///// second video ////////////

let speed = 0;
const speedEl = document.getElementById("speedH1");

setInterval(() => {
  speed += 1;
  if(speed > 120) speed = 0; // loop back
  speedEl.innerText = `Speed: ${speed} km/h`;
}, 100); // Update every 100ms


// hero swiper js


  //  var swiper = new Swiper(".mySwiper", {
  //   speed: 900,
  //   parallax: true,
  //   loop: false,
  //   slidesPerView: 1,
  //   spaceBetween: 0,
  //   navigation: {
  //     nextEl: ".swiper-button-next",
  //     prevEl: ".swiper-button-prev",
  //   },
  //   pagination: {
  //     el: ".swiper-pagination",
  //     clickable: true,
  //   },
  // });




// model swiper js

   var swiper = new Swiper(".mySwiper", {
 
  centeredSlides: true,
  
  slidesPerView: 1.2,
  spaceBetween: 30,
  speed: 800,
  grabCursor: true,

  breakpoints: {
    768: {
      slidesPerView: 2.1,
      spaceBetween: 40,
    }
  },

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});

  //  hero swiper slider



var swiper = new Swiper(".mySwiper", {
  speed: 900,
  slidesPerView: 1,
  spaceBetween: 0,
  centeredSlides: false,
  loop: false,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});

// FULL WIDTH FIX
swiper.on('init', () => {
  swiper.update();
  swiper.slideTo(0, 0);
});

swiper.init();



