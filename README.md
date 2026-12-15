# Vade Cards — revisão da OAB 1ª fase

App de celular (PWA) para revisar a 1ª fase do Exame de Ordem. Funciona no iPhone e no Android,
sem loja de aplicativos e sem internet depois de instalado. Visual em vermelho e azul, com fundo neutro.

## Abas

**Revisão:** 1.000 cards curtos, focados em palavras-chave, em 20 disciplinas, distribuídos pelo peso na prova
(Ética 179; Constitucional, Civil, Processo Civil e Penal cerca de 80 cada; as de 5 questões cerca de 60;
Empresarial 45; as de 2 questões cerca de 15).
- Na frente aparece a **descrição** (palavras-chave) e no verso o **item** (instituto, regra ou prazo). Um botão troca a ordem: item na frente e descrição no verso. Dá para trocar na tela inicial ou durante o estudo.
- O botão **(i)** no canto do card abre a explicação detalhada e a base legal.
- **Repetição espaçada:** depois de virar, você marca *Errei*, *Difícil*, *Bom* ou *Fácil*, e o app agenda a próxima revisão.
- Cada card traz a **palavra-chave em destaque**, uma **dica para memorizar** e um **exemplo prático**.
- **Outros jeitos de treinar:** *Completar lacuna* (o card esconde a palavra-chave e você escolhe a certa) e *Certo ou errado* (às vezes um detalhe vem trocado).

**Questões:** 1.071 questões: 999 das provas oficiais da FGV (35º ao 47º Exame, com gabarito definitivo, sem as anuladas nem as desatualizadas) e 72 autorais no estilo da FGV, com explicação.
- Você marca a alternativa e confirma. O app diz na hora se está **certo ou errado**, mostra a correta e explica.
- As alternativas mudam de ordem a cada vez. Primeiro vêm as que você errou e as que nunca fez. Dá para refazer só as erradas.
- No fim aparece um **relatório**: nota, acertos por disciplina e a lista de questões, cada uma com sua resposta, a correta e a explicação.

**Progresso:** dias seguidos, cards dominados, acerto na revisão e nas questões, gráfico de 14 dias,
desempenho por disciplina, ajustes e backup do progresso em arquivo.

> As questões oficiais trazem o gabarito definitivo da FGV, mas não têm explicação própria. As autorais têm explicação e base legal.

## Peso das disciplinas (filtro "Todas")

As duas abas têm filtro por disciplina. Com **Todas** (ou várias disciplinas marcadas), o sorteio segue
o número de questões de cada disciplina na prova de 80 questões:

| Questões | Disciplinas |
|---|---|
| 8 | Ética |
| 6 | Constitucional, Civil, Processo Civil, Penal, Processo Penal |
| 5 | Trabalho, Processo do Trabalho, Administrativo, Tributário |
| 4 | Empresarial |
| 2 | Direitos Humanos, ECA, Consumidor, Ambiental, Internacional, Filosofia, Eleitoral, Financeiro, Previdenciário |

O edital não fixa esses números, mas a FGV repete essa divisão desde o 38º Exame, quando entraram
Eleitoral, Financeiro e Previdenciário. Se ela mudar, altere `peso` em `src/data/disciplinas.ts`.

Na prática, Ética aparece cerca de 4 vezes mais que uma disciplina de 2 questões: em cada sorteio, a disciplina
é escolhida com probabilidade proporcional ao peso. Na revisão, isso vale para os cards novos do dia e para a
ordem dos cards a revisar.

## Atualização do conteúdo

Revisado em dezembro de 2026. Inclui, entre outras:
- **Lei 15.472/2026:** os honorários advocatícios passam a ter natureza alimentar expressa no Estatuto.
- **Lei 15.438/2026:** prazo de queixa e representação de 12 meses em violência doméstica contra a mulher.
- **Lei 15.272/2025:** veda prisão preventiva fundada só na gravidade abstrata do crime.
- Reforma tributária (EC 132/2023 e LC 214/2025) e a situação do projeto do novo Código Civil (PL 4/2025, ainda não aprovado).

No computador: **espaço** vira o card, **1 a 4** escolhem a nota e **i** abre a explicação. Nas questões, **A a D** marcam e **Enter** confirma.

## Colocar no ar (GitHub Pages)

1. No repositório, abra **Settings › Pages** e, em *Build and deployment › Source*, escolha **GitHub Actions**.
2. A cada envio para a `main`, o app é publicado em `https://SEU-USUARIO.github.io/flashcards-OAB/`.

> O GitHub Pages só publica repositórios **privados** em planos pagos (GitHub Pro). No plano gratuito, torne o repositório público em *Settings › General › Danger Zone*.

### Instalar no celular

- **iPhone:** abra o endereço no **Safari**, toque em **Compartilhar** e depois em **Adicionar à Tela de Início**.
- **Android:** abra no **Chrome** e toque em **Instalar app** (ou ⋮ › *Adicionar à tela inicial*).

## Desenvolvimento

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera a pasta dist/
```

| Arquivo | O que tem |
|---|---|
| `src/data/revisao.ts` | Cards de revisão (item, descrição, explicação, base legal) |
| `src/data/questoes.ts` | Questões (enunciado, alternativas, correta, explicação) |
| `src/data/disciplinas.ts` | Disciplinas e peso no edital |
| `src/lib/sorteio.ts` | Sorteio ponderado pelo peso do edital |
| `src/lib/srs.ts` | Algoritmo de repetição espaçada |
| `src/lib/store.ts` | Progresso salvo no aparelho, montagem das sessões e estatísticas |
| `src/screens/` | Telas: Revisão, Questões (com relatório) e Progresso |

### Adicionar ou corrigir cards

Os cards novos ficam em `src/data/cards/` e são `['item', 'descrição · com {palavra-chave|errada|errada}', 'explicação', 'base legal', 'dica', 'exemplo']`. O separador ` · ` vira tópicos; o trecho entre chaves aparece em negrito e vira a lacuna nos treinos, com as alternativas erradas depois da barra. Em `src/data/questoes.ts`, cada questão é `['enunciado', [A, B, C, D], índice da correta, 'explicação', 'base legal']`. O progresso é guardado pela posição na lista (ex.: `r-etica-03`, `q-etica-03`), então:

- **adicione** itens novos sempre no **fim** da lista da disciplina;
- **corrija** o texto no próprio lugar;
- **não apague nem reordene** itens existentes (isso embaralharia o progresso de quem já estudou).

> Os cards são um resumo para revisão. Confira sempre o texto atualizado da lei e a jurisprudência mais recente.

### Versão como página no Claude

`ARTEFATO=1 npm run build` gera a pasta `dist-claude/`: o mesmo app, sem o modo offline e com as fontes
vindas do Google Fonts, que é o que a página do Claude permite carregar.
