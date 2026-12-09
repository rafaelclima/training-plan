# Training Plan — 4x Musculação + 4x Corrida

Página estática para acompanhar o planejamento semanal. Feita para publicar no GitHub Pages e abrir de qualquer lugar.

## O que tem aqui

- `index.html` — todo o conteúdo do plano (quadro + detalhes + ritmos + regras)
- `index-celular.html` — versão tudo-em-1 (CSS/JS inline) para abrir direto no celular via arquivo. Gerado, não editar à mão.
- `styles.css` — visual + versão de impressão (só o quadro sai na impressão)
- `app.js` — checks salvos no navegador, barra 0/8, semana e botão imprimir
- `README.md` — este arquivo
- `AGENTS.md` — instruções para uma LLM alterar o plano sem quebrar nada

Perfil: 38 anos, 174cm, 97kg, 5km ~30min, sem dor. Manhã = rua, noite = academia 1h. OFF sex/dom. Rua só fácil/longão, intervalado na esteira.

## Rodar local

Opção 1 — só abrir:
- no PC: abra `index.html` no navegador
- no celular via arquivo (Meus Arquivos > Download): abra `index-celular.html`, não o `index.html`. O Android bloqueia CSS/JS externos no `file://`, por isso a versão celular é tudo-em-1.

Opção 2 — servidor local (recomendado):
```bash
cd training-plan
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Publicar no GitHub Pages

1. Crie um repositório novo no GitHub, ex: `training-plan`
2. Suba esta pasta como raiz do repo:
```bash
cd training-plan
git init
git add .
git commit -m "meu plano de treino"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/training-plan.git
git push -u origin main
```
3. No GitHub: Settings → Pages → Deploy from branch → `main` / `/ (root)` → Save
4. Acesse `https://SEU-USUARIO.github.io/training-plan/`

Não precisa de build. É só HTML/CSS/JS puro.

## Como gerar no app (musculação)

Só máquinas + cabos, como no seu print. Marque Cardio junto sempre — o controle do cardio fica no outro app.
Só informe o grupo muscular, o app gera os exercícios:

- SEG noite: Peito + Tríceps + Ombros | 45min | Máq+Cabos ON | Cardio ON junto (+ 22-25' esteira Z2 por fora)
- TER noite: sem ficha — só esteira manual 6x2' (use Dia livre). Cardio no outro app.
- QUA noite: Costas + Bíceps + Abdômen | 45min | Máq+Cabos ON | Cardio ON junto
- QUI noite: Pernas + Glúteos + Panturrilha | 60min | Máq+Cabos ON | Cardio ON junto (RIR 2-3, sem falha)
- SAB noite na academia Preventivo leve 45': Glúteos + Panturrilha + Abdômen | 45min | Máq+Cabos ON | Cardio ON junto. Não marcar Pernas para não gerar pesado. RPE 4-5, RIR 4-5, ~50-60% carga, sem falha.

## Como pedir mudança para uma LLM

Abra o `AGENTS.md` junto na conversa e diga o que quer, ex:
- "aumentar o longão para 12km mantendo 1h por turno"
- "trocar o intervalado de terça para 8x400m"
- "mover o inferior de quinta para quarta"

A LLM deve editar só `index.html` para textos/treinos e `app.js` só se mudar a lista de checks.
