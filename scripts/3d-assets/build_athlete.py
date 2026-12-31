import json,struct,io,sys,numpy as np
from PIL import Image,ImageDraw,ImageFilter
# 用法：ATHLETE_DUMP=<dump.gd 輸出的資料夾> python3 build_athlete.py <m|f> <輸出檔名> <服裝> <動作,逗號分隔>
import os
D=os.path.join(os.environ['ATHLETE_DUMP'],'')
S=D;os.makedirs(S+'glb',exist_ok=True);M=json.load(open(D+'man.json'))
lin=lambda c:np.where(np.asarray(c,float)<=.04045,np.asarray(c,float)/12.92,((np.asarray(c,float)+.055)/1.055)**2.4)
srgb=lambda c:np.where(c<=.0031308,c*12.92,1.055*np.clip(c,1e-9,None)**(1/2.4)-.055)
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
mix=lambda a,b,t:a+(b-a)*t
def hexl(h):return lin([int(h[i:i+2],16)/255 for i in(1,3,5)])
def T(n):
    a=np.asarray(Image.open(D+n['tex']+'.png').convert('RGBA'),float)/255
    return plain_shoe(a,n['tex']) if n['tex'].startswith('m_gear_0_') else a
def plain_shoe(a,n):
    # 男鞋側邊原本有兩條斜條，容易跟別家品牌的條紋搞混，公開的版本抹掉（鞋面、鞋跟、透氣孔不動）
    k=np.asarray(Image.open(D+'m_gear_0_mask.png').convert('RGB'))[...,0]>12;h=np.zeros_like(k)
    for x0,x1 in((240,602),(932,1296)):h[:238,x0:x1]=k[:238,x0:x1]
    h=np.asarray(Image.fromarray((h*255).astype('u1')).filter(ImageFilter.MaxFilter(9)))>0
    a=a.copy();a[h,:3]=[0,0,0] if n.endswith('mask') else a[20,200,:3];return a
def A(v):
    t={'Vector3Array':('f4',3),'Vector2Array':('f4',2),'ColorArray':('f4',4),'Int32Array':('i4',0),'Float32Array':('f4',0),'Vector4Array':('f4',4)}[v['t'][6:]]
    a=np.fromfile(D+v['f']+'.bin',t[0]);return a.reshape(-1,t[1]) if t[1] else a
class G:
    def __init__(s):s.j={'asset':{'version':'2.0','generator':'PickleGang athlete exporter'},'scene':0,'scenes':[{'nodes':[]}],'nodes':[],'meshes':[],'accessors':[],'bufferViews':[],'materials':[],'textures':[],'images':[],'samplers':[{'magFilter':9729,'minFilter':9987,'wrapS':10497,'wrapT':10497}],'skins':[],'animations':[]};s.b=bytearray()
    def view(s,d,t=None):
        while len(s.b)%4:s.b.append(0)
        v={'buffer':0,'byteOffset':len(s.b),'byteLength':len(d)}
        if t:v['target']=t
        s.b+=d;s.j['bufferViews'].append(v);return len(s.j['bufferViews'])-1
    def acc(s,a,ty,t=None,mm=False,norm=False):
        ct={'f4':5126,'u2':5123,'u4':5125,'u1':5121,'i2':5122}[a.dtype.str[1:]]
        d={'bufferView':s.view(a.tobytes(),t),'componentType':ct,'count':len(a) if ty!='SCALAR' else a.size,'type':ty}
        if norm:d['normalized']=True
        if mm:d['min']=[float(x) for x in np.atleast_1d(a.min(0))];d['max']=[float(x) for x in np.atleast_1d(a.max(0))]
        s.j['accessors'].append(d);return len(s.j['accessors'])-1
    def tex(s,arr,alpha=False,q=86,ll=False):
        im=Image.fromarray((np.clip(arr,0,1)*255+.5).astype('u1'));f=io.BytesIO();im.save(f,'PNG',optimize=True)
        s.j['images'].append({'bufferView':s.view(f.getvalue()),'mimeType':'image/png'});s.j['textures'].append({'source':len(s.j['images'])-1,'sampler':0});return len(s.j['textures'])-1
    def mat(s,n,**k):s.j['materials'].append({'name':n,**k});return len(s.j['materials'])-1
    def save(s,p):
        s.j['buffers']=[{'byteLength':len(s.b)}]
        for k in[k for k,v in s.j.items() if v==[]]:del s.j[k]
        J=json.dumps(s.j,separators=(',',':'),ensure_ascii=False).encode();J+=b' '*(-len(J)%4);B=bytes(s.b)+b'\0'*(-len(s.b)%4)
        open(p,'wb').write(struct.pack('<III',0x46546C67,2,28+len(J)+len(B))+struct.pack('<II',len(J),0x4E4F534A)+J+struct.pack('<II',len(B),0x4E4942)+B)
