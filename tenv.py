from playwright.sync_api import sync_playwright
import time
three=open('/home/claude/three/node_modules/three/build/three.min.js').read()
oc=open('/home/claude/three/node_modules/three/examples/js/controls/OrbitControls.js').read()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':1100,'height':800});pg=c.new_page()
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else 0)
    pg.route('**/three.min.js',lambda r:r.fulfill(body=three,content_type='application/javascript'))
    pg.route('**/OrbitControls.js',lambda r:r.fulfill(body=oc,content_type='application/javascript'))
    pg.goto('file:///home/claude/ed/test3d.html');pg.wait_for_timeout(800)
    t=time.time();pg.click('#b_3d');pg.wait_for_timeout(3000);print('t',time.time()-t)
    print(pg.evaluate('v3.scene.children.length'))
    pg.evaluate('v3.cam.position.set(v3.ctrl.target.x+500,700,v3.ctrl.target.z+900);v3.ctrl.update()');pg.wait_for_timeout(1500)
    pg.screenshot(path='env1.png')
    pg.evaluate('v3.cam.position.set(v3.ctrl.target.x-300,160,v3.ctrl.target.z-500);v3.ctrl.update()');pg.wait_for_timeout(1200)
    pg.screenshot(path='env2.png');print(errs)
    b.close()
