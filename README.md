<div align="center">

# 🌌 Star Wars — Explorando a Galáxia

**Aplicação web interativa para explorar o universo de Star Wars (filmes, personagens, espécies, naves e planetas), consumindo a API pública SWAPI com cache em `localStorage`, busca em tempo real, paginação e modais detalhados.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap_5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![SWAPI](https://img.shields.io/badge/API-SWAPI-FFE81F?style=for-the-badge&logoColor=black)

</div>

---

## 📌 Sobre o Projeto

Este projeto foi desenvolvido para a disciplina **Desenvolvimento de Páginas Web** — **2º período de Análise e Desenvolvimento de Sistemas (ADS)** no **IFSP**.

Feita com **HTML5, CSS3, JavaScript (ES6+)** e **Bootstrap 5.3**, a aplicação é responsiva e consome os dados oficiais da **[SWAPI (The Star Wars API)](https://swapi.dev/)**, oferecendo navegação entre múltiplas páginas, busca dinâmica em tempo real, carregamento paginado ("Mostrar Mais"), modais detalhados e armazenamento local (`localStorage`) para evitar requisições repetidas à API.

---

## ✨ Funcionalidades

- **Página Inicial (`index.html`):** apresentação temática com atalhos para as categorias de exploração e seção dedicada aos filmes.
- **Filmes (`html/filmes.html`):** listagem dos episódios com pôster, data de lançamento, diretor e produtor. Ao clicar em um filme, abre-se um modal com a abertura clássica (*opening crawl*).
- **Personagens (`html/personagens.html`):** cards com gênero e ano de nascimento, além de modal com características físicas (altura, peso, cor de cabelo, pele e olhos).
- **Espécies (`html/especies.html`):** classificação e designação nos cards, com modal detalhando idioma, média de altura e variações físicas.
- **Naves (`html/naves.html`):** modelo e fabricante nos cards, com modal exibindo capacidade de passageiros, carga e velocidade atmosférica máxima.
- **Planetas (`html/planetas.html`):** população, clima e terreno nos cards, com modal contendo gravidade, período de rotação e período orbital.
- **Busca em tempo real:** filtro instantâneo por nome em todas as páginas de exploração.
- **Paginação ("Mostrar Mais"):** exibe os resultados de 10 em 10 para manter a interface leve e organizada.
- **Cache local (`localStorage`):** salva os dados obtidos da SWAPI (`sw_personagens_cache`, `sw_especies_cache`, `sw_naves_cache`, `sw_planetas_cache` e `sw_filmes_cache`) para carregamento mais rápido.

---

## 📂 Estrutura do Projeto

```text
ProjetoPratico__StarWars/
├── css/
│   ├── style.css            # Estilos da Home e da página de Filmes
│   └── styleExplorar.css    # Estilos das páginas de exploração e modais
├── font/                    # Fontes temáticas (Starjhol.ttf e Starjedi.ttf)
├── html/
│   ├── especies.html        # Página de espécies
│   ├── filmes.html          # Página de filmes
│   ├── naves.html           # Página de naves
│   ├── personagens.html     # Página de personagens
│   └── planetas.html        # Página de planetas
├── img/                     # Ícones, plano de fundo e pôsteres dos filmes
├── js/
│   └── script.js            # Consumo da SWAPI, cache, busca, paginação e modais
└── index.html               # Página principal
```

---

## 🚀 Como Executar

1. Clone o repositório:
   ```bash
   git clone [https://github.com/mariamartinsnunes/ProjetoPratico__StarWars.git](https://github.com/mariamartinsnunes/ProjetoPratico__StarWars.git)
   ```
2. Entre na pasta do projeto:
   ```bash
   cd ProjetoPratico__StarWars
   ```
3. Abra o arquivo **`index.html`** no seu navegador (ou utilize a extensão **Live Server** no VS Code).

---

## 🛠️ Tecnologias Utilizadas

- **Marcação:** HTML5
- **Estilização:** CSS3 (com `@font-face` personalizado e *media queries* responsivas) e **Bootstrap 5.3.8**
- **Lógica & API:** JavaScript (ES6+), `fetch` API / `async/await` e `localStorage`
- **Fonte de dados:** [SWAPI (Star Wars API)](https://swapi.dev/)

---

## 👩‍💻 Desenvolvimento

- **Maria Luiza Martins Nunes** · [GitHub](https://github.com/mariamartinsnunes)

---

<div align="center">
  Desenvolvido para a disciplina Desenvolvimento de Páginas Web · 2º período de ADS (IFSP)
</div>
