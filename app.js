// let btns = document.querySelectorAll('button');
// btns.forEach((btn) => 
//     btn.addEventListener('click', (e) => {
//         let btn = e.target;
//         console.log(btn.innerText+ ' was clicked');
//         btn.innerText = 'Clicked';
//         btn.setAttribute('disabled', true);
//     })
// )


// let demo = document.querySelector('.demo');
// let alert = document.querySelector('.alert')

// demo.addEventListener('mouseover', () =>{
//     alert.innerText = 'Cursor inside demo box';
// })

// demo.addEventListener('mouseout', () =>{
//     alert.innerText = 'Cursor outside demo box';
// })

// let inputs = document.querySelectorAll('input');
// inputs.forEach((input) => {
//     input.addEventListener('change', () => {
//         console.log(input.value);
//     })
// })


// let radios = document.querySelectorAll('input[type = "radio"]');
// let lables = document.querySelectorAll('label');
// radios.forEach((radio) =>{
//     radio.addEventListener('change', () => {
//         lables.forEach((lable) => {
//             lable.style.textDecoration = 'none'
//             lable.style.color = 'black'
//         })

//         let selectedLabel = document.querySelector(`label[for = ${radio.id}]`);
//         selectedLabel.style.textDecoration = 'line-through';
//         selectedLabel.style.color = 'gray'
//     })      
// })


// let input = document.querySelector('input');
// let p = document.querySelector('p');
// input.addEventListener('keyup', ()=>{
//     p.innerText = input.value
    
// })

// let loader = document.querySelector('.loader');
// loader.classList.remove('hidden');
// loader.classList.add('page-loader');

// window.addEventListener('load', () => {
//     loader.classList.remove('page-loader');
//     loader.classList.add('hidden');
// })


// let btn = document.querySelector('.help');
// window.addEventListener('scroll', () => {
//     if(window.scrollY > 500){
//         console.log(scrollY);
//         btn.classList.add('show');
//     }else{
//         btn.classList.remove('show');
//     }
// })

let priceContainer = document.querySelector('.price-container');
window.addEventListener('scroll', () => {
    if(window.scrollY > 1000){
        priceContainer.classList.add('show');
        priceContainer.classList.remove('price-container');
    }else{
        priceContainer.classList.remove('show');
        priceContainer.classList.add('price-container');
    }
})