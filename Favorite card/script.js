const card = document.querySelector('.place');
const button = document.querySelector('.place__favorite');

button.addEventListener('click',function(){
    card.classList.toggle('place--favorite');
    button.textContent = 'Добавлено';
});