import fgv from './fgv.json';

export interface Questao {
  id: string;
  d: string;
  enunciado: string;
  alternativas: [string, string, string, string];
  /** índice da alternativa correta (0 = A) */
  correta: number;
  /** explicação (só nas autorais) */
  explicacao?: string;
  ref?: string;
  /** questão de prova oficial da FGV: número do exame e da questão */
  exame?: number;
  numero?: number;
}

/** Mês/ano de aplicação de cada Exame de Ordem incluído. */
export const EXAMES: Record<string, string> = fgv.exames;

/** Questões oficiais da 1ª fase (35º ao 47º Exame), com o gabarito definitivo da FGV.
 * Ficaram de fora as anuladas e as que a lei posterior tornou desatualizadas. */
const OFICIAIS: Questao[] = (fgv.q as [number, number, string, string, string[], number][]).map(
  ([exame, numero, d, enunciado, alternativas, correta]) => ({
    id: `fgv-${exame}-${String(numero).padStart(2, '0')}`,
    d,
    enunciado,
    alternativas: alternativas as Questao['alternativas'],
    correta,
    exame,
    numero,
  }),
);

// Questões autorais no estilo da FGV (caso concreto + 4 alternativas). Não são questões
// oficiais de provas anteriores. Mesma regra dos cards: acrescente sempre no fim da lista
// da disciplina e não reordene, porque o histórico é guardado pela posição.
type Q = [enunciado: string, alternativas: [string, string, string, string], correta: number, explicacao: string, ref: string];

