import base64,pathlib
d=pathlib.Path(__file__).parent
b=lambda f:base64.b64encode((d/f).read_bytes()).decode()
s=(d/'src.html').read_text().replace('__SERIF_I__',b('serif-italic.woff2')).replace('__MONO__',b('mono.woff2'))
(d/'relentless.html').write_text(s);print(len(s))
