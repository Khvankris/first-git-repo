// const button = document.getElementById('myButton');

const button = document.querySelector('.buttonClass');

button.addEventListener('click', () => {
    alert('Button was clicked!');
});

const swiper = new Swiper('.swiper', {
    direction: 'horizontal',
    loop: false,

    // autoplay:{
    //     delay: 3000,
    //     disableOnInteraction:false,
    // },

    // effect: 'fade',

    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },

    navigation:{
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    speed: 1000,

    spaceBetween:20,

    slidesPerView: 3,
    slidesPerGroup:3,
    
    // grid: {
    //     rows: 2,
    //     fill: 'row',
    // },
})

// const button1 = document.querySelector('.block-button-prev');
// const button2 = document.querySelector('.block-button-next')


// button1.addEventListener('click', () => {
//    swiper.slidePrev();
// });

// button2.addEventListener('click', () => {
//     swiper.slideNext();
// });