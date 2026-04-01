const storagePersonagens = 'sw_personagens_cache';
let listaTodosPersonagens = [];
let indiceExibicaoPersonagem = 0;


async function todosOsPersonagens(urlPersonagens = 'https://swapi.dev/api/people', todos = []) {
    try{
        const retorno = await fetch(urlPersonagens);
        const dados = await retorno.json();

        todos.push(...dados.results);

        if(dados.next){
            return todosOsPersonagens(dados.next, todos);
        
        } else {
            return todos;
        }

    } catch (erro){
        return todos;
    }
}

function cardPersonagem(proximaExibicao) {
    const containerPersonagens = document.querySelector('#lista-personagens');
    if(!containerPersonagens){
        return;
    }

        
    proximaExibicao.forEach(personagem => {
        const card = document.createElement('div');
        card.classList.add('estilo-card');

        card.addEventListener("click", () => exibirCardPersonagem(personagem.url));


        const conteudo = document.createElement('div');
        conteudo.innerHTML = `
                <h3>${personagem.name}</h3>
                <hr>
                <p><u>Gênero:</u> ${personagem.gender}</p>
                <p><u>Ano de Nascimento:</u> ${personagem.birth_year}</p>`;


        card.appendChild(conteudo);
        containerPersonagens.appendChild(card);
    });
}


function exibe10Personagens(){
    const qntExibidos = 10;

    const ultimoExibido = Math.min(indiceExibicaoPersonagem + qntExibidos, listaTodosPersonagens.length);
    const proximaExibicao = listaTodosPersonagens.slice(indiceExibicaoPersonagem, ultimoExibido);

    cardPersonagem(proximaExibicao);
    indiceExibicaoPersonagem = ultimoExibido;

    const mostrarMais = document.querySelector('#mostrarMais');
    if(mostrarMais){
        if(indiceExibicaoPersonagem >= listaTodosPersonagens.length){
            mostrarMais.style.display = 'none';
        } else {
            mostrarMais.style.display = 'block';
        }
    }
}


async function buscarPersonagens() {
    const dadosCache = localStorage.getItem(storagePersonagens);

    if(dadosCache){
        try{
            listaTodosPersonagens= JSON.parse(dadosCache);
            exibe10Personagens();
            return;
        
        } catch (e) {
            localStorage.removeItem(storagePersonagens);
        }
    }



    try {
        const containerPersonagens = document.querySelector('#lista-personagens');
        if(!containerPersonagens){
            return;
        }

        listaTodosPersonagens = await todosOsPersonagens();

        if(listaTodosPersonagens.length > 0){
            localStorage.setItem(storagePersonagens, JSON.stringify(listaTodosPersonagens));
            containerPersonagens.innerHTML = '';
            exibe10Personagens();
        }
    
    } catch (erro) {
        const msgErro = document.createElement('p');
        msgErro.classList.add('msg-erro');
        msgErro.textContent = 'Desculpe! Erro ao carregar dados dos personagens...';

        containerPersonagens.innerHTML = '';
        containerPersonagens.appendChild(msgErro);
    }
}


async function exibirCardPersonagem(urlPersonagens) {
    const janelaInfo = document.querySelector('#modal');

    const modal = new bootstrap.Modal(janelaInfo);
    modal.show();


    const titulo = document.querySelector('#modal .modal-title');
    const conteudo = document.querySelector('#modal .modal-body');
    
    try{
        const retorno = await fetch(urlPersonagens);
        const dadoPersonagem = await retorno.json();

        titulo.textContent = dadoPersonagem.name;


        const informacoes = `
            <p><strong>Gênero: </strong>${dadoPersonagem.gender}</p>
            <p><strong>Ano de Nascimento: </strong>${dadoPersonagem.birth_year}</p>
            
            <h5><strong>Características:</strong></h5>
            <ul>
                <li><strong>Altura:</strong> ${dadoPersonagem.height}</li>
                <li><strong>Peso:</strong> ${dadoPersonagem.mass}</li>
                <li><strong>Cor do Cabelo:</strong> ${dadoPersonagem.hair_color}</li>
                <li><strong>Cor de Pele:</strong> ${dadoPersonagem.skin_color}</li>
                <li><strong>Cor dos Olhos:</strong> ${dadoPersonagem.eye_color}</li>
            </ul>`;

        
        conteudo.innerHTML = informacoes;


    } catch (erro){
        titulo.textContent = 'Desculpe!';
        conteudo.innerHTML = '<p> Erro ao carregar dados dos personagens...</p>';
    }
}


