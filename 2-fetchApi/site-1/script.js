const btn = document.querySelector("#btn");
const imagem = document.querySelector("#foto");

btn.addEventListener('click', () => {
    fetch ('https://dog.ceo/api/breeds/image/random')
    .then( res => res.json())
    .then(data => {
        console.log(data)
        imagem.src = data.message;
        imagem.style.display = 'inline';
    })

})


