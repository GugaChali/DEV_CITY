"use strict";

// 1. Referências da interface e configuração do envio
const palco = document.querySelector(".palco");
const nome = document.querySelector(".nome");
const etiqueta = document.querySelector("#etiqueta");
const textoInicial = etiqueta.textContent;
const botoesPersonagens = document.querySelectorAll(".avatar");
const botaoFoto = document.querySelector(".voce");
const entradaFoto = document.querySelector("#foto");
const avisoErro = document.querySelector("#erro");

const tiposDeFoto = new Set(entradaFoto.accept.split(","));
const tamanhoMaximo = 10_000_000;
const instrucaoRetrato = "Transforme a pessoa desta foto em um personagem de videogame: contorno preto grosso, cores vivas, meio corpo, mantendo o rosto parecido. Fundo totalmente transparente: sem cenário, sem chão e sem sombra.";

let gerandoRetrato = false;

// 2. Seleção e exibição
// Concentra a atualização da imagem, do nome, da cor e do estado acessível da seleção.
function exibirPersonagem(nomePersonagem, imagem, cor, botaoSelecionado = null) {
    imagem.className = "personagem entrada";
    imagem.alt = botaoSelecionado
        ? `Ilustração de ${nomePersonagem}`
        : "Seu retrato em estilo de videogame";
    palco.querySelector(".personagem").replaceWith(imagem);
    nome.textContent = nomePersonagem;
    document.body.style.setProperty("--cor-personagem", cor);

    for (const botao of botoesPersonagens) {
        botao.setAttribute("aria-pressed", String(botao === botaoSelecionado));
    }
}

// 3. Validação e leitura local
// Confere os metadados antes de ler o arquivo. A decodificação confirma se há uma imagem legível.
function validarFoto(arquivo) {
    if (!tiposDeFoto.has(arquivo.type)) {
        return "Escolha uma foto JPEG, PNG ou WebP.";
    }

    if (arquivo.size === 0 || arquivo.size > tamanhoMaximo) {
        return "Escolha uma foto válida de até 10 MB.";
    }
}

// FileReader dispara eventos enquanto lê o arquivo. A Promise liga o resultado e as
// falhas a resolve e reject, permitindo que await pause apenas a função de envio.
function lerFotoComoDataURL(arquivo) {
    return new Promise((resolve, reject) => {
        const leitor = new FileReader();
        leitor.addEventListener("load", () => resolve(leitor.result), { once: true });
        leitor.addEventListener("error", () => reject(leitor.error), { once: true });
        leitor.addEventListener("abort", () => reject(new Error("Leitura interrompida.")), { once: true });
        leitor.readAsDataURL(arquivo);
    });
}

// Cria a imagem fora da página. O chamador decide quando inseri-la no palco.
function criarImagem(origem) {
    const imagem = new Image();
    imagem.src = origem;
    return imagem;
}

// 4. Integração com Puter.js
// O SDK recebe o texto e a foto como Data URL. Sua Promise entrega o retrato gerado.
// decode() espera os pixels ficarem prontos antes de substituir a imagem em exibição.
async function solicitarRetrato(foto) {
    const resultado = await window.puter.ai.txt2img(instrucaoRetrato, {
        model: "replicate:openai/gpt-image-2.5-flare",
        provider: "openai",
        input_image: foto,
        quality: "medium",
        providerOptions: { background: "transparent" }
    });

    const imagem = typeof resultado === "string" ? criarImagem(resultado) : resultado;
    if (!(imagem instanceof HTMLImageElement)) {
        throw new Error("Resposta do Puter.js sem uma imagem.");
    }
    await imagem.decode();
    return imagem;
}

