const dropdownOpen = document.querySelector('.open-menu')
const menu = document.querySelector('ul')

const img = document.querySelector('img')

const menuIcon = 'assets/images/icon-menu.svg'
const close = 'assets/images/icon-close.svg'

dropdownOpen.addEventListener('click', () =>{
    menu.classList.toggle('dropdown')

    if(menu.classList.contains('dropdown')){
        img.src = close
    }else{
        img.src = menuIcon
    }
    
})

document.querySelectorAll('li').forEach(list => {
    list.addEventListener('click', () =>{
        menu.classList.remove('dropdown')
        img.src = menuIcon
    })
})
