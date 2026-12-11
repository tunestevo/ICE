from playwright.sync_api import sync_playwright
three=open('/home/claude/three/node_modules/three/build/three.min.js').read()
oc=open('/home/claude/three/node_modules/three/examples/js/controls/OrbitControls.js').read()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':1100,'height':800});pg=c.new_page()
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else 0)
    pg.route('**/three.min.js',lambda r:r.fulfill(body=three,content_type='application/javascript'))
    pg.route('**/OrbitControls.js',lambda r:r.fulfill(body=oc,content_type='application/javascript'))
    pg.goto('file:///home/claude/ed/test3d.html');pg.wait_for_timeout(800)
    pg.evaluate('''const ids=Object.keys(N).map(Number);const m=Math.max(...ids)+1;let mx=-1e9,pn=null;ids.forEach(i=>{if(N[i].x>mx){mx=N[i].x;pn=i}});
      const a=N[pn];N[m]={x:a.x+300,y:a.y+160};N[m+1]={x:a.x+700,y:a.y+330};N[m+2]={x:a.x+1000,y:a.y+500};
      E[9001]={a:pn,b:m,nr:"Indu",v:0};E[9002]={a:m,b:m+1,nr:"Indu",v:0};E[9003]={a:m+1,b:m+2,nr:"Indu",v:0};
      window.__stw={x:a.x-400,y:a.y-300};
      B[bid++]={name:"Stellwerk EF",p:[[a.x-400,a.y-300],[a.x-398,a.y-356],[a.x-260,a.y-334],[a.x-262,a.y-275]],k:"h"};dirty=true''')
    pg.click('#b_3d');pg.wait_for_timeout(3500)
    # Kamera auf Stellwerk
    pg.evaluate('''const o=v3.scene.children.filter(c=>c.type=="Group"&&c.children.length>30)[0];const q=o.position;v3.ctrl.target.copy(q);v3.cam.position.set(q.x+45,22,q.z+55);v3.ctrl.update()''');pg.wait_for_timeout(1200)
    pg.screenshot(path='stw1.png')
    pg.evaluate('''const o=v3.scene.children.filter(c=>c.type=="Group"&&c.children.length>0&&c.children.length<12&&c.position.y==0&&Math.abs(c.rotation.y)>0)[0]||null;const t=v3.scene.children.filter(c=>c.type=="Group").pop();const q=t.position;v3.ctrl.target.copy(q);v3.cam.position.set(q.x-60,35,q.z+90);v3.ctrl.update()''');pg.wait_for_timeout(1200)
    pg.evaluate('''const g=v3.scene.children.filter(c=>c.type=="Group"&&c.children.some(k=>k.geometry&&k.geometry.type=="SphereGeometry"))[0];const q=g.position;const a=g.rotation.y;v3.ctrl.target.set(q.x,3,q.z);v3.cam.position.set(q.x-Math.cos(-a)*55+10,18,q.z-Math.sin(-a)*55+25);v3.ctrl.update()''');pg.wait_for_timeout(1200);pg.screenshot(path='stw3.png');pg.screenshot(path='stw2.png');print(errs)
    b.close()
