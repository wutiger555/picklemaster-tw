// 首頁循環影片：兩位球員在廚房線對打
const {T,W}=window;const {pose,P,balls,cam}=W;const TT=220/30;
const M=0,F=1,shots=[[.7,M,'fh_dink'],[1.9,F,'fh_dink'],[3.1,M,'bh2_dink'],[4.3,F,'fh_dink'],[5.5,M,'fh_volley'],[5.95,F,'bh_volley'],[6.4,M,'fh_volley'],[6.85,F,'bh_volley']];
const hit={fh_dink:.7667,bh2_dink:.7667,fh_volley:.5,bh_volley:.5};
window.rally=async(o)=>{await W.setup(o);const c=shots.map(([t,p,k])=>{pose(P[p],[[k,hit[k],1]]);return W.sweet(P[p])});
const keys=[];shots.forEach(([t,p],i)=>{const n=(i+1)%shots.length,t1=shots[n][0]+(n?0:TT);keys.push({t,p:c[i]});if(t1-t>.8){const tb=t1-.32,q=c[i].clone().lerp(c[n],.74);q.y=.0375;keys.push({t:tb,p:q})}});keys.push({t:keys[0].t+TT,p:keys[0].p});
const sm=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
window.frame=(t)=>{for(const p of[M,F]){let ls=[],sum=0;for(const s of shots)if(s[1]===p){let d=((t-s[0]+TT*1.5)%TT)-TT/2;const pre=Math.min(.62,hit[s[2]]),w=d<0?sm((d+pre)/.3):1-sm((d-.12)/.42);if(w>.001&&d>-pre&&d<.6){ls.push([s[2],hit[s[2]]+d,w]);sum+=w}}
if(sum>1)ls=ls.map(([a,b,w])=>[a,b,w/sum]);const rd=P[p].A.ready_net.getClip().duration,n=Math.max(1,Math.round(TT/rd));pose(P[p],[['ready_net',((t/TT*n+(p?.4:0))%1)*rd,Math.max(0,1-sum)],...ls])}
let u=t<keys[0].t?t+TT:t;for(let i=0;i<keys.length-1;i++){const a=keys[i],b=keys[i+1];if(u<a.t||u>b.t)continue;const D=b.t-a.t,x=u-a.t,k=x/D;const B=balls[0];B.scale.setScalar(1.6);B.visible=true;B.position.set(a.p.x+(b.p.x-a.p.x)*k,a.p.y+((b.p.y-a.p.y+4.905*D*D)/D)*x-4.905*x*x,a.p.z+(b.p.z-a.p.z)*k);B.rotation.set(t*9,t*5,0);if(Math.abs(B.position.z)<.12)window.netY=Math.min(window.netY||9,B.position.y)}
W.render();return document.querySelector('canvas').toDataURL('image/jpeg',.95)};return keys.length};
