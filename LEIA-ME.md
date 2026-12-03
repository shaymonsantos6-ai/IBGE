# Passa Aí – Recenseador IBGE (12º Censo Agro)

App de estudo gamificado: trilha de módulos (aula → questões), simulado oficial (60 questões / 4h, nos moldes do Edital 03/2026), simulado personalizado, revisão espaçada (1-3-7-15-30 dias), caderno de erros, XP, níveis, sequência de dias, meta diária e conquistas.

## Arquivos
- `index.html` – o app (telas, motor de questões, simulado, progresso, Termos de Uso e Política de Privacidade)
- `content-*.js` – aulas e questões básicas de cada disciplina
- `extra-*.js` – questões adicionais (total: 452 = 212 Técnicos, 120 Português, 120 Matemática)
- `apostila-passa-ai.pdf` – a apostila completa (147 páginas), também baixável pelo app

## ANTES DE PUBLICAR: preencha seus dados
Abra `index.html`, procure `CONFIG` e preencha: nome/razão social, CPF/CNPJ, e-mail de contato e (opcional) a data de desativação.
Enquanto estiverem vazios, os Termos e a Política mostram "[preencher: ...]" em destaque.

## Como publicar (grátis)
**Netlify:** entre em app.netlify.com → "Add new site" → "Deploy manually" → arraste a pasta com todos os arquivos. Pronto.
**Vercel:** `npx vercel` dentro da pasta, ou importe a pasta por um repositório do GitHub.

O progresso do aluno fica salvo no navegador dele (localStorage). Em Progresso → Ajustes, o aluno pode copiar um código para levar o progresso a outro aparelho.

## Como adicionar questões
Em cada `content-*.js`, cada questão segue este formato:
```js
{s:'Enunciado', o:['alt 1','alt 2','alt 3','alt 4','alt 5'], a:1, e:'Explicação', n:2}
```
`a` é a posição da alternativa certa (0 = primeira). As alternativas são embaralhadas na tela. `n` é a dificuldade (1 a 3).

## Antes de vender – importante
- O acesso ainda NÃO é protegido: quem tiver o link usa o app. A próxima etapa é login + liberação automática pela Cakto (webhook) com Supabase.
- Não use o logotipo oficial do IBGE na marca ou nas peças de venda; deixe claro que o produto é independente (o rodapé do app já diz isso).
- O conteúdo técnico foi escrito a partir de um resumo da apostila oficial "Conhecimentos básicos para o 12º Censo Agropecuário, Florestal e Aquícola". Confira os módulos de Técnicos com o PDF oficial do site da Cesgranrio antes de vender.
