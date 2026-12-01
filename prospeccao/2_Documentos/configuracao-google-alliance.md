# 🗂️ Configuração Google — Alliance Project (conta allianceconsultoriaal@gmail.com)

Guia para montar a organização do projeto na conta **allianceconsultoriaal@gmail.com**,
com uma **pasta única** no Drive e sincronização com celular + PC.

---

## ✅ Conta e Simplificação
- Usar **UNICAMENTE**: `allianceconsultoriaal@gmail.com`
- Fora da ferramenta de login, use essa conta em todos os apps Google no celular e PC.
- **No celular:** instale os apps **Drive, Docs, Sheets, Agenda, Tasks e Gmail**
  e faça login com essa conta (Android/iOS/iOS).

---

## 📁 PASSO 1 — Pasta única no Drive

1. Acesse `drive.google.com` (logado na conta)
2. Clique em **"Novo" → "Nova pasta"**
3. Nome: **`Alliance Project`**
4. Entre nela e crie as subpastas:
   - `1_Planilhas`
   - `2_Documentos`
   - `3_Imagens_Criativos`
   - `4_Propostas_Entregues`

---

## 📊 PASSO 2 — As 4 Planilhas (dentro de `1_Planilhas`)

Crie/compartilhe estas planilhas (o `planilha-prospeccao.csv` já está na pasta do site):

1. **`01_Leads_Formulario`** — o formulário da página JÁ envia aqui (via Apps Script)
2. **`02_Funil_Prospeccao`** — controle de contatos (importe `planilha-prospeccao.csv` como base)
3. **`03_Controle_Financeiro`** — vendas, valores, prazos dos 3 pacotes
4. **`04_Calendario_Conteudo`** — posts/vídeos orgânicos

### Como importar a planilha CSV existente para dentro do processo
1. Abra `sheets.google.com` → **"Novo" → "Importação de arquivo"**
2. Selecione o arquivo da planilha:
   `D:\Downloads\Projetos\Alliance Criative\site-alliance\prospeccao\planilha-prospeccao.csv`
3. O Sheets criará uma planilha com as colunas do funil → renomeie para `02_Funil_Prospeccao`

---

## 📅 PASSO 3 — Agenda: 3 blocos diários recorrentes

1. Abra `calendar.google.com` (conta)
2. Clique em **"Criar"** e configure **3 eventos RECORRENTES** (seg–sex):

| Bloco | Horário | Cor | Descrição |
|---|---|---|---|
| 🎯 **Prospecção Ativa** | 09:00–10:30 | Vermelho | 10–20 contatos + anotar problema de cada |
| 🎨 **Produção** | 14:00–15:00 | Azul | vídeos/criativos + responder leads |
| 🔁 **Acompanhamento** | 18:00–18:30 | Verde | seguimentos +2/+5/+10 + atualizar planilha |

3. Ative **notificações:** no "Adicionar notificação" escolha **"Pop-up"** e **"E-mail"** (avisa no celular e PC).

---

## ✅ PASSO 4 — Google Tasks (4 listas)

Em `tasks.google.com` (ou painel do Gmail/Agenda) crie:

1. **Prospecção Hoje** → 10–20 contatos · 1 vídeo demo · atualizar planilha
2. **Seguimentos** → +2 [empresa] · +5 [empresa] · +10 [empresa]
3. **Entregas** → diagnóstico/proposta/vídeo p/ [empresa]
4. **Rotina & Metas** → postar conteúdo · revisar metas da semana

> O Google Tasks aparece no celular (app Tasks) e no painel lateral do Gmail/Agenda no PC.

---

## 📄 PASSO 5 — Documentos (dentro de `2_Documentos`)

1. **`Modelo_Diagnostico_Grátis`** — usa a estrutura do `modelo-diagnostico.md`
2. **`Modelo_Proposta_Comercial`** — os 3 pacotes com valores
3. **`Scripts_Qualificacao`** — mensagens do `mensagens-por-canal.md`

---

## 🔔 PASSO 6 — Ser informado no celular + PC

- **Agenda:** ativar notificações pop-up + e-mail (App no celular + web no PC)
- **Gmail:** ativar alertas de novos leads (novo e-mail quando formulário recebido — via script)
- **Sheets:** configurar notificação "quando linhas são adicionadas"
- **Tasks:** fixar no painel lateral do Gmail/Agenda no PC

---

## 🧩 NÍVEL 2 — Automação (opcional, recomendada)

Para aviso automático no celular quando chegar lead + criação de tarefa + lembrete de seguimento,
veja o arquivo `script-automacao-google.gs` (Google Apps Script). Ele estende o script
já usado no formulário para:
- enviar e-mail ao dono (você) quando houver lead novo
- criar/lembrar tarefa de seguimento
- registrar na Agenda o lembrete
