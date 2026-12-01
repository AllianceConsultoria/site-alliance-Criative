# -*- coding: utf-8 -*-
"""Gera os 3 arquivos Excel de gestão do projeto Alliance:
   1. Controle Financeiro (lucros/viabilidade)
   2. Controle de Presenca (rotina diaria / metas)
   3. Tabela de Precos Avulsos (servicos unitarios)
"""
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

OUT = r"D:\Downloads\Projetos\Alliance Criative\site-alliance\prospeccao\excel"

AZUL = "002942"
DOURADO = "C9A227"
CINZA = "F4F4F5"
VERDE = "C6EFCE"
VERDE_F = "006100"
VERMELHO = "FFC7CE"
VERMELHO_F = "9C0006"

thin = Side(style="thin", color="C0C0C0")
border = Border(left=thin, right=thin, top=thin, bottom=thin)
center = Alignment(horizontal="center", vertical="center", wrap_text=True)
left = Alignment(horizontal="left", vertical="center", wrap_text=True)
money = Alignment(horizontal="right", vertical="center")

def style_title(ws, text, row=1):
    ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=8)
    c = ws.cell(row=row, column=1, value=text)
    c.font = Font(bold=True, size=15, color=AZUL)
    c.alignment = center
    ws.row_dimensions[row].height = 28

def style_sub(ws, text, row=2):
    ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=8)
    c = ws.cell(row=row, column=1, value=text)
    c.font = Font(size=11, italic=True, color="666666")
    c.alignment = center
    ws.row_dimensions[row].height = 18

def header(ws, row, cols, fill=AZUL, font=None):
    for c, h in enumerate(cols, start=1):
        cell = ws.cell(row=row, column=c, value=h)
        cell.fill = PatternFill("solid", fgColor=fill)
        cell.font = font or Font(bold=True, color="FFFFFF", size=11)
        cell.alignment = center
        cell.border = border
    ws.row_dimensions[row].height = 22

# =====================================================================
# 1) CONTROLE FINANCEIRO (lucro / viabilidade)
# =====================================================================
wb = openpyxl.Workbook()

ws = wb.active
ws.title = "Resumo"
style_title(ws, "ALLIANCE — CONTROLE FINANCEIRO (Resumo do Negócio)")
style_sub(ws, "Visão geral de viabilidade — atualize os totais na aba 'Gastos' e 'Vendas'")

resumo = [
    ("META MENSAL (receita alvo)", "R$ 5.000,00", "META"),
    ("CUSTO FIXO MENSAL (estimar)", "R$ 500,00", "CUSTO"),
    ("GASTOS E INVESTIMENTOS (mês atual)", "", "CALC"),
    ("RECEITA DE VENDAS (mês atual)", "", "CALC"),
    ("LUCRO LÍQUIDO DO MÊS", "", "CALC"),
    ("PONTO DE EQUILÍBRIO (mín. p/ não perder)", "", "CALC"),
]
r = 4
for nome, val, tipo in resumo:
    ws.cell(row=r, column=1, value=nome).font = Font(bold=True)
    ws.cell(row=r, column=2, value=val)
    ws.cell(row=r, column=2).alignment = money
    if tipo == "CALC":
        ws.cell(row=r, column=2).number_format = 'R$ #,##0.00'
    r += 1

# ---------------------------------------------------------------------
ws2 = wb.create_sheet("Gastos")
style_title(ws2, "GASTOS E INVESTIMENTOS DO PROJETO")
header(ws2, 4, ["Data", "Descrição do gasto", "Categoria", "Forma de pagamento", "Valor R$"])
gastos = [
    ("2026-08-29", "Domínio / hospedagem (Vercel)", "Ferramentas", "Pix", 0),
    ("", "Ferramentas de IA (imagem/vídeo)", "Ferramentas", "", 0),
    ("", "Internet / energia (proporcional)", "Operacional", "", 0),
    ("", "Publicidade (se houver)", "Marketing", "", 0),
    ("", "Software/assinaturas", "Ferramentas", "", 0),
    ("", "Impostos / taxa de plataforma", "Impostos", "", 0),
    ("", "Transporte (visitas/reuniões)", "Operacional", "", 0),
]
rr = 5
for g in gastos:
    ws2.cell(row=rr, column=1, value=g[0]).border = border
    ws2.cell(row=rr, column=2, value=g[1]).border = border
    ws2.cell(row=rr, column=3, value=g[2]).border = border
    ws2.cell(row=rr, column=4, value=g[3]).border = border
    vc = ws2.cell(row=rr, column=5, value=g[4]); vc.border = border
    vc.number_format = 'R$ #,##0.00'; vc.alignment = money
    rr += 1
# total gastos
tc = ws2.cell(row=rr, column=4, value="TOTAL GASTOS")
tc.font = Font(bold=True); tc.border = border
tot = ws2.cell(row=rr, column=5, value=f"=SUM(E5:E{rr-1})")
tot.font = Font(bold=True); tot.number_format = 'R$ #,##0.00'; tot.border = border; tot.alignment = money

