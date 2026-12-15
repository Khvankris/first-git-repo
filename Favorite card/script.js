const card = document.querySelector('.place');
const button = document.querySelector('.place__favorite');

button.addEventListener('click',function(){
    card.classList.toggle('place--favorite');

    const isFavorite=
    card.classList.contains('place--favorite');

    if (isFavorite) {
        button.textContent = "Убрать выделение"
    } else{
        button.textContent ='Выделить';
    }
});

// ищет ширину браузера
const width = window.innerWidth;

if (width<900){
    console.log('Компактный режим');
}else{
    console.log('Широкий режим');
}

const settings = {
    visibleCards: 2,
    showButtons: false,
};