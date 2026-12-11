import json
s=open('tpl.html').read()
d=json.load(open('ed_data.json'));d['nodes']=[];d['edges']=[];d['bl']=[]
open('index.html','w').write(s.replace('__DATA__',json.dumps(d).replace('<','\\u003c')))
print('index.html gebaut')
