const campoBusca = document.getElementById ('campoBusca')
const btnpesquisa = document.getElementById ('btnpesquisa')
// Seleção dos elementos (certifique-se que os IDs no HTML batem com esses)
const resultado = document.getElementById('resultado');
const msgErro = document.getElementById('msgErro');

const btnPesquisa = document.getElementById('btnPesquisa');

async function buscarPokemon() {
    const nome = campoBusca.value.toLowerCase().trim();

    // A validação deve estar DENTRO da função
    if (nome === '') {
        alert('Digite o Nome de um Pokemon');
        return;
    }

    try {
        // Correção: Uso de crases (backticks) e ${} para concatenar a URL
        const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nome}`);
        
        if (!resposta.ok) throw new Error('não encontrado');

        const dados = await resposta.json();

        // Correção de propriedades: id (minúsculo) e height (escrita correta)
        document.getElementById('pokeNome').textContent = dados.name;
        document.getElementById('pokeID').textContent = dados.id; 
        document.getElementById('pokeAltura').textContent = dados.height;
        document.getElementById('pokePeso').textContent = dados.weight;
        document.getElementById('pokeTipo').textContent = dados.types[0].type.name;
        document.getElementById('pokeImg').src = dados.sprites.front_default;

        // Alternar visibilidade
        resultado.classList.remove('escondido');
        msgErro.classList.add('escondido');

    } catch (erro) {
        resultado.classList.add('escondido');
        msgErro.classList.remove('escondido');
    }
}

// Event Listeners
btnPesquisa.addEventListener('click', buscarPokemon);

campoBusca.addEventListener('keypress', (e) => {
    // No JavaScript moderno, usamos 'Enter' com E maiúsculo
    if (e.key === 'Enter') buscarPokemon();
});