function filtrarBuscaPersonagem(){
    const campoBusca = document.getElementById('campoPersonagem');
    const textoDigitado = document.getElementById('campoPersonagem').value.toLowerCase();

    const containerPersonagens = document.querySelector('#lista-personagens');
    if (!containerPersonagens) {
        return;
    }

    containerPersonagens.innerHTML = '';

    const erro = document.getElementById('mensagem');
    if(erro){
        erro.remove();
    }

    const personagensBusca = listaTodosPersonagens.filter(personagem => {
        const nome = personagem.name.toLowerCase();
        if(nome.includes(textoDigitado)){
            return true;
        }
        return false;
    });

    
    if(personagensBusca.length > 0){
        cardPersonagem(personagensBusca);

    } else {
        const msgErro = document.createElement('p');
        msgErro.id = 'mensagem';
        msgErro.classList.add('msg-erro');

        msgErro.textContent = 'Desculpe! Personagem não encontrado...';
        containerPersonagens.appendChild(msgErro); 
    }
}



document.addEventListener('DOMContentLoaded', () => {
    const campo = document.getElementById('campoPersonagem');
    if(campo){
        campo.addEventListener('input', filtrarBuscaPersonagem);
    }

    const busca = document.getElementById('buscaPersonagem');
    if(busca){
        busca.addEventListener('click', filtrarBuscaPersonagem);
    }

    const mostrarMais = document.querySelector('#mostrarMais');
    if(mostrarMais){
        mostrarMais.addEventListener('click', exibe10Personagens);
    }

    buscarPersonagens();
});


// ----------------------------------------------------------------------------------------


const storageEspecies = 'sw_especies_cache';
let listaTodasEspecies = [];
let indiceExibicaoEspecie = 0;


async function todasAsEspecies(urlEspecie = 'https://swapi.dev/api/species', todos = []) {
    try{
        const retorno = await fetch(urlEspecie);
        const dados = await retorno.json();

        todos.push(...dados.results);

        if(dados.next){
            return todasAsEspecies(dados.next, todos);
        
        } else {
            return todos;
        }

    } catch (erro){
        return todos;
    }
}


function cardEspecies(proximaExibicao) {
    const containerEspecies = document.querySelector('#lista-especies');
    if(!containerEspecies){
        return;
    }

        
    proximaExibicao.forEach(especie => {
        const card = document.createElement('div');
        card.classList.add('estilo-card');

        card.addEventListener("click", () => exibirCardEspecies(especie.url));


        const conteudo = document.createElement('div');
        conteudo.innerHTML = `
                <h3>${especie.name}</h3>
                <hr>
                <p><u>Classificação:</u> ${especie.classification}</p>
                <p><u>Designação:</u> ${especie.designation}</p>`;


        card.appendChild(conteudo);
        containerEspecies.appendChild(card);
    });
}


function exibe10Especies(){
    const qntExibidos = 10;

    const ultimoExibido = Math.min(indiceExibicaoEspecie + qntExibidos, listaTodasEspecies.length);
    const proximaExibicao = listaTodasEspecies.slice(indiceExibicaoEspecie, ultimoExibido);

    cardEspecies(proximaExibicao);
    indiceExibicaoEspecie = ultimoExibido;

    const mostrarMais = document.querySelector('#mostrarMais');
    if(mostrarMais){
        if(indiceExibicaoEspecie >= listaTodasEspecies.length){
            mostrarMais.style.display = 'none';
        } else {
            mostrarMais.style.display = 'block';
        }
    }
}


