# -*- coding: utf-8 -*-
"""Gera a planilha do funil de prospecção PRONTA para receber os leads (colunas do prompt)."""
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

out = r"D:\Downloads\Projetos\Alliance Criative\site-alliance\prospeccao\1_Planilhas\Funil_Prospeccao_Leads.xlsx"

wb = openpyxl.Workbook()
ws = wb.active
ws.title = "Leads"

AZUL = "002942"
DOURADO = "C9A227"
thin = Side(style="thin", color="C0C0C0")
border = Border(left=thin, right=thin, top=thin, bottom=thin)

# Título
ws.merge_cells("A1:K1")
ws["A1"] = "FUNIL DE PROSPECÇÃO — LEADS (Jardim Nordeste / Zona Leste SP)"
ws["A1"].font = Font(bold=True, size=14, color=AZUL)
ws["A1"].alignment = Alignment(horizontal="center")
ws.row_dimensions[1].height = 28

# Cabeçalho (colunas do prompt + status de acompanhamento)
cols = [
    "Nome da Empresa", "Tipo/Segmento", "Endereço/Bairro", "Onde se encontra na internet",
    "Problema provável que resolvo", "Motivo de ser bom lead", "Telefone/WhatsApp",
    "Status (1o contato)", "Data 1o contato", "Seguimento", "Observações"
]
for i, h in enumerate(cols, start=1):
    c = ws.cell(row=3, column=i, value=h)
    c.fill = PatternFill("solid", fgColor=AZUL)
    c.font = Font(bold=True, color="FFFFFF", size=10)
    c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
    c.border = border
ws.row_dimensions[3].height = 34

# 30 linhas em branco para preencher
for r in range(4, 34):
    for c in range(1, 12):
        cell = ws.cell(row=r, column=c)
        cell.border = border
        cell.alignment = Alignment(wrap_text=True, vertical="top")
    ws.row_dimensions[r].height = 40

# Larguras
widths = [26, 18, 20, 30, 34, 28, 18, 14, 12, 12, 24]
for i, w in enumerate(widths, start=1):
    ws.column_dimensions[get_column_letter(i)].width = w

wb.save(out)
print("OK — Funil de Prospecção criado")
