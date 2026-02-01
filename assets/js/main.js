const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu')
    })
}

if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')
    })
}

const navLink = document.querySelectorAll('.nav__link')

const linkAction = () =>{
    const navMenu = document.getElementById('nav-menu')
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

const blurHeader = () =>{
    const header = document.getElementById('header')
    this.scrollY >= 50 ? header.classList.add('blur-header') 
                       : header.classList.remove('blur-header')
}
window.addEventListener('scroll', blurHeader)




const sr = ScrollReveal({
    origin: 'top',
    distance: '40px',
    opacity: 1,
    scale: 1.1,
    duration: 2500,
    delay: 300,
})

sr.reveal(`.home__data, .about__img, .about__data, .visit__data`)

sr.reveal(`.home__image, `, { rotate: {z: -15} })
sr.reveal(`.home__bread, .about__bread`, { rotate: {z: 15} })
sr.reveal(`.home__footer`, { scale: 1, origin: `bottom` })
sr.reveal(`.pizza__card:nth-child(1) img`, { rotate: {z: -30}, distance: 0 })
sr.reveal(`.pizza__card:nth-child(2) img`, { rotate: {z: 15}, distance: 0, delay: 600 })
sr.reveal(`.pizza__card:nth-child(3) img`, { rotate: {z: -30}, distance: 0, delay: 900 })

sr.reveal(`.carte__card img`, { interval: 100, rotate: {z: 15}, distance: 0 })

sr.reveal(`.footer__container`, { scale: 1})



const addToCarteButtons = document.querySelectorAll('.carte__button');
const carteContainer = document.getElementById('carte-items');
let totalPrice = 0;

/*Panier */

function updateCarte(pizzaName, price) {
    const carteItem = document.createElement('div');
    carteItem.classList.add('carte__item');
    carteItem.innerHTML = `
      <span>${pizzaName}</span>
      <span>${price}€</span>
      <button class="delete-button">Supprimer</button>
  `;
  
    carteContainer.appendChild(carteItem);
  
    totalPrice += price;
    document.getElementById('total-price').textContent = totalPrice + '€';
  
    const deleteButton = carteItem.querySelector('.delete-button');
    deleteButton.addEventListener('click', () => {
      removeCarteItem(carteItem, price);
    });
  }
  
  function removeCarteItem(carteItem, itemPrice) {
    carteItem.remove();
    totalPrice -= itemPrice;
    document.getElementById('total-price').textContent = totalPrice + '€';
  }
  
  function addToCarteClicked(event) {
    const button = event.target;
    const carte = button.closest('.carte__card');
    const pizzaName = carte.querySelector('.carte__title').textContent;
    const price = parseFloat(carte.querySelector('.carte__price').textContent);
    updateCarte(pizzaName, price);
  }
  
  addToCarteButtons.forEach(button => {
    button.addEventListener('click', addToCarteClicked);
  });
  
  
