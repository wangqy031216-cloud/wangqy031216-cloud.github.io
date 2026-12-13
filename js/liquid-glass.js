/* Liquid Glass WebGL2 Engine — MIT License (https://github.com/bilalgursen/liquid-glass) */
(()=>{var Ia=Object.defineProperty;var Na=(t,e,n)=>e in t?Ia(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var st=(t,e,n)=>Na(t,typeof e!="symbol"?e+"":e,n);var Dn=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function on(t,e){let n=[],o=0,a=0;for(let s=0;s<t.length;s++){let d=t[s];d==="("?o++:d===")"?o--:d===e&&o===0&&(n.push(t.slice(a,s)),a=s+1)}return n.push(t.slice(a)),n.map(s=>s.trim()).filter(Boolean)}var Gn=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function Sn(t,e){if(!t)return e/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return n?e*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(t)?Gn(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function dr(t,e,n){let[o,a,s,d]=on(t," ");return d?[o==="right"?e-Sn(a,e):Sn(a,e),s==="bottom"?n-Sn(d,n):Sn(d,n)]:((o==="top"||o==="bottom"||a==="left"||a==="right")&&([o,a]=[a,o]),[Sn(o,e),Sn(a,n)])}var Or=new WeakMap;function Tn(t,e=""){let n=Or.get(t);if(n&&n.key===e)return n.ok;let o=!1;try{let a=document.createElement("canvas");a.width=a.height=1;let s=a.getContext("2d",{willReadFrequently:!0});s&&(s.drawImage(t,0,0,1,1),s.getImageData(0,0,1,1),o=!0)}catch{}return Or.set(t,{key:e,ok:o}),o}var ur=new WeakMap;function hr(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let n=ur.get(t);if(!n){let o=n=new Set;ur.set(t,o),t.addEventListener("load",()=>{ur.delete(t),o.forEach(a=>a())},{once:!0})}return n.add(e),!1}var Ua=t=>{try{let e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},Xn=new Map;function $r(t){let e=Xn.get(t);return e||(Xn.size>200&&Xn.clear(),e=new Image,Ua(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,Xn.set(t,e)),e}function _r(t,e,n,o,a,s,d){let u=d.objectFit,l=a.w,i=a.h;if(u!=="fill"){let S=Math.min(a.w/n,a.h/o),L=u==="cover"?Math.max(a.w/n,a.h/o):u==="none"?1:u==="scale-down"?Math.min(1,S):S;l=n*L,i=o*L}let[f,m]=dr(d.objectPosition,a.w-l,a.h-i),M=s>0||l>a.w+.5||i>a.h+.5;M&&(t.save(),t.beginPath(),t.roundRect(a.x,a.y,a.w,a.h,s),t.clip()),t.drawImage(e,a.x+f,a.y+m,l,i),M&&t.restore()}var Wr=new WeakMap,Ir=!1;function Ha(t,e,n,o,a,s){if(Ir)return;let d=`${n}|${s}|${Math.round(o.w)}x${Math.round(o.h)}`,u=Wr.get(e);if(!u||u.key!==d){let l=e.cloneNode(!0),i=[e,...e.querySelectorAll("*")],f=[l,...l.querySelectorAll("*")];i.forEach((M,S)=>{let L=getComputedStyle(M),F=f[S];F.removeAttribute("class"),F.style.fill=L.fill,F.style.stroke=L.stroke,F.style.animation="none"}),l.setAttribute("xmlns","http://www.w3.org/2000/svg"),l.setAttribute("width",String(o.w)),l.setAttribute("height",String(o.h)),l.style.color=n;let m=new Image;m.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(l))}`,u={key:d,image:m},Wr.set(e,u)}hr(u.image,a)&&(Tn(u.image)?t.drawImage(u.image,o.x,o.y,o.w,o.h):Ir=!0)}function Nr(t,e){let n=[];for(let o of t){let a=on(o," "),s=[];for(;a.length&&/^-?[\d.]+(%|px)$/.test(a[a.length-1]);)s.unshift(a.pop());if(!a.length)continue;let d=a.join(" ").replace(/currentcolor/gi,e);s.length||n.push({color:d,at:null,px:!1});for(let u of s)n.push({color:d,at:parseFloat(u),px:u.endsWith("px")})}return n.length>1?n:null}function Xa(t,e){let n=/^url\((['"]?)(.*)\1\)$/.exec(t);if(n)return{kind:"url",src:n[2]};let o=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!o)return null;let a=!!o[1],s=on(o[3],","),d=s[0]??"",u=d.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),l=u===""&&d!=="";if(o[2]==="linear"){let L=Math.PI,F="",$=l;if(/^to\s/.test(u)){let T=/top/.test(u)?"t":/bottom/.test(u)?"b":"",A=/left/.test(u)?"l":/right/.test(u)?"r":"";T&&A?F=T+A:L={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[T||A]??Math.PI,$=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(u)){let T=parseFloat(u);L=u.endsWith("turn")?T*Math.PI*2:u.endsWith("grad")?T*Math.PI/200:u.endsWith("rad")?T:T*Math.PI/180,$=!0}let _=Nr($?s.slice(1):s,e);return _&&{kind:"linear",repeating:a,stops:_,angle:L,corner:F}}let i=l||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(u),[f="",m="center"]=i?u.split(/\s*\bat\s+/):[],M=f.match(/-?[\d.]+(px|%)/g)??[],S=Nr(i?s.slice(1):s,e);return S&&{kind:"radial",repeating:a,stops:S,circle:/circle/.test(f)||M.length===1,extent:/(closest|farthest)-(side|corner)/.exec(f)?.[0]??"farthest-corner",size:M,at:m}}var $n=new Map;function $a(t){let e=t.backgroundImage,n=/currentcolor/i.test(e)?`${e}|${t.color}`:e,o=$n.get(n);return o||($n.size>300&&$n.clear(),o=on(e,",").map(a=>Xa(a,t.color)),$n.set(n,o)),o}function Ur(t){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return n?`${n[1]} / 0)`:t}function Hr(t,e,n,o=1){let a=t.map(f=>f.at===null?null:f.px?f.at/Math.max(e,1e-6):f.at/100);a[0]===null&&(a[0]=0),a[a.length-1]===null&&(a[a.length-1]=1);for(let f=1;f<a.length;f++){if(a[f]===null){let m=f;for(;a[m]===null;)m++;let M=a[f-1],S=Math.max(a[m],M);for(let L=f;L<m;L++)a[L]=M+(S-M)*(L-f+1)/(m-f+1)}a[f]=Math.max(a[f],a[f-1])}let s=[];t.forEach((f,m)=>{let M=a[m],S=t[m-1],L=t[m+1],F=!Dn(f.color),$=F&&!!S&&Dn(S.color),_=F&&!!L&&Dn(L.color);$&&s.push([M,Ur(S.color)]),_&&s.push([M,Ur(L.color)]),!$&&!_&&s.push([M,f.color])});let d=s[0][0],u=s[s.length-1][0],l=u-d;if(n&&l>1e-4){let f=Math.floor(-d/l),m=Math.ceil((o-d)/l)-f;if(m>200)return null;let M=s;s=[];for(let S=f;S<f+m;S++)for(let[L,F]of M)s.push([L+S*l,F]);d+=f*l,u=d+m*l}let i=Math.max(u-d,.02/Math.max(e,1e-6));return{from:d,to:d+i,stops:s.map(([f,m])=>[Math.min(1,Math.max(0,(f-d)/i)),m])}}function qa(t,e,n,o){if(e.kind==="linear"){let L=e.angle;if(e.corner){let E=Math.atan2(o,n);L={tr:E,br:Math.PI-E,bl:Math.PI+E,tl:-E}[e.corner]??E}let F=Math.sin(L),$=Math.cos(L),_=Math.abs(n*F)+Math.abs(o*$),T=Hr(e.stops,_,e.repeating);if(!T)return;let A=E=>n/2+F*_*(E-.5),D=E=>o/2-$*_*(E-.5),g=t.createLinearGradient(A(T.from),D(T.from),A(T.to),D(T.to));for(let[E,G]of T.stops)g.addColorStop(E,G);t.fillStyle=g,t.fillRect(0,0,n,o);return}let[a,s]=dr(e.at,n,o),d=[Math.abs(a),Math.abs(n-a)],u=[Math.abs(s),Math.abs(o-s)],l=e.extent.startsWith("closest")?Math.min:Math.max,i=l(...d),f=l(...u);if(e.size.length?(i=Gn(e.size[0],n),f=e.size[1]?Gn(e.size[1],o):i):e.circle?i=f=e.extent.endsWith("corner")?Math.hypot(i,f):l(i,f):e.extent.endsWith("corner")&&(i*=Math.SQRT2,f*=Math.SQRT2),i<.01||f<.01)return;let m=Hr(e.stops,i,e.repeating,Math.hypot(Math.max(...d)/i,Math.max(...u)/f));if(!m)return;let M=Math.max(0,i*m.from),S=t.createRadialGradient(0,0,M,0,0,Math.max(i*m.to,M+.001));for(let[L,F]of m.stops)S.addColorStop(L,F);t.save(),t.translate(a,s),t.scale(1,f/i),t.fillStyle=S,t.fillRect(-a,-s*i/f,n,o*i/f),t.restore()}function Va(t,e,n,o,a){let s=$a(e),d=on(e.backgroundSize,","),u=on(e.backgroundPosition,","),l=on(e.backgroundRepeat,",");for(let i=s.length-1;i>=0;i--){let f=s[i];if(!f)continue;let m=null,M=n.w,S=n.h;if(f.kind==="url"){if(m=$r(f.src),!hr(m,a)||!Tn(m))continue;M=m.naturalWidth,S=m.naturalHeight}let L=d[i%d.length]??"auto";if(L==="cover"||L==="contain"){let X=(L==="cover"?Math.max:Math.min)(n.w/M,n.h/S);M*=X,S*=X}else{let[X="auto",ee="auto"]=on(L," "),we=M/S;X!=="auto"&&(M=Gn(X,n.w)),ee!=="auto"&&(S=Gn(ee,n.h)),m&&X!=="auto"&&ee==="auto"&&(S=M/we),m&&X==="auto"&&ee!=="auto"&&(M=S*we)}if(!(M>=.5&&S>=.5))continue;let[F,$]=dr(u[i%u.length]??"0% 0%",n.w-M,n.h-S),_=l[i%l.length]??"repeat",[T,A=T]=_.split(" "),D=_!=="repeat-y"&&T!=="no-repeat",g=_!=="repeat-x"&&A!=="no-repeat",E=n.x+F,G=n.y+$,Y=D?Math.floor((o.x-E)/M):0,J=D?Math.floor((o.x+o.w-E-.01)/M):0,j=g?Math.floor((o.y-G)/S):0,Q=g?Math.floor((o.y+o.h-G-.01)/S):0;if(!((J-Y+1)*(Q-j+1)>400))try{for(let X=j;X<=Q;X++)for(let ee=Y;ee<=J;ee++)t.save(),t.translate(E+ee*M,G+X*S),m?t.drawImage(m,0,0,M,S):qa(t,f,M,S),t.restore()}catch{t.restore()}}}function Ya(t,e,n,o,a,s,d,u){let l=e.textContent??"",i=l.replace(/\s+/g," ").trim();if(!i)return;u.selectNodeContents(e);let f=[...u.getClientRects()].filter(A=>A.width>.5);if(!f.some(d))return;let m=n.textTransform;m==="uppercase"?i=i.toLocaleUpperCase(s):m==="lowercase"?i=i.toLocaleLowerCase(s):m==="capitalize"&&(i=i.replace(/(^|\s)(\S)/g,(A,D,g)=>D+g.toUpperCase()));let M=n.direction==="rtl";t.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),t.direction=M?"rtl":"ltr",t.textAlign="left",t.fillStyle=n.color,t.textBaseline="alphabetic";let S=t.measureText("Hg\u0130\u015F"),L=S.fontBoundingBoxAscent,F=S.fontBoundingBoxDescent,$=t.measureText(" ").width,_=i.split(" "),T=0;f.forEach((A,D)=>{let g="";if(D===f.length-1)g=_.slice(T).join(" ");else for(;T<_.length;){let Y=g?`${g} ${_[T]}`:_[T];if(g&&t.measureText(Y).width>A.width+1)break;g=Y,T++}if(!g||!d(A))return;let E=D===0&&!M&&/^\s/.test(l)&&A.width-t.measureText(g).width>$*.5?$:0,G=A.top-a+(A.height-(L+F))/2+L;t.fillText(g,A.left-o+E,G)})}var Xt;function Ka(t,e,n,o){let a=t.getTransform(),s=a.a,d=a.d,u=Math.max(0,Math.floor(e.x*s+a.e)),l=Math.max(0,Math.floor(e.y*d+a.f)),i=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*s+a.e))-u,f=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*d+a.f))-l;if(i<1||f<1)return;let m=Math.ceil(o*s*3);Xt??(Xt=document.createElement("canvas")),Xt.width=i+2*m,Xt.height=f+2*m;let M=Xt.getContext("2d");M&&(M.imageSmoothingEnabled=!1,M.drawImage(t.canvas,u,l,i,f,m,m,i,f),M.drawImage(Xt,m,m,1,f,0,m,m,f),M.drawImage(Xt,m+i-1,m,1,f,m+i,m,m,f),M.drawImage(Xt,0,m,i+2*m,1,0,0,i+2*m,m),M.drawImage(Xt,0,m+f-1,i+2*m,1,0,m+f,i+2*m,m),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,n),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(u,l,i,f),t.filter=`blur(${o*s}px)`,t.drawImage(Xt,u-m,l-m),t.restore())}function ja(t,e){let n=t.position!=="static",o=(n||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return o?[o<0?0:3,o]:[n||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function Za(t,e){if(!t||t==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(n){let F=new Path2D;return F.addPath(new Path2D(n[1]),new DOMMatrix().translate(e.x,e.y)),F}let o=/^inset\((.*)\)$/s.exec(t);if(!o)return null;let[a,s=""]=o[1].split(/\s+round\s+/),d=(F,$)=>F.endsWith("%")?parseFloat(F)/100*$:parseFloat(F)||0,u=a.trim().split(/\s+/),l=d(u[0],e.h),i=d(u[1]??u[0],e.w),f=d(u[2]??u[0],e.h),m=d(u[3]??u[1]??u[0],e.w),M=Math.max(0,e.w-m-i),S=Math.max(0,e.h-l-f),L=new Path2D;return L.roundRect(e.x+m,e.y+l,M,S,Math.min(s?d(s.trim().split(/\s+/)[0],Math.min(M,S)):0,M/2,S/2)),L}var Ja=["Top","Right","Bottom","Left"],En=(t,e)=>[2*t[0]-e[0],2*t[1]-e[1]],Xr=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1,cr;function Qa(t){if(cr?.of===t)return cr.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return cr={of:t,is:e},e}function gn(t,e,n){let{origin:o,region:a,pinnedIn:s,skip:d,onStale:u,cacheKey:l=document.documentElement.className,found:i}=n,f=o.left,m=o.top,M=[],S=T=>!a||T.right>a.left&&T.left<a.right&&T.bottom>a.top&&T.top<a.bottom,L=Qa(document.documentElement.lang),F=document.createRange(),$=(T,A,D=!1,g=getComputedStyle(T),E)=>{if(d?.(T)||g.display==="none"||g.visibility==="hidden")return;let G=A*Number(g.opacity);if(G<.01)return;if(!D&&T!==e&&(g.position==="fixed"||g.position==="sticky")){M.push({element:T,opacity:A}),i?.pinned.push(T);return}let Y=()=>{let X=/flex|grid/.test(g.display),ee=[];if(g.contentVisibility==="hidden")return;let we=T instanceof HTMLDetailsElement&&!T.open?T.querySelector(":scope > summary"):void 0;for(let ie of T.childNodes){if(we!==void 0&&ie!==we)continue;if(!(ie instanceof Element)){ee.push({node:ie,childStyle:null,layer:1,z:0});continue}let te=getComputedStyle(ie),ve;if(te.position!=="fixed"&&te.position!=="sticky"&&te.display!=="contents"&&(ve=ie.getBoundingClientRect(),Xr(ve)||!S(ve)))continue;let[me,W]=ja(te,X);ee.push({node:ie,childStyle:te,layer:me,z:W,rect:ve})}ee.sort((ie,te)=>ie.layer-te.layer||ie.z-te.z);for(let{node:ie,childStyle:te,rect:ve}of ee)te?$(ie,G,!1,te,ve):ie.nodeType===Node.TEXT_NODE&&(t.globalAlpha=G,Ya(t,ie,g,f,m,L,S,F))};if(g.display==="contents"){Y();return}let J=E??T.getBoundingClientRect();if(Xr(J)||!S(J))return;if(i){if(D)i.touched=!0;else if(!i.loose){let X=T.style;i.loose=g.animationName!=="none"||g.backgroundImage!=="none"&&g.backgroundAttachment.includes("fixed")||!!X&&!!(X.transform||X.translate||X.rotate||X.scale)}}let j={x:J.left-f,y:J.top-m,w:J.width,h:J.height},Q=Za(g.clipPath,j);Q&&(t.save(),t.clip(Q));try{_(T,g,J,j,G,Y)}finally{Q&&t.restore()}},_=(T,A,D,g,E,G)=>{let Y=Math.min(parseFloat(A.borderTopLeftRadius)||0,D.width/2,D.height/2),J=/blur\(([\d.]+)px\)/.exec(A.backdropFilter);J&&Ka(t,g,Y,Number(J[1])),t.globalAlpha=E;let j=A.backgroundClip!=="text";if(j&&Dn(A.backgroundColor)&&(t.beginPath(),t.roundRect(g.x,g.y,g.w,g.h,Y),t.fillStyle=A.backgroundColor,t.fill()),j&&A.backgroundImage!=="none"){let X={...g};a&&(X.x=Math.max(g.x,a.left-f),X.y=Math.max(g.y,a.top-m),X.w=Math.min(g.x+g.w,a.right-f)-X.x,X.h=Math.min(g.y+g.h,a.bottom-m)-X.y);let ee=A.backgroundAttachment.includes("fixed")?{x:-f,y:-m,w:innerWidth,h:innerHeight}:g;t.save(),t.beginPath(),t.roundRect(g.x,g.y,g.w,g.h,Y),t.clip(),Va(t,A,ee,X,u),t.restore()}if(A.borderWidth!=="0px"){let X=Ja.map(re=>({width:parseFloat(A[`border${re}Width`])||0,line:A[`border${re}Style`],color:A[`border${re}Color`]})),[ee,we,ie,te]=X.map(re=>re.width),ve=X.every(re=>re.width===ee&&re.line===X[0].line&&re.color===X[0].color),me=[[g.x,g.y],[g.x+g.w,g.y],[g.x+g.w,g.y+g.h],[g.x,g.y+g.h]],W=[[g.x+te,g.y+ee],[g.x+g.w-we,g.y+ee],[g.x+g.w-we,g.y+g.h-ie],[g.x+te,g.y+g.h-ie]];X.forEach(({width:re,line:ge,color:be},w)=>{if(!(!(re>0)||ge==="none"||!Dn(be)||ve&&w>0)){if(t.save(),t.beginPath(),ve)t.roundRect(g.x+re/2,g.y+re/2,g.w-re,g.h-re,Math.max(0,Y-re/2));else{let[xe,ye,v,ne]=[me[w],me[(w+1)%4],W[(w+1)%4],W[w]];Y>0&&(t.roundRect(g.x,g.y,g.w,g.h,Y),t.clip(),t.beginPath());for(let[ke,lt]of[En(xe,ne),En(ye,v),En(v,ye),En(ne,xe)])t.lineTo(ke,lt);t.clip(),t.beginPath();let Me=[(xe[0]+ne[0])/2,(xe[1]+ne[1])/2],le=[(ye[0]+v[0])/2,(ye[1]+v[1])/2];t.moveTo(...En(Me,le)),t.lineTo(...En(le,Me))}t.lineWidth=re,t.strokeStyle=be,t.setLineDash(ge==="dashed"?[4,3]:[]),t.stroke(),t.restore()}})}if(T instanceof SVGSVGElement){Ha(t,T,A.color,g,u,l);return}if(T instanceof HTMLCanvasElement){T.width&&T.height&&Tn(T)&&t.drawImage(T,g.x,g.y,g.w,g.h);return}if(T instanceof HTMLImageElement){let X=T.currentSrc||T.src;if(!X)return;let ee=T.complete&&T.naturalWidth&&Tn(T,X)?T:$r(X);hr(ee,u)&&Tn(ee,X)&&_r(t,ee,ee.naturalWidth,ee.naturalHeight,g,Y,A);return}if(T instanceof HTMLVideoElement){T.readyState>=2&&T.videoWidth&&Tn(T,T.currentSrc)&&_r(t,T,T.videoWidth,T.videoHeight,g,Y,A);return}let Q=T!==e&&A.overflow!=="visible"&&T!==document.body&&T!==document.documentElement;Q&&(t.save(),t.beginPath(),t.roundRect(g.x,g.y,g.w,g.h,Y),t.clip()),G(),Q&&t.restore()};$(e,1);for(let T=0;T<M.length;T++){if(s){let A=M[T].element.getBoundingClientRect();if(!(A.right>s.left&&A.left<s.right&&A.bottom>s.top&&A.top<s.bottom))continue}$(M[T].element,M[T].opacity,!0)}t.globalAlpha=1}function qr(t,e,n,o,a){gn(t,e,{...a,origin:n,region:{left:n.left-o,top:n.top-o,right:n.left+n.width+o,bottom:n.top+n.height+o}})}function gt(t,e,{omega:n,zeta:o},a){let s=t.x-e;if(o>.9995){let l=t.v+n*s,i=Math.exp(-n*a);t.x=e+(s+l*a)*i,t.v=(t.v-n*l*a)*i}else{let l=n*Math.sqrt(1-o*o),i=(t.v+o*n*s)/l,f=Math.exp(-o*n*a),m=Math.cos(l*a),M=Math.sin(l*a),S=(s*m+i*M)*f;t.x=e+S,t.v=f*l*(i*m-s*M)-o*n*S}let d=Math.max(1,Math.abs(e)),u=Math.abs(t.x-e)<5e-4*d&&Math.abs(t.v)<.005*d;return u&&(t.x=e,t.v=0),!u}var zn={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Fe={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},mr={...zn,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},eo={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Vr={...zn,stack:3.5,hold:.5},us={...mr,stack:Vr.stack,hold:Vr.hold},Mt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},Jt={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},He={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},$t={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function pr(t){return $t.on?Math.min(Math.max($t.reach*t,$t.reachMin),Math.max($t.reachMin,$t.reachMax)):0}var fr=new WeakSet;var jr=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Yr(t,e,n=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*n/e+1)):0}var Qe=(t,e,n)=>t+(e-t)*n,z=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),qn=(t,e,n)=>{let o=z((n-t)/(e-t));return o*o*(3-2*o)},sn=(t,e,n)=>[Qe(t[0],e[0],n),Qe(t[1],e[1],n),Qe(t[2],e[2],n)],Zr=t=>`rgb(${Math.round(t[0]*255)} ${Math.round(t[1]*255)} ${Math.round(t[2]*255)})`,to=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function bn(t){for(let e=t;e;e=e.parentElement){let n=getComputedStyle(e).backgroundColor;if(to(n))return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var Rn=120,Kr=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],no=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,ro=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, \xD7 this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (\xD7 its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + \u03A3 r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    outsideCol *= share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function ao(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!e)return null;let n=(r,c)=>{let b=e.createShader(r);return b?(e.shaderSource(b,c),e.compileShader(b),b):null},o=n(e.VERTEX_SHADER,no),a=n(e.FRAGMENT_SHADER,ro),s=e.createProgram();if(!o||!a||!s)return null;if(e.attachShader(s,o),e.attachShader(s,a),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS)){for(let r of[o,a])e.getShaderParameter(r,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(r));return null}e.useProgram(s),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let d=e.getAttribLocation(s,"a");e.enableVertexAttribArray(d),e.vertexAttribPointer(d,2,e.FLOAT,!1,0,0);let u=()=>{let r=document.createElement("canvas");return{canvas:r,ctx:r.getContext("2d")}},l=r=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,r?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},i=r=>{let c=e.createTexture();return e.bindTexture(e.TEXTURE_2D,c),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),l(r),r&&e.generateMipmap(e.TEXTURE_2D),c},f=u(),m=(r,c,b,x)=>{let h=c.width,p=c.height;if(!r.tex||r.w!==h||r.h!==p?(r.tex&&e.deleteTexture(r.tex),r.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,r.tex),l(b),e.texStorage2D(e.TEXTURE_2D,b?Math.floor(Math.log2(Math.max(h,p)))+1:1,e.RGBA8,h,p),r.w=h,r.h=p,x=null):e.bindTexture(e.TEXTURE_2D,r.tex),x&&f.ctx){let y=Math.min(h,Math.max(f.canvas.width,x.w)),k=Math.min(p,Math.max(f.canvas.height,x.h));(f.canvas.width!==y||f.canvas.height!==k)&&(f.canvas.width=y,f.canvas.height=k),x={x:Math.min(x.x,h-y),y:Math.min(x.y,p-k),w:y,h:k};let C=f.ctx;C.globalCompositeOperation="copy",C.imageSmoothingEnabled=!1,C.drawImage(c,x.x,x.y,x.w,x.h,0,0,x.w,x.h),e.texSubImage2D(e.TEXTURE_2D,0,x.x,p-x.y-x.h,e.RGBA,e.UNSIGNED_BYTE,f.canvas)}else x=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,c);return b&&e.generateMipmap(e.TEXTURE_2D),x??null},M=u(),S=u();if(!M.ctx||!S.ctx)return null;let L=12,F=new Map,$=0,_=(r,c)=>{let b=u();return b.canvas.width=r,b.canvas.height=c,b},T=(r,c,b,x)=>{let h=`${r}x${c}|${b}x${x}`,p=F.get(h);if(!p){if(F.size>=L){let y="",k=1/0;for(let[N,R]of F)R.used<k&&([y,k]=[N,R.used]);let C=F.get(y);for(let N of C?[C.back,C.front]:[])N&&(N.canvas.width=N.canvas.height=0);F.delete(y)}F.set(h,p={back:_(r,c),front:null,used:0})}return b&&!p.front&&(p.front=_(b,x)),p.used=++$,p},A={most:2},D=(r,c)=>{let b=r.refraction;if(!b||r.blob?.material||z(b.blurMix??1)<1)return 0;let x=Math.max(0,b.blur??0)*Math.min(1,Math.max(.05,r.tune?.frostEdge??1))*c;return x>0?z(Math.floor(Math.log2(x*.8)-.5),0,A.most):0},g=new Map,E=u();if(!E.ctx)return null;let G=[],Y=new Map,J=.5,j=400,Q=2e3,X=!1,ee=!1,we={back:i(!0),front:i(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,we.front),e.activeTexture(e.TEXTURE0);let ie=120;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(s,"uBack"),0),e.uniform1i(e.getUniformLocation(s,"uFront"),1),e.uniform1i(e.getUniformLocation(s,"uAround"),2);let te={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(s,"uFrostPic"),3);let ve=e.getUniformLocation(s,"uFrostPass"),me=0,W={tex:null,fbo:null,w:0,h:0,broken:!1},re=(r,c)=>{if(W.broken)return!1;if(W.tex&&W.w>=r&&W.h>=c)return!0;let b=Math.max(W.w,r),x=Math.max(W.h,c);return W.tex&&e.deleteTexture(W.tex),W.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,W.tex),l(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,b,x),W.fbo??(W.fbo=e.createFramebuffer()),e.bindFramebuffer(e.FRAMEBUFFER,W.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,W.tex,0),W.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),W.w=b,W.h=x,!W.broken},ge=new Map,be=r=>(ge.has(r)||ge.set(r,e.getUniformLocation(s,r)),ge.get(r)??null),w=[],xe=[],ye=[],v=(r,c,b,x,h)=>{xe.push(r),ye.push(b===void 0?1:x===void 0?2:h===void 0?3:4),w.push(c,b??0,x??0,h??0)},ne=new Map,Me=()=>{for(let r=0;r<xe.length;r++){let c=r*4,b=w[c],x=w[c+1],h=w[c+2],p=w[c+3],y=ne.get(xe[r]);if(y&&y[0]===b&&y[1]===x&&y[2]===h&&y[3]===p)continue;y?[y[0],y[1],y[2],y[3]]=[b,x,h,p]:ne.set(xe[r],y=[b,x,h,p]);let k=be(xe[r]);ye[r]===1?e.uniform1f(k,b):ye[r]===2?e.uniform2f(k,b,x):ye[r]===3?e.uniform3f(k,b,x,h):e.uniform4f(k,b,x,h,p)}},le=new WeakMap,ke=new Set,lt=window.matchMedia("(prefers-reduced-motion: reduce)"),Oe=!1,mt=document.createElement("canvas");mt.width=mt.height=1;let Le=mt.getContext("2d",{willReadFrequently:!0}),pt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,ue=new Map,wt=r=>{if(!Le)return[1,1,1,1];let c=pt.test(r)&&!/currentcolor/i.test(r),b=c?ue.get(r):void 0;if(b)return[b[0],b[1],b[2],b[3]];let x=document.createElement("span");x.style.color=r,document.body.appendChild(x);let h=getComputedStyle(x).color;x.remove(),Le.clearRect(0,0,1,1),Le.fillStyle=h,Le.fillRect(0,0,1,1);let[p,y,k,C]=Le.getImageData(0,0,1,1).data;return c&&(ue.size>400&&ue.clear(),ue.set(r,[p/255,y/255,k/255,C/255])),[p/255,y/255,k/255,C/255]},pe={x:0,y:0,active:!1,moved:!1,mix:0},Te={x:0,y:0,over:null,id:-1},B=new Map,K=!1,O=r=>r.canvas.parentElement,V=r=>!!r.blob&&Math.abs(Te.x-(r.sx-r.bodyX+r.blob.x))<=r.blob.hx&&Math.abs(Te.y-(r.sy+r.blob.y))<=r.blob.hy,ae=(r,c)=>{if((Math.abs(Te.x-c.sx)>c.hx||Math.abs(Te.y-c.sy)>c.hy)&&!V(c))return!1;if(c.free)return!0;let b=O(r);return!!b&&Te.over instanceof Node&&b.contains(Te.over)&&!b.matches(':disabled, [data-disabled], [aria-disabled="true"]')},We=r=>{let c=O(r);for(let[b,x]of B){let h=O(b);if(b!==r&&!x.free&&b.visible&&c&&h&&h!==c&&c.contains(h)&&ae(b,x))return!1}return!0},_e=(r,c,b)=>{let x=B.get(r);if(!x)return!1;let h=x.press||x.key,p=Mt.on&&h?Mt.press:0;if(b){let y=x.glow.x!==p;return x.glow.x=p,x.glow.v=0,y}return gt(x.glow,p,h?{omega:2*Math.PI/Math.max(Mt.rise,.01),zeta:z(1-Mt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Mt.fade,.01),zeta:1},c)},et=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",De=new Map,Ie=(r,c=!1)=>{if(c)return{...Ie(r),...eo};if(r<=0)return zn;if(r>=1)return mr;let b={...zn};for(let x of Object.keys(b))b[x]=Qe(zn[x],mr[x],r);return b},Be=(r,c,b,x,h,p=!1,y=!1)=>{let k=O(r);if(!k)return null;let C=De.get(r);C||De.set(r,C={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let N=k.getBoundingClientRect();C.glow.x<.08&&(C.spread.x=C.spread.v=0),C.x=c===void 0?0:z(c-(N.left+N.width/2),-N.width/2,N.width/2),C.y=b===void 0?0:z(b-(N.top+N.height/2),-N.height/2,N.height/2),C.choice=!!x,C.halo=p,C.brief=y,C.height=(x??h??k).offsetHeight,C.small=x?0:1-qn(2,2.4,(h??k).offsetWidth/Math.max(C.height,1));let R=Ie(C.small,C.brief);return C.level=Math.min(Math.max(C.glow.x,0)+(x?R.select:1),R.stack),C.hold=R.hold,tt(),C},de=(r,c,b)=>{let x=De.get(r);if(!x)return!1;if(b){let N=x.glow.x!==0;return x.glow.x=x.glow.v=x.spread.x=x.spread.v=x.hold=0,N}let h=x.by!==-1||x.key||x.hold>0,p=x.hold>0;x.hold=Math.max(0,x.hold-c);let y=Ie(x.small,x.brief),k=gt(x.glow,h?x.level:0,{omega:h?y.riseSpeed:y.fadeSpeed,zeta:1},c),C=gt(x.spread,h||x.glow.x>.004?1:0,{omega:y.spreadSpeed,zeta:1},c);return p||k||C&&x.glow.x>.004},Ge=r=>{let c=De.get(r);if(!c||c.glow.x<=.004)return;let b=Ie(c.small,c.brief),x=Math.max(.5,r.grow??1),h=z(c.spread.x),p=c.choice?b.selectReach+b.selectSpread*h:b.reach+b.spread*h;return{x:c.x/x,y:c.y/x,r:c.height*p,amount:Math.max(0,c.glow.x)*b.amount,blob:1,halo:c.halo?{around:"body",amount:b.halo}:void 0}},he=new Map,ze=r=>{let c=he.get(r);return c||he.set(r,c={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),c},je=(r,c)=>{let b=r.getBoundingClientRect();return{x:b.left+b.width/2-c.x.x,y:b.top+b.height/2-c.y.x}},qe=(r,c)=>{c.by=null,r.held=!1},ut=(r,c,b)=>{let x=he.get(r);if(!x&&r.grow===void 0)return!1;let h=O(r);if(!h)return!1;let p=x??ze(r);p.by&&(r.pull!==!0||!He.on)&&qe(r,p);let y=1,k=1,C=!1;if(b)p.x.x=p.x.v=p.y.x=p.y.v=p.driftX=p.driftY=0;else if(p.by||p.x.x!==0||p.y.x!==0||p.x.v!==0||p.y.v!==0||p.driftX!==0||p.driftY!==0){let ht=Math.max(h.offsetWidth,1),it=Math.max(h.offsetHeight,1),Ue=Math.max(ht,it),Ke=Ue<=He.smallUntil,Ct=0,Nt=0,Re=p.by;if(Re){let $e=je(h,p),Lt=Ke?Re.nowX-Re.x-($e.x-Re.cx):Re.nowX-z(Re.nowX,$e.x-ht/2,$e.x+ht/2),Pe=Ke?Re.nowY-Re.y-($e.y-Re.cy):Re.nowY-z(Re.nowY,$e.y-it/2,$e.y+it/2),Dt=Ke?He.smallReach+He.smallReachPerPx*Ue:Math.min(He.reachMax,He.reach+He.reachPerPx*Ue);Ct=Yr(Lt,Dt,He.resistance),Nt=Yr(Pe,Dt,He.resistance),c>0&&(p.driftX+=(($e.x-Re.lastX)/c-p.driftX)*Math.min(1,c*He.driftIn),p.driftY+=(($e.y-Re.lastY)/c-p.driftY)*Math.min(1,c*He.driftIn)),Re.lastX=$e.x,Re.lastY=$e.y}else p.driftX=Math.abs(p.driftX)<1?0:p.driftX*Math.exp(-c*He.driftOut),p.driftY=Math.abs(p.driftY)<1?0:p.driftY*Math.exp(-c*He.driftOut);let Rt=Re?{omega:2*Math.PI/(He.follow+He.followPerPx*Re.size),zeta:1}:{omega:2*Math.PI/He.release,zeta:1-He.releaseBounce},Ze=gt(p.x,Ct,Rt,c),ot=gt(p.y,Nt,Rt,c),It=Ke?He.smallStretchMax:He.stretchMax,Ut=($e,Lt,Pe)=>Math.min(It,He.stretch*Math.abs($e.x)/Lt+He.stretchPerSpeed*Math.abs($e.v)+He.stretchPerDrift*Math.abs(Pe)),mn=Ut(p.x,ht,p.driftX),Ht=Ut(p.y,it,p.driftY);y=(1+mn)/Math.sqrt(1+Ht),k=(1+Ht)/Math.sqrt(1+mn),C=!!Re||Ze||ot||p.driftX!==0||p.driftY!==0}let N=Math.abs(p.x.x)>.01||Math.abs(p.y.x)>.01,R=`${p.x.x.toFixed(3)}px`,I=`${p.y.x.toFixed(3)}px`,Z=N?p.own?`calc(${p.own[0]} + ${R}) calc(${p.own[1]??"0px"} + ${I})`:`${R} ${I}`:"",U=r.grow??1,Ce=Math.abs(y-1)<1e-4&&Math.abs(k-1)<1e-4,nt=Ce?U===1?"":U.toFixed(4):`${(U*y).toFixed(5)} ${(U*k).toFixed(5)}`;(Z!==p.moved||nt!==p.scaled)&&(C=!0),Z!==p.moved&&(h.style.translate=p.moved=Z),nt!==p.scaled&&(h.style.scale=p.scaled=nt);let Xe=r.pulled??(r.pulled={x:0,y:0,sx:1,sy:1});return Xe.x=N?p.x.x:0,Xe.y=N?p.y.x:0,Xe.sx=Ce?1:y,Xe.sy=Ce?1:k,C},ct=r=>{let c=pe.x-r.screenX,b=pe.y-r.screenY,x=Math.hypot(c,b),h=r.cursorLight?pe.mix:0;return{aim:h>0&&x>.5?Math.round(Math.atan2(b,c)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:h}},rt=(r,c)=>{let b=Mt.on&&c.pointerLight!==!1?z(r.glow.x):0;if(b<=0)return null;let x=.2126*c.surface[0]+.7152*c.surface[1]+.0722*c.surface[2],h=r.onBlob&&r.blob?Math.max(r.blob.hx,r.blob.hy):Math.max(c.hx,c.hy),p=z(Mt.size*2*h,Mt.sizeMin,Math.max(Mt.sizeMin,Mt.sizeMax));return[r.x,r.y,p,b*z(Qe(Mt.strengthDark,Mt.strength,qn(.25,.6,x)))]},dt=4,Pt=Array.from({length:dt},(r,c)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(b=>`${b}[${c}]`)),P=Array.from({length:dt},(r,c)=>`uNearPair[${c}]`),oe=Pt[0].length*4+2,ce=r=>r.refraction?r.strength*Math.max(0,r.tune?.mirror??1)*z((1-r.refraction.frost)/.4):0,Ee=r=>{let c=r.reflection?z(r.reflection.height*Fe.reach,Fe.reachMin,Math.max(Fe.reachMin,Fe.reachMax)):0;return{deep:Math.max(.01,Fe.depth)*Math.max(1,Math.min(r.hx,r.hy,c||1/0)),reach:ce(r)>0&&r.reflection?c:0,soft:Math.max(0,Fe.soft)*c}},Se=new Map,q=new Set,fe=!1,se=(r,c)=>{let b=O(r);if(!b||!c||c.width<2||c.height<2)return null;let x=c.scale&&c.scale>0?c.scale:1,h=Math.max(0,Math.min(c.radius,c.hx-.5,c.hy-.5)),p=c.refraction?(c.band??0)*c.unit:0;return{v:r,m:c,host:b,g:x,sx:c.screenX,sy:c.screenY,x:c.screenX+c.bodyX*x,y:c.screenY,hx:Math.max(c.hx,.5*c.unit)*x,hy:Math.max(c.hy,.5*c.unit)*x,r:h*x,fr:Math.min(Math.max(h,p),Math.max(0,Math.min(c.hx,c.hy)-.5))*x,rest:Rn*c.unit*x,du:c.unit*x}},Ae=(r,c,b,x,h)=>{let p=1/r.du,y=c.m,k=y.refraction,C=y.border?Math.max(0,y.borderWidth??1):0,N=y.border??y.color;h.push((c.x-r.sx)*p,(c.y-r.sy)*p,c.hx*p,c.hy*p),h.push(c.r*p,c.fr*p,Math.max(b*p,.001),Math.max(y.bevel,2)*c.du*p),h.push(y.color[0],y.color[1],y.color[2],k?z(k.frost):0),h.push(N[0],N[1],N[2],C>0?z(y.borderAlpha??1):0),h.push((k?.refract??0)*c.du*p,k?1:0,C*c.g*p,ct(y).aim),h.push(y.shadow*y.strength,y.shadowSoftness*c.du*p,y.shadowOffset*c.du*p,c.du*p);let R=Ee(y),I=ce(r.m);h.push(R.deep*c.g*p,R.reach*c.g*p,R.soft*c.g*p,I>0?ce(y)/I:0);let Z=y.glow??Ge(c.v);Z?h.push((c.sx+Z.x*c.g-r.sx)*p,(c.sy+Z.y*c.g-r.sy)*p,Z.r*c.g*p,Math.max(0,Z.amount)):h.push(0,0,1,0);let U=B.get(c.v),Ce=U?rt(U,y):null;Ce?h.push((c.sx+Ce[0]*c.g-r.sx)*p,(c.sy+Ce[1]*c.g-r.sy)*p,Ce[2]*c.g*p,Ce[3]):h.push(0,0,1,0),h.push(r.host.compareDocumentPosition(c.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,x)},Ve=r=>{let c=[],b=new Set;for(let y of ke){if(y.button!==!0||!y.visible)continue;b.add(y);let k=r.get(y);k===void 0&&r.set(y,k=y.lens(!1));let C=se(y,k);C&&c.push(C)}q=b;let x=new Set,h=new Set,p=new Set;for(let y of c){let k=[];for(let Z of c){if(Z===y||y.host.contains(Z.host)||Z.host.contains(y.host))continue;let U=pr(Math.min(y.rest,Z.rest));if(U<=0)continue;let Ce=Math.max(Math.abs(Z.x-y.x)-y.hx-Z.hx,Math.abs(Z.y-y.y)-y.hy-Z.hy),nt=U*(1-qn(.5,1,Ce/U));nt>.05&&k.push({b:Z,gap:Ce,k:nt,join:(1-qn(U/4,U/2,Ce))*z($t.light)})}k.sort((Z,U)=>Z.gap-U.gap);let C=[],N=[];for(let{b:Z,k:U,join:Ce}of k.slice(0,dt))Ae(y,Z,U,Ce,C),N.push(Z.host);let R=Se.get(y.v);((R?.length??0)!==C.length||C.some((Z,U)=>Z!==R[U]))&&x.add(y.v),C.length?(Se.set(y.v,C),p.add(y.v)):Se.delete(y.v);let I=y.v.near??[];(I.length!==N.length||N.some(Z=>!I.includes(Z)))&&(y.v.near=N.length?N:void 0,h.add(y.v))}for(let y of[...Se.keys()])p.has(y)||(Se.delete(y),x.add(y));return{changed:x,regrouped:h}},ft={grain:32,most:.85},Gt=(r,c,b,x,h,p)=>{let y=c.refraction;if(!y?.part||p||(y.blur??0)>0||(y.radial??0)>0||y.bezel&&y.bezel.depth>0||y.magnify<=-1||c.blob||c.droplet&&c.droplet.r>0||c.droplets?.length||r.button===!0&&$t.on&&Se.get(r)?.length)return null;let k=c.unit,C=y.magnify>=0?1:1/(1+y.magnify),N=Math.max(c.hx,k/2)+2,R=Math.max(c.hy,k/2)+2,I=Math.abs(y.refract)*(1+.35*Math.abs(y.dispersion))*k,Z=Math.max(y.blurCenter,y.blurEdge)+Math.log2(Math.max(k*b/2.27,.001)),U=2**(Math.ceil(Math.max(Z,0))+2)+4,Ce=(Ue,Ke,Ct)=>{let Nt=Math.max(0,Math.floor(z(Ue*b,0,Ct)-U)),Re=Math.min(Ct,Math.ceil(z(Ke*b,0,Ct)+U)),Rt=Math.min(Ct,Math.ceil((Re-Nt)/ft.grain)*ft.grain);return[Math.max(0,Math.min(Nt,Ct-Rt)),Rt]},[nt,Xe]=Ce(c.cx+Math.min(0,C*(c.bodyX-N))-I,c.cx+Math.max(0,C*(c.bodyX+N))+I,x),[ht,it]=Ce(c.cy-C*R-I,c.cy+C*R+I,h);return Xe*it<ft.most*x*h?{x:nt,y:ht,w:Xe,h:it}:null},Wt=(r,c)=>!r||!!c&&r.x<=c.x&&r.y<=c.y&&r.x+r.w>=c.x+c.w&&r.y+r.h>=c.y+c.h,Ne={pad:3,most:.85},cn=(r,c,b,x,h,p)=>{if(h||p||r.blob||r.droplet&&r.droplet.r>0||r.droplets?.length)return null;let y=r.unit,k=Math.max(r.hx/y,.5),C=Math.max(r.hy/y,.5),N=k,R=C,I=C;if(r.shadow*r.strength>0){let Ue=r.shadowSoftness,Ke=r.shadowOffset;if(!(Ue>0)||!Number.isFinite(Ke))return null;N=k+1.5*Ue,R=C+Math.max(0,Ue-Ke,1.5*Ue-1.6*Ke),I=C+Math.max(0,Ue+Ke,1.5*Ue+1.6*Ke)}let Z=y*c,U=(r.cx+r.bodyX)/y,Ce=r.cy/y,nt=Math.max(0,Math.floor((U-N)*Z)-Ne.pad),Xe=Math.min(b,Math.ceil((U+N)*Z)+Ne.pad),ht=Math.max(0,Math.floor((Ce-R)*Z)-Ne.pad),it=Math.min(x,Math.ceil((Ce+I)*Z)+Ne.pad);return Xe>nt&&it>ht&&(Xe-nt)*(it-ht)<Ne.most*b*x?{x:nt,y:ht,w:Xe-nt,h:it-ht}:null},Et=(r,c,b,x)=>{let h=x!==void 0?x:r.lens(c),p=le.get(r);if(p||le.set(r,p={sent:[],box:""}),!h||h.width<2||h.height<2){r.ctx.clearRect(0,0,r.canvas.width,r.canvas.height),p.sent.length=0;return}let y=`${h.left}|${h.top}|${h.width}|${h.height}`;if(y!==p.box){p.box=y;let H=r.canvas.style;H.left=`${h.left}px`,H.top=`${h.top}px`,H.width=`${h.width}px`,H.height=`${h.height}px`}let k=Math.min(window.devicePixelRatio||1,2),C=Math.max(2,Math.round(h.width*k)),N=Math.max(2,Math.round(h.height*k));(r.canvas.width!==C||r.canvas.height!==N)&&(r.canvas.width=C,r.canvas.height=N,p.sent.length=0);let R=h.unit,I=h.refraction,Z=!0,U,Ce,nt=!!I&&I.paint.length>1,Xe=D(h,k),ht=I?.part?Gt(r,h,k,C,N,Xe):null;if(I){U=g.get(r),U||g.set(r,U={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null});let H=performance.now(),xt=U.w===C&&U.h===N&&U.skip===Xe,vt=Wt(U.held,ht);if(Z=!b&&xt&&vt&&H-U.at<ie,!Z){let At=Xe?Math.max(2,Math.ceil(C/2**Xe)):C,Zt=Xe?Math.max(2,Math.ceil(N/2**Xe)):N,yt=T(At,Zt,nt?C:0,nt?N:0);yt.back.ctx.setTransform(1,0,0,1,0,0),yt.back.ctx.clearRect(0,0,At,Zt),Xe?yt.back.ctx.setTransform(At/h.width,0,0,Zt/h.height,0,0):yt.back.ctx.setTransform(k,0,0,k,0,0),nt&&yt.front&&(yt.front.ctx.setTransform(1,0,0,1,0,0),yt.front.ctx.clearRect(0,0,C,N),yt.front.ctx.setTransform(k,0,0,k,0,0)),Z=I.paint(yt.back.ctx,(yt.front??S).ctx)===!1&&xt&&vt,Z||(Ce=yt,U.w=C,U.h=N,U.skip=Xe,U.at=H)}}w.length=xe.length=ye.length=0;let it=I?z((1-I.frost)/.4):0,Ue=h.strength*Math.max(0,h.tune?.mirror??1)*it,Ke=Ue>.001?h.reflection:void 0;if(c&&h.reflection&&!Ke){let H=Y.get(r);H&&(H.due=!0)}let Ct;if(Ke){let H=Y.get(r);H||Y.set(r,H={pic:{tex:null,w:0,h:0},w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});let xt=H,vt=z(Ke.height*Fe.reach,Fe.reachMin,Math.max(Fe.reachMin,Fe.reachMax)),At=Math.max(2,Math.ceil((h.width+2*vt)*J)),Zt=Math.max(2,Math.ceil((h.height+2*vt)*J)),yt=performance.now();if((c||Ke.live&&b||H.w!==At||H.h!==Zt||H.reach!==vt)&&(H.due=!0),H.due&&H.w&&X&&!Ke.live&&yt-H.at<Q)H.busy=!0;else if(H.due&&H.w&&yt-H.at<j)H.timer||(H.timer=window.setTimeout(()=>{xt.timer=0,Y.get(r)===xt&&(r.repaint=!0,tt())},j-(yt-H.at)));else if(H.due){H.due=!1,(E.canvas.width!==At||E.canvas.height!==Zt)&&(E.canvas.width=At,E.canvas.height=Zt);let Hn=E.ctx;Hn.setTransform(1,0,0,1,0,0),Hn.clearRect(0,0,At,Zt),Hn.setTransform(J,0,0,J,vt*J,vt*J),Ke.paint(Hn,vt),Ct=H,H.w=At,H.h=Zt,H.at=yt,H.left=h.left,H.top=h.top,H.reach=vt,G.push(H),Z=!1}v("uAroundBox",(H.left-h.left-H.reach)/R,(H.top-h.top-H.reach)/R,H.w/J/R,H.h/J/R),v("uAroundScale",J*R),v("uReach",vt/R)}else v("uAroundBox",0,0,1,1),v("uAroundScale",1),v("uReach",0);v("uTextured",I?1:0),v("uRefract",I?.refract??0),v("uMag",I?.magnify??0),v("uDisp",I?.dispersion??0),v("uBlurCenter",I?.blurCenter??0),v("uBlurEdge",I?.blurEdge??0),v("uBlurShift",Math.log2(Math.max(R*k/2.27,.001))),v("uFrost",I?.frost??0),v("uBackSkip",Xe),v("uFrostBlur",Math.max(0,I?.blur??0)/R),v("uFrostMix",z(I?.blurMix??1));let Nt=Math.max(0,I?.radial??0);v("uRadial",Nt*window.innerWidth/R,Nt*window.innerHeight/R);let Re=I?.bezel&&I.bezel.depth>0?I.bezel:void 0;v("uBezel",Re?Re.depth/R:0,Re?Re.bend/R:0,Re?z(Re.zoom??1,.25,8):1,Re?Math.max(0,Re.split??0):0),v("uBezelShine",Re?z(Re.shine??0):0),v("uCssPx",1/R),v("uSize",C,N),v("uUnit",R*k),v("uDevicePx",1/(R*k)),v("uCenter",h.cx/R,h.cy/R),v("uHalf",Math.max(h.hx/R,.5),Math.max(h.hy/R,.5));let Rt=Math.max(0,Math.min(h.radius,h.hx-.5,h.hy-.5)/R);v("uRadius",Rt);let Ze=I?Re?Re.depth/R:h.band??0:0;v("uBand",Ze);let ot=H=>Math.min(Math.max(H,Ze),Math.max(0,(Math.min(h.hx,h.hy)-.5)/R));v("uFieldRadius",ot(Rt));let[It,Ut,mn,Ht]=h.corners?h.corners.map(H=>Math.max(0,Math.min(H,h.hx-.5,h.hy-.5)/R)):[Rt,Rt,Rt,Rt];v("uCorners",It,Ut,mn,Ht),v("uFieldCorners",ot(It),ot(Ut),ot(mn),ot(Ht)),v("uBodyX",h.bodyX/R),v("uDrop",(h.droplet?.x??0)/R,(h.droplet?.r??0)/R,(h.droplet?.k??0)/R);let $e=h.droplets,Lt=$e?Math.min(Kr.length,$e.length):0;v("uDropCount",Lt);for(let H=0;H<Lt;H++)v(Kr[H],$e[H].x/R,$e[H].y/R,$e[H].r/R,$e[H].k/R);let Pe=h.blob;v("uBlob",(Pe?.x??0)/R,(Pe?.y??0)/R,(Pe?.hx??0)/R,(Pe?.hy??0)/R),v("uBlobShape",(Pe?.r??0)/R,(Pe?.k??0)/R),v("uBlobNeck",(Pe?.neck?.x??0)/R,(Pe?.neck?.w??0)/R),v("uBlobFade",Pe?.fade?.amount??0,Pe?.fade?.reach??.5);let Dt=Pe?.material;v("uBlobMat",z(Dt?.frost??0),Math.max(0,Dt?.blur??0)/R,Math.max(.05,Dt?.bendCurve??1.6),.35*Math.max(.05,Dt?.bendDepth??1)),v("uBlobLine",Math.max(0,Dt?.borderWidth??0)/R,z(Dt?.borderAlpha??0),Dt?1:0,z(Dt?.borderShade??1));let sr=Dt?.color??h.color;v("uBlobLook",sr[0],sr[1],sr[2],Math.max(0,Dt?.saturation??h.tune?.saturation??1)),v("uBevel",Math.max(h.bevel,2));let zt=h.tune??{};v("uRim",.55*h.strength*(zt.rim??1)),v("uCaustic",.08*h.strength*(zt.caustic??1)),v("uInner",.1*h.strength*(zt.inner??1)),v("uTopRefl",.3*h.strength*(zt.reflection??1)),v("uTopBase",.02*h.strength*(zt.reflection??1)),v("uRimWidth",Math.max(.05,zt.rimWidth??1)),v("uFresnel",.02*(zt.fresnel??1));let Br=h.reflection?z(h.reflection.height*Fe.reach,Fe.reachMin,Math.max(Fe.reachMin,Fe.reachMax)):0,_a=Math.max(.01,Fe.depth)*Math.max(1,Math.min(h.hx,h.hy,Br||1/0))/R;v("uMirror",z(Fe.line)*Ue,Fe.band*Ue,_a,z(Fe.dim)),v("uSoft",Math.max(0,Fe.soft)*Br/R);let ir=Math.max(Fe.near+Fe.mid+Fe.far,.001);v("uSeen",Fe.near/ir,Fe.mid/ir,Fe.far/ir,Math.max(0,Fe.gain)),v("uBounce",Math.max(0,Fe.bounce),z(Fe.tint)*it),v("uFall",Math.max(.05,Fe.fall)),v("uUnder",Math.max(0,Fe.under),Math.max(Fe.under+.001,Fe.underFull)),v("uBendCurve",Math.max(.05,zt.bendCurve??1.6)),v("uEdgeBand",.35*Math.max(.05,zt.bendDepth??1)),v("uSaturation",Math.max(0,zt.saturation??1)),v("uFrostEdge",Math.max(.05,zt.frostEdge??1)),v("uShadow",h.shadow*h.strength),v("uShadowSoft",h.shadowSoftness),v("uShadowOffset",h.shadowOffset),v("uShadowFlush",h.shadowFlush?1:0),v("uSurface",...h.surface),v("uColor",...h.color),v("uEdgeClear",h.edgeClear),v("uBorder",...h.border??h.color);let lr=h.outline&&h.outline.alpha>0?Math.max(0,h.outline.width):0;v("uBorderWidth",h.border?(Math.max(0,h.borderWidth??1)+lr)/R:0),v("uOutline",...h.outline?.color??h.color,lr?z(h.outline.alpha):0),v("uOutlineWidth",lr/R),v("uBorderAlpha",z(h.borderAlpha??1));let{aim:Fr,mix:Wa}=ct(h);v("uLightDir",Math.cos(Fr),Math.sin(Fr)),v("uLightMix",Wa);let Kt=h.glow??Ge(r);v("uGlow",(Kt?.x??0)/R,(Kt?.y??0)/R,(Kt?.r??0)/R,Math.max(0,Kt?.amount??0)),v("uGlowHalo",Kt?.halo?Kt.halo.around==="blob"&&Pe?2:1:0,z(Kt?.halo?.amount??0)),v("uGlowBlob",z(Kt?.blob??1));let Je=B.get(r),pn=h.lightOf&&h.lightOf!==r?B.get(h.lightOf):void 0;if(pn)Je={...pn,x:pn.x+pn.sx-pn.bodyX-h.screenX,y:pn.y+pn.sy-h.screenY};else if(Mt.on&&h.pointerLight!==!1){if(!Je){let xt=O(r);Je={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!xt&&getComputedStyle(xt).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},B.set(r,Je)}Je.sx=h.screenX+h.bodyX,Je.sy=h.screenY,Je.hx=h.hx,Je.hy=h.hy,Je.bodyX=h.bodyX,Je.blob=Pe?{x:Pe.x,y:Pe.y,hx:Pe.hx,hy:Pe.hy}:null;let H=Je.press||Te.id!==-1&&ae(r,Je)&&We(r);H!==Je.press&&(K=!0,H&&(Je.x=Te.x-h.screenX,Je.y=Te.y-h.screenY,Je.onBlob=V(Je)&&(Math.abs(Te.x-Je.sx)>Je.hx||Math.abs(Te.y-Je.sy)>Je.hy))),Je.press=H}let Fn=Je?rt(Je,h):null;Fn?v("uLight",Fn[0]/R,Fn[1]/R,Fn[2]/R,Fn[3]):v("uLight",0,0,1,0);let an=r.button===!0&&$t.on?Se.get(r):void 0,Un=an?Math.min(dt,an.length/oe):0;v("uNearCount",Un),Un&&v("uNearFade",Math.max(.01,$t.lightFade));for(let H=0;H<Un;H++){let xt=Pt[H];for(let vt=0;vt<xt.length;vt++){let At=H*oe+vt*4;v(xt[vt],an[At],an[At+1],an[At+2],an[At+3])}v(P[H],an[H*oe+oe-2],an[H*oe+oe-1])}if(Z&&p.sent.length===w.length&&w.every((H,xt)=>H===p.sent[xt]))return;p.sent=w.slice(),(t.width<C||t.height<N)&&(t.width=Math.max(t.width,C),t.height=Math.max(t.height,N)),e.viewport(0,0,C,N),e.activeTexture(e.TEXTURE0),U&&Ce?U.held=m(U.back,Ce.back.canvas,!0,ht):e.bindTexture(e.TEXTURE_2D,U?.back.tex??we.back),e.activeTexture(e.TEXTURE1),U&&Ce?.front&&nt?m(U.front,Ce.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,nt&&U?.front.tex||we.front),e.activeTexture(e.TEXTURE2),Ct?m(Ct.pic,E.canvas,!0):e.bindTexture(e.TEXTURE_2D,Ke&&Y.get(r)?.pic.tex||we.back),Me();let Dr=I&&!Pe?.material?Math.max(0,I.blur??0)*Math.min(1,Math.max(.05,zt.frostEdge??1))*k:0,jt=Dr>=te.sigma&&4*h.hx*h.hy*k*k>=te.area?Math.min(te.most,Math.floor(Dr/te.texel)):0,Gr=jt>=2?Math.ceil(C/jt)+1:0,zr=jt>=2?Math.ceil(N/jt)+1:0;if(jt>=2&&re(Gr,zr)){let H=1/(jt*W.w),xt=1/(jt*W.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,we.front),e.bindFramebuffer(e.FRAMEBUFFER,W.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,Gr,zr),e.uniform4f(ve,1,jt,H,xt),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,C,N),e.bindTexture(e.TEXTURE_2D,W.tex),e.uniform4f(ve,2,jt,H,xt),me=2}else me&&(e.uniform4f(ve,0,1,0,0),me=0);let kt=cn(h,k,C,N,Un,!!Kt?.halo);kt&&(e.enable(e.SCISSOR_TEST),e.scissor(kt.x,N-kt.y-kt.h,kt.w,kt.h)),e.drawArrays(e.TRIANGLES,0,3),r.ctx.clearRect(0,0,C,N),kt?(e.disable(e.SCISSOR_TEST),r.ctx.drawImage(t,kt.x,t.height-N+kt.y,kt.w,kt.h,kt.x,kt.y,kt.w,kt.h)):r.ctx.drawImage(t,0,t.height-N,C,N,0,0,C,N),r.drawn?.()},at=new Set,Mn=r=>{let c=!1;for(let b of[...at])b(r)?c=!0:at.delete(b);return c},dn=!1,en=0,tn=r=>{let c=en?Math.min((r-en)/1e3,.03333333333333333):.016666666666666666;en=r,dn=Mn(c),dn?requestAnimationFrame(tn):en=0},nn=()=>{dn||!at.size||(dn=!0,requestAnimationFrame(tn))},hn=0,rn=0,In=r=>{if(hn=0,Oe)return;let c=rn?Math.min((r-rn)/1e3,1/30):1/60;rn=r;let b=lt.matches,x=pe.active&&!b?1:0,h=pe.mix;pe.mix+=(x-pe.mix)*Math.min(1,c*6),Math.abs(pe.mix-x)<.002&&(pe.mix=x);let p=pe.moved||pe.mix!==h;pe.moved=!1;let y=pe.mix!==x;X=ee||y,Mn(c)&&(y=X=!0);let k=$t.on;if(!k&&Se.size){for(let R of Se.keys())R.near=void 0,R.dirty=!0;Se.clear()}let C=[],N=fe;fe=!1;for(let R of ke){let I=R.step(c,b),Z=ut(R,c,b),U=I||Z,Ce=_e(R,c,b),nt=de(R,c,b),Xe=Ce||nt;(U||Xe)&&(y=X=!0);let ht=k&&R.button===!0;if(ht&&R.visible!==q.has(R)&&(N=!0),!R.visible)continue;let it=R.repaint===!0;if(U||Xe||R.dirty||it||p){let Ue=R.dirty;R.dirty=!1,R.repaint=!1,ht?C.push({v:R,refresh:Ue,repaint:U||Ue||it}):Et(R,Ue,U||Ue||it)}}if(k&&(C.length||N)){let R=new Map;for(let U of C)R.set(U.v,U.v.lens(U.refresh));let{changed:I,regrouped:Z}=Ve(R);for(let U of C)Et(U.v,U.refresh,U.repaint||Z.has(U.v),R.get(U.v));for(let U of I)U.visible&&!C.some(Ce=>Ce.v===U)&&Et(U,!1,Z.has(U),R.get(U))}if(K&&(y=!0),K=!1,y)for(let R of G)R.busy=!0;if(G.length=0,ee=y,y)tt();else{hn||(rn=0);let R=!1;for(let[I,Z]of Y)Z.busy&&(Z.busy=!1,Z.due=!0,Z.at=0,I.repaint=!0,R=!0);R&&tt()}},tt=()=>{!hn&&!Oe&&(hn=requestAnimationFrame(In))},fn=()=>{for(let r of ke)r.dirty=!0;tt()};window.addEventListener("pointermove",r=>{r.pointerType==="mouse"&&(pe.x=r.clientX,pe.y=r.clientY,pe.active=!0,pe.moved=!0,tt())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{pe.active=!1,pe.moved=!0,tt()}),window.addEventListener("pointerdown",r=>{if(!He.on||r.button!==0||lt.matches||!(r.target instanceof Node)||fr.has(r))return;let c=null,b=null;for(let p of ke){let y=O(p);if(!(p.pull!==!0||!y||!y.contains(r.target)||y.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(he.get(p)?.by)return;(!b||b.contains(y))&&(c=p,b=y)}}if(!c||!b)return;let x=ze(c);if(!x.moved){let p=getComputedStyle(b).translate;x.own=!p||p==="none"?null:p.split(" ")}let h=je(b,x);x.by={id:r.pointerId,x:r.clientX,y:r.clientY,nowX:r.clientX,nowY:r.clientY,cx:h.x,cy:h.y,lastX:h.x,lastY:h.y,size:Math.max(b.offsetWidth,b.offsetHeight)},x.driftX=x.driftY=0,c.held=!0,tt()},{passive:!0,capture:!0}),window.addEventListener("pointermove",r=>{for(let c of he.values())c.by?.id===r.pointerId&&(c.by.nowX=r.clientX,c.by.nowY=r.clientY,tt())},{passive:!0,capture:!0});let Nn=r=>{for(let[c,b]of he)b.by?.id===r.pointerId&&(qe(c,b),tt())};window.addEventListener("pointerup",Nn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Nn,{passive:!0,capture:!0});let Ye=()=>{pe.moved=!0,tt()};window.addEventListener("pointermove",r=>{!Mt.on||r.pointerId!==Te.id||(Te.x=r.clientX,Te.y=r.clientY,Te.over=r.target,Ye())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",r=>{!Mt.on||r.button!==0||fr.has(r)||(Te.x=r.clientX,Te.y=r.clientY,Te.over=r.target,Te.id=r.pointerId,Ye())},{passive:!0,capture:!0});let Bt=r=>{if(r.pointerId===Te.id){Te.id=-1;for(let c of B.values())c.press=!1;Ye()}};window.addEventListener("pointerup",Bt,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Bt,{passive:!0,capture:!0}),window.addEventListener("pointerdown",r=>{if(r.button!==0||fr.has(r)||!(r.target instanceof Node))return;let c=r.target instanceof Element?r.target.closest(et):null,b=c&&!c.matches('[data-disabled], [aria-disabled="true"]')?c:null,x=null,h=null;for(let y of ke){let k=O(y);!k||k.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(y.button===!0?!(y.pressArea??k).contains(r.target):!b||y.choices===!1||!y.visible||!k.contains(b))||(!h||h.contains(k))&&(x=y,h=k)}let p=x&&Be(x,r.clientX,r.clientY,x.button===!0?void 0:b??void 0);p&&(p.by=r.pointerId)},{passive:!0,capture:!0});let Tt=r=>{for(let c of De.values())c.by===r.pointerId&&(c.by=-1,tt())};window.addEventListener("pointerup",Tt,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Tt,{passive:!0,capture:!0});let Yt=r=>{if(r.key!==" "&&r.key!=="Enter")return;let c=r.type==="keydown";if(c&&r.repeat)return;if(!c){for(let k of De.values())k.key=!1;return tt()}let b=document.activeElement;if(!b)return;let x=b.closest(et),h=x&&!x.matches('[data-disabled], [aria-disabled="true"]')?x:null,p=null,y=null;for(let k of ke){let C=O(k);if(!(!C||C.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(k.button===!0){if(!b.contains(k.canvas))continue;let N=Be(k);N&&(N.key=!0)}else h&&k.choices!==!1&&k.visible&&C.contains(h)&&(!y||y.contains(C))&&(p=k,y=C)}if(p&&h){let k=h.getBoundingClientRect(),C=Be(p,k.left+k.width/2,k.top+k.height/2,h);C&&(C.key=!0)}tt()};window.addEventListener("keydown",Yt,!0),window.addEventListener("keyup",Yt,!0),window.addEventListener("focusout",()=>{for(let r of De.values())r.key=!1;tt()},!0);let Ft=r=>{if(r.key!==" "&&r.key!=="Enter")return;let c=r.type==="keydown";if(c&&(!Mt.on||r.repeat))return;let b=document.activeElement;for(let[x,h]of B){let p=c&&!h.free&&!!b&&b.contains(x.canvas);p&&!h.key&&!h.press&&(h.x=h.bodyX,h.y=0),h.key=p}tt()};return window.addEventListener("keydown",Ft,!0),window.addEventListener("keyup",Ft,!0),window.addEventListener("focusout",()=>{for(let r of B.values())r.key=!1;tt()},!0),new MutationObserver(fn).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(fn).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",fn),window.addEventListener("resize",fn,{passive:!0}),t.addEventListener("webglcontextlost",()=>{Oe=!0;for(let r of ke)r.lost(),r.ctx.clearRect(0,0,r.canvas.width,r.canvas.height);for(let[r,c]of he){let b=O(r);r.held=!1,b&&c.moved&&(b.style.translate=""),b&&c.scaled&&(b.style.scale="")}he.clear(),nn(),Vn=void 0}),{add:r=>{ke.add(r),fe=!0,tt()},remove:r=>{ke.delete(r),B.delete(r),De.delete(r),r.button===!0&&(fe=!0,tt()),Se.delete(r),q.delete(r),r.near=void 0;let c=he.get(r);if(c){he.delete(r),r.held=!1;let h=O(r);h&&c.moved&&(h.style.translate=""),h&&c.scaled&&(h.style.scale="")}let b=Y.get(r);b&&(Y.delete(r),clearTimeout(b.timer),e.deleteTexture(b.pic.tex));let x=g.get(r);x&&(g.delete(r),e.deleteTexture(x.back.tex),e.deleteTexture(x.front.tex))},wake:tt,light:(r,c)=>{r.button===!0||c?.press?Be(r,void 0,void 0,void 0,c?.on,c?.press===!0&&r.button!==!0,c?.brief):Be(r,void 0,void 0,c?.on??O(r)??void 0,void 0,!1,c?.brief)},lit:r=>(De.get(r)?.glow.x??0)>.004||(B.get(r)?.glow.x??0)>.004,drive:r=>(at.add(r),Oe?nn():tt(),()=>{at.delete(r)}),resolveColor:wt}}var Vn;function qt(){return typeof window>"u"?null:(Vn===void 0&&(Vn=ao()),Vn)}var bt={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},oo=120,so=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,io=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow((u + 2.6) / 1.4, 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow((u * 0.5 + 0.2) / 0.9, 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    shown *= smoothstep(-0.5, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,Yn=.19;function lo(t,e,n,o){let a=u=>u*t*Math.exp(-u/n)+e*Math.exp(-2*u/n);if(t*n/Math.E+e*Math.exp(-96/n)<Yn)return 0;if(a(o)>=Yn)return o;let s=Math.min(n,o);if(a(s)<Yn)return s;let d=o;for(let u=0;u<24;u++){let l=(s+d)/2;a(l)>=Yn?s=l:d=l}return d}var kn;function Qr(){if(kn!==void 0)return kn;kn=null;let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),n=document.createElement("canvas"),o=n.getContext("2d");if(!e||!o)return null;let a=(f,m)=>{let M=e.createShader(f);return M?(e.shaderSource(M,m),e.compileShader(M),M):null},s=a(e.VERTEX_SHADER,so),d=a(e.FRAGMENT_SHADER,io),u=e.createProgram();if(!s||!d||!u)return null;if(e.attachShader(u,s),e.attachShader(u,d),e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS)){for(let f of[s,d])e.getShaderParameter(f,e.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",e.getShaderInfoLog(f));return null}e.useProgram(u),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let l=e.getAttribLocation(u,"aPos");e.enableVertexAttribArray(l),e.vertexAttribPointer(l,2,e.FLOAT,!1,0,0),e.uniform1i(e.getUniformLocation(u,"uPage"),0);let i={};for(let f of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR"])i[f]=e.getUniformLocation(u,f);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-glass-gather",""),t.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{wn?.end(),kn=null}),kn={canvas:t,gl:e,at:i,tex:null,tw:0,th:0,picture:n,ctx:o},kn}var wn=null;function ea(t,e,n,o){if(!uo())return null;let a=qt(),s=Qr();if(!a||!s)return null;let{canvas:d,gl:u,at:l,picture:i,ctx:f}=s,m=Math.max(120,e.span??bt.span),M=m*bt.reach,S=Math.max(0,Math.floor(t.x-M)),L=Math.max(0,Math.ceil(e.above??0),Math.floor(t.y-M)),F=Math.min(innerWidth,Math.ceil(t.x+M)),$=Math.min(innerHeight,Math.ceil(t.y+M)),_=F-S,T=$-L;if(_<8||T<8)return null;let A=Math.min(2,devicePixelRatio||1),D=wn?.gather??0;wn?.end();let g=v=>v.hasAttribute("data-glass-skip")||!!e.skip?.(v),E=!1,G=()=>{E=!1,f.setTransform(A,0,0,A,0,0),f.fillStyle=bn(document.body),f.fillRect(0,0,_,T),gn(f,document.body,{origin:{left:S,top:L},region:{left:S,top:L,right:F,bottom:$},skip:g,onStale:()=>{E=!0}}),u.texSubImage2D(u.TEXTURE_2D,0,0,0,u.RGBA,u.UNSIGNED_BYTE,i),u.generateMipmap(u.TEXTURE_2D)},Y=()=>document.getAnimations().some(v=>{if(v.playState!=="running")return!1;let ne=v.effect?.target;if(!ne)return!1;for(let le=ne;le;le=le.parentElement)if(g(le))return!1;let Me=ne.getBoundingClientRect();return Me.width>0&&Me.height>0&&Me.right>S&&Me.left<F&&Me.bottom>L&&Me.top<$});i.width=Math.round(_*A),i.height=Math.round(T*A),d.width=i.width,d.height=i.height,d.style.left=`${S}px`,d.style.top=`${L}px`,d.style.width=`${_}px`,d.style.height=`${T}px`,u.viewport(0,0,d.width,d.height),u.activeTexture(u.TEXTURE0),!s.tex||s.tw!==i.width||s.th!==i.height?(s.tex&&u.deleteTexture(s.tex),s.tex=u.createTexture(),u.bindTexture(u.TEXTURE_2D,s.tex),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.LINEAR),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.LINEAR_MIPMAP_LINEAR),u.texStorage2D(u.TEXTURE_2D,Math.floor(Math.log2(Math.max(i.width,i.height)))+1,u.RGBA8,i.width,i.height),s.tw=i.width,s.th=i.height):u.bindTexture(u.TEXTURE_2D,s.tex),G();let J=performance.now(),j=z(m/600,.25,1),Q=.5*M/Math.sqrt(bt.tight);u.uniform2f(l.uRes,_,T),u.uniform1f(l.uDpr,A),u.uniform2f(l.uO,t.x-S,t.y-L),u.uniform1f(l.uSpan,m),u.uniform1f(l.uReach,M),u.uniform1f(l.uScale,j),u.uniform1f(l.uWidth,Q);let X=bt.pull,ee=bt.falloff*m,we=(e.haze??bt.haze)*j;u.uniform2f(l.uLean,X,bt.falloff),u.uniform4f(l.uWave,e.haze??bt.haze,bt.crest,bt.trough,bt.wake),u.uniform1f(l.uSplit,bt.split);let ie=e.keep&&parseFloat(getComputedStyle(e.keep).borderTopLeftRadius)||0,te="",ve=()=>{let v=e.keep?.getBoundingClientRect(),ne=v?`${v.left},${v.top},${v.width},${v.height}`:"";!v||ne===te||(te=ne,u.uniform4f(l.uKeep,v.left+v.width/2-S,v.top+v.height/2-L,v.width/2,v.height/2),u.uniform1f(l.uKeepR,Math.min(v.width/2,v.height/2,ie)))};u.uniform4f(l.uKeep,0,0,0,0),u.uniform1f(l.uKeepR,0),ve();let me=performance.now(),W=!1,re=()=>{},ge=()=>{W||(W=!0,re(),removeEventListener("scroll",be,{capture:!0}),removeEventListener("resize",ge),d.remove(),wn===w&&(wn=null))},be=()=>{o?.()||ge()},w={end:ge,gather:D};wn=w;let xe=!0,ye=()=>{if(W)return!1;let v=performance.now();o?.()||(E?G():v-J>=oo&&(J=v,Y()&&G())),e.keep?.isConnected&&!o?.()&&ve();let ne=n(v-me,D,M);if(!ne)return ge(),!1;w.gather=ne.gather;let Me=ne.ring>0?M:lo(Math.abs(ne.gather)*X,Math.abs(ne.haze)*we,ee,M);if(Me<=0)return xe||(xe=!0,u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT)),!0;xe=!1,u.uniform1f(l.uGather,ne.gather),u.uniform1f(l.uHaze,ne.haze),u.uniform1f(l.uFront,ne.front),u.uniform1f(l.uRing,ne.ring),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT);let le=Math.max(0,Math.floor((t.x-S-Me-1)*A)),ke=Math.min(d.width,Math.ceil((t.x-S+Me+1)*A)),lt=Math.max(0,Math.floor((t.y-L-Me-1)*A)),Oe=Math.min(d.height,Math.ceil((t.y-L+Me+1)*A)),mt=ke-le<d.width||Oe-lt<d.height;return mt&&(u.enable(u.SCISSOR_TEST),u.scissor(le,d.height-Oe,Math.max(0,ke-le),Math.max(0,Oe-lt))),u.drawArrays(u.TRIANGLES,0,3),mt&&u.disable(u.SCISSOR_TEST),!0};return addEventListener("scroll",be,{capture:!0,passive:!0}),addEventListener("resize",ge),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),document.body.appendChild(d),re=a.drive(ye),{end:ge,canvas:d}}function uo(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!qt()&&!!Qr()}function ta(t,e={}){wn||ea(t,e,()=>null)?.end()}var Jr=2;function na(t,e={}){let n=0,o=0,a=0,s=0,d=!1,u=ea(t,e,(l,i,f)=>({gather:n,haze:o,front:a*f,ring:s}),()=>d);return u&&{lean:(l,i=l)=>{n=z(l,0,Jr),o=z(i)},ripple:(l,i)=>{a=z(l),s=z(i,0,Jr)},still:()=>{d=!0},end:u.end,canvas:u.canvas}}var ra={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};function sa(t){let e={type:t,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:ra.colorful};return t!=="center"?e:{...e,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:ra.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function br(t){return t.anticipation+Math.max(t.travel*.6,t.linger+t.rimFade,t.linger+t.hairlineLinger+t.hairlineFade,t.particleLife)}function wr(t,e,n,o){let a=(s,d,u)=>{let l=1-s;return 3*l*l*s*d+3*l*s*s*u+s*s*s};return s=>{if(s<=0)return 0;if(s>=1)return 1;let d=0,u=1;for(let l=0;l<24;l++){let i=(d+u)/2;a(i,t,n)<s?d=i:u=i}return a((d+u)/2,e,o)}}var ia=wr(.22,1,.36,1),On=[.22,1,.36,1],aa=ia;function co(t){let e=t.easeX1??.22,n=t.easeY1??1,o=t.easeX2??.36,a=t.easeY2??1;return e===.22&&n===1&&o===.36&&a===1?ia:((e!==On[0]||n!==On[1]||o!==On[2]||a!==On[3])&&(On=[e,n,o,a],aa=wr(Math.min(Math.max(e,0),1),n,Math.min(Math.max(o,0),1),a)),aa)}var oa=wr(.42,0,.58,1),St=(t,e,n)=>{let o=Math.min(Math.max((n-t)/(e-t),0),1);return o*o*(3-2*o)};function xr(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var Cn=60,ho=1.4,fo=.22,mo=.5,po=100,go=.45,bo=.2,wo=.55;function la(t,e,n,o,a,s,d){let u=br(a),l=Math.min(Math.max(t,0),1)*u,i=l-a.anticipation,f=St(0,Math.max(a.anticipation,.001),l),m=Math.min(Math.max(i/a.travel,0),1),M=co(a)(m),S=a.type==="center",L=a.type==="horizontal",F=S?1:ho,$=e.x+e.w/2,_=e.y+e.h/2,T=Math.min(e.w,e.h)/2,A=L?e.h:e.w,D=S?0:Math.max(0,A/2-T),g=L?Math.PI/2:0,E=Math.cos(g),G=Math.sin(g),Y=0;if(!S&&s){let ye=L?s.y-_:s.x-$;Y=Math.min(Math.max(ye/Math.max(A/2,1),-1),1)}let J=Y*A/2*a.orientation,j=Y*a.orientation*go,Q=g+j,X=St(0,.45,M),ee=Math.cos(Q),we=Math.sin(Q),ie=0;for(let ye=0;ye<4;ye++){let v=(ye&1?n:0)-$-J*E,ne=(ye&2?o:0)-_-J*G;ie=Math.max(ie,Math.hypot((ee*v+we*ne)*F,-we*v+ee*ne))}let te=ie+(a.swell+Cn)*F,ve=1-St(bo,wo,m),me=T+Math.max(a.launchGap,0),W=i<0?me+a.inhale*(1-f):me+(te+po-me)*M,re=Math.min(mo*Math.max(a.gatherGlow,0),1),ge=T-a.rimSoftness,be=ie+(a.rimSoftness+a.swell)*F,w=d??xr(),xe=St(0,.1,M);return w.ox=$+J*xe*E,w.oy=_+J*xe*G,w.tilt=g+j*xe,w.spine=D*(1-X),w.radius=W,w.moved=M,w.squash=1+(F-1)*St(0,.5,M),w.time=l,w.energy=St(0,.05,m)*ve,w.swell=a.swell*St(0,.3,M),w.width=n,w.height=o,w.gravity=a.pull*f*(1-St(0,fo,i)),w.glow=i<0?re*f:(re+(1-re)*St(0,.07,m))*ve,w.clearRadius=ge+(be-ge)*oa((i-a.linger)/Math.max(a.rimFade,.01)),w.hairClearRadius=ge+(be-ge)*oa((i-a.linger-a.hairlineLinger)/Math.max(a.hairlineFade,.01)),w.rim=a.rimStrength*St(0,.1,m)*(1-St(.9,1,l/u)),w.sparkle=St(0,Math.max(a.anticipation,.001)*.35,l),w.flying=Math.max(i,0),w.launched=i>0,w.hasCleared=W>te,w.ring=S,w.sideways=L,w.hold=S?T:0,w}var xn=7,xo=new Float32Array(xn*3),gr=(t,e,n)=>{let o=Math.sin(t*e+n)*43758.5453;return o-Math.floor(o)};function ua(t,e,n,o,a){let s=Math.max(e/2-o,0),d=Math.max(n/2-o,0),u=4*(s+d+.5*Math.PI*o),l=xo;for(let i=0;i<xn;i++){let f=gr(i,12.9898,1.3),m=gr(i,78.233,4.1),M=gr(i,39.425,2.7),S=u*(i+.35*f)/xn+t*(-22+44*m)*(1+2*a),L=u/xn*(.2+.25*M),F=(.25+.3*a)*Math.sin(t*(1.1+1.2*f)*(1+a)+i*2.4);l[i*3]=S,l[i*3+1]=L,l[i*3+2]=(.2+2.6*m)*(1+F)}return l}var vo=.22,yo=.3,Kn=(t,e,n)=>{let o=Math.sin(t*12.9898+e*78.233+n*37.719)*43758.5453;return o-Math.floor(o)};function ca(t){let e=[];for(let n=0;n<Math.round(t.particleCount);n++){let o=n+1,a=d=>o*d%1,s=a(.5497004779);e.push({index:o,column:(a(.7548776662)*2-1)*.92,heading:a(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(a(.8191725134)),drift:15+50*a(.6710436067),sway:3+11*a(.4142135624),swayRate:2.5+3.5*a(.7320508076),twinkleRate:8+12*a(.2360679775),phase:a(.6180339887)*2*Math.PI,life:t.particleLife*(.4+.6*a(.6457513111)),size:t.particleSize*(.55+.45*s*s),brightness:.3+.7*a(.6055512755),hop:.16+.14*a(.1231056256),hopOffset:a(.472135955)})}return e}function da(t,e,n,o,a={x:0,y:0,a:0}){let s=.5+.5*Math.sin(e.time*t.twinkleRate+t.phase),d=t.brightness*(.7+.3*s),u=Math.min(Math.max(o.particleSpread,0),1),l=n.x+n.w/2,i=n.y+n.h/2;if(!e.launched){let A=e.time/t.hop+t.hopOffset,D=Math.floor(A),g=A-D,E=St(0,.25,g)*(1-St(.55,1,g)),G=1-St(o.anticipation*.75,o.anticipation,e.time),Y=e.sparkle*E*G*d*o.gatherDots;if(e.ring){let w=Kn(t.index,D,1)*2*Math.PI,xe=Math.min(n.w,n.h)/2+o.particleGap+o.particleFlight,v=xe+Math.max(o.particleReach-xe,0)*Kn(t.index,D,2)-o.particleFlight*g*g;return a.x=l+Math.cos(w)*v,a.y=i+Math.sin(w)*v,a.a=Y,a}let J=(e.sideways?n.h:n.w)/2,j=(e.sideways?n.w:n.h)/2,Q=(Kn(t.index,D,1)*2-1)*(J+24),X=o.particleGap+o.particleFlight,ee=X+Math.max(o.particleReach-X,0)*Kn(t.index,D,2),we=Math.min(n.w,n.h)/2,ie=j+ee,te=Math.min(Math.max(Q,-J+we),J-we),ve=e.sideways?l+ie:l+Q,me=e.sideways?i+Q:i-ie,W=(e.sideways?l+j:l+te)-ve,re=(e.sideways?i+te:i-j)-me,ge=Math.max(Math.hypot(W,re),1),be=o.particleFlight*g*g;return a.x=ve+W/ge*be,a.y=me+re/ge*be,a.a=Y,a}let m=(1-St(t.life*.55,t.life,e.flying))*d,M=t.sway*Math.sin(t.swayRate*e.flying+t.phase)*Math.min(e.flying/.25,1);if(e.ring){let A=Math.min(n.w,n.h)/2,D=A+((e.radius-A)*t.pace+t.drift*e.flying)*u,g=Math.cos(t.heading),E=Math.sin(t.heading);return a.x=e.ox+g*D-E*M,a.y=e.oy+E*D+g*M,a.a=m,a}let S=Math.min(n.w,n.h)/2,L=1+vo*e.moved*t.pace*u,F=t.column*(e.sideways?n.h:n.w)/2*L+M,$=(S+(e.radius-S)*t.pace*u)*(1-yo*t.column*t.column)+t.drift*e.flying*u,_=Math.cos(e.tilt),T=Math.sin(e.tilt);return a.x=e.ox+_*F+T*$,a.y=e.oy+T*F-_*$,a.a=m,a}function jn(t){let e=l=>{let i=l/255;return i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4)},[n,o,a]=[e(t[0]),e(t[1]),e(t[2])],s=Math.cbrt(.4122214708*n+.5363325363*o+.0514459929*a),d=Math.cbrt(.2119034982*n+.6806995451*o+.1073969566*a),u=Math.cbrt(.0883024619*n+.2817188376*o+.6299787005*a);return[.2104542553*s+.793617785*d-.0040720468*u,1.9779984951*s-2.428592205*d+.4505937099*u,.0259040371*s+.7827717662*d-.808675766*u]}var vr=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Mo=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,So=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,Eo=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform vec3 uLumps[${xn}];
out vec4 outColor;

const float coverZone = ${Cn.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${xn}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // \u2500\u2500\u2500 The two screens, through the swell (waveLens) \u2500\u2500\u2500
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // \u2500\u2500\u2500 The colour (waveBand) \u2500\u2500\u2500
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow((d - 30.0) / 50.0, 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow((d + 84.0) / 72.0, 2.0)));
  lab.yz *= 1.22;
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * exp(-pow((d + 8.0) / 26.0, 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    vec3 hair = mix(oklabToSRGB(rimLab), vec3(1.0), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition \u2014
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,To=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,Ro=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  outColor = vec4(vec3(1.0) * a * cov, a * cov);
}`;function ha(t,e,n){let o=t.createShader(e);if(t.shaderSource(o,n),t.compileShader(o),!t.getShaderParameter(o,t.COMPILE_STATUS))throw new Error(`${e===t.VERTEX_SHADER?"vertex":"fragment"} shader: ${t.isContextLost()?"context lost":t.getShaderInfoLog(o)}`);return o}function Zn(t,e,n){let o=t.createProgram();if(t.attachShader(o,ha(t,t.VERTEX_SHADER,e)),t.attachShader(o,ha(t,t.FRAGMENT_SHADER,n)),t.bindAttribLocation(o,0,"aPos"),t.bindAttribLocation(o,0,"aDot"),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(o)||"link");let a=new Map;return{p:o,loc:d=>(a.has(d)||a.set(d,t.getUniformLocation(o,d)),a.get(d))}}var ko=["uC0","uC1","uC2","uR0","uR1","uR2"],vn=7;function fa(t){let e=t;return{w:e.naturalWidth||e.videoWidth||e.displayWidth||e.width||1,h:e.naturalHeight||e.videoHeight||e.displayHeight||e.height||1}}var Jn=class{constructor(e,n={}){st(this,"canvas",e);st(this,"gl");st(this,"quad");st(this,"dots");st(this,"main");st(this,"blur");st(this,"copy");st(this,"dot");st(this,"screens",{content:null,revealed:null});st(this,"blank",null);st(this,"sizePt",{w:1,h:1});st(this,"farBlur",-1);st(this,"field",new Float32Array(19));st(this,"dotsSize",0);st(this,"pal",new Float32Array(27));st(this,"palKey",null);st(this,"ahead",new Float32Array(3));st(this,"behind",new Float32Array(3));st(this,"alpha");st(this,"ok");st(this,"scratches",new Map);this.alpha=!!n.alpha;let o=e.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!o,this.gl=o,!o){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=Zn(o,vr,Eo),this.blur=Zn(o,vr,Mo),this.copy=Zn(o,vr,So),this.dot=Zn(o,To,Ro),this.quad=o.createBuffer(),o.bindBuffer(o.ARRAY_BUFFER,this.quad),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),o.STATIC_DRAW),this.dots=o.createBuffer()}get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,n,o,a=!1){let s=this.gl,d=s.createTexture();return s.bindTexture(s.TEXTURE_2D,d),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o?s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,o):s.texImage2D(s.TEXTURE_2D,0,s.RGBA,e,n,0,s.RGBA,s.UNSIGNED_BYTE,null),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,a?s.LINEAR_MIPMAP_LINEAR:s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),a&&s.generateMipmap(s.TEXTURE_2D),d}target(e,n){let o=this.gl,a=this.texture(e,n),s=o.createFramebuffer();return o.bindFramebuffer(o.FRAMEBUFFER,s),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,a,0),{tex:a,fb:s,w:e,h:n}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){let n=this.gl;n.useProgram(e.p),n.bindBuffer(n.ARRAY_BUFFER,this.quad),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.drawArrays(n.TRIANGLE_STRIP,0,4)}blurred(e,n,o,a,s){let d=this.gl,u=n/this.sizePt.w,l=a*u,i=Math.max(1,Math.round(l/5)),f=Math.max(1,Math.round(n/i)),m=Math.max(1,Math.round(o/i)),M=s;(!M||M.w!==f||M.h!==m)&&(this.drop(M),M=this.target(f,m));let S=this.scratch(f,m);d.viewport(0,0,f,m),d.bindFramebuffer(d.FRAMEBUFFER,M.fb),d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,e),d.useProgram(this.copy.p),d.uniform1i(this.copy.loc("uTex"),0),d.uniform1f(this.copy.loc("uLod"),Math.log2(i)),this.quadDraw(this.copy);let L=l/i;return d.useProgram(this.blur.p),d.uniform1i(this.blur.loc("uTex"),0),d.uniform1f(this.blur.loc("uSigma"),Math.max(L,.01)),d.bindFramebuffer(d.FRAMEBUFFER,S.fb),d.bindTexture(d.TEXTURE_2D,M.tex),d.uniform2f(this.blur.loc("uStep"),1/f,0),this.quadDraw(this.blur),d.bindFramebuffer(d.FRAMEBUFFER,M.fb),d.bindTexture(d.TEXTURE_2D,S.tex),d.uniform2f(this.blur.loc("uStep"),0,1/m),this.quadDraw(this.blur),d.bindFramebuffer(d.FRAMEBUFFER,null),M}scratch(e,n){let o=`${e}x${n}`,a=this.scratches.get(o);return a||(a=this.target(e,n),this.scratches.set(o,a)),a}setScreen(e,n,o,a,s="content"){if(!this.ok)return;let d=this.gl,{w:u,h:l}=fa(e);this.sizePt.w=n,this.sizePt.h=o;let i=this.screens[s];i&&(i.w!==u||i.h!==l)&&(this.dropScreen(i),i=null),i?(d.bindTexture(d.TEXTURE_2D,i.sharp),d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,e),d.generateMipmap(d.TEXTURE_2D)):i={sharp:this.texture(u,l,e,!0),near:null,far:null,w:u,h:l},i.near=this.blurred(i.sharp,i.w,i.h,vn,i.near),i.far=this.blurred(i.sharp,i.w,i.h,Math.max(a,vn),i.far),this.screens[s]=i,this.farBlur=a}setSize(e,n){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(n,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,n,o,a){if(!this.ok)return;let s=this.screens[e];if(!s)return;let{w:d,h:u}=fa(n);if(o<0||a<0||o+d>s.w||a+u>s.h)return;let l=this.gl;l.bindTexture(l.TEXTURE_2D,s.sharp),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texSubImage2D(l.TEXTURE_2D,0,o,a,l.RGBA,l.UNSIGNED_BYTE,n),l.generateMipmap(l.TEXTURE_2D)}reblur(e){if(!this.ok)return;let n=this.screens[e];n&&(n.near=this.blurred(n.sharp,n.w,n.h,vn,n.near),n.far=this.blurred(n.sharp,n.w,n.h,Math.max(this.farBlur,vn),n.far))}setBlur(e){if(!(!this.ok||e===this.farBlur)){this.farBlur=e;for(let n of[this.screens.content,this.screens.revealed])n&&(n.far=this.blurred(n.sharp,n.w,n.h,Math.max(e,vn),n.far))}}clear(){if(!this.ok)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,n,o,a,s={}){if(!this.ok)return;let d=this.screens.content;if(!d&&!this.alpha)return;if(!e&&this.alpha){this.clear();return}let u=s.same?d:this.screens.revealed??d,l=this.gl,i=this.canvas.width,f=this.canvas.height;l.bindFramebuffer(l.FRAMEBUFFER,null),l.viewport(0,0,i,f),l.disable(l.BLEND);let m=this.main;l.useProgram(m.p);let M=d?null:this.blankTexture();for(let D=0;D<6;D++){let g=D<3?d:u,E=g?D%3===0?g.sharp:D%3===1?g.near.tex:g.far.tex:M;l.activeTexture(l.TEXTURE0+D),l.bindTexture(l.TEXTURE_2D,E),l.uniform1i(m.loc(ko[D]),D)}l.uniform2f(m.loc("uSize"),this.sizePt.w,this.sizePt.h),l.uniform2f(m.loc("uPx"),i,f);let S=!!e;if(l.uniform1i(m.loc("uLive"),S?1:0),!e){l.uniform1i(m.loc("uRevealed"),0),this.quadDraw(m);return}let L=d?Math.min(Math.max(s.gain??1,0),1):0,F=e.energy*L,$=e.gravity*L,_=this.field;_[0]=e.ox,_[1]=e.oy,_[2]=e.spine,_[3]=e.radius,_[4]=e.squash,_[5]=e.time,_[6]=F,_[7]=e.swell,_[8]=e.width,_[9]=e.height,_[10]=$,_[11]=e.glow,_[12]=e.clearRadius,_[13]=e.rim,_[14]=e.tilt,_[15]=e.ring?1:0,_[16]=e.hold,_[17]=e.launched?1:0,_[18]=e.hairClearRadius,l.uniform1fv(m.loc("uF"),_);let T=F>0;l.uniform1i(m.loc("uContent"),e.hasCleared?0:1),l.uniform1i(m.loc("uRevealed"),e.launched?1:0),l.uniform1i(m.loc("uLens"),T||$>0?1:0),l.uniform1i(m.loc("uSame"),s.same||u===d?1:0),l.uniform1i(m.loc("uRound"),s.round?1:0),l.uniform1f(m.loc("uFloor"),Math.min(Math.max(s.floor??(this.alpha?0:1),0),1)),l.uniform1f(m.loc("uRelease"),Math.max(s.release??0,0)),l.uniform1f(m.loc("uAmplitude"),n.amplitude),l.uniform1f(m.loc("uLensWidth"),n.lensWidth),l.uniform1f(m.loc("uAberration"),n.aberration),l.uniform1f(m.loc("uBlur"),T?Math.max(n.blur,vn):0),l.uniform1f(m.loc("uBlurAhead"),n.blurAhead),l.uniform1f(m.loc("uBlurBehind"),n.blurBehind),l.uniform1f(m.loc("uNear"),vn);let A=Math.min(n.palette.colors.length,9);if(this.palKey!==n.palette){this.palKey=n.palette;for(let D=0;D<A;D++)this.pal.set(jn(n.palette.colors[D]),D*3);this.ahead.set(jn(n.palette.ahead)),this.behind.set(jn(n.palette.behind))}if(l.uniform3fv(m.loc("uPal"),this.pal),l.uniform1i(m.loc("uPalCount"),Math.max(A,1)),l.uniform3fv(m.loc("uAhead"),this.ahead),l.uniform3fv(m.loc("uBehind"),this.behind),l.uniform1f(m.loc("uLead"),n.lead),l.uniform1f(m.loc("uTail"),n.tail),l.uniform1f(m.loc("uStrength"),n.strength),l.uniform1f(m.loc("uRimWidth"),n.rimWidth),l.uniform1f(m.loc("uRimSoftness"),n.rimSoftness),l.uniform1f(m.loc("uCorner"),n.cornerRadius),l.uniform1f(m.loc("uUneven"),n.rimUnevenness),l.uniform1f(m.loc("uPulse"),n.rimPulse),l.uniform1f(m.loc("uHairW"),n.hairlineWidth),l.uniform1f(m.loc("uHairO"),n.hairlineOpacity),l.uniform1f(m.loc("uHairWhite"),n.hairlineWhite),l.uniform3fv(m.loc("uLumps"),o),this.quadDraw(m),a&&a.count>0){let D=this.dot;l.enable(l.BLEND),l.blendFunc(l.ONE,l.ONE_MINUS_SRC_ALPHA),l.useProgram(D.p),l.uniform2f(D.loc("uSize"),this.sizePt.w,this.sizePt.h);let g=i/this.sizePt.w;l.uniform1f(D.loc("uScale"),g),l.uniform1f(D.loc("uPoint"),Math.ceil((n.particleSize+1)*g)+2),l.bindBuffer(l.ARRAY_BUFFER,this.dots),this.dotsSize<a.data.length&&(l.bufferData(l.ARRAY_BUFFER,a.data.byteLength,l.DYNAMIC_DRAW),this.dotsSize=a.data.length),l.bufferSubData(l.ARRAY_BUFFER,0,a.data,0,a.count*3),l.enableVertexAttribArray(0),l.vertexAttribPointer(0,3,l.FLOAT,!1,0,0),l.drawArrays(l.POINTS,0,a.count),l.disable(l.BLEND)}}prime(e,n,o,a,s={}){if(!this.ok)return;let d=this.gl;d.enable(d.SCISSOR_TEST),d.scissor(0,0,1,1),this.render(e,n,o,a,s),d.disable(d.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let e=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null;for(let n of this.scratches.values())this.drop(n);this.scratches.clear();for(let n of[this.main,this.blur,this.copy,this.dot])e.deleteProgram(n.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}};var Co=["top","bottom","left","right","center"],Pn={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},Mr=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,ma=200,er=["pointerdown","wheel","keydown"],Lo=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,Ao=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`,Ln;function pa(){if(Ln!==void 0)return Ln;Ln=null;let t=document.createElement("canvas"),e=t.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!e)return null;let n=(l,i)=>{let f=e.createShader(l);return f?(e.shaderSource(f,i),e.compileShader(f),f):null},o=n(e.VERTEX_SHADER,Lo),a=n(e.FRAGMENT_SHADER,Ao),s=e.createProgram();if(!o||!a||!s)return null;if(e.attachShader(s,o),e.attachShader(s,a),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",e.getShaderInfoLog(a)),null;e.useProgram(s),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let d=e.getAttribLocation(s,"a");e.enableVertexAttribArray(d),e.vertexAttribPointer(d,2,e.FLOAT,!1,0,0);let u={};for(let l of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])u[l]=e.getUniformLocation(s,l);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{t.remove(),Ln=void 0}),ga(),Ln={canvas:t,gl:e,at:u,hue:Math.random()*.4,born:performance.now()},Ln}function ga(){if(document.querySelector("style[data-sweep-css]"))return;let t=document.createElement("style");t.setAttribute("data-sweep-css",""),t.textContent=Mr,document.head.appendChild(t)}function tr(t){let e=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),n=e.nextNode();for(;n;){let o=!0;if(!t.has(n)&&!n.hasAttribute("data-glass-gather")&&!n.hasAttribute("data-sweep-band")){let a=getComputedStyle(n),s=a.getPropertyValue("view-transition-name");s&&s!=="none"&&(n.setAttribute("data-sweep-unnamed",""),t.add(n)),o=a.display!=="none"}n=o?e.nextNode():Po(e)}}function Po(t){do if(t.nextSibling())return t.currentNode;while(t.parentNode());return null}function ba(t){for(let e of t)e.removeAttribute("data-sweep-unnamed");t.clear()}var _n,Bo=393*852,Fo=9e6,Do={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function wa(){if(_n!==void 0)return _n;_n=null;let t=document.createElement("canvas"),e=new Jn(t,{alpha:!0});if(!e.ok)return null;t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";let n=()=>{let a=document.createElement("canvas");return a.setAttribute("aria-hidden","true"),a.setAttribute("data-glass-skip",""),a.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",a},o={canvas:t,renderer:e,pictures:[n(),n()],cut:null};t.addEventListener("webglcontextlost",()=>{t.remove();for(let a of o.pictures)a.remove();_n=void 0}),ga();try{let a=document.createElement("style");a.setAttribute("data-sweep-cut",""),document.head.appendChild(a);let s=a.sheet;s&&(s.insertRule("html[data-sweep]::view-transition-old(root) {}",0),s.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),o.cut=[s.cssRules[0],s.cssRules[1]])}catch{}return _n=o,o}var Go=t=>{let[e,n,o]=va(t);return[e*255,n*255,o*255]},Qn=(t,e,n)=>[t[0]+(e[0]-t[0])*n,t[1]+(e[1]-t[1])*n,t[2]+(e[2]-t[2])*n];function zo(t,e){if(t){let[o,a,s,d]=[0,1,2,3].map(u=>Go(t[u%t.length]));return{colors:[a,s,o,d,a,Qn(s,d,.5),Qn(a,o,.5)],ahead:d,behind:o}}let n=o=>[0,1,2].map(a=>z(e.a[a]+e.b[a]*Math.cos(2*Math.PI*(e.c[a]*o+e.d[a])))*255);return{colors:[0,1,2,3,4,5,6].map(o=>n(o/7)),ahead:Qn(n(.2),[255,255,255],.45),behind:Qn(n(.7),[0,0,0],.3)}}function Oo({point:t,keep:e,under:n,span:o,above:a,work:s,change:d,S:u,from:l,colors:i,taken:f,engine:m,w:M}){Vt=!0;let S=!1,L=!1,F=()=>{},$=e instanceof HTMLElement?e:null,_=$?.contains(document.activeElement)?document.activeElement:null;$&&($.inert=!0);let T=()=>{!$||!$.inert||($.inert=!1,_?.isConnected&&document.activeElement===document.body&&_.focus({preventScroll:!0}))},{canvas:A,renderer:D,pictures:g}=M,E=document.documentElement,G=innerWidth,Y=innerHeight,J=f?.lean.canvas.isConnected?f:null,j=J?J.lean:Ea(t,o,e,a),Q=J?.gather??0,X=J?.haze??0,ee=Ta(e,t,u.sink,Q),we=()=>u.beat>0?An(u.beat):void 0,ie=l==="center",te=ie?"center":l==="left"||l==="right"?"horizontal":"vertical",ve=l==="right",me=l==="top",W=z(Math.sqrt(G*Y/Bo),.6,2.2),re=G/W,ge=Y/W,be=sa(te),w=be;for(let[P,oe]of Object.entries({...Do,...u.wave}))typeof oe=="number"&&Number.isFinite(oe)&&(w[P]=oe);be.palette=zo(i,u.palette),be.cornerRadius=0,be.hairlineWidth/=Math.sqrt(W),be.particleSize/=Math.sqrt(W);let xe=br(be),ye=ca(be),v={data:new Float32Array(ye.length*3),count:0},ne=xr(),Me={x:0,y:0,a:0},le=ie&&n?.isConnected?n.getBoundingClientRect():null,ke=ve?G-t.x:t.x,lt=me?Y-t.y:t.y,Oe;if(ie)Oe=le&&le.width>0?{x:le.left,y:le.top,w:le.width,h:le.height}:{x:ke-29*W,y:lt-29*W,w:58*W,h:58*W};else if(te==="horizontal"){let P=Math.min(Y*.5,240*W);Oe={x:-20*W,y:lt-P/2,w:40*W,h:P}}else{let P=Math.min(G-48*W,345*W);Oe={x:ke-P/2,y:Y-20*W,w:P,h:40*W}}let mt={x:Oe.x/W,y:Oe.y/W,w:Oe.w/W,h:Oe.h/W},Le=Math.min(2,devicePixelRatio||1,Math.sqrt(Fo/(G*Y))),pt=Math.max(1,Math.round(G*Le)),ue=Math.max(1,Math.round(Y*Le)),wt=P=>P.hasAttribute("data-glass-skip")||P===e,pe=(P,oe)=>{let ce=g[P];ce.isConnected||document.body.appendChild(ce),(ce.width!==pt||ce.height!==ue)&&(ce.width=pt,ce.height=ue);let Ee=ce.getContext("2d");return Ee?(Ee.setTransform(ve?-Le:Le,0,0,me?-Le:Le,ve?pt:0,me?ue:0),Ee.globalAlpha=1,Ee.fillStyle=bn(document.body),Ee.fillRect(0,0,G,Y),gn(Ee,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:G,bottom:Y},skip:wt}),D.setScreen(ce,re,ge,be.blur,oe),!0):!1};A.width=pt,A.height=ue,A.style.width=`${G}px`,A.style.height=`${Y}px`,A.style.transform=ve||me?`scale(${ve?-1:1}, ${me?-1:1})`:"",D.clear();let Te=(P=0,oe=0)=>{let ce=ne.radius-Cn;if(ce<=0)return"none";let Ee=[],Se=(se,Ae)=>Ee.push(`${(se-P).toFixed(1)}px ${(Ae-oe).toFixed(1)}px`);for(let[se,Ae]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])Se(se*G,Ae*Y);let q=Math.cos(ne.tilt),fe=Math.sin(ne.tilt);for(let se=0;se<=56;se++){let Ae=se/56*Math.PI*2,Ve=((Math.cos(Ae)>=0?ne.spine:-ne.spine)+ce*Math.cos(Ae))/ne.squash,ft=ce*Math.sin(Ae),Gt=(ne.ox+q*Ve-fe*ft)*W,Wt=(ne.oy+fe*Ve+q*ft)*W;Se(ve?G-Gt:Gt,me?Y-Wt:Wt)}return`polygon(evenodd, ${Ee.join(", ")})`},B=Cn+be.swell+12,K="waiting",O=performance.now(),V=0,ae=0,We=0,_e=1,et={gather:Q,haze:X},De=!1,Ie=null,Be=null,de=new Set,Ge=()=>{for(let P of M.cut??[])P.style.clipPath=""},he=()=>{let P=!!Ie&&!ne.hasCleared;Ie?.skipTransition(),j?.end(),j=null,T(),P&&De&&(De=!1,pe(1,"content"))},ze=P=>{he(),P instanceof PointerEvent&&P.isPrimary&&P.button===0&&ya(P)},je=()=>{if(!L){L=!0,Ie=null,Be?.cancel(),Be=null,Ge();for(let P of er)removeEventListener(P,ze,!0);E.removeAttribute("data-sweep"),ba(de),e?.removeAttribute("data-sweep-kept"),K==="run"&&!S&&he()}},qe=()=>{S||(We=performance.now(),_e=et.gather,K="run")},ut=P=>P.catch(()=>{}).then(()=>{S||(he(),De=!1,pe(0,"content"),requestAnimationFrame(qe))}),ct=()=>{if(S)return;K="turn",j?.still(),pe(0,"content"),document.body.appendChild(A),tr(de),E.setAttribute("data-sweep",""),le&&e?.setAttribute("data-sweep-kept","");let P=Promise.resolve(),oe=!1,ce=document.startViewTransition(async()=>{P=Promise.resolve().then(d),oe=!await Promise.race([P.then(()=>!0,()=>!0),An(ma).then(()=>!1)]),!oe&&!S&&(De=pe(1,"revealed"),tr(de))});Ie=ce,ce.finished.catch(()=>{}).then(je),ce.ready.then(()=>{if(S){ce.skipTransition();return}if(oe){ce.skipTransition(),ut(P);return}if(le)try{Be=E.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),Be.pause()}catch{}for(let Ee of er)addEventListener(Ee,ze,{capture:!0,passive:!0});qe()},()=>{S||ut(P)})},rt=()=>{if(S)return;S=!0,F(),ln===dt&&(ln=null),j?.end(),j=null,ee.end();let P=Ie;Ie=null,P?.skipTransition(),je(),Ge(),D.lost||D.clear(),A.remove(),Vt=!1,T()},dt=()=>{K==="run"&&rt()};ln=dt,Promise.all([s,An(u.gather)]).then(we).then(()=>{S||(V=performance.now(),ae=et.gather,K="snap")},rt);let Pt=le?Math.max(...[le.left,le.right].flatMap(P=>[le.top,le.bottom].map(oe=>Math.hypot(P-(le.left+le.width/2),oe-(le.top+le.height/2))))):0;return F=m.drive(()=>{if(S||!Vt)return!1;let P=performance.now(),{gather:oe,haze:ce}=et;if(K==="waiting"||K==="snap"){let Ee=z((P-O)/(u.gather+u.beat));if(oe=Q+Math.max(0,u.hold-Q)*Ot(Ee)*Ee,ce=X,K==="snap"){let Se=Math.max(u.strike,ae),q=Se>0?u.snap*(1-ae/Se):0,fe=q>0?z((P-V)/q):1;if(oe=ae+(Se-ae)*xa(fe),ce=X+(1-X)*Ot(fe),fe>=1)return et={gather:oe,haze:ce},j?.lean(oe,ce),ee.to(oe),ct(),!0}}else if(K==="run"){if(D.lost)return rt(),!1;let Ee=P-We,Se=z(Ee/(xe*1e3)),q=Math.max(0,1-Ee/Math.max(1,u.letGo))**2;if(oe=_e*q,ce=Math.min(1,_e)*q,Se>=1)return rt(),!1;if(la(Se,mt,re,ge,be,null,ne),Ie){if(ne.hasCleared)he();else if(M.cut){M.cut[0].style.clipPath=Te();let se=j?.canvas.getBoundingClientRect();M.cut[1].style.clipPath=se?Te(se.left,se.top):""}Be&&(Be.currentTime=Ot(z((ne.radius*W-Pt-24)/(.3*Y)))*1e3)}let fe=0;for(let se of ye)da(se,ne,mt,be,Me),!(Me.a<=.002)&&(v.data[fe*3]=Me.x,v.data[fe*3+1]=Me.y,v.data[fe*3+2]=Math.floor(se.size*10)+Math.min(Me.a,.999),fe++);v.count=fe,D.setSize(re,ge),D.setBlur(be.blur),D.render(ne,be,ua(Se*xe,re,ge,0,be.rimPulse),v,{floor:0,gain:1,round:!0,same:!De,release:De?B:0})}return et={gather:oe,haze:ce},j?.lean(oe,ce),ee.to(oe),!0}),!0}var Ot=t=>t*t*(3-2*t),xa=t=>1-(1-t)**3,va=t=>{let e=t.replace("#",""),n=parseInt(e.length===3?e.replace(/./g,"$&$&"):e,16)||0;return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]},An=t=>new Promise(e=>setTimeout(e,t));function ya(t){let e=a=>{if(o(),a.target!==document.documentElement)return;let s=document.elementFromPoint(t.clientX,t.clientY);!(s instanceof HTMLElement)||s===document.documentElement||(a.stopImmediatePropagation(),s.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),s.click())},n=setTimeout(()=>o(),1500),o=()=>{clearTimeout(n),removeEventListener("click",e,!0)};addEventListener("click",e,!0)}function _o({zone:t,along:e,lag:n,center:o,sideways:a,far:s}){let l=n+t,i=Math.ceil((l+t+1.5*e)/4),f=i*4,m=document.createElement("canvas");m.width=a?i:96,m.height=a?96:i;let M=m.getContext("2d");if(!M)return null;let S=M.createImageData(m.width,m.height);for(let $=0;$<96;$++){let _=z((($+.5)/96-o)/.5,-1,1),T=l-n*_*_;for(let A=0;A<i;A++){let D=z(((A+.5)*4-T+t)/(2*t)),g=s?i-1-A:A;S.data[(a?$*m.width+g:g*m.width+$)*4+3]=Math.round(255*D*D*(3-2*D))}}M.putImageData(S,0,0);let L=m.toDataURL("image/png"),F=new Image;return F.src=L,F.decode?.().catch(()=>{}),{url:L,length:f,crest:l,read:F}}var Vt=!1,ln=null,Ma=()=>Vt,Sa=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,Ea=(t,e,n,o)=>na(t,{span:e??Math.min(innerWidth,innerHeight),keep:n,above:o,skip:n&&(a=>a===n)});function Ta(t,e,n,o){let a=n>0&&t instanceof HTMLElement?t:null;if(!a)return{to:u=>{},end:()=>{}};let s=a.getBoundingClientRect(),d={origin:a.style.transformOrigin,transform:a.style.transform};return a.style.transformOrigin=`${e.x-s.left}px ${e.y-s.top}px`,{to:u=>{a.style.transform=`scale(${(1/(1+n*bt.pull*Math.max(0,u-o))).toFixed(4)})`},end:()=>{a.style.transformOrigin=d.origin,a.style.transform=d.transform}}}var yr=null;function Ra({at:t,keep:e,under:n=e,span:o,above:a,tune:s,work:d,change:u,...l}){let i={...Pn,...s},f=l.from??i.from,m=l.colors!==void 0?l.colors:i.colors,M=yr;yr=null,Vt&&ln&&ln();let S=Sa()&&!Vt?qt():null,L=S&&i.look==="wave"?wa():null;if(S&&L)return Oo({point:t,keep:e,under:n,span:o,above:a,work:d,change:u,S:i,from:f,colors:m?.length?m:null,taken:M,engine:S,w:L});let F=S&&pa();if(!S||!F)return M?.lean.end(),!1;Vt=!0;let $=!1,_=!1,T=()=>{},A=e instanceof HTMLElement?e:null,D=A?.contains(document.activeElement)?document.activeElement:null;A&&(A.inert=!0);let{canvas:g,gl:E,at:G}=F,Y=document.documentElement,J=innerWidth,j=innerHeight,Q=Math.min(2,devicePixelRatio||1),X=M?.lean.canvas.isConnected?M:null,ee=X?X.lean:Ea(t,o,e,a),we=X?.gather??0,ie=X?.haze??0,te=Ta(e,t,i.sink,we),ve=()=>i.beat>0?An(i.beat):void 0,me=m?.length?m:null,W=f==="center",re=f==="left"||f==="right",ge=f==="bottom"||f==="right",be=i.wake>0&&!!me,w=Math.max(.2,i.linger),xe=be?w:Math.max(.2,Math.sqrt(4.6/i.tight)),ye=Math.hypot(Math.max(t.x,J-t.x),Math.max(t.y,j-t.y))/j,v=W?{start:0,end:ye+xe}:{start:-.2,end:1+xe+i.curve},ne=z(re?t.y/j:t.x/J),Me=(P,oe)=>{let ce=ge?1-oe:oe;return re?[ce*J,P*j]:[P*J,ce*j]},le=(P,oe=0,ce=0)=>{let Ee=v.start+(v.end-v.start)*P,Se=[],q=(fe,se)=>Se.push(`${(fe-oe).toFixed(1)}px ${(se-ce).toFixed(1)}px`);if(W){let fe=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(let[se,Ae]of fe)q(se*J,Ae*j);for(let se=0;se<=48;se++){let Ae=se/48*Math.PI*2;q(t.x+Math.cos(Ae)*Ee*j,t.y+Math.sin(Ae)*Ee*j)}return`polygon(evenodd, ${Se.join(", ")})`}for(let fe=0;fe<=32;fe++){let se=-.02+1.04*fe/32,Ae=z((se-ne)/.5,-1,1);q(...Me(se,Ee-i.curve*Ae*Ae))}return q(...Me(1.02,Ee+3)),q(...Me(-.02,Ee+3)),`polygon(${Se.join(", ")})`},ke=re?J:j,lt=W?0:Math.max(0,i.soft)*.5*ke/Math.sqrt(i.tight),Oe=lt>0?_o({zone:lt,along:ke,lag:i.curve*ke,center:ne,sideways:re,far:ge}):null,mt=((W?ye:1+i.curve+lt/ke)-v.start)/(v.end-v.start);g.width=Math.round(J*Q),g.height=Math.round(j*Q),g.style.width=`${J}px`,g.style.height=`${j}px`,E.viewport(0,0,g.width,g.height),E.uniform2f(G.uRes,g.width,g.height),E.uniform1f(G.uTight,i.tight),E.uniform2f(G.uTravel,v.start,v.end),E.uniform1f(G.uHue,F.hue),E.uniform1f(G.uBrightness,Y.getAttribute("data-theme")==="dark"?i.dim:i.brightness),E.uniform1f(G.uSwell,i.swell),E.uniform1f(G.uCurve,i.curve),E.uniform1f(G.uCenter,ne),E.uniform1f(G.uFrom,Co.indexOf(f)),E.uniform2f(G.uOrigin,t.x*Q,t.y*Q),E.uniform1f(G.uEdge,i.edge*Q),E.uniform1f(G.uTones,i.tones),E.uniform1f(G.uWake,i.wake*Q),E.uniform1f(G.uLine,Math.max(.5,i.line)*Q),E.uniform1f(G.uDots,i.dots),E.uniform1f(G.uDpr,Q),E.uniform1f(G.uLinger,w);let Le=W&&n?n.getBoundingClientRect():null,pt=()=>{let P=n?.isConnected?n.getBoundingClientRect():null;if(!n||!P||P.width<=0)return;let oe=Math.min(P.width/2,P.height/2,parseFloat(getComputedStyle(n).borderTopLeftRadius)||0);E.uniform4f(G.uUnder,(P.left+P.width/2)*Q,(P.top+P.height/2)*Q,P.width/2*Q,P.height/2*Q),E.uniform1f(G.uUnderR,oe*Q)};E.uniform4f(G.uUnder,0,0,0,0),Le&&pt();let ue=Le?Math.max(Math.hypot(Le.left-t.x,Le.top-t.y),Math.hypot(Le.right-t.x,Le.top-t.y),Math.hypot(Le.left-t.x,Le.bottom-t.y),Math.hypot(Le.right-t.x,Le.bottom-t.y)):0,wt=[(ue+24)/(v.end*j),(ue+24)/(v.end*j)+.3/v.end].map(P=>z(P,0,.98)),pe=P=>1-Ot(z((P-wt[0])/Math.max(.001,wt[1]-wt[0])));if(E.uniform1f(G.uStops,me?1:0),me)for(let P=0;P<4;P++)E.uniform3f(G[`uC${P}`],...va(me[P%me.length]));let{a:Te,b:B,c:K,d:O}=i.palette;E.uniform3f(G.uPalA,Te[0],Te[1],Te[2]),E.uniform3f(G.uPalB,B[0],B[1],B[2]),E.uniform3f(G.uPalC,K[0],K[1],K[2]),E.uniform3f(G.uPalD,O[0],O[1],O[2]),E.clearColor(0,0,0,0),E.clear(E.COLOR_BUFFER_BIT),document.body.appendChild(g);let V=i.hold>=i.strike,ae="waiting",We=performance.now(),_e=0,et=0,De=0,Ie=1,Be=1,de={gather:we,haze:ie,progress:0,strength:0},Ge=null,he=[],ze=new Set,je=()=>{Ge?.skipTransition(),ee?.end(),ee=null},qe=P=>{je(),P instanceof PointerEvent&&P.isPrimary&&P.button===0&&ya(P)},ut=()=>{if(!_){_=!0,Ge=null;for(let P of he)P.cancel();he=[];for(let P of er)removeEventListener(P,qe,!0);Y.removeAttribute("data-sweep"),ba(ze),e?.removeAttribute("data-sweep-kept"),ae==="run"&&!$&&je()}},ct=()=>{$||(De=performance.now(),Ie=de.strength,Be=de.gather,ae="run")},rt=()=>{ae="turn",ee?.still(),tr(ze),Y.setAttribute("data-sweep",""),Le&&e?.setAttribute("data-sweep-kept","");let P=Promise.resolve(),oe=!1,ce=document.startViewTransition(async()=>{P=Promise.resolve().then(u),oe=!await Promise.race([P.then(()=>!0,()=>!0),An(ma).then(()=>!1)]),oe||tr(ze)});Ge=ce,ce.finished.catch(()=>{}).then(ut),ce.ready.then(()=>{if(oe){ce.skipTransition(),P.catch(()=>{}).then(()=>{je(),requestAnimationFrame(ct)});return}let Ee=(se,Ae=0,Ve=0)=>{try{let ft=Y.animate({clipPath:[le(0,Ae,Ve),le(1,Ae,Ve)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:se});ft.pause(),he.push(ft)}catch{}},Se=(se,Ae=0,Ve=0)=>{if(!Oe)return!1;try{let ft=cn=>{let Et=(v.start+(v.end-v.start)*cn)*ke-Oe.crest,at=ge?ke-Et-Oe.length:Et;return re?`${(at-Ae).toFixed(1)}px ${-Ve}px`:`${-Ae}px ${(at-Ve).toFixed(1)}px`},Gt=re?`${Oe.length}px ${j}px`:`${J}px ${Oe.length}px`,Wt=`url("${Oe.url}")`,Ne=Y.animate({maskImage:[Wt,Wt],maskSize:[Gt,Gt],maskRepeat:["no-repeat","no-repeat"],maskPosition:[ft(0),ft(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:se});return Ne.pause(),he.push(Ne),!0}catch{return!1}},q=(se,Ae=0,Ve=0)=>{Se(se,Ae,Ve)||Ee(se,Ae,Ve)};q("::view-transition-old(root)");let fe=ee?.canvas.getBoundingClientRect();if(fe&&q("::view-transition-new(sweep-lean)",fe.left,fe.top),Le)try{let se=Y.animate({opacity:[1,1,0,0],offset:[0,wt[0],wt[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});se.pause(),he.push(se)}catch{}for(let se of er)addEventListener(se,qe,{capture:!0,passive:!0});ct()},()=>P.catch(()=>{}).then(()=>{je(),ct()}))},dt=()=>{if($)return;$=!0,T(),ln===Pt&&(ln=null),ee?.end(),ee=null,te.end();let P=Ge;Ge=null,P?.skipTransition(),ut(),g.remove(),Vt=!1,A&&(A.inert=!1,D?.isConnected&&document.activeElement===document.body&&D.focus({preventScroll:!0}))},Pt=()=>{ae==="run"&&dt()};return ln=Pt,Promise.all([d,An(i.gather)]).then(ve).then(()=>{$||(_e=performance.now(),et=de.gather,ae="snap")},dt),T=S.drive(()=>{if($||!Vt)return!1;let P=performance.now(),{gather:oe,haze:ce,progress:Ee,strength:Se}=de,q={along:0,ring:0};if(ae==="waiting"||ae==="snap"){let fe=z((P-We)/(i.gather+i.beat));if(oe=we+Math.max(0,i.hold-we)*Ot(fe)*fe,ce=V?Math.max(ie,Math.min(1,oe)):ie,Se=(V?1:.55)*Ot(fe),Ee=i.peek*Ot(fe),ae==="snap"){let se=Math.max(i.strike,et),Ae=se>0?i.snap*(1-et/se):0,Ve=Ae>0?z((P-_e)/Ae):1;oe=et+(se-et)*xa(Ve),ce=ie+(1-ie)*Ot(Ve),Se=Math.max(Se,Ot(Ve)),Ve>=1&&rt()}}else if(ae==="run"){let fe=P-De,se=z(fe/i.run),Ae=Math.max(0,1-fe/i.release)**2;oe=Be*Ae,ce=Math.min(1,Be)*Ae;let Ve=i.rippleRun>0?z(fe/i.rippleRun):1;q={along:bt.peek+(1-bt.peek)*(1-(1-Ve)**2.4),ring:i.ripple*(1-Ve)**1.2*Ot(z(fe/i.ramp))},Ee=i.peek+(1-i.peek)*(1-(1-se)**2.4),Se=(be?1-Ot(z((se-.7)/.3)):(1-se)**1.2)*(Ie+(1-Ie)*Ot(z(fe/i.ramp)));for(let ft of he)ft.currentTime=z(Ee)*1e3;if(Ge&&Ee>=mt&&je(),se>=1)return dt(),!1}return de={gather:oe,haze:ce,progress:Ee,strength:Se},ee?.lean(oe,ce),te.to(oe),ee?.ripple(q.along,q.ring),E.uniform1f(G.uTime,(P-F.born)/1e3),E.uniform1f(G.uProgress,Ee),E.uniform1f(G.uAlpha,z(Se*i.alpha,0,1.5)),E.uniform1f(G.uUnderA,ae==="run"?pe(Ee):1),E.uniform1f(G.uDusk,z(i.dusk)*z(oe)),Le&&pt(),E.clear(E.COLOR_BUFFER_BIT),E.drawArrays(E.TRIANGLE_STRIP,0,4),!0}),!0}function Sr(t,e=Pn.from){let n=t.getBoundingClientRect(),o=e==="center"&&t.matches('[role="slider"]'),a={x:o?n.right-n.height/2:n.left+n.width/2,y:n.top+n.height/2},s=0;for(let f of document.querySelectorAll("[data-sweep-above]"))s=Math.max(s,f.getBoundingClientRect().bottom);let d=s<a.y?s:0,u=e==="top"?{x:a.x,y:d}:e==="bottom"?{x:a.x,y:innerHeight}:e==="left"?{x:0,y:a.y}:e==="right"?{x:innerWidth,y:a.y}:a,l=e==="center"&&s<a.y?(a.y-s)/bt.reach:1/0,i=o&&t.querySelector('[data-glass-slide="disc"]')||t;return{at:u,keep:t.closest("[data-sweep-keep]")??t,under:i,span:Math.min(innerWidth,innerHeight,l),above:d,from:e}}function ka(t,e=Pn.from){if(typeof window>"u")return()=>{};let n=0,o=0,a=!1,s=[()=>{if(!t?.isConnected)return;let{at:l,keep:i,span:f,above:m}=Sr(t,e);ta(l,{span:f??Math.min(innerWidth,innerHeight),keep:i,above:m,skip:i&&(M=>M===i)})},()=>{Pn.look==="wave"&&wa()?null:pa()}],d=()=>{if(a)return;let l=!Vt&&!yr&&Sa()&&qt()?s.shift():void 0;if(l){try{l()}catch{}s.length&&u()}},u=()=>{typeof requestIdleCallback=="function"?o=requestIdleCallback(d,{timeout:2e3}):n=window.setTimeout(d,120)};return u(),()=>{a=!0,window.clearTimeout(n),o&&typeof cancelIdleCallback=="function"&&cancelIdleCallback(o)}}Pn.look="wave";var Er=1.08,Wo=1.04,Tr=.08,Io=6,No=.16,Ca={x:24,y:20},Wn={amount:.5,in:30,out:5,even:4,back:12},rr={after:120,apart:50},Rr=24,kr=128,Pr=80,nr=Pr*1.35/120,Uo=.12,Ho=.34,Xo=90,$o=80,La=0,Ga=0;function qo(t,e){let n=()=>{let o=Math.max(La,Ga+rr.after)-performance.now();if(o>0)return t(window.setTimeout(n,o));La=performance.now()+rr.apart,t(0),e()};t(window.setTimeout(n,rr.after))}var Vo=`
${jr}
${Mr}
:where([data-glass-host]){position:relative;isolation:isolate}
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.34s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
@keyframes glass-letter{from{opacity:0;filter:blur(8px) brightness(0)}}
[data-glass-letter]{display:inline-block;animation:glass-letter var(--glass-letter-time,.32s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .012s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`;function or(){if(document.getElementById("liquid-glass-runtime-css"))return;let t=document.createElement("style");t.id="liquid-glass-runtime-css",t.textContent=Vo,document.head.appendChild(t)}var _t=new WeakMap,Qt=new Set,Aa={bendMode:"radial",borderColor:"#ffffff",borderAlpha:.72,borderWidth:1,outlineColor:"#1b3554",outlineAlpha:.09,outlineWidth:.6,frostMix:1,frostEdge:1,saturation:1.48,refraction:1.05,bendDepth:.72,bendCurve:11,dispersion:0,magnify:0,light:0,mirror:0,cursorLight:!1,shadow:0,dark:{tintColor:"#1a202c",tint:.62,borderColor:"#ffffff",borderAlpha:.34,outlineColor:"#000000",outlineAlpha:.22}},Yo={bendMode:"edge",refraction:1.18,dispersion:.12,saturation:1.42,rim:1.28,fresnel:1.24,caustic:.65,mirror:0,cursorLight:!0,shadow:.94,shadowSoftness:1.08,dark:{tintColor:"#141a26",tint:.52,borderColor:"#ffffff",borderAlpha:.3,outlineColor:"#000000",outlineAlpha:.22}},Ko={bendMode:"edge",refraction:1.18,dispersion:.14,saturation:1.38,rim:1.3,fresnel:1.26,caustic:.72,cursorLight:!0,shadow:.9,dark:{tintColor:"#1a2232",tint:.44}},Cr="0 14px 34px rgba(18, 36, 58, 0.075), 0 24px 52px rgba(18, 36, 58, 0.06)",Lr="0 16px 38px rgba(0, 0, 0, 0.42), 0 26px 56px rgba(0, 0, 0, 0.34)";function un(){return document.documentElement.getAttribute("data-theme")==="dark"||document.documentElement.classList.contains("dark")}function ar(t,e={}){if(_t.has(t))return _t.get(t);let n=qt();if(!n)return null;or(),t.setAttribute("data-glass-host","");let o=document.createElement("canvas");o.setAttribute("aria-hidden","true"),o.dataset.glassCanvas="",Object.assign(o.style,{position:"absolute",zIndex:"-1",maxWidth:"none",pointerEvents:"none",width:"0",height:"0"}),t.insertBefore(o,t.firstChild);let a=o.getContext("2d");if(!a)return o.remove(),null;let d=(e.material??"clear")==="clear",u=e.swell??!0,l=e.pull??!0,i=e.live??!1,f=e.backdrop,m=e.except,M=e.trigger,S=Math.max(0,typeof e.slack=="number"?e.slack:e.slack?.x??0),L=Math.max(0,typeof e.slack=="number"?e.slack:e.slack?.y??0),F=typeof e.slack=="object"&&!!e.slack.fixedWidth,$=e.tint??.54,_=e.blur??0,T=e.optics,A=e.restHeight,D=d&&(T?.light??1)>0&&(T?.mirror??1)>0,g=0,E=0,G=null,Y=null,J=[1,1,1],j=[[1,1,1],[1,1,1]],Q=null,X=1,ee=null,we=!1,ie=null,te=1,ve=!1,me=!1,W=!1,re=!1,ge=!1,be=!1,w={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},xe={x:0,v:0},ye={x:0,v:0},v={x:0,v:0},ne={x:1,v:0},Me=0,le=0,ke=0,lt="",Oe="",mt="",Le=de=>{lt!==de&&(lt=de,de?t.style.setProperty("--glass-bend",de):t.style.removeProperty("--glass-bend"))},pt=()=>1+2*Io/Math.max(g,1),ue={canvas:o,ctx:a,dirty:!0,visible:!1,button:u,pull:l&&u,grow:1,step:(de,Ge)=>{if(Ge)return xe.x=ye.x=v.x=xe.v=ye.v=v.v=0,ke=re?1:0,Me=le=0,Le(""),ne.x=1,ue.grow=1,te!==1&&(ue.dirty=!0),te=1,!1;let he=Me>0;Me=Math.max(0,Me-de);let ze=re||he?1:0,je=W||u&&ue.held===!0||he,qe=je?Math.min(Er,pt()):ze?Math.min(Wo,pt()):1,ut=gt(xe,je?1:0,Jt.press,de),ct=gt(ye,ze,Jt.hoverX,de),rt=gt(v,ze,Jt.hoverY,de),dt=gt(ne,qe,Jt.press,de);le=z(le+((he?1:0)-le)*Math.min(1,de*(he?Wn.in:Wn.out))),!he&&le<.004&&(le=0),ke=z(ke+(ze-ke)*Math.min(1,de*(ze>ke?Wn.even:Wn.back)));let Pt=le*Wn.amount*2*Tr;Le(le?`${(1+Pt*(ye.x-ke)*E/Math.max(g,1)).toFixed(4)} ${(1+Pt*(v.x-ke)).toFixed(4)}`:""),ue.grow=ne.x;let P=1-te>.004;return te=P?te+(1-te)*Math.min(1,de*14):1,ut||ct||rt||dt||he||le>0||P||d&&i&&ue.visible},lens:de=>{if(de){g=t.offsetWidth,E=t.offsetHeight;let Ye=getComputedStyle(t),Bt=r=>r.endsWith("%")?Math.min(g,E)*parseFloat(r)/100:parseFloat(r)||0,Tt=Bt(Ye.borderTopLeftRadius);G=Tt>=Math.min(g,E)/2-.5?null:Tt;let Yt=[Tt,Bt(Ye.borderTopRightRadius),Bt(Ye.borderBottomRightRadius),Bt(Ye.borderBottomLeftRadius)];Y=G!==null&&Yt.some(r=>Math.abs(r-Tt)>.01)?Yt:null;let Ft=n.resolveColor(bn(t.parentElement));if(J=[Ft[0],Ft[1],Ft[2]],d){let r=T,c=un()||.2126*J[0]+.7152*J[1]+.0722*J[2]<=.5,b=Ye.getPropertyValue("--glass-tint").trim(),x=Ye.getPropertyValue("--glass-tint-alpha").trim();ie=x?z(parseFloat(x),0,1):null;let h=b||r?.tintColor||(c?r?.dark?.tintColor??"":""),p=h?n.resolveColor(h):null,y=p?[p[0],p[1],p[2]]:c?[.1,.13,.18]:[1,1,1],k=.2126*y[0]+.7152*y[1]+.0722*y[2]>.5?"light":"dark";t.dataset.glassTone!==k&&(t.dataset.glassTone=k),we=c;let C=me?sn(j[0],j[1],te):y,N=me&&C.some((U,Ce)=>Math.abs(U-y[Ce])>.004);j=[C,y];let R=c?{...r,...r?.dark}:r,I=R?.borderColor&&(R.borderAlpha??0)>0?n.resolveColor(R.borderColor):null;Q=I?[[I[0],I[1],I[2]],[I[0],I[1],I[2]]]:null,X=I?z((R?.borderAlpha??0)*I[3]):1;let Z=(R?.outlineAlpha??0)>0?n.resolveColor(R?.outlineColor||"#000000"):null;ee=Z?{color:[Z[0],Z[1],Z[2]],alpha:z((R?.outlineAlpha??0)*Z[3])}:null,te=N?0:1,me=!0,N&&n.wake()}else{let r="glassReady"in t.dataset,c=t.style.transition;t.style.transition="none",r&&delete t.dataset.glassReady;let b=getComputedStyle(t),x=n.resolveColor(b.backgroundColor),h=b.borderTopStyle==="solid"&&parseFloat(b.borderTopWidth)||0,p=n.resolveColor(b.borderTopColor),y=b.backgroundImage!=="none"||b.borderTopStyle!=="solid"&&b.borderTopStyle!=="none";r&&(t.dataset.glassReady="",getComputedStyle(t).backgroundColor),t.style.transition=c;let k=sn(J,[x[0],x[1],x[2]],x[3]),C=h>0&&p[3]>.02?sn(k,[p[0],p[1],p[2]],p[3]):null;ve=y||x[3]<.02&&!C;let N=me?sn(j[0],j[1],te):k,R=me&&Q?sn(Q[0],Q[1],te):C??k,I=me&&(N.some((Z,U)=>Math.abs(Z-k[U])>.004)||!!Q!=!!C);j=[N,k],Q=C?[R,C]:null,te=I?0:1,me=!0,I&&n.wake()}}if(g<2||E<2)return null;if(ve)return ge&&(ge=!1,delete t.dataset.glassReady),null;let Ge=z(xe.x,-.12,1.15),he=Math.max(.5,ne.x),ze=Qe(1,Math.min(Er,pt()),Ge)/he,je=E*Tr/he,qe=Math.max(1,A??E),ut=E/2*ze+je*v.x,ct=g/2*ze+je*ye.x,rt=ue.pulled?.sx??1,dt=ue.pulled?.sy??1,Pt=l&&u?Math.max(g,E)<=He.smallUntil?He.smallStretchMax:He.stretchMax:0,P=u?Math.min(Er,pt()):1,oe=u?E*Tr:0,ce=g/2*P+oe,Ee=E/2*P+oe,Se=u?Math.ceil(pr(E)/4)+3:0,q=T,fe=(q?.shadow??1)>0,se=(u?34:34*.6)*Math.max(.05,q?.shadowSoftness??1)*1.5,Ae=((u?22:22*.5)*Math.max(0,q?.shadowOffset??1)*1.6+se)/Rn,Ve=fe&&(q?.shadowSoftness??1)>1?Math.ceil(qe*se/Rn)+8:0,ft=q?.bendMode!=="bezel"?0:q.bendDepth===void 0?Math.min(.3*Math.min(g,E),36):z(q.bendDepth)*Math.min(g,E)/2,Gt=ft>0?{depth:ft,bend:(q?.refraction??2)*.5*ft,zoom:q?.zoom,split:.2*Math.max(0,q?.dispersion??.6),shine:q?.rimShine}:void 0,Wt=Gt&&Gt.bend<0?Math.ceil(-Gt.bend)+2:0,Ne=Math.max(8,Math.ceil(ce*(1+Pt)-g/2+4),Se,Ve,Wt),cn=Math.max(10,Math.ceil(Ee*(1+Pt)-E/2+4),Se,Math.ceil(Ve/3),Wt),Et=Math.max(fe?Math.round(qe*Math.max(.8,Ae+.08)+4)+(Ve?8:0):cn,Wt),at=cn+(S>0||L>0?(Rr-(Math.ceil(E)+cn+Et)%Rr)%Rr:0),Mn=S>0&&!F?(kr-(Math.ceil(g)+2*Ne)%kr)%kr:0,dn=`${Ne+g/2}px ${at+E/2}px`,en=rt===1&&dt===1?"":`${(1/rt).toFixed(6)} ${(1/dt).toFixed(6)}`;(en!==Oe||en&&dn!==mt)&&(o.style.transformOrigin=mt=dn,o.style.scale=Oe=en);let tn=t.getBoundingClientRect(),nn=z(xe.x),hn=qe/Rn,rn=Qe(Rn*.42,62,nn),In=G===null?999:G*(ut/(E/2)),tt=Y?Y.map(Ye=>Ye*(ut/(E/2))):void 0,fn=Math.max(z(q?.light??1,0,3),1e-4),Nn=ie!==null?ie:z(we?q?.dark?.tint??$:$);return{left:-Ne-t.clientLeft,top:-at-t.clientTop,width:g+2*Ne+Mn,height:E+at+Et,unit:hn,cx:Ne+g/2,cy:at+E/2,hx:(g/2*ze+je*ye.x)*rt,hy:ut*dt,radius:In,corners:tt,bodyX:0,bevel:(G===null?rn:Math.min(rn,In/hn*1.2))*Math.max(.05,q?.bevel??1),band:G===null?void 0:rn*.35*Math.max(.05,q?.bendDepth??1),shadow:.12*Qe(.55,1,nn)*Math.max(0,q?.shadow??1)/fn,shadowSoftness:34*Qe(.6,1,nn)*Math.max(.05,q?.shadowSoftness??1),shadowOffset:22*Qe(.5,1,nn)*Math.max(0,q?.shadowOffset??1),shadowFlush:q?.shadowFlush,strength:fn,tune:q&&{rim:q.rim,rimWidth:q.rimWidth,fresnel:q.fresnel,inner:q.inner,reflection:q.reflection,caustic:we?Math.min(q.caustic??1,.32):q.caustic,mirror:q.mirror,bendCurve:q.bendCurve,bendDepth:q.bendDepth,saturation:q.saturation,frostEdge:q.frostEdge},color:sn(j[0],j[1],te),border:Q?sn(Q[0],Q[1],te):void 0,borderAlpha:d?X:void 0,borderWidth:d?q?.borderWidth:void 0,outline:d&&ee?{...ee,width:Math.max(0,q?.outlineWidth??1)}:void 0,surface:J,edgeClear:.2,cursorLight:q?.cursorLight??!0,pointerLight:!0,reflection:D?{height:qe,live:i,paint:(Ye,Bt)=>{let Tt=t.getBoundingClientRect(),Yt={left:Tt.left+(Tt.width-g)/2-Ne,top:Tt.top+(Tt.height-E)/2-at,width:g+2*Ne+Mn,height:E+at+Et},Ft=(f?t.closest(f):null)??t.closest(".pub-actions, .profile-links, .header-inner")??document.body;qr(Ye,Ft,Yt,Bt,{skip:r=>r===t||r.hasAttribute("data-glass-skip")||!!m&&r.matches(m),onStale:()=>pe(!1)})}}:void 0,refraction:d?{paint:Ye=>{Ye.translate(Ne,at);let Bt=Zr(J),Tt=Bt!==w.fill;w.fill=Bt,Ye.fillStyle=Bt,Ye.fillRect(-Ne,-at,g+2*Ne+Mn,E+at+Et);let Yt=(f?t.closest(f):null)??document.body,Ft=t.getBoundingClientRect(),r=Ft.left+(Ft.width-g)/2,c=Ft.top+(Ft.height-E)/2,b=Ye.canvas,x=`${b.width}:${b.height}:${Math.round(r*2)}:${Math.round(c*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,h=performance.now();w.ctx||(w.ctx=w.canvas.getContext("2d"));let p={left:r-Ne,top:c-at,right:r+g+Ne,bottom:c+E+Et},y=r-w.lx+scrollX-w.sx,k=c-w.ly+scrollY-w.sy,C=w.pinned.filter(Ze=>{let ot=Ze.getBoundingClientRect();return ot.width>0&&ot.height>0&&ot.right>p.left&&ot.left<p.right&&ot.bottom>p.top&&ot.top<p.bottom}),N=scrollX===w.sx&&scrollY===w.sy?C.every(Ze=>w.painted.includes(Ze)):w.rigid&&!C.length&&!w.pins.some(Ze=>Ze.right>y-Ne&&Ze.left<y+g+Ne&&Ze.bottom>k-at&&Ze.top<k+E+Et),R=!i&&N&&w.size===`${b.width}:${b.height}`&&Math.abs(y)<3&&Math.abs(k)<3,I=Ye.getTransform(),Z=x!==w.key,U=!i&&w.ex+w.ey>0&&N&&I.a===w.a&&I.d===w.d&&y-Ne>w.box.left-.05&&k-at>w.box.top-.05&&y+g+Ne<w.box.right+.05&&k+E+Et<w.box.bottom+.05,Ce=w.scrolled;w.scrolled=!1;let nt=w.size!==`${b.width}:${b.height}`,Xe=W||re||Me>0,ht=i&&h-w.at>16,it=w.canvas.width>0&&w.canvas.height>0,Ue=!!w.ctx&&(w.stale||Tt||!it||nt&&!be||!Xe&&!be&&(U?!1:Z&&!R||ht));if(clearTimeout(w.timer),w.timer=0,w.ctx&&Ue){w.stale=!1,w.key=x,w.at=h,w.size=`${b.width}:${b.height}`,w.lx=r,w.ly=c,w.sx=scrollX,w.sy=scrollY;let Ze=i?0:S,ot=i?0:L,It=Math.round(Ze*I.a),Ut=Math.round(ot*I.d);w.ex=It,w.ey=Ut,w.a=I.a,w.d=I.d,w.e=I.e,w.f=I.f,w.box={left:-Ne-Ze,top:-at-ot,right:g+Ne+Ze,bottom:E+Et+ot};let mn={left:p.left-Ze,top:p.top-ot,right:p.right+Ze,bottom:p.bottom+ot};(w.canvas.width!==b.width+2*It||w.canvas.height!==b.height+2*Ut)&&(w.canvas.width=b.width+2*It,w.canvas.height=b.height+2*Ut);let Ht=w.ctx;Ht.setTransform(1,0,0,1,0,0),Ht.clearRect(0,0,w.canvas.width,w.canvas.height),Ht.setTransform(I.a,I.b,I.c,I.d,I.e+It,I.f+Ut);let $e={pinned:[],touched:!1,loose:!1};gn(Ht,Yt,{origin:{left:r,top:c},region:mn,pinnedIn:p,cacheKey:un()?"dark":"light",skip:Lt=>Lt===t||Lt.hasAttribute("data-glass-skip")||!!ue.near?.includes(Lt)||!!m&&Lt.matches(m),onStale:()=>{w.stale=!0,ue.dirty=!0,n.wake()},found:$e}),w.pinned=$e.pinned,w.rigid=!$e.loose,w.painted=[],w.pins=[];for(let Lt of $e.touched?$e.pinned:[]){let Pe=Lt.getBoundingClientRect();Pe.width>0&&Pe.height>0&&Pe.right>p.left&&Pe.left<p.right&&Pe.bottom>p.top&&Pe.top<p.bottom&&(w.painted.push(Lt),w.pins.push({left:Pe.left-r,top:Pe.top-c,right:Pe.right-r,bottom:Pe.bottom-c}))}}if(Ye.save(),Ye.setTransform(1,0,0,1,0,0),be&&!Ue&&it)Ye.drawImage(w.canvas,0,0,b.width,b.height);else{let Ze=U&&!Ue,ot=Ze?-Math.round(w.ex+w.a*y+w.e-I.e):-w.ex,It=Ze?-Math.round(w.ey+w.d*k+w.f-I.f):-w.ey;Ye.drawImage(w.canvas,ot,It)}Ye.restore();let Ke=U&&!Ue,Ct=Ke?-Math.round(w.ex+w.a*y+w.e-I.e):-w.ex,Nt=Ke?-Math.round(w.ey+w.d*k+w.f-I.f):-w.ey;Ke&&(!R||!Ce&&h-w.at>rr.after)&&qo(Ze=>w.timer=Ze,()=>{w.stale=!0,ue.repaint=!0,n.wake()});let Re=`${b.width}:${b.height}:${Ct}:${Nt}`,Rt=Re!==w.read;return w.read=Re,Ke&&Rt&&(Ga=h),Ue||Tt||Rt},refract:Qe(44,37,nn)*Math.max(0,q?.refraction??1)*(we?.82:1),magnify:Math.max(0,q?.magnify??0),dispersion:Math.max(0,q?.dispersion??.12)*(we?.32:1),blurCenter:Math.max(0,q?.clearBlur??.35),blurEdge:Math.max(0,q?.clearBlurEdge??2.2),frost:Nn,blur:_,blurMix:q?.frostMix,radial:q?.bendMode==="radial"?.065*Math.max(0,q?.refraction??1):void 0,bezel:Gt}:void 0,screenX:tn.left+tn.width/2,screenY:tn.top+tn.height/2,scale:tn.width/Math.max(g*rt,.001)}},drawn:()=>{ge||(ge=!0,t.dataset.glassReady="")},lost:()=>{ge=!1,delete t.dataset.glassReady,ue.grow=1}},wt=()=>t.matches(":disabled, [aria-disabled='true']"),pe=(de=!1,Ge=!0)=>{de&&(w.stale=!0,ue.repaint=!0),ue.dirty=!0,Ge&&n.wake()},Te=()=>{!u||wt()||(W=!0,n.wake())},B=()=>{W=!1,n.wake()},K=de=>{!u||de.pointerType!=="mouse"||wt()||(re=!0,pe(!1))},O=()=>{W=!1,re=!1,pe(!1)},V=(M?t.closest(M):null)??t;V!==t&&(ue.pressArea=V),V.addEventListener("pointerdown",Te),V.addEventListener("pointerup",B),V.addEventListener("pointercancel",B),V.addEventListener("pointerenter",K),V.addEventListener("pointerleave",O);let ae=new IntersectionObserver(([de])=>{ue.visible=de.isIntersecting,ue.visible&&pe(!1)});ae.observe(t);let We=0,_e=new ResizeObserver(()=>{if(!ue.visible){w.stale=!0,ue.dirty=!0;return}be=!0,pe(!1),clearTimeout(We),We=window.setTimeout(()=>{be=!1,ue.visible?pe(!0):(w.stale=!0,ue.dirty=!0)},160)});_e.observe(t);let et=()=>pe(!1);t.addEventListener("glass-measure",et);let De=new MutationObserver(()=>pe(!1));De.observe(t,{childList:!1,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let Ie=de=>{if(!ue.visible)return;let Ge=de.target instanceof Element?de.target:null;if(!Ge)w.scrolled=!0;else if(Ge.contains(t))w.stale=!0;else{let he=Ge.getBoundingClientRect(),ze=o.getBoundingClientRect();if(!(he.right>ze.left&&he.left<ze.right&&he.bottom>ze.top&&he.top<ze.bottom))return}ue.repaint=!0,n.wake()};d&&!e.localBackdrop&&addEventListener("scroll",Ie,{passive:!0,capture:!0}),n.add(ue);let Be={host:t,isVisible:()=>ue.visible,prepareThemeFlip:()=>{d&&(getComputedStyle(t).getPropertyValue("--glass-tint").trim()||(t.dataset.glassTone=un()?"dark":"light")),w.stale=!0,ue.dirty=!0,ue.repaint=!0,ue.visible&&ge&&(ge=!1,delete t.dataset.glassReady,a.clearRect(0,0,o.width,o.height))},refresh:(de=!0,Ge=!1)=>{if(d&&(getComputedStyle(t).getPropertyValue("--glass-tint").trim()||(t.dataset.glassTone=un()?"dark":"light")),Ge&&!ue.visible){de&&(w.stale=!0,ue.repaint=!0),ue.dirty=!0;return}pe(de,!0)},pulse:()=>{!u||wt()||(re&&(ye.v+=Ca.x,v.v+=Ca.y),Me=No,n.light(ue),pe(!1))},light:()=>{n.light(ue),pe(!1)},destroy:()=>{n.remove(ue),clearTimeout(w.timer),clearTimeout(We),a.clearRect(0,0,o.width,o.height),o.remove(),ae.disconnect(),_e.disconnect(),De.disconnect(),t.removeEventListener("glass-measure",et),d&&!e.localBackdrop&&removeEventListener("scroll",Ie,{capture:!0}),V.removeEventListener("pointerdown",Te),V.removeEventListener("pointerup",B),V.removeEventListener("pointercancel",B),V.removeEventListener("pointerenter",K),V.removeEventListener("pointerleave",O),delete t.dataset.glassReady,delete t.dataset.glassTone,t.style.removeProperty("--glass-bend"),_t.delete(t),Qt.delete(Be)}};return _t.set(t,Be),Qt.add(Be),Be}function za(t,e={}){if(_t.has(t))return _t.get(t);let n=t.querySelector(":scope > .lg-card-shadow");n||(n=document.createElement("span"),n.className="lg-card-shadow",n.setAttribute("aria-hidden","true"),Object.assign(n.style,{position:"absolute",inset:"0",borderRadius:"inherit",zIndex:"-2",pointerEvents:"none",boxShadow:un()?Lr:Cr,transition:"box-shadow 0.35s cubic-bezier(0.32, 0.72, 0, 1)"}),t.insertBefore(n,t.firstChild));let o={...Aa,...e.optics,dark:{...Aa.dark,...e.optics?.dark}},a=ar(t,{material:"clear",tint:e.tint??.78,blur:e.blur??4,swell:!1,pull:!1,optics:o});if(a){let s=a.prepareThemeFlip;a.prepareThemeFlip=()=>{n&&(n.style.boxShadow=un()?Lr:Cr),s?.()};let d=a.refresh;a.refresh=(u=!0,l=!1)=>{n&&(n.style.boxShadow=un()?Lr:Cr),d(u,l)}}return a}function jo(t,e,n){let o=getComputedStyle(t).borderTopLeftRadius;return o.endsWith("%")?Math.min(e,n)*parseFloat(o)/100:parseFloat(o)||0}var Pa=new WeakMap;function Ba(t,e,n,o,a,s,d,u){let l=Pa.get(e);l||Pa.set(e,l=new Map);let i=l.get(n);if(!i){let f=e.cloneNode(!0);f.removeAttribute("class"),f.setAttribute("xmlns","http://www.w3.org/2000/svg"),f.setAttribute("width",String(s)),f.setAttribute("height",String(d)),f.style.color=n,i=new Image,i.onload=u,i.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(f))}`,l.set(n,i)}i.complete&&i.naturalWidth&&t.drawImage(i,o,a,s,d)}var Fa=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Zo(t,e,n,o,a,s){let d=n.getBoundingClientRect(),u=l=>{if(l instanceof HTMLCanvasElement||l.hasAttribute("data-glass-highlight"))return;let i=getComputedStyle(l);if(i.display==="none"||i.visibility==="hidden")return;let f=l.getBoundingClientRect(),m=f.left-d.left,M=f.top-d.top;if(l instanceof SVGSVGElement){if(f.width<1||f.height<1)return;Ba(t,l,a(i.color),m,M,f.width,f.height,s),Ba(e,l,o,m,M,f.width,f.height,s);return}if(i.display!=="contents"&&f.width>1&&f.height>1){let S=Math.min(parseFloat(i.borderTopLeftRadius)||0,f.width/2,f.height/2);Fa(i.backgroundColor)&&(t.beginPath(),t.roundRect(m,M,f.width,f.height,S),t.fillStyle=i.backgroundColor,t.fill());let L=parseFloat(i.borderTopWidth)||0;L>0&&i.borderTopStyle!=="none"&&Fa(i.borderTopColor)&&(t.beginPath(),t.roundRect(m+L/2,M+L/2,f.width-L,f.height-L,Math.max(0,S-L/2)),t.lineWidth=L,t.strokeStyle=i.borderTopColor,t.stroke())}for(let S of l.childNodes)if(S instanceof Element)u(S);else if(S.nodeType===Node.TEXT_NODE&&S.textContent?.trim()){let L=document.createRange();L.selectNodeContents(S);let F=L.getBoundingClientRect();if(F.width<1)continue;let $=S.textContent.trim(),_=i.textTransform==="uppercase"?$.toUpperCase():i.textTransform==="lowercase"?$.toLowerCase():$;for(let[T,A]of[[t,a(i.color)],[e,o]]){T.font=`${i.fontStyle} ${i.fontWeight} ${i.fontSize} ${i.fontFamily}`,T.textAlign="left",T.textBaseline="alphabetic";let D=T.measureText(_);T.fillStyle=A,T.fillText(_,F.left-d.left,F.top-d.top+(F.height-D.fontBoundingBoxAscent-D.fontBoundingBoxDescent)/2+D.fontBoundingBoxAscent)}}};u(n)}function Oa(t){if(_t.has(t))return _t.get(t);let e=qt();if(!e)return null;or(),t.setAttribute("data-glass-host","");let n=document.createElement("canvas");n.setAttribute("aria-hidden","true"),n.dataset.glassLensCanvas="",Object.assign(n.style,{position:"absolute",zIndex:"30",maxWidth:"none",pointerEvents:"none",width:"0",height:"0"}),t.insertBefore(n,t.firstChild);let o=n.getContext("2d");if(!o)return n.remove(),null;let a=window.matchMedia("(prefers-reduced-motion: reduce)"),s=null,d=null,u=null,l=!1,i=!1,f=-1,m=!1,M=null,S=!1,L=!1,F=0,$=0,_=null,T=[1,1,1],A=[1,1,1],D="#11151d",g=[.95,.96,.98],E="",G=B=>{let[K,O,V]=B.map(ae=>ae<=.04045?ae/12.92:((ae+.055)/1.055)**2.4);return .2126*K+.7152*O+.0722*V},Y=B=>{let K=e.resolveColor(B),O=G([0,1,2].map(ae=>Qe(g[ae],K[ae],K[3]))),V=G(g);return(Math.max(O,V)+.05)/(Math.min(O,V)+.05)},J=B=>Y(D)>=Y(B)?D:B,j={x:0,v:0},Q={x:0,v:0},X={x:0,v:0},ee={x:0,v:0},we={x:0,v:0},ie={x:0,v:0},te={x:1,v:0},ve=B=>{j.x=B.x,Q.x=B.y,X.x=B.w,ee.x=B.h,we.x=B.r??Math.min(B.w,B.h)/2,j.v=Q.v=X.v=ee.v=we.v=0},me=()=>[...t.querySelectorAll('[role="radio"], [role="tab"]')].map(B=>{let K=t.getBoundingClientRect(),O=B.getBoundingClientRect();return{el:B,x:O.left-K.left+O.width/2,y:O.top-K.top+O.height/2,w:O.width,h:O.height}}),W=(B,K,O=me())=>{let V=null,ae=1/0;for(let We of O){let _e=Math.abs(We.x-B)+Math.abs(We.y-K)*4;_e<ae&&(ae=_e,V=We)}return V},re=()=>{l=!1,d=null,u=null,E="",ie.x=ie.v=0,S=L=!1,te.x=1,te.v=0,_?.cancel(),_=null,s&&ve(s),delete t.dataset.glassMoving,delete t.dataset.glassTraveling,w.dirty=!0},ge=!1,be=()=>{l||!s||(ve(s),E="",l=!0)},w={canvas:n,ctx:o,dirty:!1,visible:!1,step:(B,K)=>{if(!l||!s)return!1;if(K)return re(),!1;let O=d??s,V=M!==null;if(V){let qe=me(),ut=M??j.x,ct=W(ut,Q.x,qe);if(ct&&qe.length){let rt=qe.map(dt=>dt.x);O={x:z(ut,Math.min(...rt),Math.max(...rt)),y:ct.y,w:ct.w,h:ct.h,r:s.r}}}else S&&(O={x:j.x,y:Q.x,w:X.x,h:ee.x,r:s.r});let ae=V?Jt.drag:Jt.slide,We=gt(j,O.x,ae,B),_e=gt(Q,O.y,ae,B),et=gt(X,O.w,ae,B),De=gt(ee,O.h,ae,B),Ie=O.r!==null&&gt(we,O.r,ae,B),Be=!V&&Math.hypot(j.x-O.x,Q.x-O.y)>O.w*.05;ge&&!Be&&!i&&!S&&!L&&e.light(w,{brief:!0}),ge=Be;let de=d!==null,Ge=i||Be||S||de;!Ge||L?delete t.dataset.glassTraveling:"glassMoving"in t.dataset&&(t.dataset.glassTraveling="");let he=gt(ie,Ge?1:0,Jt.press,B),ze=gt(te,L?0:1,Jt.press,B);if(L&&te.x<.02)return re(),!1;let je=We||_e||et||De||he||Ie||ze;return!je&&!i&&!S&&!de&&!e.lit(w)&&re(),je},lens:()=>{if(!l||!s)return null;let B=z(te.x,0,1.15);if(B<.02)return null;let K=z(ie.x,-.12,1.15),O=z(ie.x),V=1-O,ae=18,We=s.h,_e=Math.round(We*.36+8),et=Math.round(We*1.15+10),De=t.getBoundingClientRect(),Ie=ee.x/Pr*B,Be=1+Ho*K,de=X.x/2*(1+Uo*K)*B,Ge=ee.x/2*Be*B,he=Qe(Pr*.42,62*nr,O),ze=s.r===null,je=ze?999:Math.min(we.x*Be*B,de,Ge),qe=un();return{left:-ae,top:-_e,width:t.offsetWidth+2*ae,height:t.offsetHeight+_e+et,unit:Ie,cx:ae+j.x,cy:_e+Q.x,hx:de,hy:Ge,radius:je,bodyX:0,bevel:ze?he:Math.min(he,je/Ie*1.2),band:ze?void 0:he*.35,shadow:.12*Qe(.55,1,O),shadowSoftness:34*nr*Qe(.6,1,O),shadowOffset:22*nr*Qe(.5,1,O),strength:O,tune:qe?{caustic:.22,rim:1.22,fresnel:1.22}:{caustic:.65,rim:1.15,fresnel:1.15},color:T,surface:A,edgeClear:0,refraction:{paint:(ut,ct)=>{let rt=`${t.offsetWidth}:${t.offsetHeight}:${qe?"d":"l"}:${D}`;if(rt===E)return!1;E=rt,ut.translate(ae,_e),ct.translate(ae,_e),Zo(ut,ct,t,D,J,()=>{E="",w.dirty=!0,e.wake()})},refract:Qe(6,qe?26:34,O)*nr*Qe(.08,1,O),magnify:(qe?.13:.14)*O*O,dispersion:(qe?.025:.09)*O,blurCenter:Qe(0,2.8,V*V),blurEdge:Qe(1.2,3.2,V),frost:V},cursorLight:!0,pointerLight:!0,screenX:De.left+j.x,screenY:De.top+Q.x}},drawn:()=>{!l||"glassMoving"in t.dataset||(t.dataset.glassMoving="",t.dataset.glassTraveling="")},lost:()=>{clearTimeout(F),clearTimeout($),i=!1,f=-1,M=null,d=null,u=null,re()}},xe=()=>{let B=t.querySelector("[data-glass-highlight]"),K=B?.parentElement;if(!B||!K)return null;let O=t.getBoundingClientRect(),V=K.getBoundingClientRect();if(V.width<2||V.height<2)return null;let ae=e.resolveColor(getComputedStyle(B).backgroundColor);T=[ae[0],ae[1],ae[2]];let We=e.resolveColor(bn(t.parentElement));A=[We[0],We[1],We[2]];let _e=e.resolveColor(getComputedStyle(t).backgroundColor);g=[Qe(We[0],_e[0],_e[3]),Qe(We[1],_e[1],_e[3]),Qe(We[2],_e[2],_e[3])];let et=getComputedStyle(K);l||(D=et.color);let De=jo(B,V.width,V.height),Ie=V.width,Be=V.height;return{x:V.left-O.left+Ie/2,y:V.top-O.top+Be/2,w:Ie,h:Be,r:De>=Math.min(Ie,Be)/2-.5?null:De}},ye=(B=!0)=>{let K=D,O=s,V=xe();if(!(!V||O&&Math.abs(V.x-O.x)<.5&&Math.abs(V.y-O.y)<.5&&Math.abs(V.w-O.w)<.5&&Math.abs(V.h-O.h)<.5)){if(S&&(S=L=!1,clearTimeout($),_?.cancel(),_=null),!B||m||!O||!w.visible||a.matches){s=V,l&&!i&&!d&&re();return}D=K,be(),s=V,e.wake()}},v=0,ne=!1,Me=B=>B.clientX-t.getBoundingClientRect().left,le=B=>{if(B.pointerType==="touch"||i||f!==-1||a.matches||(w.visible=!0,l||(s=xe()??s),!s))return;let K=B.target instanceof Element?B.target.closest('[role="radio"], [role="tab"]'):null;if(!K||!t.contains(K)){let ae=W(Me(B),s.y);if(!ae)return;K=ae.el}if(K===u&&l)return;let O=t.getBoundingClientRect(),V=K.getBoundingClientRect();V.width<2||V.height<2||(u=K,d={x:V.left-O.left+V.width/2,y:V.top-O.top+V.height/2,w:V.width,h:V.height,r:s.r},l||be(),e.wake())},ke=B=>{B.pointerType!=="touch"&&(!d&&!u||(d=null,u=null,l&&!i&&e.wake()))},lt=()=>{if(F=0,!i||l||!s||!w.visible)return;let B=me();if(!B.length)return;let K=M??v,O=W(K,s.y,B);if(!O)return;let V=B.map(We=>We.x);ve({x:z(K,Math.min(...V),Math.max(...V)),y:O.y,w:O.w,h:O.h,r:s.r}),te.x=te.v=0,ie.x=1,ie.v=0,S=l=!0,M=K;let ae=t.querySelector("[data-glass-highlight]");_=ae?.animate([{opacity:getComputedStyle(ae).opacity},{opacity:0}],{duration:140,easing:"ease-out",fill:"both"})??null,e.wake()},Oe=()=>{$=0,!(!S||i)&&(L=!0,_?.reverse(),e.wake())},mt=B=>{if(B.pointerId!==f)return;let K=Me(B);!ne&&Math.abs(K-v)<4||(ne=!0,M=K,F&&(clearTimeout(F),lt()),e.wake())},Le=B=>{if(B.pointerId===f){if(f=-1,removeEventListener("pointermove",mt),removeEventListener("pointerup",Le),removeEventListener("pointercancel",Le),clearTimeout(F),F=0,i=!1,ne&&M!==null&&B.type==="pointerup"){let K=W(M,s?.y??Q.x);K&&!K.el.querySelector("[data-glass-highlight]")?K.el.click():S=!1}S&&(B.type==="pointercancel"?Oe():$=window.setTimeout(Oe,$o)),M=null,e.wake()}},pt=B=>{if(m=!1,B.button!==0||f!==-1||a.matches||!s||!w.visible)return;let K=B.target instanceof Element?B.target.closest('[role="radio"], [role="tab"]'):null;if(!K)return;clearTimeout(F),clearTimeout($),L&&re(),i=!0,f=B.pointerId,ne=!1,v=Me(B),!l&&!K.querySelector("[data-glass-highlight]")?F=window.setTimeout(lt,Xo):be(),addEventListener("pointermove",mt),addEventListener("pointerup",Le),addEventListener("pointercancel",Le),e.wake()};t.style.touchAction="pan-y",t.addEventListener("pointerdown",pt),t.addEventListener("pointerenter",le,{passive:!0}),t.addEventListener("pointermove",le,{passive:!0}),t.addEventListener("pointerleave",ke,{passive:!0});let ue=t.getBoundingClientRect();w.visible=ue.width>0&&ue.bottom>0&&ue.top<window.innerHeight;let wt=new IntersectionObserver(([B])=>{w.visible=B.isIntersecting,w.visible&&!l&&(s=xe()??s)});wt.observe(t);let pe=new ResizeObserver(()=>{E="",l||ye(!1)});pe.observe(t),e.add(w),ye(!1);let Te={host:t,isVisible:()=>w.visible,sync:ye,refresh:(B=!0,K=!1)=>{E="",!(K&&!w.visible)&&(s=xe(),w.dirty=!0,e.wake())},destroy:()=>{e.remove(w),n.remove(),wt.disconnect(),pe.disconnect(),t.removeEventListener("pointerdown",pt),t.removeEventListener("pointerenter",le),t.removeEventListener("pointermove",le),t.removeEventListener("pointerleave",ke),_t.delete(t),Qt.delete(Te)}};return _t.set(t,Te),Qt.add(Te),Te}var Ar=new WeakSet;function Jo(t){let e=qt();if(!e||Ar.has(t))return;Ar.add(t);let n=new Map,o=0;e.drive(a=>{let s=!1,d=t.querySelectorAll("[data-glass-host]");for(let u of t.matches("[data-glass-host]")?[t,...d]:d){let l=u.getBoundingClientRect(),i=`${l.left.toFixed(2)}|${l.top.toFixed(2)}|${l.width.toFixed(2)}|${l.height.toFixed(2)}`;i!==n.get(u)&&(n.set(u,i),u.dispatchEvent(new Event("glass-measure")),s=!0)}return o=s?0:o+a,o<.22&&t.isConnected?!0:(Ar.delete(t),!1)})}function Qo(t,e){let n=t.querySelector(".btn-label")??t,o=document.createDocumentFragment();Array.from(e).forEach((a,s)=>{let d=document.createElement("span");d.setAttribute("data-glass-letter",""),d.style.setProperty("--glass-c",String(s)),d.textContent=a===" "?"\xA0":a,o.appendChild(d)}),Array.from(n.childNodes).forEach(a=>{a instanceof HTMLCanvasElement&&a.hasAttribute("data-glass-canvas")||a.remove()}),n.appendChild(o)}function es(t=!0,e=!1){Qt.forEach(n=>n.refresh(t,e))}function ts(t,e=!0){t&&Qt.forEach(n=>{(t===n.host||t.contains(n.host))&&n.refresh(e,!0)})}function ns(t){_t.get(t)?.pulse?.()}function Da(){let t=[];Qt.forEach(n=>{n.isVisible()&&t.push(n)});let e=()=>{for(let n=0;n<2&&t.length;n++)t.shift()?.refresh(!0,!0);t.length&&requestAnimationFrame(e)};t.length&&requestAnimationFrame(e)}var yn=null,Bn=0;function rs(t){yn?.disconnect(),clearTimeout(Bn);let e=document.documentElement.hasAttribute("data-sweep"),n=()=>{yn?.disconnect(),yn=null,clearTimeout(Bn),Bn=0,t()};Bn=window.setTimeout(n,1600),yn=new MutationObserver(()=>{document.documentElement.hasAttribute("data-sweep")?e=!0:e&&n()}),yn.observe(document.documentElement,{attributes:!0,attributeFilter:["data-sweep"]})}function as(t,e,n){or();let o=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,a=()=>{n(),Qt.forEach(d=>{d.prepareThemeFlip?d.prepareThemeFlip():d.refresh(!0,!0)}),Da()};if(o||!t)return a(),!1;let s=!1;try{let d=Sr(t,"center");rs(()=>{requestAnimationFrame(()=>{Da()})}),s=Ra({...d,under:null,span:Math.min(440,window.innerWidth*.48,window.innerHeight*.56),above:0,from:"center",colors:null,tune:{look:"wave",gather:220,snap:150,hold:1.35,strike:1.75,sink:1,beat:0,letGo:210,edge:16,tones:.12,linger:.25,wave:{travel:1.35,rimFade:.85,hairlineLinger:.28,hairlineFade:.55,strength:.5,rimStrength:.4,aberration:0,blur:8,particleCount:56,particleSize:1.55,particleLife:1.15}},work:Promise.resolve(),change:()=>{n(),Qt.forEach(u=>{u.prepareThemeFlip?u.prepareThemeFlip():u.refresh(!0,!0)})}})}catch{s=!1}if(!s){if(Ma())return!1;yn?.disconnect(),yn=null,clearTimeout(Bn),Bn=0,a()}return s}function os(t=document){or(),t.querySelectorAll('[data-lg="card"]').forEach(n=>{let o=n.dataset.lgTint?parseFloat(n.dataset.lgTint):.78,a=n.dataset.lgBlur?parseFloat(n.dataset.lgBlur):4;za(n,{tint:o,blur:a})}),t.querySelectorAll('[data-lg="dock"]').forEach(n=>{let o=n.dataset.lgTint?parseFloat(n.dataset.lgTint):.62,a=n.dataset.lgBlur?parseFloat(n.dataset.lgBlur):8;ar(n,{material:"clear",tint:o,blur:a,swell:!1,pull:!1,optics:Yo})}),t.querySelectorAll('[data-lg="button"]').forEach(n=>{let o=n.dataset.lgMaterial==="tinted"?"tinted":"clear",a=n.dataset.lgTint?parseFloat(n.dataset.lgTint):.46,s=n.dataset.lgBlur?parseFloat(n.dataset.lgBlur):0,d=n.dataset.lgPull!=="false",u=n.dataset.lgSwell!=="false";// Buttons and their backing rows move as one. Repaint on interaction, resize,
// visibility and theme changes, without sampling the full page on each scroll.
const row = ".profile-links, .cv-links-row, .pub-actions, .bib-drawer, .section-header-right";
const local = !!n.closest(row);
ar(n,{material:o,tint:a,blur:s,swell:u,pull:d,optics:Ko,backdrop:local?row:void 0,localBackdrop:local})}),t.querySelectorAll('[data-lg="lens"]').forEach(n=>{Oa(n)});let e=document.getElementById("theme-toggle");if(e){let n=!1,o=()=>{n||(n=!0,ka(e,"center"))};window.setTimeout(o,450),e.addEventListener("pointerenter",o,{once:!0,passive:!0}),e.addEventListener("focus",o,{once:!0,passive:!0})}}function ss(t,e=!0){if(!t)return;_t.get(t)?.sync?.(e)}window.LiquidGlass={init:os,mountGlassLayer:ar,mountGlassCard:za,mountGlassLens:Oa,syncLens:ss,refreshAll:es,refreshScope:ts,followGlass:Jo,swapText:Qo,pulseElement:ns,sweepTheme:as};})();
