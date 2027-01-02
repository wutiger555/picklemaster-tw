import{a as Ut,r as p}from"./vendor-react-BVxit8Ub.js";import{D as It,d as D,c as F,P as De,O as je,g as Nt,M as be,h as ye,i as ct,Q as ut,j as Bt,k as Ht,I as Wt,F as ft,l as et,m as xe,n as kt,o as nt,p as Mt,q as Ft,r as dt,s as ht,t as Vt,u as we,v as Yt,w as Gt,x as Pt,y as $t}from"./vendor-three-core-CsNT9nIR.js";import{u as Q,a as ke}from"./vendor-three-fiber-W1DDNHUy.js";var _t,pt=Ut;_t=pt.createRoot,pt.hydrateRoot;const Zt="modulepreload",Xt=function(r){return"/"+r},mt={},wn=function(t,i,e){let o=Promise.resolve();if(i&&i.length>0){document.getElementsByTagName("link");const m=document.querySelector("meta[property=csp-nonce]"),a=m?.nonce||m?.getAttribute("nonce");o=Promise.allSettled(i.map(c=>{if(c=Xt(c),c in mt)return;mt[c]=!0;const x=c.endsWith(".css"),d=x?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${d}`))return;const u=document.createElement("link");if(u.rel=x?"stylesheet":Zt,x||(u.as="script"),u.crossOrigin="",u.href=c,a&&u.setAttribute("nonce",a),document.head.appendChild(u),x)return new Promise((y,f)=>{u.addEventListener("load",y),u.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${c}`)))})}))}function s(m){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=m,window.dispatchEvent(a),!a.defaultPrevented)throw m}return o.then(m=>{for(const a of m||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})};function Ee(){return Ee=Object.assign?Object.assign.bind():function(r){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var e in i)({}).hasOwnProperty.call(i,e)&&(r[e]=i[e])}return r},Ee.apply(null,arguments)}const Ce=new D,it=new D,Kt=new D,vt=new F;function qt(r,t,i){const e=Ce.setFromMatrixPosition(r.matrixWorld);e.project(t);const o=i.width/2,s=i.height/2;return[e.x*o+o,-(e.y*s)+s]}function Qt(r,t){const i=Ce.setFromMatrixPosition(r.matrixWorld),e=it.setFromMatrixPosition(t.matrixWorld),o=i.sub(e),s=t.getWorldDirection(Kt);return o.angleTo(s)>Math.PI/2}function Jt(r,t,i,e){const o=Ce.setFromMatrixPosition(r.matrixWorld),s=o.clone();s.project(t),vt.set(s.x,s.y),i.setFromCamera(vt,t);const m=i.intersectObjects(e,!0);if(m.length){const a=m[0].distance;return o.distanceTo(i.ray.origin)<a}return!0}function en(r,t){if(t instanceof je)return t.zoom;if(t instanceof De){const i=Ce.setFromMatrixPosition(r.matrixWorld),e=it.setFromMatrixPosition(t.matrixWorld),o=t.fov*Math.PI/180,s=i.distanceTo(e);return 1/(2*Math.tan(o/2)*s)}else return 1}function tn(r,t,i){if(t instanceof De||t instanceof je){const e=Ce.setFromMatrixPosition(r.matrixWorld),o=it.setFromMatrixPosition(t.matrixWorld),s=e.distanceTo(o),m=(i[1]-i[0])/(t.far-t.near),a=i[1]-m*t.far;return Math.round(m*s+a)}}const tt=r=>Math.abs(r)<1e-10?0:r;function At(r,t,i=""){let e="matrix3d(";for(let o=0;o!==16;o++)e+=tt(t[o]*r.elements[o])+(o!==15?",":")");return i+e}const nn=(r=>t=>At(t,r))([1,-1,1,1,1,-1,1,1,1,-1,1,1,1,-1,1,1]),on=(r=>(t,i)=>At(t,r(i),"translate(-50%,-50%)"))(r=>[1/r,1/r,1/r,1,-1/r,-1/r,-1/r,-1,1/r,1/r,1/r,1,1,1,1,1]);function sn(r){return r&&typeof r=="object"&&"current"in r}const Sn=p.forwardRef(({children:r,eps:t=.001,style:i,className:e,prepend:o,center:s,fullscreen:m,portal:a,distanceFactor:c,sprite:x=!1,transform:d=!1,occlude:u,onOcclude:y,castShadow:f,receiveShadow:O,material:L,geometry:_,zIndexRange:w=[16777271,0],calculatePosition:C=qt,as:g="div",wrapperClass:S,pointerEvents:P="auto",...b},j)=>{const{gl:k,camera:T,scene:E,size:R,raycaster:Fe,events:ee,viewport:Se}=Q(),[U]=p.useState(()=>document.createElement(g)),pe=p.useRef(),H=p.useRef(null),te=p.useRef(0),re=p.useRef([0,0]),G=p.useRef(null),ue=p.useRef(null),ne=a?.current||ee.connected||k.domElement.parentNode,V=p.useRef(null),fe=p.useRef(!1),me=p.useMemo(()=>u&&u!=="blending"||Array.isArray(u)&&u.length&&sn(u[0]),[u]);p.useLayoutEffect(()=>{const W=k.domElement;u&&u==="blending"?(W.style.zIndex=`${Math.floor(w[0]/2)}`,W.style.position="absolute",W.style.pointerEvents="none"):(W.style.zIndex=null,W.style.position=null,W.style.pointerEvents=null)},[u]),p.useLayoutEffect(()=>{if(H.current){const W=pe.current=_t(U);if(E.updateMatrixWorld(),d)U.style.cssText="position:absolute;top:0;left:0;pointer-events:none;overflow:hidden;";else{const A=C(H.current,T,R);U.style.cssText=`position:absolute;top:0;left:0;transform:translate3d(${A[0]}px,${A[1]}px,0);transform-origin:0 0;`}return ne&&(o?ne.prepend(U):ne.appendChild(U)),()=>{ne&&ne.removeChild(U),W.unmount()}}},[ne,d]),p.useLayoutEffect(()=>{S&&(U.className=S)},[S]);const Me=p.useMemo(()=>d?{position:"absolute",top:0,left:0,width:R.width,height:R.height,transformStyle:"preserve-3d",pointerEvents:"none"}:{position:"absolute",transform:s?"translate3d(-50%,-50%,0)":"none",...m&&{top:-R.height/2,left:-R.width/2,width:R.width,height:R.height},...i},[i,s,m,R,d]),Ve=p.useMemo(()=>({position:"absolute",pointerEvents:P}),[P]);p.useLayoutEffect(()=>{if(fe.current=!1,d){var W;(W=pe.current)==null||W.render(p.createElement("div",{ref:G,style:Me},p.createElement("div",{ref:ue,style:Ve},p.createElement("div",{ref:j,className:e,style:i,children:r}))))}else{var A;(A=pe.current)==null||A.render(p.createElement("div",{ref:j,style:Me,className:e,children:r}))}});const ae=p.useRef(!0);ke(W=>{if(H.current){T.updateMatrixWorld(),H.current.updateWorldMatrix(!0,!1);const A=d?re.current:C(H.current,T,R);if(d||Math.abs(te.current-T.zoom)>t||Math.abs(re.current[0]-A[0])>t||Math.abs(re.current[1]-A[1])>t){const $=Qt(H.current,T);let Y=!1;me&&(Array.isArray(u)?Y=u.map(Z=>Z.current):u!=="blending"&&(Y=[E]));const le=ae.current;if(Y){const Z=Jt(H.current,T,Fe,Y);ae.current=Z&&!$}else ae.current=!$;le!==ae.current&&(y?y(!ae.current):U.style.display=ae.current?"block":"none");const ve=Math.floor(w[0]/2),Ye=u?me?[w[0],ve]:[ve-1,0]:w;if(U.style.zIndex=`${tn(H.current,T,Ye)}`,d){const[Z,Pe]=[R.width/2,R.height/2],ge=T.projectionMatrix.elements[5]*Pe,{isOrthographicCamera:ze,top:Ge,left:Ue,bottom:_e,right:de}=T,$e=nn(T.matrixWorldInverse),Ze=ze?`scale(${ge})translate(${tt(-(de+Ue)/2)}px,${tt((Ge+_e)/2)}px)`:`translateZ(${ge}px)`;let X=H.current.matrixWorld;x&&(X=T.matrixWorldInverse.clone().transpose().copyPosition(X).scale(H.current.scale),X.elements[3]=X.elements[7]=X.elements[11]=0,X.elements[15]=1),U.style.width=R.width+"px",U.style.height=R.height+"px",U.style.perspective=ze?"":`${ge}px`,G.current&&ue.current&&(G.current.style.transform=`${Ze}${$e}translate(${Z}px,${Pe}px)`,ue.current.style.transform=on(X,1/((c||10)/400)))}else{const Z=c===void 0?1:en(H.current,T)*c;U.style.transform=`translate3d(${A[0]}px,${A[1]}px,0) scale(${Z})`}re.current=A,te.current=T.zoom}}if(!me&&V.current&&!fe.current)if(d){if(G.current){const A=G.current.children[0];if(A!=null&&A.clientWidth&&A!=null&&A.clientHeight){const{isOrthographicCamera:$}=T;if($||_)b.scale&&(Array.isArray(b.scale)?b.scale instanceof D?V.current.scale.copy(b.scale.clone().divideScalar(1)):V.current.scale.set(1/b.scale[0],1/b.scale[1],1/b.scale[2]):V.current.scale.setScalar(1/b.scale));else{const Y=(c||10)/400,le=A.clientWidth*Y,ve=A.clientHeight*Y;V.current.scale.set(le,ve,1)}fe.current=!0}}}else{const A=U.children[0];if(A!=null&&A.clientWidth&&A!=null&&A.clientHeight){const $=1/Se.factor,Y=A.clientWidth*$,le=A.clientHeight*$;V.current.scale.set(Y,le,1),fe.current=!0}V.current.lookAt(W.camera.position)}});const Re=p.useMemo(()=>({vertexShader:d?void 0:`
          /*
            This shader is from the THREE's SpriteMaterial.
            We need to turn the backing plane into a Sprite
            (make it always face the camera) if "transfrom"
            is false.
          */
          #include <common>

          void main() {
            vec2 center = vec2(0., 1.);
            float rotation = 0.0;

            // This is somewhat arbitrary, but it seems to work well
            // Need to figure out how to derive this dynamically if it even matters
            float size = 0.03;

            vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
            vec2 scale;
            scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
            scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );

            bool isPerspective = isPerspectiveMatrix( projectionMatrix );
            if ( isPerspective ) scale *= - mvPosition.z;

            vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale * size;
            vec2 rotatedPosition;
            rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
            rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
            mvPosition.xy += rotatedPosition;

            gl_Position = projectionMatrix * mvPosition;
          }
      `,fragmentShader:`
        void main() {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        }
      `}),[d]);return p.createElement("group",Ee({},b,{ref:H}),u&&!me&&p.createElement("mesh",{castShadow:f,receiveShadow:O,ref:V},_||p.createElement("planeGeometry",null),L||p.createElement("shaderMaterial",{side:It,vertexShader:Re.vertexShader,fragmentShader:Re.fragmentShader})))});let Te;function Mn(){var r;if(Te!==void 0)return Te;try{let t;const i=document.createElement("canvas");return Te=!!(window.WebGL2RenderingContext&&(t=i.getContext("webgl2"))),t&&((r=t.getExtension("WEBGL_lose_context"))==null||r.loseContext()),Te}catch{return Te=!1}}const Ot=parseInt(Nt.replace(/\D+/g,"")),Lt=Ot>=125?"uv1":"uv2";var rn=Object.defineProperty,an=(r,t,i)=>t in r?rn(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i,ln=(r,t,i)=>(an(r,t+"",i),i);class cn{constructor(){ln(this,"_listeners")}addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const e=this._listeners;e[t]===void 0&&(e[t]=[]),e[t].indexOf(i)===-1&&e[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;const e=this._listeners;return e[t]!==void 0&&e[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;const o=this._listeners[t];if(o!==void 0){const s=o.indexOf(i);s!==-1&&o.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const e=this._listeners[t.type];if(e!==void 0){t.target=this;const o=e.slice(0);for(let s=0,m=o.length;s<m;s++)o[s].call(this,t);t.target=null}}}var un=Object.defineProperty,fn=(r,t,i)=>t in r?un(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i,h=(r,t,i)=>(fn(r,typeof t!="symbol"?t+"":t,i),i);const Ne=new Bt,gt=new Ht,dn=Math.cos(70*(Math.PI/180)),bt=(r,t)=>(r%t+t)%t;let hn=class extends cn{constructor(t,i){super(),h(this,"object"),h(this,"domElement"),h(this,"enabled",!0),h(this,"target",new D),h(this,"minDistance",0),h(this,"maxDistance",1/0),h(this,"minZoom",0),h(this,"maxZoom",1/0),h(this,"minPolarAngle",0),h(this,"maxPolarAngle",Math.PI),h(this,"minAzimuthAngle",-1/0),h(this,"maxAzimuthAngle",1/0),h(this,"enableDamping",!1),h(this,"dampingFactor",.05),h(this,"enableZoom",!0),h(this,"zoomSpeed",1),h(this,"enableRotate",!0),h(this,"rotateSpeed",1),h(this,"enablePan",!0),h(this,"panSpeed",1),h(this,"screenSpacePanning",!0),h(this,"keyPanSpeed",7),h(this,"zoomToCursor",!1),h(this,"autoRotate",!1),h(this,"autoRotateSpeed",2),h(this,"reverseOrbit",!1),h(this,"reverseHorizontalOrbit",!1),h(this,"reverseVerticalOrbit",!1),h(this,"keys",{LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"}),h(this,"mouseButtons",{LEFT:be.ROTATE,MIDDLE:be.DOLLY,RIGHT:be.PAN}),h(this,"touches",{ONE:ye.ROTATE,TWO:ye.DOLLY_PAN}),h(this,"target0"),h(this,"position0"),h(this,"zoom0"),h(this,"_domElementKeyEvents",null),h(this,"getPolarAngle"),h(this,"getAzimuthalAngle"),h(this,"setPolarAngle"),h(this,"setAzimuthalAngle"),h(this,"getDistance"),h(this,"getZoomScale"),h(this,"listenToKeyEvents"),h(this,"stopListenToKeyEvents"),h(this,"saveState"),h(this,"reset"),h(this,"update"),h(this,"connect"),h(this,"dispose"),h(this,"dollyIn"),h(this,"dollyOut"),h(this,"getScale"),h(this,"setScale"),this.object=t,this.domElement=i,this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this.getPolarAngle=()=>d.phi,this.getAzimuthalAngle=()=>d.theta,this.setPolarAngle=n=>{let l=bt(n,2*Math.PI),v=d.phi;v<0&&(v+=2*Math.PI),l<0&&(l+=2*Math.PI);let M=Math.abs(l-v);2*Math.PI-M<M&&(l<v?l+=2*Math.PI:v+=2*Math.PI),u.phi=l-v,e.update()},this.setAzimuthalAngle=n=>{let l=bt(n,2*Math.PI),v=d.theta;v<0&&(v+=2*Math.PI),l<0&&(l+=2*Math.PI);let M=Math.abs(l-v);2*Math.PI-M<M&&(l<v?l+=2*Math.PI:v+=2*Math.PI),u.theta=l-v,e.update()},this.getDistance=()=>e.object.position.distanceTo(e.target),this.listenToKeyEvents=n=>{n.addEventListener("keydown",Xe),this._domElementKeyEvents=n},this.stopListenToKeyEvents=()=>{this._domElementKeyEvents.removeEventListener("keydown",Xe),this._domElementKeyEvents=null},this.saveState=()=>{e.target0.copy(e.target),e.position0.copy(e.object.position),e.zoom0=e.object.zoom},this.reset=()=>{e.target.copy(e.target0),e.object.position.copy(e.position0),e.object.zoom=e.zoom0,e.object.updateProjectionMatrix(),e.dispatchEvent(o),e.update(),c=a.NONE},this.update=(()=>{const n=new D,l=new D(0,1,0),v=new ut().setFromUnitVectors(t.up,l),M=v.clone().invert(),z=new D,ie=new ut,ce=2*Math.PI;return function(){const lt=e.object.position;v.setFromUnitVectors(t.up,l),M.copy(v).invert(),n.copy(lt).sub(e.target),n.applyQuaternion(v),d.setFromVector3(n),e.autoRotate&&c===a.NONE&&Se(Fe()),e.enableDamping?(d.theta+=u.theta*e.dampingFactor,d.phi+=u.phi*e.dampingFactor):(d.theta+=u.theta,d.phi+=u.phi);let oe=e.minAzimuthAngle,se=e.maxAzimuthAngle;isFinite(oe)&&isFinite(se)&&(oe<-Math.PI?oe+=ce:oe>Math.PI&&(oe-=ce),se<-Math.PI?se+=ce:se>Math.PI&&(se-=ce),oe<=se?d.theta=Math.max(oe,Math.min(se,d.theta)):d.theta=d.theta>(oe+se)/2?Math.max(oe,d.theta):Math.min(se,d.theta)),d.phi=Math.max(e.minPolarAngle,Math.min(e.maxPolarAngle,d.phi)),d.makeSafe(),e.enableDamping===!0?e.target.addScaledVector(f,e.dampingFactor):e.target.add(f),e.zoomToCursor&&T||e.object.isOrthographicCamera?d.radius=V(d.radius):d.radius=V(d.radius*y),n.setFromSpherical(d),n.applyQuaternion(M),lt.copy(e.target).add(n),e.object.matrixAutoUpdate||e.object.updateMatrix(),e.object.lookAt(e.target),e.enableDamping===!0?(u.theta*=1-e.dampingFactor,u.phi*=1-e.dampingFactor,f.multiplyScalar(1-e.dampingFactor)):(u.set(0,0,0),f.set(0,0,0));let Ae=!1;if(e.zoomToCursor&&T){let Oe=null;if(e.object instanceof De&&e.object.isPerspectiveCamera){const Le=n.length();Oe=V(Le*y);const Ie=Le-Oe;e.object.position.addScaledVector(j,Ie),e.object.updateMatrixWorld()}else if(e.object.isOrthographicCamera){const Le=new D(k.x,k.y,0);Le.unproject(e.object),e.object.zoom=Math.max(e.minZoom,Math.min(e.maxZoom,e.object.zoom/y)),e.object.updateProjectionMatrix(),Ae=!0;const Ie=new D(k.x,k.y,0);Ie.unproject(e.object),e.object.position.sub(Ie).add(Le),e.object.updateMatrixWorld(),Oe=n.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),e.zoomToCursor=!1;Oe!==null&&(e.screenSpacePanning?e.target.set(0,0,-1).transformDirection(e.object.matrix).multiplyScalar(Oe).add(e.object.position):(Ne.origin.copy(e.object.position),Ne.direction.set(0,0,-1).transformDirection(e.object.matrix),Math.abs(e.object.up.dot(Ne.direction))<dn?t.lookAt(e.target):(gt.setFromNormalAndCoplanarPoint(e.object.up,e.target),Ne.intersectPlane(gt,e.target))))}else e.object instanceof je&&e.object.isOrthographicCamera&&(Ae=y!==1,Ae&&(e.object.zoom=Math.max(e.minZoom,Math.min(e.maxZoom,e.object.zoom/y)),e.object.updateProjectionMatrix()));return y=1,T=!1,Ae||z.distanceToSquared(e.object.position)>x||8*(1-ie.dot(e.object.quaternion))>x?(e.dispatchEvent(o),z.copy(e.object.position),ie.copy(e.object.quaternion),Ae=!1,!0):!1}})(),this.connect=n=>{e.domElement=n,e.domElement.style.touchAction="none",e.domElement.addEventListener("contextmenu",rt),e.domElement.addEventListener("pointerdown",Ue),e.domElement.addEventListener("pointercancel",de),e.domElement.addEventListener("wheel",X)},this.dispose=()=>{var n,l,v,M,z,ie;e.domElement&&(e.domElement.style.touchAction="auto"),(n=e.domElement)==null||n.removeEventListener("contextmenu",rt),(l=e.domElement)==null||l.removeEventListener("pointerdown",Ue),(v=e.domElement)==null||v.removeEventListener("pointercancel",de),(M=e.domElement)==null||M.removeEventListener("wheel",X),(z=e.domElement)==null||z.ownerDocument.removeEventListener("pointermove",_e),(ie=e.domElement)==null||ie.ownerDocument.removeEventListener("pointerup",de),e._domElementKeyEvents!==null&&e._domElementKeyEvents.removeEventListener("keydown",Xe)};const e=this,o={type:"change"},s={type:"start"},m={type:"end"},a={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let c=a.NONE;const x=1e-6,d=new ct,u=new ct;let y=1;const f=new D,O=new F,L=new F,_=new F,w=new F,C=new F,g=new F,S=new F,P=new F,b=new F,j=new D,k=new F;let T=!1;const E=[],R={};function Fe(){return 2*Math.PI/60/60*e.autoRotateSpeed}function ee(){return Math.pow(.95,e.zoomSpeed)}function Se(n){e.reverseOrbit||e.reverseHorizontalOrbit?u.theta+=n:u.theta-=n}function U(n){e.reverseOrbit||e.reverseVerticalOrbit?u.phi+=n:u.phi-=n}const pe=(()=>{const n=new D;return function(v,M){n.setFromMatrixColumn(M,0),n.multiplyScalar(-v),f.add(n)}})(),H=(()=>{const n=new D;return function(v,M){e.screenSpacePanning===!0?n.setFromMatrixColumn(M,1):(n.setFromMatrixColumn(M,0),n.crossVectors(e.object.up,n)),n.multiplyScalar(v),f.add(n)}})(),te=(()=>{const n=new D;return function(v,M){const z=e.domElement;if(z&&e.object instanceof De&&e.object.isPerspectiveCamera){const ie=e.object.position;n.copy(ie).sub(e.target);let ce=n.length();ce*=Math.tan(e.object.fov/2*Math.PI/180),pe(2*v*ce/z.clientHeight,e.object.matrix),H(2*M*ce/z.clientHeight,e.object.matrix)}else z&&e.object instanceof je&&e.object.isOrthographicCamera?(pe(v*(e.object.right-e.object.left)/e.object.zoom/z.clientWidth,e.object.matrix),H(M*(e.object.top-e.object.bottom)/e.object.zoom/z.clientHeight,e.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),e.enablePan=!1)}})();function re(n){e.object instanceof De&&e.object.isPerspectiveCamera||e.object instanceof je&&e.object.isOrthographicCamera?y=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),e.enableZoom=!1)}function G(n){re(y/n)}function ue(n){re(y*n)}function ne(n){if(!e.zoomToCursor||!e.domElement)return;T=!0;const l=e.domElement.getBoundingClientRect(),v=n.clientX-l.left,M=n.clientY-l.top,z=l.width,ie=l.height;k.x=v/z*2-1,k.y=-(M/ie)*2+1,j.set(k.x,k.y,1).unproject(e.object).sub(e.object.position).normalize()}function V(n){return Math.max(e.minDistance,Math.min(e.maxDistance,n))}function fe(n){O.set(n.clientX,n.clientY)}function me(n){ne(n),S.set(n.clientX,n.clientY)}function Me(n){w.set(n.clientX,n.clientY)}function Ve(n){L.set(n.clientX,n.clientY),_.subVectors(L,O).multiplyScalar(e.rotateSpeed);const l=e.domElement;l&&(Se(2*Math.PI*_.x/l.clientHeight),U(2*Math.PI*_.y/l.clientHeight)),O.copy(L),e.update()}function ae(n){P.set(n.clientX,n.clientY),b.subVectors(P,S),b.y>0?G(ee()):b.y<0&&ue(ee()),S.copy(P),e.update()}function Re(n){C.set(n.clientX,n.clientY),g.subVectors(C,w).multiplyScalar(e.panSpeed),te(g.x,g.y),w.copy(C),e.update()}function W(n){ne(n),n.deltaY<0?ue(ee()):n.deltaY>0&&G(ee()),e.update()}function A(n){let l=!1;switch(n.code){case e.keys.UP:te(0,e.keyPanSpeed),l=!0;break;case e.keys.BOTTOM:te(0,-e.keyPanSpeed),l=!0;break;case e.keys.LEFT:te(e.keyPanSpeed,0),l=!0;break;case e.keys.RIGHT:te(-e.keyPanSpeed,0),l=!0;break}l&&(n.preventDefault(),e.update())}function $(){if(E.length==1)O.set(E[0].pageX,E[0].pageY);else{const n=.5*(E[0].pageX+E[1].pageX),l=.5*(E[0].pageY+E[1].pageY);O.set(n,l)}}function Y(){if(E.length==1)w.set(E[0].pageX,E[0].pageY);else{const n=.5*(E[0].pageX+E[1].pageX),l=.5*(E[0].pageY+E[1].pageY);w.set(n,l)}}function le(){const n=E[0].pageX-E[1].pageX,l=E[0].pageY-E[1].pageY,v=Math.sqrt(n*n+l*l);S.set(0,v)}function ve(){e.enableZoom&&le(),e.enablePan&&Y()}function Ye(){e.enableZoom&&le(),e.enableRotate&&$()}function Z(n){if(E.length==1)L.set(n.pageX,n.pageY);else{const v=Ke(n),M=.5*(n.pageX+v.x),z=.5*(n.pageY+v.y);L.set(M,z)}_.subVectors(L,O).multiplyScalar(e.rotateSpeed);const l=e.domElement;l&&(Se(2*Math.PI*_.x/l.clientHeight),U(2*Math.PI*_.y/l.clientHeight)),O.copy(L)}function Pe(n){if(E.length==1)C.set(n.pageX,n.pageY);else{const l=Ke(n),v=.5*(n.pageX+l.x),M=.5*(n.pageY+l.y);C.set(v,M)}g.subVectors(C,w).multiplyScalar(e.panSpeed),te(g.x,g.y),w.copy(C)}function ge(n){const l=Ke(n),v=n.pageX-l.x,M=n.pageY-l.y,z=Math.sqrt(v*v+M*M);P.set(0,z),b.set(0,Math.pow(P.y/S.y,e.zoomSpeed)),G(b.y),S.copy(P)}function ze(n){e.enableZoom&&ge(n),e.enablePan&&Pe(n)}function Ge(n){e.enableZoom&&ge(n),e.enableRotate&&Z(n)}function Ue(n){var l,v;e.enabled!==!1&&(E.length===0&&((l=e.domElement)==null||l.ownerDocument.addEventListener("pointermove",_e),(v=e.domElement)==null||v.ownerDocument.addEventListener("pointerup",de)),Rt(n),n.pointerType==="touch"?jt(n):$e(n))}function _e(n){e.enabled!==!1&&(n.pointerType==="touch"?Ct(n):Ze(n))}function de(n){var l,v,M;zt(n),E.length===0&&((l=e.domElement)==null||l.releasePointerCapture(n.pointerId),(v=e.domElement)==null||v.ownerDocument.removeEventListener("pointermove",_e),(M=e.domElement)==null||M.ownerDocument.removeEventListener("pointerup",de)),e.dispatchEvent(m),c=a.NONE}function $e(n){let l;switch(n.button){case 0:l=e.mouseButtons.LEFT;break;case 1:l=e.mouseButtons.MIDDLE;break;case 2:l=e.mouseButtons.RIGHT;break;default:l=-1}switch(l){case be.DOLLY:if(e.enableZoom===!1)return;me(n),c=a.DOLLY;break;case be.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(e.enablePan===!1)return;Me(n),c=a.PAN}else{if(e.enableRotate===!1)return;fe(n),c=a.ROTATE}break;case be.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(e.enableRotate===!1)return;fe(n),c=a.ROTATE}else{if(e.enablePan===!1)return;Me(n),c=a.PAN}break;default:c=a.NONE}c!==a.NONE&&e.dispatchEvent(s)}function Ze(n){if(e.enabled!==!1)switch(c){case a.ROTATE:if(e.enableRotate===!1)return;Ve(n);break;case a.DOLLY:if(e.enableZoom===!1)return;ae(n);break;case a.PAN:if(e.enablePan===!1)return;Re(n);break}}function X(n){e.enabled===!1||e.enableZoom===!1||c!==a.NONE&&c!==a.ROTATE||(n.preventDefault(),e.dispatchEvent(s),W(n),e.dispatchEvent(m))}function Xe(n){e.enabled===!1||e.enablePan===!1||A(n)}function jt(n){switch(at(n),E.length){case 1:switch(e.touches.ONE){case ye.ROTATE:if(e.enableRotate===!1)return;$(),c=a.TOUCH_ROTATE;break;case ye.PAN:if(e.enablePan===!1)return;Y(),c=a.TOUCH_PAN;break;default:c=a.NONE}break;case 2:switch(e.touches.TWO){case ye.DOLLY_PAN:if(e.enableZoom===!1&&e.enablePan===!1)return;ve(),c=a.TOUCH_DOLLY_PAN;break;case ye.DOLLY_ROTATE:if(e.enableZoom===!1&&e.enableRotate===!1)return;Ye(),c=a.TOUCH_DOLLY_ROTATE;break;default:c=a.NONE}break;default:c=a.NONE}c!==a.NONE&&e.dispatchEvent(s)}function Ct(n){switch(at(n),c){case a.TOUCH_ROTATE:if(e.enableRotate===!1)return;Z(n),e.update();break;case a.TOUCH_PAN:if(e.enablePan===!1)return;Pe(n),e.update();break;case a.TOUCH_DOLLY_PAN:if(e.enableZoom===!1&&e.enablePan===!1)return;ze(n),e.update();break;case a.TOUCH_DOLLY_ROTATE:if(e.enableZoom===!1&&e.enableRotate===!1)return;Ge(n),e.update();break;default:c=a.NONE}}function rt(n){e.enabled!==!1&&n.preventDefault()}function Rt(n){E.push(n)}function zt(n){delete R[n.pointerId];for(let l=0;l<E.length;l++)if(E[l].pointerId==n.pointerId){E.splice(l,1);return}}function at(n){let l=R[n.pointerId];l===void 0&&(l=new F,R[n.pointerId]=l),l.set(n.pageX,n.pageY)}function Ke(n){const l=n.pointerId===E[0].pointerId?E[1]:E[0];return R[l.pointerId]}this.dollyIn=(n=ee())=>{ue(n),e.update()},this.dollyOut=(n=ee())=>{G(n),e.update()},this.getScale=()=>y,this.setScale=n=>{re(n),e.update()},this.getZoomScale=()=>ee(),i!==void 0&&this.connect(i),this.update()}};const yt=new nt,Be=new D;class ot extends Wt{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],i=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],e=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(e),this.setAttribute("position",new ft(t,3)),this.setAttribute("uv",new ft(i,2))}applyMatrix4(t){const i=this.attributes.instanceStart,e=this.attributes.instanceEnd;return i!==void 0&&(i.applyMatrix4(t),e.applyMatrix4(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let i;t instanceof Float32Array?i=t:Array.isArray(t)&&(i=new Float32Array(t));const e=new et(i,6,1);return this.setAttribute("instanceStart",new xe(e,3,0)),this.setAttribute("instanceEnd",new xe(e,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t,i=3){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const o=new et(e,i*2,1);return this.setAttribute("instanceColorStart",new xe(o,i,0)),this.setAttribute("instanceColorEnd",new xe(o,i,i)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new kt(t.geometry)),this}fromLineSegments(t){const i=t.geometry;return this.setPositions(i.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nt);const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;t!==void 0&&i!==void 0&&(this.boundingBox.setFromBufferAttribute(t),yt.setFromBufferAttribute(i),this.boundingBox.union(yt))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mt),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;if(t!==void 0&&i!==void 0){const e=this.boundingSphere.center;this.boundingBox.getCenter(e);let o=0;for(let s=0,m=t.count;s<m;s++)Be.fromBufferAttribute(t,s),o=Math.max(o,e.distanceToSquared(Be)),Be.fromBufferAttribute(i,s),o=Math.max(o,e.distanceToSquared(Be));this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}}class Tt extends ot{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const i=t.length-3,e=new Float32Array(2*i);for(let o=0;o<i;o+=3)e[2*o]=t[o],e[2*o+1]=t[o+1],e[2*o+2]=t[o+2],e[2*o+3]=t[o+3],e[2*o+4]=t[o+4],e[2*o+5]=t[o+5];return super.setPositions(e),this}setColors(t,i=3){const e=t.length-i,o=new Float32Array(2*e);if(i===3)for(let s=0;s<e;s+=i)o[2*s]=t[s],o[2*s+1]=t[s+1],o[2*s+2]=t[s+2],o[2*s+3]=t[s+3],o[2*s+4]=t[s+4],o[2*s+5]=t[s+5];else for(let s=0;s<e;s+=i)o[2*s]=t[s],o[2*s+1]=t[s+1],o[2*s+2]=t[s+2],o[2*s+3]=t[s+3],o[2*s+4]=t[s+4],o[2*s+5]=t[s+5],o[2*s+6]=t[s+6],o[2*s+7]=t[s+7];return super.setColors(o,i),this}fromLine(t){const i=t.geometry;return this.setPositions(i.attributes.position.array),this}}class st extends Ft{constructor(t){super({type:"LineMaterial",uniforms:dt.clone(dt.merge([ht.common,ht.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new F(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${Ot>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(i){this.uniforms.diffuse.value=i}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(i){i===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(i){this.uniforms.linewidth.value=i}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(i){!!i!="USE_DASH"in this.defines&&(this.needsUpdate=!0),i===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(i){this.uniforms.dashScale.value=i}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(i){this.uniforms.dashSize.value=i}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(i){this.uniforms.dashOffset.value=i}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(i){this.uniforms.gapSize.value=i}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(i){this.uniforms.opacity.value=i}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(i){this.uniforms.resolution.value.copy(i)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(i){!!i!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),i===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(t)}}const qe=new we,xt=new D,Et=new D,I=new we,N=new we,K=new we,Qe=new D,Je=new Gt,B=new Yt,wt=new D,He=new nt,We=new Mt,q=new we;let J,he;function St(r,t,i){return q.set(0,0,-t,1).applyMatrix4(r.projectionMatrix),q.multiplyScalar(1/q.w),q.x=he/i.width,q.y=he/i.height,q.applyMatrix4(r.projectionMatrixInverse),q.multiplyScalar(1/q.w),Math.abs(Math.max(q.x,q.y))}function pn(r,t){const i=r.matrixWorld,e=r.geometry,o=e.attributes.instanceStart,s=e.attributes.instanceEnd,m=Math.min(e.instanceCount,o.count);for(let a=0,c=m;a<c;a++){B.start.fromBufferAttribute(o,a),B.end.fromBufferAttribute(s,a),B.applyMatrix4(i);const x=new D,d=new D;J.distanceSqToSegment(B.start,B.end,d,x),d.distanceTo(x)<he*.5&&t.push({point:d,pointOnLine:x,distance:J.origin.distanceTo(d),object:r,face:null,faceIndex:a,uv:null,[Lt]:null})}}function mn(r,t,i){const e=t.projectionMatrix,s=r.material.resolution,m=r.matrixWorld,a=r.geometry,c=a.attributes.instanceStart,x=a.attributes.instanceEnd,d=Math.min(a.instanceCount,c.count),u=-t.near;J.at(1,K),K.w=1,K.applyMatrix4(t.matrixWorldInverse),K.applyMatrix4(e),K.multiplyScalar(1/K.w),K.x*=s.x/2,K.y*=s.y/2,K.z=0,Qe.copy(K),Je.multiplyMatrices(t.matrixWorldInverse,m);for(let y=0,f=d;y<f;y++){if(I.fromBufferAttribute(c,y),N.fromBufferAttribute(x,y),I.w=1,N.w=1,I.applyMatrix4(Je),N.applyMatrix4(Je),I.z>u&&N.z>u)continue;if(I.z>u){const g=I.z-N.z,S=(I.z-u)/g;I.lerp(N,S)}else if(N.z>u){const g=N.z-I.z,S=(N.z-u)/g;N.lerp(I,S)}I.applyMatrix4(e),N.applyMatrix4(e),I.multiplyScalar(1/I.w),N.multiplyScalar(1/N.w),I.x*=s.x/2,I.y*=s.y/2,N.x*=s.x/2,N.y*=s.y/2,B.start.copy(I),B.start.z=0,B.end.copy(N),B.end.z=0;const L=B.closestPointToPointParameter(Qe,!0);B.at(L,wt);const _=Pt.lerp(I.z,N.z,L),w=_>=-1&&_<=1,C=Qe.distanceTo(wt)<he*.5;if(w&&C){B.start.fromBufferAttribute(c,y),B.end.fromBufferAttribute(x,y),B.start.applyMatrix4(m),B.end.applyMatrix4(m);const g=new D,S=new D;J.distanceSqToSegment(B.start,B.end,S,g),i.push({point:S,pointOnLine:g,distance:J.origin.distanceTo(S),object:r,face:null,faceIndex:y,uv:null,[Lt]:null})}}}class Dt extends Vt{constructor(t=new ot,i=new st({color:Math.random()*16777215})){super(t,i),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,i=t.attributes.instanceStart,e=t.attributes.instanceEnd,o=new Float32Array(2*i.count);for(let m=0,a=0,c=i.count;m<c;m++,a+=2)xt.fromBufferAttribute(i,m),Et.fromBufferAttribute(e,m),o[a]=a===0?0:o[a-1],o[a+1]=o[a]+xt.distanceTo(Et);const s=new et(o,2,1);return t.setAttribute("instanceDistanceStart",new xe(s,1,0)),t.setAttribute("instanceDistanceEnd",new xe(s,1,1)),this}raycast(t,i){const e=this.material.worldUnits,o=t.camera;o===null&&!e&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const s=t.params.Line2!==void 0&&t.params.Line2.threshold||0;J=t.ray;const m=this.matrixWorld,a=this.geometry,c=this.material;he=c.linewidth+s,a.boundingSphere===null&&a.computeBoundingSphere(),We.copy(a.boundingSphere).applyMatrix4(m);let x;if(e)x=he*.5;else{const u=Math.max(o.near,We.distanceToPoint(J.origin));x=St(o,u,c.resolution)}if(We.radius+=x,J.intersectsSphere(We)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),He.copy(a.boundingBox).applyMatrix4(m);let d;if(e)d=he*.5;else{const u=Math.max(o.near,He.distanceToPoint(J.origin));d=St(o,u,c.resolution)}He.expandByScalar(d),J.intersectsBox(He)!==!1&&(e?pn(this,i):mn(this,o,i))}onBeforeRender(t){const i=this.material.uniforms;i&&i.resolution&&(t.getViewport(qe),this.material.uniforms.resolution.value.set(qe.z,qe.w))}}class vn extends Dt{constructor(t=new Tt,i=new st({color:Math.random()*16777215})){super(t,i),this.isLine2=!0,this.type="Line2"}}const _n=p.forwardRef(function({points:t,color:i=16777215,vertexColors:e,linewidth:o,lineWidth:s,segments:m,dashed:a,...c},x){var d,u;const y=Q(w=>w.size),f=p.useMemo(()=>m?new Dt:new vn,[m]),[O]=p.useState(()=>new st),L=(e==null||(d=e[0])==null?void 0:d.length)===4?4:3,_=p.useMemo(()=>{const w=m?new ot:new Tt,C=t.map(g=>{const S=Array.isArray(g);return g instanceof D||g instanceof we?[g.x,g.y,g.z]:g instanceof F?[g.x,g.y,0]:S&&g.length===3?[g[0],g[1],g[2]]:S&&g.length===2?[g[0],g[1],0]:g});if(w.setPositions(C.flat()),e){i=16777215;const g=e.map(S=>S instanceof $t?S.toArray():S);w.setColors(g.flat(),L)}return w},[t,m,e,L]);return p.useLayoutEffect(()=>{f.computeLineDistances()},[t,f]),p.useLayoutEffect(()=>{a?O.defines.USE_DASH="":delete O.defines.USE_DASH,O.needsUpdate=!0},[a,O]),p.useEffect(()=>()=>{_.dispose(),O.dispose()},[_]),p.createElement("primitive",Ee({object:f,ref:x},c),p.createElement("primitive",{object:_,attach:"geometry"}),p.createElement("primitive",Ee({object:O,attach:"material",color:i,vertexColors:!!e,resolution:[y.width,y.height],linewidth:(u=o??s)!==null&&u!==void 0?u:1,dashed:a,transparent:L===4},c)))}),An=p.forwardRef(({makeDefault:r,camera:t,regress:i,domElement:e,enableDamping:o=!0,keyEvents:s=!1,onChange:m,onStart:a,onEnd:c,...x},d)=>{const u=Q(b=>b.invalidate),y=Q(b=>b.camera),f=Q(b=>b.gl),O=Q(b=>b.events),L=Q(b=>b.setEvents),_=Q(b=>b.set),w=Q(b=>b.get),C=Q(b=>b.performance),g=t||y,S=e||O.connected||f.domElement,P=p.useMemo(()=>new hn(g),[g]);return ke(()=>{P.enabled&&P.update()},-1),p.useEffect(()=>(s&&P.connect(s===!0?S:s),P.connect(S),()=>void P.dispose()),[s,S,i,P,u]),p.useEffect(()=>{const b=T=>{u(),i&&C.regress(),m&&m(T)},j=T=>{a&&a(T)},k=T=>{c&&c(T)};return P.addEventListener("change",b),P.addEventListener("start",j),P.addEventListener("end",k),()=>{P.removeEventListener("start",j),P.removeEventListener("end",k),P.removeEventListener("change",b)}},[m,a,c,P,u,L]),p.useEffect(()=>{if(r){const b=w().controls;return _({controls:P}),()=>_({controls:b})}},[r,P]),p.createElement("primitive",Ee({ref:d,object:P,enableDamping:o},x))}),On=p.forwardRef(({children:r,enabled:t=!0,speed:i=1,rotationIntensity:e=1,floatIntensity:o=1,floatingRange:s=[-.1,.1],autoInvalidate:m=!1,...a},c)=>{const x=p.useRef(null);p.useImperativeHandle(c,()=>x.current,[]);const d=p.useRef(Math.random()*1e4);return ke(u=>{var y,f;if(!t||i===0)return;m&&u.invalidate();const O=d.current+u.clock.elapsedTime;x.current.rotation.x=Math.cos(O/4*i)/8*e,x.current.rotation.y=Math.sin(O/4*i)/8*e,x.current.rotation.z=Math.sin(O/4*i)/20*e;let L=Math.sin(O/4*i)/10;L=Pt.mapLinear(L,-.1,.1,(y=s?.[0])!==null&&y!==void 0?y:-.1,(f=s?.[1])!==null&&f!==void 0?f:.1),x.current.position.y=L*o,x.current.updateMatrix()}),p.createElement("group",a,p.createElement("group",{ref:x,matrixAutoUpdate:!1},r))}),gn=p.createContext(null);function Ln({iterations:r=10,ms:t=250,threshold:i=.75,step:e=.1,factor:o=.5,flipflops:s=1/0,bounds:m=y=>y>100?[60,100]:[40,60],onIncline:a,onDecline:c,onChange:x,onFallback:d,children:u}){const y=Math.pow(10,0),[f,O]=p.useState(()=>({fps:0,index:0,factor:o,flipped:0,refreshrate:0,fallback:!1,frames:[],averages:[],subscriptions:new Map,subscribe:_=>{const w=Symbol();return f.subscriptions.set(w,_.current),()=>void f.subscriptions.delete(w)}}));let L=0;return ke(()=>{const{frames:_,averages:w}=f;if(!f.fallback&&w.length<r){_.push(performance.now());const C=_[_.length-1]-_[0];if(C>=t){if(f.fps=Math.round(_.length/C*1e3*y)/y,f.refreshrate=Math.max(f.refreshrate,f.fps),w[f.index++%r]=f.fps,w.length===r){const[g,S]=m(f.refreshrate),P=w.filter(j=>j>=S),b=w.filter(j=>j<g);P.length>r*i&&(f.factor=Math.min(1,f.factor+e),f.flipped++,a&&a(f),f.subscriptions.forEach(j=>j.onIncline&&j.onIncline(f))),b.length>r*i&&(f.factor=Math.max(0,f.factor-e),f.flipped++,c&&c(f),f.subscriptions.forEach(j=>j.onDecline&&j.onDecline(f))),L!==f.factor&&(L=f.factor,x&&x(f),f.subscriptions.forEach(j=>j.onChange&&j.onChange(f))),f.flipped>s&&!f.fallback&&(f.fallback=!0,d&&d(f),f.subscriptions.forEach(j=>j.onFallback&&j.onFallback(f))),f.averages=[]}f.frames=[]}}}),p.createElement(gn.Provider,{value:f},u)}export{On as F,Sn as H,_n as L,An as O,Ln as P,wn as _,_t as c,Mn as i};
//# sourceMappingURL=vendor-three-drei-DWvPtVtg.js.map
