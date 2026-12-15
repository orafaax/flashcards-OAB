export interface Card {
  id: string;
  /** id da disciplina */
  d: string;
  /** frente: pergunta */
  q: string;
  /** verso: resposta */
  a: string;
  /** base legal ou fonte */
  ref?: string;
}

// O id de cada card é gerado pela posição na lista (ex.: "etica-03") e o progresso
// é guardado por esse id. Para adicionar cards, coloque-os SEMPRE no fim da lista
// da disciplina; não apague nem reordene os existentes (corrija o texto no lugar).
const bruto: Record<string, [q: string, a: string, ref?: string][]> = {
  etica: [
    [
      'Quais são os requisitos para a inscrição como advogado?',
      'Capacidade civil; diploma de graduação em Direito; título de eleitor e quitação do serviço militar (se brasileiro); aprovação no Exame de Ordem; não exercer atividade incompatível; idoneidade moral; e prestar compromisso perante o Conselho.',
      'Art. 8º do EAOAB (Lei 8.906/94)',
    ],
    [
      'Quais são as sanções disciplinares previstas no Estatuto da OAB?',
      'Censura, suspensão, exclusão e multa. A multa é sempre cumulada com censura ou suspensão, quando houver circunstâncias agravantes.',
      'Arts. 35 e 39 do EAOAB',
    ],
    [
      'Qual o prazo da suspensão disciplinar e quando ela pode durar mais?',
      'De 30 dias a 12 meses. Dura até a quitação integral da dívida quando a infração for não prestar contas ou não pagar as contribuições à OAB, e até nova aprovação em provas de habilitação no caso de inépcia profissional.',
      'Art. 37, §§ 1º a 3º, do EAOAB',
    ],
    [
      'Quando cabe a pena de exclusão e qual quórum é exigido?',
      'Na aplicação de 3 suspensões, na falsa prova de requisito para inscrição, na inidoneidade moral e na prática de crime infamante. Exige manifestação favorável de 2/3 dos membros do Conselho Seccional competente.',
      'Arts. 34, XXVI a XXVIII, e 38 do EAOAB',
    ],
    [
      'Qual o prazo de prescrição da pretensão punitiva disciplinar? E a prescrição intercorrente?',
      'Prescreve em 5 anos, contados da constatação oficial do fato. Há prescrição intercorrente se o processo ficar paralisado por mais de 3 anos, pendente de despacho ou julgamento.',
      'Art. 43 do EAOAB',
    ],
    [
      'Qual a diferença entre incompatibilidade e impedimento?',
      'Incompatibilidade é a proibição total de advogar (art. 28). Impedimento é a proibição parcial, só em certas causas, como o servidor público contra a Fazenda que o remunera (art. 30).',
      'Arts. 27, 28 e 30 do EAOAB',
    ],
    [
      'Depois de renunciar ao mandato, por quanto tempo o advogado continua representando o cliente?',
      'Pelos 10 dias seguintes à notificação da renúncia, salvo se for substituído antes. A renúncia deve ser feita sem mencionar o motivo.',
      'Art. 5º, § 3º, do EAOAB; art. 16 do CED',
    ],
    [
      'O advogado pode atuar sem procuração?',
      'Sim, afirmando urgência. Ele deve apresentar a procuração em 15 dias, prorrogáveis por igual período.',
      'Art. 5º, § 1º, do EAOAB',
    ],
    [
      'A quem pertencem os honorários de sucumbência? Qual a natureza do contrato escrito de honorários?',
      'Pertencem ao advogado. O contrato escrito que estipula honorários é título executivo extrajudicial, e a ação de cobrança prescreve em 5 anos.',
      'Arts. 23, 24 e 25 do EAOAB',
    ],
    [
      'O advogado pode ser obrigado a depor sobre fato coberto pelo sigilo profissional se o cliente autorizar?',
      'Não. Ele pode se recusar a depor sobre fato que constitua sigilo profissional, mesmo quando autorizado ou solicitado pelo próprio constituinte.',
      'Art. 7º, XIX, do EAOAB',
    ],
    [
      'Em que condições o advogado pode ser preso em flagrante por ato ligado à profissão?',
      'Só em caso de crime inafiançável, e com a presença de representante da OAB (sob pena de nulidade do auto).',
      'Art. 7º, IV e § 3º, do EAOAB',
    ],
    [
      'Quais são os requisitos para a busca e apreensão no escritório de advocacia?',
      'Decisão motivada de autoridade judiciária, indícios de autoria e materialidade de crime pelo advogado, mandado específico e pormenorizado, e cumprimento na presença de representante da OAB. É vedado usar documentos de clientes, salvo se também investigados.',
      'Art. 7º, II e § 6º, do EAOAB',
    ],
    [
      'Quais restrições o advogado tem para integrar sociedades de advogados?',
      'Não pode integrar mais de uma sociedade de advogados, constituir mais de uma sociedade unipessoal, nem integrar ao mesmo tempo sociedade e unipessoal com sede ou filial na base territorial do mesmo Conselho Seccional.',
      'Art. 15, § 4º, do EAOAB',
    ],
    [
      'Quais atos o estagiário inscrito pode praticar sozinho?',
      'Retirar e devolver autos em cartório (assinando a carga), obter certidões de peças ou autos e assinar petições de juntada de documentos. Os demais atos, só em conjunto com advogado e sob a responsabilidade dele.',
      'Art. 29 do Regulamento Geral; art. 3º, § 2º, do EAOAB',
    ],
    [
      'Qual o prazo para recursos e manifestações nos processos da OAB? Os recursos têm efeito suspensivo?',
      'Prazo de 15 dias. Em regra, têm efeito suspensivo, exceto em matéria de eleições, suspensão preventiva e cancelamento de inscrição obtida com prova falsa.',
      'Arts. 69 e 77 do EAOAB',
    ],
    [
      'Quem é competente para punir o advogado e qual a regra de publicidade do processo disciplinar?',
      'O Conselho Seccional em cuja base territorial a infração ocorreu, salvo se cometida perante o Conselho Federal. O processo é sigiloso até o seu término.',
      'Arts. 70 e 72, § 2º, do EAOAB',
    ],
    [
      'Quando o advogado pode pedir reabilitação?',
      'Um ano após o cumprimento da sanção, com provas efetivas de bom comportamento. Se a sanção decorreu de crime, depende também da reabilitação criminal.',
      'Art. 41 do EAOAB',
    ],
    [
      'O advogado pode aceitar procuração de quem já tem advogado constituído?',
      'Não sem o prévio conhecimento do colega, salvo por motivo plenamente justificável ou para adotar medidas judiciais urgentes e inadiáveis.',
      'Art. 14 do Código de Ética e Disciplina',
    ],
    [
      'Qual o princípio que rege a publicidade na advocacia?',
      'Caráter meramente informativo, com discrição e sobriedade. Não pode configurar captação de clientela nem mercantilização da profissão. É vedada, por exemplo, em rádio, cinema e televisão, outdoors e inscrições em muros.',
      'Arts. 39 e 40 do CED; Provimento 205/2021',
    ],
  ],

  constitucional: [
    [
      'Quais são as cláusulas pétreas?',
      'A forma federativa de Estado; o voto direto, secreto, universal e periódico; a separação dos Poderes; e os direitos e garantias individuais.',
      'Art. 60, § 4º, da CF',
    ],
    [
      'Quem pode propor emenda constitucional e qual o rito de aprovação?',
      'Proposta: 1/3 dos membros da Câmara ou do Senado, o Presidente da República, ou mais da metade das Assembleias Legislativas (cada uma por maioria relativa). Aprovação: 2 turnos em cada Casa, com 3/5 dos votos.',
      'Art. 60, I a III e § 2º, da CF',
    ],
    [
      'Em quais situações a Constituição não pode ser emendada?',
      'Na vigência de intervenção federal, estado de defesa ou estado de sítio (limitação circunstancial).',
      'Art. 60, § 1º, da CF',
    ],
    [
      'Quem são os legitimados para propor ADI e ADC? Quais precisam demonstrar pertinência temática?',
      'Presidente da República; Mesas do Senado, da Câmara e de Assembleia Legislativa/Câmara Legislativa do DF; Governador de Estado/DF; PGR; Conselho Federal da OAB; partido com representação no Congresso; confederação sindical ou entidade de classe nacional. Pertinência temática: Mesa de Assembleia, Governador, confederação sindical e entidade de classe.',
      'Art. 103 da CF',
    ],
    [
      'Quem pode impetrar mandado de segurança coletivo?',
      'Partido político com representação no Congresso Nacional; e organização sindical, entidade de classe ou associação legalmente constituída e em funcionamento há pelo menos 1 ano, em defesa dos interesses de seus membros.',
      'Art. 5º, LXX, da CF',
    ],
    [
      'Quando cabe mandado de injunção?',
      'Sempre que a falta de norma regulamentadora tornar inviável o exercício de direitos e liberdades constitucionais e das prerrogativas inerentes à nacionalidade, à soberania e à cidadania.',
      'Art. 5º, LXXI, da CF',
    ],
    [
      'Para que serve o habeas data?',
      'Para assegurar o conhecimento de informações relativas à pessoa do impetrante em registros de entidades governamentais ou de caráter público, e para retificar dados.',
      'Art. 5º, LXXII, da CF',
    ],
    [
      'Quem é brasileiro nato?',
      'Os nascidos no Brasil (ainda que de pais estrangeiros, desde que estes não estejam a serviço de seu país); os nascidos no estrangeiro de pai ou mãe brasileiros a serviço do Brasil; e os nascidos no estrangeiro de pai ou mãe brasileiros registrados em repartição brasileira, ou que venham residir no Brasil e optem, após a maioridade, pela nacionalidade brasileira.',
      'Art. 12, I, da CF',
    ],
    [
      'Quais cargos são privativos de brasileiro nato?',
      'Presidente e Vice-Presidente da República; Presidente da Câmara; Presidente do Senado; Ministro do STF; carreira diplomática; oficial das Forças Armadas; Ministro de Estado da Defesa.',
      'Art. 12, § 3º, da CF',
    ],
    [
      'Quais são as idades mínimas para os cargos eletivos?',
      '35 anos: Presidente, Vice e Senador. 30 anos: Governador e Vice. 21 anos: Deputado (federal, estadual, distrital), Prefeito, Vice-Prefeito e juiz de paz. 18 anos: Vereador.',
      'Art. 14, § 3º, VI, da CF',
    ],
    [
      'Qual o prazo de vigência da medida provisória e quais matérias ela não pode tratar?',
      '60 dias, prorrogáveis uma vez por mais 60. Não pode tratar de nacionalidade, cidadania, direitos políticos, partidos e direito eleitoral; direito penal, processual penal e processual civil; organização do Judiciário e do MP; e matéria orçamentária (salvo créditos extraordinários), entre outras.',
      'Art. 62, §§ 1º, 3º e 7º, da CF',
    ],
    [
      'Em que consiste a imunidade material dos parlamentares federais? Quando podem ser presos?',
      'São invioláveis, civil e penalmente, por quaisquer opiniões, palavras e votos. Desde a expedição do diploma, só podem ser presos em flagrante de crime inafiançável, com os autos remetidos à Casa em 24 horas.',
      'Art. 53, caput e § 2º, da CF',
    ],
    [
      'O que é a cláusula de reserva de plenário?',
      'Os tribunais só podem declarar a inconstitucionalidade de lei pelo voto da maioria absoluta de seus membros ou do órgão especial. Órgão fracionário que afasta a lei sem declarar sua inconstitucionalidade também viola a regra.',
      'Art. 97 da CF; Súmula Vinculante 10',
    ],
    [
      'Qual o papel do Senado no controle difuso de constitucionalidade?',
      'Suspender, no todo ou em parte, a execução de lei declarada inconstitucional por decisão definitiva do STF.',
      'Art. 52, X, da CF',
    ],
  ],

  civil: [
    [
      'Quem é absolutamente incapaz após o Estatuto da Pessoa com Deficiência?',
      'Somente os menores de 16 anos.',
      'Art. 3º do CC (redação da Lei 13.146/2015)',
    ],
    [
      'Quem é relativamente incapaz?',
      'Os maiores de 16 e menores de 18 anos; os ébrios habituais e os viciados em tóxico; aqueles que, por causa transitória ou permanente, não puderem exprimir sua vontade; e os pródigos.',
      'Art. 4º do CC',
    ],
    [
      'Quais são as hipóteses de emancipação?',
      'Concessão dos pais por instrumento público (16 anos completos, sem homologação judicial); sentença judicial, ouvido o tutor; casamento; emprego público efetivo; colação de grau em ensino superior; estabelecimento civil ou comercial ou relação de emprego que dê economia própria ao menor com 16 anos completos.',
      'Art. 5º, parágrafo único, do CC',
    ],
    [
      'Qual o prazo prescricional geral e o da reparação civil?',
      'Geral: 10 anos. Pretensão de reparação civil: 3 anos.',
      'Arts. 205 e 206, § 3º, V, do CC',
    ],
    [
      'O juiz pode reconhecer a decadência de ofício?',
      'Deve reconhecer de ofício a decadência legal. Não pode suprir a alegação da decadência convencional.',
      'Arts. 210 e 211 do CC',
    ],
    [
      'Quais defeitos tornam o negócio jurídico anulável e em que prazo se pede a anulação?',
      'Erro, dolo, coação, estado de perigo, lesão e fraude contra credores. Prazo decadencial de 4 anos.',
      'Arts. 171 e 178 do CC',
    ],
    [
      'Qual a consequência da simulação no negócio jurídico?',
      'Nulidade. Subsiste o negócio dissimulado, se válido na substância e na forma.',
      'Art. 167 do CC',
    ],
    [
      'Quais são os prazos da usucapião extraordinária e da ordinária?',
      'Extraordinária: 15 anos, sem justo título e boa-fé (10 anos com moradia habitual ou obras produtivas). Ordinária: 10 anos, com justo título e boa-fé (5 anos se adquirido onerosamente com registro depois cancelado, havendo moradia ou investimentos).',
      'Arts. 1.238 e 1.242 do CC',
    ],
    [
      'Quais os requisitos da usucapião especial urbana e da usucapião familiar?',
      'Especial urbana: área urbana de até 250 m², posse por 5 anos ininterruptos e sem oposição, para moradia, sem ser dono de outro imóvel. Familiar: 2 anos, imóvel de até 250 m² dividido com ex-cônjuge ou ex-companheiro que abandonou o lar.',
      'Arts. 1.240 e 1.240-A do CC; art. 183 da CF',
    ],
    [
      'Qual o regime de bens quando os noivos não fazem pacto antenupcial? E para maiores de 70 anos?',
      'Comunhão parcial de bens. Para maiores de 70 anos, a lei prevê separação obrigatória, mas o STF admite afastá-la por escritura pública (Tema 1.236).',
      'Arts. 1.640 e 1.641, II, do CC',
    ],
    [
      'Quem são os herdeiros necessários e qual a parte reservada a eles?',
      'Descendentes, ascendentes e cônjuge. Pertence a eles, de pleno direito, metade dos bens da herança (a legítima).',
      'Arts. 1.845 e 1.846 do CC',
    ],
    [
      'Qual o prazo para o comprador reclamar de vício redibitório?',
      '30 dias para bem móvel e 1 ano para imóvel, contados da entrega efetiva (reduzidos à metade se já estava na posse).',
      'Art. 445 do CC',
    ],
    [
      'O que é o benefício de ordem na fiança e quando ele não se aplica?',
      'O fiador pode exigir que primeiro sejam executados os bens do devedor. Não se aplica se ele renunciou expressamente, se obrigou como principal pagador ou devedor solidário, ou se o devedor for insolvente ou falido.',
      'Arts. 827 e 828 do CC',
    ],
    [
      'Quando a responsabilidade civil é objetiva pelo Código Civil (cláusula geral)?',
      'Nos casos especificados em lei ou quando a atividade normalmente desenvolvida pelo autor do dano implicar, por sua natureza, risco para os direitos de outrem.',
      'Art. 927, parágrafo único, do CC',
    ],
  ],

  'proc-civil': [
    [
      'Como são contados os prazos processuais no CPC?',
      'Em dias úteis (apenas prazos processuais).',
      'Art. 219 do CPC',
    ],
    [
      'Qual o prazo de contestação e quando ele começa?',
      '15 dias, contados da audiência de conciliação/mediação (ou da última sessão) sem acordo; do protocolo do pedido de cancelamento da audiência pelo réu; ou, nos demais casos, conforme o art. 231.',
      'Art. 335 do CPC',
    ],
    [
      'Qual o prazo dos recursos no CPC?',
      '15 dias, exceto os embargos de declaração, que têm prazo de 5 dias.',
      'Arts. 1.003, § 5º, e 1.023 do CPC',
    ],
    [
      'O rol de cabimento do agravo de instrumento é taxativo?',
      'O STJ fixou a taxatividade mitigada: cabe agravo fora do rol do art. 1.015 quando houver urgência decorrente da inutilidade do julgamento da questão no recurso de apelação.',
      'Art. 1.015 do CPC; STJ, Tema 988',
    ],
    [
      'Quais os requisitos da tutela de urgência e qual sua vedação?',
      'Probabilidade do direito e perigo de dano ou risco ao resultado útil do processo. A tutela antecipada não é concedida quando houver perigo de irreversibilidade dos efeitos da decisão.',
      'Art. 300, caput e § 3º, do CPC',
    ],
    [
      'Quando cabe tutela da evidência? Em quais hipóteses pode ser liminar?',
      'Independe de perigo de dano. Cabe em caso de abuso do direito de defesa; tese firmada em repetitivos ou súmula vinculante com prova documental; pedido reipersecutório com contrato de depósito; e prova documental suficiente que o réu não consiga contrapor. Liminar só nas hipóteses II (tese firmada) e III (depósito).',
      'Art. 311 do CPC',
    ],
    [
      'Quando a tutela antecipada antecedente se estabiliza? Como revê-la?',
      'Quando não é interposto recurso contra a decisão que a concede. Qualquer parte pode ajuizar ação para revê-la em até 2 anos da ciência da decisão que extinguiu o processo.',
      'Art. 304 do CPC',
    ],
    [
      'Qual o efeito da revelia e quando ele não ocorre?',
      'Presumem-se verdadeiras as alegações de fato do autor. Não ocorre se algum litisconsorte contestar, se o direito for indisponível, se faltar instrumento indispensável à prova do ato, ou se as alegações forem inverossímeis ou contrárias à prova dos autos.',
      'Arts. 344 e 345 do CPC',
    ],
    [
      'Qual o prazo para a ação rescisória?',
      '2 anos, contados do trânsito em julgado da última decisão proferida no processo.',
      'Art. 975 do CPC',
    ],
    [
      'No cumprimento de sentença de pagar quantia, o que acontece se o devedor não paga em 15 dias?',
      'Incidem multa de 10% e honorários de 10%. Depois desse prazo, começam os 15 dias para impugnação, independentemente de penhora.',
      'Arts. 523, § 1º, e 525 do CPC',
    ],
    [
      'Qual o prazo dos embargos à execução de título extrajudicial? Exigem garantia?',
      '15 dias, contados conforme o art. 231 (em regra, da juntada do mandado de citação). Não exigem penhora, depósito nem caução.',
      'Arts. 914 e 915 do CPC',
    ],
    [
      'Onde e quando o réu apresenta reconvenção?',
      'Na própria contestação, para manifestar pretensão própria conexa com a ação principal ou com o fundamento da defesa.',
      'Art. 343 do CPC',
    ],
  ],

  penal: [
    [
      'Quais são as causas excludentes de ilicitude previstas na Parte Geral do CP?',
      'Estado de necessidade, legítima defesa, estrito cumprimento de dever legal e exercício regular de direito.',
      'Art. 23 do CP',
    ],
    [
      'Qual a consequência da desistência voluntária e do arrependimento eficaz?',
      'O agente só responde pelos atos já praticados.',
      'Art. 15 do CP',
    ],
    [
      'Quais os requisitos e o efeito do arrependimento posterior?',
      'Crime sem violência ou grave ameaça à pessoa, reparação do dano ou restituição da coisa até o recebimento da denúncia, por ato voluntário. A pena é reduzida de 1/3 a 2/3.',
      'Art. 16 do CP',
    ],
    [
      'Como é punida a tentativa?',
      'Com a pena do crime consumado diminuída de 1/3 a 2/3, salvo disposição em contrário.',
      'Art. 14, parágrafo único, do CP',
    ],
    [
      'O que é crime impossível?',
      'Não se pune a tentativa quando, por ineficácia absoluta do meio ou absoluta impropriedade do objeto, é impossível consumar o crime.',
      'Art. 17 do CP',
    ],
    [
      'Qual a diferença de efeitos entre erro de tipo e erro de proibição?',
      'Erro de tipo essencial exclui o dolo (permite punição por culpa, se evitável e previsto o crime culposo). Erro de proibição inevitável isenta de pena; se evitável, reduz a pena de 1/6 a 1/3.',
      'Arts. 20 e 21 do CP',
    ],
    [
      'Como é tratado o agente inimputável e o semi-imputável por doença mental?',
      'Inimputável (inteiramente incapaz de entender ou de se determinar): isento de pena, recebe medida de segurança (absolvição imprópria). Semi-imputável: pena reduzida de 1/3 a 2/3, ou substituída por medida de segurança.',
      'Arts. 26 e 98 do CP',
    ],
    [
      'A embriaguez exclui a imputabilidade?',
      'A voluntária ou culposa, não. Só isenta de pena a embriaguez completa proveniente de caso fortuito ou força maior.',
      'Art. 28, II e § 1º, do CP',
    ],
    [
      'Quais são as regras do regime inicial de cumprimento da pena?',
      'Pena acima de 8 anos: fechado. Não reincidente com pena acima de 4 até 8 anos: pode começar no semiaberto. Não reincidente com pena de até 4 anos: pode começar no aberto.',
      'Art. 33, § 2º, do CP',
    ],
    [
      'Quando a pena privativa de liberdade pode ser substituída por restritiva de direitos?',
      'Pena não superior a 4 anos e crime sem violência ou grave ameaça (ou qualquer pena, se culposo); réu não reincidente em crime doloso; e circunstâncias judiciais favoráveis.',
      'Art. 44 do CP',
    ],
    [
      'Quando o prazo prescricional é reduzido pela metade?',
      'Quando o agente era menor de 21 anos na data do crime ou maior de 70 anos na data da sentença.',
      'Art. 115 do CP',
    ],
    [
      'O que é furto privilegiado?',
      'Criminoso primário e coisa de pequeno valor: o juiz pode trocar reclusão por detenção, diminuir a pena de 1/3 a 2/3 ou aplicar só multa.',
      'Art. 155, § 2º, do CP',
    ],
    [
      'O que é roubo impróprio?',
      'Quando a violência ou grave ameaça é empregada logo depois de subtraída a coisa, para garantir a impunidade do crime ou a detenção da coisa.',
      'Art. 157, § 1º, do CP',
    ],
    [
      'Quais os vetores do princípio da insignificância segundo o STF?',
      'Mínima ofensividade da conduta, nenhuma periculosidade social da ação, reduzido grau de reprovabilidade do comportamento e inexpressividade da lesão jurídica.',
      'STF, HC 84.412',
    ],
  ],

  'proc-penal': [
    [
      'Qual o prazo do inquérito policial no CPP (regra geral)?',
      '10 dias com o indiciado preso e 30 dias com ele solto (prorrogável, se solto).',
      'Art. 10 do CPP',
    ],
    [
      'Qual o prazo para o MP oferecer denúncia?',
      '5 dias com o réu preso e 15 dias com ele solto.',
      'Art. 46 do CPP',
    ],
    [
      'Qual o prazo decadencial para a queixa-crime ou a representação?',
      '6 meses, contados do dia em que o ofendido souber quem é o autor do crime.',
      'Art. 38 do CPP',
    ],
    [
      'Qual a diferença entre renúncia e perdão do ofendido?',
      'Renúncia ocorre antes da ação e é unilateral. Perdão ocorre depois de iniciada a ação e é bilateral (precisa ser aceito). Ambos, concedidos a um dos autores, se estendem a todos.',
      'Arts. 49, 51 e 58 do CPP',
    ],
    [
      'Quais os requisitos do acordo de não persecução penal (ANPP)?',
      'Não ser caso de arquivamento; confissão formal e circunstanciada; infração sem violência ou grave ameaça; pena mínima inferior a 4 anos; e ser necessário e suficiente para reprovação e prevenção do crime.',
      'Art. 28-A do CPP',
    ],
    [
      'Quais os fundamentos da prisão preventiva? O juiz pode decretá-la de ofício?',
      'Garantia da ordem pública ou econômica, conveniência da instrução criminal ou garantia da aplicação da lei penal, com prova do crime, indício suficiente de autoria e perigo gerado pela liberdade do acusado. Não pode ser decretada de ofício, e a necessidade deve ser revista a cada 90 dias.',
      'Arts. 311, 312 e 316, parágrafo único, do CPP',
    ],
    [
      'Qual o prazo da resposta à acusação no procedimento comum?',
      '10 dias, contados da citação.',
      'Art. 396 do CPP',
    ],
    [
      'Quais são as hipóteses de absolvição sumária no procedimento comum?',
      'Excludente de ilicitude manifesta; excludente de culpabilidade manifesta (salvo inimputabilidade); fato narrado que evidentemente não é crime; e extinção da punibilidade.',
      'Art. 397 do CPP',
    ],
    [
      'Quais são os prazos da apelação e do recurso em sentido estrito?',
      'Apelação: 5 dias para interpor e 8 dias para as razões. RESE: 5 dias para interpor e 2 dias para as razões.',
      'Arts. 586, 588, 593 e 600 do CPP',
    ],
    [
      'Qual recurso cabe contra pronúncia, impronúncia e absolvição sumária no Júri?',
      'Pronúncia: recurso em sentido estrito. Impronúncia e absolvição sumária: apelação.',
      'Arts. 416 e 581, IV, do CPP',
    ],
    [
      'Quando cabe revisão criminal?',
      'A qualquer tempo, antes ou depois de extinta a pena, só em favor do réu, contra sentença condenatória transitada em julgado.',
      'Arts. 621 e 622 do CPP',
    ],
    [
      'O que é infração de menor potencial ofensivo? Quando cabe suspensão condicional do processo?',
      'Contravenções e crimes com pena máxima não superior a 2 anos. A suspensão condicional do processo cabe em crimes com pena mínima igual ou inferior a 1 ano, por um período de prova de 2 a 4 anos.',
      'Arts. 61 e 89 da Lei 9.099/95',
    ],
  ],

  trabalho: [
    [
      'Quais são os requisitos da relação de emprego?',
      'Trabalho por pessoa física, com pessoalidade, não eventualidade, onerosidade e subordinação.',
      'Arts. 2º e 3º da CLT',
    ],
    [
      'Qual a duração normal do trabalho e o adicional mínimo de hora extra?',
      '8 horas diárias e 44 semanais. A hora extra tem adicional de, no mínimo, 50%.',
      'Art. 7º, XIII e XVI, da CF',
    ],
    [
      'Quais são os intervalos intrajornada e qual a consequência de suprimi-los?',
      'Jornada acima de 6 horas: no mínimo 1 hora, no máximo 2. De 4 a 6 horas: 15 minutos. A supressão gera pagamento só do período suprimido, com acréscimo de 50%, de natureza indenizatória.',
      'Art. 71, caput, § 1º e § 4º, da CLT',
    ],
    [
      'Qual o intervalo mínimo entre duas jornadas (interjornada)?',
      '11 horas consecutivas.',
      'Art. 66 da CLT',
    ],
    [
      'Como as férias podem ser fracionadas e o que acontece se forem concedidas fora do prazo?',
      'Com concordância do empregado, em até 3 períodos: um de pelo menos 14 dias corridos e os outros de pelo menos 5 dias cada. Concedidas após o período concessivo, são pagas em dobro.',
      'Arts. 134, § 1º, e 137 da CLT',
    ],
    [
      'Como é calculado o aviso prévio proporcional?',
      'Mínimo de 30 dias, mais 3 dias por ano de serviço na mesma empresa, até o máximo de 90 dias.',
      'Lei 12.506/2011',
    ],
    [
      'Qual a estabilidade da empregada gestante? O desconhecimento do empregador a afasta?',
      'Da confirmação da gravidez até 5 meses após o parto. O desconhecimento do empregador não afasta o direito.',
      'Art. 10, II, b, do ADCT; Súmula 244 do TST',
    ],
    [
      'Qual a estabilidade do dirigente sindical e do representante dos empregados na CIPA?',
      'Ambos, desde o registro da candidatura até 1 ano após o fim do mandato, salvo falta grave (no caso do dirigente sindical, apurada em inquérito judicial).',
      'Art. 8º, VIII, da CF; art. 10, II, a, do ADCT; art. 543, § 3º, da CLT',
    ],
    [
      'O que o empregado recebe na extinção do contrato por acordo (art. 484-A)?',
      'Metade do aviso prévio (se indenizado) e metade da multa do FGTS (20%); as demais verbas integralmente. Pode sacar até 80% do FGTS e não tem direito ao seguro-desemprego.',
      'Art. 484-A da CLT',
    ],
    [
      'Qual a prescrição dos créditos trabalhistas?',
      '5 anos, até o limite de 2 anos após a extinção do contrato.',
      'Art. 7º, XXIX, da CF; art. 11 da CLT',
    ],
    [
      'Qual a duração máxima do contrato de experiência?',
      '90 dias, admitida uma única prorrogação dentro desse limite.',
      'Arts. 445, parágrafo único, e 451 da CLT',
    ],
  ],

  'proc-trabalho': [
    [
      'Qual o prazo geral dos recursos trabalhistas? E dos embargos de declaração?',
      'Recursos em geral: 8 dias. Embargos de declaração: 5 dias.',
      'Art. 6º da Lei 5.584/70; art. 897-A da CLT',
    ],
    [
      'Como são contados os prazos no processo do trabalho?',
      'Em dias úteis, com exclusão do dia do começo e inclusão do dia do vencimento.',
      'Art. 775 da CLT',
    ],
    [
      'Qual recurso cabe na fase de execução? E contra o despacho que nega seguimento a recurso?',
      'Execução: agravo de petição. Despacho que denega seguimento a recurso: agravo de instrumento.',
      'Art. 897, a e b, da CLT',
    ],
    [
      'Quem tem o depósito recursal reduzido pela metade e quem é isento?',
      'Metade: entidades sem fins lucrativos, empregadores domésticos, microempreendedores individuais, microempresas e empresas de pequeno porte. Isentos: beneficiários da justiça gratuita, entidades filantrópicas e empresas em recuperação judicial.',
      'Art. 899, §§ 9º e 10, da CLT',
    ],
    [
      'Qual a consequência da ausência das partes à audiência?',
      'Ausência do reclamante: arquivamento da reclamação. Ausência do reclamado: revelia, além de confissão quanto à matéria de fato.',
      'Art. 844 da CLT',
    ],
    [
      'Quais as características do procedimento sumaríssimo?',
      'Causas de até 40 salários mínimos; não se aplica à Administração Pública direta, autárquica e fundacional; pedido certo, determinado e com valor indicado; no máximo 2 testemunhas por parte (no ordinário, 3).',
      'Arts. 852-A, 852-B e 852-H, § 2º, e 821 da CLT',
    ],
    [
      'Qual o percentual dos honorários de sucumbência na Justiça do Trabalho?',
      'Entre 5% e 15% sobre o valor da liquidação, do proveito econômico ou, se não for possível mensurá-lo, do valor atualizado da causa.',
      'Art. 791-A da CLT',
    ],
    [
      'Até onde vai o jus postulandi?',
      'Empregados e empregadores podem atuar sem advogado nas Varas e nos TRTs, mas não em ação rescisória, ação cautelar, mandado de segurança e recursos de competência do TST.',
      'Art. 791 da CLT; Súmula 425 do TST',
    ],
    [
      'Como funciona o processo de homologação de acordo extrajudicial?',
      'Começa por petição conjunta, obrigatoriamente com as partes representadas por advogados diferentes.',
      'Arts. 855-B a 855-E da CLT',
    ],
    [
      'Qual o prazo da exceção de incompetência territorial?',
      '5 dias a contar da notificação, antes da audiência, em peça que indique o foro que o réu entende competente.',
      'Art. 800 da CLT',
    ],
  ],

  administrativo: [
    [
      'Quais são os princípios expressos da Administração Pública?',
      'Legalidade, impessoalidade, moralidade, publicidade e eficiência (LIMPE).',
      'Art. 37, caput, da CF',
    ],
    [
      'Qual a diferença entre anulação e revogação de ato administrativo?',
      'Anulação: por ilegalidade, pela Administração ou pelo Judiciário, efeitos retroativos (ex tunc). Revogação: por conveniência e oportunidade, só pela Administração, efeitos para o futuro (ex nunc).',
      'Súmula 473 do STF; arts. 53 e 54 da Lei 9.784/99',
    ],
    [
      'Qual o prazo para a Administração anular atos que geram efeitos favoráveis ao destinatário?',
      '5 anos, contados da data em que foram praticados, salvo comprovada má-fé.',
      'Art. 54 da Lei 9.784/99',
    ],
    [
      'Qual teoria rege a responsabilidade civil do Estado? A vítima pode processar diretamente o agente?',
      'Responsabilidade objetiva (risco administrativo), com direito de regresso contra o agente que agiu com dolo ou culpa. Pelo STF, a ação deve ser proposta contra o Estado ou a prestadora de serviço, não contra o agente.',
      'Art. 37, § 6º, da CF; STF, Tema 940',
    ],
    [
      'Após a Lei 14.230/2021, qual o elemento subjetivo exigido para a improbidade e qual o prazo prescricional?',
      'É exigido dolo em todas as modalidades (não há mais improbidade culposa). A ação prescreve em 8 anos.',
      'Arts. 1º, §§ 1º a 3º, e 23 da Lei 8.429/92',
    ],
    [
      'Quais são as modalidades de licitação na Lei 14.133/2021?',
      'Pregão, concorrência, concurso, leilão e diálogo competitivo. Convite e tomada de preços deixaram de existir.',
      'Art. 28 da Lei 14.133/2021',
    ],
    [
      'Qual a diferença entre licitação dispensável e inexigível?',
      'Dispensável: a competição é possível, mas a lei autoriza contratar diretamente (rol taxativo do art. 75). Inexigível: a competição é inviável (rol exemplificativo do art. 74).',
      'Arts. 74 e 75 da Lei 14.133/2021',
    ],
    [
      'Quais são os atributos do ato administrativo?',
      'Presunção de legitimidade e veracidade, imperatividade, autoexecutoriedade e tipicidade.',
      'Doutrina (Maria Sylvia Di Pietro)',
    ],
    [
      'Como o servidor adquire estabilidade e como pode perdê-la?',
      'Após 3 anos de efetivo exercício, com avaliação especial de desempenho. Perde por sentença judicial transitada em julgado, processo administrativo com ampla defesa, avaliação periódica de desempenho insuficiente ou excesso de despesa com pessoal.',
      'Arts. 41 e 169, § 4º, da CF',
    ],
    [
      'Como é a indenização na desapropriação? Quais são as exceções?',
      'Em regra, prévia, justa e em dinheiro. Exceções: reforma agrária (títulos da dívida agrária), política urbana (títulos da dívida pública) e expropriação de terras com cultura ilegal de psicotrópicos ou trabalho escravo (sem indenização).',
      'Arts. 5º, XXIV, 182, § 4º, III, 184 e 243 da CF',
    ],
  ],

  tributario: [
    [
      'Quais são as espécies tributárias segundo o STF?',
      'Impostos, taxas, contribuições de melhoria, empréstimos compulsórios e contribuições especiais (teoria pentapartida).',
      'Arts. 145, 148 e 149 da CF',
    ],
    [
      'Quais tributos são exceção às anterioridades anual e nonagesimal ao mesmo tempo?',
      'Imposto de importação, imposto de exportação, IOF, imposto extraordinário de guerra e empréstimo compulsório para guerra ou calamidade pública.',
      'Art. 150, § 1º, da CF',
    ],
    [
      'Quais são exceção apenas à anterioridade nonagesimal?',
      'Imposto de renda e a fixação da base de cálculo do IPVA e do IPTU.',
      'Art. 150, § 1º, da CF',
    ],
    [
      'O que é imunidade recíproca e a quem ela se estende?',
      'Proíbe União, Estados, DF e Municípios de instituir impostos sobre patrimônio, renda ou serviços uns dos outros. Estende-se às autarquias e fundações públicas. Vale só para impostos.',
      'Art. 150, VI, a, e § 2º, da CF',
    ],
    [
      'Qual o fato gerador da taxa e qual a restrição sobre sua base de cálculo?',
      'Exercício do poder de polícia ou utilização de serviço público específico e divisível. A taxa não pode ter base de cálculo própria de impostos.',
      'Art. 145, II e § 2º, da CF; Súmula Vinculante 29',
    ],
    [
      'Quais são as modalidades de lançamento?',
      'De ofício, por declaração e por homologação.',
      'Arts. 147 a 150 do CTN',
    ],
    [
      'Quais são os prazos de decadência e prescrição tributárias?',
      'Decadência: 5 anos, contados do 1º dia do exercício seguinte (regra geral) ou do fato gerador (homologação, sem dolo, fraude ou simulação). Prescrição: 5 anos da constituição definitiva do crédito.',
      'Arts. 150, § 4º, 173, I, e 174 do CTN',
    ],
    [
      'Quais são as causas de suspensão da exigibilidade do crédito tributário?',
      'Moratória; depósito do montante integral; reclamações e recursos administrativos; liminar em mandado de segurança; liminar ou tutela antecipada em outras ações; parcelamento.',
      'Art. 151 do CTN',
    ],
    [
      'Quais são as causas de exclusão do crédito tributário?',
      'Isenção e anistia.',
      'Art. 175 do CTN',
    ],
    [
      'Quando o sócio-administrador responde pessoalmente pelos tributos da empresa?',
      'Por atos praticados com excesso de poderes ou infração de lei, contrato social ou estatuto. O mero inadimplemento não basta; a dissolução irregular da empresa presume a responsabilidade.',
      'Art. 135, III, do CTN; Súmulas 430 e 435 do STJ',
    ],
    [
      'O que é denúncia espontânea e quando ela não se aplica?',
      'Exclui a multa quando o contribuinte confessa e paga o tributo com juros antes de qualquer procedimento fiscal. Não se aplica a tributo declarado pelo contribuinte e pago fora do prazo.',
      'Art. 138 do CTN; Súmula 360 do STJ',
    ],
  ],

  empresarial: [
    [
      'Quem é considerado empresário? Quem não é?',
      'Quem exerce profissionalmente atividade econômica organizada para a produção ou circulação de bens ou serviços. Não é empresário quem exerce profissão intelectual, científica, literária ou artística, salvo se constituir elemento de empresa.',
      'Art. 966 do CC',
    ],
    [
      'Como é a responsabilidade dos sócios na sociedade limitada?',
      'Cada sócio responde até o valor de suas quotas, mas todos respondem solidariamente pela integralização do capital social.',
      'Art. 1.052 do CC',
    ],
    [
      'A sociedade limitada pode ter um único sócio?',
      'Sim. A sociedade limitada pode ser constituída por uma ou mais pessoas (sociedade limitada unipessoal).',
      'Art. 1.052, § 1º, do CC',
    ],
    [
      'Quais os requisitos para pedir recuperação judicial?',
      'Exercer regularmente a atividade há mais de 2 anos; não ser falido (ou ter as obrigações extintas); não ter obtido recuperação judicial há menos de 5 anos; e não ter sido condenado por crime falimentar.',
      'Art. 48 da Lei 11.101/2005',
    ],
    [
      'Qual o prazo do stay period e do plano de recuperação judicial?',
      'Suspensão das execuções por 180 dias, prorrogável uma vez por igual período. O plano deve ser apresentado em 60 dias da publicação da decisão que defere o processamento.',
      'Arts. 6º, § 4º, e 53 da Lei 11.101/2005',
    ],
    [
      'Qual a ordem dos créditos concursais na falência?',
      'Trabalhistas (até 150 salários mínimos por credor) e de acidente de trabalho; garantia real (até o valor do bem); tributários (exceto multas); quirografários; multas; subordinados; juros vencidos após a decretação.',
      'Art. 83 da Lei 11.101/2005',
    ],
    [
      'Quais são os princípios dos títulos de crédito?',
      'Cartularidade, literalidade e autonomia (desta decorrem a abstração e a inoponibilidade das exceções pessoais ao terceiro de boa-fé).',
      'Art. 887 do CC',
    ],
    [
      'Qual o prazo de apresentação do cheque e o prazo para executá-lo?',
      'Apresentação: 30 dias (mesma praça) ou 60 dias (praças diferentes). Execução: prescreve em 6 meses contados do fim do prazo de apresentação.',
      'Arts. 33 e 59 da Lei 7.357/85',
    ],
    [
      'Quais tipos de nome empresarial a sociedade limitada pode adotar?',
      'Firma ou denominação, sempre seguida da palavra "limitada" ou de sua abreviatura.',
      'Arts. 1.155 e 1.158 do CC',
    ],
    [
      'Qual a principal característica da duplicata?',
      'É título causal: só pode ser emitida com base em compra e venda mercantil ou prestação de serviços.',
      'Lei 5.474/68',
    ],
  ],

  humanos: [
    [
      'Qual o status dos tratados de direitos humanos no Brasil?',
      'Aprovados em cada Casa do Congresso, em 2 turnos, por 3/5 dos votos: equivalem a emendas constitucionais. Os demais: status supralegal.',
      'Art. 5º, § 3º, da CF; STF, RE 466.343',
    ],
    [
      'É possível a prisão civil do depositário infiel?',
      'Não. A única prisão civil por dívida admitida é a do devedor de alimentos.',
      'Súmula Vinculante 25; art. 7.7 da Convenção Americana',
    ],
    [
      'Quem pode submeter um caso à Corte Interamericana de Direitos Humanos?',
      'Só os Estados-partes e a Comissão Interamericana. Indivíduos apresentam petições à Comissão.',
      'Arts. 44 e 61 da Convenção Americana',
    ],
    [
      'Qual requisito de admissibilidade da petição à Comissão Interamericana costuma ser cobrado?',
      'O esgotamento dos recursos internos, salvo quando não houver devido processo legal, quando o acesso a eles for negado ou houver demora injustificada. A petição deve ser apresentada em até 6 meses da decisão definitiva.',
      'Art. 46 da Convenção Americana',
    ],
    [
      'O que é o incidente de deslocamento de competência?',
      'Em grave violação de direitos humanos, o PGR pode pedir ao STJ que o caso passe para a Justiça Federal, para garantir o cumprimento de tratados internacionais.',
      'Art. 109, § 5º, da CF',
    ],
  ],

  eca: [
    [
      'Quem é criança e quem é adolescente para o ECA?',
      'Criança: até 12 anos incompletos. Adolescente: de 12 a 18 anos.',
      'Art. 2º do ECA',
    ],
    [
      'Quais são as medidas socioeducativas? Podem ser aplicadas a crianças?',
      'Advertência, obrigação de reparar o dano, prestação de serviços à comunidade, liberdade assistida, semiliberdade e internação. À criança que pratica ato infracional aplicam-se só medidas de proteção.',
      'Arts. 105 e 112 do ECA',
    ],
    [
      'Quais são os limites da internação?',
      'Máximo de 3 anos, com reavaliação no máximo a cada 6 meses, e liberação compulsória aos 21 anos. A internação provisória dura no máximo 45 dias.',
      'Arts. 108 e 121 do ECA',
    ],
    [
      'Quais os requisitos de idade para adotar? Quem não pode adotar?',
      'Ser maior de 18 anos, qualquer que seja o estado civil, e ser pelo menos 16 anos mais velho que o adotando. Ascendentes e irmãos do adotando não podem adotar.',
      'Art. 42 do ECA',
    ],
    [
      'Qual a diferença da remissão concedida pelo MP e pelo juiz?',
      'Pelo MP, antes do processo: forma de exclusão do processo. Pelo juiz, depois de iniciado: suspensão ou extinção do processo.',
      'Arts. 126 e 127 do ECA',
    ],
  ],

  consumidor: [
    [
      'Quais os prazos para reclamar de vícios aparentes?',
      '30 dias para produtos e serviços não duráveis; 90 dias para duráveis (prazos decadenciais).',
      'Art. 26 do CDC',
    ],
    [
      'Qual o prazo para a ação de reparação por fato do produto ou do serviço?',
      '5 anos (prescrição), contados do conhecimento do dano e de sua autoria.',
      'Art. 27 do CDC',
    ],
    [
      'Quando o consumidor pode exercer o direito de arrependimento?',
      'Em 7 dias, contados da assinatura ou do recebimento do produto, quando a contratação ocorrer fora do estabelecimento comercial (internet, telefone, domicílio).',
      'Art. 49 do CDC',
    ],
    [
      'Quando o comerciante responde pelo fato do produto?',
      'Quando o fabricante não puder ser identificado, o produto não tiver identificação clara do fabricante, ou ele não conservar adequadamente os produtos perecíveis.',
      'Art. 13 do CDC',
    ],
    [
      'O que o consumidor pode exigir se o vício do produto não for sanado em 30 dias?',
      'À sua escolha: substituição do produto, restituição imediata da quantia paga (com correção) ou abatimento proporcional do preço.',
      'Art. 18, § 1º, do CDC',
    ],
    [
      'Como é a responsabilidade dos profissionais liberais no CDC?',
      'Subjetiva: apurada mediante verificação de culpa.',
      'Art. 14, § 4º, do CDC',
    ],
    [
      'Quando o juiz pode inverter o ônus da prova a favor do consumidor?',
      'Quando a alegação for verossímil ou o consumidor for hipossuficiente, segundo as regras de experiência (inversão ope judicis).',
      'Art. 6º, VIII, do CDC',
    ],
  ],

  ambiental: [
    [
      'Como é a responsabilidade civil por dano ambiental?',
      'Objetiva e solidária. O STJ adota a teoria do risco integral, que não admite excludentes como caso fortuito ou força maior.',
      'Art. 14, § 1º, da Lei 6.938/81; STJ',
    ],
    [
      'A pretensão de reparação do dano ambiental prescreve?',
      'Não. É imprescritível.',
      'STF, Tema 999',
    ],
    [
      'O novo proprietário responde por dano ambiental causado pelo anterior?',
      'Sim. As obrigações ambientais têm natureza propter rem e podem ser cobradas do proprietário ou possuidor atual e/ou dos anteriores, à escolha do credor.',
      'Súmula 623 do STJ',
    ],
    [
      'Quais esferas de responsabilização existem para condutas lesivas ao meio ambiente?',
      'Penal, administrativa e civil, independentes entre si. A pessoa jurídica pode responder penalmente, sem necessidade de imputação simultânea à pessoa física.',
      'Art. 225, § 3º, da CF; STF, RE 548.181',
    ],
    [
      'Quando é exigido o Estudo Prévio de Impacto Ambiental (EIA)?',
      'Para obra ou atividade potencialmente causadora de significativa degradação do meio ambiente, e a ele se dá publicidade.',
      'Art. 225, § 1º, IV, da CF',
    ],
  ],

  internacional: [
    [
      'Qual lei rege o começo e o fim da personalidade, o nome, a capacidade e os direitos de família?',
      'A lei do país em que a pessoa é domiciliada.',
      'Art. 7º da LINDB',
    ],
    [
      'Qual lei regula os bens e as obrigações?',
      'Bens: a lei do país em que estão situados. Obrigações: a lei do país em que se constituírem.',
      'Arts. 8º e 9º da LINDB',
    ],
    [
      'Qual lei rege a sucessão? Qual a exceção para bens de estrangeiro situados no Brasil?',
      'A lei do país do último domicílio do falecido. Mas a sucessão de bens de estrangeiro situados no Brasil segue a lei brasileira em benefício do cônjuge ou filhos brasileiros, se a lei pessoal do falecido não lhes for mais favorável.',
      'Art. 10 da LINDB; art. 5º, XXXI, da CF',
    ],
    [
      'Quem homologa sentença estrangeira e concede exequatur a carta rogatória?',
      'O Superior Tribunal de Justiça (STJ).',
      'Art. 105, I, i, da CF',
    ],
    [
      'O Brasil pode extraditar brasileiros?',
      'O nato, nunca. O naturalizado, por crime comum praticado antes da naturalização ou por comprovado envolvimento em tráfico ilícito de entorpecentes.',
      'Art. 5º, LI, da CF',
    ],
    [
      'Quem celebra tratados internacionais e quem os referenda?',
      'O Presidente da República celebra, sujeito a referendo do Congresso Nacional, que resolve definitivamente sobre tratados que acarretem encargos ao patrimônio nacional.',
      'Arts. 49, I, e 84, VIII, da CF',
    ],
  ],

  filosofia: [
    [
      'O que é a norma fundamental (Grundnorm) em Kelsen?',
      'Pressuposto lógico-transcendental, não posto, que dá fundamento de validade a todo o ordenamento jurídico, organizado de forma escalonada (pirâmide normativa).',
      'Hans Kelsen, Teoria Pura do Direito',
    ],
    [
      'Qual a diferença entre justiça distributiva e corretiva em Aristóteles?',
      'Distributiva: reparte bens e honras segundo o mérito (igualdade proporcional, geométrica). Corretiva (comutativa): regula as trocas entre particulares (igualdade aritmética). A equidade corrige a lei onde ela falha por ser geral.',
      'Aristóteles, Ética a Nicômaco, Livro V',
    ],
    [
      'Quais são as regras primárias e secundárias em Hart?',
      'Primárias impõem deveres. Secundárias conferem poderes e tratam das primárias: regra de reconhecimento, de alteração e de julgamento. A regra de reconhecimento identifica o que é direito válido.',
      'H. L. A. Hart, O Conceito de Direito',
    ],
    [
      'Como Dworkin distingue regras e princípios?',
      'Regras se aplicam na forma "tudo ou nada". Princípios têm dimensão de peso. Para Dworkin, mesmo nos casos difíceis há uma resposta correta, que o juiz ideal (Hércules) busca.',
      'Ronald Dworkin, Levando os Direitos a Sério',
    ],
    [
      'O que são princípios para Alexy e como se resolvem colisões entre eles?',
      'Mandamentos de otimização: devem ser realizados na maior medida possível. As colisões se resolvem por ponderação, com a máxima da proporcionalidade (adequação, necessidade e proporcionalidade em sentido estrito).',
      'Robert Alexy, Teoria dos Direitos Fundamentais',
    ],
    [
      'Quais critérios Bobbio aponta para resolver antinomias?',
      'Hierárquico (norma superior prevalece), cronológico (posterior prevalece) e da especialidade (especial prevalece sobre a geral).',
      'Norberto Bobbio, Teoria do Ordenamento Jurídico',
    ],
  ],
};

export const CARDS: Card[] = Object.entries(bruto).flatMap(([d, lista]) =>
  lista.map(([q, a, ref], i) => ({ id: `${d}-${String(i + 1).padStart(2, '0')}`, d, q, a, ref })),
);
