const perfil = {
    avatar: "./luffy.webp",
    nome: "Victor Gabriel",
    bio: "Aluno do tecnico informática 301 no elfrida, o goat dos levantamentos na escola ",
    seguidor: "100",

    seguir() {
        this.seguidor++;
        console.log('Novo seguidor!! Agora você tem ${this.seguidor')
    }
}
const avatar = document.querySelector('#avatar')
const nome = document.querySelector('#nome')
const bio = document.querySelector('#bio')
const seguidor = document.querySelector('#seguidores')
const btn = document.querySelector('#btn')


function atualizarperfil (){
    nome.innerText = perfil.nome
    bio.innerText = perfil.bio
    avatar.src= perfil.avatar
    seguidor.innerText = perfil.seguidor
}

btn.addEventListener('click', () => {
    perfil.seguir()
    atualizarperfil()
})
atualizarperfil()