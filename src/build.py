import base64,pathlib,sys
d=pathlib.Path(__file__).parent
f=lambda n:base64.b64encode((d/n).read_bytes()).decode()
fonts=''.join("@font-face{font-family:'%s';src:url(data:font/woff2;base64,%s) format('woff2');font-weight:%s}"%x for x in [
 ('Lilita One',f('lilita-one-400.woff2'),'400'),('Comic Neue',f('comic-neue-700.woff2'),'700'),('Montserrat Cap',f('montserrat-900.woff2'),'900')])
h=(d/'index.src.html').read_text()
for k,v in {'/*FONTS*/':fonts,'/*CSS*/':(d/'style.css').read_text(),'/*CHARS*/':(d/'chars.js').read_text(),'/*APP*/':(d/'app.js').read_text()}.items():
    assert h.count(k)==1,k
    h=h.replace(k,v)
o=d.parent/'docs/index.html'; o.write_text(h); print(o,len(h.encode())//1024,'Ko')
