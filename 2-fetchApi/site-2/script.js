const btn = document.querySelector('#btn')
const CampoNome = document.querySelector('#nome')
const CampoFoto = document.querySelector('#img')

btn.addEventListener('click', () =>{
    const id = Math.floor(Math.random() * 1001) + 1;

    fetch ("https://pokeapi.co/api/v2/pokemon/" + id)
        .then(res => res.json())
        .then(data => {
            console.log(data);

            CampoNome.innerText = data.name.toUpperCase ();
            CampoFoto.src = data.sprites.front_default;
        })
})