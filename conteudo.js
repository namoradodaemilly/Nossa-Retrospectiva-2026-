document.addEventListener("DOMContentLoaded", () => {


                
    // ========================================
    // NOSSAS MÚSICAS
    // ========================================

    const gruposDeMusicas = [
        {
            titulo: "Músicas que fizeram parte do nosso ano 💚",
            musicas: [
                {
                    nome: "Verão",
                    artista: "FP do Trem Bala",
                    arquivo: "musicas/Verao.mp3",
                    comentario: "Agente sempre cantava essa música dunada akakakak."
                },
                {
                    nome: "Peraí",
                    artista: "Jean Paulo Campos",
                    arquivo: "musicas/Perai.mp3",
                    comentario: "A essa aqui é uma clássica, foi oque fez agente se interligar mais hihihihihihi."
                },
                {
                    nome: "Aliança",
                    artista: "Tribalistas",
                    arquivo: "musicas/Aliança.mp3",
                    comentario: "A música que você disse que colocaria no nosso casamento💚💜💍."
                }
            ]
        },
        {
            titulo: "Brocasito 🎧",
            descricao: "Você me fez viciar novamente em brocasito e essas foram as músicas que combinaram com agente na minha visao.",
            musicas: [
                { nome: "Algumas Perguntas", artista: "Brocasito", arquivo: "musicas/Algumasperguntas.mp3" },
                { nome: "Savage", artista: "Brocasito", arquivo: "musicas/Savage.mp3" },
                { nome: "Miragem", artista: "Brocasito", arquivo: "musicas/Miragem.mp3" }
            ]
        },
        {
            titulo: "As músicas que me traumatizaram KKKKK 👹",
            descricao: "Essas músicas que você para eu escutar me traumatizaram akakakakakak.",
            musicas: [
                { nome: "Pensamentos Intrusivos", artista: "Ebony", arquivo: "musicas/EBONY.mp3" },
                { nome: "Hentai", artista: "Ebony", arquivo: "musicas/Ebonyhentai.mp3" },
                { nome: "HENTAI", artista: "MC LULLU, DJ BANZIN e DJ KIRIN", arquivo: "musicas/MCLULLU.mp3" }
            ]
        },
        {
            titulo: "Algumas músicas que ti dedico 💜",
            musicas: [
                { nome: "Deusa", artista: "VENERE VAI VENUS", arquivo: "musicas/Deusa.mp3" },
                { nome: "Ciumes", artista: "VENERE VAI VENUS", arquivo: "musicas/Ciumes.mp3" },
                { nome: "Chalé", artista: "Em Alaska kamaitachi", arquivo: "musicas/Chale.mp3" },
                { nome: "Poderia dizer te amo, mas...", artista: "VMZ", arquivo: "musicas/VMZ.mp3" },
                { nome: "Quando vai morar?", artista: "Sotam", arquivo: "musicas/Quandovaimorar.mp3" }
            ]
        },
        {
            titulo: "Uma madrugada fria e quente ao mesmo tempo 👩🏻‍❤️‍👨🏽",
            descricao: "Essas foram as músicas que cantamos numa madrugada fria e quente ao mesmo tempo👩🏻‍❤️‍👨🏽",
            musicas: [
                { nome: "Giz", artista: "Sotam", arquivo: "musicas/Giz.mp3" },
                { nome: "Céu Laranja", artista: "Sotam (part. Rob, Felipe Phyre e Matheus Muniz)", arquivo: "musicas/Ceularanja.mp3" },
                { nome: "Foi assim", artista: "Sotam", arquivo: "musicas/Foiassim.mp3" }
            ]
        }
    ];

    function carregarMusicas() {
        const container = document.getElementById("musicasConteudo");
        if (!container) return;

        container.innerHTML = "";

        let audioTocando = null;

        gruposDeMusicas.forEach(grupo => {
            const secao = document.createElement("section");
            secao.className = "music-item";

            const titulo = document.createElement("h3");
            titulo.textContent = grupo.titulo;
            secao.appendChild(titulo);

            if (grupo.descricao) {
                const descricao = document.createElement("p");
                descricao.className = "music-description";
                descricao.textContent = grupo.descricao;
                secao.appendChild(descricao);
            }

            grupo.musicas.forEach(musica => {
                const cartao = document.createElement("div");
                cartao.className = "music-card";

                const nome = document.createElement("h4");
                nome.className = "music-name";
                nome.textContent = musica.nome;

                const artista = document.createElement("p");
                artista.className = "music-description";
                artista.textContent = musica.artista;

                const audio = document.createElement("audio");
                audio.controls = true;
                audio.preload = "none";
                audio.src = musica.arquivo;

                cartao.appendChild(nome);
                cartao.appendChild(artista);
                cartao.appendChild(audio);

                if (musica.comentario) {
                    const comentario = document.createElement("p");
                    comentario.className = "music-description";
                    comentario.textContent = musica.comentario;
                    cartao.appendChild(comentario);
                }

                audio.addEventListener("play", () => {
                    if (audioTocando && audioTocando !== audio) {
                        audioTocando.pause();
                    }
                    audioTocando = audio;
                });

                secao.appendChild(cartao);
            });

            container.appendChild(secao);
        });
    }

    carregarMusicas();



    // ================================
    // NOSSO FUTURO
    // ================================

    const futuroConteudo = document.getElementById("futuroConteudo");

    if (futuroConteudo) {

        const paragrafosFuturo = [
            "Desejo que esse ano eu possa ti ver e realizar um dos meus sonhos que é poder ti abraçar bem forte.",

            "Desejo tbm que eu me destaque bastante na empresa e sigo a minha carreira no profissionalismo pra ganhar bastante dinheiro para que possamos ter uma vida boa e sossegada sem ter que se preocupar com dinheiro.",

            "Espero tbm que nesse ano realizamos nossas metas pessoais e sonhos que almejamos.",

            "E quero muito poder aproveitar o ano inteiro novamente juntinho de você, quero muito jogar e passar horas em call contigo, ficar conversando de madrugada, flertando ou falando bobagens.",

            "Eu sei que é pedir dms, sei que as coisas não vão ser fáceis, mas espero poder passar todas as dificuldades e momentos estando ao seu lado, quero poder enfrentar tudo segurando sua mão e crescendo juntos como um casal e como pessoas, iremos ser bem unidos um ao outro, e enfrentar qualquer obstáculo, e toda vez que tivermos passando por alguma dificuldade ou conflitos, vamos nos ajudar e nois salvar sempre porque é Eu e Você e Você e Eu...Contra o Mundo... E contra todos!!!"
        ];

        paragrafosFuturo.forEach(texto => {

            const paragrafo = document.createElement("p");
            paragrafo.textContent = texto;

            futuroConteudo.appendChild(paragrafo);

        });

    }


    // ================================
    // MENSAGEM FINAL
    // ================================

    const mensagemFinal = document.getElementById("mensagemFinal");

    if (mensagemFinal) {

        const textoFinal = `BOM MEU AMOR...

OBRIGADO POR TUDO, ESSE ANO FOI INCRÍVEL PRA MIM, PORQUE PODE CONHECER SUA PESSOA INCRÍVEL E MARAVILHOSA, VOCÊ É MUITO ESPETACULAR E ESPECIAL NA MINHA VIDA, SEM VOCÊ EU NÃO SERIA NINGUÉM, ENTAO SO TENHO QUE AGRADEÇER A VOCÊ MINHA PRINCESA.

PERDÃO PELAS COISAS QUE JA FALEI PARA VOCÊ E DAS VEZES QUE FIZ VC CHORAR, NUNCA FOI MINHA INTENÇÃO E NUNCA SERA, EU SOU FALHO E TO TENTANDO TODOS OS DIAS MELHORAR PARA SEE UMA PESSOA INCRÍVEL NA SUA VIDA.

EU TE AMO MAS DOQ TUDO MINHA RAZÃO DE VIVER, EU NÃO CONSIGO VIVER SEM VOCÊ E QUERO TER SUA COMPANHIA PARA O RESTO DA MINHA VIDA...ENFIM.

FELIZ ANO NOVO, QUE ESSE ANO SEJA NOSSO ANO E POSSAMOS VIVENCIAR DIVERSAS COISAS JUNTOS, TI DESEJO BASTANTE SAÚDE E APOIO A TUDO QUE VOCÊ FOR FAZER, QUE DE TUDO DE BOM NA SUA VIDA E QUE AS COISAS VÃO A MELHORAR E JA TAO, E SI N TIVER EU VOU FAZER ACONTECER, POR VC, TUDO POR VC PORQUE VOCÊ MERECE MUITA COISA, TU MERECE MUITO RECONHECIMENTO PELOS SEUS ESFORÇOS, E PELAS COISAS BOAS QUE ME FEZ APAIXONAR A CADA DETALHE SEU MINHA PRINCESA HIHIHIHIHIHIHI!!!💚💜💍✨️🫦🥰🌷🕷🫂🎉.`;

        mensagemFinal.textContent = textoFinal;

    }

    console.log("CONTEÚDO DO SITE CARREGADO!");

});
