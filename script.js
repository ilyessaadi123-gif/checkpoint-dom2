const box=document.querySelector('.box')
const btn=document.querySelector('button')

btn.addEventListener('click',function(){
    box.style.backgroundColor=`rgb(${Math.floor(Math.random() * 256)},${Math.floor(Math.random() * 256)},${Math.floor(Math.random() * 256)})`
})