const card = document.getElementById('card')

card.addEventListener('click',()=>{
    const userId = card.getAttribute('data-id')
    window.location.href = `/${userId}`

})