async function buscarEspecies() {
    const dadosCache = localStorage.getItem(storageEspecies);

    if(dadosCache){
        try{
            listaTodasEspecies = JSON.parse(dadosCache);
            exibe10Especies();
            return;
        
        } catch (e) {
            localStorage.removeItem(storageEspecies);
        }
    }


    try {
        const containerEspecies = document.querySelector('#lista-especies');
        if(!containerEspecies){
            return;
        }

        listaTodasEspecies = await todasAsEspecies();

        if(listaTodasEspecies.length > 0){
            localStorage.setItem(storageEspecies, JSON.stringify(listaTodasEspecies));
            containerEspecies.innerHTML = '';
            exibe10Especies();
        }

    
    } catch (erro) {
        const msgErro = document.createElement('p');
        msgErro.classList.add('msg-erro');
        msgErro.textContent = 'Desculpe! Erro ao carregar dados das espécies...';

        containerEspecies.innerHTML = '';
        containerEspecies.appendChild(msgErro);  
    }
}


async function exibirCardEspecies(urlEspecies) {
    const janelaInfo = document.querySelector('#modal');

    const modal = new bootstrap.Modal(janelaInfo);
    modal.show();


    const titulo = document.querySelector('#modal .modal-title');
    const conteudo = document.querySelector('#modal .modal-body');
    
    try{
        const retorno = await fetch(urlEspecies);
        const dadoEspecie = await retorno.json();

        titulo.textContent = dadoEspecie.name;


        const informacoes = `
            <p><strong>Classificação: </strong>${dadoEspecie.classification}</p>
            <p><strong>Designação: </strong>${dadoEspecie.designation}</p>
            <p><strong>Idioma: </strong> ${dadoEspecie.language}</p>

            <h5><strong>Características:</strong></h5>
            <ul>
                <li><strong>Média de altura:</strong> ${dadoEspecie.average_height}</li>
                <li><strong>Cores de Cabelo:</strong> ${dadoEspecie.hair_colors}</li>
                <li><strong>Cores de Pele:</strong> ${dadoEspecie.skin_colors}</li>
                <li><strong>Cores de Olhos:</strong> ${dadoEspecie.eye_colors}</li>
            </ul>`;

        
        conteudo.innerHTML = informacoes;


    } catch (erro){
        titulo.textContent = 'Desculpe!';
        conteudo.innerHTML = '<p> Erro ao carregar dados das espécies..</p>';
    }
}



function filtrarBuscaEspecie(){
    const campoBusca = document.getElementById('campoEspecie');
    const textoDigitado = document.getElementById('campoEspecie').value.toLowerCase();

    const containerEspecies = document.querySelector('#lista-especies');
    if (!containerEspecies) {
        return;
    }

    containerEspecies.innerHTML = '';

    
    const erro = document.getElementById('mensagem');
    if(erro){
        erro.remove();
    }


    const especiesBusca = listaTodasEspecies.filter(especie => {
        const nome = especie.name.toLowerCase();
        if(nome.includes(textoDigitado)){
            return true;
        }
        return false;
    });

    
    if(especiesBusca.length > 0){
        cardEspecies(especiesBusca);

    } else {
        const msgErro = document.createElement('p');
        msgErro.id = 'mensagem';
        msgErro.classList.add('msg-erro');

        msgErro.textContent = 'Desculpe! Espécie não encontrada...';
        containerEspecies.appendChild(msgErro); 
    }
}



document.addEventListener('DOMContentLoaded', () => {
    const campo = document.getElementById('campoEspecie');
    if(campo){
        campo.addEventListener('input', filtrarBuscaEspecie);
    }

    const busca = document.getElementById('buscaEspecie');
    if(busca){
        busca.addEventListener('click', filtrarBuscaEspecie);
    }

    const mostrarMais = document.querySelector('#mostrarMais');
    if(mostrarMais){
        mostrarMais.addEventListener('click', exibe10Especies);
    }

    buscarEspecies();
});


