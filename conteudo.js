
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
                        nome: "Verão FP - do Trem Bala",
                        descricao: "Agente sempre cantava essa música dunada akakakak."
                    },
                    {
                        nome: "Peraí - Jean Paulo Campos",
                        descricao: "A essa aqui é uma clássica, foi oque fez agente se interligar mais hihihihihihi."
                    },
                    {
                        nome: "Aliança - Tribalistas",
                        descricao: "A música que você disse que colocaria no nosso casamento💚💜💍."
                    },
                    {
                        nome: "Algumas Perguntas - Brocasito"
                    },
                    {
                        nome: "Savage - Brocasito"
                    },
                    {
                        nome: "Miragem - Brocasito",
                        descricao: "Você me fez viciar novamente em brocasito e essas foram as músicas que combinaram com agente na minha visao."
                    },
                    {
                        nome: "Pensamentos Intrusivos - Ebony"
                    },
                    {
                        nome: "EBONY - Hentai (Prod. Leo Justi) [Videoclipe Oficial]"
                    },
                    {
                        nome: "MC LULLU, DJ BANZIN e DJ KIRIN – HENTAI (Lyric) - APROVEITA QUE EU SOU ATRIZ PORNO",
                        descricao: "Essas músicas que você para eu escutar me traumatizaram akakakakakak."
                    },
                    {
                        nome: "Deusa - VENERE VAI VENUS"
                    },
                    {
                        nome: "Ciumes - VENERE VAI VENUS"
                    },
                    {
                        nome: "Chalé - Em Alaska kamaitachi"
                    },
                    {
                        nome: "Poderia dizer te amo, mas... - VMZ"
                    },
                    {
                        nome: "Quando vai morar? - Sotam"
                    }
                ]
            },
            {
                titulo: "Algumas músicas que ti dedico 💜",
                musicas: [
                    {
                        nome: "Giz - Sotam"
                    },
                    {
                        nome: "Céu Laranja (part. Rob, Felipe Phyre e Matheus Muniz) - Sotam"
                    },
                    {
                        nome: "Foi assim - Sotam",
                        descricao: "Essas foram as músicas que cantamos numa madrugada fria e quente ao mesmo tempo👩🏻‍❤️‍👨🏽"
                    }
                ]
            }
        ];

        categorias.forEach(categoria => {

            const bloco = document.createElement("section");
            bloco.className = "music-item";

            const titulo = document.createElement("h3");
            titulo.textContent = categoria.titulo;
            bloco.appendChild(titulo);

            categoria.musicas.forEach(musica => {

                const nome = document.createElement("p");
                nome.className = "music-name";
                nome.textContent = "♫ " + musica.nome;

                bloco.appendChild(nome);

                if (musica.descricao) {
                    const descricao = document.createElement("p");
                    descricao.className = "music-description";
                    descricao.textContent = musica.descricao;
                    bloco.appendChild(descricao);
                }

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