# ---------------------------------------------------------------------
ws3 = wb.create_sheet("Vendas")
style_title(ws3, "RECEITA DE VENDAS")
header(ws3, 4, ["Data", "Cliente / Empresa", "Pacote / Serviço", "Status (Pago/Pendente)", "Valor R$"])
vendas = [
    ("2026-08-29", "", "START - Presença Express", "Pendente", 497),
    ("", "", "PRO - Presença + Criativos", "Pendente", 997),
    ("", "", "PREMIUM - Operação Completa", "Pendente", 1997),
    ("", "", "Serviço avulso (item unitário)", "Pendente", 0),
]
rr = 5
for v in vendas:
    ws3.cell(row=rr, column=1, value=v[0]).border = border
    ws3.cell(row=rr, column=2, value=v[1]).border = border
    ws3.cell(row=rr, column=3, value=v[2]).border = border
    st = ws3.cell(row=rr, column=4, value=v[3]); st.border = border; st.alignment = center
    vc = ws3.cell(row=rr, column=5, value=v[4]); vc.border = border
    vc.number_format = 'R$ #,##0.00'; vc.alignment = money
    rr += 1
tc = ws3.cell(row=rr, column=4, value="TOTAL RECEITA")
tc.font = Font(bold=True); tc.border = border
tot = ws3.cell(row=rr, column=5, value=f"=SUM(E5:E{rr-1})")
tot.font = Font(bold=True); tot.number_format = 'R$ #,##0.00'; tot.border = border; tot.alignment = money

# Resumo com fórmulas referenciando Gastos e Vendas
ws["B5"] = "5000.00"
ws["B6"] = "500.00"
ws["B7"] = "=Gastos!E10"       # total gastos
ws["B8"] = "=Vendas!E9"        # total receita
ws["B9"] = "=B8-B7"            # lucro
ws["B10"] = "=B6"              # ponto de equilíbrio = custo fixo

for c in range(5, 11):
    ws.cell(row=c, column=2).number_format = 'R$ #,##0.00'
    ws.cell(row=c, column=2).alignment = money
ws["B9"].font = Font(bold=True)
if True:
    # realce automático do lucro depende de condição - deixamos simples
    pass
for col in ["A","B","C","D","E"]:
    ws2.column_dimensions[col].width = 22 if col in ("A","B","C") else 16
    ws3.column_dimensions[col].width = 22 if col in ("A","B","C") else 16
ws.column_dimensions["A"].width = 42
ws.column_dimensions["B"].width = 20

wb.save(rf"{OUT}\Controle_Financeiro_Alliance.xlsx")
print("OK 1/3 Controle Financeiro")

# =====================================================================
# 2) CONTROLE DE PRESENCA (rotina diaria / metas)
# =====================================================================
wb2 = openpyxl.Workbook()
ws = wb2.active
ws.title = "Rotina Diária"
style_title(ws, "CONTROLE DE PRESENÇA — ROTINA DIÁRIA DE PROSPECÇÃO")
style_sub(ws, "Marque o que cumpriu a cada dia. Meta: 10-20 contatos/dia.")

header(ws, 4, ["Data", "Dia", "Contatos feitos", "Meta batida?", "Vídeos enviados", "Diagnósticos entregues", "Reuniões", "Observações / Clientes quentes"])

import datetime
hoje = datetime.date.today()
start = hoje - datetime.timedelta(days=6)
dias_semana = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"]
rr = 5
for i in range(15):
    d = start + datetime.timedelta(days=i)
    ws.cell(row=rr, column=1, value=d.strftime("%d/%m/%Y")).border = border
    ws.cell(row=rr, column=2, value=dias_semana[d.weekday()]).border = border
    for c in range(3, 9):
        ws.cell(row=rr, column=c).border = border
        if c in (3,5,6,7):
            ws.cell(row=rr, column=c).number_format = '0'
    ws.row_dimensions[rr].height = 22
    rr += 1
# totais
ws.cell(row=rr, column=2, value="TOTAIS").font = Font(bold=True)
ws.cell(row=rr, column=3, value=f"=SUM(C5:C{rr-1})").font = Font(bold=True)
ws.cell(row=rr, column=5, value=f"=SUM(E5:E{rr-1})").font = Font(bold=True)
ws.cell(row=rr, column=6, value=f"=SUM(F5:F{rr-1})").font = Font(bold=True)
ws.cell(row=rr, column=7, value=f"=SUM(G5:G{rr-1})").font = Font(bold=True)
for c in range(2,9):
    ws.cell(row=rr, column=c).border = border