const bruto: Record<string, Q[]> = {
  etica: [
    [
      'O advogado Marcos, constituído por Júlia em ação de cobrança, decide renunciar ao mandato por discordar da estratégia que a cliente quer adotar. Segundo o Estatuto da Advocacia e o Código de Ética e Disciplina, Marcos',
      [
        'deve expor na notificação os motivos da renúncia, para que a cliente possa avaliá-los.',
        'continuará a representar Júlia nos 10 dias seguintes à notificação, salvo se for substituído antes.',
        'fica desobrigado imediatamente, desde que comunique a renúncia ao juízo da causa.',
        'só pode renunciar depois de obter autorização do Conselho Seccional.',
      ],
      1,
      'A renúncia é feita sem mencionar o motivo, e o advogado continua representando o mandante nos 10 dias seguintes à notificação, salvo substituição anterior.',
      'Art. 5º, § 3º, do EAOAB; art. 16 do CED',
    ],
    [
      'Paulo, advogado, já recebeu a sanção de suspensão em três processos disciplinares distintos. Diante disso, assinale a afirmativa correta.',
      [
        'Cabe nova suspensão, pelo prazo de 30 dias a 12 meses.',
        'Cabe exclusão, que depende da manifestação favorável de 2/3 dos membros do Conselho Seccional competente.',
        'Cabe exclusão, aplicada por decisão monocrática do Presidente da Seccional.',
        'Cabe apenas multa, de 1 a 10 anuidades.',
      ],
      1,
      'A aplicação, por três vezes, da sanção de suspensão é hipótese de exclusão, que exige manifestação favorável de 2/3 dos membros do Conselho Seccional competente.',
      'Arts. 38, I e parágrafo único, do EAOAB',
    ],
    [
      'O processo disciplinar instaurado contra a advogada Ana ficou paralisado por mais de três anos, aguardando julgamento, sem qualquer despacho. Nesse caso,',
      [
        'não há prescrição, porque a pretensão punitiva disciplinar é imprescritível.',
        'a prescrição só ocorrerá após 5 anos de paralisação.',
        'ocorreu a prescrição intercorrente, e o processo deve ser arquivado de ofício ou a requerimento da parte.',
        'a paralisação apenas suspende o prazo prescricional de 5 anos.',
      ],
      2,
      'Aplica-se a prescrição a todo processo disciplinar paralisado por mais de 3 anos, pendente de despacho ou julgamento, devendo ser arquivado de ofício ou a requerimento do interessado.',
      'Art. 43, § 1º, do EAOAB',
    ],
    [
      'O advogado Ricardo foi arrolado como testemunha em processo criminal movido contra seu ex-cliente, para depor sobre fatos que conheceu no exercício da profissão. O ex-cliente autorizou expressamente o depoimento. Ricardo',
      [
        'é obrigado a depor, pois a autorização do cliente afasta o sigilo profissional.',
        'pode recusar-se a depor sobre os fatos cobertos pelo sigilo, mesmo com a autorização do cliente.',
        'deve depor, mas apenas em audiência realizada em segredo de justiça.',
        'só pode se recusar a depor se o Conselho Seccional autorizar.',
      ],
      1,
      'É direito do advogado recusar-se a depor como testemunha sobre fato relacionado com pessoa de quem seja ou foi advogado, mesmo quando autorizado ou solicitado pelo constituinte, bem como sobre fato que constitua sigilo profissional.',
      'Art. 7º, XIX, do EAOAB',
    ],
    [
      'Durante uma audiência, a advogada Helena é acusada de ter praticado crime afiançável relacionado à sua atuação profissional naquele ato. Segundo o Estatuto da Advocacia,',
      [
        'ela pode ser presa em flagrante, desde que presente o delegado de polícia.',
        'ela não pode ser presa em flagrante por esse fato, pois, por motivo ligado ao exercício da profissão, só cabe flagrante em crime inafiançável.',
        'ela pode ser presa em flagrante, mas deve ser recolhida a sala de Estado-Maior.',
        'ela pode ser presa em flagrante, bastando a comunicação posterior à OAB em 48 horas.',
      ],
      1,
      'O advogado só pode ser preso em flagrante, por motivo de exercício da profissão, em caso de crime inafiançável, e com a presença de representante da OAB na lavratura do auto.',
      'Art. 7º, IV e § 3º, do EAOAB',
    ],
    [
      'Em 2026, o advogado Bruno teve honorários de sucumbência fixados em sentença. Seu cliente afirma que essa verba lhe pertence, para compensar as despesas do processo. Assinale a afirmativa correta.',
      [
        'Os honorários de sucumbência pertencem à parte vencedora.',
        'Os honorários pertencem ao advogado, têm natureza alimentar e a decisão que os fixa é título executivo.',
        'Os honorários pertencem ao advogado, mas só podem ser executados com a anuência do cliente.',
        'Os honorários são divididos igualmente entre advogado e cliente, salvo contrato em sentido diverso.',
      ],
      1,
      'Os honorários de sucumbência pertencem ao advogado, que pode executá-los autonomamente. A decisão judicial que os fixa é título executivo, e a Lei 15.472/2026 tornou expressa sua natureza alimentar.',
      'Arts. 22, 23 e 24 do EAOAB (redação da Lei 15.472/2026)',
    ],
    [
      'Carla é servidora efetiva de uma autarquia estadual, sem cargo de direção, e está regularmente inscrita na OAB. Sobre o exercício da advocacia por Carla, é correto afirmar que ela',
      [
        'não pode advogar em nenhuma hipótese, por incompatibilidade.',
        'está impedida de advogar contra a Fazenda Pública que a remunera ou à qual se vincula a autarquia.',
        'pode advogar livremente, inclusive contra o Estado.',
        'só pode advogar depois de se licenciar do cargo.',
      ],
      1,
      'Servidores da Administração direta, indireta e fundacional têm impedimento (proibição parcial): não podem advogar contra a Fazenda Pública que os remunere ou à qual se vincule a entidade empregadora.',
      'Art. 30, I, do EAOAB',
    ],
    [
      'A advogada Sofia precisa ajuizar com urgência uma medida para evitar o perecimento do direito de um cliente, mas ainda não tem a procuração. Segundo o Estatuto, ela',
      [
        'não pode postular sem procuração em nenhuma hipótese.',
        'pode atuar, afirmando a urgência, e deve apresentar a procuração em 15 dias, prorrogáveis por igual período.',
        'pode atuar, desde que junte a procuração em 5 dias, improrrogáveis.',
        'pode atuar, desde que preste caução.',
      ],
      1,
      'O advogado postula com procuração, mas, afirmando urgência, pode atuar sem ela, obrigando-se a apresentá-la em 15 dias, prorrogável por igual período.',
      'Art. 5º, § 1º, do EAOAB',
    ],
    [
      'Um escritório de advocacia pretende divulgar seus serviços em um outdoor na avenida principal da cidade e em comerciais de televisão. Segundo o Código de Ética e Disciplina,',
      [
        'é permitido, desde que o conteúdo seja sóbrio e informativo.',
        'é vedado, pois a publicidade não pode ser veiculada em rádio, cinema e televisão, nem em outdoors.',
        'é permitido na televisão e vedado no outdoor.',
        'é permitido mediante autorização prévia do Conselho Seccional.',
      ],
      1,
      'É vedada a publicidade por rádio, cinema e televisão e por meio de outdoors, painéis luminosos ou formas assemelhadas. A publicidade deve ser meramente informativa, discreta e sóbria.',
      'Art. 40, I e II, do CED',
    ],
    [
      'Lucas é estagiário regularmente inscrito na OAB. Sem a presença de advogado, Lucas pode',
      [
        'assinar contestação em ação de rito comum.',
        'fazer sustentação oral em tribunal.',
        'retirar e devolver autos em cartório, obter certidões e assinar petições de juntada de documentos.',
        'atuar sozinho em processos dos juizados especiais.',
      ],
      2,
      'Isoladamente, o estagiário só pode retirar e devolver autos em cartório (assinando a carga), obter certidões e assinar petições de juntada de documentos. Os demais atos exigem atuação em conjunto com advogado.',
      'Art. 29, § 1º, do Regulamento Geral',
    ],
  ],

  constitucional: [
    [
      'Foi apresentada no Congresso Nacional proposta de emenda constitucional que torna aberto (não secreto) o voto nas eleições gerais. Assinale a afirmativa correta.',
      [
        'A PEC pode ser aprovada por 3/5 dos votos, em dois turnos, em cada Casa.',
        'A PEC não pode ser objeto de deliberação, pois tende a abolir cláusula pétrea.',
        'A PEC depende de referendo popular para ser promulgada.',
        'A PEC só pode ser proposta pelo Presidente da República.',
      ],
      1,
      'O voto direto, secreto, universal e periódico é cláusula pétrea: proposta tendente a aboli-lo não pode sequer ser deliberada.',
      'Art. 60, § 4º, II, da CF',
    ],
    [
      'A Associação X, legalmente constituída há 8 meses, pretende impetrar mandado de segurança coletivo em favor de seus associados. Sobre o caso,',
      [
        'a associação pode impetrar, pois basta estar legalmente constituída.',
        'a associação não pode impetrar, pois a Constituição exige funcionamento há pelo menos 1 ano.',
        'a associação pode impetrar, se houver autorização expressa de todos os associados.',
        'apenas partidos políticos e sindicatos podem impetrar mandado de segurança coletivo.',
      ],
      1,
      'A associação precisa estar legalmente constituída e em funcionamento há pelo menos 1 ano. Não se exige autorização dos associados (Súmula 629 do STF).',
      'Art. 5º, LXX, b, da CF',
    ],
    [
      'O Governador do Estado Alfa ajuizou ADI contra lei federal que trata de tema sem qualquer relação com os interesses do Estado. O STF deve',
      [
        'conhecer da ação, pois o Governador é legitimado universal.',
        'não conhecer da ação, por ausência de pertinência temática, exigida do Governador.',
        'conhecer da ação apenas se houver anuência da Assembleia Legislativa.',
        'não conhecer da ação, pois o Governador não é legitimado para propor ADI.',
      ],
      1,
      'O Governador é legitimado especial: precisa demonstrar pertinência temática, ou seja, relação entre a norma impugnada e os interesses do Estado.',
      'Art. 103, V, da CF; jurisprudência do STF',
    ],
    [
      'Joana nasceu na Itália, filha de mãe brasileira que não estava a serviço do Brasil, e não foi registrada em repartição brasileira. Aos 25 anos, passa a residir no Brasil. Joana',
      [
        'torna-se brasileira naturalizada automaticamente.',
        'pode optar, a qualquer tempo, pela nacionalidade brasileira, tornando-se brasileira nata.',
        'não pode ser brasileira nata, pois não houve registro consular.',
        'só pode adquirir a nacionalidade brasileira após 15 anos de residência.',
      ],
      1,
      'São brasileiros natos os nascidos no estrangeiro de pai ou mãe brasileiros que venham a residir no Brasil e optem, a qualquer tempo, depois de atingida a maioridade, pela nacionalidade brasileira.',
      'Art. 12, I, c, da CF',
    ],
    [
      'O Presidente da República editou medida provisória alterando prazos do Código de Processo Civil, alegando relevância e urgência. Essa medida provisória é',
      [
        'válida, porque foram demonstradas relevância e urgência.',
        'inconstitucional, pois é vedada a edição de medida provisória sobre direito processual civil.',
        'válida, desde que convertida em lei em 120 dias.',
        'válida, pois só é vedada medida provisória sobre direito penal.',
      ],
      1,
      'É vedada a edição de medidas provisórias sobre direito penal, processual penal e processual civil, entre outras matérias.',
      'Art. 62, § 1º, I, b, da CF',
    ],
  ],

  civil: [
    [
      'Pedro, com 17 anos, não emancipado, celebrou sozinho contrato de compra e venda de uma motocicleta. Esse negócio jurídico é',
      [
        'nulo, pois Pedro é absolutamente incapaz.',
        'anulável, pois Pedro é relativamente incapaz e não foi assistido.',
        'válido, pois Pedro já tem mais de 16 anos.',
        'inexistente, por falta de manifestação de vontade.',
      ],
      1,
      'Os maiores de 16 e menores de 18 anos são relativamente incapazes. O negócio celebrado sem assistência é anulável.',
      'Arts. 4º, I, e 171, I, do CC',
    ],
    [
      'Para pagar a cirurgia de emergência do filho, Maria assinou contrato com um hospital assumindo obrigação excessivamente onerosa, e o hospital sabia da situação. O vício do negócio é',
      [
        'lesão.',
        'estado de perigo.',
        'coação.',
        'dolo.',
      ],
      1,
      'Há estado de perigo quando alguém, premido da necessidade de salvar a si ou a pessoa de sua família de grave dano conhecido pela outra parte, assume obrigação excessivamente onerosa.',
      'Art. 156 do CC',
    ],
    [
      'Carlos possui como seu, há 5 anos ininterruptos e sem oposição, um imóvel urbano de 200 m², onde mora com a família. Ele não é proprietário de outro imóvel. Carlos',
      [
        'precisa aguardar 10 anos para adquirir a propriedade.',
        'pode adquirir a propriedade por usucapião especial urbana.',
        'só pode adquirir a propriedade se tiver justo título.',
        'pode adquirir a propriedade por usucapião extraordinária.',
      ],
      1,
      'Usucapião especial urbana: área urbana de até 250 m², posse por 5 anos ininterruptos e sem oposição, para moradia, sem ser proprietário de outro imóvel.',
      'Art. 183 da CF; art. 1.240 do CC',
    ],
    [
      'Ana comprou de um particular uma geladeira usada, que lhe foi entregue no mesmo dia. Na primeira semana, percebeu um defeito que torna o bem impróprio ao uso. O prazo para Ana pedir a redibição é de',
      [
        '30 dias, contados da entrega efetiva.',
        '90 dias, contados da entrega efetiva.',
        '1 ano, contado da descoberta do vício.',
        '4 anos, contados da celebração do contrato.',
      ],
      0,
      'Em relação civil (entre particulares), o prazo para redibir é de 30 dias para bem móvel, contados da entrega efetiva. (Se fosse relação de consumo, valeria o prazo do CDC.)',
      'Art. 445 do CC',
    ],
    [
      'Roberto foi fiador em contrato de locação e se obrigou como devedor solidário. Cobrado pelo locador, quer que primeiro sejam executados os bens do locatário. Roberto',
      [
        'pode exigir o benefício de ordem em qualquer caso.',
        'não pode invocar o benefício de ordem, pois se obrigou como devedor solidário.',
        'pode invocar o benefício de ordem se o devedor tiver bens no mesmo município.',
        'só pode invocar o benefício de ordem se a fiança for onerosa.',
      ],
      1,
      'O benefício de ordem não aproveita ao fiador que se obrigou como principal pagador ou devedor solidário.',
      'Art. 828, II, do CC',
    ],
  ],

  'proc-civil': [
    [
      'O réu foi intimado de uma decisão em uma sexta-feira, com prazo de 15 dias para se manifestar. Segundo o CPC, esse prazo',
      [
        'é contado em dias corridos.',
        'é contado apenas em dias úteis.',
        'é contado em dias corridos, prorrogando-se o vencimento para o primeiro dia útil.',
        'é contado em dobro, por ser prazo de defesa.',
      ],
      1,
      'Na contagem de prazo processual em dias, computam-se somente os dias úteis.',
      'Art. 219 do CPC',
    ],
    [
      'O juiz proferiu decisão interlocutória que não está no rol do art. 1.015 do CPC, mas cujo reexame só no julgamento da apelação será inútil, por causa da urgência. Segundo o STJ,',
      [
        'cabe apenas impugnação em preliminar de apelação.',
        'cabe agravo de instrumento, pela taxatividade mitigada do rol do art. 1.015.',
        'cabe mandado de segurança, em qualquer caso.',
        'não cabe recurso algum.',
      ],
      1,
      'O STJ fixou que o rol do art. 1.015 é de taxatividade mitigada: admite-se agravo de instrumento quando houver urgência decorrente da inutilidade do julgamento da questão na apelação.',
      'STJ, Tema 988',
    ],
    [
      'Em tutela antecipada requerida em caráter antecedente, o juiz deferiu a medida e o réu não interpôs recurso. Nesse caso,',
      [
        'o processo segue normalmente, com aditamento da inicial.',
        'a tutela se torna estável e o processo é extinto, cabendo ação para revê-la em 2 anos.',
        'a decisão faz coisa julgada material.',
        'a tutela perde a eficácia em 30 dias.',
      ],
      1,
      'A tutela antecipada antecedente torna-se estável se não for interposto o respectivo recurso; o processo é extinto e qualquer parte pode ajuizar ação para revê-la em 2 anos. A estabilização não faz coisa julgada.',
      'Art. 304 do CPC',
    ],
    [
      'Em ação sobre direito indisponível, o réu, citado, não apresentou contestação. Nesse caso,',
      [
        'presumem-se verdadeiras as alegações de fato do autor.',
        'não se presumem verdadeiras as alegações de fato, porque o litígio versa sobre direito indisponível.',
        'o juiz deve extinguir o processo sem resolução do mérito.',
        'o autor só pode provar suas alegações por documentos.',
      ],
      1,
      'A revelia não produz o efeito de presunção de veracidade quando o litígio versar sobre direitos indisponíveis.',
      'Art. 345, II, do CPC',
    ],
    [
      'Intimado para cumprir sentença que o condenou a pagar quantia certa, o devedor não pagou nem apresentou justificativa no prazo de 15 dias. A consequência é',
      [
        'a incidência de multa de 10% e de honorários advocatícios de 10%.',
        'a incidência de multa de 20%, sem honorários.',
        'apenas a fixação de honorários de 10%.',
        'a decretação de prisão civil do devedor.',
      ],
      0,
      'Não ocorrendo o pagamento voluntário em 15 dias, o débito é acrescido de multa de 10% e de honorários de 10%.',
      'Art. 523, § 1º, do CPC',
    ],
  ],

  penal: [
    [
      'João quebrou a janela de uma casa para furtar objetos. Já dentro do imóvel, desistiu por vontade própria e foi embora sem levar nada. João responde',
      [
        'por tentativa de furto.',
        'apenas pelos atos já praticados, ou seja, pelo dano.',
        'por furto consumado.',
        'por nenhum crime.',
      ],
      1,
      'Na desistência voluntária, o agente não responde pela tentativa, mas apenas pelos atos já praticados, se típicos (aqui, o dano à janela).',
      'Art. 15 do CP',
    ],
    [
      'Após furtar uma bicicleta, sem violência ou grave ameaça, Tiago a devolveu voluntariamente à vítima, antes do recebimento da denúncia. Tiago terá direito',
      [
        'à extinção da punibilidade.',
        'à redução da pena de 1/3 a 2/3, pelo arrependimento posterior.',
        'apenas a uma atenuante genérica.',
        'ao perdão judicial.',
      ],
      1,
      'No arrependimento posterior (crime sem violência ou grave ameaça, reparação ou restituição voluntária até o recebimento da denúncia), a pena é reduzida de 1/3 a 2/3.',
      'Art. 16 do CP',
    ],
    [
      'Querendo matar seu desafeto, Lúcio apontou e disparou o gatilho de uma arma de brinquedo, sem qualquer potencial lesivo, acreditando que era uma arma verdadeira. Lúcio',
      [
        'responde por tentativa de homicídio.',
        'não responde por tentativa de homicídio, pois há crime impossível pela ineficácia absoluta do meio.',
        'responde por homicídio culposo.',
        'responde por ameaça qualificada.',
      ],
      1,
      'Não se pune a tentativa quando, por ineficácia absoluta do meio, é impossível consumar o crime.',
      'Art. 17 do CP',
    ],
    [
      'Marta, não reincidente e com circunstâncias judiciais favoráveis, foi condenada a 6 anos de reclusão. O regime inicial adequado é o',
      [
        'fechado, obrigatoriamente.',
        'semiaberto.',
        'aberto.',
        'fechado, por se tratar de reclusão.',
      ],
      1,
      'O condenado não reincidente cuja pena seja superior a 4 anos e não exceda 8 pode começar a cumpri-la no regime semiaberto.',
      'Art. 33, § 2º, b, do CP',
    ],
    [
      'Rafael praticou um crime quando tinha 20 anos de idade. Em relação à prescrição,',
      [
        'os prazos prescricionais são reduzidos pela metade.',
        'os prazos são aumentados de 1/3.',
        'a idade do agente não interfere na prescrição.',
        'os prazos só são reduzidos se ele tiver mais de 70 anos na data da sentença.',
      ],
      0,
      'São reduzidos de metade os prazos de prescrição quando o criminoso era, ao tempo do crime, menor de 21 anos.',
      'Art. 115 do CP',
    ],
  ],

  'proc-penal': [
    [
      'Bruna foi vítima de crime contra a honra, de ação penal privada, sem contexto de violência doméstica. Ela soube quem era o autor em 1º de março. O prazo para oferecer queixa-crime é de',
      [
        '6 meses, contados de 1º de março.',
        '6 meses, contados da data do fato.',
        '1 ano, contado de 1º de março.',
        '30 dias, contados do fim do inquérito.',
      ],
      0,
      'Em regra, o direito de queixa decai em 6 meses, contados do dia em que o ofendido vier a saber quem é o autor do crime.',
      'Art. 38 do CPP; art. 103 do CP',
    ],
    [
      'Em julho de 2026, Laura sofreu ameaça de seu ex-companheiro, em contexto de violência doméstica e familiar. O crime depende de representação. Após a Lei 15.438/2026, o prazo para Laura representar é de',
      [
        '6 meses, contados do fato.',
        '12 meses, contados do dia em que souber quem é o autor.',
        '30 dias, contados do registro da ocorrência.',
        '2 anos, contados do fato.',
      ],
      1,
      'A Lei 15.438/2026 ampliou de 6 para 12 meses o prazo decadencial de queixa e representação nos crimes praticados com violência doméstica e familiar contra a mulher.',
      'Lei 15.438/2026; art. 38 do CPP; art. 103 do CP',
    ],
    [
      'Durante a instrução, sem qualquer requerimento do MP ou representação da autoridade policial, o juiz decretou a prisão preventiva do réu, com base apenas na gravidade abstrata do crime. A decisão é',
      [
        'válida, pois o juiz pode decretar a preventiva de ofício durante o processo.',
        'ilegal, pois a preventiva não pode ser decretada de ofício nem fundada só na gravidade abstrata do delito.',
        'válida, desde que revista em 90 dias.',
        'ilegal apenas porque deveria ter sido decretada prisão temporária.',
      ],
      1,
      'Desde o Pacote Anticrime, a preventiva depende de requerimento ou representação. A Lei 15.272/2025 também vedou expressamente a preventiva fundada apenas na gravidade abstrata do crime.',
      'Arts. 311 e 312 do CPP',
    ],
    [
      'O réu foi pronunciado por homicídio qualificado. A defesa quer recorrer dessa decisão. O recurso cabível é',
      [
        'apelação, em 5 dias.',
        'recurso em sentido estrito, em 5 dias.',
        'agravo em execução.',
        'embargos infringentes.',
      ],
      1,
      'Contra a decisão de pronúncia cabe recurso em sentido estrito, no prazo de 5 dias. Contra impronúncia e absolvição sumária, cabe apelação.',
      'Arts. 581, IV, e 586 do CPP',
    ],
    [
      'Felipe, não reincidente, confessou formal e circunstanciadamente um furto simples (pena de 1 a 4 anos), sem violência ou grave ameaça. Quanto ao acordo de não persecução penal,',
      [
        'é incabível, pois a pena máxima é de 4 anos.',
        'é cabível, se presentes os demais requisitos, pois o crime não tem violência e a pena mínima é inferior a 4 anos.',
        'é incabível, pois exige pena máxima inferior a 2 anos.',
        'só é cabível depois do recebimento da denúncia.',
      ],
      1,
      'O ANPP exige confissão, infração sem violência ou grave ameaça e pena mínima inferior a 4 anos, além de não ser caso de arquivamento.',
      'Art. 28-A do CPP',
    ],
  ],

  trabalho: [
    [
      'Rita trabalha 8 horas por dia e tem apenas 30 minutos de intervalo para refeição, sem norma coletiva que autorize a redução. Após a Reforma Trabalhista, ela tem direito a',
      [
        'uma hora inteira com adicional de 50%, de natureza salarial.',
        'apenas os 30 minutos suprimidos, com acréscimo de 50%, de natureza indenizatória.',
        'nenhuma parcela, pois o intervalo pode ser livremente reduzido.',
        'os 30 minutos suprimidos, sem adicional.',
      ],
      1,
      'A não concessão ou concessão parcial do intervalo implica o pagamento, de natureza indenizatória, apenas do período suprimido, com acréscimo de 50%.',
      'Art. 71, § 4º, da CLT',
    ],
    [
      'Luana foi dispensada sem justa causa e, dias depois, descobriu que já estava grávida na data da dispensa. O empregador não sabia da gravidez. Luana',
      [
        'não tem direito à estabilidade, pois o empregador não sabia da gravidez.',
        'tem direito à estabilidade, pois o desconhecimento do empregador não afasta o direito.',
        'só tem direito à estabilidade se tiver comunicado a gravidez em 30 dias.',
        'só tem direito à estabilidade se o contrato for por prazo indeterminado.',
      ],
      1,
      'O desconhecimento do estado gravídico pelo empregador não afasta o direito à estabilidade, que vai da confirmação da gravidez até 5 meses após o parto.',
      'Art. 10, II, b, do ADCT; Súmula 244 do TST',
    ],
    [
      'Jorge trabalhou 5 anos completos na mesma empresa e foi dispensado sem justa causa. O aviso prévio dele será de',
      [
        '30 dias.',
        '45 dias.',
        '60 dias.',
        '90 dias.',
      ],
      1,
      'O aviso prévio é de 30 dias, acrescido de 3 dias por ano de serviço: 30 + (5 × 3) = 45 dias.',
      'Lei 12.506/2011',
    ],
    [
      'Empregado e empregador decidiram encerrar o contrato de trabalho por acordo, na forma do art. 484-A da CLT. Nesse caso, o empregado',
      [
        'recebe todas as verbas integralmente e pode sacar 100% do FGTS.',
        'recebe metade da indenização sobre o FGTS (20%), pode sacar até 80% do FGTS e não recebe seguro-desemprego.',
        'não recebe a indenização sobre o FGTS, mas tem direito a seguro-desemprego.',
        'recebe a indenização de 40% sobre o FGTS e seguro-desemprego.',
      ],
      1,
      'No distrato, são devidos pela metade o aviso prévio indenizado e a indenização do FGTS (20%); o empregado saca até 80% do FGTS e não tem direito ao seguro-desemprego.',
      'Art. 484-A da CLT',
    ],
  ],

  'proc-trabalho': [
    [
      'A sentença de uma reclamação trabalhista foi publicada. O prazo para interpor recurso ordinário é de',
      [
        '15 dias úteis.',
        '8 dias úteis.',
        '5 dias úteis.',
        '10 dias corridos.',
      ],
      1,
      'Os recursos trabalhistas têm prazo de 8 dias, contados em dias úteis desde a Reforma Trabalhista.',
      'Art. 895 da CLT; art. 6º da Lei 5.584/70; art. 775 da CLT',
    ],
    [
      'Uma microempresa condenada em reclamação trabalhista quer interpor recurso ordinário. Quanto ao depósito recursal, a microempresa',
      [
        'está isenta.',
        'deve recolher o depósito pela metade.',
        'deve recolher o depósito em dobro.',
        'deve recolher o depósito integral.',
      ],
      1,
      'O depósito recursal é reduzido pela metade para microempresas, empresas de pequeno porte, MEI, empregadores domésticos e entidades sem fins lucrativos.',
      'Art. 899, § 9º, da CLT',
    ],
    [
      'Na audiência de uma reclamação trabalhista, o reclamado não compareceu, mas seu advogado estava presente com a contestação e documentos. O juiz deve',
      [
        'aplicar a revelia, desconsiderando a contestação.',
        'aceitar a contestação e os documentos apresentados pelo advogado.',
        'arquivar a reclamação.',
        'adiar obrigatoriamente a audiência.',
      ],
      1,
      'Ainda que ausente o reclamado, presente o advogado na audiência, serão aceitos a contestação e os documentos eventualmente apresentados.',
      'Art. 844, § 5º, da CLT',
    ],
    [
      'Em reclamação trabalhista pelo procedimento sumaríssimo, cada parte pode levar no máximo',
      [
        '2 testemunhas.',
        '3 testemunhas.',
        '6 testemunhas.',
        '1 testemunha.',
      ],
      0,
      'No sumaríssimo, as testemunhas são até 2 por parte. No ordinário, até 3 (e até 6 no inquérito para apuração de falta grave).',
      'Arts. 821 e 852-H, § 2º, da CLT',
    ],
  ],

  administrativo: [
    [
      'Em 2019, um ato administrativo ilegal concedeu uma gratificação a um servidor, que agiu de boa-fé. Em 2026, a Administração percebeu o erro. Ela',
      [
        'pode anular o ato a qualquer tempo, pois ato ilegal não gera direito.',
        'não pode mais anular o ato, pois decaiu o direito após 5 anos.',
        'pode revogar o ato, com efeitos retroativos.',
        'deve pedir ao Judiciário a anulação do ato.',
      ],
      1,
      'O direito da Administração de anular atos dos quais decorram efeitos favoráveis aos destinatários decai em 5 anos, salvo comprovada má-fé.',
      'Art. 54 da Lei 9.784/99',
    ],
    [
      'Uma viatura da polícia estadual colidiu com o carro de Lia, causando danos. Lia quer ajuizar ação de indenização diretamente contra o policial que dirigia. Segundo o STF,',
      [
        'Lia pode escolher processar o Estado, o policial ou ambos.',
        'Lia deve processar o Estado, que tem direito de regresso contra o policial se ele agiu com dolo ou culpa.',
        'Lia deve processar o policial, que responde objetivamente.',
        'Lia só pode processar o Estado se provar a culpa do policial.',
      ],
      1,
      'A ação deve ser ajuizada contra o Estado (responsabilidade objetiva), e não contra o agente, assegurado o direito de regresso em caso de dolo ou culpa (Tema 940 do STF).',
      'Art. 37, § 6º, da CF; STF, Tema 940',
    ],
    [
      'O Município Beta quer contratar uma obra usando a modalidade convite, com base na Lei 14.133/2021. Essa escolha é',
      [
        'válida, para obras de pequeno valor.',
        'inválida, pois a lei prevê apenas pregão, concorrência, concurso, leilão e diálogo competitivo.',
        'válida, se houver pelo menos 3 convidados.',
        'inválida, pois obras só podem ser contratadas por pregão.',
      ],
      1,
      'A Lei 14.133/2021 extinguiu o convite e a tomada de preços. As modalidades são pregão, concorrência, concurso, leilão e diálogo competitivo.',
      'Art. 28 da Lei 14.133/2021',
    ],
    [
      'Por negligência, sem qualquer intenção, um servidor causou prejuízo ao erário. Após a Lei 14.230/2021, essa conduta',
      [
        'configura improbidade administrativa culposa.',
        'não configura improbidade, que exige dolo, sem prejuízo da responsabilidade civil e administrativa.',
        'configura improbidade, se o prejuízo for superior a 100 salários mínimos.',
        'configura crime de responsabilidade.',
      ],
      1,
      'Após a Lei 14.230/2021, todas as modalidades de improbidade exigem dolo. A conduta culposa pode gerar outras responsabilidades, mas não improbidade.',
      'Art. 1º, §§ 1º a 3º, da Lei 8.429/92',
    ],
  ],

  tributario: [
    [
      'Uma lei federal que aumentou a alíquota do IPI foi publicada em 15 de dezembro. A nova alíquota pode ser cobrada',
      [
        'imediatamente, pois o IPI é exceção às anterioridades.',
        'a partir de 1º de janeiro do ano seguinte.',
        'após 90 dias da publicação.',
        'só no segundo exercício seguinte.',
      ],
      2,
      'O IPI é exceção à anterioridade anual, mas deve respeitar a noventena: só pode ser cobrado após 90 dias da publicação da lei.',
      'Art. 150, III, c, e § 1º, da CF',
    ],
    [
      'O Município Gama pretende cobrar IPTU sobre imóvel de uma autarquia federal, usado em suas finalidades essenciais. A cobrança é',
      [
        'válida, pois a imunidade recíproca não alcança autarquias.',
        'indevida, pois a imunidade recíproca se estende às autarquias quanto às suas finalidades essenciais.',
        'válida, se a autarquia cobrar tarifas.',
        'indevida, pois autarquias são isentas de todos os tributos.',
      ],
      1,
      'A imunidade recíproca se estende às autarquias e fundações públicas quanto ao patrimônio, renda e serviços vinculados a suas finalidades essenciais. Vale só para impostos.',
      'Art. 150, VI, a, e § 2º, da CF',
    ],
    [
      'A empresa X obteve liminar em mandado de segurança questionando um tributo. Em relação ao crédito tributário, a liminar',
      [
        'extingue o crédito.',
        'suspende a exigibilidade do crédito.',
        'exclui o crédito.',
        'não produz efeito até o trânsito em julgado.',
      ],
      1,
      'A concessão de medida liminar em mandado de segurança é causa de suspensão da exigibilidade do crédito tributário.',
      'Art. 151, IV, do CTN',
    ],
    [
      'A empresa Delta deixou de pagar ICMS, sem fraude, e continua funcionando regularmente. O Fisco quer redirecionar a execução fiscal ao sócio-administrador. Segundo o STJ,',
      [
        'o redirecionamento é possível, pois o mero inadimplemento gera responsabilidade do sócio.',
        'o redirecionamento não é possível, pois o simples inadimplemento não gera, por si só, responsabilidade do sócio-gerente.',
        'o redirecionamento é possível se o sócio tiver mais de 50% das quotas.',
        'o redirecionamento é sempre vedado.',
      ],
      1,
      'O inadimplemento da obrigação tributária pela sociedade não gera, por si só, a responsabilidade solidária do sócio-gerente (Súmula 430 do STJ). A dissolução irregular, sim, autoriza o redirecionamento (Súmula 435).',
      'Art. 135, III, do CTN; Súmulas 430 e 435 do STJ',
    ],
  ],

  empresarial: [
    [
      'Dr. Henrique é médico e atende sozinho em seu consultório, com uma secretária, sem organização empresarial. Quanto à sua qualificação, Henrique',
      [
        'é empresário individual, pois exerce atividade econômica.',
        'não é empresário, pois exerce profissão intelectual que não constitui elemento de empresa.',
        'é empresário, pois tem empregado.',
        'é empresário rural.',
      ],
      1,
      'Não se considera empresário quem exerce profissão intelectual, de natureza científica, literária ou artística, ainda que com auxiliares, salvo se constituir elemento de empresa.',
      'Art. 966, parágrafo único, do CC',
    ],
    [
      'A sociedade Ômega, que exerce regularmente suas atividades há 1 ano e meio, pediu recuperação judicial. O pedido',
      [
        'deve ser deferido, pois a empresa está em crise.',
        'não preenche requisito legal, pois exige-se exercício regular da atividade há mais de 2 anos.',
        'deve ser convertido automaticamente em falência.',
        'deve ser deferido se a empresa tiver mais de 10 empregados.',
      ],
      1,
      'Para pedir recuperação judicial, o devedor deve exercer regularmente suas atividades há mais de 2 anos, entre outros requisitos.',
      'Art. 48 da Lei 11.101/2005',
    ],
    [
      'Na falência da sociedade Sigma, há um crédito trabalhista de 100 salários mínimos e um crédito com garantia real. Na classificação dos créditos concursais,',
      [
        'o crédito com garantia real é pago antes do trabalhista.',
        'o crédito trabalhista, até 150 salários mínimos, é pago antes do crédito com garantia real.',
        'ambos são pagos proporcionalmente, em rateio.',
        'o crédito trabalhista é pago depois dos créditos tributários.',
      ],
      1,
      'Os créditos trabalhistas, até 150 salários mínimos por credor, e os de acidente de trabalho vêm em primeiro lugar entre os concursais, antes dos créditos com garantia real.',
      'Art. 83 da Lei 11.101/2005',
    ],
  ],

  humanos: [
    [
      'Um tratado internacional de direitos humanos foi aprovado pelo Congresso Nacional por maioria simples, em turno único, e ratificado pelo Brasil. Segundo o STF, esse tratado tem status',
      [
        'de emenda constitucional.',
        'supralegal.',
        'de lei ordinária.',
        'de lei complementar.',
      ],
      1,
      'Só os tratados de direitos humanos aprovados por 3/5, em 2 turnos, em cada Casa equivalem a emendas. Os demais têm status supralegal (RE 466.343).',
      'Art. 5º, § 3º, da CF; STF, RE 466.343',
    ],
    [
      'Mário sofreu grave violação de direitos humanos e esgotou os recursos internos no Brasil. Ele quer levar seu caso diretamente à Corte Interamericana de Direitos Humanos. Mário',
      [
        'pode ajuizar ação diretamente na Corte.',
        'não pode acessar a Corte diretamente, devendo apresentar petição à Comissão Interamericana.',
        'deve pedir ao STF que encaminhe o caso à Corte.',
        'pode ajuizar ação na Corte, desde que representado pela Defensoria.',
      ],
      1,
      'Somente os Estados-partes e a Comissão podem submeter casos à Corte. O indivíduo apresenta petição à Comissão Interamericana.',
      'Arts. 44 e 61 da Convenção Americana',
    ],
  ],

  eca: [
    [
      'Um adolescente de 15 anos recebeu medida de internação por ato infracional cometido com violência. Quanto à medida, é correto afirmar que',
      [
        'pode durar até 5 anos.',
        'não pode exceder 3 anos e deve ser reavaliada, no máximo, a cada 6 meses.',
        'deve ser reavaliada a cada 2 anos.',
        'termina obrigatoriamente quando ele completar 18 anos.',
      ],
      1,
      'A internação não pode exceder 3 anos, deve ser reavaliada no máximo a cada 6 meses e a liberação é compulsória aos 21 anos.',
      'Art. 121, §§ 2º, 3º e 5º, do ECA',
    ],
    [
      'Uma criança de 11 anos praticou conduta descrita como furto. A ela podem ser aplicadas',
      [
        'medidas socioeducativas, inclusive internação.',
        'apenas medidas de proteção.',
        'advertência e liberdade assistida.',
        'as penas do Código Penal, reduzidas.',
      ],
      1,
      'Ao ato infracional praticado por criança (até 12 anos incompletos) correspondem apenas as medidas de proteção do art. 101.',
      'Art. 105 do ECA',
    ],
  ],

  consumidor: [
    [
      'Gustavo comprou um celular pelo site de uma loja e, ao recebê-lo, desistiu da compra no quinto dia, sem apontar defeito. Gustavo',
      [
        'não pode desistir, pois o produto não tem vício.',
        'pode exercer o direito de arrependimento, com devolução imediata dos valores pagos.',
        'pode desistir, mas deve pagar multa de 10%.',
        'só pode trocar o produto por outro da mesma loja.',
      ],
      1,
      'O consumidor pode desistir em 7 dias, contados do recebimento, quando a contratação ocorrer fora do estabelecimento comercial, como pela internet.',
      'Art. 49 do CDC',
    ],
    [
      'Uma consumidora comprou uma geladeira nova em uma loja e notou, de imediato, um amassado aparente na porta. O prazo para reclamar desse vício é de',
      [
        '30 dias.',
        '90 dias.',
        '5 anos.',
        '1 ano.',
      ],
      1,
      'Para vício aparente em produto durável, o prazo decadencial para reclamar é de 90 dias, contados da entrega.',
      'Art. 26, II, do CDC',
    ],
  ],

  ambiental: [
    [
      'Lúcia comprou uma fazenda cuja área de preservação permanente havia sido desmatada pelo antigo dono. Quanto à obrigação de recompor a área,',
      [
        'só o antigo proprietário responde, pois foi quem causou o dano.',
        'Lúcia pode ser cobrada, pois a obrigação ambiental é propter rem.',
        'Lúcia só responde se tiver agido com culpa.',
        'ninguém responde, pois o dano é anterior à compra.',
      ],
      1,
      'As obrigações ambientais têm natureza propter rem e podem ser cobradas do proprietário ou possuidor atual e/ou dos anteriores, à escolha do credor.',
      'Súmula 623 do STJ',
    ],
    [
      'O MP ajuizou ação civil pública para reparar dano ambiental ocorrido há 30 anos. Quanto à prescrição,',
      [
        'a pretensão está prescrita, pelo prazo geral de 10 anos.',
        'a pretensão de reparação civil de dano ambiental é imprescritível.',
        'a pretensão está prescrita, pelo prazo de 5 anos da ação civil pública.',
        'a pretensão só não prescreve se o dano ainda persistir.',
      ],
      1,
      'É imprescritível a pretensão de reparação civil de dano ambiental (STF, Tema 999).',
      'STF, Tema 999',
    ],
  ],

  internacional: [
    [
      'Uma sentença condenatória de pagamento proferida por tribunal da França precisa ser executada no Brasil. Para isso, ela deve ser homologada pelo',
      [
        'STF.',
        'STJ.',
        'juiz federal do domicílio do devedor.',
        'Ministério das Relações Exteriores.',
      ],
      1,
      'Compete ao STJ homologar sentenças estrangeiras e conceder exequatur a cartas rogatórias. A execução posterior cabe à Justiça Federal.',
      'Art. 105, I, i, e art. 109, X, da CF',
    ],
    [
      'Hans, de nacionalidade alemã, é domiciliado no Brasil há 10 anos. Para definir sua capacidade civil, aplica-se a lei',
      [
        'alemã, por ser a lei de sua nacionalidade.',
        'brasileira, por ser a lei de seu domicílio.',
        'do país onde ele celebrar o negócio.',
        'que for mais favorável a ele.',
      ],
      1,
      'A LINDB adota o critério do domicílio: a lei do país em que a pessoa é domiciliada rege a personalidade, o nome, a capacidade e os direitos de família.',
      'Art. 7º da LINDB',
    ],
  ],

  filosofia: [
    [
      'Segundo Ronald Dworkin, a diferença entre regras e princípios está em que',
      [
        'as regras têm dimensão de peso, e os princípios se aplicam na forma do tudo ou nada.',
        'as regras se aplicam na forma do tudo ou nada, e os princípios têm dimensão de peso.',
        'apenas as regras são normas jurídicas.',
        'os princípios só valem se positivados.',
      ],
      1,
      'Para Dworkin, regras são aplicadas no modo "tudo ou nada"; princípios têm dimensão de peso ou importância, que só aparece no caso concreto.',
      'Ronald Dworkin, Levando os Direitos a Sério',
    ],
    [
      'Na Teoria Pura do Direito, de Hans Kelsen, a norma fundamental (Grundnorm) é',
      [
        'a Constituição escrita do Estado.',
        'um pressuposto lógico-transcendental que fundamenta a validade de todo o ordenamento.',
        'o direito natural que limita o legislador.',
        'a vontade do povo expressa em plebiscito.',
      ],
      1,
      'A norma fundamental não é posta, mas pressuposta: é a condição lógico-transcendental que dá validade à primeira Constituição e, a partir dela, a todo o ordenamento.',
      'Hans Kelsen, Teoria Pura do Direito',
    ],
  ],

  eleitoral: [
    [
      'O Prefeito do Município Alfa, no meio do segundo mandato, pretende se candidatar a Deputado Federal. Ele deve',
      [
        'renunciar ao mandato até 6 meses antes do pleito.',
        'apenas se licenciar 3 meses antes do pleito.',
        'renunciar até 1 ano antes do pleito.',
        'permanecer no cargo, pois não há exigência de afastamento.',
      ],
      0,
      'Para concorrer a outros cargos, os chefes do Executivo devem renunciar aos mandatos até 6 meses antes do pleito.',
      'Art. 14, § 6º, da CF',
    ],
    [
      'Lei que alterou regras do processo eleitoral foi publicada 8 meses antes da eleição. Segundo a Constituição, essa lei',
      [
        'entra em vigor e se aplica a essa eleição.',
        'entra em vigor na publicação, mas não se aplica à eleição que ocorra até 1 ano da sua vigência.',
        'só entra em vigor após 1 ano.',
        'é inconstitucional, por ter sido publicada em ano eleitoral.',
      ],
      1,
      'Princípio da anualidade: a lei que altera o processo eleitoral entra em vigor na publicação, mas não se aplica à eleição que ocorra até 1 ano da data de sua vigência.',
      'Art. 16 da CF',
    ],
  ],

  financeiro: [
    [
      'Diante de uma calamidade pública causada por enchentes, a União precisa abrir crédito para despesas urgentes e imprevisíveis. Trata-se de crédito',
      [
        'suplementar, aberto por decreto sem autorização legislativa.',
        'extraordinário, que pode ser aberto por medida provisória.',
        'especial, que depende de lei prévia.',
        'por antecipação de receita orçamentária.',
      ],
      1,
      'O crédito extraordinário atende despesas imprevisíveis e urgentes (guerra, comoção interna, calamidade) e, na União, é aberto por medida provisória.',
      'Art. 167, § 3º, c/c art. 62 da CF',
    ],
    [
      'Segundo a Lei de Responsabilidade Fiscal, a despesa total com pessoal de um Estado não pode exceder',
      [
        '50% da receita corrente líquida.',
        '60% da receita corrente líquida.',
        '54% da receita corrente líquida.',
        '70% da receita corrente líquida.',
      ],
      1,
      'Os limites são de 50% da receita corrente líquida para a União e 60% para Estados e Municípios.',
      'Art. 19 da LC 101/2000',
    ],
  ],

  previdenciario: [
    [
      'Renan, segurado empregado com apenas 3 contribuições mensais, sofreu um acidente de trânsito fora do trabalho e ficou temporariamente incapaz. Quanto ao auxílio por incapacidade temporária,',
      [
        'Renan não tem direito, pois a carência é de 12 contribuições.',
        'Renan tem direito, pois a carência é dispensada em caso de acidente de qualquer natureza.',
        'Renan só terá direito se o acidente for de trabalho.',
        'Renan tem direito, mas no valor de meio salário mínimo.',
      ],
      1,
      'A carência de 12 contribuições é dispensada nos casos de acidente de qualquer natureza ou causa, não apenas acidente do trabalho.',
      'Art. 26, II, da Lei 8.213/91',
    ],
    [
      'Clara, segurada do RGPS com 8 meses de contribuição, faleceu. Seu companheiro requereu pensão por morte. Quanto à carência,',
      [
        'é exigida carência de 12 contribuições.',
        'a pensão por morte independe de carência, bastando a qualidade de segurada.',
        'é exigida carência de 18 contribuições.',
        'é exigida carência de 10 contribuições.',
      ],
      1,
      'A pensão por morte independe de carência. (A duração do benefício para o cônjuge ou companheiro, porém, depende de 18 contribuições e 2 anos de união; sem isso, dura 4 meses.)',
      'Art. 26, I, e art. 77, § 2º, V, b, da Lei 8.213/91',
    ],
  ],
};

export const AUTORAIS: Questao[] = Object.entries(bruto).flatMap(([d, lista]) =>
  lista.map(([enunciado, alternativas, correta, explicacao, ref], i) => ({
    id: `q-${d}-${String(i + 1).padStart(2, '0')}`,
    d,
    enunciado,
    alternativas,
    correta,
    explicacao,
    ref,
  })),
);

export { OFICIAIS };
export const QUESTOES: Questao[] = [...OFICIAIS, ...AUTORAIS];

export type Origem = 'todas' | 'fgv' | 'autorais';
export function porOrigem(lista: Questao[], origem: Origem) {
  if (origem === 'fgv') return lista.filter((q) => q.exame);
  if (origem === 'autorais') return lista.filter((q) => !q.exame);
  return lista;
}
