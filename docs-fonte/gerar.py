"""Gera os PDFs de Termos de uso e Política de privacidade a partir dos .txt desta pasta.

Uso (na raiz do repositório):
    pip install playwright && playwright install chromium
    python3 docs-fonte/gerar.py

Saída: frontend/public/docs/<arquivo>.pdf (o Caddy serve em /docs/...).

Formato dos .txt:
    @titulo, @arquivo, @atualizado  -> cabeçalho do documento
    @intro <texto>                  -> parágrafo de abertura (um por linha)
    # Título da seção               -> seção numerada (1., 2., ...)
    - texto                         -> cláusula numerada (1.1, 1.2, ...)
    **negrito** e [texto](link) funcionam dentro do texto.
"""
import base64, html, re, sys
from pathlib import Path

from playwright.sync_api import sync_playwright

PASTA = Path(__file__).resolve().parent
RAIZ = PASTA.parent
SAIDA = RAIZ / "frontend" / "public" / "docs"
SITE = "https://www.divinoerp.com.br"


def b64(p: Path) -> str:
    return base64.b64encode(p.read_bytes()).decode()


def fontes() -> str:
    regras = []
    for fam, arq, peso in [("Poppins", "poppins-latin-600-normal", 600), ("Poppins", "poppins-latin-700-normal", 700),
                           ("Poppins", "poppins-latin-800-normal", 800), ("Nunito Sans", "nunito-sans-latin-400-normal", 400),
                           ("Nunito Sans", "nunito-sans-latin-600-normal", 600), ("Nunito Sans", "nunito-sans-latin-700-normal", 700)]:
        regras.append(f"@font-face{{font-family:'{fam}';font-weight:{peso};src:url(data:font/woff2;base64,{b64(PASTA / 'fontes' / (arq + '.woff2'))}) format('woff2')}}")
    return "\n".join(regras)


def inline(t: str) -> str:
    t = html.escape(t, quote=False)
    t = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", t)

    def link(m):
        href = m.group(2)
        if href.startswith("/"):
            href = SITE + href
        return f'<a href="{html.escape(href)}">{m.group(1)}</a>'

    t = re.sub(r"\[(.+?)\]\((.+?)\)", link, t)
    # e-mails e endereços viram links
    t = re.sub(r"(?<![\w/@\">])([\w.+-]+@[\w-]+\.[\w.]+[a-z])", r'<a href="mailto:\1">\1</a>', t)
    t = re.sub(r"(?<![\w/\">@])(www\.[\w.-]+\.[a-z]{2,}(?:\.[a-z]{2})?(?:/[\w/-]*)?)", r'<a href="https://\1">\1</a>', t)
    return t


def ler(p: Path):
    meta, intro, secoes = {}, [], []
    for linha in p.read_text(encoding="utf-8").splitlines():
        if not linha.strip():
            continue
        if linha.startswith("@intro "):
            intro.append(linha[7:].strip())
        elif linha.startswith("@"):
            k, _, v = linha[1:].partition(" ")
            meta[k] = v.strip()
        elif linha.startswith("# "):
            secoes.append((linha[2:].strip(), []))
        elif linha.startswith("- "):
            secoes[-1][1].append(linha[2:].strip())
        else:
            raise SystemExit(f"{p.name}: linha sem formato: {linha!r}")
    return meta, intro, secoes


