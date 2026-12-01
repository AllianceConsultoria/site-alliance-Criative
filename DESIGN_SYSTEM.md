# Design System — Alliance Criativo

Este documento serve como fonte de verdade para a consistência visual da marca **Alliance Criativo** em todas as plataformas (Web, YouTube, Instagram e materiais de marketing).

---

## 🎨 1. Cores Oficiais (Hexadecimais Reais)

O design system baseia-se em um contraste escuro de alta sofisticação (Dark Mode Cinematográfico).

| Elemento | Hexadecimal / HSL | Descrição / Uso |
| :--- | :--- | :--- |
| **Fundo (Background)** | `#002942`<br>`hsl(201 100% 13%)` | Fundo principal da página. Tom azul-petróleo escuro e profundo. |
| **Texto Principal** | `#FFFFFF`<br>`hsl(0 0% 100%)` | Títulos e leitura primária. |
| **Texto Secundário** | `#A1A1AA`<br>`hsl(240 4.8% 65.9%)` | Legendas, descrições secundárias e links não-ativos. |
| **Bordas & Elementos** | `#2E2E2E`<br>`hsl(0 0% 18%)` | Contornos de inputs e separadores discretos. |

### Efeito Liquid Glass (Vidro)
*   **Fundo:** `rgba(255, 255, 255, 0.01)` (branco translúcido 1%)
*   **Borda Padrão:** `rgba(255, 255, 255, 0.1)` (10%)
*   **Borda no Hover:** `rgba(255, 255, 255, 0.25)` (25%)
*   **Efeito:** `backdrop-blur-md` (Desfoque de fundo de 12px)

---

## ✍️ 2. Tipografia e Hierarquia

| Estilo | Fonte | Parâmetros CSS | Uso Recomendado |
| :--- | :--- | :--- | :--- |
| **Títulos Grandes** | `"Instrument Serif", serif` | `font-normal`<br>`leading-[0.95]` ou `leading-tight`<br>`tracking-[-2.46px]` | Títulos principais de seções (Hero, chamadas de impacto). |
| **Destaque de Texto** | `"Instrument Serif", serif` | Tag `<em>`<br>`text-muted-foreground`<br>`not-italic` | Palavras-chave dentro dos títulos (ficam em tom cinza). |
| **Corpo / Parágrafos** | `"Inter", sans-serif` | `text-sm` (14px) ou `text-base` (16px)<br>`leading-relaxed` | Textos descritivos, depoimentos e formulários. |
| **Tags / Labels** | `"Inter", sans-serif` | `text-xs uppercase`<br>`tracking-widest` | Identificadores pequenos de formulário ou categorias. |

---

## 📐 3. Componentes e Padrões de Layout

*   **Cantos Arredondados:**
    *   Cards principais: `rounded-3xl` (24px).
    *   Botoes/Inputs: `rounded-xl` (12px).
    *   Botões de CTA (Action): `rounded-full` (estilo pílula).
*   **Transições de Interface:**
    *   Efeito hover padrão de `duration-300` com `ease-in-out`.
    *   Sombra no hover de cards: `shadow-2xl shadow-black/40`.

---

## ⚠️ 4. Diretrizes para Mídia Externa (YouTube / Instagram)

Para aproximar os materiais de marketing ao site, adote as seguintes práticas:
1.  **Fundos das Artes:** Use preferencialmente o azul escuro `#002942` em vez do preto puro `#000000` para manter consistência cromática.
2.  **Ícones:** Utilize ícones em estilo linear e minimalista (Outline com traço de 2px), evitando elementos 3D ou muito coloridos.
3.  **Tipografia em Imagens:** Para títulos grandes em imagens de posts ou thumbnails, dê preferência a fontes serifadas similares à "Instrument Serif" com espaçamento de letras reduzido para conferir a identidade luxuosa da Alliance.
