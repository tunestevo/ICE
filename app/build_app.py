# Baut die Spiel-Seite app/www/index.html aus dem Editor-Quelltext (tpl.html)
# und dem Kartenstand (app/karte.json). Aufruf aus dem Repo-Hauptordner:
#   python3 app/build_app.py
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = lambda *a: os.path.join(ROOT, *a)

tpl = open(p('tpl.html'), encoding='utf-8').read()
ed = json.load(open(p('ed_data.json'), encoding='utf-8'))
karte = json.load(open(p('app', 'karte.json'), encoding='utf-8'))

# Editor-Grunddaten (Sollwerte, Beschriftungen); ohne Hintergrundplan und alten Import
d = {k: v for k, v in ed.items() if k not in ('bg',)}
d['nodes'] = []; d['edges'] = []; d['bl'] = []; d['bg'] = ''

esc = lambda o: json.dumps(o, ensure_ascii=False).replace('<', '\\u003c')
s = tpl.replace('__DATA__', esc(d))

# three.js lokal statt aus dem Internet (App läuft offline)
s = s.replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', 'lib/three.min.js')
s = s.replace('https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js', 'lib/OrbitControls.js')

titel = 'ICE-Werk-Disposition'
s = s.replace('<title>Gleis-Editor ICE-Werk Hamburg-Eidelstedt</title>', '<title>' + titel + '</title>', 1)

spiel = '''
<style>#bar,#sub,#done,#pan,#tab{display:none!important}#v3{bottom:0!important}</style>
<script>
// ---- Spielmodus: Karte laden, Editor-Bedienung aus, direkt 3D ----
(function(){
 const K=__KARTE__;
 des(JSON.stringify(K.karte));rebuild();
 const stand=K.meta&&K.meta.stand?new Date(K.meta.stand).toLocaleDateString('de-DE'):'';
 const hinweis='ICE-Werk Hamburg-Eidelstedt · Karte vom '+stand+' · Gleis antippen für Nummer und Länge';
 setSt=function(t){$('st').textContent=t||hinweis};
 toggle3D().then(()=>setSt());
})();
</script>
'''.replace('__KARTE__', esc(karte))
s = s.replace('</body></html>', spiel + '</body></html>')

os.makedirs(p('app', 'www'), exist_ok=True)
open(p('app', 'www', 'index.html'), 'w', encoding='utf-8').write(s)
print('app/www/index.html gebaut')
