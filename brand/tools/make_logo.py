# 확정 로고 생성: 기하학 합자 마크 + Pretendard Bold 윤곽선 글자
# 실행: <fonttools 있는 python> brand/tools/make_logo.py <Pretendard-Bold.otf 경로> <93studio 저장소 경로>
import sys, subprocess
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
FONT, REPO = sys.argv[1], sys.argv[2]
INK, WHITE = '#191f28', '#ffffff'
D = ('M70 32 H160 A37 37 0 0 1 160 106 H138 '
     'M160 106 A43 43 0 0 1 160 192 H152 '
     'M110 72 V150 A42 42 0 0 0 152 192')
def mark(col, w=24):
    return (f'<g fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round">'
            f'<circle cx="70" cy="72" r="40"/><path d="{D}"/></g>')

f = TTFont(FONT); gs = f.getGlyphSet(); cmap = f.getBestCmap(); upm = f['head'].unitsPerEm
CAP = f['OS/2'].sCapHeight

def word_path(text, x, baseline, cap_px, track=-0.01):
    s = cap_px / CAP; pen = SVGPathPen(gs); cx = 0
    for ch in text:
        g = cmap[ord(ch)]
        gs[g].draw(TransformPen(pen, (s, 0, 0, -s, x + cx * s, baseline)))
        cx += gs[g].width + track * upm
    width = (cx - track * upm) * s
    return pen.getCommands(), width

# 가로: 마크 높이 184(20~204). 글자 대문자 높이는 마크의 절반, 가운데 정렬
MARK_TOP, MARK_BOT, MARK_R = 20, 204, 215
cap = 92; base = (MARK_TOP + MARK_BOT) / 2 + cap / 2
wh, ww = word_path('93studio', MARK_R + 46, base, cap)
H_W = MARK_R + 46 + ww + 18
def logo_h(col, bg=None):
    b = f'<rect x="0" y="0" width="{H_W:.0f}" height="224" fill="{bg}"/>' if bg else ''
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {H_W:.0f} 224">{b}{mark(col)}<path d="{wh}" fill="{col}"/></svg>'
# 세로: 글자 폭을 마크 폭에 맞춘다
capv = 48
wv, wvw = word_path('93studio', 0, 0, capv)
scale_v = 197 / wvw
capv2 = capv * scale_v
wv, wvw = word_path('93studio', 18, MARK_BOT + 40 + capv2, capv2)
V_H = MARK_BOT + 40 + capv2 + 22
def logo_v(col, bg=None):
    b = f'<rect x="0" y="0" width="234" height="{V_H:.0f}" fill="{bg}"/>' if bg else ''
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 234 {V_H:.0f}">{b}{mark(col)}<path d="{wv}" fill="{col}"/></svg>'
def symbol(col):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="4 6 225 212">{mark(col)}</svg>'
def icon():
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-34 -38 298 296"><rect x="-14" y="-18" width="258" height="256" rx="58" fill="{INK}"/>{mark(WHITE)}</svg>'

B = f'{REPO}/brand'
out = {
  'logo/93studio-logo-h.svg': logo_h(INK), 'logo/93studio-logo-h-dark.svg': logo_h(WHITE, INK),
  'logo/93studio-logo-v.svg': logo_v(INK), 'logo/93studio-logo-v-dark.svg': logo_v(WHITE, INK),
  'logo/93studio-symbol.svg': symbol(INK), 'logo/93studio-symbol-white.svg': symbol(WHITE),
  'trademark/93studio-symbol-mono.svg': symbol(INK), 'trademark/93studio-logo-mono.svg': logo_v(INK),
  'icon/favicon.svg': icon(),
}
for p, s in out.items(): open(f'{B}/{p}', 'w').write(s)

# 사이트용: 글자색을 따라가는 인라인 로고
tsx = f'''/* brand/tools/make_logo.py가 만든다. 직접 고치지 않는다. */
export function Logo({{height = 32}}: {{height?: number}}) {{
  return (
    <svg role="img" aria-label="93studio" viewBox="0 0 {H_W:.0f} 224" height={{height}} width={{height * {H_W/224:.4f}}}>
      <g fill="none" stroke="currentColor" strokeWidth={{24}} strokeLinecap="round" strokeLinejoin="round">
        <circle cx={{70}} cy={{72}} r={{40}} />
        <path d="{D}" />
      </g>
      <path fill="currentColor" d="{wh}" />
    </svg>
  );
}}
'''
open(f'{REPO}/site/src/Logo.tsx', 'w').write(tsx)
print('h', round(H_W), 'v', round(V_H))
