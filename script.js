const links = document.querySelector('.links')
const menuOpen = document.querySelector('.menu-open')
const menuClose = document.querySelector('.menu-close')
const backdrop = document.querySelector('.backdrop')

menuOpen.addEventListener('click', ()=>{
    links.classList.add('active')
    menuClose.classList.add('active')
    menuOpen.classList.add('active')
    backdrop.classList.add('active')
})
menuClose.addEventListener('click', ()=>{
    links.classList.remove('active')
    menuClose.classList.remove('active')
    menuOpen.classList.remove('active')
    backdrop.classList.remove('active')
})
backdrop.addEventListener('click', ()=>{
    links.classList.remove('active')
    menuClose.classList.remove('active')
    menuOpen.classList.remove('active')
    backdrop.classList.remove('active')
})

// console.log('ndjhdhc');


const form = document.querySelector('form')
form.addEventListener('submit', (e)=>{
    e.preventDefault()

    const email = form.elements.email.value.trim()
    const emailInput = form.elements.email
    hasError = false
    let emailError = ''
    if(!email){
        emailError = 'this field is required'
        emailInput.classList.add('error')
        hasError = true
    }else{
        emailInput.classList.add('success')
    }

    document.getElementById('email-error').textContent = emailError

    if(!hasError){
        alert('access given')
        form.reset()
    }
})
