import base64
logo='data:image/webp;base64,'+base64.b64encode(open('logo.webp','rb').read()).decode()
import glob,os
def du(p,t='webp'):return 'data:image/%s;base64,'%t+base64.b64encode(open(p,'rb').read()).decode()
assets='const LOGO_W="%s",LOGO_L="%s",LOGO_R="%s",LOGO_O="%s",LOGO_D="%s",LOGO_T="%s";\n'%(du('logo_white.webp'),du('logo_letters.webp'),du('logo_ribbon_c.webp'),du('logo_outline.webp'),du('logo_dark.webp'),du('logo_tile.webp'))
assets+='const PH={'+','.join('%s:"%s"'%(os.path.basename(f)[:-5],du(f)) for f in sorted(glob.glob('ph/*.webp')) if 'hero.webp' not in f)+'};PH.hero=PH.hero_cut;\n'
js='const LOGO="%s";\n'%logo+assets + '\n'.join(open(f).read() for f in ['icons.js','data.js','core.js','screens1.js','screens2.js','screens3.js','actions.js'])
h=open('shell.html').read().replace('/*CSS*/',open('styles.css').read()).replace('/*JS*/',js)
open('index.html','w').write(h)
print(len(h))
