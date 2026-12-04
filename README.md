# 🌆 DEV_CITY

[🇧🇷 Português](#português) · [🇺🇸 English](#english) · [🎮 Abrir demo / Open demo](https://gugachali.github.io/DEV_CITY/)

**Escolha uma lenda de Dev City ou transforme sua foto em uma.**\
**Choose a Dev City legend or turn your photo into one.**

![Demonstração do DEV_CITY alternando entre Lucia, Jason e CJ / DEV_CITY demo switching between Lucia, Jason, and CJ](docs/dev-city-demo.gif)

<sub>Seleção de personagens na interface do projeto / Character selection in the running app</sub>

## Português

DEV_CITY é um projeto de portfólio inspirado no universo de Grand Theft Auto. Escolha entre Lucia, Jason e CJ para mudar o nome, o retrato e a cor de destaque. Use o botão 📸 para gerar um retrato em estilo de videogame a partir de uma foto.

### O que você pode fazer

- **Escolher um personagem.** Os botões funcionam com mouse, toque e teclado. Use Tab para navegar e Enter ou Espaço para selecionar.
- **Criar seu retrato.** Envie uma foto JPEG, PNG ou WebP de até 10 MB. O Puter recebe a foto para gerar o retrato e pode pedir autenticação.
- **Usar em qualquer orientação.** O palco e os controles se reorganizam em telas estreitas. As animações respeitam a preferência por movimento reduzido do dispositivo.

### Executar localmente

```bash
git clone https://github.com/GugaChali/DEV_CITY.git
cd DEV_CITY
python3 -m http.server 3000
```

Acesse [localhost:3000](http://localhost:3000/). O servidor é opcional para a seleção de personagens, que também funciona abrindo o `index.html` direto no navegador. A geração de retratos e o carregamento da fonte Bangers exigem internet.

### Como funciona e como manter

- **Retrato por IA.** O `FileReader` lê a foto como Data URL. Uma Promise transforma os eventos de leitura em uma etapa que o `async/await` consegue aguardar. A aplicação valida e decodifica a foto, chama `puter.ai.txt2img` com o modelo `replicate:openai/gpt-image-2.5-flare` e espera o retrato ficar pronto antes de mostrá-lo. O `finally` libera o botão mesmo após uma falha.
- **Novo personagem.** Coloque a imagem em `img/`, copie um botão `.avatar` no HTML e ajuste `data-nome`, `data-cor`, `aria-label` e o caminho da imagem. Comece com `aria-pressed="false"`.
- **Ajustes visuais.** Em `styles.css`, edite `:root` para cores e espaçamento, `.nome` para o tamanho da legenda e `.cidade` para a posição dos blocos. As media queries ajustam o layout conforme a janela.
- **Diagnóstico.** Confira as abas Rede e Console do navegador. Verifique os caminhos de imagens locais, o carregamento do SDK e a sessão do Puter. Se a geração falhar, você pode selecionar a mesma foto e tentar de novo.

## English

DEV_CITY is a portfolio project inspired by the Grand Theft Auto universe. Choose Lucia, Jason, or CJ to update the name, portrait, and accent color. Use the 📸 button to turn a photo into a video game-style portrait.

### What you can do

- **Pick a character.** The buttons work with a mouse, touch, and keyboard. Press Tab to navigate and Enter or Space to select.
- **Create your portrait.** Upload a JPEG, PNG, or WebP photo up to 10 MB. Puter receives the photo for processing and may ask you to sign in.
- **Use either orientation.** The stage and controls rearrange on narrow screens. Animations respect the device’s reduced motion preference.

### Run locally

```bash
git clone https://github.com/GugaChali/DEV_CITY.git
cd DEV_CITY
python3 -m http.server 3000
```

Visit [localhost:3000](http://localhost:3000/). You can also open `index.html` directly to try character selection. Portrait generation and loading the Bangers font require an internet connection.

### How it works and how to maintain it

- **AI portrait.** `FileReader` reads the photo as a Data URL. A Promise wraps its read events so the upload flow can await the result with `async/await`. The app validates and decodes the photo, calls `puter.ai.txt2img` with `replicate:openai/gpt-image-2.5-flare`, and waits for the output to decode before showing it. The `finally` block unlocks the button even if a step fails.
- **New character.** Put the image in `img/`, copy an `.avatar` button in the HTML, and update `data-nome`, `data-cor`, `aria-label`, and the image path. Start with `aria-pressed="false"`.
- **Visual changes.** In `styles.css`, edit `:root` for colors and spacing, `.nome` for the caption size, and `.cidade` for the placement of layout blocks. Media queries adapt the layout to the viewport.
- **Troubleshooting.** Check the browser’s Network and Console tabs. Verify local image paths, the SDK request, and your Puter session. If generation fails, you can select the same photo and try again.

## 🛠 Tecnologias / Tech stack

| Tecnologia / Technology | Uso / Role |
| --- | --- |
| HTML5 | Estrutura semântica e controles nativos / Semantic structure and native controls |
| CSS3 | Grid, Flexbox, layout responsivo e transições / Grid, Flexbox, responsive layout, and transitions |
| JavaScript | Eventos, seleção de personagens e leitura assíncrona de arquivos / Events, character selection, and asynchronous file reading |
| [Puter.js](https://js.puter.com/) | Geração de retratos / AI portrait generation |
| [Bangers](https://fonts.google.com/specimen/Bangers) | Tipografia do jogo / Game typography |

O projeto usa HTML, CSS e JavaScript puro, sem instalação de pacotes ou etapa de build.\
The project uses plain HTML, CSS, and JavaScript, with no package installation or build step.

## 📁 Estrutura / Project structure

```text
DEV_CITY/
├── index.html              # Interface e catálogo / UI and character catalog
├── styles.css              # Layout, cores e animações / Layout, colors, and motion
├── scripts.js              # Seleção, upload e IA / Selection, upload, and AI
├── img/
│   ├── background.jpg      # Fundo alternativo / Alternate background
│   ├── background1.jpg     # Fundo alternativo / Alternate background
│   ├── background2.jpg     # Fundo ativo / Active background
│   ├── cj.png
│   ├── jason.png
│   └── lucia.png
├── docs/
│   └── dev-city-demo.gif   # Gravação da interface / UI recording
├── README.md
└── LICENSE
```

## Autor / Author

[GugaChali](https://github.com/GugaChali) · Projeto pessoal de aprendizagem e experimentação / Personal learning and experimentation project · [Licença MIT / MIT License](LICENSE)