def rs(a,w,h):return np.stack([np.asarray(Image.fromarray(a[...,i].astype('f4')).resize((w,h),Image.LANCZOS)) for i in range(a.shape[2])],-1)
PAINT={'m':{'wear_top':('#2f4fc4','#f7f8fa'),'wear_bottom':('#1d2540','#f1f3f7')},'f':{}}
SHOE={'m':{'#1f8a86':'#2f4fc4','#33383f':'#22336f'},'f':{}}
MOR=[f'c{i}' for i in range(10)];FM=['smile','effort','focus','blink']
def build(k,out,clips,wear='',paint={}):
    R=json.loads(json.dumps(M[k]));
    if wear:R['meshes']['body']=R['meshes']['body_'+wear];R['meshes']['gear']=R['meshes']['gear_'+wear]
    g=G();J=g.j;bones=R['bones'];nb=len(bones);ix={b['n']:i for i,b in enumerate(bones)}
    root=nb
    for i,b in enumerate(bones):
        r=b['rest'];n={'name':b['n'],'translation':r[:3],'rotation':r[3:]};c=[j for j,q in enumerate(bones) if q['p']==i]
        if c:n['children']=c
        J['nodes'].append(n)
    J['nodes'].append({'name':'Skeleton','translation':[0,-R['floor'],0],'children':[i for i,b in enumerate(bones) if b['p']<0]})
    J['scenes'][0]['nodes'].append(root)
    B=R['meshes']['body_skin']
    def imat(x):
        t,q=x[:3],x[3:];X,Y,Z,W=q;m=np.eye(4);m[:3,:3]=[[1-2*(Y*Y+Z*Z),2*(X*Y-Z*W),2*(X*Z+Y*W)],[2*(X*Y+Z*W),1-2*(X*X+Z*Z),2*(Y*Z-X*W)],[2*(X*Z-Y*W),2*(Y*Z+X*W),1-2*(X*X+Y*Y)]];m[:3,3]=t;return m
    def skin(name):
        BB=R['meshes'][name];a=np.stack([imat(b[2]).T for b in BB]).astype('f4').reshape(-1,16)
        J['skins'].append({'joints':[ix[b[0]] if b[0] else b[1] for b in BB],'inverseBindMatrices':g.acc(a,'MAT4'),'skeleton':root});return len(J['skins'])-1
    def prim(d,mat,col=None,uv=None,keep=None,mor=None):
        P=A(d['arr']['0']).astype('f4');idx=A(d['arr']['12']).reshape(-1,3)[:,[0,2,1]]
        if keep is not None:idx=idx[keep[idx[:,0]]]
        used=np.unique(idx);re=np.zeros(len(P),int);re[used]=np.arange(len(used));idx=re[idx]
        N=A(d['arr']['1']);N=N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-6)
        at={'POSITION':g.acc(P[used],'VEC3',34962,True),'NORMAL':g.acc(N[used].astype('f4'),'VEC3',34962)}
        if uv is not None:
            at['TEXCOORD_0']=g.acc(uv[used].astype('f4'),'VEC2',34962)
            t=A(d['arr']['2']).reshape(-1,4).copy();t[:,:3]/=np.maximum(np.linalg.norm(t[:,:3],axis=1,keepdims=True),1e-6);at['TANGENT']=g.acc(t[used].astype('f4'),'VEC4',34962)
        if col is not None:
            c=np.clip(col,0,1);at['COLOR_0']=g.acc((c[used]*65535+.5).astype('u2'),'VEC%d'%c.shape[1],34962,norm=True)
        if '10' in d['arr']:
            w=A(d['arr']['11']).reshape(-1,4);w=w/np.maximum(w.sum(1,keepdims=True),1e-6)
            jn=A(d['arr']['10']).reshape(-1,4).copy();jn[w<=0]=0
            at['JOINTS_0']=g.acc(jn[used].astype('u1'),'VEC4',34962);at['WEIGHTS_0']=g.acc(w[used].astype('f4'),'VEC4',34962)
        p={'attributes':at,'indices':g.acc(idx.astype('u2').ravel(),'SCALAR',34963),'material':mat}
        if mor:p['targets']=[{'POSITION':g.acc((A(d['bs'][m])-P)[used].astype('f4'),'VEC3',34962,True)} for m in mor]
        return p
    def node(n,prims,sk,mor=None):
        me={'name':n,'primitives':prims}
        if mor:me['weights']=[0.0]*len(mor);me['extras']={'targetNames':mor}
        J['meshes'].append(me);J['nodes'].append({'name':n,'mesh':len(J['meshes'])-1,'skin':sk});i=len(J['nodes'])-1;J['scenes'][0]['nodes'].append(i);return i
    pbr=lambda r=.7,**q:{'metallicFactor':0,'roughnessFactor':r,**q}
    # body
    ps=[]
    for d in R['meshes']['body']:
        m=d['mat']
        if d['shader']=='skinb.gdshader':
            c=A(d['arr']['3']);uv2=A(d['arr']['5']);sk=lin(m['skin'][:3]);v=sk*mix(1,np.array([1.02,.78,.73]),c[:,:1])*(1-c[:,2:3])**np.array([.75,1.35,1.5])
            lining=lin(m['lining'][:3]);v=mix(v,lining,ss(.35,.65,c[:,1:2]));nail=(np.abs(uv2)<=1).all(1);v[nail]=mix(v[nail],lin([.98,.80,.76]),.8)
            ps.append(prim(d,g.mat('skin',pbrMetallicRoughness=pbr(.62)),v,mor=MOR));continue
        tint=lin(m['tint'][:3]);tr=lin(m['trim_c'][:3])
        if not wear and d['name'] in PAINT[k]:tint,tr=map(hexl,PAINT[k][d['name']])
        pt=paint.get(d['name'],{});tint=hexl(pt['tint']) if 'tint' in pt else tint;tr=hexl(pt['trim_c']) if 'trim_c' in pt else tr
        if 'folds' in m and not m.get('plain'):
            f=T(m['folds']);mk=ss(.4,.6,1-f[...,3:4]);op=mix(1,f[...,2:3],m.get('cave',.2));main=np.ones(f.shape[:2]+(3,))*tint
            if m.get('blocked'):
                kb=T(m['block']);kb=kb if kb.shape[:2]==f.shape[:2] else rs(kb,f.shape[1],f.shape[0]);kb=ss(.44,.56,kb);main=mix(mix(main,hexl(pt['block_a']) if 'block_a' in pt else lin(m.get('block_a',[1]*3)[:3]),kb[...,:1]),hexl(pt['block_b']) if 'block_b' in pt else lin(m.get('block_b',[1]*3)[:3]),kb[...,1:2])
            col=mix(main,tr,mk)*op
            x=(f[...,:2]*2-1)*m.get('fold_depth',1);nn=np.concatenate([x,np.ones_like(x[...,:1])],-1);nn/=np.linalg.norm(nn,axis=-1,keepdims=True)
            mt=g.mat(d['name'],doubleSided=True,pbrMetallicRoughness=pbr(.86,baseColorTexture={'index':g.tex(srgb(col))}),normalTexture={'index':g.tex(nn*.5+.5)})
            ps.append(prim(d,mt,uv=A(d['arr']['4']),mor=MOR))
        else:ps.append(prim(d,g.mat(d['name'],doubleSided=True,pbrMetallicRoughness=pbr(.86,baseColorFactor=[*map(float,tint),1])),mor=MOR))
    s0=skin('body_skin');body=node('body',ps,s0,MOR)
    # face
    ps=[]
    for d in R['meshes']['face']:
        m={'blush':.55,'lip_amount':.75,'brow_amount':.85,'liner_amount':.9,'size':.7,'lip':[.8,.36,.36],'brow':[.22,.14,.11],'hair':[.2,.12,.09],**d['mat']};n=d['name']
        if n=='head':
            a,b,q=T(m['m0']),T(m['m1']),T(m['m2']);sk,lip,brow=lin(m['skin'][:3]),lin(m['lip'][:3]),lin(m['brow'][:3]);liner=lin([.09,.05,.045]);hair=lin(m['hair'][:3])
            ch=lambda t,i:t[...,i:i+1];c=np.ones(a.shape[:2]+(3,))*sk
            c=c*mix(1,np.array([1.03,.76,.72]),ch(a,1)*m['blush']);c=c*(1-ch(b,2))**np.array([.75,1.35,1.5]);c=c*mix(1,np.array([.9,.74,.7]),ch(q,2)*.55);c=c*mix(1,np.array([.66,.43,.37]),ch(b,1)*.75);c=c*(1+.07*ch(q,1))
            l=mix(mix(sk,lip,.7),lip*np.array([.8,.55,.55]),ss(0,.8,ch(q,0)));c=mix(c,l,ch(a,0)*m['lip_amount']);c=mix(c,lip*np.array([.3,.16,.16]),ss(.78,1,ch(q,0))*ch(a,0)*.75)
            c=mix(c,brow,ch(a,2)*m['brow_amount']);c=mix(c,liner,ch(b,0)*m['liner_amount'])
            h=T(m['m3']) if 'm3' in m else T({'tex':'m_scalp'})
            if h.shape!=a.shape:h=rs(h,a.shape[1],a.shape[0])
            c=mix(c,hair*mix(.62,1.6,ch(h,1))*mix(.85,1.12,ch(h,2))*mix(1,1-ch(b,2),.45),1-(1-np.clip(ch(h,0)*1.05-.05,0,.95))**2.1)
            v=A(d['arr']['3']);vc=mix(1,lip*np.array([.42,.2,.19])/sk,v[:,1:2]*.88)
            ps.append(prim(d,g.mat('face',pbrMetallicRoughness=pbr(.58,baseColorTexture={'index':g.tex(srgb(c))})),vc,A(d['arr']['4']),mor=FM))
        elif n=='eyes':
            N=256;E=2.6;y,x=np.mgrid[0:N,0:N];u=(np.stack([x,y],-1)+.5)/N*2*E-E;iris=lin(m['iris'][:3]);p=u/m['size'];r=np.linalg.norm(p,axis=-1,keepdims=True);it=T(m['iris_tex'])
            dd=np.clip(((p*.9)*.5+.5)*(it.shape[0]-1),0,it.shape[0]-1).astype(int);t=it[dd[...,1],dd[...,0]]
            col=iris*mix(.45,2.1,t[...,:1])*mix(.62,1.45,ss(.75,-.85,p[...,1:2]) if False else 1-ss(-.85,.75,p[...,1:2]))+iris*np.array([1.2,.8,.5])*t[...,1:2]*.35
            col=mix(col,iris*.12,ss(.8,1,r)*.9);w=.05;col=mix(col,np.array([.01,.008,.009]),1-ss(.36-w,.42+w,r));wh=mix(np.array([.885,.865,.855]),np.array([.8,.66,.62]),ss(1.45,2.2,r))
            c=mix(col,wh,ss(.96-w,1.03+w,r));kk=(p-np.array([-.3,.34]))*np.array([1,.85]);c=mix(c,np.array([1,.99,.97]),(1-ss(.15,.24,np.linalg.norm(kk,axis=-1,keepdims=True)))*.92)
            sh=A(d['arr']['3'])[:,:1];ps.append(prim(d,g.mat('eyes',pbrMetallicRoughness=pbr(.3,baseColorTexture={'index':g.tex(srgb(c))})),mix(1,np.array([.4,.33,.36]),sh),(A(d['arr']['4'])+E)/(2*E),mor=FM))
        elif n=='wet':ps.append(prim(d,g.mat('lids',doubleSided=True,pbrMetallicRoughness=pbr(.5)),A(d['arr']['3'])[:,:3],mor=FM))
        else:
            t=T(m['lash']);c=np.ones(t.shape)*[*srgb(lin(m['color'][:3])*.55),1];c[...,3]=t[...,3]
            ps.append(prim(d,g.mat('lash',doubleSided=True,alphaMode='BLEND',pbrMetallicRoughness=pbr(.9,baseColorTexture={'index':g.tex(c)})),uv=A(d['arr']['4']),mor=FM))
    face=node('face',ps,s0,FM)
    # hair
    ps=[]
    for d in R['meshes']['hair']:
        m=d['mat'];s=T(m['strand']);hr=lin(m.get('hair',[.24,.15,.11])[:3]);tip=lin(m.get('tip',[.34,.21,.15])[:3]);v=A(d['arr']['3'])
        t=mix(.55,1.55,s[...,:1])*mix(.8,1.12,s[...,1:2])/1.75;rgba=np.concatenate([srgb(t),s[...,3:4]],-1)
        tt=v[:,2:3];vc=mix(hr,tip,ss(.25,1,tt)*.8)*mix(.78,1.28,v[:,1:2])*np.clip(v[:,:1],0,1)**np.array([.95,1.1,1.15])*mix(.62,1,ss(0,.16,tt))*1.75
        band=v[:,1]>=.985;vc[band]=lin([.82,.81,.78])*np.clip(v[band,:1],.7,1)
        al=np.clip((v[:,3:4]*1.3-.2)/.3,0,1);ps.append(prim(d,g.mat(d['name'],doubleSided=True,alphaMode='MASK',alphaCutoff=.34,pbrMetallicRoughness=pbr(.55,baseColorTexture={'index':g.tex(rgba)})),np.concatenate([vc,al],1),A(d['arr']['4'])))
    node('hair',ps,skin('hair_skin'))
    # gear
    d=R['meshes']['gear'][0];m=d['mat'];part=(A(d['arr']['6']).reshape(-1,4)[:,0]+.5).astype(int);uv=A(d['arr']['4']);mk=T(m['mask']);bp=T(m['bump']);H,W=mk.shape[:2]
    def pal(n):
        o=np.array(m[n],float)
        for i,c in enumerate(o):
            for a,b in SHOE[k].items():
                if np.abs(c-hexl(a)).max()<.02:o[i]=hexl(b)
        return o
    ba,on,tw=pal('base'),pal('one'),pal('two');fe=np.array(m['feel']);used=sorted(set(part));tx=[p for p in used if fe[p][3]>0];fl=[p for p in used if fe[p][3]<=0]
    idx=A(d['arr']['12']).reshape(-1,3);im=np.full((H,W),-1);ov=0
    for p in tx:
        q=Image.new('L',(W,H));dr=ImageDraw.Draw(q)
        for t in idx[part[idx[:,0]]==p]:dr.polygon([(uv[i][0]*W,uv[i][1]*H) for i in t],fill=1,outline=1)
        q=np.asarray(q.filter(ImageFilter.MaxFilter(5)))>0;ov+=int((q&(im>=0)).sum());im=np.where(q&(im<0),p,im)
    im[im<0]=tx[0];col=mix(mix(ba[im],on[im],mk[...,:1]),tw[im],mk[...,1:2])*(1-.62*mk[...,2:3]);x=bp[...,:2]*2-1;nn=np.concatenate([x,np.ones_like(x[...,:1])],-1);nn/=np.linalg.norm(nn,axis=-1,keepdims=True)
    ps=[prim(d,g.mat('shoes',doubleSided=True,pbrMetallicRoughness=pbr(.7,baseColorTexture={'index':g.tex(srgb(col))}),normalTexture={'index':g.tex(nn*.5+.5)}),uv=uv,keep=np.isin(part,tx))]
    if fl:ps.append(prim(d,g.mat('gear_plain',doubleSided=True,pbrMetallicRoughness=pbr(.75)),ba[part],keep=np.isin(part,fl)))
    node('gear',ps,skin('gear_skin'));print(k,'gear parts',tx,fl,'overlap px',ov)
    # paddle
    d=R['meshes']['paddle'][0];v=A(d['arr']['3']);kd=v[:,3]*2;art=T(d['mat']['art'])
    ps=[prim(d,g.mat('paddle_face',pbrMetallicRoughness=pbr(.6,baseColorTexture={'index':g.tex(art[...,:3])})),uv=A(d['arr']['4']),keep=kd<.5),prim(d,g.mat('paddle_edge',pbrMetallicRoughness=pbr(.65)),v[:,:3],keep=kd>=.5)]
    J['meshes'].append({'name':'paddle','primitives':ps});gr=R['clips']['ready_base']['grip'];J['nodes'].append({'name':'paddle','mesh':len(J['meshes'])-1,'translation':gr[:3],'rotation':gr[3:]});pad=len(J['nodes'])-1;J['nodes'][ix['hand_r']].setdefault('children',[]).append(pad)
    # clips
    tw=[]
    for l,t in enumerate(R['twist']):
        bn,sd=t['bone'].rsplit('_',1);gb=imat(bones[ix[t['bone']]]['g'])[:3,:3];ax=gb.T@np.array(t['axis']);ax/=np.linalg.norm(ax)
        for i,f in enumerate(t['f']):tw.append((l,ix[f'{bn}_t{i}_{sd}'],ax,f))
    for c in clips:
        C=R['clips'][c];F=C['F'];st=np.arange(0,F,2);t=g.acc((st/60).astype('f4'),'SCALAR',mm=True);J['accessors'][t]['min']=[0.0];J['accessors'][t]['max']=[float(st[-1]/60)]
        an={'name':c,'channels':[],'samplers':[],'extras':{'hit':C['hit'],'loop':C['loop']}}
        def ch(n,p,a,ty,tm=t):
            an['samplers'].append({'input':tm,'output':g.acc(a.astype('f4') if ty!='SCALAR' else a.astype('f4').ravel(),ty),'interpolation':'LINEAR'});an['channels'].append({'sampler':len(an['samplers'])-1,'target':{'node':n,'path':p}})
        rot=A(C['rot']).reshape(F,-1,4)[st].copy()
        for b,n in enumerate(R['anim_bones']):
            q=rot[:,b];s=np.sign((q[1:]*q[:-1]).sum(1));s[s==0]=1;q[1:]*=np.cumprod(s)[:,None]
            ch(ix[n],'rotation',q if np.abs(q-q[0]).max()>1e-4 else q[[0,-1]],'VEC4',t if np.abs(q-q[0]).max()>1e-4 else two(g,st))
        ch(ix['pelvis'],'translation',A(C['pel']).reshape(F,3)[st],'VEC3')
        W=A(C['tw']).reshape(F,8)[st]
        for l,n,ax,f in tw:
            a=W[:,l]*f/2;ch(n,'rotation',np.concatenate([ax*np.sin(a)[:,None],np.cos(a)[:,None]],1),'VEC4')
        cw=np.clip(A(C['cw']).reshape(F,-1)[st][:,:len(MOR)],-1,1);ch(body,'weights',cw,'SCALAR')
        fw=np.clip(A(C['face']).reshape(F,-1)[st],0,1);e=np.zeros((len(st),4));e[:,0]=fw[:,0];e[:,1]=fw[:,2];e[:,2]=fw[:,4];ch(face,'weights',e,'SCALAR')
        gp=np.array(C['grip']);ch(pad,'translation',np.stack([gp[:3]]*2),'VEC3',two(g,st));ch(pad,'rotation',np.stack([gp[3:]]*2),'VEC4',two(g,st))
        J['animations'].append(an)
    g.save(out);print(out,round(len(g.b)/1e6,2),'MB')
def two(g,st):
    if getattr(g,'_n',0)!=len(st):
        g._n=len(st);g._t=g.acc(np.array([0,st[-1]/60],'f4'),'SCALAR',mm=True);g.j['accessors'][g._t]['min']=[0.0];g.j['accessors'][g._t]['max']=[float(st[-1]/60)]
    return g._t
if __name__=='__main__':
    a=sys.argv
    build(a[1],S+f'glb/{a[2]}.glb',a[4].split(',') if len(a)>4 and a[4] else ['ready_base','fh_drive','fh_dink','erne'],a[3] if len(a)>3 else '',json.loads(a[5]) if len(a)>5 else {})