// ----------------------------------------------------------------------------------------


const storageNaves = 'sw_naves_cache';
let listaTodasNaves = [];
let indiceExibicaoNave = 0;


async function todasAsNaves(urlNaves = 'https://swapi.dev/api/starships', todos = []) {
    try{
        const retorno = await fetch(urlNaves);
        const dados = await retorno.json();

        todos.push(...dados.results);

        if(dados.next){
            return todasAsNaves(dados.next, todos);
        
        } else {
            return todos;
        }

    } catch (erro){
        return todos;
    }
}



function cardNaves(proximaExibicao) {
    const containerNaves = document.querySelector('#lista-naves');
    if(!containerNaves){
        return;
    }

        
    proximaExibicao.forEach(nave => {
        const card = document.createElement('div');
        card.classList.add('estilo-card');

        card.addEventListener("click", () => exibirCardNaves(nave.url));


        const conteudo = document.createElement('div');
        conteudo.innerHTML = `
                <h3>${nave.name}</h3>
                <hr>
                <p><u>Modelo:</u> ${nave.model}</p>
                <p><u>Fabricante:</u> ${nave.manufacturer}</p>`;


        card.appendChild(conteudo);
        containerNaves.appendChild(card);
    });
}



function exibe10Naves(){
    const qntExibidos = 10;

    const ultimoExibido = Math.min(indiceExibicaoNave + qntExibidos, listaTodasNaves.length);
    const proximaExibicao = listaTodasNaves.slice(indiceExibicaoNave, ultimoExibido);

    cardNaves(proximaExibicao);
    indiceExibicaoNave = ultimoExibido;

    const mostrarMais = document.querySelector('#mostrarMais');
    if(mostrarMais){
        if(indiceExibicaoNave >= listaTodasNaves.length){
            mostrarMais.style.display = 'none';
        } else {
            mostrarMais.style.display = 'block';
        }
    }
}


async function buscarNaves() {
    const dadosCache = localStorage.getItem(storageNaves);

    if(dadosCache){
        try{
            listaTodasNaves = JSON.parse(dadosCache);
            exibe10Naves();
            return;
        
        } catch (e) {
            localStorage.removeItem(storageNaves);
        }
    }


    try {
        const containerNaves = document.querySelector('#lista-naves');
        if(!containerNaves){
            return;
        }

        listaTodasNaves = await todasAsNaves();

        if(listaTodasNaves.length > 0){
            localStorage.setItem(storageNaves, JSON.stringify(listaTodasNaves));
            exibe10Naves();
        }

    
    } catch (erro) {
        const msgErro = document.createElement('p');
        msgErro.classList.add('msg-erro');
        msgErro.textContent = 'Desculpe! Erro ao carregar dados das naves...';

        containerNaves.innerHTML = '';
        containerNaves.appendChild(msgErro); 
    }
}



async function exibirCardNaves(urlNaves) {
    const janelaInfo = document.querySelector('#modal');

    const modal = new bootstrap.Modal(janelaInfo);
    modal.show();


    const titulo = document.querySelector('#modal .modal-title');
    const conteudo = document.querySelector('#modal .modal-body');
    
    try{
        const retorno = await fetch(urlNaves);
        const dadoNave = await retorno.json();

        titulo.textContent = dadoNave.name;


        const informacoes = `
            <p><strong>Modelo: </strong>${dadoNave.model}</p>
            <p><strong>Fabricante: </strong>${dadoNave.manufacturer}</p>
            <p><strong>Capacidade de passageiros: </strong> ${dadoNave.passengers}</p>
            <p><strong>Capacidade de carga: </strong> ${dadoNave.cargo_capacity}</p>
            <p><strong>Velocidade atmosférica: </strong> ${dadoNave.max_atmosphering_speed}</p>`;

        
        conteudo.innerHTML = informacoes;


    } catch (erro){
        titulo.textContent = 'Desculpe!';
        conteudo.innerHTML = '<p> Erro ao carregar dados das naves..</p>';
    }
}