// Mantém o botão no fluxo do teclado durante a espera. O bloqueio também é aplicado
// nos eventos porque aria-disabled comunica o estado, mas não impede o clique sozinho.
function atualizarEstadoDaGeracao(gerando) {
    gerandoRetrato = gerando;
    entradaFoto.disabled = gerando;
    botaoFoto.setAttribute("aria-disabled", String(gerando));
    etiqueta.textContent = gerando ? "A IA está gerando você..." : textoInicial;
    etiqueta.classList.toggle("gerando", gerando);
}

// Coordena as etapas do envio. A mensagem indica em qual etapa houve falha.
// O finally reativa o envio e limpa o campo para permitir selecionar a mesma foto.
async function gerarPersonagem(arquivo) {
    if (!arquivo || gerandoRetrato) {
        return;
    }

    avisoErro.textContent = "";
    let mensagemDeErro;

    try {
        validarFoto(arquivo);
        mensagemDeErro = "O serviço de IA ainda não está disponível. Verifique a conexão e tente novamente.";
        if (typeof window.puter?.ai?.txt2img !== "function") {
            throw new Error("Puter.js indisponível.");
        }

        atualizarEstadoDaGeracao(true);
        mensagemDeErro = "Não foi possível abrir a foto. Escolha outra imagem e tente novamente.";
        const foto = await lerFotoComoDataURL(arquivo);
        await criarImagem(foto).decode();

        mensagemDeErro = "Não foi possível gerar o retrato. Verifique a conexão e tente novamente.";
        mensagemDeFalha = "Não foi possível gerar o retrato agora. Tente novamente.";
        const retrato = await solicitarRetrato(foto);
        exibirPersonagem("Você", retrato, "#b9b604");
    } catch (erro) {
        avisoErro.textContent = mensagemDeErro ?? erro.message;
        // O console registra a etapa e o tipo do erro, sem registrar fotos ou respostas do serviço.
        console.warn("DEV_CITY:", avisoErro.textContent, erro?.name ?? "Erro");
    } finally {
        entradaFoto.value = "";
        atualizarEstadoDaGeracao(false);
    }
}

// Coordena uma tentativa inteira. Cada await encaminha uma rejeição ao catch.
// O finally libera uma nova tentativa mesmo quando a leitura ou o serviço falham.
async function gerarPersonagem(arquivo) {
    if (!arquivo || gerandoRetrato) {
        return;
    }

    avisoErro.textContent = "";
    atualizarEstadoDaGeracao(true);
    let mensagemDeFalha = "Não foi possível ler a foto. Escolha outra imagem e tente novamente.";
    try {
        const erroDeValidacao = validarFoto(arquivo);
        if (erroDeValidacao) {
            avisoErro.textContent = erroDeValidacao;
            return;
        }
        if (typeof window.puter?.ai?.txt2img !== "function") {
            avisoErro.textContent = "O Puter.js ainda não está disponível. Verifique a conexão e tente novamente.";
            return;
        }

        const foto = await lerFotoComoDataURL(arquivo);
        await criarImagem(foto).decode();
        mensagemDeFalha = "Não foi possível gerar o retrato agora. Tente novamente.";
        const retrato = await solicitarRetrato(foto);
        exibirPersonagem("Você", retrato, "#b9b604");
    } catch (erro) {
        avisoErro.textContent = mensagemDeFalha;
        // Registre a etapa e o tipo da falha sem expor a foto ou a resposta do serviço.
        console.warn("DEV_CITY:", erro?.name ?? "Erro");
    } finally {
        entradaFoto.value = "";
        atualizarEstadoDaGeracao(false);
    }
}

// 5. Eventos
for (const botao of botoesPersonagens) {
    botao.addEventListener("click", () => {
        const imagem = criarImagem(botao.querySelector("img").src);
        exibirPersonagem(botao.dataset.nome, imagem, botao.dataset.cor, botao);
    });
}

botaoFoto.addEventListener("click", () => {
    if (!gerandoRetrato) {
        entradaFoto.click();
    }
});

entradaFoto.addEventListener("change", () => gerarPersonagem(entradaFoto.files[0]));