def montar(meta, intro, secoes) -> str:
    metade = (len(secoes) + 1) // 2
    col = lambda itens, ini: "".join(f'<li><a href="#s{i}">{i}. {html.escape(t)}</a></li>' for i, t in enumerate(itens, ini))
    titulos = [t for t, _ in secoes]
    corpo = []
    for i, (titulo, clausulas) in enumerate(secoes, 1):
        itens = "".join(f'<div class="cl"><span class="n">{i}.{j}</span><p>{inline(c)}</p></div>' for j, c in enumerate(clausulas, 1))
        corpo.append(f'<section id="s{i}"><h2>{i}. {html.escape(titulo)}</h2>{itens}</section>')
    return f"""<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>{html.escape(meta['titulo'])} — ERP Divino</title>
<style>{fontes()}
@page {{ size: A4; margin: 30mm 20mm 22mm; }}
* {{ box-sizing: border-box; }}
body {{ margin: 0; font-family: 'Nunito Sans', sans-serif; color: #26344d; font-size: 11pt; line-height: 1.5; }}
h1 {{ font-family: 'Poppins', sans-serif; font-weight: 800; color: #0b2240; font-size: 28pt; letter-spacing: -0.02em; margin: 0; line-height: 1.15; }}
.data {{ color: #6b7a93; font-size: 10pt; margin: 4px 0 18px; }}
.intro p {{ margin: 0 0 8px; font-size: 11.5pt; color: #1d2a40; }}
a {{ color: #d4570c; }}
.sumario {{ background: #fff6ef; border-left: 4px solid #ec6a12; border-radius: 4px; padding: 12px 16px 10px; margin: 18px 0 22px; break-inside: avoid; }}
.sumario strong {{ font-family: 'Poppins', sans-serif; font-weight: 700; color: #0b2240; font-size: 11pt; }}
.sumario .cols {{ display: grid; grid-template-columns: 1fr 1fr; column-gap: 24px; margin-top: 6px; }}
.sumario ul {{ list-style: none; margin: 0; padding: 0; }}
.sumario li {{ font-size: 10pt; line-height: 1.75; }}
.sumario li a {{ color: #26344d; text-decoration: none; }}
h2 {{ font-family: 'Poppins', sans-serif; font-weight: 700; color: #0b2240; font-size: 14pt; margin: 22px 0 8px; break-after: avoid; }}
.cl {{ display: grid; grid-template-columns: 34px 1fr; margin: 0 0 6px; break-inside: avoid; }}
.cl .n {{ font-family: 'Poppins', sans-serif; font-weight: 600; color: #ec6a12; font-size: 10pt; padding-top: 1px; }}
.cl p {{ margin: 0; }}
b {{ color: #0b2240; }}
</style></head><body>
<h1>{html.escape(meta['titulo'])}</h1>
<p class="data">Última atualização: {html.escape(meta['atualizado'])}</p>
<div class="intro">{''.join(f'<p>{inline(p)}</p>' for p in intro)}</div>
<nav class="sumario"><strong>Sumário</strong><div class="cols"><ul>{col(titulos[:metade], 1)}</ul><ul>{col(titulos[metade:], metade + 1)}</ul></div></nav>
{''.join(corpo)}
</body></html>"""


def cabecalho(titulo: str) -> str:
    logo = b64(RAIZ / "frontend" / "public" / "divino-d-laranja.webp")
    return f"""<style>{fontes()}</style>
<div style="width:100%;margin:0 20mm;padding:0 0 3mm;border-bottom:0.6px solid #dfe4ec;display:flex;align-items:center;justify-content:space-between;font-family:'Nunito Sans',sans-serif;-webkit-print-color-adjust:exact">
  <span style="display:flex;align-items:center;gap:7px"><img src="data:image/webp;base64,{logo}" style="height:26px;width:26px">
  <span style="font-family:'Poppins',sans-serif;font-weight:700;font-size:13px;color:#0b2240">ERP Divino</span></span>
  <span style="font-size:9px;color:#6b7a93">{html.escape(titulo)}</span>
</div>"""


RODAPE = """<div style="width:100%;margin:0 20mm;padding-top:2.5mm;border-top:0.6px solid #dfe4ec;display:flex;justify-content:space-between;font-family:sans-serif;font-size:8px;color:#6b7a93">
  <span>ERP Divino · contato@divinoerp.com.br · www.divinoerp.com.br</span><span>Página <span class="pageNumber"></span> de <span class="totalPages"></span></span>
</div>"""


def main():
    SAIDA.mkdir(parents=True, exist_ok=True)
    alvos = sys.argv[1:] or ["termos-de-uso", "politica-de-privacidade"]
    with sync_playwright() as pw:
        nav = pw.chromium.launch()
        pagina = nav.new_page()
        for nome in alvos:
            meta, intro, secoes = ler(PASTA / f"{nome}.txt")
            pagina.set_content(montar(meta, intro, secoes), wait_until="load")
            pagina.evaluate("document.fonts.ready")
            destino = SAIDA / f"{meta['arquivo']}.pdf"
            pagina.pdf(path=str(destino), format="A4", print_background=True, display_header_footer=True,
                       header_template=cabecalho(meta["titulo"]), footer_template=RODAPE,
                       margin={"top": "30mm", "bottom": "20mm", "left": "20mm", "right": "20mm"}, tagged=True, outline=True)
            print(f"{destino.relative_to(RAIZ)}: {len(secoes)} seções, {sum(len(c) for _, c in secoes)} cláusulas")
        nav.close()


if __name__ == "__main__":
    main()
