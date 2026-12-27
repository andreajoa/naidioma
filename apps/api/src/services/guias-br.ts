import type { LanguageCode } from '@naidioma/shared';

export type Guia = {
  slug: string;
  idioma: LanguageCode;
  titulo: string;
  pergunta: string;
  resposta: string;
  exemplo: string;
  pratica: string;
  duvida: string;
  dica: string;
  exercicios?: [string, string, string][];
};

// Única fonte editorial para HTML, busca, referências do tutor e exportações.
export const guias: Guia[] = [
  {
    slug: 'pt-br', idioma: 'en', titulo: 'Aplicativo de idiomas grátis para brasileiros',
    pergunta: 'Como escolher um aplicativo gratuito para aprender idiomas no celular?',
    resposta: 'Teste uma lição inteira e veja se você consegue usar uma frase sem olhar a resposta. No NAidioma, o cadastro é gratuito e as instruções são em português do Brasil.',
    exemplo: 'Na primeira aula de inglês, você identifica “water” pela imagem e monta “Water, please!”. No fim, tente pedir água sem consultar os cartões.',
    pratica: 'Escolha um idioma, crie sua conta e responda aos três desafios iniciais de inglês. Se preferir outro idioma, selecione a bandeira correspondente. Ao voltar, procure a próxima atividade no topo da trilha.',
    duvida: 'Preciso instalar o app para começar?',
    dica: 'Você pode estudar no navegador. Use a opção de instalar para criar um atalho. A primeira visita e a conversa com o tutor precisam de internet.',
  },
  {
    slug: 'guias/ingles-do-zero-gratis', idioma: 'en', titulo: 'Inglês do zero em casa com 10 minutos por dia',
    pergunta: 'Como aprender inglês sozinho do zero e de graça em casa?',
    resposta: 'Escolha uma situação que você vive todo dia. Em dez minutos, ouça uma frase, monte um pedido e troque uma palavra para criar outro.',
    exemplo: 'Comece com “Water, please!” (Água, por favor!). Depois peça café com “Coffee, please!”. Quando estiver confortável, experimente “Can I have a coffee, please?”.',
    pratica: 'Use dois minutos para ouvir, três para montar a frase com cartões e três para falar sem ler. Nos dois minutos finais, grave um pedido e compare com o áudio. Amanhã, tente lembrar antes de abrir a aula.',
    duvida: 'Como saber se já posso passar para a próxima aula?',
    dica: 'Imagine que o café acabou. Se você consegue pedir água em vez de café sem consultar a tela, já usou o modelo em outra situação. Se travou, repita só a parte que faltou.',
  },
  {
    slug: 'ingles-a1-c2', idioma: 'en', titulo: 'Níveis de inglês de A1 a C2 com exemplos',
    pergunta: 'Como saber se meu inglês é A1, A2 ou B1 e o que estudar depois?',
    resposta: 'Compare o que você consegue fazer sem roteiro. No A1, pratique pedidos curtos. No A2, explique uma necessidade da rotina. No B1, treine como resolver um imprevisto.',
    exemplo: 'No hotel, experimente três tarefas. A1 — “A room, please.” A2 — “I need a room for two nights.” B1 — “I booked a room, but I need to change the dates. What can I do?”',
    pratica: 'Nos níveis seguintes, tente negociar um reembolso (B2), defender uma proposta com ressalvas (C1) e reformular uma explicação com precisão para públicos diferentes (C2). São exemplos de prática, não um teste de nivelamento.',
    duvida: 'As provas do aplicativo valem como certificado oficial?',
    dica: 'As avaliações do NAidioma medem o progresso na trilha. Para avançar, alcance 70% em cada atividade exigida e a nota mínima indicada na prova interna. Para comprovar proficiência, consulte os requisitos da instituição de destino.',
  },
  {
    slug: 'chamada-ao-vivo-ia', idioma: 'en', titulo: 'Conversação em inglês com IA no celular',
    pergunta: 'Como treinar conversação em inglês com IA sozinho e de graça?',
    resposta: 'Abra a área Falar, escolha uma situação e responda em voz alta. Peça uma pergunta por vez e repita a conversa mudando um detalhe.',
    exemplo: 'Para simular uma cafeteria, diga “Can I have a coffee?”. Se ouvir “For here or to go?”, responda “To go, please” (Para levar, por favor). Repita com “For here, please”.',
    pratica: 'Faça uma rodada ouvindo e lendo. Na segunda, responda antes de conferir o texto. Revise uma correção por vez e diga a frase inteira novamente. A conversa por voz depende de internet, microfone e disponibilidade do serviço.',
    duvida: 'O microfone não funciona no navegador. O que fazer?',
    dica: 'Confira a permissão do microfone para este site e teste a gravação no celular. Se estiver sem áudio, pratique por texto e leia cada resposta em voz alta. Verifique também o limite diário exibido no app.',
  },
  {
    slug: 'guias/ingles-para-viagem-aeroporto', idioma: 'en', titulo: 'Inglês para viagem no aeroporto',
    pergunta: 'Quais frases em inglês usar no aeroporto na primeira viagem?',
    resposta: 'Treine três tarefas antes da viagem. Localize o portão de embarque, pergunte sobre a bagagem e peça para repetirem uma instrução.',
    exemplo: '“Where is gate twelve?” significa “Onde fica o portão doze?”. Para achar a esteira, pergunte “Where is baggage claim?”. Se a resposta vier rápido, use “Could you say that again, please?”.',
    pratica: 'Imagine que o painel mudou do portão 12 para o 20. Diga o novo número, depois confirme “Did you say twenty?”. Inverta os papéis e tente orientar outra pessoa com “Go straight and turn left”.',
    duvida: 'Como pedir que alguém fale mais devagar em inglês?',
    dica: 'Diga “Could you speak more slowly, please?”. Se o problema for um número, peça “Could you write it down?” e confira o que foi anotado.',
  },
  {
    slug: 'guias/entrevista-de-emprego-em-ingles', idioma: 'en', titulo: 'Entrevista de emprego em inglês para iniciantes',
    pergunta: 'Como responder a “Tell me about yourself” em uma entrevista em inglês?',
    resposta: 'Use três frases. Diga o que faz hoje, cite uma tarefa que já realizou e explique por que a vaga combina com seu próximo passo.',
    exemplo: '“I work in customer support. Last year I trained two new colleagues. Now I want to help international customers.” Em português, a pessoa se apresenta, dá um exemplo de experiência e explica o objetivo.',
    pratica: 'Substitua a função e a tarefa por fatos da sua trajetória. Grave uma resposta curta. Depois imagine que o recrutador pergunta “What was the hardest part?” e conte uma dificuldade concreta.',
    duvida: 'Como pedir alguns segundos para pensar?',
    dica: 'Use “Let me think for a moment”. Se não entendeu a pergunta, peça “Could you rephrase that, please?”. Assim você distingue precisar de tempo de precisar de outra explicação.',
  },
  {
    slug: 'guias/pronuncia-th-em-ingles', idioma: 'en', titulo: 'Pronúncia do TH em inglês para brasileiros',
    pergunta: 'Como pronunciar o TH de think e this em inglês?',
    resposta: 'Aproxime a ponta da língua dos dentes da frente e deixe o ar passar. Em “think” o som inicial sai sem voz. Em “this” há vibração na garganta.',
    exemplo: 'Compare “three” (três) e “tree” (árvore). Em “three”, prolongue o ar antes do R. Em “tree”, a ponta da língua interrompe o ar no T.',
    pratica: 'Grave “I think this is my seat”. Ouça apenas o início de “think” e “this”. Faça uma segunda gravação em ritmo natural e compare as duas.',
    duvida: 'Todo TH tem o mesmo som?',
    dica: 'Não. Separe “think”, “three” e “thank” em um grupo. No outro, leia “this”, “that” e “they”. Alterne uma palavra de cada grupo para comparar a vibração.',
  },
  {
    slug: 'guias/coreano-do-zero-hangul', idioma: 'ko', titulo: 'Coreano do zero com o alfabeto hangul',
    pergunta: 'Como aprender coreano sozinho do zero começando pelo hangul?',
    resposta: 'Aprenda a formar blocos de sílabas antes de decorar frases inteiras. Junte ㅁ e ㅏ para formar 마 (ma). Depois troque só a consoante.',
    exemplo: 'Com a mesma vogal ㅏ, forme 나 (na), 마 (ma) e 바 (ba). Leia 나무 (namu, árvore) separando os blocos 나 e 무.',
    pratica: 'Copie 마 e 무 lado a lado. A vogal de 마 fica à direita da consoante. A de 무 fica abaixo. Cubra a leitura em letras latinas e tente reconstruir 나무 de memória.',
    duvida: 'Dá para começar coreano sem depender da romanização?',
    dica: 'Use a romanização como apoio temporário. Primeiro tente ler o bloco, depois ouça o áudio e só então confira as letras latinas. Na área Letras, pratique os sinais que confundiu.',
  },
  {
    slug: 'guias/japones-hiragana-katakana', idioma: 'ja', titulo: 'Japonês do zero com hiragana e katakana',
    pergunta: 'Para aprender japonês sozinho, começo pelo hiragana ou pelo katakana?',
    resposta: 'Comece por cinco vogais em hiragana e reconheça as mesmas em katakana. Assim você compara formas diferentes que representam o mesmo som.',
    exemplo: 'Leia あ, い, う, え, お e depois ア, イ, ウ, エ, オ. Em あお (ao, azul), você já reconhece duas vogais. Em アイス (aisu, sorvete), as duas primeiras são ア e イ.',
    pratica: 'Embaralhe cartões com あ, ア, い, イ, お e オ. Encontre os três pares pelo som. Depois escreva あお sem consultar o modelo e confira a ordem.',
    duvida: 'Quando devo incluir kanji?',
    dica: 'Introduza um caractere junto de uma palavra que já entende. Compare あお com 青. Registre a leitura no contexto dessa palavra, pois o mesmo kanji pode ter outras leituras.',
  },
  {
    slug: 'guias/espanhol-falsos-cognatos', idioma: 'es', titulo: 'Espanhol para brasileiros sem cair no portunhol',
    pergunta: 'Como aprender espanhol sozinho evitando falsos cognatos do português?',
    resposta: 'Guarde a palavra dentro de uma situação. Em espanhol, “embarazada” quer dizer grávida, “oficina” é escritório e “apellido” é sobrenome.',
    exemplo: 'Numa recepção, “¿Cuál es su apellido?” pede o sobrenome. Para informar o seu, diga “Mi apellido es Silva”. Para falar de um apelido, use “apodo”.',
    pratica: 'Traduza “Trabajo en una oficina” antes de conferir. A pessoa trabalha em um escritório. Agora diga “Vou ao escritório” em espanhol e compare com “Voy a la oficina”.',
    duvida: 'Como dizer que estou com vergonha em espanhol?',
    dica: 'Use “Me da vergüenza” para uma situação que causa vergonha. Por exemplo, “Me da vergüenza hablar en público” significa “Tenho vergonha de falar em público”.',
  },
  {
    slug: 'guias/frances-pedir-comida', idioma: 'fr', titulo: 'Francês para pedir comida em uma viagem',
    pergunta: 'Como pedir comida em francês sem falar o idioma fluentemente?',
    resposta: 'Cumprimente com “Bonjour”, diga “Je voudrais” e acrescente o nome do item. Termine com “s’il vous plaît” para pedir com educação.',
    exemplo: '“Je voudrais un café, s’il vous plaît” significa “Eu gostaria de um café, por favor”. Para trocar o pedido, use “un thé” (um chá) ou “une salade” (uma salada).',
    pratica: 'Imagine que o atendente perguntou “Sur place ou à emporter?”. Escolha “Sur place” para comer ali ou “À emporter” para levar. Faça as duas versões com o mesmo pedido.',
    duvida: 'Como pedir a conta em francês?',
    dica: 'Diga “L’addition, s’il vous plaît”. Para confirmar se aceitam cartão, pergunte “Je peux payer par carte ?”.',
  },
  {
    slug: 'guias/italiano-trem', idioma: 'it', titulo: 'Italiano básico para viajar de trem',
    pergunta: 'Como comprar uma passagem de trem em italiano?',
    resposta: 'Peça “Un biglietto per Roma, per favore”. Troque Roma pela cidade de destino e informe se precisa de ida ou ida e volta.',
    exemplo: '“Solo andata” significa só ida. “Andata e ritorno” significa ida e volta. Para perguntar o horário, diga “A che ora parte il prossimo treno?”.',
    pratica: 'Faça um pedido só de ida para Milão com “Un biglietto per Milano, solo andata, per favore”. Depois mude a cidade para Florença (Firenze) e peça ida e volta.',
    duvida: 'Como perguntar de qual plataforma sai o trem?',
    dica: 'Pergunte “Da quale binario parte il treno?”. Se ouvir “Binario cinque”, procure o número cinco e confirme no painel.',
  },
  {
    slug: 'guias/alemao-artigos', idioma: 'de', titulo: 'Como estudar der, die e das em alemão',
    pergunta: 'Como memorizar os artigos em alemão sendo brasileiro?',
    resposta: 'Aprenda o substantivo com o artigo desde o início. Use o conjunto “der Tisch”, “die Tür” e “das Fenster” para nomear mesa, porta e janela.',
    exemplo: 'Em português dizemos “a mesa”. Em alemão é “der Tisch”. A tradução ajuda a lembrar o objeto, mas não prevê o gênero da palavra.',
    pratica: 'Aponte para cada objeto e diga a expressão completa. Depois cubra os artigos e reconstrua “Das ist die Tür” e “Das ist das Fenster”.',
    duvida: 'Por que aparece den em vez de der?',
    dica: 'No acusativo masculino singular, der muda para den. Compare “Der Tisch ist groß” (A mesa é grande) com “Ich sehe den Tisch” (Vejo a mesa).',
  },
  {
    slug: 'guias/mandarim-tons-pinyin', idioma: 'zh', titulo: 'Chinês mandarim do zero com pinyin e tons',
    pergunta: 'Como treinar os quatro tons do mandarim usando pinyin?',
    resposta: 'Mantenha a sílaba ma e varie o contorno da voz. No pinyin, mā tem tom alto constante, má sobe, mǎ é baixo e pode voltar a subir, e mà desce.',
    exemplo: 'Compare 妈 mā (mãe), 麻 má (cânhamo), 马 mǎ (cavalo) e 骂 mà (repreender). A marca sobre a vogal diferencia as quatro palavras.',
    pratica: 'Ouça primeiro mā e mà em ordem alternada. Grave os dois sons, identifique o tom que desce e depois acrescente má e mǎ. Compare palavras isoladas antes de passar a frases.',
    duvida: 'O pinyin substitui os caracteres chineses?',
    dica: 'O pinyin registra a pronúncia. Guarde também o caractere e o significado no cartão de estudo. Isso ajuda a distinguir palavras com a mesma leitura.',
  },
  {
    slug: 'guias/verbo-to-be-exercicios-com-gabarito', idioma: 'en',
    titulo: 'Verbo to be com exercícios e gabarito',
    pergunta: 'Como usar am, is e are no presente em inglês?',
    resposta: 'Use I am, he is, she is, it is, you are, we are e they are. O verbo to be pode significar ser ou estar. Em “I am Brazilian”, indica nacionalidade. Em “I am tired”, indica como você se sente.',
    exemplo: 'Você entra na sala e diz “I’m new here” (Sou novo aqui). A professora pergunta “Are you ready?” (Você está pronto?). Você responde “Yes, I am”. Para negar, diga “I’m not ready yet” (Ainda não estou pronto).',
    pratica: 'Complete com am, is ou are. Nas perguntas, identifique o sujeito depois do espaço.',
    duvida: 'Como falar minha idade em inglês?',
    dica: 'Para dizer que tem 20 anos, use “I am 20” ou “I am 20 years old”. Para perguntar a idade, diga “How old are you?”.',
    exercicios: [
      ['I ___ from Recife.', 'am', 'I combina com am.'],
      ['My sister ___ at home.', 'is', 'My sister equivale a she.'],
      ['We ___ in the same class.', 'are', 'We é a primeira pessoa do plural.'],
      ['___ you ready?', 'Are', 'Na pergunta, are vem antes de you.'],
      ['The keys ___ not here.', 'are', 'Keys está no plural e equivale a they.'],
    ],
  },
  {
    slug: 'guias/do-e-does-em-perguntas', idioma: 'en',
    titulo: 'Do e does em perguntas do presente simples',
    pergunta: 'Quando usar do ou does em perguntas em inglês?',
    resposta: 'Para perguntar sobre hábitos com verbos como work, like e play, use do com I, you, we e they. Use does com he, she e it. Depois do sujeito, mantenha o verbo na forma básica, como em “Does she work here?”.',
    exemplo: '“Do you live in Salvador?” significa “Você mora em Salvador?”. Para perguntar sobre Lucas, diga “Does Lucas live in Salvador?”. Na afirmativa, você diz “Lucas lives in Salvador”.',
    pratica: 'Complete com Do ou Does. Depois responda em voz alta com uma frase curta.',
    duvida: 'Quando uma pergunta começa com is ou are?',
    dica: 'Quando o verbo principal é to be, coloque-o antes do sujeito. Compare “Is Ana a teacher?” (Ana é professora?) com “Does Ana teach English?” (Ana ensina inglês?).',
    exercicios: [
      ['___ you like music?', 'Do', 'Use do com you.'],
      ['___ Marina study here?', 'Does', 'Marina equivale a she. Study fica na forma básica.'],
      ['___ they play tennis?', 'Do', 'Use do com they.'],
      ['___ the bus stop here?', 'Does', 'The bus equivale a it.'],
      ['___ your friends speak English?', 'Do', 'Your friends é plural e equivale a they.'],
    ],
  },
  {
    slug: 'guias/in-on-at-tempo', idioma: 'en',
    titulo: 'In, on e at para horários, dias e meses',
    pergunta: 'Como usar in, on e at em inglês para marcar um compromisso?',
    resposta: 'Use at com a hora, on com o dia ou a data e in com o mês ou o ano. “See you on Friday at six” significa “Até sexta às seis”.',
    exemplo: '“The course starts in March. The first class is on March 8 at 9 a.m.” O curso começa em março. A primeira aula é no dia 8 de março às 9 da manhã.',
    pratica: 'Complete com in, on ou at. Depois escreva o dia e a hora da sua próxima aula.',
    duvida: 'Como dizer de manhã, à tarde e à noite?',
    dica: 'Use in the morning, in the afternoon, in the evening e at night. Ao indicar uma manhã específica, diga “on Monday morning”. Com tomorrow, basta “See you tomorrow”.',
    exercicios: [
      ['The train leaves ___ 7 a.m.', 'at', 'Para uma hora exata, use at.'],
      ['I study ___ Tuesdays.', 'on', 'Dias da semana pedem on.'],
      ['My birthday is ___ May.', 'in', 'May indica apenas o mês.'],
      ['We met ___ 2025.', 'in', 'Para o ano, use in.'],
      ['The game is ___ Sunday afternoon.', 'on', 'O dia específico determina a escolha de on.'],
    ],
  },
  {
    slug: 'guias/como-falar-as-horas-em-ingles', idioma: 'en',
    titulo: 'Horas em inglês com exemplos e exercícios',
    pergunta: 'Como perguntar e falar as horas em inglês?',
    resposta: 'Pergunte “What time is it?”. Para responder, diga “It’s” e leia primeiro a hora e depois os minutos. Para 8h20, diga “It’s eight twenty”. Para 8h em ponto, diga “It’s eight o’clock”.',
    exemplo: 'Na recepção do hotel, pergunte “What time is breakfast?” (A que horas é o café da manhã?). Se ouvir “At seven thirty”, o café é às 7h30. Você também pode ouvir “half past seven” para o mesmo horário.',
    pratica: 'Escreva as horas por extenso em inglês. Use o’clock nas horas exatas.',
    duvida: 'Qual é a diferença entre quarter past e quarter to?',
    dica: '“A quarter past six” significa 6h15, quinze minutos depois das seis. “A quarter to six” significa 5h45, quinze minutos antes das seis.',
    exercicios: [
      ['3h00', 'three o’clock', 'Use o’clock nas horas exatas.'],
      ['4h05', 'four oh five', 'Leia o zero antes do cinco como oh.'],
      ['6h15', 'six fifteen', 'Também vale a quarter past six.'],
      ['9h30', 'nine thirty', 'Também vale half past nine.'],
      ['11h45', 'eleven forty-five', 'Também vale a quarter to twelve.'],
    ],
  },
];