function filtrarBuscaNave(){
    const campoBusca = document.getElementById('campoNave');
    const textoDigitado = document.getElementById('campoNave').value.toLowerCase();

    const containerNaves = document.querySelector('#lista-naves');
    if (!containerNaves) {
        return;
    }

    containerNaves.innerHTML = '';


    const erro = document.getElementById('mensagem');
    if(erro){
        erro.remove();
    }

    const navesBusca = listaTodasNaves.filter(nave => {
        const nome = nave.name.toLowerCase();
        if(nome.includes(textoDigitado)){
            return true;
        }
        return false;
    });

    
    if(navesBusca.length > 0){
        cardNaves(navesBusca);

    } else{
        const msgErro = document.createElement('p');
        msgErro.id = 'mensagem';
        msgErro.classList.add('msg-erro');

        msgErro.textContent = 'Desculpe! Nave não encontrada...';
        containerNaves.appendChild(msgErro); 
    }
}



document.addEventListener('DOMContentLoaded', () => {
    const campo = document.getElementById('campoNave');
    if(campo){
        campo.addEventListener('input', filtrarBuscaNave);
    }

    const busca = document.getElementById('buscaNave');
    if(busca){
        busca.addEventListener('click', filtrarBuscaNave);
    }

    const mostrarMais = document.querySelector('#mostrarMais');
    if(mostrarMais){
        mostrarMais.addEventListener('click', exibe10Naves);
    }

    buscarNaves();
});

// ----------------------------------------------------------------------------------------


const storagePlanetas = 'sw_planetas_cache';
let listaTodosPlanetas = [];
let indiceExibicaoPlaneta = 0;


async function todosOsPlanetas(urlPlanetas = 'https://swapi.dev/api/planets', todos = []) {
    try{
        const retorno = await fetch(urlPlanetas);
        const dados = await retorno.json();

        todos.push(...dados.results);

        if(dados.next){
            return todosOsPlanetas(dados.next, todos);
        
        } else {
            return todos;
        }

    } catch (erro){
        return todos;
    }
}



function cardPlanetas(proximaExibicao) {
    const containerPlaneta = document.querySelector('#lista-planetas');
    if(!containerPlaneta){
        return;
    }


    proximaExibicao.forEach(planeta => {
        const card = document.createElement('div');
        card.classList.add('estilo-card');

        card.addEventListener("click", () => exibirCardplanetas(planeta.url));


        const conteudo = document.createElement('div');
        conteudo.innerHTML = `
                <h3>${planeta.name}</h3>
                <hr>
                <p><u>População:</u> ${planeta.population}</p>
                <p><u>Clima:</u> ${planeta.climate}</p>
                <p><u>Terreno:</u> ${planeta.terrain}</p>`;


        card.appendChild(conteudo);
        containerPlaneta.appendChild(card);
    });
}


function exibe10Planetas(){
    const qntExibidos = 10;

    const ultimoExibido = Math.min(indiceExibicaoPlaneta + qntExibidos, listaTodosPlanetas.length);
    const proximaExibicao = listaTodosPlanetas.slice(indiceExibicaoPlaneta, ultimoExibido);

    cardPlanetas(proximaExibicao);
    indiceExibicaoPlaneta = ultimoExibido;

    const mostrarMais = document.querySelector('#mostrarMais');
    if(mostrarMais){
        if(indiceExibicaoPlaneta >= listaTodosPlanetas.length){
            mostrarMais.style.display = 'none';
        } else {
            mostrarMais.style.display = 'block';
        }
    }
}


