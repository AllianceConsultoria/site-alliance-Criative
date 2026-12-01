# 🔗 GUIA DE INTEGRAÇÃO COMPLETA — Google (Agenda + Keep + Tasks + Sheets + Drive)

> Como conectar TODOS os apps Google em UM fluxo para nunca perder metas
> e ser avisado no celular + PC. Conta: allianceconsultoriaal@gmail.com

---

## 🧩 O "mapa de conexão" (como tudo se encaixa)

```
                    ┌─────────────┐
                    │  GOOGLE     │
                    │  DRIVE      │  ← Centro de arquivos (planilhas, docs)
                    └─────┬───────┘
                          │
        ┌─────────────────┼───────────────────┐
        ▼                 ▼                   ▼
  ┌────────────┐    ┌────────────┐      ┌────────────┐
  │  SHEETS    │    │   AGENDA   │      │  DOCS      │
  │ (planilhas)│    │  (timer)   │      │ (propostas)│
  └─────┬──────┘    └─────┬──────┘      └────────────┘
        │                 │
        ▼                 ▼
  ┌────────────┐    ┌────────────┐
  │   TASKS    │◄──▶│   KEEP     │
  │ (listas)   │    │ (notas)    │
  └────────────┘    └────────────┘
```

**Lógica do fluxo:**
- **Agenda** = o "relógio" (blocos de rotina e lembretes de tempo)
- **Tasks** = as "ações" (o que fazer — contatos, seguimentos, entregas)
- **Keep** = as "anotações rápidas" (ideias, scripts, ganchos, ideias de cliente)
- **Sheets** = os "dados" (leads, funil, financeiro)
- **Drive** = o "armazenamento" (tudo junto-pastas)

---

## ✅ PASSO 1 — Conectar os apps no celular (uma vez só)

No seu celular (Android ou iPhone), instale e faça login com `allianceconsultoriaal@gmail.com`:
1. **Google Agenda** (Calendar)
2. **Google Tasks**
3. **Google Keep**
4. **Google Drive**
5. **Google Sheets**
6. **Gmail**

> Depois de logar em UM app, os outros costumam "lembrar" a conta.

---

## 📅 PASSO 2 — Agenda: o coração do tempo (já definido)

Crie 3 blocos diários recorrentes (seg-sex) — já constam no guia anterior:
- 🎯 **09:00–10:30 Prospecção** (vermelho)
- 🎨 **14:00–15:00 Produção** (azul)
- 🔁 **18:00–18:30 Acompanhamento** (verde)

**Dica de integração:** em cada evento, **adicione uma nota** na descrição com o
link da planilha: `link_da_planilha_funil`. Assim, ao clicar no evento no celular,
você já abre direto a planilha.

---

## ✅ PASSO 3 — Tasks: as ações (lista mestra)

No **Google Tasks** (`tasks.google.com`) crie as 4 listas e vá marcando o que conclui:

**Lista 1: PROSPECÇÃO HOJE**
- [ ] 10–20 contatos (referência: planilha)
- [ ] 1 vídeo demo
- [ ] Atualizar planilha do funil

**Lista 2: SEGUIMENTOS**
- [ ] +2 [empresa]
- [ ] +5 [empresa]
- [ ] +10 [empresa]

**Lista 3: ENTREGAS / DIAGNÓSTICOS**
- [ ] Diagnóstico p/ [empresa] — até 24h
- [ ] Proposta p/ [empresa]

**Lista 4: ROTINA & METAS**
- [ ] Postar conteúdo orgânico
- [ ] Revisar metas da semana

> 💡 Tasks aparece **embutido no Gmail/Agenda** (painel lateral) no PC,
> e como **app** no celular — sempre visível.

---

## 📝 PASSO 4 — Keep: notas rápidas (o "caderno" do projeto)

Crie **etiquetas** no Google Keep para organizar:
- `#leads` → ideias, curiosidades e contatos quentes
- `#scripts` → mensagens e ganchos de abordagem
- `#ideias` → criativos/conteúdo para clientes
- `#metas` → lembretes de meta do mês

**Exemplos de notas no Keep (útil para não perder nada):**
1. *"[Empresa X] — dono chama José, investe em tráfego, problema: sem landing. Abordar seg."*
2. *"Script 1: elogio + problema + diagnóstico grátis"*
3. *"Meta do mês: R$ 5.000 / 2 clientes"*

> 💡 Keep aceita **lembretes por horário/local** — você pode criar um lembrete
> "Revisar metas" para domingo à noite.

---

## 💾 PASSO 5 — Sheets: os dados (conectar com Tasks+Agenda)

Nas planilhas já criadas, conecte ao fluxo:
1. **02_Funil_Prospeccao** → copiar o link e colar na descrição dos eventos da Agenda
2. Configurar **notificação**: menção → "quando linhas forem adicionadas" (avisa no celular quando chegar lead novo)
3. Importar o CSV dos leads levantados (do prompt) para começar preenchido

---

## 🤖 PASSO 6 — Automação (a "colinha" que cuida de você)

Use o **`script-automacao-google.gs`** (Apps Script) já criado para:
- 🔔 **Avisar no celular** quando chegar lead novo (e-mail)
- ✅ **Criar tarefa** de seguimento automaticamente (Tasks)
- 📅 Registrar lembrete no calendário (opcional)

**Como instalar:**
1. Abra a planilha `01_Leads_Formulario` → **Extensões → Apps Script**
2. Cole o conteúdo de `script-automacao-google.gs`
3. Autorize com sua conta (uma vez)
4. Configure o disparador: **baseado em tempo → a cada 5–10 min**

---

## 📋 PASSO 7 — Rotina diária sincronizada (resumo de 5 min)

| Hora | Facebook | Onde | Ação |
|---|---|---|---|
| 09:00 | Agenda | WhatsApp/IG | Enviar mensagens |
| 10:00 | Tasks | — | Marcar contatos feitos |
| 14:00 | Agenda | Edição | Criativos/vídeos |
| 15:00 | Tasks | — | Marcar produção |
| 18:00 | Agenda | Planilha | Atualizar funil + seguimentos |
| 18:20 | Tasks | — | Confirmar metas do dia |
| Domingo | Keep | — | Revisar metas + planejar semana |

---

## ✅ Checklist final (para não perder nada)

- [ ] Apps instalados com a conta no celular
- [ ] 3 blocos na Agenda com link da planilha
- [ ] 4 listas no Tasks criadas
- [ ] Etiquetas no Keep + notas de leads/scripts
- [ ] Notificação de linha nova no Sheets ativada
- [ ] Script de automação instalado e autorizado
- [ ] Roteiro do dia colado (agenda → ações → dados → notas)
