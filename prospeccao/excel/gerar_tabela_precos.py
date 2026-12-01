# -*- coding: utf-8 -*-
"""Gera a Tabela de Preços da Alliance em Excel (.xlsx)"""
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

wb = openpyxl.Workbook()
ws = wb.active
ws.title = "Tabela de Preços"

# Cores (estilo do site: azul-petróleo #002942, destaque)
AZUL = "002942"
DOURADO = "C9A227"
CINZA = "F4F4F5"
BRANCO = "FFFFFF"

# ---------- Estilos ----------
th_fill = PatternFill("solid", fgColor=AZUL)
th_font = Font(bold=True, color=BRANCO, size=11)
hd_fill = PatternFill("solid", fgColor=DOURADO)
hd_font = Font(bold=True, size=14, color=BRANCO)
body_font = Font(size=11)
center = Alignment(horizontal="center", vertical="center", wrap_text=True)
left = Alignment(horizontal="left", vertical="center", wrap_text=True)
thin = Side(style="thin", color="D0D0D0")
border = Border(left=thin, right=thin, top=thin, bottom=thin)

# ---------- Título ----------
ws.merge_cells("A1:F1")
ws["A1"] = "ALLIANCE ESTÚDIO CRIATIVO — Tabela de Preços 2026"
ws["A1"].font = Font(bold=True, size=16, color=AZUL)
ws["A1"].alignment = center
ws.row_dimensions[1].height = 30

ws.merge_cells("A2:F2")
ws["A2"] = "Soluções Digitais com IA para Pequenos Negócios"
ws["A2"].font = Font(size=12, italic=True, color="666666")
ws["A2"].alignment = center
ws.row_dimensions[2].height = 20

# ---------- Cabeçalho das colunas ----------
cols = ["Pacote", "O que entrega", "Para quem é", "Prazo de entrega", "Investimento", "Destaque"]
for c, h in enumerate(cols, start=1):
    cell = ws.cell(row=4, column=c, value=h)
    cell.fill = th_fill
    cell.font = th_font
    cell.alignment = center
    cell.border = border
ws.row_dimensions[4].height = 22

# ---------- Dados dos pacotes ----------
pacotes = [
    [
        "🟢 START\nPresença Express",
        "• Landing page de alta conversão (responsiva)\n• Copy otimizada para vender\n• Botão/integração de WhatsApp\n• SEO básico + publicação\n• Entrega em até 5 dias úteis",
        "Profissionais liberais e serviços locais que precisam de presença profissional rápida",
        "5 dias úteis",
        "R$ 1.200",
        "—",
    ],
    [
        "🔵 PRO\nPresença + Criativos",
        "• Tudo do START\n• 10 criativos verticais para Meta/TikTok (IA)\n• Apresentação comercial profissional\n• Kit de imagens promocionais\n• Entrega em até 10 dias úteis",
        "Negócios que já vendem, mas querem elevar conversão e padrão visual",
        "10 dias úteis",
        "R$ 2.500",
        "Mais procurado",
    ],
    [
        "🔴 PREMIUM\nOperação Completa",
        "• Tudo do PRO\n• 10 criativos verticais/mês\n• Planilha inteligente de precificação e estoque\n• Automação de processos comerciais\n• Conteúdo mensal + suporte prioritário",
        "Lojistas e e-commerces que precisam organizar a operação e vender mais",
        "15 dias úteis",
        "R$ 5.000",
        "Mais escolhido",
    ],
]

row = 5
for p in pacotes:
    for c, val in enumerate(p, start=1):
        cell = ws.cell(row=row, column=c, value=val)
        cell.font = body_font
        cell.border = border
        cell.alignment = center if c in (1, 4, 5, 6) else left
    # destaque na linha do PREMIUM
    if "PREMIUM" in str(p[0]):
        for c in range(1, 7):
            ws.cell(row=row, column=c).fill = PatternFill("solid", fgColor="FDF6E3")
    ws.row_dimensions[row].height = 110
    row += 1

    # linha em branco separadora
    ws.row_dimensions[row].height = 6
    row += 1

# ---------- Linha de observações ----------
obs_row = row + 1
ws.merge_cells(f"A{obs_row}:F{obs_row}")
ws[f"A{obs_row}"] = ("⚠️ Valores são pontos de partida, podendo variar conforme complexidade do projeto. "
                     "Parcelamento disponível. Todos os pacotes iniciados com diagnóstico grátis.")
ws[f"A{obs_row}"].font = Font(italic=True, size=10, color="666666")
ws[f"A{obs_row}"].alignment = Alignment(wrap_text=True)
ws.row_dimensions[obs_row].height = 28

# ---------- Larguras das colunas ----------
widths = [22, 52, 38, 14, 14, 16]
for i, w in enumerate(widths, start=1):
    ws.column_dimensions[get_column_letter(i)].width = w

# ---------- Aba 2: Diagnóstico / contato ----------
ws2 = wb.create_sheet("Contato")
ws2["A1"] = "Pagamentos / Contato"
ws2["A1"].font = Font(bold=True, size=14, color=AZUL)
contato = [
    ["Diagnóstico grátis", "https://alliance-criativos.vercel.app/#contato"],
    ["WhatsApp", "11 98918-7304"],
    ["E-mail", "allianceconsultoriaal@gmail.com"],
    ["Chave Pix (a definir)", "allianceconsultoriaal@gmail.com"],
]
r = 3
for k, v in contato:
    ws2.cell(row=r, column=1, value=k).font = Font(bold=True)
    ws2.cell(row=r, column=2, value=v)
    r += 1
ws2.column_dimensions["A"].width = 22
ws2.column_dimensions["B"].width = 45

wb.save(r"D:\Downloads\Projetos\Alliance Criative\site-alliance\prospeccao\excel\Tabela_de_Precos_Alliance.xlsx")
print("OK — Tabela de Preços criada")