async function buscarPlanetas() {
    const dadosCache = localStorage.getItem(storagePlanetas);

    if(dadosCache){
        try{
            listaTodosPlanetas = JSON.parse(dadosCache);
            exibe10Planetas();
            return;
        
        } catch (e) {
            localStorage.removeItem(storagePlanetas);
        }
    }


    try {
        const containerPlaneta = document.querySelector('#lista-planetas');
        if(!containerPlaneta){
            return;
        }

        listaTodosPlanetas = await todosOsPlanetas();

        if(listaTodosPlanetas.length > 0){
            localStorage.setItem(storagePlanetas, JSON.stringify(listaTodosPlanetas));
            containerPlaneta.innerHTML = '';
            exibe10Planetas();
        }

    
    } catch (erro) {
        const msgErro = document.createElement('p');
        msgErro.classList.add('msg-erro');
        msgErro.textContent = 'Desculpe! Erro ao carregar dados dos planetas...';

        containerPlanetas.innerHTML = '';
        containerPlanetas.appendChild(msgErro);  
    }
}



async function exibirCardplanetas(urlPlanetas) {
    const janelaInfo = document.querySelector('#modal');

    const modal = new bootstrap.Modal(janelaInfo);
    modal.show();


    const titulo = document.querySelector('#modal .modal-title');
    const conteudo = document.querySelector('#modal .modal-body');
    
    try{
        const retorno = await fetch(urlPlanetas);
        const dadoPlaneta = await retorno.json();

        titulo.textContent = dadoPlaneta.name;


        const informacoes = `
            <p><strong>População: </strong>${dadoPlaneta.population}</p>
            <p><strong>Clima: </strong>${dadoPlaneta.climate}</p>
            <p><strong>Terreno: </strong> ${dadoPlaneta.terrain}</p>
            <br>
            <p><strong>Gravidade: </strong> ${dadoPlaneta.gravity}</p>
            <p><strong>Período de rotação: </strong> ${dadoPlaneta.rotation_period}</p>
            <p><strong>Período orbital: </strong> ${dadoPlaneta.orbital_period}</p>`;

        
        conteudo.innerHTML = informacoes;


    } catch (erro){
        titulo.textContent = 'Desculpe!';
        conteudo.innerHTML = '<p> Erro ao carregar dados dos planetas..</p>';
    }
}



function filtrarBuscaPlaneta(){
    const campoBusca = document.getElementById('campoPlaneta');
    const textoDigitado = document.getElementById('campoPlaneta').value.toLowerCase();

    const containerPlanetas = document.querySelector('#lista-planetas');
    if (!containerPlanetas) {
        return;
    }

    containerPlanetas.innerHTML = '';

    
    const erro = document.getElementById('mensagem');
    if(erro){
        erro.remove();
    }


    const planetasBusca = listaTodosPlanetas.filter(planeta => {
        const nome = planeta.name.toLowerCase();
        if(nome.includes(textoDigitado)){
            return true;
        }
        return false;
    });

    
    if(planetasBusca.length > 0){
        cardPlanetas(planetasBusca);

    } else{
        const msgErro = document.createElement('p');
        msgErro.id = 'mensagem';
        msgErro.classList.add('msg-erro');

        msgErro.textContent = 'Desculpe! Planeta não encontrado...';
        containerPlanetas.appendChild(msgErro); 
    }
}



document.addEventListener('DOMContentLoaded', () => {
    const campo = document.getElementById('campoPlaneta');
    if(campo){
        campo.addEventListener('input', filtrarBuscaPlaneta);
    }

    const busca = document.getElementById('buscaPlaneta');
    if(busca){
        busca.addEventListener('click', filtrarBuscaPlaneta);
    }

    const mostrarMais = document.querySelector('#mostrarMais');
    if(mostrarMais){
        mostrarMais.addEventListener('click', exibe10Planetas);
    }

    buscarPlanetas();
});



// ----------------------------------------------------------------------------------------



// objeto das imagens dos filmes, com o id

const posterFilmes = {
    1: '../img/filmeEp1.jpg',
    2: '../img/filmeEp2.jpg',
    3: '../img/filmeEp3.jpg',
    4: '../img/filmeEp4.jpg',
    5: '../img/filmeEp5.jpg',
    6: '../img/filmeEp6.jpg',
};


