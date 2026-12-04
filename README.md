# 🌆 DEV_CITY

DEV_CITY é uma experiência de seleção de personagens inspirada no universo de Grand Theft Auto. Escolha Lucia, Jason ou CJ, ou transforme uma foto em um retrato no estilo de videogame com inteligência artificial.

[Demo publicada no GitHub Pages](https://gugachali.github.io/DEV_CITY/)

## Executar localmente

```bash
git clone https://github.com/GugaChali/DEV_CITY.git
cd DEV_CITY
python3 -m http.server 3000
```

Abra [a página local](http://localhost:3000/). Você também pode abrir `index.html` diretamente para explorar a seleção de personagens. O projeto usa HTML, CSS e JavaScript puro, sem instalação de pacotes ou compilação. A geração de retratos exige internet para carregar o [Puter.js](https://js.puter.com/) e pode solicitar autenticação. A fonte Bangers é carregada pelo Google Fonts quando disponível.

Use Tab para navegar e Enter ou Espaço para acionar os botões. O botão 📸 abre o seletor de arquivos e aceita JPEG, PNG ou WebP de até 10 MB. Ao escolher uma foto legível, ela é enviada ao Puter para processamento pelo serviço de IA. Use uma foto que você tenha permissão para compartilhar.

## Arquitetura

| Caminho | Responsabilidade |
| --- | --- |
| `index.html` | Estrutura semântica, catálogo de personagens, botões e regiões de anúncio de estado e erro. |
| `styles.css` | Identidade visual e layout responsivo. Grid organiza palco, texto e controles. Flexbox distribui os botões e quebra a linha quando necessário. |
| `scripts.js` | Atualiza o personagem, valida e lê o arquivo, chama o serviço de IA e controla carregamento e falhas. |
| `img/` | Retratos de Lucia, Jason e CJ, fundo ativo `background2.jpg` e fundos alternativos `background.jpg` e `background1.jpg`. |
| `LICENSE` | Licença do projeto. |

### Como a IA recebe a foto

1. O evento `change` do seletor inicia a tentativa e bloqueia novos envios enquanto ela está em andamento.
2. A aplicação verifica tipo e tamanho. O `FileReader` lê o arquivo localmente como Data URL, uma representação que inclui o tipo do arquivo e os bytes codificados. Seus eventos são convertidos em uma Promise e o navegador tenta decodificar a foto antes do envio.
3. `await puter.ai.txt2img(...)` aguarda o retorno do modelo `replicate:openai/gpt-image-2.5-flare`, com a foto de referência e o pedido de fundo transparente. Enquanto isso, o navegador continua respondendo aos eventos de interface.
4. A imagem recebida é decodificada antes de aparecer como **Você**. Se algo falhar, o `catch` mantém o personagem exibido e a interface informa a falha. O `finally` libera o botão, limpa o seletor para permitir repetir a mesma foto e restaura o texto original.

## Manutenção

- **Personagens.** Coloque o retrato em `img/` e copie um botão `.avatar` no HTML. Ajuste `data-nome`, `data-cor`, `aria-label` e o `src` da miniatura. Use `aria-pressed="false"` para uma opção que não começa selecionada. O JavaScript usa esses dados para montar a seleção.
- **Visual.** Ajuste as variáveis em `:root` para cores, espaçamento e tamanho dos botões. O seletor `.nome` controla o tamanho da legenda, e `.personagem` controla a altura reservada para a imagem. Para mover blocos, ajuste as áreas de Grid em `.cidade`.
- **Responsividade.** A legenda ocupa uma linha do palco e dimensiona o texto de acordo com a largura e a altura da janela. As media queries empilham os blocos em telas estreitas em retrato e reduzem a arte em paisagem baixa. A página permite rolar se faltar espaço vertical.
- **Diagnóstico.** Para falhas de imagem local, confira os caminhos relativos e a aba Rede do navegador. Para falhas de IA, verifique se o SDK carregou, se a sessão está autenticada e se a solicitação aparece na aba Rede. O Console registra a etapa da falha sem imprimir a foto ou a resposta do serviço.
- **Verificação.** Confira a posição do nome e dos controles nas duas orientações, navegue por teclado e teste uma foto válida, um arquivo inválido e uma nova tentativa após uma falha. A geração real depende do serviço externo.

## Objetivos de aprendizagem

Estrutura semântica, layout responsivo, manipulação do DOM, eventos, Promises, `async/await`, leitura de arquivos com `FileReader` e integração com serviços externos.

## Autor

[GugaChali](https://github.com/GugaChali). Projeto pessoal de aprendizagem e experimentação.
