from PIL import Image, ImageFilter
import numpy as np
im=Image.open('/mnt/user-data/uploads/f874b90b-image.png').convert('RGB')
a=np.array(im).astype(float)
bg=np.array([250,250,251.])
alpha=np.clip((np.sqrt(((a-bg)**2).sum(-1))-6)/40,0,1)
ratio=a[...,1]/np.maximum(a[...,2],1); bright=a.max(-1)
H,W=alpha.shape;yy,xx=np.mgrid[0:H,0:W]
excl=(xx<830)&(yy<580)
rib=((ratio>0.70)&(bright>95)&(alpha>0.3)&~excl).astype(np.uint8)*255
R=Image.fromarray(rib)
R=R.filter(ImageFilter.MinFilter(7)).filter(ImageFilter.MaxFilter(7))
R=R.filter(ImageFilter.MaxFilter(15)).filter(ImageFilter.MinFilter(15))
ribm=np.array(R.filter(ImageFilter.GaussianBlur(1)))/255*alpha
gap=np.array(R.filter(ImageFilter.MaxFilter(15)).filter(ImageFilter.GaussianBlur(1.5)))/255
letters=alpha*(1-gap)
x0,y0,x1,y1=116,331,1111,956
def save(mask,name,w=560):
    A=(np.clip(mask,0,1)*255).astype(np.uint8)
    img=Image.fromarray(np.dstack([np.full_like(A,255)]*3+[A]),'RGBA').crop((x0-6,y0-6,x1+6,y1+6))
    img.thumbnail((w,w),Image.LANCZOS); img.save(name,'WEBP',quality=92,method=6)
save(np.maximum(letters,ribm),'logo_white.webp')
save(letters,'logo_letters.webp'); save(ribm,'logo_ribbon.webp')
m=(np.maximum(letters,ribm)>0.5).astype(np.uint8)*255
M=Image.fromarray(m)
o=(np.array(M.filter(ImageFilter.MaxFilter(7))).astype(int)-np.array(M.filter(ImageFilter.MinFilter(3))).astype(int)).clip(0,255).astype(np.uint8)
save(np.array(Image.fromarray(o).filter(ImageFilter.GaussianBlur(.8)))/255,'logo_outline.webp',900)
s=Image.new('RGB',(1200,330),(10,74,126));x=0
for f in ['logo_white.webp','logo_letters.webp','logo_ribbon.webp','logo_outline.webp']:
    i=Image.open(f);i.thumbnail((290,290));s.paste(i,(x,20),i);x+=300
s.save('logo_test.png')
# ---- dark-background version: white letters + original-colour ribbon + white cross
orig=a.astype(float)
Rc=Image.fromarray(((ribm>0.5)*255).astype(np.uint8))
hull=np.array(Rc.filter(ImageFilter.MaxFilter(41)).filter(ImageFilter.MinFilter(41)))>0
nearwhite=(a.min(-1)>200)
H_,W_=alpha.shape;Y_,X_=np.mgrid[0:H_,0:W_]
cross=nearwhite&(X_>680)&(X_<825)&(Y_>612)&(Y_<755)
crossm=np.array(Image.fromarray((cross*255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(.8)))/255
rgb=np.zeros_like(orig);rgb[:]=255
ribcol=np.clip(orig*1.08+np.array([0,8,4]),0,255)
w_r=ribm[...,None]
rgb=rgb*(1-w_r)+ribcol*w_r
A=np.clip(np.maximum(np.maximum(letters,ribm),crossm),0,1)
img=Image.fromarray(np.dstack([rgb.astype(np.uint8),(A*255).astype(np.uint8)]),'RGBA').crop((x0-6,y0-6,x1+6,y1+6))
img.thumbnail((560,560),Image.LANCZOS);img.save('logo_dark.webp','WEBP',quality=92,method=6)
# coloured ribbon layer for splash (ribbon + cross)
A2=np.clip(np.maximum(ribm,crossm),0,1)
img2=Image.fromarray(np.dstack([rgb.astype(np.uint8),(A2*255).astype(np.uint8)]),'RGBA').crop((x0-6,y0-6,x1+6,y1+6))
img2.thumbnail((560,560),Image.LANCZOS);img2.save('logo_ribbon_c.webp','WEBP',quality=92,method=6)
# app icon tile like the suggestion
S=1024;tile=Image.new('RGBA',(S,S))
g=np.zeros((S,S,4),np.uint8);yy,xx=np.mgrid[0:S,0:S];t=np.clip((xx*0.55+yy*0.45)/S,0,1)[...,None]
c0=np.array([16,170,170]);c1=np.array([6,52,96]);g[...,:3]=(c0*(1-t)+c1*t).astype(np.uint8);g[...,3]=255
tile=Image.fromarray(g,'RGBA')
m=Image.new('L',(S,S),0);from PIL import ImageDraw;ImageDraw.Draw(m).rounded_rectangle((0,0,S-1,S-1),radius=230,fill=255);tile.putalpha(m)
lg=Image.open('logo_dark.webp');lg=lg.resize((int(S*.64),int(S*.64*lg.height/lg.width)),Image.LANCZOS)
tile.alpha_composite(lg,((S-lg.width)//2,(S-lg.height)//2))
tile.thumbnail((240,240),Image.LANCZOS);tile.save('logo_tile.webp','WEBP',quality=92,method=6)
p=Image.new('RGB',(900,320),(6,48,79));q=Image.open('logo_dark.webp');q.thumbnail((380,380));p.paste(q,(20,40),q)
t2=Image.open('logo_tile.webp');p.paste(t2,(440,40),t2);r=Image.open('logo_ribbon_c.webp');r.thumbnail((200,200));p.paste(r,(690,60),r);p.save('logo_test.png')
