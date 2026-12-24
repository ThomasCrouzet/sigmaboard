# Turn each stroked <text> into a real outline path below the editable text.
import re,tempfile,pathlib,html,uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
d=pathlib.Path(__file__).parent; F={}
for fam,f in {'Lilita One':'lilita-one-400','Comic Neue':'comic-neue-700','Montserrat':'montserrat-900'}.items():
    t=TTFont(d/f'{f}.woff2'); t.flavor=None; p=pathlib.Path(tempfile.gettempdir())/f'{f}.ttf'; t.save(p)
    F[fam]=(t,t.getGlyphSet(),hb.Font(hb.Face(p.read_bytes())),t['head'].unitsPerEm)
def path(m):
    a=dict(re.findall(r'([\w-]+)="([^"]*)"',m[1])); t,gs,hf,u=F[a['font-family']]; k=float(a['font-size'])/u; x,y=float(a['x']),float(a['y'])
    bf=hb.Buffer(); bf.add_str(html.unescape(m[2])); bf.guess_segment_properties(); hb.shape(hf,bf,{'kern':True}); pen=SVGPathPen(gs,ntos=lambda v:f'{v:.1f}'.rstrip('0').rstrip('.')); o=t.getGlyphOrder()
    for i,p in zip(bf.glyph_infos,bf.glyph_positions):
        gs[o[i.codepoint]].draw(TransformPen(pen,(k,0,0,-k,x+p.x_offset*k,y))); x+=p.x_advance*k
    c=pen.getCommands()
    return f'<path id="Contour" d="{c}" fill="{a["fill"]}" stroke="{a["stroke"]}" stroke-width="{a["stroke-width"]}" stroke-linejoin="round"/>' if c else ''
for f in sorted((d/'vec').glob('0?-*.svg')):
    if f.stem.endswith('-op'): continue
    s=f.read_text(); s,n=re.subn(r'<text ([^>]*stroke-width[^>]*)>([^<]*)</text>',path,s)
    # HEART: the fallback emoji font has no colour heart, so draw it.
    def heart(m):
        a=dict(re.findall(r'([\w-]+)="([^"]*)"',m[1])); z=float(a['font-size']); x,y=float(a['x'])+z*.12,float(a['y'])-z*.82
        return f'<path id="Coeur" transform="translate({x:.1f} {y:.1f}) scale({z/100:.4f})" d="M50 92C18 66 4 48 4 30C4 14 16 4 29 4C38 4 46 9 50 17C54 9 62 4 71 4C84 4 96 14 96 30C96 48 82 66 50 92Z" fill="#FF3B30"/>'
    s=re.sub(r'<text ([^>]*)>\u2764\ufe0f?</text>',heart,s)
    s=s.replace('font-family="Noto Color Emoji"','font-family="Comic Neue"'); (d/'vec'/f'{f.stem}-op.svg').write_text(s); print(f.stem,n,len(s)//1024,'Ko')
