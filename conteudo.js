document.addEventListener("DOMContentLoaded", () => {

    // ================================
    // NOSSAS MÚSICAS
    // ================================

    const musicasConteudo = document.getElementById("musicasConteudo");

    if (musicasConteudo) {

        const categorias = [
            {
                titulo: "Músicas nossas que fizeram parte desse ano",
                musicas: [
                    {
                        nome: "Verão - FP do Trem Bala",
                        arquivo: "Verao.mp3",
                        descricao: "Agente sempre cantava essa música dunada akakakak."
                    },
                    {
                        nome: "Peraí - Jean Paulo Campos",
                        arquivo: "Perai.mp3",
                        descricao: "A essa aqui é uma clássica, foi oque fez agente se interligar mais hihihihihihi."
                    },
                    {
                        nome: "Aliança - Tribalistas",
                        arquivo: "Aliança.mp3",
                        descricao: "A música que você disse que colocaria no nosso casamento💚💜💍."
                    },
                    {
                        nome: "Algumas Perguntas - Brocasito",
                        arquivo: "Algumasperguntas.mp3"
                    },
                    {
                        nome: "Savage - Brocasito",
                        arquivo: "Savage.mp3"
                    },
                    {
                        nome: "Miragem - Brocasito",
                        arquivo: "Miragem.mp3",
                        descricao: "Você me fez viciar novamente em brocasito e essas foram as músicas que combinaram com agente na minha visao."
                    },
                    {
                        nome: "Pensamentos Intrusivos - Ebony",
                        arquivo: "EBONY.mp3"
                    },
                    {
                        nome: "EBONY - Hentai (Prod. Leo Justi) [Videoclipe Oficial]",
                        arquivo: "EBONY.mp3"
                    },
                    {
                        nome: "MC LULLU, DJ BANZIN e DJ KIRIN – HENTAI",
                        arquivo: "EBONY.mp3",
                        descricao: "Essas músicas que você para eu escutar me traumatizaram akakakakakak."
                    },
                    {
                        nome: "Deusa - VENERE VAI VENUS",
                        arquivo: "Deusa.mp3"
                    },
                    {
                        nome: "Ciumes - VENERE VAI VENUS",
                        arquivo: "Ciumes.mp3"
                    },
                    {
                        nome: "Chalé - Em Alaska kamaitachi",
                        arquivo: "Chale.mp3"
                    },
                    {
                        nome: "Poderia dizer te amo, mas... - VMZ",
                        arquivo: "VMZ.mp3"
                    },
                    {
                        nome: "Quando vai morar? - Sotam",
                        arquivo: "Quandovaimorar.mp3"
                    }
                ]
            },
            {
                titulo: "Algumas músicas que ti dedico 💜",
                musicas: [
                    {
                        nome: "Giz - Sotam",
                        arquivo: "Giz.mp3"
                    },
                    {
                        nome: "Céu Laranja - Sotam",
                        arquivo: "Ceularanja.mp3"
                    },
                    {
                        nome: "Foi assim - Sotam",
                        arquivo: "Foiassim.mp3",
                        descricao: "Essas foram as músicas que cantamos numa madrugada fria e quente ao mesmo tempo👩🏻‍❤️‍👨🏽"
                    }
                ]
            }
        ];

        let audioTocando = null;

        categorias.forEach(categoria => {

            const bloco = document.createElement("section");
            bloco.className = "music-item";

            const titulo = document.createElement("h3");
            titulo.textContent = categoria.titulo;
            bloco.appendChild(titulo);

            categoria.musicas.forEach(musica => {

                const cartao = document.createElement("div");
                cartao.className = "music-card";

                const nome = document.createElement("h4");
                nome.className = "music-name";
                nome.textContent = musica.nome;

                cartao.appendChild(nome);

                if (musica.arquivo) {

                    const audio = document.createElement("audio");
                    audio.src = "musica/" + musica.arquivo;
                    audio.preload = "metadata";

                    const controles = document.createElement("div");
                    controles.className = "music-player";

                    const botao = document.createElement("button");
                    botao.className = "music-play-button";
                    botao.textContent = "▶";
                    botao.type = "button";
                    botao.setAttribute("aria-label", "Tocar música");

                    const progresso = document.createElement("input");
                    progresso.className = "music-progress";
                    progresso.type = "range";
                    progresso.min = "0";
                    progresso.max = "1000";
                    progresso.value = "0";
                    progresso.setAttribute("aria-label", "Progresso da música");

                    const tempo = document.createElement("span");
                    tempo.className = "music-time";
                    tempo.textContent = "0:00 / 0:00";

                    function formatarTempo(segundos) {
                        if (!Number.isFinite(segundos)) return "0:00";

                        const minutos = Math.floor(segundos / 60);
                        const segundosRestantes = Math.floor(segundos % 60);

                        return minutos + ":" + String(segundosRestantes).padStart(2, "0");
                    }

                    function atualizarTempo() {
                        tempo.textContent =
                            formatarTempo(audio.currentTime) +
                            " / " +
                            formatarTempo(audio.duration);

                        if (Number.isFinite(audio.duration) && audio.duration > 0) {
                            progresso.value = String(
                                (audio.currentTime / audio.duration) * 1000
                            );
                        } else {
                            progresso.value = "0";
                        }
                    }

                    botao.addEventListener("click", () => {

                        if (audio.paused) {

                            if (audioTocando && audioTocando !== audio) {
                                audioTocando.pause();
                            }

                            audio.play().catch(() => {
                                botao.textContent = "▶";
                                console.error("Não foi possível tocar:", musica.nome);
                            });

                        } else {
                            audio.pause();
                        }

                    });

                    audio.addEventListener("play", () => {
                        audioTocando = audio;
                        botao.textContent = "Ⅱ";
                        botao.setAttribute("aria-label", "Pausar música");
                    });

                    audio.addEventListener("pause", () => {
                        botao.textContent = "▶";
                        botao.setAttribute("aria-label", "Tocar música");
                    });

                    audio.addEventListener("timeupdate", atualizarTempo);
                    audio.addEventListener("loadedmetadata", atualizarTempo);

                    audio.addEventListener("ended", () => {
                        botao.textContent = "▶";
                        progresso.value = "0";
                        audio.currentTime = 0;
                        atualizarTempo();
                    });

                    progresso.addEventListener("input", () => {
                        if (Number.isFinite(audio.duration) && audio.duration > 0) {
                            audio.currentTime =
                                (Number(progresso.value) / 1000) * audio.duration;
                        }
                    });

                    controles.appendChild(botao);
                    controles.appendChild(progresso);
                    controles.appendChild(tempo);

                    cartao.appendChild(audio);
                    cartao.appendChild(controles);

                } else {

                    const aviso = document.createElement("p");
                    aviso.className = "music-missing";
                    aviso.textContent = "🎵 O arquivo dessa música ainda precisa ser adicionado.";
                    cartao.appendChild(aviso);

                }

                if (musica.descricao) {
                    const descricao = document.createElement("p");
                    descricao.className = "music-description";
                    descricao.textContent = musica.descricao;
                    cartao.appendChild(descricao);
                }

                bloco.appendChild(cartao);

            });

            musicasConteudo.appendChild(bloco);

        });

    }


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
