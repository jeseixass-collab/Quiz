import { Question } from './types';

export const QUESTIONS: Question[] = [
  // ================= DIFFICULTY: FACIL =================
  {
    id: 'f1',
    text: 'No relato da criação em Gênesis, qual foi a primeira criação falada por Deus?',
    options: ['A luz', 'O homem', 'Os animais', 'As estrelas'],
    correctAnswer: 0,
    explanation: 'Gênesis 1:3 - "Disse Deus: Haja luz; e houve luz."',
    difficulty: 'facil',
    category: 'Gênesis e Origens'
  },
  {
    id: 'f2',
    text: 'Qual o nome da esposa de Abraão, que milagrosamente deu à luz na velhice?',
    options: ['Marta', 'Sara', 'Rebeca', 'Raquel'],
    correctAnswer: 1,
    explanation: 'Gênesis 21:2 - "Sara concebeu e deu à luz um filho a Abraão na sua velhice, no tempo determinado por Deus."',
    difficulty: 'facil',
    category: 'Relatos Históricos'
  },
  {
    id: 'f3',
    text: 'Quem foi lançado na cova dos leões por se recusar a parar de orar a Deus?',
    options: ['Daniel', 'José', 'Moisés', 'Davi'],
    correctAnswer: 0,
    explanation: 'Daniel 6:16 - "O rei deu a ordem, e eles trouxeram Daniel e o jogaram na cova dos leões. Mas o Deus de Daniel o protegeu."',
    difficulty: 'facil',
    category: 'Profetas'
  },
  {
    id: 'f4',
    text: 'Quantos discípulos Jesus escolheu inicialmente para fazerem parte do seu círculo principal?',
    options: ['7 discípulos', '10 discípulos', '12 discípulos', '40 discípulos'],
    correctAnswer: 2,
    explanation: 'Mateus 10:1 - "Chamando os seus doze discípulos, deu-lhes autoridade para expulsar espíritos imundos e curar."',
    difficulty: 'facil',
    category: 'Evangelhos'
  },
  {
    id: 'f5',
    text: 'Quem derrotou o gigante filisteu Golias com apenas uma funda e uma pedra?',
    options: ['Sansão', 'Salomão', 'Davi', 'Saul'],
    correctAnswer: 2,
    explanation: '1 Samuel 17:49 - "Davi enfiou a mão na alforja, tirou uma pedra, arremessou-a com a funda e feriu o filisteu na testa."',
    difficulty: 'facil',
    category: 'Relatos Históricos'
  },
  {
    id: 'f6',
    text: 'Qual foi o homem que construiu a grande arca para salvar sua família e os animais do Dilúvio?',
    options: ['Moisés', 'Noé', 'Ló', 'Enoque'],
    correctAnswer: 1,
    explanation: 'Gênesis 6:14-22 - Noé obedeceu a Deus e construiu uma grande arca de madeira de gofer para abrigar a criação.',
    difficulty: 'facil',
    category: 'Gênesis e Origens'
  },
  {
    id: 'f7',
    text: 'Segundo os Evangelhos, em qual cidade Jesus nasceu?',
    options: ['Jerusalém', 'Nazaré', 'Belém', 'Alexandria'],
    correctAnswer: 2,
    explanation: 'Mateus 2:1 - "Tendo, pois, Jesus nascido em Belém da Judeia, nos dias do rei Herodes..."',
    difficulty: 'facil',
    category: 'Evangelhos'
  },
  {
    id: 'f8',
    text: 'O que o apóstolo Pedro fazia profissionalmente antes de ser convidado por Jesus para segui-lo?',
    options: ['Médico', 'Carpinteiro', 'Cobrador de impostos', 'Pescador'],
    correctAnswer: 3,
    explanation: 'Mateus 4:18 - "Jesus, caminhando junto ao mar da Galileia, viu dois irmãos: Simão, chamado Pedro, e André... que eram pescadores."',
    difficulty: 'facil',
    category: 'Evangelhos'
  },
  {
    id: 'f9',
    text: 'De acordo com a Bíblia, quem foi o primeiro homem criado por Deus?',
    options: ['Abraão', 'Adão', 'Moisés', 'Abel'],
    correctAnswer: 1,
    explanation: 'Gênesis 2:7 - "E formou o Senhor Deus o homem do pó da terra, e soprou em suas narinas o fôlego da vida; e o homem foi feito alma vivente."',
    difficulty: 'facil',
    category: 'Gênesis e Origens'
  },
  {
    id: 'f10',
    text: 'Qual é o menor versículo (id) ou relato de fé amplamente resumido como o maior mandamento, segundo o próprio Jesus?',
    options: ['Não julgar para não ser julgado', 'Guardar o sábado fielmente', 'Amar a Deus sobre todas as coisas e ao próximo como a si mesmo', 'Oferecer sempre a outra face'],
    correctAnswer: 2,
    explanation: 'Mateus 22:37-39 - "Amarás o Senhor teu Deus de todo o teu coração... E o segundo, semelhante a este, é: Amarás o teu próximo como a ti mesmo."',
    difficulty: 'facil',
    category: 'Ensinamentos de Jesus'
  },
  {
    id: 'f11',
    text: 'Quantos mandamentos foram escritos nas tábuas de pedra dadas a Moisés no Monte Sinai?',
    options: ['5 mandamentos', '7 mandamentos', '10 mandamentos', '12 mandamentos'],
    correctAnswer: 2,
    explanation: 'Êxodo 20 - Deus entregou as tábuas da lei contendo os 10 Mandamentos (o Decálogo) para o povo de Israel.',
    difficulty: 'facil',
    category: 'A Lei e os Mandamentos'
  },
  {
    id: 'f12',
    text: 'Quem foi vendido por seus irmãos por causa de ciúmes e acabou se tornando governador do Egito?',
    options: ['Benjamim', 'Rúben', 'José', 'Davi'],
    correctAnswer: 2,
    explanation: 'Gênesis 37 e 41 - José do Egito foi vendido por seus irmãos, superou as provações e foi elevado a governador do Egito por Faraó.',
    difficulty: 'facil',
    category: 'Relatos Históricos'
  },

  // ================= DIFFICULTY: MEDIO =================
  {
    id: 'm1',
    text: 'Qual era o nome da dedicada sogra de Rute, com quem ela viajou de Moabe de volta para Belém?',
    options: ['Noemi', 'Orfa', 'Raquel', 'Ester'],
    correctAnswer: 0,
    explanation: 'Rute 1:16 - Rute diz a Noemi: "Não me instes para que te deixe... o teu povo é o meu povo, o teu Deus é o meu Deus."',
    difficulty: 'medio',
    category: 'Livros Históricos'
  },
  {
    id: 'm2',
    text: 'De qual das doze tribos de Israel pertencia o Apóstolo Paulo?',
    options: ['Tribo de Judá', 'Tribo de Levi', 'Tribo de Benjamim', 'Tribo de Rúben'],
    correctAnswer: 2,
    explanation: 'Filipenses 3:5 - Paulo declara: "circuncidado ao oitavo dia, da linhagem de Israel, da tribo de Benjamim, hebreu de hebreus."',
    difficulty: 'medio',
    category: 'Epístolas'
  },
  {
    id: 'm3',
    text: 'Quem foi escolhido pelos discípulos para substituir Judas Iscariotes como apóstolo?',
    options: ['Matias', 'Barnabé', 'Silas', 'Timóteo'],
    correctAnswer: 0,
    explanation: 'Atos 1:26 - "E deitaram sortes sobre eles, e caiu a sorte sobre Matias. E por voto comum foi adicionado aos onze apóstolos."',
    difficulty: 'medio',
    category: 'Atos dos Apóstolos'
  },
  {
    id: 'm4',
    text: 'Quantos dias e noites choveu sobre a terra de forma torrencial durante o grande dilúvio?',
    options: ['7 dias e noites', '40 dias e noites', '100 dias e noites', '1 ano inteiro'],
    correctAnswer: 1,
    explanation: 'Gênesis 7:12 - "E houve chuva sobre a terra quarenta dias e quarenta noites."',
    difficulty: 'medio',
    category: 'Gênesis e Origens'
  },
  {
    id: 'm5',
    text: 'Quem escreveu a maior quantidade de livros e cartas individuais contidos no Novo Testamento?',
    options: ['Mateus', 'Lucas', 'João', 'Paulo'],
    correctAnswer: 3,
    explanation: 'Paulo escreveu 13 epístolas canônicas das 27 obras do Novo Testamento, sendo o autor com mais contribuições textuais.',
    difficulty: 'medio',
    category: 'Autoria Bíblica'
  },
  {
    id: 'm6',
    text: 'Qual célebre rainha visitou o rei Salomão para testá-lo com enigmas e presentear-lhe com tesouros devido à sua grande fama?',
    options: ['A Rainha de Sabá', 'A Rainha Jezabel', 'A Rainha Ester', 'A Rainha de Alexandria'],
    correctAnswer: 0,
    explanation: '1 Reis 10:1 - "A rainha de Sabá, ouvindo a fama de Salomão... veio prová-lo com enigmas e ficou maravilhada com sua sabedoria."',
    difficulty: 'medio',
    category: 'Relatos Históricos'
  },
  {
    id: 'm7',
    text: 'Qual famoso milagre de Jesus é amplamente considerado o seu primeiro sinal público no Evangelho de João?',
    options: ['Multiplicação de cinco pães e dois peixes', 'Cura do cego de Jericó', 'Transformação de água em vinho de alta qualidade', 'Caminhar sobre as águas agitadas'],
    correctAnswer: 2,
    explanation: 'João 2:11 - "Jesus estabeleceu assim, em Caná da Galileia, o início dos seus sinais e manifestou a sua glória; e os seus discípulos creram nele."',
    difficulty: 'medio',
    category: 'Evangelhos'
  },
  {
    id: 'm8',
    text: 'De acordo com os relatos bíblicos, por quantas moedas de prata Judas Iscariotes concordou em entregar Jesus aos líderes religiosos?',
    options: ['10 moedas de prata', '30 moedas de prata', '50 moedas de prata', '100 moedas de prata'],
    correctAnswer: 1,
    explanation: 'Mateus 26:15 - "O que me darão se eu o entregar a vocês? E eles lhe fixaram trinta moedas de prata, cumprindo as profecias."',
    difficulty: 'medio',
    category: 'Evangelhos'
  },
  {
    id: 'm9',
    text: 'Como o profeta Elias deixou esta terra terrena para ir ao céu, segundo o relato de Reis?',
    options: ['Morreu pacificamente em uma caverna', 'Foi transladado após dormir sob um zimbro', 'Subiu num redemoinho acompanhado por um carro e cavalos de fogo', 'Atravessou o Rio Jordão flutuando'],
    correctAnswer: 2,
    explanation: '2 Reis 2:11 - "De repente apareceu um carro de fogo e cavalos de fogo... e Elias subiu ao céu num redemoinho."',
    difficulty: 'medio',
    category: 'Relatos Históricos'
  },
  {
    id: 'm10',
    text: 'Qual rei de Judá começou a governar com apenas 7 anos de idade, sendo orientado inicialmente pelo sacerdote Joiada?',
    options: ['Josias', 'Joás', 'Ezequias', 'Manassés'],
    correctAnswer: 1,
    explanation: '2 Crônicas 24:1 - "Joás tinha sete anos de idade quando começou a reinar, e reinou quarenta anos em Jerusalém."',
    difficulty: 'medio',
    category: 'Reis de Israel'
  },
  {
    id: 'm11',
    text: 'Qual profeta foi engolido por um grande peixe após tentar fugir da missão ordenada por Deus na direção de Nínive?',
    options: ['Isaías', 'Ezequiel', 'Jonas', 'Miquéias'],
    correctAnswer: 2,
    explanation: 'Jonas 1:17 - "Deparou o Senhor um grande peixe, para que tragasse a Jonas; e esteve Jonas três dias e três noites no ventre do peixe."',
    difficulty: 'medio',
    category: 'Profetas'
  },
  {
    id: 'm12',
    text: 'Qual o nome do monte onde Moisés recebeu as Tábuas da Lei de Deus?',
    options: ['Monte das Oliveiras', 'Monte Sinai', 'Monte Ararat', 'Monte Nebo'],
    correctAnswer: 1,
    explanation: 'Êxodo 19 e 20 - Moisés subiu no Monte Sinai envolto em fumaça e glória para receber as tábuas dos mandamentos de Deus.',
    difficulty: 'medio',
    category: 'A Lei e os Mandamentos'
  },

  // ================= DIFFICULTY: DIFICIL =================
  {
    id: 'd1',
    text: 'Qual era o nome babilônico que o chefe dos eunucos deu ao jovem profeta Daniel ao chegar no exílio da Babilônia?',
    options: ['Beltessazar', 'Sadraque', 'Mesaque', 'Abede-Nego'],
    correctAnswer: 0,
    explanation: 'Daniel 1:7 - "O chefe dos oficiais deu-lhes novos nomes: a Daniel deu o nome de Beltessazar; a Hananias o de Sadraque..."',
    difficulty: 'dificil',
    category: 'Exílio e Profecia'
  },
  {
    id: 'd2',
    text: 'Qual é considerado o livro mais volumoso ou de maior número de capítulos no Antigo Testamento, contendo 150 composições?',
    options: ['Gênesis', 'Salmos', 'Provérbios', 'Isaías'],
    correctAnswer: 1,
    explanation: 'O Livro de Salmos contém 150 cânticos e orações divididos em cinco partes literárias.',
    difficulty: 'dificil',
    category: 'Livros de Poesia e Sabedoria'
  },
  {
    id: 'd3',
    text: 'Qual é o nome hebraico original da órfã de beleza notável que foi adotada por seu primo Mardoqueu e se tornou a Rainha Ester?',
    options: ['Hadassa', 'Débora', 'Abigail', 'Noemi'],
    correctAnswer: 0,
    explanation: 'Ester 2:7 - "Mardoqueu tinha criado Hadassa, que é Ester, filha de seu tio, porque ela não tinha pai nem mãe."',
    difficulty: 'dificil',
    category: 'Relatos Históricos'
  },
  {
    id: 'd4',
    text: 'Quantos capítulos compõem exatamente o livro do profeta messiânico Isaías na estrutura bíblica atual?',
    options: ['50 capítulos', '66 capítulos', '120 capítulos', '150 capítulos'],
    correctAnswer: 1,
    explanation: 'O livro de Isaías possui exatamente 66 capítulos, refletindo uma divisão frequentemente comparada aos 66 livros totais da própria Bíblia.',
    difficulty: 'dificil',
    category: 'Profetas'
  },
  {
    id: 'd5',
    text: 'Segundo os relatos de Lucas, quem ocupava o cargo de governador da Síria quando ocorreu o famoso censo ordenado por César Augusto no nascimento de Jesus?',
    options: ['Pôncio Pilatos', 'Quirino (Cireneu)', 'Herodes Antipas', 'Félix'],
    correctAnswer: 1,
    explanation: 'Lucas 2:2 - "Este primeiro recenseamento foi feito quando Quirino (Cireneu) era governador da Síria."',
    difficulty: 'dificil',
    category: 'Evangelhos'
  },
  {
    id: 'd6',
    text: 'Qual era a localidade natal do profeta rústico Amós e qual era o seu sustento original antes de ser convocado a profetizar?',
    options: ['Tecoá - Criador de ovelhas e colhedor de sicômoros', 'Belém - Agricultor de cevadas', 'Nazaré - Carpinteiro autônomo', 'Jerusalém - Sacerdote adjunto de Siló'],
    correctAnswer: 0,
    explanation: 'Amós 7:14 - "Respondeu Amós: ...Eu não sou profeta... sou criador de ovelhas e colhedor de sicômoros em Tecoá."',
    difficulty: 'dificil',
    category: 'Profetas'
  },
  {
    id: 'd7',
    text: 'Qual o nome do pai de Bezalel, o mestre artífice que liderou a construção do Tabernáculo Móvel no deserto por ordem divine?',
    options: ['Uri', 'Hur', 'Calebe', 'Jatão'],
    correctAnswer: 0,
    explanation: 'Êxodo 35:30 - "Disse Moisés aos filhos de Israel: Eis que o Senhor chamou pelo nome a Bezalel, filho de Uri, filho de Hur, da tribo de Judá."',
    difficulty: 'dificil',
    category: 'Construção do Tabernáculo'
  },
  {
    id: 'd8',
    text: 'Qual rei de Judá adoeceu mortalmente e, após orar com lágrimas profundas, recebeu um acréscimo divino extraordinário de 15 anos à sua vida?',
    options: ['Ezequias', 'Josias', 'Uzias', 'Manassés'],
    correctAnswer: 0,
    explanation: 'Isaías 38:5 - "Vai, e dize a Ezequias: ...Ouvi a tua oração, e vi as tuas lágrimas; eis que acrescentarei aos teus dias quinze anos."',
    difficulty: 'dificil',
    category: 'Reis de Judá'
  },
  {
    id: 'd9',
    text: 'Quem foi a única profetisa citada nominalmente que julgou o povo de Israel no livro dos Juízes, ministrando debaixo de uma palmeira?',
    options: ['Débora', 'Jael', 'Miriã', 'Hulda'],
    correctAnswer: 0,
    explanation: 'Juízes 4:4-5 - "Débora, profetisa, mulher de Lapidote, julgava a Israel naquele tempo. Ela se assentava debaixo da palmeira de Débora..."',
    difficulty: 'dificil',
    category: 'Juízes de Israel'
  },
  {
    id: 'd10',
    text: 'Quantas igrejas da província da Ásia Menor recebem advertências e elogios específicos por correspondência direta nos três primeiros capítulos de Apocalipse?',
    options: ['3 igrejas', '7 igrejas', '12 igrejas', '24 igrejas'],
    correctAnswer: 1,
    explanation: 'Apocalipse 1:11 - "O que vês, escreve-o num livro, e envia-o às sete igrejas que estão na Ásia: a Éfeso, a Esmirna, a Pérgamo, a Tiatira, a Sardes, a Filadélfia e a Laodicéia."',
    difficulty: 'dificil',
    category: 'Apocalipse'
  },
  {
    id: 'd11',
    text: 'Qual era o nome do rei de Moabe que tentou contratar o profeta Balaão para amaldiçoar o povo hebreu no deserto?',
    options: ['Balaque', 'Eglom', 'Mesa', 'Sia'],
    correctAnswer: 0,
    explanation: 'Números 22:4-6 - Balaque, filho de Zipor, era rei de Moabe... enviou mensageiros a Balaão dizendo: "Vem agora, amaldiçoa-me este povo."',
    difficulty: 'dificil',
    category: 'Livros da Lei (Pentateuco)'
  },
  {
    id: 'd12',
    text: 'No livro de Daniel, quais foram as duas línguas principais originais em que o texto bíblico foi redigido (além do hebraico)?',
    options: ['Aramaico', 'Grego Koiné', 'Egípcio Antigo', 'Latim Vulgar'],
    correctAnswer: 0,
    explanation: 'Daniel é redigido em Hebraico (Dan 1:1 - 2:4a e cap 8 - 12) e em Aramaico (Dan 2:4b - 7:28), que era o idioma oficial do comércio e chancelaria babilônicos.',
    difficulty: 'dificil',
    category: 'Línguas Originais'
  }
];
