# Vade Cards — revisão da OAB 1ª fase

App de celular (PWA) com flash cards para revisar as disciplinas da 1ª fase do Exame de Ordem.
Funciona no iPhone e no Android, sem loja de aplicativos e sem internet depois de instalado.

- **171 cards** em 17 disciplinas, cada um com a base legal (artigo, súmula ou tema).
- **Repetição espaçada:** depois de ver a resposta, você marca *Errei*, *Difícil*, *Bom* ou *Fácil*. O app agenda a próxima revisão de cada card: o que você erra volta logo, e o que você sabe bem demora mais a voltar.
- **Filtro por disciplina:** estude todas, só algumas ou toque numa disciplina para revisar só ela.
- **Progresso:** dias seguidos estudando, taxa de acerto, cards dominados, gráfico dos últimos 14 dias e desempenho por disciplina.
- **Dados:** ficam só no aparelho. Na aba *Progresso* dá para exportar e importar um arquivo de backup.

## Como funciona a revisão

| Botão | Card novo | Card já estudado |
|---|---|---|
| Errei | volta nesta sessão | volta nesta sessão e reinicia o intervalo |
| Difícil | amanhã | intervalo × 1,2 |
| Bom | 2 dias | intervalo × fator de facilidade (começa em 2,5) |
| Fácil | 4 dias | intervalo × fator × 1,3 |

Um card é **dominado** quando o intervalo chega a 21 dias. O número de cards novos por dia (padrão 15) é ajustável.

No computador: **espaço** mostra a resposta e **1 a 4** escolhem o botão.

## Colocar no ar (GitHub Pages)

1. No repositório, abra **Settings › Pages** e, em *Build and deployment › Source*, escolha **GitHub Actions**.
2. A cada envio para a `main`, o app é publicado em `https://SEU-USUARIO.github.io/oab-flashcards/`.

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
| `src/data/cards.ts` | Todos os cards, por disciplina |
| `src/data/disciplinas.ts` | Lista de disciplinas |
| `src/lib/srs.ts` | Algoritmo de repetição espaçada |
| `src/lib/store.ts` | Progresso salvo no aparelho, montagem das sessões e estatísticas |
| `src/screens/` | Telas: Estudar, sessão de estudo e Progresso |

### Adicionar ou corrigir cards

Em `src/data/cards.ts`, cada card é `['pergunta', 'resposta', 'base legal']`. O progresso é guardado pela posição do card na lista (ex.: `etica-03`), então:

- **adicione** cards novos sempre no **fim** da lista da disciplina;
- **corrija** o texto no próprio lugar;
- **não apague nem reordene** cards existentes (isso embaralharia o progresso de quem já estudou).

> Os cards são um resumo para revisão. Confira sempre o texto atualizado da lei e a jurisprudência mais recente.
