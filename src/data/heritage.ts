export type HeritagePlace = {
  slug: string;
  name: string;
  subtitle: string;
  introduction: string;
  history: string;
  architecture: string;
  observe: string[];
  management: string;
  visit: string;
  route: string[];
  photography: string;
  access: string;
  hours: string;
  price: string;
  faq: { question: string; answer: string }[];
  source: string;
  mapQuery: string;
  image?: string;
};

const places: HeritagePlace[] = [
  {
    slug:'termas-romanas-de-evora',name:'Termas Romanas de Évora',subtitle:'Banhos públicos da cidade romana sob os Paços do Concelho',
    introduction:'As Termas Romanas encontram-se no interior do edifício da Câmara Municipal de Évora, no Largo do Sertório. Este sítio arqueológico permite descobrir uma parte da cidade romana que não se vê a partir das ruas e compreender como o banho público fazia parte da vida urbana.',
    history:'Os vestígios foram identificados em 1987 durante trabalhos no setor antigo dos Paços do Concelho. O conjunto preservado, com cerca de 300 metros quadrados, mostra a presença de uma infraestrutura balnear da época romana no centro da antiga cidade.',
    architecture:'O complexo integra vestígios de laconicum, espaço de banho quente ou de vapor, praefurnium, área de aquecimento, e natatio, piscina. As estruturas devem ser interpretadas como ruínas arqueológicas e não como instalações balneares em funcionamento.',
    observe:['A forma e as paredes conservadas do laconicum','Os vestígios do sistema de aquecimento e a ligação ao praefurnium','A relação entre as ruínas e o edifício municipal atual'],
    management:'As termas situam-se no edifício dos Paços do Concelho e integram o património arqueológico acompanhado pela Câmara Municipal de Évora. A autarquia gere o acesso público ao edifício e a proteção dos vestígios.',
    visit:'Reserve 20–40 minutos para o circuito arqueológico, quando acessível. A visita combina bem com a Praça do Giraldo e o Museu Nacional Frei Manuel do Cenáculo e é particularmente interessante para quem procura vestígios romanos além do templo.',
    route:['Chegue ao Largo do Sertório e procure a entrada pública dos Paços do Concelho','Siga a sinalização municipal até à área das termas, sem entrar em espaços administrativos restritos','Depois da visita, continue a pé pela Praça do Giraldo em direção ao Templo Romano'],
    photography:'Observe o contraste entre a alvenaria romana e o edifício atual. Como se trata de um espaço interior municipal, confirme as regras de fotografia e mantenha desimpedida a circulação.',
    access:'Paços do Concelho, Praça do Sertório / Largo do Sertório, centro histórico de Évora, Portugal. A entrada faz-se pelo edifício municipal, não por uma estrutura independente na rua.',
    hours:'A visita às termas depende do funcionamento e do acesso público aos Paços do Concelho; consulte os avisos da Câmara Municipal de Évora.',price:'A informação arqueológica oficial descreve o acesso livre com informação; confirme eventuais condições no edifício municipal.',
    faq:[{question:'As Termas Romanas são um spa em funcionamento?',answer:'Não. São vestígios arqueológicos de instalações balneares romanas, preservados dentro dos Paços do Concelho.'},{question:'Onde fica a entrada das termas?',answer:'O acesso é pelo edifício da Câmara Municipal de Évora, no Largo do Sertório; siga os percursos públicos sinalizados.'}],
    source:'https://www.cm-evora.pt/en/locais/termas-romanas/',mapQuery:'Termas Romanas de Évora, Câmara Municipal de Évora, Largo do Sertório, Évora, Portugal',image:'/heritage/termas-romanas-de-evora.jpg',
  },
  {
    slug:'igreja-de-sao-vicente',name:'Igreja de São Vicente de Évora',subtitle:'Memória dos mártires e arquitetura religiosa nas ruas históricas',
    introduction:'A Igreja de São Vicente é uma paragem menos conhecida do centro histórico de Évora. A dedicação religiosa evoca a tradição dos Mártires de Évora e convida a explorar um património de bairro, para lá dos monumentos mais frequentados.',
    history:'A igreja está associada à memória de Vicente, Sabina e Cristeta, personagens da tradição dos Mártires de Évora. O humanista André de Resende contribuiu para divulgar essa tradição, que deve ser distinguida da documentação histórica do edifício.',
    architecture:'Observe a composição da fachada, a relação da igreja com a rua e a escala de um templo inserido na malha urbana. Qualquer leitura de peças interiores depende de abertura e autorização de visita.',
    observe:['A fachada e a implantação na rua histórica','Os elementos devocionais associados ao orago São Vicente','A escala da igreja comparada com as casas e percursos vizinhos'],
    management:'A Igreja de São Vicente integra o património religioso de Évora. O Município publica a respetiva informação histórica; horários de culto, abertura e conservação do interior seguem as orientações dos responsáveis locais.',
    visit:'Reserve 15–30 minutos para a observação exterior e mais tempo se encontrar o interior aberto. Combine a paragem com a Praça do Giraldo e a Igreja da Misericórdia numa caminhada pelas ruas centrais.',
    route:['Chegue à igreja por ruas pedonais do centro histórico','Observe a fachada e identifique o acesso permitido, sem perturbar serviços religiosos','Continue em direção ao Largo da Misericórdia ou à Praça do Giraldo'],
    photography:'O espaço da rua ajuda a enquadrar a fachada na paisagem urbana. Evite bloquear portas e passagens; dentro do templo, confirme antes de fotografar.',
    access:'Igreja de São Vicente, centro histórico de Évora, Portugal. Use a localização específica do monumento no mapa e verifique a aproximação pedonal.',
    hours:'A contemplação exterior é possível a partir da via pública; o interior depende de abertura e celebrações religiosas.',price:'A observação exterior não requer bilhete; eventuais visitas interiores seguem as condições locais.',
    faq:[{question:'Que santos estão ligados à tradição desta igreja?',answer:'Vicente, Sabina e Cristeta surgem na tradição dos Mártires de Évora, divulgada, entre outros, por André de Resende.'},{question:'A igreja abre todos os dias?',answer:'A abertura interior não deve ser presumida; consulte os horários locais e respeite eventuais celebrações.'}],
    source:'https://www.cm-evora.pt/locais/igreja-de-sao-vicente/',mapQuery:'Igreja de São Vicente, Évora, Portugal',image:'/heritage/igreja-de-sao-vicente.jpg',
  },
  {
    slug:'jardim-publico-de-evora',name:'Jardim Público de Évora',subtitle:'Um passeio romântico entre árvores, ruínas fingidas e memória da cidade',
    introduction:'O Jardim Público é uma pausa verde junto ao setor sul do centro histórico. Caminhos, árvores e elementos ornamentais revelam a ideia oitocentista de um passeio urbano e fazem ligação natural ao Palácio de D. Manuel e à Igreja de São Francisco.',
    history:'O antigo Passeio Público começou a ser construído em 1863, sob direção de Giuseppe Cinatti, seguindo modelos românticos de jardim. Ao longo do tempo recebeu alterações e novos espaços; a Oliveira da Paz foi plantada pelo Município em 1919.',
    architecture:'O desenho paisagístico articula alamedas, zonas sombreadas, ruínas fingidas e edifícios históricos. As perspetivas entre vegetação e arquitetura convidam a descobrir o jardim sem o reduzir a uma única fachada.',
    observe:['As ruínas fingidas e o caráter romântico do jardim','A Oliveira da Paz e as alamedas arborizadas','A relação visual com o Palácio de D. Manuel'],
    management:'O Jardim Público de Évora é espaço verde municipal, mantido pela Câmara Municipal de Évora. A conservação dos caminhos, árvores e equipamentos, bem como os horários e regras de utilização, segue a gestão municipal.',
    visit:'Reserve 30–60 minutos para um passeio sem pressa. O jardim também funciona como pausa entre visitas ao Palácio de D. Manuel, à Igreja de São Francisco e às muralhas.',
    route:['Entre pela zona da Rua da República ou por uma entrada pública sinalizada','Siga as alamedas e observe as ruínas fingidas e a Oliveira da Paz','Continue até à fachada do Palácio de D. Manuel e depois em direção a São Francisco'],
    photography:'A luz filtrada pelas árvores favorece retratos da paisagem e dos arcos do palácio. Fotografe as ruínas fingidas sem entrar em estruturas vedadas nem bloquear caminhos.',
    access:'Jardim Público de Évora, junto à Rua da República, Évora, Portugal. A pé desde a Igreja de São Francisco e o centro histórico.',
    hours:'A abertura dos portões e o acesso a zonas interiores podem variar com manutenção e eventos municipais; consulte os avisos locais.',price:'O passeio pelas áreas públicas do jardim é normalmente gratuito; exposições ou eventos podem ter condições próprias.',
    faq:[{question:'O Jardim Público é o mesmo lugar que o Palácio de D. Manuel?',answer:'Não. O jardim é o espaço verde; o palácio é um monumento histórico que se encontra no seu interior.'},{question:'Quanto tempo reservar para o jardim?',answer:'Um passeio de 30–60 minutos permite observar as alamedas, as ruínas fingidas e o palácio.'}],
    source:'https://www.cm-evora.pt/municipe/areas-de-acao/ambiente/espacos-verdes-jardins-e-lagos/',mapQuery:'Jardim Público de Évora, Rua da República, Évora, Portugal',image:'/heritage/jardim-publico-de-evora.jpg',
  },
  {
    slug:'chafariz-das-portas-de-moura',name:'Chafariz das Portas de Moura',subtitle:'Fonte maneirista e memória da água no espaço urbano de Évora',
    introduction:'O Chafariz das Portas de Moura é um monumento urbano de escala próxima, mas de importância histórica expressiva. A fonte recorda o abastecimento de água na Évora renascentista e oferece um motivo para explorar o largo e as ruas vizinhas.',
    history:'O chafariz representa uma etapa no desenvolvimento das fontes maneiristas de Évora e está ligado à política de obras públicas do período do Cardeal D. Henrique, num tempo em que o Aqueduto da Água de Prata transformava o abastecimento da cidade.',
    architecture:'A composição geométrica e a presença da fonte no largo mostram como uma obra hidráulica também funciona como cenário cívico. A sua relação tipológica com a fonte posterior da Praça do Giraldo ajuda a perceber a evolução das fontes locais.',
    observe:['A composição escultórica e as proporções da fonte','A inserção da fonte no Largo das Portas de Moura','As ligações históricas com o Aqueduto da Água de Prata'],
    management:'O chafariz faz parte do património urbano de Évora e da responsabilidade de conservação do espaço público municipal. A Câmara Municipal de Évora divulga informação histórica e eventuais intervenções.',
    visit:'Reserve 15–30 minutos para observar a fonte e o largo. Integre o local numa caminhada pelas Portas de Moura, a Sé e o setor sul do centro histórico.',
    route:['Comece num ponto público seguro do Largo das Portas de Moura','Circule pelo perímetro do largo para comparar os ângulos da fonte e das fachadas','Siga pelas ruas históricas para a Sé ou para a Igreja do Espírito Santo'],
    photography:'Prefira uma perspetiva que inclua o chafariz e o espaço urbano. Evite parar na faixa de circulação e observe a luz sobre a pedra.',
    access:'Largo das Portas de Moura, Évora, Portugal. Acesso a pé pela malha histórica; confirme a travessia em ruas com trânsito.',
    hours:'Monumento exterior observável do espaço público, sujeito a eventuais condicionamentos de obras e circulação.',price:'Sem bilhete para observar a fonte a partir do espaço público.',
    faq:[{question:'A fonte está ligada ao Aqueduto da Água de Prata?',answer:'Integra a história do abastecimento de água da cidade, transformado pelas obras renascentistas do aqueduto.'},{question:'É a mesma fonte da Praça do Giraldo?',answer:'Não. É um chafariz distinto nas Portas de Moura, cuja tipologia antecede a solução da Praça do Giraldo.'}],
    source:'https://www.cm-evora.pt/locais/chafariz-das-portas-de-moura/',mapQuery:'Chafariz das Portas de Moura, Largo das Portas de Moura, Évora, Portugal',image:'/heritage/chafariz-das-portas-de-moura.jpg',
  },
  {
    slug:'igreja-do-espirito-santo-de-evora',name:'Igreja do Espírito Santo de Évora',subtitle:'Uma igreja maneirista de tradição jesuíta junto à universidade',
    introduction:'A Igreja do Espírito Santo é um monumento religioso ligado à história académica e espiritual de Évora. A fachada austera contrasta com os espaços interiores e ajuda a compreender o modelo arquitetónico das igrejas jesuítas.',
    history:'Construída na segunda metade do século XVI, a igreja foi concluída em 1574. O projeto integra a história do colégio jesuíta e da presença religiosa que acompanhou o desenvolvimento da Universidade de Évora.',
    architecture:'O templo apresenta uma planta de cruz latina, nave única e capelas enriquecidas com talha. A fachada maneirista inclui um pórtico de sete arcadas redondas; duas pequenas torres sineiras ficam na zona posterior.',
    observe:['O pórtico de sete arcadas da fachada','A nave única e as capelas com talha, quando abertas','A proximidade com o Colégio do Espírito Santo'],
    management:'A Igreja do Espírito Santo é um espaço religioso com organização própria de culto e visitas. A Irmandade do Senhor Jesus dos Passos tem a sua sede na igreja; confirme diretamente com os responsáveis as condições de abertura e conservação.',
    visit:'Reserve 20–45 minutos para o exterior e eventual acesso interior. Combine com o Colégio do Espírito Santo, respeitando as diferenças entre áreas universitárias e religiosas.',
    route:['Comece pela fachada e observe o ritmo dos sete arcos','Se o templo estiver aberto, siga apenas as zonas permitidas sem perturbar celebrações','Continue a pé para o Colégio do Espírito Santo e a zona da Sé'],
    photography:'Fotografe a fachada num ângulo que permita ler as sete arcadas; no interior, respeite os avisos sobre imagens, flash e serviços religiosos.',
    access:'Largo dos Colegiais, 1, 7000-803 Évora, Portugal. A igreja fica junto ao Colégio do Espírito Santo; siga até à sua entrada própria.',
    hours:'O acesso interior depende dos horários de culto e abertura da igreja; confirme junto da instituição.',price:'Observação exterior a partir do espaço público sem bilhete; eventuais visitas interiores seguem regras locais.',
    faq:[{question:'A Igreja do Espírito Santo faz parte do Colégio?',answer:'Os dois edifícios integram a história do conjunto jesuíta, mas possuem funções e regras de acesso distintas.'},{question:'O que observar na fachada?',answer:'O pórtico de sete arcadas redondas é um dos elementos mais característicos da composição maneirista.'}],
    source:'https://www.visitportugal.com/pt-pt/content/igreja-do-espirito-santo-evora',mapQuery:'Igreja do Espírito Santo, Largo dos Colegiais 1, 7000-803 Évora, Portugal',image:'/heritage/igreja-do-espirito-santo-de-evora.jpg',
  },
  {
    slug:'palacio-dos-duques-de-cadaval',name:'Palácio dos Duques de Cadaval',subtitle:'Residência nobre, torres medievais e património junto ao Templo Romano',
    introduction:'O Palácio dos Duques de Cadaval combina a história de uma família nobre com vestígios da antiga defesa de Évora. A localização junto ao Templo Romano e à Igreja dos Lóios faz deste conjunto uma paragem particularmente rica para compreender a cidade alta.',
    history:'O palácio tem origem no século XIV e permanece ligado à família dos Duques de Cadaval. Cresceu sobre estruturas do antigo castelo e acolheu membros da realeza portuguesa. A Torre das Cinco Quinas e as transformações posteriores guardam marcas de vários períodos.',
    architecture:'Elementos mudéjares, góticos e manuelinos coexistem com a base fortificada e as torres. Procure as janelas, os remates ameados e a articulação entre a residência, os pátios e a Igreja de São João Evangelista.',
    observe:['A Torre das Cinco Quinas e a leitura da antiga fortificação','As janelas e os detalhes medievais da fachada','A ligação entre o palácio, a Igreja dos Lóios e o Templo Romano'],
    management:'O Palácio dos Duques de Cadaval continua associado à família dos Duques de Cadaval. A Casa Cadaval coordena a utilização patrimonial e cultural dos espaços visitáveis; a residência privada não deve ser confundida com as salas abertas ao público.',
    visit:'Reserve 45–75 minutos para o circuito de visita autorizado, aumentando o tempo se existirem exposições temporárias. Confirme diretamente os horários, ingressos e áreas acessíveis.',
    route:['Comece no Templo Romano e observe as torres do palácio','Siga para a entrada oficial na Rua Augusto Filipe Simões, respeitando os limites do circuito','Continue para a Igreja dos Lóios e para o Largo do Marquês de Marialva'],
    photography:'A zona do Templo Romano oferece perspetivas sobre a volumetria do palácio. Experimente enquadrar a Torre das Cinco Quinas com os edifícios vizinhos e respeite as regras de fotografia nos espaços interiores.',
    access:'Rua Augusto Filipe Simões, 7000-845 Évora, Portugal, junto ao Templo Romano. O centro histórico é preferencialmente percorrido a pé.',
    hours:'A Casa Cadaval publica os horários do palácio e das áreas visitáveis. Eventos e manutenção podem alterar a circulação; consulte os canais do palácio antes da visita.',
    price:'A visita ao museu e à igreja pode exigir bilhete. Consulte a bilheteira oficial para preços, descontos e modalidades atualizadas.',
    faq:[{question:'O palácio é ainda uma residência privada?',answer:'Sim. O conjunto permanece ligado à família Cadaval; apenas espaços e percursos definidos pelo gestor estão abertos à visita.'},{question:'Posso combinar o palácio com o Templo Romano?',answer:'Sim. Os dois monumentos são vizinhos, tornando natural uma visita conjunta a pé.'}],
    source:'https://palaciocadaval.com/sobre/',mapQuery:'Palácio dos Duques de Cadaval, Rua Augusto Filipe Simões, Évora, Portugal',image:'/heritage/palacio-dos-duques-de-cadaval.jpg',
  },
  {
    slug:'igreja-da-misericordia-de-evora',name:'Igreja da Misericórdia de Évora',subtitle:'Azulejos narrativos, talha dourada e a história da assistência em Évora',
    introduction:'A Igreja da Misericórdia guarda um dos interiores ornamentais mais marcantes de Évora. O contraste entre o exterior sóbrio e os painéis de azulejos e talha dourada permite compreender a devoção e a assistência social na cidade.',
    history:'A Santa Casa da Misericórdia de Évora foi instituída em 1499. A igreja atual começou a ser construída em meados do século XVI, com tradição documental que aponta 1554 para o início da obra; a decoração interior recebeu campanhas posteriores.',
    architecture:'A nave de planta retangular apresenta uma composição de talha barroca, pintura e azulejaria historiada. Os painéis representam as Obras da Misericórdia e dialogam com elementos ornamentais de diferentes épocas.',
    observe:['Os painéis de azulejos com as Obras da Misericórdia','A talha dourada que enquadra os registos figurativos','As proporções da nave e os elementos de pintura religiosa'],
    management:'A igreja e o museu estão associados à Santa Casa da Misericórdia de Évora, instituição histórica de assistência. A entidade gestora estabelece as condições de visita, conservação, celebrações e eventuais exposições.',
    visit:'Reserve 30–60 minutos caso as áreas interiores estejam abertas. Dedique tempo a observar a narrativa dos azulejos e evite tratar o espaço de culto como uma simples galeria.',
    route:['Entre pelo Largo da Misericórdia e observe o exterior','Siga o percurso interior autorizado, prestando atenção aos painéis e à talha','Continue a pé para a Praça do Giraldo ou a Igreja da Graça'],
    photography:'Os painéis exigem atenção à iluminação e aos reflexos. Confirme as regras de fotografia antes de usar a câmara dentro da igreja e não utilize flash onde for proibido.',
    access:'Largo da Misericórdia, centro histórico de Évora, Portugal. Acesso pedonal a partir da Praça do Giraldo e das ruas próximas.',
    hours:'A abertura da igreja e do museu pode depender de celebrações e programação. Confirme o acesso junto da instituição antes da deslocação.',
    price:'Bilhetes e condições de entrada variam conforme os espaços visitáveis e a programação; consulte a Santa Casa ou a informação no local.',
    faq:[{question:'O que representam os azulejos?',answer:'Os painéis ilustram as Obras da Misericórdia e são uma das principais razões para visitar o interior.'},{question:'A igreja e o museu têm a mesma entrada?',answer:'As condições do circuito podem variar. Consulte os avisos da instituição para conhecer os espaços abertos.'}],
    source:'https://www.cm-evora.pt/locais/igreja-e-museu-da-misericordia/',mapQuery:'Igreja da Misericórdia, Largo da Misericórdia, Évora, Portugal',image:'/heritage/igreja-da-misericordia-de-evora.jpg',
  },
  {
    slug:'ermida-de-sao-bras',name:'Ermida de São Brás',subtitle:'Um marco tardo-gótico e manuelino-mudéjar fora das muralhas de Évora',
    introduction:'A Ermida de São Brás situa-se fora do núcleo muralhado de Évora e marca a transição entre a cidade antiga e a zona do Rossio. A sua silhueta combina memória religiosa, assistência aos doentes e um vocabulário arquitetónico singular.',
    history:'A construção foi ordenada por D. João II em 1480 no lugar de uma antiga gafaria associada ao tratamento de doentes durante epidemias. A devoção a São Brás inscreve o edifício na história da proteção religiosa e da saúde comunitária.',
    architecture:'A ermida é uma referência do tardo-gótico em Évora e de soluções manuelino-mudéjares que se difundiram no Alentejo. Os volumes exteriores, os contrafortes e a relação com o espaço aberto merecem uma observação demorada.',
    observe:['A implantação isolada fora da antiga cerca','Os contrafortes e volumes do tardo-gótico','A leitura do edifício no espaço aberto do Rossio'],
    management:'A ermida integra o património religioso de Évora. A instituição responsável pelas atividades religiosas e conservação determina quando o interior pode ser visitado; a informação turística oficial ajuda a contextualizar o monumento.',
    visit:'Reserve 20–40 minutos para o exterior, mais tempo caso exista acesso interior autorizado. Inclua a ermida numa caminhada desde o Jardim Público e o setor sul do centro histórico.',
    route:['Saia da zona do Jardim Público e siga pelas vias pedonais em direção ao Rossio','Observe a ermida de diferentes pontos públicos, reparando na implantação e contrafortes','Regresse pela zona das muralhas em direção a São Francisco'],
    photography:'A área aberta permite captar a silhueta da ermida e os contrafortes sem recuar para ruas estreitas. Evite atravessar vias de circulação para procurar ângulos.',
    access:'Zona do Rossio de São Brás, exterior das muralhas de Évora, Portugal. Verifique a travessia pedonal e o ponto exato no mapa.',
    hours:'O exterior pode ser observado do espaço público; a abertura interior depende das condições religiosas e locais.',
    price:'Sem bilhete para contemplar a fachada desde o exterior público; confirme condições de entrada para visitas especiais.',
    faq:[{question:'A Ermida de São Brás fica dentro das muralhas?',answer:'Não. O monumento situa-se fora da cerca histórica, junto à área do Rossio.'},{question:'Por que foi construída?',answer:'Foi mandada construir em 1480 por D. João II numa área associada anteriormente a assistência aos doentes.'}],
    source:'https://www.visitportugal.com/pt-pt/content/ermida-de-sao-bras',mapQuery:'Ermida de São Brás, Rossio de São Brás, Évora, Portugal',image:'/heritage/ermida-de-sao-bras.jpg',
  },
  {
    slug:'igreja-da-graca',name:'Igreja da Graça',subtitle:'Uma fachada renascentista singular no centro de Évora',
    introduction:'A Igreja de Nossa Senhora da Graça é uma paragem distinta entre as ruas do centro histórico. A fachada escultórica e a escala da praça oferecem uma leitura da arquitetura renascentista portuguesa diferente das igrejas medievais vizinhas.',
    history:'A igreja foi desenvolvida no reinado de D. João III, ligada ao convento de Nossa Senhora da Graça. O projeto é associado a Miguel de Arruda e revela a importância de Évora nos programas artísticos do século XVI.',
    architecture:'A composição renascentista da fachada distingue-se pelo frontão e pelas grandes figuras esculpidas acima do edifício. Na zona do altar-mor, a tradição artística do conjunto inclui trabalho em mármore de Estremoz associado a Nicolau de Chanterenne.',
    observe:['As figuras monumentais que coroam a fachada','A organização geométrica do frontão e do portal','O enquadramento da igreja entre as ruas e edifícios próximos'],
    management:'A igreja integra património religioso e histórico de Évora. As condições de entrada, conservação e eventual uso religioso devem ser confirmadas junto da entidade responsável no local; o Turismo de Portugal fornece informação patrimonial de referência.',
    visit:'Reserve 20–40 minutos para analisar a fachada e o espaço exterior. Uma visita interior, quando autorizada, pode prolongar a paragem; não pressuponha abertura permanente.',
    route:['Chegue pela Travessa do Landim e observe a fachada inteira','Aproxime-se para comparar as esculturas e os detalhes do portal sem bloquear a via','Siga a pé para a Praça do Giraldo ou a Igreja de São Francisco'],
    photography:'Para evitar distorcer as figuras do coroamento, recue até obter a fachada completa no enquadramento. Observe o movimento de pedestres nas ruas estreitas.',
    access:'Travessa do Landim, centro histórico de Évora, Portugal. A pé desde a Praça do Giraldo ou a Igreja de São Francisco; o pavimento histórico pode ser irregular.',
    hours:'A observação exterior depende do espaço público. Entrada no templo apenas conforme os horários e regras locais.',price:'Sem bilhete para observar a fachada da rua; confirme condições para eventual visita interior.',
    faq:[{question:'O que torna a Igreja da Graça diferente?',answer:'A fachada renascentista com figuras esculpidas no coroamento é a característica visual mais conhecida.'},{question:'Posso visitar o interior?',answer:'O acesso não deve ser presumido. Verifique no local os horários de abertura e a possibilidade de visita.'}],
    source:'https://www.visitportugal.com/pt-pt/content/igreja-da-graca-evora',mapQuery:'Igreja da Graça, Travessa do Landim, Évora, Portugal',image:'/heritage/igreja-da-graca.jpg',
  },
  {
    slug:'igreja-dos-loios',name:'Igreja dos Lóios (São João Evangelista)',subtitle:'Gótico-manuelino e azulejos históricos ao lado do Templo Romano',
    introduction:'A Igreja de São João Evangelista, conhecida por Igreja dos Lóios, ocupa uma área patrimonial próxima do Templo Romano e do Palácio dos Duques de Cadaval. É uma boa visita para contrastar pedra medieval e interiores revestidos de azulejo.',
    history:'A igreja e o antigo convento remontam ao final do século XV. As sucessivas intervenções modificaram a fachada, enquanto o conjunto permaneceu associado à história religiosa e nobre da cidade.',
    architecture:'O portal gótico e os elementos manuelinos contam a fase de construção inicial. No interior destacam-se painéis de azulejos narrativos com episódios da vida de São Lourenço Justiniano.',
    observe:['O portal e os elementos gótico-manuelinos','Os painéis de azulejos narrativos, quando a visita interior é permitida','A proximidade com o Templo Romano e o Palácio de Cadaval'],
    management:'A igreja constitui um espaço patrimonial religioso ligado ao antigo conjunto dos Lóios. A entidade que gere o circuito visitável define as regras de entrada, bilhetes, horários e conservação.',
    visit:'Reserve 30–60 minutos se puder visitar o interior; caso contrário, observe a fachada e combine com o Templo Romano no mesmo percurso a pé.',
    route:['Comece no Templo Romano e identifique a fachada da igreja próxima','Siga a entrada autorizada e observe os azulejos se o interior estiver aberto','Continue até ao Largo do Marquês de Marialva e à Sé Catedral'],
    photography:'No exterior, enquadre a igreja com o espaço do antigo convento. No interior, pergunte antes de fotografar os azulejos e nunca desrespeite restrições de luz.',
    access:'Junto ao Largo do Conde de Vila Flor e à área do Palácio de Cadaval, centro histórico de Évora, Portugal.',
    hours:'Visita interior dependente do funcionamento do circuito patrimonial; confirme horários antes de se deslocar.',price:'O acesso interior pode integrar um bilhete de visita; consulte a entidade responsável.',
    faq:[{question:'Igreja dos Lóios e São João Evangelista são o mesmo monumento?',answer:'Sim. São nomes usados para a igreja ligada ao antigo convento dos Lóios.'},{question:'Qual é a principal atração interior?',answer:'Os painéis de azulejos históricos narram episódios da vida de São Lourenço Justiniano.'}],
    source:'https://www.visitportugal.com/pt-pt/NR/exeres/32E691D3-0E7D-47CF-97E7-F3AA635A45AA',mapQuery:'Igreja de São João Evangelista Igreja dos Lóios, Évora, Portugal',image:'/heritage/igreja-dos-loios.jpg',
  },
  {
    slug:'colegio-do-espirito-santo',name:'Colégio do Espírito Santo',subtitle:'O claustro universitário que guarda séculos de ensino em Évora',
    introduction:'O Colégio do Espírito Santo, hoje ligado à Universidade de Évora, permite conhecer a história do ensino superior na cidade através dos seus pátios e espaços de estudo. É um património vivo, com funções académicas atuais.',
    history:'A construção do colégio começou na década de 1550. A universidade foi inaugurada em 1559 e o conjunto foi originalmente administrado pela Companhia de Jesus, atravessando mudanças institucionais nos séculos seguintes.',
    architecture:'A organização em torno do claustro e dos pátios articula circulação, salas de aula e espaços religiosos. O contraste entre arcadas, alvenarias e fachadas interiores ajuda a perceber a dimensão do complexo.',
    observe:['A sequência de arcos no claustro','A ligação dos pátios com as salas de estudo','A continuidade do uso académico num edifício histórico'],
    management:'O Colégio do Espírito Santo integra o património da Universidade de Évora, que gere o seu uso académico, conservação e eventuais percursos culturais. Trata-se de uma universidade em funcionamento, não de um monumento de livre circulação integral.',
    visit:'Reserve 30–60 minutos para conhecer as zonas acessíveis. Atividades académicas, eventos e regras de segurança podem limitar a circulação em determinados dias.',
    route:['Comece pela entrada indicada da Universidade de Évora','Observe os pátios e o claustro apenas nas áreas autorizadas','Continue a pé para a zona da Sé ou para a Igreja da Graça'],
    photography:'A simetria do claustro favorece enquadramentos centrais; não fotografe aulas ou pessoas sem autorização e siga as regras da universidade.',
    access:'Largo dos Colegiais, Évora, Portugal. Acesso a pé a partir da zona alta do centro histórico.',
    hours:'Abertura de zonas universitárias e visitas patrimoniais varia com o calendário académico. Consulte a Universidade de Évora.',price:'Acesso a eventos, visitas ou circuitos específicos depende das regras da universidade; confirme antes da deslocação.',
    faq:[{question:'O colégio ainda funciona como universidade?',answer:'Sim. O edifício é património universitário e mantém funções académicas.'},{question:'Posso entrar em todas as salas?',answer:'Não. Respeite as áreas autorizadas, as aulas e as informações da Universidade de Évora.'}],
    source:'https://atom.uevora.pt/index.php/colegio-do-espirito-santo-de-evora',mapQuery:'Colégio do Espírito Santo Universidade de Évora, Largo dos Colegiais, Évora, Portugal',image:'/heritage/colegio-do-espirito-santo.jpg',
  },
  {
    slug: 'templo-romano-de-evora', name: 'Templo Romano de Évora',
    subtitle: 'Colunas coríntias e memória do fórum da antiga cidade romana',
    introduction: 'No ponto alto do centro histórico, o templo romano é uma das referências visuais de Évora. A sua visita permite compreender como a cidade atual ocupa sucessivas camadas de história.',
    history: 'O monumento remonta ao século I e integrava a área do fórum da cidade romana. Ficou popularmente conhecido como Templo de Diana, embora a atribuição à deusa resulte de uma tradição posterior; a interpretação histórica liga-o ao culto imperial.',
    architecture: 'As colunas de capitéis coríntios e o pódio elevado mostram a monumentalidade da construção romana. O contraste entre a ruína e os edifícios vizinhos revela a continuidade da ocupação urbana.',
    observe: ['Os capitéis coríntios e a proporção das colunas', 'O pódio de pedra que sustenta o conjunto', 'A relação com o Jardim Diana e a Sé próxima'],
    management: 'O monumento integra o património histórico de Évora. A Câmara Municipal disponibiliza informação patrimonial; intervenções, acessos e regras no local devem ser confirmados junto das entidades responsáveis.',
    visit: 'Reserve 15–30 minutos para observar o exterior e o entorno. Combine com a Sé de Évora e um percurso pelas ruas históricas, sem necessidade de deslocação motorizada entre estes dois pontos.',
    route: ['Comece no Jardim Diana e observe a implantação do templo', 'Contorne os pontos públicos de observação para comparar ângulos', 'Siga a pé para a Sé Catedral e continue em direção à Praça do Giraldo'],
    photography: 'A luz lateral ajuda a destacar o relevo dos capitéis. Procure enquadramentos que incluam as colunas e a paisagem urbana sem ultrapassar barreiras de proteção.',
    access: 'Largo do Conde de Vila Flor, centro histórico de Évora, Portugal. Chegue a pé a partir da Sé ou da Praça do Giraldo; ruas e pavimentos antigos podem ser irregulares.',
    hours: 'A observação exterior faz-se a partir do espaço público; eventuais restrições locais podem mudar.',
    price: 'Não há bilhete para observar o monumento a partir do exterior público.',
    faq: [{question:'O Templo de Diana e o Templo Romano são o mesmo lugar?', answer:'Sim. Templo de Diana é a designação tradicional; Templo Romano de Évora é o nome preferível para a identificação histórica.'}, {question:'É possível visitar o interior?', answer:'Trata-se de uma ruína monumental observada essencialmente do exterior, a partir das áreas públicas autorizadas.'}],
    source: 'https://www.cm-evora.pt/locais/templo-romano/',
    mapQuery: 'Templo Romano de Évora, Largo do Conde de Vila Flor, Évora, Portugal', image: '/heritage/templo-romano-de-evora.jpg',
  },
  {
    slug: 'se-catedral-de-evora', name: 'Sé Catedral de Évora',
    subtitle: 'Uma catedral medieval fortificada no coração do Alentejo',
    introduction: 'A Sé domina uma das partes mais altas de Évora e constitui uma paragem essencial para conhecer a arquitetura religiosa medieval da cidade.',
    history: 'A construção desenvolveu-se a partir do período medieval, com destaque para a conclusão de partes importantes no século XIII. O edifício acompanhou a afirmação de Évora como centro religioso e urbano.',
    architecture: 'A fachada de caráter fortificado, os elementos góticos, as torres e a cúpula central traduzem várias soluções construtivas. A leitura do exterior ajuda a perceber a escala da catedral perante a malha urbana.',
    observe: ['A composição da fachada e das torres', 'A cúpula central e a volumetria da cobertura', 'A transição entre a praça, o templo e as ruas adjacentes'],
    management: 'A Sé é um edifício religioso com gestão própria. Horários de culto, percursos visitáveis e bilhetes devem ser verificados nos canais da catedral antes da deslocação.',
    visit: 'Conte com 45–90 minutos caso pretenda conhecer os espaços interiores disponíveis. O acesso a algumas áreas pode depender de bilhete, eventos religiosos e condições meteorológicas.',
    route: ['Observe primeiro a fachada no largo da catedral', 'Visite os espaços abertos ao público de acordo com o bilhete e as regras do local', 'Continue a pé até ao Templo Romano, a poucos minutos'],
    photography: 'O largo permite fotografar a fachada; no interior, respeite as regras para fotografia e a celebração de serviços religiosos.',
    access: 'Largo do Marquês de Marialva, Évora, Portugal. O acesso a pé é natural desde o Templo Romano e do centro histórico.',
    hours: 'Horário de visita variável; confirmar diretamente com a Sé, sobretudo em dias de celebrações.',
    price: 'A visita turística a áreas específicas pode ser paga; verificar modalidades e valores atualizados.',
    faq: [{question:'A Sé fica perto do Templo Romano?', answer:'Sim, ambos se encontram na zona alta do centro histórico e podem ser visitados no mesmo percurso a pé.'}, {question:'Posso entrar durante as celebrações?', answer:'A prioridade é o culto; siga as instruções da equipa local e os horários destinados à visita turística.'}],
    source: 'https://www.visitportugal.com/en/content/se-catedral-de-evora',
    mapQuery: 'Sé Catedral de Évora, Largo do Marquês de Marialva, Évora, Portugal', image: '/heritage/se-catedral-de-evora.jpg',
  },
  {
    slug: 'aqueduto-da-agua-de-prata', name: 'Aqueduto da Água de Prata',
    subtitle: 'Engenharia de abastecimento de água na Évora renascentista',
    introduction: 'O aqueduto atravessa a paisagem e partes da cidade, tornando visível a infraestrutura que durante séculos levou água a Évora.',
    history: 'Inaugurado em 28 de março de 1537, é uma importante obra de engenharia da primeira metade do século XVI. Ao longo do tempo recebeu adaptações, reparações e alterações no seu percurso.',
    architecture: 'Os arcos exteriores contrastam com os troços integrados na malha urbana. Na Rua Nova de Santiago, a caixa de água renascentista atribuída a Francisco de Arruda mostra o tratamento arquitetónico dado à distribuição de água.',
    observe: ['O ritmo dos arcos e a diferença de alturas', 'A integração de construções e ruas junto à estrutura', 'A caixa de água renascentista na Rua Nova de Santiago'],
    management: 'A Câmara Municipal de Évora realiza trabalhos de manutenção e valorização patrimonial no aqueduto. Trechos e acessos podem estar sujeitos a intervenções.',
    visit: 'Reserve 30–60 minutos para explorar um troço urbano a pé. O aqueduto é extenso: escolha previamente um ponto concreto, evitando tratar toda a infraestrutura como uma única entrada.',
    route: ['Comece na Rua Nova de Santiago para observar a caixa de água', 'Siga apenas pelas ruas públicas contíguas a um trecho visível do aqueduto', 'Regresse ao núcleo central pela zona histórica, sem entrar em zonas vedadas'],
    photography: 'Experimente perspetivas longitudinais que mostrem a repetição dos arcos; fotografe apenas de passeios e espaços públicos seguros.',
    access: 'Referência urbana: Rua Nova de Santiago, Évora, Portugal. Existem outros troços do aqueduto; confirme no mapa qual pretende visitar.',
    hours: 'A observação exterior dos troços públicos não equivale a uma visita interior; eventuais zonas condicionadas têm regras próprias.',
    price: 'Observação exterior a partir da via pública sem bilhete; visitas especiais podem ter condições diferentes.',
    faq: [{question:'Onde começa a visita ao aqueduto?', answer:'Para um percurso curto no centro histórico, a Rua Nova de Santiago é uma referência útil; confirme o ponto exato no mapa.'}, {question:'É possível percorrer todo o aqueduto a pé?', answer:'É uma infraestrutura extensa, com troços de natureza diversa. Planeie um segmento, respeitando caminhos públicos e zonas interditas.'}],
    source: 'https://www.cm-evora.pt/locais/aqueduto-da-agua-da-prata/',
    mapQuery: 'Aqueduto da Água de Prata, Rua Nova de Santiago, Évora, Portugal', image: '/heritage/aqueduto-da-agua-de-prata.jpg',
  },
  {
    slug: 'muralhas-de-evora', name: 'Muralhas de Évora',
    subtitle: 'As cercas defensivas que moldaram o centro histórico',
    introduction: 'As muralhas ajudam a ler os limites e a evolução urbana de Évora. Portas, panos de muralha e mudanças no traçado das ruas revelam diferentes momentos da cidade.',
    history: 'A história defensiva de Évora inclui fases sucessivas desde a Antiguidade e a Idade Média. A cerca antiga e expansões posteriores refletem o crescimento para além do núcleo inicial.',
    architecture: 'Em vez de um único recinto homogéneo, encontram-se troços de épocas e soluções construtivas diferentes. A relação entre portas, torres, alvenarias e ruas explica o papel estratégico do conjunto.',
    observe: ['As mudanças de materiais e aparelhos de pedra', 'Os pontos em que a via urbana atravessa antigas portas', 'A relação entre o perímetro defensivo e o núcleo histórico'],
    management: 'Os troços fazem parte do património urbano da cidade. Consulte a Câmara Municipal de Évora para informação sobre conservação, obras e acessos condicionados.',
    visit: 'Para um primeiro contacto, escolha um percurso exterior de 30–60 minutos por troços públicos identificados no mapa. Nem todas as muralhas são percorríveis pelo topo.',
    route: ['Identifique um troço visível junto ao limite do centro histórico', 'Observe as portas e a relação com as ruas atuais', 'Siga pelas vias públicas até outro troço, evitando atalhos por terrenos privados'],
    photography: 'Fotografe em diagonal para mostrar simultaneamente a espessura da estrutura e o contexto urbano. A luz rasante destaca a textura da pedra.',
    access: 'Vários pontos no perímetro do centro histórico de Évora, Portugal. A indicação de mapa abaixo é uma pesquisa do conjunto, não uma entrada única.',
    hours: 'Os troços exteriores visíveis do espaço público podem ser observados conforme as condições locais.',
    price: 'Sem bilhete para contemplação exterior pública; outras experiências organizadas podem ter preços próprios.',
    faq: [{question:'Existe uma entrada única para as muralhas?', answer:'Não. As muralhas distribuem-se por diversos troços do perímetro histórico; escolha o setor que deseja visitar.'}, {question:'É possível subir às muralhas?', answer:'Não assuma que os troços são acessíveis. Respeite sinalização, barreiras e informação municipal.'}],
    source: 'https://whc.unesco.org/en/list/361',
    mapQuery: 'Muralhas de Évora, Évora, Portugal', image: '/heritage/muralhas-de-evora.jpg',
  },
  {
    slug: 'praca-do-giraldo', name: 'Praça do Giraldo', subtitle: 'A praça principal, entre arcadas, comércio e memória cívica',
    introduction: 'A Praça do Giraldo é um dos melhores pontos de partida para descobrir Évora a pé. As arcadas, a fonte e a Igreja de Santo Antão formam um cenário urbano cheio de continuidade histórica.',
    history: 'A praça consolidou-se como centro da vida pública, comércio e encontros. A sua configuração atual reúne testemunhos de diferentes épocas e continua a ser um espaço de referência para residentes e visitantes.',
    architecture: 'As arcadas suportam fachadas de diferentes alturas e enquadram o espaço central. A fonte e a frente da Igreja de Santo Antão são referências visuais para compreender o desenho da praça.',
    observe: ['A fonte central e a organização do espaço', 'Os pórticos e a sucessão das fachadas', 'A Igreja de Santo Antão na extremidade da praça'],
    management: 'A praça é espaço público integrado na cidade de Évora, sob administração municipal; eventos e condicionamentos temporários devem ser consultados nos avisos locais.',
    visit: 'Reserve 20–40 minutos para caminhar sob as arcadas, observar a fonte e escolher o próximo percurso pelo centro histórico.',
    route: ['Comece junto à fonte central', 'Percorra as arcadas e observe as fachadas', 'Siga pela rua pedonal em direção à Sé ou ao conjunto de São Francisco'],
    photography: 'Experimente a vista longitudinal das arcadas e o enquadramento da fonte com a Igreja de Santo Antão, respeitando a circulação de pessoas.',
    access: 'Praça do Giraldo, 7000 Évora, Portugal. Ponto central e pedonal, acessível a partir das principais ruas históricas.',
    hours: 'Praça pública de circulação livre; estabelecimentos e eventos têm horários próprios.', price: 'Acesso ao espaço público gratuito.',
    faq: [{question:'É um bom ponto de partida para um dia em Évora?',answer:'Sim. A praça liga percursos a pé em direção à Sé, ao Templo Romano e à Igreja de São Francisco.'},{question:'Há acesso de carro à praça?',answer:'A zona central tem circulação condicionada; prefira os parques indicados no perímetro e continue a pé.'}],
    source: 'https://www.visitportugal.com/pt-pt/content/evora-itinerario-acessivel', mapQuery: 'Praça do Giraldo, Évora, Portugal', image: '/heritage/praca-do-giraldo.jpg',
  },
  {
    slug: 'capela-dos-ossos', name: 'Capela dos Ossos', subtitle: 'Uma reflexão sobre a vida e a morte junto à Igreja de São Francisco',
    introduction: 'A Capela dos Ossos é um dos espaços mais singulares da cidade. A sua composição com ossos humanos convida a uma visita atenta e respeitosa.',
    history: 'A capela foi construída no século XVII no conjunto de São Francisco, num contexto religioso em que a memória da mortalidade integrava a meditação espiritual.',
    architecture: 'Paredes e pilares revestidos de ossos e crânios formam uma composição ritmada. O efeito do espaço resulta do contraste entre materiais, inscrições e luz.',
    observe: ['A organização dos ossos nas paredes e pilares', 'Os elementos de inscrição e a sua mensagem', 'A escala íntima do espaço em relação à igreja adjacente'],
    management: 'O espaço integra o conjunto religioso de São Francisco. Bilhetes, horários e regras de fotografia são definidos pela entidade gestora do monumento.',
    visit: 'Reserve 30–60 minutos para o conjunto, incluindo eventuais áreas museológicas. A visita pede silêncio e respeito pelo caráter funerário do local.',
    route: ['Chegue à Igreja de São Francisco pela Praça 1.º de Maio', 'Siga o circuito de visita indicado no local', 'Depois da visita, passe pelo Jardim Público próximo'],
    photography: 'Confirme previamente se são permitidas fotografias no interior; nunca utilize flash se a sinalização o proibir.',
    access: 'Praça 1.º de Maio, Évora, Portugal, junto à Igreja de São Francisco.', hours: 'Horários de entrada e últimas admissões variáveis; consulte o operador antes da visita.', price: 'Visita turística normalmente sujeita a bilhete; confirme preços e modalidades atuais.',
    faq: [{question:'A Capela dos Ossos fica dentro da Igreja de São Francisco?',answer:'Integra o conjunto de São Francisco, com circuito de visita próprio.'},{question:'É adequada para crianças?',answer:'O conteúdo funerário pode impressionar; avalie previamente a sensibilidade de cada criança.'}],
    source: 'https://www.visitportugal.com/pt-pt/content/igreja-de-sao-francisco-evora', mapQuery: 'Capela dos Ossos, Praça 1.º de Maio, Évora, Portugal', image: '/heritage/capela-dos-ossos.jpg',
  },
  {
    slug: 'igreja-de-sao-francisco', name: 'Igreja de São Francisco', subtitle: 'Arquitetura religiosa e ligação à Capela dos Ossos',
    introduction: 'A Igreja de São Francisco constitui uma paragem central no percurso pelo setor sul do centro histórico e contextualiza a visita à famosa Capela dos Ossos.',
    history: 'O conjunto está associado à presença franciscana em Évora e passou por fases de construção e transformação que refletem a relevância religiosa da cidade.',
    architecture: 'A igreja apresenta uma escala monumental e soluções de transição entre tradições góticas e linguagens posteriores. Observe a fachada antes de entrar e a relação com a praça.',
    observe: ['As proporções da nave e dos elementos estruturais acessíveis', 'A composição da fachada e o enquadramento urbano', 'A proximidade da Capela dos Ossos como parte do mesmo conjunto'],
    management: 'A igreja e os espaços museológicos associados têm organização própria de visitas e celebrações. Consulte avisos no local para regras e acessos.',
    visit: 'Reserve 30–60 minutos, mais tempo caso visite a Capela dos Ossos e as exposições associadas.',
    route: ['Comece pela fachada na Praça 1.º de Maio', 'Entre nos espaços permitidos respeitando celebrações', 'Continue para a Capela dos Ossos ou Jardim Público'],
    photography: 'A fachada pode ser fotografada da praça; no interior, observe as regras específicas da instituição.',
    access: 'Praça 1.º de Maio, Évora, Portugal.', hours: 'Abertura e visita podem ser condicionadas por celebrações religiosas.', price: 'O acesso aos diferentes espaços do conjunto pode seguir modalidades distintas; confirme no local.',
    faq: [{question:'É a mesma atração que a Capela dos Ossos?',answer:'São espaços relacionados dentro do mesmo conjunto, mas com características e experiências de visita diferentes.'},{question:'Posso visitar apenas a igreja?',answer:'Verifique os circuitos e condições de entrada divulgados pela entidade gestora.'}],
    source: 'https://www.visitportugal.com/pt-pt/content/igreja-de-sao-francisco-evora', mapQuery: 'Igreja de São Francisco, Praça 1.º de Maio, Évora, Portugal', image: '/heritage/igreja-de-sao-francisco.jpg',
  },
  {
    slug: 'palacio-de-dom-manuel', name: 'Palácio de D. Manuel', subtitle: 'Memórias da corte e interpretação da cidade no Jardim Público',
    introduction: 'No Jardim Público de Évora, os vestígios do palácio real recordam o papel da cidade na história da corte portuguesa.',
    history: 'O atual edifício é parte sobrevivente de um complexo palaciano maior. Ao longo dos séculos acolheu diferentes funções; o desmoronamento de coberturas em 1881 marcou uma das fases da sua transformação.',
    architecture: 'A galeria e os elementos remanescentes mostram uma linguagem de transição entre épocas. A implantação no jardim oferece uma leitura diferente dos monumentos inseridos em ruas estreitas.',
    observe: ['A galeria e a composição dos arcos', 'O diálogo da arquitetura com o Jardim Público', 'Os espaços interpretativos, quando disponíveis'],
    management: 'O edifício está associado à programação cultural e patrimonial do Município de Évora, incluindo o Centro Interpretativo da Cidade.',
    visit: 'Reserve 20–45 minutos para o exterior e o jardim, prolongando se existirem exposições abertas.',
    route: ['Entre no Jardim Público pelas entradas autorizadas', 'Observe a fachada do palácio e a sua relação com o jardim', 'Continue a pé para a Igreja de São Francisco'],
    photography: 'O jardim permite enquadrar os arcos com a vegetação e explorar linhas de perspetiva sem bloquear os caminhos.',
    access: 'Jardim Público, Évora, Portugal.', hours: 'O jardim e os espaços expositivos podem ter horários diferentes.', price: 'Consulte a programação municipal para eventuais visitas e exposições.',
    faq: [{question:'O palácio conserva todo o conjunto original?',answer:'Não. O edifício existente é apenas parte do antigo complexo palaciano.'},{question:'Fica perto da Capela dos Ossos?',answer:'Sim, ambos se situam na zona sul do centro histórico e combinam bem no mesmo passeio.'}],
    source: 'https://www.cm-evora.pt/locais/palacio-de-d-manuel/', mapQuery: 'Palácio de Dom Manuel, Jardim Público, Évora, Portugal', image: '/heritage/palacio-de-dom-manuel.jpg',
  },
  {
    slug: 'museu-frei-manuel-do-cenaculo', name: 'Museu Nacional Frei Manuel do Cenáculo', subtitle: 'Coleções de arte e arqueologia junto ao Templo Romano',
    introduction: 'O museu oferece contexto material para a história de Évora, reunindo objetos que ajudam a interpretar a cidade para além dos monumentos vistos nas ruas.',
    history: 'Criado oficialmente em 1915, o museu encontrou instalação definitiva no antigo Paço Arquiepiscopal, edifício ligado aos séculos XVI e XVII.',
    architecture: 'A adaptação museológica do antigo palácio combina espaços históricos com a apresentação de coleções. Observe também a sua localização junto aos monumentos da zona alta.',
    observe: ['Peças arqueológicas relacionadas com as várias épocas da região', 'Coleções artísticas e contexto histórico apresentado', 'A arquitetura do antigo Paço Arquiepiscopal'],
    management: 'Trata-se de um museu nacional com gestão museológica própria; horários, exposições e condições de acesso devem ser confirmados nos canais do museu.',
    visit: 'Conte com 60–90 minutos se desejar observar as coleções com calma. Consulte antecipadamente as exposições temporárias.',
    route: ['Comece pelo Templo Romano no Largo do Conde de Vila Flor', 'Entre no museu seguindo o circuito de exposição', 'Continue depois até à Sé Catedral próxima'],
    photography: 'Siga as regras das salas; alguns objetos podem ter restrições de fotografia e iluminação.',
    access: 'Largo do Conde de Vila Flor, 7000-804 Évora, Portugal.', hours: 'Horários de museu e dias de encerramento podem mudar; consulte a informação institucional.', price: 'Bilhetes, descontos e gratuitidades segundo as regras museológicas em vigor.',
    faq: [{question:'O museu fica perto do Templo Romano?',answer:'Sim, ambos estão na zona alta do centro histórico, numa curta caminhada.'},{question:'É necessário reservar?',answer:'Consulte o museu para grupos, atividades especiais e condições atuais de entrada.'}],
    source: 'https://www.cm-evora.pt/locais/museu-nacional-frei-manuel-do-cenaculo/', mapQuery: 'Museu Nacional Frei Manuel do Cenáculo, Largo do Conde de Vila Flor, Évora, Portugal', image: '/heritage/museu-frei-manuel-do-cenaculo.jpg',
  },
  {
    slug: 'igreja-de-santo-antao', name: 'Igreja de Santo Antão', subtitle: 'A igreja que marca uma das frentes da Praça do Giraldo',
    introduction: 'Situada na praça principal de Évora, a Igreja de Santo Antão destaca-se pela sua presença no espaço cívico e pela ligação direta à vida quotidiana do centro.',
    history: 'A igreja integra a evolução religiosa e urbana da Praça do Giraldo. O seu lugar na frente da praça ajuda a perceber a articulação histórica entre culto e espaço público.',
    architecture: 'A fachada de proporções marcadas funciona como remate visual da praça. A comparação com as arcadas vizinhas revela diferentes escalas arquitetónicas.',
    observe: ['A fachada vista a partir da fonte da praça', 'A relação entre os volumes da igreja e as arcadas', 'Os elementos interiores abertos à visita, respeitando o culto'],
    management: 'É um edifício religioso com condições próprias de culto e abertura. Informação sobre visitas deve ser verificada no local.',
    visit: 'Reserve 15–30 minutos para a fachada e eventual visita interior, articulando com um passeio pela Praça do Giraldo.',
    route: ['Observe a igreja desde o centro da Praça do Giraldo', 'Aproxime-se da fachada e confira as condições de entrada', 'Continue sob as arcadas da praça'],
    photography: 'A fonte permite um enquadramento frontal da fachada; evite obstruir entradas e circulação.',
    access: 'Praça do Giraldo, Évora, Portugal.', hours: 'Horário variável conforme o culto e as condições de abertura.', price: 'Condições de entrada definidas no local; não presuma acesso turístico permanente.',
    faq: [{question:'Onde fica a Igreja de Santo Antão?',answer:'Numa das extremidades da Praça do Giraldo, no coração do centro histórico.'},{question:'É possível visitá-la com a Praça do Giraldo?',answer:'Sim. A igreja e a praça formam uma visita conjunta natural a pé.'}],
    source: 'https://www.visitportugal.com/pt-pt/content/igreja-de-santo-antao-evora', mapQuery: 'Igreja de Santo Antão, Praça do Giraldo, Évora, Portugal', image: '/heritage/igreja-de-santo-antao.jpg',
  },
{
  "slug": "teatro-garcia-de-resende",
  "name": "Teatro Garcia de Resende",
  "subtitle": "Uma sala desenhada para ver e ser visto",
  "introduction": "A primeira pedra foi lançada em 1881 por iniciativa de Ramalho Perdigão.",
  "history": "A família Barahona prosseguiu a obra após a sua morte. Quando a companhia do Teatro D. Maria II abriu o palco em 1892, a cidade ganhou um lugar para receber espetáculos de Lisboa.",
  "architecture": "Da plateia, a sucessão de camarotes enquadra o público como parte do espetáculo. O cenógrafo Luigi Manini colaborou no pano de boca.",
  "visit": "Reserve a visita ao interior para uma sessão anunciada; a praça permite uma paragem breve entre Giraldo e as ruas da cidade alta.",
  "observe": [
    "Da plateia, a sucessão de camarotes enquadra o público como parte do espetáculo.",
    "O cenógrafo Luigi Manini colaborou no pano de boca."
  ],
  "management": "O Centro Dramático de Évora (CENDREV) gere o teatro. Consulte a programação para distinguir visita, ensaio e espetáculo.",
  "route": [
    "Parta da Praça do Giraldo e suba pela Rua Nova até à praça do teatro.",
    "Percorra a fachada até à bilheteira e veja se a sessão inclui acesso à sala."
  ],
  "photography": "Fotografe apenas a partir dos espaços autorizados e confirme a permissão para imagens interiores.",
  "access": "Praça Joaquim António de Aguiar, Évora, Portugal",
  "hours": "Confirme o horário da sessão com a organização.",
  "price": "Peça ao organizador a tarifa da sessão escolhida.",
  "faq": [
    {
      "question": "A bilheteira dá acesso livre à sala?",
      "answer": "Passe primeiro pela bilheteira. Uma porta aberta para venda de bilhetes não garante que se possa entrar no auditório."
    },
    {
      "question": "De onde começo a caminhada?",
      "answer": "Parta da Praça do Giraldo e suba pela Rua Nova até à praça do teatro."
    },
    {
      "question": "O que merece uma observação demorada?",
      "answer": "Da plateia, a sucessão de camarotes enquadra o público como parte do espetáculo. O cenógrafo Luigi Manini colaborou no pano de boca."
    }
  ],
  "source": "https://www.cm-evora.pt/locais/teatro-garcia-de-resende/",
  "mapQuery": "Teatro Garcia de Resende, Praça Joaquim António de Aguiar, Évora, Portugal",
  "image": "/heritage/teatro-garcia-de-resende.jpg"
},
{
  "slug": "museu-do-relogio",
  "name": "Museu do Relógio, polo de Évora",
  "subtitle": "Uma coleção nascida de três relógios parados",
  "introduction": "Em 1972 António Tavares d’Almeida herdou três relógios de bolso avariados.",
  "history": "Restaurar mecanismos passou a ser o fio da coleção, aberta ao público em 1995. O polo eborense surgiu em 2011, distinto do museu de Serpa.",
  "architecture": "Compare a escala de um relógio de bolso com a de um relógio doméstico. Repare onde se dá corda, como se lê a hora e que partes ficam protegidas pela caixa.",
  "visit": "Inclua o museu no caminho entre o centro e a Porta de Alconchel; reserve tempo para comparar mecanismos pequenos.",
  "observe": [
    "Compare a escala de um relógio de bolso com a de um relógio doméstico.",
    "Repare onde se dá corda, como se lê a hora e que partes ficam protegidas pela caixa."
  ],
  "management": "O Museu do Relógio organiza o acesso e o restauro das peças com os seus relojoeiros. Confirme o horário do polo de Évora.",
  "route": [
    "Da Praça do Giraldo entre na Rua de Serpa Pinto e pare no nº 6.",
    "Procure a entrada do polo de Évora no Palácio do Barrocal e siga o percurso das vitrinas."
  ],
  "photography": "Fotografe apenas a partir dos espaços autorizados e confirme a permissão para imagens interiores.",
  "access": "Rua de Serpa Pinto 6, 7000-505, Évora, Portugal",
  "hours": "Consulte a instituição antes de se deslocar.",
  "price": "Consulte as condições da visita no local.",
  "faq": [
    {
      "question": "Serpa e Évora têm a mesma entrada?",
      "answer": "Não. Confirme no bilhete ou na reserva qual o polo escolhido antes de viajar."
    },
    {
      "question": "De onde começo a caminhada?",
      "answer": "Da Praça do Giraldo entre na Rua de Serpa Pinto e pare no nº 6."
    },
    {
      "question": "O que merece uma observação demorada?",
      "answer": "Compare a escala de um relógio de bolso com a de um relógio doméstico. Repare onde se dá corda, como se lê a hora e que partes ficam protegidas pela caixa."
    }
  ],
  "source": "https://www.cm-evora.pt/locais/museu-do-relogio/",
  "mapQuery": "Museu do Relógio, polo de Évora, Rua de Serpa Pinto 6, 7000-505, Évora, Portugal",
  "image": "/heritage/museu-do-relogio.jpg"
},
{
  "slug": "biblioteca-publica-de-evora",
  "name": "Biblioteca Pública de Évora",
  "subtitle": "A coleção de um arcebispo ao lado do templo romano",
  "introduction": "Frei Manuel do Cenáculo fundou a biblioteca em 1805.",
  "history": "O depósito legal, recebido desde 1931, continua a ampliar um acervo em que mapas e música impressa convivem com livros dos primeiros tempos da imprensa.",
  "architecture": "Observe a relação entre as mesas de leitura e as estantes. Uma sala de consulta dá acesso controlado aos documentos, que nem sempre estão em exposição.",
  "visit": "Faça primeiro a visita à praça e trate a consulta documental como uma atividade com preparação própria.",
  "observe": [
    "Observe a relação entre as mesas de leitura e as estantes.",
    "Uma sala de consulta dá acesso controlado aos documentos, que nem sempre estão em exposição."
  ],
  "management": "A Biblioteca Pública de Évora integra a Biblioteca Nacional de Portugal. Os serviços de leitura orientam o pedido de obras e a consulta de fundos especiais.",
  "route": [
    "Do Templo Romano atravesse o Largo do Conde de Vila Flor para a biblioteca.",
    "Na receção distinga acesso à leitura, exposição e consulta de reservados."
  ],
  "photography": "Fotografe apenas a partir dos espaços autorizados e confirme a permissão para imagens interiores.",
  "access": "Largo do Conde de Vila Flor, Évora, Portugal",
  "hours": "Consulte a instituição antes de se deslocar.",
  "price": "Consulte as condições da visita no local.",
  "faq": [
    {
      "question": "Posso folhear livremente um incunábulo?",
      "answer": "Peça informação sobre o exemplar e as condições de consulta. A preservação pode exigir autorização ou um substituto digital."
    },
    {
      "question": "De onde começo a caminhada?",
      "answer": "Do Templo Romano atravesse o Largo do Conde de Vila Flor para a biblioteca."
    },
    {
      "question": "O que merece uma observação demorada?",
      "answer": "Observe a relação entre as mesas de leitura e as estantes. Uma sala de consulta dá acesso controlado aos documentos, que nem sempre estão em exposição."
    }
  ],
  "source": "https://www.cm-evora.pt/locais/biblioteca-publica-de-evora/",
  "mapQuery": "Biblioteca Pública de Évora, Largo do Conde de Vila Flor, Évora, Portugal",
  "image": "/heritage/biblioteca-publica-de-evora.jpg"
},
{
  "slug": "palacio-barahona",
  "name": "Palácio Barahona",
  "subtitle": "Uma residência oitocentista ao serviço da justiça",
  "introduction": "A casa remonta à década de 1860.",
  "history": "A passagem de residência representativa a sede do Tribunal da Relação alterou a relação com a cidade: a fachada continua legível da rua, mas as salas restauradas fazem parte de um local de trabalho.",
  "architecture": "Compare a escala das janelas e a composição dos pisos com as casas contíguas. Use o lado oposto do largo para enquadrar o edifício inteiro.",
  "visit": "Combine a observação da fachada com o Jardim Público e regresse à Praça do Giraldo pela Rua da República.",
  "observe": [
    "Compare a escala das janelas e a composição dos pisos com as casas contíguas.",
    "Use o lado oposto do largo para enquadrar o edifício inteiro."
  ],
  "management": "O Tribunal da Relação de Évora ocupa o palácio. O município identifica a Fidelidade como proprietária; entrar para tratar de assuntos judiciais e visitar o património são acessos distintos.",
  "route": [
    "Da Praça do Giraldo desça a Rua da República até aos números 141–143.",
    "Pare em frente à fachada do tribunal, deixando livres escadas e portas."
  ],
  "photography": "Fotografe apenas a partir dos espaços autorizados e confirme a permissão para imagens interiores.",
  "access": "Rua da República 141–143, Évora, Portugal",
  "hours": "Observe o exterior a partir do espaço público; verifique a autorização para entrar.",
  "price": "A observação a partir da via pública é livre.",
  "faq": [
    {
      "question": "É preciso entrar no tribunal para ver o palácio?",
      "answer": "A composição exterior é visível do largo. Só conte com interiores quando existir uma visita expressamente autorizada."
    },
    {
      "question": "De onde começo a caminhada?",
      "answer": "Da Praça do Giraldo desça a Rua da República até aos números 141–143."
    },
    {
      "question": "O que merece uma observação demorada?",
      "answer": "Compare a escala das janelas e a composição dos pisos com as casas contíguas. Use o lado oposto do largo para enquadrar o edifício inteiro."
    }
  ],
  "source": "https://www.cm-evora.pt/locais/palacio-barahona/",
  "mapQuery": "Palácio Barahona, Rua da República 141–143, Évora, Portugal",
  "image": "/heritage/palacio-barahona.jpg"
},
{
  "slug": "igreja-e-convento-de-santa-clara",
  "name": "Igreja e Convento de Santa Clara",
  "subtitle": "Da clausura à sala de aula",
  "introduction": "O bispo Vasco Perdigão fundou o convento no século XV sobre o antigo Paço dos Falcões.",
  "history": "A comunidade permaneceu até 1903. Seguiram-se usos militares e, desde 1951, escolares.",
  "architecture": "Procure os portais de granito com símbolos franciscanos e as torres de tijolo vazado. O desenho aberto destas últimas contrasta com as paredes fechadas da clausura.",
  "visit": "Prefira uma paragem exterior fora da entrada e saída dos alunos.",
  "observe": [
    "Procure os portais de granito com símbolos franciscanos e as torres de tijolo vazado.",
    "O desenho aberto destas últimas contrasta com as paredes fechadas da clausura."
  ],
  "management": "O antigo convento acolhe a Escola Básica de Santa Clara. O recinto escolar tem acesso controlado; a entrada da igreja é independente das aulas.",
  "route": [
    "Da Praça do Giraldo siga pela Rua de Serpa Pinto até ao nº 107.",
    "Observe os portais do passeio e contorne apenas o perímetro público."
  ],
  "photography": "Fotografe apenas a partir dos espaços autorizados e confirme a permissão para imagens interiores.",
  "access": "Rua de Serpa Pinto 107, 7000-537, Évora, Portugal",
  "hours": "Observe o exterior a partir do espaço público; verifique a autorização para entrar.",
  "price": "A observação a partir da via pública é livre.",
  "faq": [
    {
      "question": "O claustro é uma passagem entre ruas?",
      "answer": "Não use o recinto escolar como atalho. O exterior da igreja pode ser visto sem atravessar a escola."
    },
    {
      "question": "De onde começo a caminhada?",
      "answer": "Da Praça do Giraldo siga pela Rua de Serpa Pinto até ao nº 107."
    },
    {
      "question": "O que merece uma observação demorada?",
      "answer": "Procure os portais de granito com símbolos franciscanos e as torres de tijolo vazado. O desenho aberto destas últimas contrasta com as paredes fechadas da clausura."
    }
  ],
  "source": "https://www.cm-evora.pt/locais/igreja-e-convento-de-santa-clara/",
  "mapQuery": "Igreja e Convento de Santa Clara, Rua de Serpa Pinto 107, 7000-537, Évora, Portugal",
  "image": "/heritage/igreja-e-convento-de-santa-clara.jpg"
},
{
  "slug": "igreja-do-salvador-do-mundo",
  "name": "Igreja do Salvador do Mundo",
  "subtitle": "Um convento lido pelos seus fragmentos",
  "introduction": "A igreja abriu em 1610 numa parte do antigo palácio dos Condes de Sortelha.",
  "history": "A demolição de grande parte do convento em 1942 permitiu abrir a Rua da Olivença e construir o edifício dos correios.",
  "architecture": "Compare o traçado da rua moderna com a torre medieval e o pequeno claustro sobrevivente. No interior da igreja, quando acessível, os frontais de altar em azulejo evocam tecidos indo-portugueses.",
  "visit": "Leia primeiro a transformação urbana no exterior; se o templo abrir, acrescente os painéis de azulejos à visita.",
  "observe": [
    "Compare o traçado da rua moderna com a torre medieval e o pequeno claustro sobrevivente.",
    "No interior da igreja, quando acessível, os frontais de altar em azulejo evocam tecidos indo-portugueses."
  ],
  "management": "A Câmara documenta o conjunto e remete a informação patrimonial para os serviços culturais do Alentejo. Verifique o acesso no templo antes de contar com a visita aos azulejos.",
  "route": [
    "Parta dos Paços do Concelho na Praça do Sertório e procure a igreja do Salvador.",
    "Siga até à Rua da Olivença e localize os correios para perceber o espaço perdido do convento."
  ],
  "photography": "Fotografe apenas a partir dos espaços autorizados e confirme a permissão para imagens interiores.",
  "access": "Rua do Salvador 2, 7000-509, Évora, Portugal",
  "hours": "Observe o exterior a partir do espaço público; verifique a autorização para entrar.",
  "price": "A observação a partir da via pública é livre.",
  "faq": [
    {
      "question": "Porque aparecem os correios neste percurso?",
      "answer": "O edifício e a nova rua ocuparam parte do espaço conventual após as demolições do século XX."
    },
    {
      "question": "De onde começo a caminhada?",
      "answer": "Parta dos Paços do Concelho na Praça do Sertório e procure a igreja do Salvador."
    },
    {
      "question": "O que merece uma observação demorada?",
      "answer": "Compare o traçado da rua moderna com a torre medieval e o pequeno claustro sobrevivente. No interior da igreja, quando acessível, os frontais de altar em azulejo evocam tecidos indo-portugueses."
    }
  ],
  "source": "https://www.cm-evora.pt/locais/igreja-do-salvador-do-mundo/",
  "mapQuery": "Igreja do Salvador do Mundo, Rua do Salvador 2, 7000-509, Évora, Portugal",
  "image": "/heritage/igreja-do-salvador-do-mundo.jpg"
},
{
  "slug": "igreja-de-sao-tiago",
  "name": "Igreja de São Tiago",
  "subtitle": "Um cavaleiro acima do portal",
  "introduction": "A antiga colegiada real já existia em 1302.",
  "history": "Campanhas dos séculos XVI e XVII mudaram profundamente o edifício sem apagar o presbitério primitivo nem as ameias chanfradas de gosto manuelino.",
  "architecture": "Procure a imagem equestre do santo acima do portal entre as torres. Na lateral, a estação da Via Sacra datada de 1722 desloca a atenção da fachada para o percurso processional.",
  "visit": "Comece pelo exterior antes de verificar se a nave está aberta; assim distingue as imagens associadas ao santo e à procissão.",
  "observe": [
    "Procure a imagem equestre do santo acima do portal entre as torres.",
    "Na lateral, a estação da Via Sacra datada de 1722 desloca a atenção da fachada para o percurso processional."
  ],
  "management": "O inventário municipal identifica a antiga função paroquial e colegial. Os horários litúrgicos e a permissão para fotografar são definidos no templo.",
  "route": [
    "Do Largo do Conde de Vila Flor siga para o Largo de S. Tiago.",
    "Recue para ler o frontão e siga a parede lateral pelo passeio até à estação da Via Sacra."
  ],
  "photography": "Fotografe apenas a partir dos espaços autorizados e confirme a permissão para imagens interiores.",
  "access": "Largo de S. Tiago, 7000-509, Évora, Portugal",
  "hours": "Observe o exterior a partir do espaço público; verifique a autorização para entrar.",
  "price": "A observação a partir da via pública é livre.",
  "faq": [
    {
      "question": "Onde se vê a estação da Via Sacra?",
      "answer": "Procure-a na parede lateral; a imagem de Santiago fica noutra posição, no frontão da fachada."
    },
    {
      "question": "De onde começo a caminhada?",
      "answer": "Do Largo do Conde de Vila Flor siga para o Largo de S. Tiago."
    },
    {
      "question": "O que merece uma observação demorada?",
      "answer": "Procure a imagem equestre do santo acima do portal entre as torres. Na lateral, a estação da Via Sacra datada de 1722 desloca a atenção da fachada para o percurso processional."
    }
  ],
  "source": "https://www.cm-evora.pt/locais/igreja-de-sao-tiago/",
  "mapQuery": "Igreja de São Tiago, Largo de S. Tiago, 7000-509, Évora, Portugal",
  "image": "/heritage/igreja-de-sao-tiago.jpg"
},
{
  "slug": "igreja-de-sao-mamede",
  "name": "Igreja de São Mamede",
  "subtitle": "Uma abóbada pintada junto à antiga Mouraria",
  "introduction": "O templo medieval, vizinho da Mouraria, foi profundamente remodelado no século XVI.",
  "history": "O humanista André de Resende foi aqui capelão. A decoração que hoje se vê conta outra etapa da história, a do século XVII.",
  "architecture": "Na nave, distinga os padrões repetidos dos azulejos de tapete das figuras dos restantes painéis. Levante o olhar para a abóbada nervurada pintada em 1691.",
  "visit": "A luz do interior pode ser baixa; deixe os olhos adaptar-se antes de comparar os motivos da nave.",
  "observe": [
    "Na nave, distinga os padrões repetidos dos azulejos de tapete das figuras dos restantes painéis.",
    "Levante o olhar para a abóbada nervurada pintada em 1691."
  ],
  "management": "A paróquia de São Mamede usa o templo para o culto. As visitas interiores dependem da abertura e das celebrações paroquiais.",
  "route": [
    "Parta da zona da Mouraria e siga as indicações para o Rua das Alcaçarias 1.",
    "Observe a implantação a partir do largo e, se a porta estiver aberta, avance pela nave até ver a abóbada."
  ],
  "photography": "Fotografe apenas a partir dos espaços autorizados e confirme a permissão para imagens interiores.",
  "access": "Rua das Alcaçarias 1, 7000-138, Évora, Portugal",
  "hours": "Observe o exterior a partir do espaço público; verifique a autorização para entrar.",
  "price": "A observação a partir da via pública é livre.",
  "faq": [
    {
      "question": "Os azulejos e a abóbada pertencem à igreja medieval?",
      "answer": "A fundação é medieval, mas a decoração descrita pertence ao século XVII."
    },
    {
      "question": "De onde começo a caminhada?",
      "answer": "Parta da zona da Mouraria e siga as indicações para o Rua das Alcaçarias 1."
    },
    {
      "question": "O que merece uma observação demorada?",
      "answer": "Na nave, distinga os padrões repetidos dos azulejos de tapete das figuras dos restantes painéis. Levante o olhar para a abóbada nervurada pintada em 1691."
    }
  ],
  "source": "https://www.cm-evora.pt/locais/igreja-de-sao-mamede/",
  "mapQuery": "Igreja de São Mamede, Rua das Alcaçarias 1, 7000-138, Évora, Portugal",
  "image": "/heritage/igreja-de-sao-mamede.jpg"
},
{
  "slug": "convento-dos-remedios",
  "name": "Convento dos Remédios",
  "subtitle": "Música e arqueologia além das muralhas",
  "introduction": "Os Carmelitas Descalços instalaram-se fora da muralha fernandina no século XVI.",
  "history": "A igreja foi consagrada em 1614. Depois da extinção das ordens, convento e cerca passaram para o município e a cerca tornou-se cemitério público.",
  "architecture": "Observe a separação entre igreja, espaços culturais e cemitério. A implantação extra-muros ajuda a explicar o envolvimento do edifício nos combates de 1663.",
  "visit": "Escolha primeiro o evento ou exposição; o horário do cemitério não indica o horário cultural.",
  "observe": [
    "Observe a separação entre igreja, espaços culturais e cemitério.",
    "A implantação extra-muros ajuda a explicar o envolvimento do edifício nos combates de 1663."
  ],
  "management": "A Câmara Municipal recuperou o conjunto e instalou serviços de arqueologia e exposições. A associação Eborae Mvsica desenvolve atividade musical na antiga igreja.",
  "route": [
    "Atravesse a Porta de Alconchel e procure a travessia pedonal para a Avenida de São Sebastião.",
    "Siga até à entrada sinalizada do convento; use o programa afixado para escolher exposição ou concerto."
  ],
  "photography": "Fotografe apenas a partir dos espaços autorizados e confirme a permissão para imagens interiores.",
  "access": "Avenida de São Sebastião, Évora, Portugal",
  "hours": "Consulte a instituição antes de se deslocar.",
  "price": "Consulte as condições da visita no local.",
  "faq": [
    {
      "question": "O concerto e o cemitério têm o mesmo percurso?",
      "answer": "Siga a entrada indicada pela organização. O cemitério é um espaço distinto e exige reserva e silêncio."
    },
    {
      "question": "De onde começo a caminhada?",
      "answer": "Atravesse a Porta de Alconchel e procure a travessia pedonal para a Avenida de São Sebastião."
    },
    {
      "question": "O que merece uma observação demorada?",
      "answer": "Observe a separação entre igreja, espaços culturais e cemitério. A implantação extra-muros ajuda a explicar o envolvimento do edifício nos combates de 1663."
    }
  ],
  "source": "https://www.cm-evora.pt/locais/convento-dos-remedios/",
  "mapQuery": "Convento dos Remédios, Avenida de São Sebastião, Évora, Portugal",
  "image": "/heritage/convento-dos-remedios.jpg"
},
{
  "slug": "cromeleque-dos-almendres",
  "name": "Cromeleque dos Almendres",
  "subtitle": "Ler a disposição das pedras numa encosta",
  "introduction": "Henrique Leonor Pina identificou o conjunto em 1964 durante trabalhos de cartografia geológica.",
  "history": "Os investigadores encontraram muitos monólitos tombados; a posição atual de várias pedras resulta de escavações e reerguimentos documentados.",
  "architecture": "Olhe primeiro para os intervalos e agrupamentos no terreno e só depois para cada pedra. O menir isolado dos Almendres fica noutro ponto, cerca de 1,3 km a nordeste do recinto.",
  "visit": "Separe a deslocação rural do tempo de caminhada. Confirme a situação do acesso antes de sair da cidade.",
  "observe": [
    "Olhe primeiro para os intervalos e agrupamentos no terreno e só depois para cada pedra.",
    "O menir isolado dos Almendres fica noutro ponto, cerca de 1,3 km a nordeste do recinto."
  ],
  "management": "O município divulga o sítio e os condicionamentos do acesso através dos serviços de turismo. Respeite a sinalização de conservação e os limites de propriedade.",
  "route": [
    "Chegue à zona de Guadalupe e confirme o acesso rural ao cromeleque antes de seguir para o início do percurso autorizado.",
    "Percorra a pé o limite marcado do recinto. Regresse pelo mesmo acesso, sem abrir atalhos sobre propriedade rural."
  ],
  "photography": "Escolha uma vista lateral permitida para mostrar o declive e os intervalos entre os monólitos.",
  "access": "Herdade dos Almendres, Nossa Senhora da Tourega, Évora, Portugal",
  "hours": "Consulte a instituição antes de se deslocar.",
  "price": "Consulte as condições da visita no local.",
  "faq": [
    {
      "question": "O menir isolado fica no centro do recinto?",
      "answer": "Não. A ficha municipal distingue o menir a nordeste do grupo de pedras do cromeleque."
    },
    {
      "question": "De onde começo a caminhada?",
      "answer": "Chegue à zona de Guadalupe e confirme o acesso rural ao cromeleque antes de seguir para o início do percurso autorizado."
    },
    {
      "question": "O que merece uma observação demorada?",
      "answer": "Olhe primeiro para os intervalos e agrupamentos no terreno e só depois para cada pedra. O menir isolado dos Almendres fica noutro ponto, cerca de 1,3 km a nordeste do recinto."
    }
  ],
  "source": "https://www.cm-evora.pt/locais/cromeleque-dos-almendres/",
  "mapQuery": "Cromeleque dos Almendres, Herdade dos Almendres, Nossa Senhora da Tourega, Évora, Portugal",
  "image": "/heritage/cromeleque-dos-almendres.jpg"
},
];

export const heritagePlaces = places.map(place => ({
  ...place,
  faq: place.faq.length >= 3 ? place.faq : [
    ...place.faq,
    { question: 'Que pormenores devo procurar no local?', answer: place.observe.join(' · ') },
  ],
}));
