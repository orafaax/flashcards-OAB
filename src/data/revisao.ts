import { EXTRAS } from './cards';

export interface CardRevisao {
  id: string;
  /** id da disciplina */
  d: string;
  /** o item (nome do instituto, regra ou prazo) */
  termo: string;
  /** descrição curta, em palavras-chave */
  desc: string;
  /** explicação detalhada, aberta pelo botão (i) */
  exp: string;
  /** base legal ou fonte */
  ref: string;
  /** dica para memorizar (sigla, associação) */
  dica?: string;
  /** exemplo prático de uma linha */
  ex?: string;
}

/** [termo, descrição, explicação, base legal, dica?, exemplo?]. Na descrição,
 * {resposta|errada1|errada2} marca a palavra-chave (veja src/lib/lacunas.ts). */
export type CardBruto = [string, string, string, string, string?, string?];

// O id de cada card é gerado pela posição na lista (ex.: "r-etica-03") e o progresso é
// guardado por esse id. Para adicionar cards, coloque-os SEMPRE no fim da lista da
// disciplina; não apague nem reordene os existentes (corrija o texto no lugar).
// Formato: CardBruto (acima). Os cards novos ficam em src/data/cards/<disciplina>.ts.
const bruto: Record<string, CardBruto[]> = {
  etica: [
    [
      'Requisitos da inscrição como advogado',
      'Capacidade civil · diploma · eleitor/militar · Exame de Ordem · sem incompatibilidade · idoneidade · compromisso',
      'Para se inscrever como advogado é preciso: capacidade civil; diploma de graduação em Direito por instituição credenciada; título de eleitor e quitação militar (se brasileiro); aprovação no Exame de Ordem; não exercer atividade incompatível; idoneidade moral; e prestar compromisso perante o Conselho. A inidoneidade só é declarada por 2/3 dos votos do Conselho, em procedimento com ampla defesa.',
      'Art. 8º do EAOAB (Lei 8.906/94)',
    ],
    [
      'Sanções disciplinares',
      'Censura · suspensão · exclusão · multa (só cumulada)',
      'O Estatuto prevê quatro sanções: censura, suspensão, exclusão e multa. A multa (de 1 a 10 anuidades) nunca é aplicada sozinha: é cumulada com censura ou suspensão quando houver circunstâncias agravantes. Havendo atenuante, a censura pode ser convertida em advertência, em ofício reservado, sem registro nos assentamentos.',
      'Arts. 35, 36 e 39 do EAOAB',
    ],
    [
      'Suspensão disciplinar',
      '{30 dias|15 dias|60 dias} a {12 meses|6 meses|24 meses} · não prestar contas: até pagar · inépcia: até {nova habilitação|o pagamento de multa|o fim do mandato}',
      'A suspensão impede o exercício da advocacia em todo o território nacional, de 30 dias a 12 meses. Se a infração for não prestar contas ao cliente, ela perdura até a satisfação integral da dívida, com correção. No caso de inépcia profissional (erros reiterados), perdura até o advogado ser aprovado em novas provas de habilitação. Atenção: o STF (Tema 732) julgou inconstitucional suspender o advogado só por deixar de pagar a anuidade, porque seria sanção política para cobrar tributo.',
      'Art. 37 do EAOAB; STF, RE 647.885 (Tema 732)',
      'Suspensão: de 1 mês a 1 ano.',
      'Advogado que não repassa ao cliente o valor de um acordo fica suspenso até devolver tudo, corrigido.',
    ],
    [
      'Exclusão',
      '3 suspensões · falsa prova na inscrição · inidoneidade · crime infamante · quórum 2/3',
      'Cabe exclusão quando o advogado recebe suspensão por três vezes, faz falsa prova de requisito para a inscrição, torna-se moralmente inidôneo ou pratica crime infamante. A decisão exige manifestação favorável de 2/3 dos membros do Conselho Seccional competente.',
      'Arts. 34, XXVI a XXVIII, e 38 do EAOAB',
    ],
    [
      'Prescrição disciplinar',
      '5 anos da constatação oficial · intercorrente: 3 anos parado',
      'A pretensão punitiva prescreve em 5 anos, contados da data da constatação oficial do fato. Há prescrição intercorrente quando o processo fica paralisado por mais de 3 anos, pendente de despacho ou julgamento; ele deve ser arquivado de ofício ou a requerimento. A prescrição se interrompe pela instauração do processo e pela decisão condenatória recorrível.',
      'Art. 43 do EAOAB',
    ],
    [
      'Incompatibilidade',
      'Proibição TOTAL de advogar, mesmo em causa própria',
      'Incompatibilidade é a proibição total. Alcança, por exemplo: chefes do Executivo e membros das Mesas do Legislativo; magistrados e membros do MP; ocupantes de cargos de direção na Administração; policiais de qualquer natureza; militares na ativa; e servidores de órgãos de arrecadação tributária. Ela permanece mesmo que o ocupante do cargo se afaste temporariamente.',
      'Arts. 27 e 28 do EAOAB',
    ],
    [
      'Impedimento',
      'Proibição PARCIAL · servidor × Fazenda que o paga · parlamentar × Poder Público',
      'Impedimento é a proibição parcial. Os servidores da Administração direta, indireta e fundacional não podem advogar contra a Fazenda Pública que os remunere ou à qual se vincule a entidade empregadora. Os membros do Legislativo não podem advogar contra ou a favor de pessoas jurídicas de direito público, empresas públicas, sociedades de economia mista, fundações públicas e concessionárias. Docentes de cursos jurídicos não são alcançados.',
      'Art. 30 do EAOAB',
    ],
    [
      'Renúncia ao mandato',
      'Sem dizer o motivo · representa por mais 10 dias após a notificação',
      'O advogado pode renunciar a qualquer tempo, sem mencionar o motivo. Depois de notificar o cliente, continua responsável pela causa durante os 10 dias seguintes, salvo se for substituído antes. A revogação do mandato pelo cliente não o desobriga de pagar os honorários contratados e a proporção dos de sucumbência.',
      'Art. 5º, § 3º, do EAOAB; arts. 16 e 17 do CED',
    ],
    [
      'Atuação sem procuração',
      'Só com urgência · juntar em 15 dias (+15)',
      'O advogado postula com procuração, mas, afirmando urgência, pode atuar sem ela, obrigando-se a apresentá-la em 15 dias, prorrogáveis por igual período.',
      'Art. 5º, § 1º, do EAOAB',
    ],
    [
      'Honorários de sucumbência',
      'Pertencem ao advogado · natureza alimentar · privilégio de crédito trabalhista',
      'Os honorários de sucumbência pertencem ao advogado, que pode executá-los autonomamente. A Lei 15.472/2026 tornou expresso no Estatuto que os honorários (contratuais, arbitrados ou de sucumbência) têm natureza alimentar e os mesmos privilégios dos créditos trabalhistas, inclusive em falência e recuperação judicial.',
      'Arts. 22, 23 e 24 do EAOAB (redação da Lei 15.472/2026)',
    ],
    [
      'Contrato de honorários',
      'Escrito = título executivo · cobrança prescreve em 5 anos',
      'O contrato escrito que estipula honorários e a decisão judicial que os fixa ou arbitra são títulos executivos. A ação de cobrança de honorários prescreve em 5 anos (do vencimento do contrato, do trânsito em julgado, da conclusão do serviço extrajudicial, da desistência ou transação, ou da renúncia/revogação do mandato).',
      'Arts. 24 e 25 do EAOAB',
    ],
    [
      'Sigilo profissional',
      'Pode se recusar a depor · mesmo com autorização do cliente',
      'O advogado tem o direito de recusar-se a depor como testemunha sobre fato relacionado a cliente, mesmo quando autorizado ou solicitado por ele, e sobre fato que constitua sigilo profissional. O sigilo é de ordem pública e só cede em casos excepcionais, como grave ameaça à vida ou à honra, ou defesa própria.',
      'Art. 7º, XIX, do EAOAB; arts. 35 a 38 do CED',
    ],
    [
      'Prisão em flagrante do advogado',
      'Por ato da profissão: só crime inafiançável · presença da OAB',
      'Por motivo ligado ao exercício da profissão, o advogado só pode ser preso em flagrante por crime inafiançável, com a presença de representante da OAB na lavratura do auto, sob pena de nulidade. Nos demais casos, basta a comunicação expressa à Seccional. Antes do trânsito em julgado, tem direito a sala de Estado-Maior ou, na falta, prisão domiciliar.',
      'Art. 7º, IV e V, e § 3º, do EAOAB',
    ],
    [
      'Busca e apreensão em escritório',
      'Juiz · decisão motivada · indícios contra o advogado · mandado específico · OAB presente',
      'A inviolabilidade do escritório só é afastada por decisão judicial motivada, quando houver indícios de autoria e materialidade de crime praticado pelo próprio advogado. O mandado deve ser específico e pormenorizado e cumprido na presença de representante da OAB. É vedado usar documentos e dados de clientes, salvo se também forem investigados.',
      'Art. 7º, II e §§ 6º e 7º, do EAOAB',
    ],
    [
      'Atos do estagiário sozinho',
      'Carga de autos · certidões · petição de juntada',
      'O estagiário inscrito pode praticar os atos de advocacia em conjunto com advogado e sob responsabilidade deste. Isoladamente, só pode: retirar e devolver autos em cartório, assinando a carga; obter certidões de peças ou autos; e assinar petições de juntada de documentos.',
      'Art. 3º, § 2º, do EAOAB; art. 29 do Regulamento Geral',
    ],
    [
      'Recursos no processo disciplinar',
      '15 dias · efeito suspensivo (salvo eleições, suspensão preventiva, falsa inscrição)',
      'Todos os prazos para manifestações e recursos nos processos da OAB são de 15 dias. Os recursos têm efeito suspensivo, exceto quando tratarem de eleições, suspensão preventiva decidida pelo Tribunal de Ética ou cancelamento de inscrição obtida com falsa prova.',
      'Arts. 69 e 77 do EAOAB',
    ],
    [
      'Publicidade na advocacia',
      'Informativa · discreta · sóbria · sem captação · nada de rádio, TV ou outdoor',
      'A publicidade deve ter caráter meramente informativo, primar pela discrição e sobriedade e não pode configurar captação de clientela ou mercantilização. É vedada em rádio, cinema e televisão, em outdoors e painéis luminosos, em muros e veículos, e por mala direta. O marketing de conteúdo jurídico nas redes é admitido, nos limites do Provimento 205/2021.',
      'Arts. 39 e 40 do CED; Provimento 205/2021 do CFOAB',
    ],
    [
      'Sociedade de advogados',
      'Registro só na OAB · uma sociedade por Seccional · sem atividade estranha',
      'A sociedade de advogados (simples ou unipessoal) adquire personalidade jurídica com o registro no Conselho Seccional de sua sede; não pode ser registrada em Junta Comercial. O advogado não pode integrar mais de uma sociedade, nem uma sociedade e uma unipessoal ao mesmo tempo, com sede ou filial na área do mesmo Conselho Seccional. Advogados da mesma sociedade não podem representar clientes com interesses opostos.',
      'Arts. 15 a 17 do EAOAB',
    ],
    [
      'Reabilitação',
      '1 ano após cumprir a sanção · bom comportamento',
      'O advogado punido pode pedir reabilitação 1 ano após o cumprimento da sanção, com provas efetivas de bom comportamento. Se a sanção resultou da prática de crime, a reabilitação também depende da reabilitação criminal.',
      'Art. 41 do EAOAB',
    ],
  ],

  constitucional: [
    [
      'Cláusulas pétreas',
      'Forma federativa · voto direto, secreto, universal, periódico · separação dos Poderes · direitos e garantias individuais',
      'Não será objeto de deliberação a proposta de emenda tendente a abolir: a forma federativa de Estado; o voto direto, secreto, universal e periódico; a separação dos Poderes; e os direitos e garantias individuais. Note que o voto obrigatório NÃO é cláusula pétrea.',
      'Art. 60, § 4º, da CF',
    ],
    [
      'Emenda constitucional',
      '1/3 da Câmara ou do Senado · Presidente · +½ das Assembleias · 2 turnos · 3/5',
      'Podem propor emenda: 1/3 dos membros da Câmara ou do Senado; o Presidente da República; ou mais da metade das Assembleias Legislativas, cada uma por maioria relativa. A proposta é discutida e votada em cada Casa em 2 turnos e aprovada por 3/5 dos votos. Não há sanção ou veto: a promulgação é feita pelas Mesas da Câmara e do Senado.',
      'Art. 60, I a III, §§ 2º e 3º, da CF',
    ],
    [
      'Limitação circunstancial ao poder de emenda',
      'Nada de emenda em intervenção federal, estado de defesa ou de sítio',
      'A Constituição não pode ser emendada na vigência de intervenção federal, de estado de defesa ou de estado de sítio. Além disso, matéria de PEC rejeitada ou prejudicada não pode ser reapresentada na mesma sessão legislativa.',
      'Art. 60, §§ 1º e 5º, da CF',
    ],
    [
      'Pertinência temática na ADI',
      'Mesa de Assembleia · Governador · confederação sindical · entidade de classe nacional',
      'Os legitimados do art. 103 são nove. São "universais" (não precisam demonstrar interesse): Presidente, Mesas do Senado e da Câmara, PGR, Conselho Federal da OAB e partido com representação no Congresso. São "especiais" e precisam demonstrar pertinência temática: Mesa de Assembleia Legislativa ou da Câmara Legislativa do DF, Governador de Estado ou do DF, confederação sindical e entidade de classe de âmbito nacional.',
      'Art. 103 da CF; jurisprudência do STF',
    ],
    [
      'Mandado de segurança coletivo',
      'Partido no Congresso · sindicato · entidade de classe · associação com 1 ano',
      'Pode ser impetrado por partido político com representação no Congresso Nacional e por organização sindical, entidade de classe ou associação legalmente constituída e em funcionamento há pelo menos 1 ano, em defesa dos interesses de seus membros. Não é necessária autorização especial dos associados (Súmula 629 do STF).',
      'Art. 5º, LXX, da CF; art. 21 da Lei 12.016/2009',
    ],
    [
      'Mandado de injunção',
      'Falta de norma regulamentadora inviabiliza direito constitucional',
      'Concede-se mandado de injunção sempre que a falta de norma regulamentadora torne inviável o exercício de direitos e liberdades constitucionais e das prerrogativas inerentes à nacionalidade, à soberania e à cidadania. A Lei 13.300/2016 regula o instrumento, inclusive na forma coletiva.',
      'Art. 5º, LXXI, da CF; Lei 13.300/2016',
    ],
    [
      'Habeas data',
      'Conhecer ou retificar dados da própria pessoa em bancos públicos',
      'Serve para assegurar o conhecimento de informações relativas à pessoa do impetrante, constantes de registros de entidades governamentais ou de caráter público, e para retificar dados. Exige prévia recusa administrativa (Súmula 2 do STJ). É gratuito.',
      'Art. 5º, LXXII e LXXVII, da CF; Lei 9.507/97',
    ],
    [
      'Brasileiro nato',
      'Nascido no Brasil · filho de brasileiro a serviço do país · registro consular · opção após maioridade',
      'São brasileiros natos: os nascidos no Brasil, ainda que de pais estrangeiros, desde que estes não estejam a serviço de seu país; os nascidos no estrangeiro de pai ou mãe brasileiros a serviço do Brasil; e os nascidos no estrangeiro de pai ou mãe brasileiros registrados em repartição brasileira competente, ou que venham a residir no Brasil e optem, a qualquer tempo, depois da maioridade, pela nacionalidade brasileira.',
      'Art. 12, I, da CF',
    ],
    [
      'Cargos privativos de brasileiro nato',
      'Presidente e Vice · Pres. da Câmara e do Senado · Ministro do STF · diplomata · oficial das Forças Armadas · Ministro da Defesa',
      'Só brasileiros natos ocupam: Presidente e Vice-Presidente da República; Presidente da Câmara dos Deputados; Presidente do Senado; Ministro do STF; carreira diplomática; oficial das Forças Armadas; Ministro de Estado da Defesa. A lista é taxativa: lei não pode criar outras distinções entre natos e naturalizados.',
      'Art. 12, §§ 2º e 3º, da CF',
    ],
    [
      'Medida provisória',
      '60 + 60 dias · vedada em penal, processo, nacionalidade, eleitoral, orçamento',
      'O Presidente pode editar MP em caso de relevância e urgência. Vigora por 60 dias, prorrogáveis uma vez por mais 60; o prazo fica suspenso no recesso. É vedada sobre nacionalidade, cidadania, direitos políticos, partidos e direito eleitoral; direito penal, processual penal e processual civil; organização do Judiciário e do MP; planos plurianuais e orçamento (salvo créditos extraordinários); e matéria reservada a lei complementar.',
      'Art. 62 da CF',
    ],
    [
      'Cláusula de reserva de plenário',
      'Tribunal declara inconstitucionalidade só por maioria absoluta do pleno ou órgão especial',
      'Os tribunais só podem declarar a inconstitucionalidade de lei ou ato normativo pelo voto da maioria absoluta de seus membros ou do órgão especial. Viola a regra a decisão de órgão fracionário que, mesmo sem declarar expressamente a inconstitucionalidade, afasta a incidência da lei (SV 10). Não se aplica se já houver pronunciamento do pleno ou do STF.',
      'Art. 97 da CF; Súmula Vinculante 10; art. 949, parágrafo único, do CPC',
    ],
    [
      'Imunidade material parlamentar',
      'Inviolabilidade civil e penal por opiniões, palavras e votos',
      'Deputados e Senadores são invioláveis, civil e penalmente, por quaisquer opiniões, palavras e votos ligados ao mandato. Desde a expedição do diploma, só podem ser presos em flagrante de crime inafiançável, e os autos vão em 24 horas à Casa respectiva, que decide sobre a prisão pelo voto da maioria de seus membros.',
      'Art. 53, caput e § 2º, da CF',
    ],
  ],

  civil: [
    [
      'Absolutamente incapaz',
      'Só o menor de 16 anos',
      'Desde o Estatuto da Pessoa com Deficiência (Lei 13.146/2015), apenas os menores de 16 anos são absolutamente incapazes. A deficiência, por si só, não afeta a plena capacidade civil. Atos praticados pelo absolutamente incapaz sem representação são nulos.',
      'Art. 3º do CC',
    ],
    [
      'Relativamente incapaz',
      '16 a 18 anos · ébrio habitual e viciado · quem não pode exprimir vontade · pródigo',
      'São relativamente incapazes: os maiores de 16 e menores de 18 anos; os ébrios habituais e os viciados em tóxico; aqueles que, por causa transitória ou permanente, não puderem exprimir sua vontade; e os pródigos. Seus atos sem assistência são anuláveis.',
      'Arts. 4º e 171, I, do CC',
    ],
    [
      'Emancipação voluntária',
      'Pais · instrumento público · 16 anos completos · sem juiz',
      'A emancipação voluntária é concedida pelos pais (ou por um deles na falta do outro), por instrumento público, ao menor com 16 anos completos, sem necessidade de homologação judicial. Se o menor estiver sob tutela, a emancipação depende de sentença, ouvido o tutor. Também emancipam: casamento, emprego público efetivo, colação de grau em curso superior e economia própria a partir dos 16 anos.',
      'Art. 5º, parágrafo único, do CC',
    ],
    [
      'Prazos prescricionais gerais',
      'Geral: 10 anos · reparação civil: 3 anos',
      'Quando a lei não fixar prazo menor, a prescrição ocorre em 10 anos. A pretensão de reparação civil prescreve em 3 anos. O STJ aplica 10 anos à responsabilidade contratual e 3 anos à extracontratual.',
      'Arts. 205 e 206, § 3º, V, do CC',
    ],
    [
      'Defeitos do negócio jurídico',
      'Erro · dolo · coação · estado de perigo · lesão · fraude contra credores → anulável em 4 anos',
      'Esses vícios tornam o negócio anulável, e o prazo decadencial para pedir a anulação é de 4 anos (contados, na coação, do dia em que cessar; nos demais, do dia da celebração). Diferença clássica: no estado de perigo, a pessoa assume obrigação excessiva para salvar a si ou a alguém de grave dano conhecido da outra parte; na lesão, por necessidade ou inexperiência, assume prestação desproporcional.',
      'Arts. 138 a 165, 171 e 178 do CC',
    ],
    [
      'Simulação',
      'Negócio NULO · subsiste o dissimulado, se válido',
      'A simulação gera nulidade (não anulabilidade). Subsiste o negócio que se dissimulou, se for válido na substância e na forma. A nulidade pode ser alegada por qualquer interessado ou pelo MP e conhecida de ofício pelo juiz; não convalesce com o tempo.',
      'Arts. 167 e 168 do CC',
    ],
    [
      'Usucapião extraordinária',
      '15 anos sem título nem boa-fé · 10 anos com moradia ou obras',
      'Adquire a propriedade quem possui o imóvel por 15 anos, sem interrupção nem oposição, independentemente de título e boa-fé. O prazo cai para 10 anos se o possuidor estabeleceu moradia habitual ou realizou obras ou serviços produtivos. A ordinária exige justo título e boa-fé, com prazo de 10 anos (ou 5, nos casos do parágrafo único do art. 1.242).',
      'Arts. 1.238 e 1.242 do CC',
    ],
    [
      'Usucapião especial urbana',
      'Até 250 m² · 5 anos · moradia · sem outro imóvel',
      'Quem possui como sua área urbana de até 250 m², por 5 anos ininterruptos e sem oposição, utilizando-a para moradia própria ou da família, adquire o domínio, desde que não seja proprietário de outro imóvel urbano ou rural. O direito não é reconhecido ao mesmo possuidor mais de uma vez. Imóveis públicos não são usucapidos.',
      'Art. 183 da CF; art. 1.240 do CC',
    ],
    [
      'Usucapião familiar',
      '2 anos · até 250 m² · ex-cônjuge que abandonou o lar',
      'Quem exerce, por 2 anos ininterruptos e sem oposição, posse direta e exclusiva sobre imóvel urbano de até 250 m², cuja propriedade divide com ex-cônjuge ou ex-companheiro que abandonou o lar, adquire o domínio integral, desde que o use para moradia e não seja proprietário de outro imóvel.',
      'Art. 1.240-A do CC',
    ],
    [
      'Regime legal de bens',
      'Comunhão parcial · maiores de 70: separação obrigatória, afastável por escritura',
      'Sem pacto antenupcial (ou sendo ele nulo), vale a comunhão parcial. A lei impõe separação obrigatória à pessoa maior de 70 anos, mas o STF (Tema 1.236, 2024) decidiu que essa regra pode ser afastada por escritura pública, que vale também para a união estável.',
      'Arts. 1.640 e 1.641, II, do CC; STF, Tema 1.236',
    ],
    [
      'Herdeiros necessários',
      'Descendentes · ascendentes · cônjuge · legítima = metade',
      'São herdeiros necessários os descendentes, os ascendentes e o cônjuge; a eles pertence de pleno direito metade dos bens da herança (a legítima). O testador só dispõe livremente da outra metade. O projeto de reforma do Código Civil (PL 4/2025) propõe retirar o cônjuge desse rol, mas, até dezembro de 2026, ele não foi aprovado: vale a regra atual.',
      'Arts. 1.845 e 1.846 do CC',
    ],
    [
      'Prazo dos vícios redibitórios',
      'Móvel: 30 dias · imóvel: 1 ano · da entrega efetiva',
      'O adquirente decai do direito de redibir ou pedir abatimento em 30 dias (móvel) ou 1 ano (imóvel), contados da entrega efetiva; se já estava na posse, o prazo corre da alienação, reduzido à metade. Se o vício, por sua natureza, só puder ser conhecido mais tarde, o prazo corre da ciência, até o limite de 180 dias (móvel) ou 1 ano (imóvel).',
      'Art. 445 do CC',
    ],
    [
      'Benefício de ordem',
      'Fiador exige executar primeiro o devedor · não vale se renunciou ou é solidário',
      'O fiador demandado pode exigir que primeiro sejam executados os bens do devedor, nomeando bens livres e suficientes no mesmo município. O benefício não se aplica se ele o renunciou expressamente, se se obrigou como principal pagador ou devedor solidário, ou se o devedor for insolvente ou falido.',
      'Arts. 827 e 828 do CC',
    ],
  ],

  'proc-civil': [
    [
      'Contagem de prazos no CPC',
      'Dias úteis · só prazos processuais',
      'Na contagem de prazo em dias, estabelecido por lei ou pelo juiz, computam-se somente os dias úteis. A regra vale apenas para prazos processuais (prazos de direito material, como prescrição, correm em dias corridos). Exclui-se o dia do começo e inclui-se o do vencimento.',
      'Arts. 219 e 224 do CPC',
    ],
    [
      'Prazo de contestação',
      '15 dias · a partir da audiência de conciliação sem acordo',
      'O réu contesta em 15 dias, contados: da audiência de conciliação ou mediação (ou da última sessão) sem autocomposição; do protocolo do pedido de cancelamento da audiência, quando ambas as partes não quiserem; ou, nos demais casos, da forma do art. 231 (ex.: juntada do AR).',
      'Art. 335 do CPC',
    ],
    [
      'Prazos recursais no CPC',
      '15 dias · embargos de declaração: 5 dias',
      'Todos os recursos do CPC têm prazo de 15 dias, exceto os embargos de declaração, com prazo de 5 dias. Fazenda Pública, MP e Defensoria têm prazo em dobro. Litisconsortes com advogados diferentes, de escritórios distintos, têm prazo em dobro apenas em processo físico.',
      'Arts. 1.003, § 5º, 1.023, 183, 180 e 229 do CPC',
    ],
    [
      'Taxatividade mitigada',
      'Agravo de instrumento fora do rol do 1.015 se houver urgência',
      'O rol do art. 1.015 é de taxatividade mitigada: cabe agravo de instrumento contra decisão interlocutória fora da lista quando houver urgência decorrente da inutilidade de esperar o julgamento da apelação. Nas fases de liquidação, cumprimento de sentença, execução e no inventário, cabe agravo contra qualquer interlocutória.',
      'Art. 1.015 do CPC; STJ, Tema 988',
    ],
    [
      'Tutela de urgência',
      'Probabilidade do direito + perigo de dano · vedada se irreversível',
      'A tutela de urgência (antecipada ou cautelar) exige probabilidade do direito e perigo de dano ou risco ao resultado útil do processo. Pode ser concedida liminarmente ou após justificação prévia, e o juiz pode exigir caução. A tutela antecipada não será concedida quando houver perigo de irreversibilidade dos efeitos da decisão.',
      'Art. 300 do CPC',
    ],
    [
      'Tutela da evidência',
      'Sem perigo de dano · liminar só em tese repetitiva/SV e depósito',
      'Independe de perigo de dano. Cabe quando: (I) houver abuso do direito de defesa ou propósito protelatório; (II) os fatos puderem ser provados documentalmente e houver tese firmada em repetitivos ou súmula vinculante; (III) for pedido reipersecutório fundado em contrato de depósito; (IV) a inicial tiver prova documental suficiente a que o réu não oponha prova capaz de gerar dúvida razoável. Liminar, só nos incisos II e III.',
      'Art. 311 do CPC',
    ],
    [
      'Estabilização da tutela antecipada',
      'Antecedente + sem recurso = estável · ação de revisão em 2 anos',
      'A tutela antecipada concedida em caráter antecedente torna-se estável se não for interposto o respectivo recurso; o processo é extinto. Qualquer parte pode propor ação para rever, reformar ou invalidar a tutela, em até 2 anos da ciência da extinção. A estabilização não faz coisa julgada.',
      'Art. 304 do CPC',
    ],
    [
      'Efeitos da revelia',
      'Presunção de veracidade dos fatos · exceções do art. 345',
      'Se o réu não contestar, presumem-se verdadeiras as alegações de fato do autor. A presunção não ocorre se: algum litisconsorte contestar; o litígio versar sobre direitos indisponíveis; faltar à inicial instrumento indispensável à prova do ato; ou as alegações forem inverossímeis ou contrárias à prova dos autos. O revel pode intervir a qualquer momento, recebendo o processo no estado em que estiver.',
      'Arts. 344 a 346 do CPC',
    ],
    [
      'Ação rescisória',
      '2 anos do trânsito em julgado da última decisão',
      'O direito à rescisão se extingue em 2 anos, contados do trânsito em julgado da última decisão proferida no processo. Se o fundamento for prova nova, o termo inicial é a descoberta dela, observado o prazo máximo de 5 anos do trânsito.',
      'Arts. 966 e 975 do CPC',
    ],
    [
      'Cumprimento de sentença (pagar quantia)',
      '15 dias para pagar · multa 10% + honorários 10% · impugnação em mais 15',
      'Intimado, o devedor tem 15 dias para pagar. Não pagando, incidem multa de 10% e honorários de 10%. Terminado esse prazo, começam automaticamente mais 15 dias para a impugnação, independentemente de penhora ou nova intimação.',
      'Arts. 523 e 525 do CPC',
    ],
    [
      'Embargos à execução',
      '15 dias · sem penhora, depósito ou caução',
      'Na execução de título extrajudicial, o executado opõe embargos em 15 dias, contados na forma do art. 231 (em regra, da juntada do mandado de citação), independentemente de penhora, depósito ou caução. Em regra, não têm efeito suspensivo.',
      'Arts. 914, 915 e 919 do CPC',
    ],
  ],

  penal: [
    [
      'Excludentes de ilicitude',
      'Estado de necessidade · legítima defesa · estrito cumprimento do dever legal · exercício regular de direito',
      'Não há crime quando o agente pratica o fato em estado de necessidade, em legítima defesa, em estrito cumprimento de dever legal ou no exercício regular de direito. Em qualquer delas, o agente responde pelo excesso doloso ou culposo.',
      'Art. 23 do CP',
    ],
    [
      'Desistência voluntária e arrependimento eficaz',
      'Responde só pelos atos já praticados ("ponte de ouro")',
      'Na desistência voluntária, o agente interrompe a execução por vontade própria; no arrependimento eficaz, esgota a execução mas impede o resultado. Em ambos, não responde pela tentativa, apenas pelos atos já praticados (se típicos por si).',
      'Art. 15 do CP',
    ],
    [
      'Arrependimento posterior',
      'Sem violência · repara até o recebimento da denúncia · reduz 1/3 a 2/3',
      'Nos crimes cometidos sem violência ou grave ameaça à pessoa, reparado o dano ou restituída a coisa até o recebimento da denúncia ou queixa, por ato voluntário do agente, a pena é reduzida de 1/3 a 2/3. Depois do recebimento, a reparação é só atenuante genérica.',
      'Arts. 16 e 65, III, b, do CP',
    ],
    [
      'Tentativa',
      'Pena do consumado − 1/3 a 2/3',
      'Diz-se o crime tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente. Salvo disposição em contrário, pune-se com a pena do consumado reduzida de 1/3 a 2/3; quanto mais perto da consumação, menor a redução.',
      'Art. 14, II e parágrafo único, do CP',
    ],
    [
      'Crime impossível',
      'Meio absolutamente ineficaz ou objeto absolutamente impróprio',
      'Não se pune a tentativa quando, por ineficácia absoluta do meio ou por absoluta impropriedade do objeto, é impossível consumar o crime. Se a ineficácia for apenas relativa, há tentativa punível. O flagrante preparado também gera crime impossível (Súmula 145 do STF).',
      'Art. 17 do CP; Súmula 145 do STF',
    ],
    [
      'Erro de tipo × erro de proibição',
      'Tipo: exclui dolo · Proibição: inevitável isenta, evitável reduz 1/6 a 1/3',
      'O erro sobre elemento do tipo exclui o dolo, mas permite punição por culpa se o erro era evitável e há previsão de crime culposo. O erro sobre a ilicitude do fato (erro de proibição), se inevitável, isenta de pena; se evitável, reduz a pena de 1/6 a 1/3.',
      'Arts. 20 e 21 do CP',
    ],
    [
      'Embriaguez',
      'Voluntária ou culposa não exclui · só a fortuita completa isenta',
      'A embriaguez voluntária ou culposa não exclui a imputabilidade (teoria da actio libera in causa). Só isenta de pena a embriaguez completa, proveniente de caso fortuito ou força maior, que torne o agente inteiramente incapaz de entender o caráter ilícito do fato. Se incompleta, reduz a pena de 1/3 a 2/3.',
      'Art. 28, II e §§ 1º e 2º, do CP',
    ],
    [
      'Regime inicial da pena',
      '> 8 anos: fechado · > 4 até 8: semiaberto · ≤ 4: aberto (não reincidente)',
      'Pena acima de 8 anos começa no fechado. O não reincidente com pena superior a 4 e até 8 anos pode começar no semiaberto; com pena de até 4 anos, no aberto. O regime também considera as circunstâncias do art. 59. A opinião sobre a gravidade abstrata do crime não justifica regime mais severo (Súmula 718 do STF).',
      'Art. 33, § 2º, do CP; Súmulas 718 e 719 do STF',
    ],
    [
      'Substituição por pena restritiva de direitos',
      'Até 4 anos sem violência (ou culposo) · não reincidente em doloso',
      'Cabe a substituição quando: a pena não for superior a 4 anos e o crime for sem violência ou grave ameaça, ou, qualquer que seja a pena, se o crime for culposo; o réu não for reincidente em crime doloso; e as circunstâncias judiciais indicarem que a substituição é suficiente.',
      'Art. 44 do CP',
    ],
    [
      'Princípio da insignificância',
      'Mínima ofensividade · nenhuma periculosidade · reduzida reprovabilidade · lesão inexpressiva',
      'Afasta a tipicidade material. O STF exige quatro vetores: mínima ofensividade da conduta, nenhuma periculosidade social da ação, reduzido grau de reprovabilidade do comportamento e inexpressividade da lesão jurídica. Não se aplica, por exemplo, a crimes com violência ou grave ameaça (roubo) nem a crimes contra a Administração Pública, em regra (Súmula 599 do STJ).',
      'STF, HC 84.412; Súmula 599 do STJ',
    ],
    [
      'Redução da prescrição pela metade',
      'Menor de 21 na data do fato · maior de 70 na data da sentença',
      'São reduzidos de metade os prazos de prescrição quando o criminoso era, ao tempo do crime, menor de 21 anos, ou, na data da sentença, maior de 70 anos.',
      'Art. 115 do CP',
    ],
  ],

  'proc-penal': [
    [
      'Prazo do inquérito policial',
      'Preso: 10 dias · solto: 30 dias',
      'O inquérito deve terminar em 10 dias se o indiciado estiver preso (contados da prisão) e em 30 dias se estiver solto (prorrogável pelo juiz). Leis especiais têm prazos próprios: na Justiça Federal, 15 dias para preso; na Lei de Drogas, 30 dias preso e 90 solto.',
      'Art. 10 do CPP; art. 66 da Lei 5.010/66; art. 51 da Lei 11.343/2006',
    ],
    [
      'Prazo da denúncia',
      'Preso: 5 dias · solto: 15 dias',
      'O MP oferece a denúncia em 5 dias, se o réu estiver preso, e em 15 dias, se estiver solto, contados do recebimento do inquérito. Perdido o prazo, cabe ação penal privada subsidiária da pública.',
      'Arts. 29 e 46 do CPP; art. 5º, LIX, da CF',
    ],
    [
      'Decadência da queixa e da representação',
      '6 meses do conhecimento da autoria · 12 meses em violência doméstica contra a mulher',
      'Em regra, o ofendido decai do direito de queixa ou de representação em 6 meses, contados do dia em que souber quem é o autor do crime. A Lei 15.438/2026 ampliou o prazo para 12 meses nos crimes praticados com violência doméstica e familiar contra a mulher. O prazo é decadencial: não se suspende nem se interrompe.',
      'Art. 38 do CPP; art. 103 do CP (redação da Lei 15.438/2026)',
    ],
    [
      'Renúncia × perdão do ofendido',
      'Renúncia: antes da ação, unilateral · perdão: depois, precisa ser aceito · estende-se a todos',
      'A renúncia ocorre antes da queixa e independe de aceitação. O perdão ocorre depois de iniciada a ação privada e só extingue a punibilidade de quem o aceitar. Por indivisibilidade, a renúncia em relação a um dos autores se estende a todos, e o perdão concedido a um aproveita a todos (que o aceitarem).',
      'Arts. 48, 49, 51 e 58 do CPP',
    ],
    [
      'Acordo de não persecução penal (ANPP)',
      'Confissão · sem violência ou grave ameaça · pena mínima < 4 anos',
      'Não sendo caso de arquivamento, o MP pode propor ANPP quando o investigado confessar formal e circunstanciadamente infração sem violência ou grave ameaça, com pena mínima inferior a 4 anos. Não cabe, entre outros, se couber transação penal, se o investigado for reincidente ou criminoso habitual, ou em violência doméstica ou contra a mulher por razões do sexo feminino.',
      'Art. 28-A do CPP',
    ],
    [
      'Prisão preventiva',
      'Nunca de ofício · revisão a cada 90 dias · nada de gravidade abstrata',
      'Exige prova do crime, indício suficiente de autoria e perigo gerado pela liberdade, para garantir a ordem pública ou econômica, a instrução ou a aplicação da lei penal. Depende de requerimento do MP, do querelante ou do assistente, ou de representação da autoridade policial: o juiz não decreta de ofício. A necessidade deve ser revista a cada 90 dias. A Lei 15.272/2025 trouxe critérios concretos de periculosidade e vedou a preventiva fundada só na gravidade abstrata do crime.',
      'Arts. 311, 312 e 316 do CPP (com a Lei 15.272/2025)',
    ],
    [
      'Absolvição sumária (procedimento comum)',
      'Excludente manifesta de ilicitude ou culpabilidade · fato atípico · punibilidade extinta',
      'Após a resposta à acusação (10 dias), o juiz absolve sumariamente quando verificar: existência manifesta de causa excludente da ilicitude; existência manifesta de causa excludente da culpabilidade, salvo inimputabilidade; que o fato narrado evidentemente não constitui crime; ou extinção da punibilidade.',
      'Arts. 396, 396-A e 397 do CPP',
    ],
    [
      'Apelação e RESE',
      'Ambos 5 dias · razões: 8 dias (apelação) e 2 dias (RESE)',
      'A apelação é interposta em 5 dias, com razões em 8 dias. O recurso em sentido estrito também é interposto em 5 dias, com razões em 2 dias. Os embargos de declaração no CPP têm prazo de 2 dias.',
      'Arts. 586, 588, 593, 600 e 619 do CPP',
    ],
    [
      'Recursos no Júri',
      'Pronúncia: RESE · impronúncia e absolvição sumária: apelação',
      'Contra a decisão de pronúncia cabe recurso em sentido estrito. Contra a impronúncia e a absolvição sumária cabe apelação. Da decisão do Conselho de Sentença cabe apelação, nas hipóteses do art. 593, III.',
      'Arts. 416 e 581, IV, do CPP',
    ],
    [
      'Revisão criminal',
      'A qualquer tempo · só a favor do réu · após trânsito em julgado',
      'Cabe contra sentença condenatória transitada em julgado, a qualquer tempo (antes ou depois de extinta a pena), somente em favor do réu. Pode ser pedida pelo próprio réu, sem advogado, ou, após sua morte, pelo cônjuge, ascendente, descendente ou irmão.',
      'Arts. 621 a 623 do CPP',
    ],
    [
      'JECRIM',
      'Menor potencial: pena máx. ≤ 2 anos · sursis processual: pena mín. ≤ 1 ano',
      'São infrações de menor potencial ofensivo as contravenções e os crimes com pena máxima não superior a 2 anos, sujeitos à transação penal. A suspensão condicional do processo cabe em crimes com pena mínima igual ou inferior a 1 ano (mesmo fora do JECRIM), com período de prova de 2 a 4 anos. Não se aplica a Lei 9.099 à violência doméstica contra a mulher.',
      'Arts. 61, 76 e 89 da Lei 9.099/95; art. 41 da Lei 11.340/2006',
    ],
  ],

  trabalho: [
    [
      'Requisitos da relação de emprego',
      'Pessoa física · pessoalidade · não eventualidade · onerosidade · subordinação',
      'Empregado é a pessoa física que presta serviços de natureza não eventual a empregador, sob a dependência deste e mediante salário, com pessoalidade. Ausente qualquer requisito, não há vínculo de emprego (pode haver trabalho autônomo, eventual etc.).',
      'Arts. 2º e 3º da CLT',
    ],
    [
      'Intervalo intrajornada',
      '> 6h: 1 a 2h · 4 a 6h: 15 min · supressão: só o período + 50%, indenizatório',
      'Em jornada acima de 6 horas, o intervalo é de no mínimo 1 hora e no máximo 2. De 4 a 6 horas, 15 minutos. Após a Reforma Trabalhista, a supressão total ou parcial gera o pagamento apenas do período suprimido, com acréscimo de 50%, com natureza indenizatória. A negociação coletiva pode reduzir o intervalo a 30 minutos para jornadas acima de 6 horas.',
      'Arts. 71 e 611-A, III, da CLT',
    ],
    [
      'Intervalo interjornada',
      '11 horas entre duas jornadas',
      'Entre duas jornadas de trabalho deve haver um período mínimo de 11 horas consecutivas para descanso. O desrespeito gera o pagamento das horas subtraídas como extras (OJ 355 da SDI-1 do TST).',
      'Art. 66 da CLT',
    ],
    [
      'Fracionamento das férias',
      'Até 3 períodos · um ≥ 14 dias · demais ≥ 5 dias',
      'Com a concordância do empregado, as férias podem ser fracionadas em até 3 períodos: um deles não inferior a 14 dias corridos e os demais não inferiores a 5 dias corridos cada. É vedado iniciar as férias nos 2 dias que antecedem feriado ou dia de repouso semanal. Concedidas fora do período concessivo, são pagas em dobro.',
      'Arts. 134 e 137 da CLT',
    ],
    [
      'Aviso prévio proporcional',
      '30 dias + 3 por ano de serviço · máximo 90',
      'O aviso prévio é de no mínimo 30 dias, acrescido de 3 dias por ano de serviço na mesma empresa, até o máximo de 90 dias. Pelo TST, a proporcionalidade é direito só do empregado (não vale quando ele pede demissão).',
      'Art. 7º, XXI, da CF; Lei 12.506/2011',
    ],
    [
      'Estabilidade da gestante',
      'Da confirmação da gravidez até 5 meses após o parto · desconhecimento irrelevante',
      'É vedada a dispensa arbitrária da empregada gestante desde a confirmação da gravidez até 5 meses após o parto. O desconhecimento do estado gravídico pelo empregador não afasta o direito, e a estabilidade vale inclusive no contrato por prazo determinado e durante o aviso prévio.',
      'Art. 10, II, b, do ADCT; art. 391-A da CLT; Súmula 244 do TST',
    ],
    [
      'Estabilidade do dirigente sindical e do cipeiro',
      'Do registro da candidatura até 1 ano após o mandato',
      'O dirigente sindical (titular ou suplente) e o empregado eleito para a CIPA (representante dos empregados) têm estabilidade desde o registro da candidatura até 1 ano após o fim do mandato. O dirigente sindical só pode ser dispensado por falta grave apurada em inquérito judicial.',
      'Art. 8º, VIII, da CF; art. 10, II, a, do ADCT; art. 543, § 3º, da CLT',
    ],
    [
      'Extinção por acordo (art. 484-A)',
      'Metade do aviso indenizado e da multa do FGTS (20%) · saca 80% · sem seguro-desemprego',
      'Na extinção do contrato por acordo entre empregado e empregador, são devidos pela metade o aviso prévio (se indenizado) e a indenização sobre o FGTS (20%), e integralmente as demais verbas. O empregado movimenta até 80% do FGTS e não tem direito ao seguro-desemprego.',
      'Art. 484-A da CLT',
    ],
    [
      'Prescrição trabalhista',
      '5 anos · limitada a 2 anos após o fim do contrato',
      'A ação quanto a créditos trabalhistas prescreve em 5 anos, até o limite de 2 anos após a extinção do contrato. Admite-se a prescrição intercorrente no processo do trabalho em 2 anos.',
      'Art. 7º, XXIX, da CF; arts. 11 e 11-A da CLT',
    ],
    [
      'Contrato de experiência',
      'Máximo 90 dias · 1 prorrogação',
      'O contrato de experiência não pode exceder 90 dias, admitida uma única prorrogação dentro desse limite. Prorrogado mais de uma vez, ou ultrapassado o prazo, passa a vigorar sem determinação de prazo.',
      'Arts. 445, parágrafo único, e 451 da CLT',
    ],
  ],

  'proc-trabalho': [
    [
      'Prazo recursal trabalhista',
      '8 dias úteis · embargos de declaração: 5',
      'Os recursos trabalhistas (recurso ordinário, recurso de revista, agravo de petição, agravo de instrumento, embargos no TST) têm prazo de 8 dias. Os embargos de declaração, 5 dias. Os prazos são contados em dias úteis desde a Reforma Trabalhista.',
      'Art. 6º da Lei 5.584/70; arts. 775 e 897-A da CLT',
    ],
    [
      'Recursos na Justiça do Trabalho',
      'RO: sentença · agravo de petição: execução · AI: destrancar recurso',
      'Recurso ordinário: contra decisões definitivas ou terminativas das Varas e dos TRTs em competência originária. Agravo de petição: contra decisões na execução. Agravo de instrumento: contra despacho que nega seguimento a recurso. Recurso de revista: contra acórdãos dos TRTs em recurso ordinário, para o TST.',
      'Arts. 893 a 897 da CLT',
    ],
    [
      'Depósito recursal',
      'Metade: sem fins lucrativos, doméstico, MEI, ME, EPP · isentos: gratuidade, filantrópicas, recuperação judicial',
      'O depósito recursal é exigido do empregador recorrente. É reduzido pela metade para entidades sem fins lucrativos, empregadores domésticos, microempreendedores individuais, microempresas e empresas de pequeno porte. São isentos os beneficiários da justiça gratuita, as entidades filantrópicas e as empresas em recuperação judicial. Pode ser substituído por fiança bancária ou seguro garantia judicial.',
      'Art. 899, §§ 9º a 11, da CLT',
    ],
    [
      'Ausência das partes à audiência',
      'Reclamante: arquivamento · reclamado: revelia e confissão · advogado presente salva a contestação',
      'O não comparecimento do reclamante importa arquivamento; o do reclamado, revelia e confissão quanto à matéria de fato. Ainda que ausente o reclamado, se o advogado estiver presente, serão aceitos a contestação e os documentos apresentados.',
      'Art. 844, caput e § 5º, da CLT',
    ],
    [
      'Procedimento sumaríssimo',
      'Até 40 salários mínimos · 2 testemunhas · sem Administração direta',
      'Aplica-se às causas de até 40 salários mínimos, exceto aquelas em que é parte a Administração Pública direta, autárquica e fundacional. O pedido deve ser certo, determinado e com valor; cada parte leva no máximo 2 testemunhas (no ordinário, 3). Não se faz citação por edital.',
      'Arts. 852-A, 852-B e 852-H da CLT',
    ],
    [
      'Honorários de sucumbência (CLT)',
      '5% a 15% · também na reconvenção e contra a Fazenda',
      'Ao advogado, ainda que atue em causa própria, são devidos honorários de sucumbência de 5% a 15% sobre o valor da liquidação, do proveito econômico ou, não sendo possível mensurá-lo, do valor atualizado da causa. O STF (ADI 5766) afastou a cobrança do beneficiário da justiça gratuita com créditos obtidos no processo.',
      'Art. 791-A da CLT; STF, ADI 5766',
    ],
    [
      'Jus postulandi',
      'Sem advogado nas Varas e TRTs · não vale em rescisória, cautelar, MS e no TST',
      'Empregados e empregadores podem reclamar pessoalmente e acompanhar as reclamações até o final, mas o jus postulandi não alcança a ação rescisória, a ação cautelar, o mandado de segurança e os recursos de competência do TST. Também não vale na homologação de acordo extrajudicial.',
      'Arts. 791 e 855-B da CLT; Súmula 425 do TST',
    ],
    [
      'Homologação de acordo extrajudicial',
      'Petição conjunta · advogados distintos',
      'O processo começa por petição conjunta, sendo obrigatória a representação das partes por advogados diferentes (o empregado pode ser assistido pelo advogado do sindicato). A petição suspende o prazo prescricional quanto aos direitos nela especificados. O juiz pode homologar ou não, em decisão fundamentada.',
      'Arts. 855-B a 855-E da CLT',
    ],
  ],

  administrativo: [
    [
      'Princípios expressos da Administração',
      'LIMPE: legalidade · impessoalidade · moralidade · publicidade · eficiência',
      'A Administração direta e indireta de todos os Poderes e entes obedece aos princípios da legalidade, impessoalidade, moralidade, publicidade e eficiência. A eficiência entrou com a EC 19/98. O nepotismo viola a Constituição (SV 13).',
      'Art. 37, caput, da CF; Súmula Vinculante 13',
    ],
    [
      'Anulação × revogação',
      'Anulação: ilegal, ex tunc, Adm. ou Judiciário · revogação: conveniência, ex nunc, só a Adm.',
      'A anulação recai sobre ato ilegal, pode ser feita pela Administração (autotutela) ou pelo Judiciário, e retroage. A revogação recai sobre ato válido que deixou de ser conveniente e oportuno, só pela própria Administração, com efeitos para o futuro e respeito aos direitos adquiridos.',
      'Súmula 473 do STF; art. 53 da Lei 9.784/99',
    ],
    [
      'Decadência para anular atos',
      '5 anos para atos favoráveis · salvo má-fé',
      'O direito da Administração de anular atos dos quais decorram efeitos favoráveis aos destinatários decai em 5 anos, contados da data em que foram praticados, salvo comprovada má-fé. Nos efeitos patrimoniais contínuos, conta-se da percepção do primeiro pagamento.',
      'Art. 54 da Lei 9.784/99',
    ],
    [
      'Responsabilidade civil do Estado',
      'Objetiva · risco administrativo · regresso por dolo ou culpa · ação contra o Estado',
      'Pessoas jurídicas de direito público e de direito privado prestadoras de serviço público respondem objetivamente pelos danos que seus agentes causarem a terceiros, com direito de regresso contra o agente que agiu com dolo ou culpa. Pelo STF (Tema 940), a vítima deve processar o Estado ou a prestadora, não o agente diretamente (dupla garantia). Por omissão, prevalece a responsabilidade subjetiva, salvo dever específico de agir.',
      'Art. 37, § 6º, da CF; STF, Tema 940',
    ],
    [
      'Improbidade administrativa',
      'Só dolosa · enriquecimento, dano ao erário, princípios (rol taxativo) · prescrição em 8 anos',
      'Após a Lei 14.230/2021, todas as modalidades de improbidade exigem dolo específico; não existe mais improbidade culposa. São três espécies: enriquecimento ilícito (art. 9º), lesão ao erário (art. 10) e violação a princípios (art. 11, rol taxativo). A ação prescreve em 8 anos, contados do fato ou, nas infrações permanentes, do dia em que cessou.',
      'Arts. 1º, 9º, 10, 11 e 23 da Lei 8.429/92',
    ],
    [
      'Modalidades de licitação',
      'Pregão · concorrência · concurso · leilão · diálogo competitivo',
      'A Lei 14.133/2021 prevê cinco modalidades. Convite e tomada de preços foram extintos, e é vedado criar outras modalidades ou combiná-las. O pregão é obrigatório para bens e serviços comuns; o diálogo competitivo serve para contratações inovadoras ou complexas.',
      'Art. 28 da Lei 14.133/2021',
    ],
    [
      'Inexigibilidade × dispensa',
      'Inexigível: competição inviável (rol exemplificativo) · dispensável: possível, mas a lei dispensa (rol taxativo)',
      'Na inexigibilidade, a competição é inviável, como no fornecedor exclusivo, no artista consagrado pela crítica e nos serviços técnicos especializados de natureza predominantemente intelectual com notória especialização. Na dispensa, a competição seria possível, mas a lei autoriza a contratação direta, como em contratos de pequeno valor e emergências.',
      'Arts. 74 e 75 da Lei 14.133/2021',
    ],
    [
      'Estabilidade do servidor público',
      '3 anos de exercício · avaliação especial · perda: sentença, PAD, avaliação periódica, excesso de despesa',
      'O servidor nomeado para cargo efetivo, por concurso, torna-se estável após 3 anos de efetivo exercício e aprovação em avaliação especial de desempenho. Só perde o cargo por sentença judicial transitada em julgado, processo administrativo com ampla defesa, avaliação periódica de desempenho insuficiente ou excesso de despesa com pessoal.',
      'Arts. 41 e 169, § 4º, da CF',
    ],
    [
      'Atributos do ato administrativo',
      'Presunção de legitimidade · imperatividade · autoexecutoriedade · tipicidade',
      'A presunção de legitimidade e veracidade está em todos os atos e é relativa. A imperatividade permite impor obrigações independentemente da concordância do particular. A autoexecutoriedade permite executar sem ir ao Judiciário, quando a lei autoriza ou há urgência. A tipicidade exige que o ato corresponda a figura prevista em lei.',
      'Doutrina (Maria Sylvia Zanella Di Pietro)',
    ],
  ],

  tributario: [
    [
      'Espécies tributárias',
      'Impostos · taxas · contribuições de melhoria · empréstimos compulsórios · contribuições especiais',
      'O STF adota a teoria pentapartida: além dos três tributos do art. 145 da CF (impostos, taxas e contribuições de melhoria), são tributos autônomos os empréstimos compulsórios (art. 148) e as contribuições especiais (art. 149). A natureza do tributo é definida pelo fato gerador, sendo irrelevantes a denominação e o destino da arrecadação (art. 4º do CTN), com exceção dos empréstimos compulsórios e contribuições.',
      'Arts. 145, 148 e 149 da CF; art. 4º do CTN',
    ],
    [
      'Exceções às duas anterioridades',
      'II · IE · IOF · imposto extraordinário de guerra · empréstimo compulsório de guerra ou calamidade',
      'Podem ser cobrados imediatamente, sem esperar o exercício seguinte nem 90 dias: imposto de importação, imposto de exportação, IOF, imposto extraordinário de guerra e empréstimo compulsório para guerra externa ou calamidade pública. O IPI respeita só a noventena.',
      'Art. 150, III, b e c, e § 1º, da CF',
    ],
    [
      'Exceções só à noventena',
      'Imposto de renda · base de cálculo do IPTU e do IPVA',
      'O imposto de renda e a fixação da base de cálculo do IPTU e do IPVA respeitam a anterioridade anual, mas não a nonagesimal. Por isso, lei publicada em 31 de dezembro que aumente o IR pode ser aplicada em 1º de janeiro.',
      'Art. 150, § 1º, da CF',
    ],
    [
      'Imunidade recíproca',
      'Só impostos · entes entre si · alcança autarquias e fundações públicas',
      'É vedado à União, aos Estados, ao DF e aos Municípios instituir impostos sobre patrimônio, renda ou serviços uns dos outros. A imunidade se estende às autarquias e fundações públicas quanto às suas finalidades essenciais. Vale só para impostos (taxas e contribuições podem ser cobradas). O STF a estende a estatais prestadoras de serviço público em regime de monopólio, como os Correios.',
      'Art. 150, VI, a, e §§ 2º e 3º, da CF',
    ],
    [
      'Suspensão da exigibilidade do crédito',
      'MODERECOPA: moratória · depósito integral · reclamações e recursos · liminar · tutela · parcelamento',
      'Suspendem a exigibilidade: moratória; depósito do montante integral; reclamações e recursos administrativos; liminar em mandado de segurança; liminar ou tutela antecipada em outras ações; e parcelamento. A suspensão não dispensa as obrigações acessórias.',
      'Art. 151 do CTN',
    ],
    [
      'Exclusão do crédito tributário',
      'Isenção e anistia',
      'Excluem o crédito tributário a isenção (dispensa legal do tributo) e a anistia (perdão das infrações e penalidades). Ambas dependem de lei e são interpretadas literalmente. Não confundir com remissão, que é causa de extinção do crédito.',
      'Arts. 111 e 175 a 182 do CTN',
    ],
    [
      'Decadência e prescrição tributárias',
      'Decadência 5 anos para lançar · prescrição 5 anos para cobrar',
      'O Fisco tem 5 anos para lançar (decadência): em regra, do 1º dia do exercício seguinte àquele em que o lançamento poderia ter sido feito; nos tributos sujeitos a homologação com pagamento parcial e sem dolo, fraude ou simulação, do fato gerador. Constituído definitivamente o crédito, tem mais 5 anos para cobrá-lo (prescrição).',
      'Arts. 150, § 4º, 173 e 174 do CTN',
    ],
    [
      'Responsabilidade do sócio-administrador',
      'Excesso de poder ou infração de lei · mero inadimplemento não · dissolução irregular sim',
      'Os administradores respondem pessoalmente pelos créditos resultantes de atos praticados com excesso de poderes ou infração de lei, contrato social ou estatuto. O simples não pagamento do tributo não gera essa responsabilidade (Súmula 430 do STJ), mas a dissolução irregular da empresa presume a infração e permite o redirecionamento da execução (Súmula 435 do STJ).',
      'Art. 135, III, do CTN; Súmulas 430 e 435 do STJ',
    ],
    [
      'Reforma tributária do consumo',
      'IBS (Estados e Municípios) + CBS (União) + Imposto Seletivo · transição 2026 a 2033',
      'A EC 132/2023, regulamentada pela LC 214/2025, cria o IVA dual: a CBS (federal) substitui PIS e Cofins, e o IBS (estadual e municipal) substitui ICMS e ISS. O Imposto Seletivo incide sobre bens e serviços prejudiciais à saúde ou ao meio ambiente e substitui parte do IPI. 2026 é ano de teste (CBS 0,9% e IBS 0,1%); a CBS entra integralmente em 2027, e ICMS e ISS são reduzidos gradualmente até a extinção em 2033.',
      'EC 132/2023; LC 214/2025',
    ],
  ],

  empresarial: [
    [
      'Conceito de empresário',
      'Atividade econômica organizada, profissional · intelectual não, salvo elemento de empresa',
      'Empresário é quem exerce profissionalmente atividade econômica organizada para a produção ou a circulação de bens ou de serviços. Não é empresário quem exerce profissão intelectual, de natureza científica, literária ou artística, ainda que com auxiliares, salvo se o exercício da profissão constituir elemento de empresa. A inscrição na Junta é obrigatória antes do início da atividade, mas tem natureza declaratória.',
      'Arts. 966 e 967 do CC',
    ],
    [
      'Sociedade limitada',
      'Responde até as quotas · solidária pela integralização · pode ser unipessoal',
      'Na limitada, a responsabilidade de cada sócio é restrita ao valor de suas quotas, mas todos respondem solidariamente pela integralização do capital social. É vedada a contribuição que consista em prestação de serviços. Desde 2019, pode ser constituída por uma única pessoa (sociedade limitada unipessoal), que substituiu a extinta EIRELI.',
      'Arts. 1.052 e 1.055 do CC',
    ],
    [
      'Requisitos da recuperação judicial',
      '+ 2 anos de atividade · não falido · sem RJ há 5 anos · sem crime falimentar',
      'Pode pedir recuperação judicial o devedor que exerça regularmente suas atividades há mais de 2 anos e que: não seja falido (ou tenha as obrigações extintas); não tenha obtido recuperação judicial há menos de 5 anos; e não tenha sido condenado, nem tenha como administrador ou sócio controlador pessoa condenada, por crime falimentar.',
      'Art. 48 da Lei 11.101/2005',
    ],
    [
      'Stay period e plano de recuperação',
      'Suspensão por 180 dias, prorrogável 1 vez · plano em 60 dias',
      'O deferimento do processamento suspende as execuções contra o devedor por 180 dias, prorrogáveis uma única vez, por igual período, em caráter excepcional. O plano deve ser apresentado em 60 dias da publicação da decisão que deferir o processamento, sob pena de convolação em falência.',
      'Arts. 6º, § 4º, 52 e 53 da Lei 11.101/2005',
    ],
    [
      'Ordem dos créditos na falência',
      'Trabalhista (150 SM) → garantia real → tributário → quirografário → multas → subordinados',
      'Depois dos extraconcursais, pagam-se: créditos trabalhistas até 150 salários mínimos por credor e de acidente de trabalho; créditos com garantia real até o valor do bem; créditos tributários, exceto multas; quirografários (incluindo o excedente trabalhista); multas; subordinados; e juros vencidos após a decretação.',
      'Arts. 83 e 84 da Lei 11.101/2005',
    ],
    [
      'Princípios dos títulos de crédito',
      'Cartularidade · literalidade · autonomia (abstração e inoponibilidade)',
      'Cartularidade: o direito depende da posse do documento. Literalidade: só vale o que está escrito no título. Autonomia: cada obrigação cambial é independente das demais; dela derivam a abstração e a inoponibilidade das exceções pessoais ao terceiro de boa-fé.',
      'Art. 887 do CC; Decreto 57.663/66 (LUG)',
    ],
    [
      'Prazos do cheque',
      'Apresentação: 30 dias (mesma praça) ou 60 (praças diferentes) · execução: 6 meses depois',
      'O cheque deve ser apresentado em 30 dias, se emitido no lugar do pagamento, ou em 60 dias, se em outro lugar. A ação de execução prescreve em 6 meses, contados do fim do prazo de apresentação. Depois disso, cabe ação de enriquecimento (2 anos) e ação monitória (Súmula 299 do STJ).',
      'Arts. 33, 59 e 61 da Lei 7.357/85',
    ],
  ],

  humanos: [
    [
      'Hierarquia dos tratados de direitos humanos',
      'Aprovado por 3/5 em 2 turnos = emenda constitucional · os demais = supralegais',
      'Tratados e convenções sobre direitos humanos aprovados em cada Casa do Congresso, em 2 turnos, por 3/5 dos votos, equivalem a emendas constitucionais (ex.: Convenção sobre os Direitos das Pessoas com Deficiência). Os demais tratados de direitos humanos têm status supralegal: abaixo da Constituição e acima das leis (STF, RE 466.343).',
      'Art. 5º, § 3º, da CF; STF, RE 466.343',
    ],
    [
      'Prisão do depositário infiel',
      'Ilícita · só cabe prisão civil do devedor de alimentos',
      'É ilícita a prisão civil de depositário infiel, qualquer que seja a modalidade do depósito. A Convenção Americana (Pacto de San José) só admite prisão por dívida do devedor de alimentos, e seu status supralegal paralisa a legislação que permitia a prisão do depositário.',
      'Súmula Vinculante 25; art. 7.7 da Convenção Americana',
    ],
    [
      'Acesso à Corte Interamericana',
      'Só Estados-partes e a Comissão submetem casos · indivíduo peticiona à Comissão',
      'Somente os Estados-partes e a Comissão Interamericana podem submeter um caso à Corte. Qualquer pessoa, grupo ou ONG pode apresentar petição à Comissão, que exige: esgotamento dos recursos internos (salvo exceções), prazo de 6 meses da decisão definitiva e ausência de litispendência internacional.',
      'Arts. 44, 46 e 61 da Convenção Americana',
    ],
    [
      'Incidente de deslocamento de competência',
      'PGR pede ao STJ · grave violação de direitos humanos · vai para a Justiça Federal',
      'Nas hipóteses de grave violação de direitos humanos, o Procurador-Geral da República, para assegurar o cumprimento de obrigações de tratados internacionais, pode suscitar perante o STJ, em qualquer fase do inquérito ou processo, o deslocamento de competência para a Justiça Federal. O STJ exige também que as autoridades locais se mostrem incapazes ou omissas.',
      'Art. 109, V-A e § 5º, da CF',
    ],
  ],

  eca: [
    [
      'Criança × adolescente',
      'Criança: até 12 anos incompletos · adolescente: 12 a 18',
      'Considera-se criança a pessoa até 12 anos incompletos e adolescente aquela entre 12 e 18 anos. Excepcionalmente, o ECA se aplica a pessoas entre 18 e 21 anos (ex.: cumprimento de medida socioeducativa).',
      'Art. 2º do ECA',
    ],
    [
      'Medidas socioeducativas',
      'Advertência · reparar o dano · serviços à comunidade · liberdade assistida · semiliberdade · internação',
      'São aplicáveis apenas ao adolescente autor de ato infracional. À criança que pratica ato infracional aplicam-se só medidas de proteção (art. 101). A medida considera a capacidade de cumprimento, as circunstâncias e a gravidade da infração; é vedado trabalho forçado.',
      'Arts. 105 e 112 do ECA',
    ],
    [
      'Internação',
      'Máx. 3 anos · reavaliação a cada 6 meses · liberação aos 21 · provisória: 45 dias',
      'A internação obedece aos princípios da brevidade, excepcionalidade e respeito à condição de pessoa em desenvolvimento. Não pode exceder 3 anos, deve ser reavaliada no máximo a cada 6 meses e a liberação é compulsória aos 21 anos. Só cabe em ato com grave ameaça ou violência, reiteração de infrações graves ou descumprimento reiterado de medida anterior (internação-sanção, até 3 meses). A internação provisória dura no máximo 45 dias.',
      'Arts. 108, 121 e 122 do ECA',
    ],
    [
      'Requisitos para adotar',
      'Maior de 18 · 16 anos mais velho · ascendentes e irmãos não adotam',
      'Podem adotar os maiores de 18 anos, independentemente do estado civil, desde que sejam pelo menos 16 anos mais velhos que o adotando. Não podem adotar os ascendentes e os irmãos do adotando. A adoção é irrevogável e atribui a condição de filho, com os mesmos direitos.',
      'Arts. 41 e 42 do ECA',
    ],
    [
      'Remissão',
      'Pelo MP: exclui o processo · pelo juiz: suspende ou extingue',
      'Antes de iniciado o procedimento, o MP pode conceder remissão como forma de exclusão do processo (depende de homologação judicial). Iniciado o procedimento, a remissão pelo juiz importa suspensão ou extinção do processo. Não implica reconhecimento da responsabilidade nem gera antecedentes, e pode ser cumulada com medida não privativa de liberdade.',
      'Arts. 126 a 128 do ECA',
    ],
  ],

  consumidor: [
    [
      'Prazos para reclamar de vícios',
      'Não durável: 30 dias · durável: 90 dias',
      'O direito de reclamar pelos vícios aparentes ou de fácil constatação caduca em 30 dias (produtos e serviços não duráveis) e 90 dias (duráveis), contados da entrega do produto ou do término do serviço. No vício oculto, o prazo começa quando o defeito fica evidente. A reclamação comprovada ao fornecedor obsta a decadência até a resposta negativa.',
      'Art. 26 do CDC',
    ],
    [
      'Fato do produto ou do serviço',
      'Acidente de consumo · prescrição em 5 anos',
      'A pretensão de reparação por danos causados por fato do produto ou do serviço (acidente de consumo) prescreve em 5 anos, contados do conhecimento do dano e de sua autoria. A responsabilidade do fabricante, produtor, construtor e importador é objetiva.',
      'Arts. 12 e 27 do CDC',
    ],
    [
      'Direito de arrependimento',
      '7 dias · compra fora do estabelecimento',
      'O consumidor pode desistir do contrato em 7 dias, contados da assinatura ou do recebimento do produto ou serviço, sempre que a contratação ocorrer fora do estabelecimento comercial (internet, telefone, domicílio). Os valores pagos são devolvidos de imediato e com correção, sem necessidade de justificativa.',
      'Art. 49 do CDC',
    ],
    [
      'Responsabilidade do comerciante',
      'Subsidiária no fato do produto · fabricante não identificado ou perecível mal conservado',
      'No fato do produto, o comerciante só responde quando o fabricante, construtor, produtor ou importador não puder ser identificado; quando o produto não tiver identificação clara de seu fabricante; ou quando não conservar adequadamente os produtos perecíveis. Já no vício do produto, todos os fornecedores respondem solidariamente.',
      'Arts. 13 e 18 do CDC',
    ],
    [
      'Profissional liberal',
      'Responsabilidade subjetiva · depende de culpa',
      'A responsabilidade pessoal dos profissionais liberais (médicos, advogados, dentistas) é apurada mediante verificação de culpa, exceção à regra da responsabilidade objetiva do CDC. A pessoa jurídica (clínica, hospital) responde objetivamente.',
      'Art. 14, § 4º, do CDC',
    ],
    [
      'Inversão do ônus da prova',
      'A critério do juiz · alegação verossímil ou consumidor hipossuficiente',
      'É direito básico do consumidor a facilitação da defesa, inclusive com a inversão do ônus da prova, quando, a critério do juiz, for verossímil a alegação ou quando ele for hipossuficiente (inversão ope judicis). Pelo STJ, é regra de instrução, que deve ser decidida preferencialmente no saneamento.',
      'Art. 6º, VIII, do CDC',
    ],
  ],

  ambiental: [
    [
      'Responsabilidade civil ambiental',
      'Objetiva · solidária · risco integral (sem excludentes)',
      'O poluidor é obrigado, independentemente de culpa, a indenizar ou reparar os danos ao meio ambiente e a terceiros. O STJ adota a teoria do risco integral: não se admitem excludentes como caso fortuito, força maior ou fato de terceiro. A responsabilidade é solidária entre todos os que contribuíram para o dano.',
      'Art. 225, § 3º, da CF; art. 14, § 1º, da Lei 6.938/81',
    ],
    [
      'Imprescritibilidade do dano ambiental',
      'Reparação civil não prescreve',
      'É imprescritível a pretensão de reparação civil de dano ambiental, por se tratar de direito fundamental indisponível, de titularidade difusa e intergeracional.',
      'STF, Tema 999',
    ],
    [
      'Obrigação ambiental propter rem',
      'Acompanha o imóvel · atual ou anteriores donos, à escolha do credor',
      'As obrigações ambientais aderem ao imóvel e podem ser cobradas do proprietário ou possuidor atual e/ou dos anteriores, à escolha do credor. Quem compra imóvel com área desmatada responde pela recomposição, mesmo sem ter causado o dano.',
      'Súmula 623 do STJ; art. 2º, § 2º, da Lei 12.651/2012',
    ],
    [
      'Tríplice responsabilização',
      'Penal + administrativa + civil · independentes · PJ responde penalmente',
      'As condutas lesivas ao meio ambiente sujeitam os infratores, pessoas físicas ou jurídicas, a sanções penais e administrativas, independentemente da obrigação de reparar os danos. A pessoa jurídica pode ser condenada criminalmente sem que a pessoa física também seja (o STF afastou a "dupla imputação" obrigatória). A responsabilidade administrativa é subjetiva, pelo STJ.',
      'Art. 225, § 3º, da CF; Lei 9.605/98; STF, RE 548.181',
    ],
    [
      'Estudo Prévio de Impacto Ambiental',
      'Atividade com significativa degradação · publicidade obrigatória',
      'Incumbe ao Poder Público exigir, na forma da lei, estudo prévio de impacto ambiental para instalação de obra ou atividade potencialmente causadora de significativa degradação do meio ambiente, ao qual se dará publicidade. O RIMA é o relatório que resume o EIA em linguagem acessível.',
      'Art. 225, § 1º, IV, da CF; Resolução CONAMA 1/86',
    ],
  ],

  internacional: [
    [
      'Estatuto pessoal (LINDB)',
      'Lei do domicílio: personalidade · nome · capacidade · família',
      'A lei do país em que a pessoa é domiciliada determina as regras sobre o começo e o fim da personalidade, o nome, a capacidade e os direitos de família. Quanto ao casamento celebrado no Brasil, aplica-se a lei brasileira aos impedimentos e às formalidades da celebração.',
      'Art. 7º da LINDB',
    ],
    [
      'Bens e obrigações (LINDB)',
      'Bens: lei do lugar onde estão · obrigações: lei do lugar onde se constituem',
      'Para qualificar e regular as relações sobre bens, aplica-se a lei do país em que estiverem situados. Para qualificar e reger as obrigações, aplica-se a lei do país em que se constituírem; a obrigação resultante do contrato reputa-se constituída no lugar em que reside o proponente.',
      'Arts. 8º e 9º da LINDB',
    ],
    [
      'Sucessão (LINDB)',
      'Lei do último domicílio do falecido · bens no Brasil: lei mais favorável ao cônjuge ou filhos brasileiros',
      'A sucessão por morte obedece à lei do país em que era domiciliado o falecido, qualquer que seja a natureza e a situação dos bens. Porém, a sucessão de bens de estrangeiros situados no Brasil é regulada pela lei brasileira em benefício do cônjuge ou dos filhos brasileiros, sempre que não lhes seja mais favorável a lei pessoal do falecido.',
      'Art. 10 da LINDB; art. 5º, XXXI, da CF',
    ],
    [
      'Homologação de sentença estrangeira',
      'STJ homologa sentença e concede exequatur a carta rogatória',
      'Compete ao STJ homologar sentenças estrangeiras e conceder exequatur às cartas rogatórias. A sentença estrangeira de divórcio consensual produz efeitos no Brasil independentemente de homologação pelo STJ. A execução, depois de homologada, cabe aos juízes federais.',
      'Art. 105, I, i, e art. 109, X, da CF; art. 961, § 5º, do CPC',
    ],
    [
      'Extradição de brasileiros',
      'Nato: nunca · naturalizado: crime comum anterior ou tráfico de drogas',
      'Nenhum brasileiro nato será extraditado. O naturalizado pode ser, em caso de crime comum praticado antes da naturalização, ou de comprovado envolvimento em tráfico ilícito de entorpecentes, na forma da lei. Estrangeiro não será extraditado por crime político ou de opinião.',
      'Art. 5º, LI e LII, da CF',
    ],
  ],

  filosofia: [
    [
      'Kelsen: norma fundamental',
      'Pressuposto lógico · fundamento de validade · pirâmide normativa',
      'Na Teoria Pura do Direito, Kelsen afasta do Direito elementos morais, políticos e sociológicos. O ordenamento é escalonado: cada norma busca validade na norma superior, até a norma fundamental (Grundnorm), que não é posta, mas pressuposta, como condição lógico-transcendental de validade de todo o sistema.',
      'Hans Kelsen, Teoria Pura do Direito',
    ],
    [
      'Aristóteles: justiça distributiva × corretiva',
      'Distributiva: proporcional (geométrica) · corretiva: igualdade aritmética · equidade corrige a lei',
      'A justiça distributiva reparte bens e honras conforme o mérito de cada um (igualdade proporcional, geométrica). A justiça corretiva (ou comutativa) regula as relações entre particulares, voluntárias ou involuntárias, por igualdade aritmética. A equidade corrige a lei quando ela falha por ser geral.',
      'Aristóteles, Ética a Nicômaco, Livro V',
    ],
    [
      'Hart: regras primárias e secundárias',
      'Primárias: deveres · secundárias: reconhecimento, alteração, julgamento',
      'Para Hart, o Direito é a união de regras primárias (que impõem deveres) e secundárias (que tratam das primárias). As secundárias são: de reconhecimento (identifica o que é direito válido), de alteração (como criar e mudar regras) e de julgamento (quem decide e como). Nos casos difíceis, há "textura aberta" e o juiz tem discricionariedade.',
      'H. L. A. Hart, O Conceito de Direito',
    ],
    [
      'Dworkin: regras × princípios',
      'Regras: tudo ou nada · princípios: dimensão de peso · juiz Hércules · resposta correta',
      'Dworkin critica o positivismo de Hart: o Direito também é feito de princípios. Regras se aplicam na forma "tudo ou nada"; princípios têm dimensão de peso. Mesmo nos casos difíceis há uma resposta correta, que o juiz ideal (Hércules) encontra pela integridade do Direito, sem discricionariedade forte.',
      'Ronald Dworkin, Levando os Direitos a Sério',
    ],
    [
      'Alexy: princípios e ponderação',
      'Mandamentos de otimização · ponderação · adequação, necessidade, proporcionalidade estrita',
      'Para Alexy, princípios são mandamentos de otimização: devem ser realizados na maior medida possível, dentro das possibilidades fáticas e jurídicas. Conflitos de regras se resolvem por invalidade ou exceção; colisões de princípios, por ponderação, aplicando a máxima da proporcionalidade (adequação, necessidade e proporcionalidade em sentido estrito).',
      'Robert Alexy, Teoria dos Direitos Fundamentais',
    ],
    [
      'Bobbio: critérios para antinomias',
      'Hierárquico · cronológico · especialidade',
      'Para Bobbio, o ordenamento deve ser coerente, e as antinomias se resolvem por três critérios: hierárquico (norma superior prevalece), cronológico (posterior revoga anterior) e da especialidade (especial prevalece sobre geral). Se os critérios conflitarem, há antinomia de segundo grau; em regra, o hierárquico prevalece.',
      'Norberto Bobbio, Teoria do Ordenamento Jurídico',
    ],
  ],

  eleitoral: [
    [
      'Alistamento e voto',
      'Obrigatório: 18 a 70 anos · facultativo: analfabetos, maiores de 70 e de 16 a 18',
      'O alistamento eleitoral e o voto são obrigatórios para os maiores de 18 anos e facultativos para os analfabetos, os maiores de 70 anos e os maiores de 16 e menores de 18 anos. Não podem se alistar os estrangeiros e, durante o serviço militar obrigatório, os conscritos.',
      'Art. 14, §§ 1º e 2º, da CF',
    ],
    [
      'Inelegibilidade absoluta',
      'Inalistáveis (estrangeiros, conscritos) e analfabetos',
      'São inelegíveis para qualquer cargo os inalistáveis e os analfabetos. O analfabeto pode votar (facultativamente), mas não pode ser votado.',
      'Art. 14, § 4º, da CF',
    ],
    [
      'Inelegibilidade reflexa',
      'Cônjuge e parentes até 2º grau do chefe do Executivo, no território · salvo reeleição',
      'São inelegíveis, no território de jurisdição do titular, o cônjuge e os parentes consanguíneos ou afins, até o segundo grau ou por adoção, do Presidente, do Governador ou do Prefeito, ou de quem os tenha substituído nos 6 meses anteriores ao pleito, salvo se já titular de mandato eletivo e candidato à reeleição. A dissolução do vínculo conjugal durante o mandato não afasta a inelegibilidade (SV 18).',
      'Art. 14, § 7º, da CF; Súmula Vinculante 18',
    ],
    [
      'Desincompatibilização do chefe do Executivo',
      'Para outro cargo: renunciar até 6 meses antes · reeleição: não precisa',
      'Para concorrerem a outros cargos, o Presidente, os Governadores e os Prefeitos devem renunciar aos respectivos mandatos até 6 meses antes do pleito. Para a reeleição (um único período subsequente), não precisam se afastar.',
      'Art. 14, §§ 5º e 6º, da CF',
    ],
    [
      'Princípio da anualidade eleitoral',
      'Lei que altera o processo eleitoral vale já, mas não na eleição em até 1 ano',
      'A lei que alterar o processo eleitoral entra em vigor na data de sua publicação, mas não se aplica à eleição que ocorra até 1 ano da data de sua vigência. O STF entende que a regra é garantia individual do eleitor e cláusula pétrea, e a aplica também a mudanças bruscas de jurisprudência do TSE.',
      'Art. 16 da CF',
    ],
    [
      'Ação de impugnação de mandato eletivo (AIME)',
      '15 dias após a diplomação · abuso de poder econômico, corrupção ou fraude · segredo de justiça',
      'O mandato eletivo pode ser impugnado na Justiça Eleitoral em 15 dias contados da diplomação, com provas de abuso do poder econômico, corrupção ou fraude. A ação tramita em segredo de justiça, e o autor responde se agir de forma temerária ou de manifesta má-fé.',
      'Art. 14, §§ 10 e 11, da CF',
    ],
  ],

  financeiro: [
    [
      'Leis orçamentárias',
      'PPA · LDO · LOA · iniciativa do Executivo',
      'Leis de iniciativa do Poder Executivo estabelecem o plano plurianual (diretrizes, objetivos e metas para 4 anos), as diretrizes orçamentárias (metas e prioridades, orienta a LOA) e os orçamentos anuais. A LOA compreende o orçamento fiscal, o de investimento das estatais e o da seguridade social.',
      'Art. 165 da CF',
    ],
    [
      'Princípio da exclusividade',
      'LOA só trata de receita e despesa · salvo créditos suplementares e operações de crédito',
      'A lei orçamentária anual não pode conter dispositivo estranho à previsão da receita e à fixação da despesa. Não se incluem na proibição a autorização para abertura de créditos suplementares e a contratação de operações de crédito, ainda que por antecipação de receita (ARO).',
      'Art. 165, § 8º, da CF',
    ],
    [
      'Créditos adicionais',
      'Suplementar: reforço · especial: sem dotação · extraordinário: urgente e imprevisível (MP)',
      'Créditos suplementares reforçam dotação existente; especiais atendem despesa sem dotação específica (ambos dependem de autorização legislativa e indicação de recursos). Créditos extraordinários atendem despesas imprevisíveis e urgentes, como guerra, comoção interna ou calamidade pública, e na União são abertos por medida provisória.',
      'Art. 41 da Lei 4.320/64; arts. 62 e 167, V e § 3º, da CF',
    ],
    [
      'Regra de ouro',
      'Operações de crédito não podem superar despesas de capital',
      'É vedada a realização de operações de crédito que excedam o montante das despesas de capital, ressalvadas as autorizadas mediante créditos suplementares ou especiais com finalidade precisa, aprovados pelo Legislativo por maioria absoluta. Objetivo: não se endividar para pagar despesas correntes.',
      'Art. 167, III, da CF',
    ],
    [
      'Limites de despesa com pessoal (LRF)',
      'União 50% · Estados 60% · Municípios 60% da receita corrente líquida',
      'A despesa total com pessoal não pode exceder, em cada período de apuração, 50% da receita corrente líquida na União e 60% nos Estados e Municípios. A LRF reparte esses percentuais entre os Poderes e prevê limite prudencial (95% do limite) com vedações.',
      'Arts. 19, 20 e 22 da LC 101/2000 (LRF)',
    ],
    [
      'Precatórios',
      'Ordem cronológica · alimentares têm preferência · superpreferência: idosos, doentes graves, PcD',
      'Os pagamentos da Fazenda decorrentes de sentença são feitos na ordem cronológica dos precatórios. Os débitos de natureza alimentícia têm preferência sobre os demais. Os titulares com 60 anos ou mais, portadores de doença grave ou pessoas com deficiência têm superpreferência, até o triplo do valor da requisição de pequeno valor (RPV). Débitos de pequeno valor dispensam precatório.',
      'Art. 100, §§ 1º a 3º, da CF',
    ],
  ],

  previdenciario: [
    [
      'Aposentadoria programada (RGPS)',
      '65 anos (H) e 62 (M) · 20 anos de contribuição (H) e 15 (M)',
      'Após a EC 103/2019, a aposentadoria no RGPS exige 65 anos de idade para homens e 62 para mulheres, com tempo mínimo de contribuição de 20 anos (homens) e 15 anos (mulheres). Homens filiados antes da reforma mantêm 15 anos de contribuição. Há regras de transição para quem já era segurado.',
      'Art. 201, § 7º, I, da CF; art. 19 da EC 103/2019',
    ],
    [
      'Período de graça',
      '12 meses sem contribuir (até 24 com 120 contribuições; +12 se desempregado) · facultativo: 6',
      'O segurado mantém a qualidade de segurado, sem contribuir, por até 12 meses após cessar as contribuições. O prazo é prorrogado para 24 meses se ele já pagou mais de 120 contribuições sem interrupção que gere perda da qualidade, e acrescido de 12 meses se estiver desempregado e comprovar isso. Para o segurado facultativo, o prazo é de 6 meses.',
      'Art. 15 da Lei 8.213/91',
    ],
    [
      'Carência do benefício por incapacidade',
      '12 contribuições · dispensada em acidente de qualquer natureza e doenças graves listadas',
      'O auxílio por incapacidade temporária e a aposentadoria por incapacidade permanente exigem 12 contribuições mensais. A carência é dispensada em caso de acidente de qualquer natureza ou causa, de doença profissional ou do trabalho, e das doenças graves listadas pelos Ministérios da Saúde e da Previdência.',
      'Arts. 25, I, e 26, II, da Lei 8.213/91',
    ],
    [
      'Pensão por morte',
      'Sem carência · cota familiar 50% + 10% por dependente, até 100%',
      'A pensão por morte independe de carência, mas o falecido deve ter qualidade de segurado. Após a EC 103/2019, o valor é uma cota familiar de 50% da aposentadoria (recebida ou a que teria direito por incapacidade permanente), mais 10% por dependente, até 100%. As cotas não se revertem quando um dependente perde essa condição.',
      'Art. 26, I, da Lei 8.213/91; art. 23 da EC 103/2019',
    ],
    [
      'Classes de dependentes',
      '1ª: cônjuge, companheiro, filho até 21 · 2ª: pais · 3ª: irmão até 21 · classe anterior exclui a seguinte',
      'São dependentes: (1ª classe) cônjuge, companheiro e filho menor de 21 anos ou inválido ou com deficiência; (2ª) os pais; (3ª) o irmão menor de 21 anos ou inválido ou com deficiência. A existência de dependente de uma classe exclui as seguintes. A dependência econômica da 1ª classe é presumida; a das demais deve ser comprovada.',
      'Art. 16 da Lei 8.213/91',
    ],
    [
      'Salário-maternidade',
      '120 dias · sem carência (STF) · prorrogação após alta em internação longa',
      'O salário-maternidade é devido por 120 dias. O STF (ADIs 2.110 e 2.111, 2024) declarou inconstitucional a carência de 10 contribuições para contribuintes individuais, facultativas e seguradas especiais. A Lei 15.222/2025 permite prorrogar o benefício por até 120 dias após a alta hospitalar, quando houver internação prolongada da mãe ou do recém-nascido ligada ao parto.',
      'Arts. 25 e 71 da Lei 8.213/91; STF, ADIs 2.110 e 2.111; Lei 15.222/2025',
    ],
  ],
};

// Cards novos entram depois dos originais da mesma disciplina, então os ids antigos
// (e o progresso guardado) continuam valendo.
for (const [d, lista] of Object.entries(EXTRAS)) bruto[d] = [...(bruto[d] ?? []), ...lista];

export const REVISAO: CardRevisao[] = Object.entries(bruto).flatMap(([d, lista]) =>
  lista.map(([termo, desc, exp, ref, dica, ex], i) => ({
    id: `r-${d}-${String(i + 1).padStart(2, '0')}`,
    d,
    termo,
    desc,
    exp,
    ref,
    dica: dica || undefined,
    ex: ex || undefined,
  })),
);
