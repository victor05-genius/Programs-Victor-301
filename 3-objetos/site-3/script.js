const nome = document.querySelector('#nome')
const responsavel = document.querySelector('#resp')

function atualizarinfogeral (){
    nome.innerText = sistemaLab.nome
    responsavel.innerText = "Responsável: " + sistemaLab.responsavel //${sistemaLab.responsavel}
    document.getElementById('escola').innerText = `Escola: ${sistemaLab.escola}`
    quantidade.innerText = 'Quantidade de equipamentos: ' + sistemaLab.contarEquipamentos()
}

function redenrizarLista(){
    const cartao = document.getElementById('cards');
    cartao.innerHTML = "";

    
    sistemaLab.equipamentos.forEach( item => {
        const saude = sistemaLab.verificarSaude(item.horasUso)
        cartao.innerHTML += `
            <div class="container">
                <h3>${item.tipo}</h3>
                <p>Marca: ${item.marca}</p>
                <p>Uso: ${item.horasUso}</p>
                <span class="status"> ${saude}</span>
            </div>
        
        `
    })

}
redenrizarLista()
atualizarinfogeral()