# Aba 2: Metas semanais
ws2m = wb2.create_sheet("Metas")
style_title(ws2m, "METAS SEMANAIS E MENSAIS")
header(ws2m, 4, ["Meta", "Meta Semanal", "Meta Mensal", "Atual", "Restante"])
metas = [
    ("Contatos feitos", 60, 250, 0, ""),
    ("Respostas (10%)", 6, 25, 0, ""),
    ("Reuniões (5)", 1, 5, 0, ""),
    ("Clientes fechados (2)", 0.5, 2, 0, ""),
    ("Receita (R$)", 1250, 5000, 0, ""),
]
rr = 5
for m in metas:
    ws2m.cell(row=rr, column=1, value=m[0]).font = Font(bold=True)
    ws2m.cell(row=rr, column=2, value=m[1])
    ws2m.cell(row=rr, column=3, value=m[2])
    ws2m.cell(row=rr, column=4, value=m[3])
    ws2m.cell(row=rr, column=5, value=f"=C{rr}-D{rr}")
    for c in range(1,6):
        ws2m.cell(row=rr, column=c).border = border
    rr += 1
for col, w in zip("ABCDE", [24,14,14,12,12]):
    ws2m.column_dimensions[col].width = w
for col, w in zip("ABCDEFGH", [12,8,13,12,13,16,12,30]):
    ws.column_dimensions[col].width = w

wb2.save(rf"{OUT}\Controle_de_Presenca_Alliance.xlsx")
print("OK 2/3 Controle de Presenca")

# =====================================================================
# 3) TABELA DE PREÇOS AVULSOS (serviços unitários)
# =====================================================================
wb3 = openpyxl.Workbook()
ws = wb3.active
ws.title = "Preços Avulsos"
style_title(ws, "ALLIANCE — PREÇOS AVULSOS (Serviços Unitários)")
style_sub(ws, "Valores por item individual — para quem quer só uma melhoria, sem pacote completo")

header(ws, 4, ["Serviço", "Descrição", "Prazo", "Preço R$", "Unidade"])

avulsos = [
    ("Melhoria de imagem/foto (1 un.)", "Edição, correção ou aprimoramento de 1 imagem com IA", "24h", 80, "por imagem"),
    ("Criativo vertical para rede social", "Vídeo/imagem vertical 9:16 para Meta/TikTok/Shorts", "48h", 200, "por peça"),
    ("Kit de 5 criativos verticais", "Vídeos/imagens verticais em série", "5 dias", 900, "por kit"),
    ("Landing page avulsa", "Página única de conversão sem pacote", "5 dias", 1500, "por página"),
    ("Melhoria de landing page existente", "Otimização de página que já existe", "3 dias", 600, "por página"),
    ("Presentação comercial (Gamma)", "Slide profissional de proposta/venda", "3 dias", 400, "por deck"),
    ("Planilha inteligente (precificação/estoque)", "Planilha de controle com fórmulas", "3 dias", 350, "por planilha"),
    ("Plano de conteúdo mensal (4 posts)", "4 peças de conteúdo para redes sociais", "Mensal", 500, "por mês"),
    ("Versão narrada (texto em áudio/vídeo)", "Narração de roteiro", "48h", 150, "por vídeo"),
    ("Pacote de 10 textos de venda", "Textos/copy para posts ou anúncios", "48h", 400, "por pacote"),
    ("Ajuste pontual (1 revisão)", "Pequena correção em peça já entregue", "24h", 50, "por item"),
    ("Roteiro de vídeo (1 roteiro)", "Roteiro estruturado para vídeo/Reels/Shorts", "48h", 250, "por roteiro"),
    ("Consultoria rápida (1h)", "Sessão de orientação/curadoria estratégica", "Agendar", 300, "por hora"),
]
rr = 5
for a in avulsos:
    ws.cell(row=rr, column=1, value=a[0]).font = Font(bold=True)
    ws.cell(row=rr, column=2, value=a[1])
    ws.cell(row=rr, column=3, value=a[2])
    vc = ws.cell(row=rr, column=4, value=a[3]); vc.number_format = 'R$ #,##0.00'; vc.alignment = money
    ws.cell(row=rr, column=5, value=a[4])
    for c in range(1,6):
        ws.cell(row=rr, column=c).border = border
        ws.cell(row=rr, column=c).alignment = center if c in (3,4,5) else left
    ws.row_dimensions[rr].height = 30
    rr += 1

ws.cell(row=rr, column=1, value="Nota:").font = Font(bold=True, italic=True)
ws.merge_cells(start_row=rr, start_column=2, end_row=rr, end_column=5)
ws.cell(row=rr, column=2, value="Os avulsos são ideais para quem quer um ajuste pontual. Para projetos completos, indicamos os pacotes START/PRO/PREMIUM (maior valor agregado). Valores ajustáveis conforme complexidade.").font = Font(italic=True, size=10, color="666666")
ws.row_dimensions[rr].height = 40

for col, w in zip("ABCDE", [42, 46, 12, 12, 14]):
    ws.column_dimensions[col].width = w

wb3.save(rf"{OUT}\Tabela_de_Precos_Avulsos_Alliance.xlsx")
print("OK 3/3 Precos Avulsos")