const imgFilme = {
    1: '../img/imgEp1.jpg',
    2: '../img/imgEp2.webp',
    3: '../img/imgEp3.jpg',
    4: '../img/imgEp4.jpg',
    5: '../img/imgEp5.jpg',
    6: '../img/imgEp6.jpg',
};


const storageFilmes = 'sw_filmes_cache';


function cardFilme(dados){
    const containerFilmes = document.querySelector('#container-filmes');
    if(!containerFilmes){
        return;
    }


    dados.results.forEach(filme => {
            const section = document.createElement('section');
            section.classList.add('section-filmes');

            section.addEventListener("click", () => modalFilme(filme.url));

            
            const imagem = document.createElement('div');
            imagem.classList.add('imagem-filme');

            const urlImagem = posterFilmes[filme.episode_id];
            imagem.innerHTML = `<img src="${urlImagem}" alt="Poster do episódio ${filme.episode_id}">`;


            const conteudo = document.createElement('div');
            conteudo.classList.add('conteudo-filmes');
            conteudo.innerHTML = `
                    <h3>${filme.title}</h3>
                    <hr>
                    <p><strong>Data de lançamento:</strong> ${filme.release_date}</p>
                    <p><strong>Episódio:</strong> ${filme.episode_id}</p>
                    <p><strong>Diretor:</strong> ${filme.director}</p>
                    <p><strong>Produtor:</strong> ${filme.producer}</p>`;


            section.appendChild(imagem);
            section.appendChild(conteudo);
            containerFilmes.appendChild(section);
    });
}


async function buscarFilmes() {
    const containerFilmes = document.querySelector('#container-filmes');
    if(!containerFilmes){
        return;
    }

    const dadosCache = localStorage.getItem(storageFilmes);

    if(dadosCache){
        try{
            const dados = JSON.parse(dadosCache);
            cardFilme(dados);
            return;
        
        } catch (e){
            localStorage.removeItem(storageFilmes);
        }
    }


    const urlFilmes = 'https://swapi.dev/api/films';

    try{
        const retorno = await fetch(urlFilmes);
        const dados = await retorno.json();

        localStorage.setItem(storageFilmes, JSON.stringify(dados));

    
    } catch (erro){
        const msgErro = document.createElement('p');
        msgErro.classList.add('msg-erro-filme');
        msgErro.textContent = 'Desculpe! Erro ao carregar dados dos filmes...';

        containerFilmes.innerHTML = '';
        containerFilmes.appendChild(msgErro);    
    }
}


async function modalFilme(urlFilmes) {
    const modalInformacoes = document.querySelector('#modal');

    const modal = new bootstrap.Modal(modalInformacoes);
    modal.show();

    const imagem = document.querySelector('#modal .modal-body .imagemFilme');
    const conteudo = document.querySelector('#modal .modal-body .conteudoFilme');
    
    try{
        const retorno = await fetch(urlFilmes);
        const dadoFilme = await retorno.json();

        const urlImagem = imgFilme[dadoFilme.episode_id];
        imagem.innerHTML = `<img src="${urlImagem}" alt="Poster do episódio ${dadoFilme.episode_id}">`;

        const informacoes = `
            <h3>${dadoFilme.title}</h3>
            <hr>
            <p><strong>Data de Lançamento: </strong>${dadoFilme.release_date}</p>
            <p><strong>Episódio: </strong>${dadoFilme.episode_id}</p>
            <br>
            <p><strong>Abertura: </strong> ${dadoFilme.opening_crawl}</p>`;

        
        conteudo.innerHTML = informacoes;


    } catch (erro){
        titulo.textContent = 'Desculpe!';
        conteudo.innerHTML = '<p> Erro ao carregar dados do filme..</p>';
    }
}


document.addEventListener('DOMContentLoaded', () => {
    buscarFilmes();
});