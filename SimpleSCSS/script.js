// const button = document.getElementById('myButton');

const button = document.querySelector(".buttonClass");

button.addEventListener("click", () => {
  alert("Button was clicked!");
});

const swiper = new Swiper(".swiper", {
  direction: "horizontal",
  loop: false,

  // autoplay:{
  //     delay: 3000,
  //     disableOnInteraction:false,
  // },

  // effect: 'fade',

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  speed: 1000,

  spaceBetween: 20,

  slidesPerView: 3,
  slidesPerGroup: 3,

  // grid: {
  //     rows: 2,
  //     fill: 'row',
  // },
});

// const button1 = document.querySelector('.block-button-prev');
// const button2 = document.querySelector('.block-button-next')

// button1.addEventListener('click', () => {
//    swiper.slidePrev();
// });

// button2.addEventListener('click', () => {
//     swiper.slideNext();
// });

// Переменные

// const myBirthday = "2004";
// alert(myBirthday);

let message = "2003.02";

let a = message;
console.log(a);

let userName = "Nick";
let _result = 54;
let $total = 400;

let apple = 1;
let APPLE = 2;

console.log(apple);
console.log(APPLE);

const PI = 3.14;
const SECRET_PASSWORD = "ddgs";

function printBestFriend() {
  // здесь напишите ваш код
  let friendName = "Саша";
  console.log(`мой лучший друг: ${friendName}!`);
}