const ruido = new Set('de em do da as os um no na ao eu me se ou es el la en the is in an to it of and you my are can como posso meu minha dos das por para qual quais uma que com pelo pra aprender estudar voce seu sua quero sozinho sozinha sobre posso aula aulas idioma idiomas'.split(' '));
function termos(texto: string) {
  return [...new Set(texto.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
    .replace(/\bin[ ,/]+(?:e |ou )?on[ ,/]+(?:e |ou )?at\b/g, ' inonat ')
    .replace(/\bdo[ ,/]+(?:e |ou )?does\b/g, ' dodoes ')
    .replace(/\bto be\b/g, ' tobe ')
    .split(/[^\p{L}\p{N}]+/u).filter(t => t.length > 1 && !ruido.has(t)))];
}
const indice = guias.map(g => ({
  g, titulo: termos(g.titulo + ' ' + g.pergunta + (g.exercicios ? ' exercícios inglês iniciantes pdf imprimir gabarito' : '')), texto: termos([g.resposta,g.exemplo,g.pratica,g.duvida,g.dica].join(' ')),
}));

const topicos = new Set(['inonat','dodoes','tobe']);
export function recuperar(consulta: string, idioma?: LanguageCode) {
  const busca = termos(consulta.slice(0, 600));
  return indice.filter(doc => !idioma || doc.g.idioma === idioma)
    .map(doc => {
      const assunto = busca.some(t => topicos.has(t) && doc.titulo.includes(t));
      let score = assunto ? 12 : 0;
      let matches = 0;
      for (const t of busca) {
        const peso = doc.titulo.includes(t) ? 3 : doc.texto.includes(t) ? 1 : 0;
        if (!peso) continue;
        matches++;
        const df = indice.filter(i => i.titulo.includes(t) || i.texto.includes(t)).length;
        score += peso * Math.log((indice.length + 1) / df);
      }
      return { guia: doc.g, score: busca.length >= 3 && matches < 2 && !assunto ? 0 : score };
    }).filter(hit => hit.score > 2).sort((a,b) => b.score - a.score).slice(0,3).map(hit => hit.guia);
}

// Apenas texto editorial entra no contexto do modelo, nunca conteúdo de consultas externas.
export function contextoTutor(consulta: string, idioma: LanguageCode) {
  const [g] = recuperar(consulta, idioma);
  return g ? ['Use only if relevant to the learner. NAidioma reference /' + g.slug + '/',
    g.resposta, g.exemplo, g.dica].join('\n') : '';
}
