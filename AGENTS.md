# AGENTS.md — como alterar este plano com uma LLM

> Leia este arquivo antes de alterar qualquer coisa em `training-plan/`.

## Objetivo do repo

Página pessoal e estática do plano semanal: 4x musculação + 4x corrida.
Prioridades: fácil de ler no celular, fácil de imprimir o quadro, sem dependências externas, funciona no GitHub Pages.

## Estrutura (fonte de verdade)

- `index.html` = CONTEÚDO. Todo texto de treino, tabela do quadro, ritmos e regras mora aqui. Edite aqui para mudar treinos.
- `index-celular.html` = GERADO. Versão tudo-em-1 para abrir via `file://` no celular. Nunca editar à mão. Regenerar após qualquer mudança em `index.html`, `styles.css` ou `app.js` inlinando CSS/JS e mantendo os mesmos `data-key`.
- `styles.css` = visual + `@media print` que imprime só `#quadro`. Não quebre os nomes de classe usados no HTML.
- `app.js` = comportamento. Checks com `data-key`, barra de progresso `0/8`, campo semana, persistência em `localStorage` na chave `training-plan-v1`. Não colocar treino dentro do JS.
- Não criar build, framework ou fetch externo. Manter HTML/CSS/JS puros.

## Restrições do atleta (não violar sem pedir)

- Homem, 38a, 174cm, 97kg, ex-133kg, 5km ~30min (pace ~6:00), sem dor atual.
- Manhã = só rua. Noite = só academia. Limite 1h por turno (exceção: longão de sábado pode passar um pouco).
- Semana: SEG noite Sup A + esteira fácil | TER noite intervalado esteira | QUA noite Sup B | QUI manhã fácil + noite inferior | SEX off | SAB manhã longão + noite preventivo | DOM off.
- Total: 4 musculação (SEG, QUA, QUI, SAB-prev) + 4 corrida (SEG-esteira, TER-esteira, QUI-rua, SAB-rua). Rua só fácil/longão. Intervalado só esteira 1% inclinação.
- Ritmos base: fácil 6:50-7:30 / 8,0-8,8 km/h, longão 6:30-7:10, tiro 5:25-5:50 / 10,4-11,0 km/h.
- Segurança articular: sem falha em perna, RIR 2-3, progressão ≤10%/semana, deload a cada 4ª semana, 2 OFFs (sex/dom).
- App de musculação (máx 3 grupos/dia, só Máquinas+Cabos ON, Cardio marcado junto mas controlado no outro app): SEG Peito+Tríceps+Ombros 45min | TER sem ficha (só esteira manual) | QUA Costas+Bíceps+Abdômen 45min | QUI Pernas+Glúteos+Panturrilha 60min RIR 2-3 | SAB Preventivo na academia Glúteos+Panturrilha+Abdômen 45min RPE 4-5 RIR 4-5 (não marcar Pernas).

## Como fazer mudanças comuns

1. Mudar volume/pace: edite só os `<li>`, `<td>` e `.cell-detail` em `index.html`. Atualize `ritmos` + `detalhes` + `quadro` juntos para não divergir.
2. Mudar o que marcar no app: edite o `.app-box` do dia em `#detalhes` + o `<small>App: ...</small>` do `.board` em `#quadro` + o mapeamento em `README.md` e nesta seção do AGENTS. Manter ≤3 grupos/dia.
3. Trocar dia: mova o `<article>` e as células do `.board` correspondentes. Mantenha 4+4 e os 2 OFFs. Recheque a lógica de pernas (nunca perna pesada na véspera do longo; 48h entre intervalado e inferior pesado).
3. Adicionar/remover check: se mudar a lista de `input[data-key]`, o progresso `0/8` atualiza sozinho (conta os boxes). Mantenha `data-key` únicos e estáveis, ex: `seg-pm-gym`, `ter-pm-run`. Não renomeie à toa (quebra o `localStorage` do usuário).
4. Impressão: `#quadro` é o que imprime. Não coloque informação crítica só fora dele. Teste mental: `Ctrl+P` deve sair 1 página paisagem legível.

## Fazer / não fazer

- FAZER: edições pequenas, texto em pt-BR simples, manter classes CSS existentes, manter responsivo e imprimível.
- NÃO FAZER: adicionar libs/CDN, trocar para SPA/build, guardar dados em servidor, pedir login, mudar chave do storage, prometer diagnóstico médico.
- Sempre manter o aviso educacional: ajustar cargas com professor/médico.

## Validação rápida após editar

- [ ] `index.html` abre direto no navegador sem erro no console
- [ ] `index-celular.html` foi regenerado após a edição e abre no celular com estilo (mesmo conteúdo, CSS/JS inline)
- [ ] Total de checks = 8 (4 musc + 4 corrida) e barra vai a 8/8
- [ ] Quadro, detalhes e ritmos falam o mesmo pace/volume
- [ ] `Ctrl+P` mostra só o quadro em 1 página paisagem
- [ ] Semana salva e zerar semana funcionam (localStorage)

## Exemplos de prompt bom

- "Em AGENTS.md e index.html: aumentar longão de sábado para 75' mantendo 1h nos outros dias e atualizar quadro + detalhes + ritmos."
- "Trocar TER 6x2' por 8x400m a 5:30 com 90s trote, atualizar quadro e detalhe, manter 55'."
- "Mover preventivo de sábado noite para sexta noite e explicar impacto no longão antes de aplicar."
