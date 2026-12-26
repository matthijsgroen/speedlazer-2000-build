var Ub=Object.defineProperty;var Dt=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var y0=(n,e)=>{for(var t in e)Ub(n,t,{get:e[t],enumerable:!0})};var sr,Ke,gc,Ma,Ce,jt,Fn,Kt=Dt(()=>{"use strict";sr=n=>49184+n*2,Ke={UP:1,DOWN:2,LEFT:4,RIGHT:8,FIRE:16,SWITCH:32,BOMB:64},gc=7,Ma=32,Ce=n=>32+n*24,jt=n=>12320+n*10,Fn=n=>32800+n*16});function qn(n,e,t){let i=e.signals.indexOf(t);return i>=0&&n[0]>0&&n[sr(i)+1]===n[0]}function sf(n,e){let t=i=>{let r=e.signals.indexOf(i);return r<0?0:n[sr(r)+1]};return t(rf)>t(nf)}function Ni(n,e,t){let i=e.signals.indexOf(t),r=i<0?0:n[sr(i)];return r?n[0]-r+1:0}var X0,nf,rf,q0,Co=Dt(()=>{"use strict";Kt();X0="phase_over",nf="checkpoint",rf="boss_beaten",q0="leaves_bomb"});function U1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function B1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ko(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function yx(){let n=Ko("canvas");return n.style.display="block",n}function nl(...n){let e="THREE."+n.shift();Zo?Zo("log",e,...n):console.log(e,...n)}function bx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qe(...n){n=bx(n);let e="THREE."+n.shift();if(Zo)Zo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function et(...n){n=bx(n);let e="THREE."+n.shift();if(Zo)Zo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Vs(...n){let e=n.join(" ");e in Q0||(Q0[e]=!0,qe(...n))}function Ex(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function xr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]+"-"+Jn[e&255]+Jn[e>>8&255]+"-"+Jn[e>>16&15|64]+Jn[e>>24&255]+"-"+Jn[t&63|128]+Jn[t>>8&255]+"-"+Jn[t>>16&255]+Jn[t>>24&255]+Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]).toLowerCase()}function dt(n,e,t){return Math.max(e,Math.min(t,n))}function Ep(n,e){return(n%e+e)%e}function k1(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function H1(n,e,t){return n!==e?(t-n)/(e-n):0}function Ja(n,e,t){return(1-t)*n+t*e}function z1(n,e,t,i){return Ja(n,e,1-Math.exp(-t*i))}function G1(n,e=1){return e-Math.abs(Ep(n,e*2)-e)}function V1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function W1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function X1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function q1(n,e){return n+Math.random()*(e-n)}function Y1(n){return n*(.5-Math.random())}function $1(n){n!==void 0&&(eg=n);let e=eg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function K1(n){return n*ja}function Z1(n){return n*qs}function j1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function J1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Mp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Q1(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),d=o((e-i)/2),f=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*h,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*m,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*m,a*c);break;case"ZYZ":n.set(l*m,l*f,a*u,a*c);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ih(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sp(n,e){if(e.constructor===Float32Array)return n;let t=Ih(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Tp(n,e){if(e.constructor===Float32Array)return n;let t=Ih(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function eE(){let n={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ft&&(r.r=Dr(r.r),r.g=Dr(r.g),r.b=Dr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ft&&(r.r=Xo(r.r),r.g=Xo(r.g),r.b=Xo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Wt?tl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cn]:{primaries:e,whitePoint:i,transfer:tl,toXYZ:ng,fromXYZ:ig,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:i,transfer:Ft,toXYZ:ng,fromXYZ:ig,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),n}function Dr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function uf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?mu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}function ff(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function bf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Hs.fromArray(n,s);let a=r.x*Math.abs(Hs.x)+r.y*Math.abs(Hs.y)+r.z*Math.abs(Hs.z),l=e.dot(Hs),c=t.dot(Hs),u=i.dot(Hs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function dg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=xr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function gE(n,e,t,i,r,s,o,a){let l;if(e.side===vn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===mr,a),l===null)return null;Yc.copy(a),Yc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Yc);return c<t.near||c>t.far?null:{distance:c,point:Yc.clone(),object:n}}function $c(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Vc),n.getVertexPosition(l,Wc),n.getVertexPosition(c,Xc);let u=gE(n,e,t,i,Vc,Wc,Xc,mg);if(u){let h=new O;fs.getBarycoord(mg,Vc,Wc,Xc,h),r&&(u.uv=fs.getInterpolatedAttribute(r,a,l,c,h,new Ae)),s&&(u.uv1=fs.getInterpolatedAttribute(s,a,l,c,h,new Ae)),o&&(u.normal=fs.getInterpolatedAttribute(o,a,l,c,h,new O),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new O,materialIndex:0};fs.getNormal(Vc,Wc,Xc,d.normal),u.face=d,u.barycoord=h}return u}function Qc(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(_u.fromBufferAttribute(a,r),yu.fromBufferAttribute(a,s),t.distanceSqToSegment(_u,yu,Cf,Tg)>i)return;Cf.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Cf);if(!(c<e.near||c>e.far))return{distance:c,point:Tg.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}function Cg(n,e,t,i,r,s,o){let a=Hf.distanceSqToPoint(n);if(a<t){let l=new O;Hf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function wp(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,r(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}function Lg(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function bE(n,e){let t=1-n;return t*t*e}function EE(n,e){return 2*(1-n)*n*e}function ME(n,e){return n*n*e}function Qa(n,e,t,i){return bE(n,e)+EE(n,t)+ME(n,i)}function SE(n,e){let t=1-n;return t*t*t*e}function TE(n,e){let t=1-n;return 3*t*t*n*e}function wE(n,e){return 3*(1-n)*n*n*e}function AE(n,e){return n*n*n*e}function el(n,e,t,i,r){return SE(n,e)+TE(n,t)+wE(n,i)+AE(n,r)}function CE(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Tx(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=DE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let u=a,h=l;for(let d=t;d<r;d+=t){let f=n[d],m=n[d+1];f<a&&(a=f),m<l&&(l=m),f>u&&(u=f),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return _l(s,o,t,a,l,c,0),o}function Tx(n,e,t,i,r){let s;if(r===XE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Ng(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Ng(o/i|0,n[o],n[o+1],s);return s&&na(s,s.next)&&(bl(s),s=s.next),s}function Qs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(na(t,t.next)||nn(t.prev,t,t.next)===0)){if(bl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function _l(n,e,t,i,r,s,o){if(!n)return;!o&&s&&kE(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?PE(n,i,r,s):IE(n)){e.push(l.i,n.i,c.i),bl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=LE(Qs(n),e),_l(n,e,t,i,r,s,2)):o===2&&NE(n,e,t,i,r,s):_l(Qs(n),e,t,i,r,s,1);break}}}function IE(n){let e=n.prev,t=n,i=n.next;if(nn(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),h=Math.min(a,l,c),d=Math.max(r,s,o),f=Math.max(a,l,c),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&Ka(r,a,s,l,o,c,m.x,m.y)&&nn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function PE(n,e,t,i){let r=n.prev,s=n,o=n.next;if(nn(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,d=o.y,f=Math.min(a,l,c),m=Math.min(u,h,d),y=Math.max(a,l,c),g=Math.max(u,h,d),p=zf(f,m,e,t,i),x=zf(y,g,e,t,i),v=n.prevZ,_=n.nextZ;for(;v&&v.z>=p&&_&&_.z<=x;){if(v.x>=f&&v.x<=y&&v.y>=m&&v.y<=g&&v!==r&&v!==o&&Ka(a,u,l,h,c,d,v.x,v.y)&&nn(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=y&&_.y>=m&&_.y<=g&&_!==r&&_!==o&&Ka(a,u,l,h,c,d,_.x,_.y)&&nn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=y&&v.y>=m&&v.y<=g&&v!==r&&v!==o&&Ka(a,u,l,h,c,d,v.x,v.y)&&nn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=x;){if(_.x>=f&&_.x<=y&&_.y>=m&&_.y<=g&&_!==r&&_!==o&&Ka(a,u,l,h,c,d,_.x,_.y)&&nn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function LE(n,e){let t=n;do{let i=t.prev,r=t.next.next;!na(i,r)&&Ax(i,t,t.next,r)&&yl(i,r)&&yl(r,i)&&(e.push(i.i,t.i,r.i),bl(t),bl(t.next),t=n=r),t=t.next}while(t!==n);return Qs(t)}function NE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&GE(o,a)){let l=Rx(o,a);o=Qs(o,o.next),l=Qs(l,l.next),_l(o,e,t,i,r,s,0),_l(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function DE(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=Tx(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(zE(c))}r.sort(OE);for(let s=0;s<r.length;s++)t=FE(r[s],t);return t}function OE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function FE(n,e){let t=UE(n,e);if(!t)return e;let i=Rx(t,n);return Qs(i,i.next),Qs(t,t.next)}function UE(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(na(n,t))return t;do{if(na(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&wx(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let h=Math.abs(r-t.y)/(i-t.x);yl(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&BE(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function BE(n,e){return nn(n.prev,n,e.prev)<0&&nn(e.next,n,n.next)<0}function kE(n,e,t,i){let r=n;do r.z===0&&(r.z=zf(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,HE(r)}function HE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function zf(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function zE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function wx(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Ka(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&wx(n,e,t,i,r,s,o,a)}function GE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!VE(n,e)&&(yl(n,e)&&yl(e,n)&&WE(n,e)&&(nn(n.prev,n,e.prev)||nn(n,e.prev,e))||na(n,e)&&nn(n.prev,n,n.next)>0&&nn(e.prev,e,e.next)>0)}function nn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function na(n,e){return n.x===e.x&&n.y===e.y}function Ax(n,e,t,i){let r=iu(nn(n,e,t)),s=iu(nn(n,e,i)),o=iu(nn(t,i,n)),a=iu(nn(t,i,e));return!!(r!==s&&o!==a||r===0&&nu(n,t,e)||s===0&&nu(n,i,e)||o===0&&nu(t,n,i)||a===0&&nu(t,e,i))}function nu(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function iu(n){return n>0?1:n<0?-1:0}function VE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ax(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function yl(n,e){return nn(n.prev,n,n.next)<0?nn(n,e,n.next)>=0&&nn(n,n.prev,e)>=0:nn(n,e,n.prev)<0||nn(n,n.next,e)<0}function WE(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Rx(n,e){let t=Gf(n.i,n.x,n.y),i=Gf(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Ng(n,e,t,i){let r=Gf(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function bl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Gf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function XE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}function Dg(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Og(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function co(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Fg(r))r.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Fg(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function ti(n){let e={};for(let t=0;t<n.length;t++){let i=co(n[t]);for(let r in i)e[r]=i[r]}return e}function Fg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function qE(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ap(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}function ds(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Za(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function KE(n){function e(r,s){return n[r]-n[s]}let t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function Ug(n,e,t){let i=n.length,r=new n.constructor(i);for(let s=0,o=0;o!==i;++s){let a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=n[a+l]}return r}function ZE(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let o=s[i];if(o!==void 0)if(Array.isArray(o))do o=s[i],o!==void 0&&(e.push(s.time),t.push(...o)),s=n[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[i],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do o=s[i],o!==void 0&&(e.push(s.time),t.push(o)),s=n[r++];while(s!==void 0)}function Cx(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function jE(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function JE(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=Cx(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let l=jE(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}function Bg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function kg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function QE(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Br;case"vector":case"vector2":case"vector3":case"vector4":return xs;case"color":return Tl;case"quaternion":return kr;case"bool":case"boolean":return Ur;case"string":return Hr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function eM(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=QE(n.type);if(n.times===void 0){let i=[],r=[];ZE(n.keys,i,r,"value"),n.times=i,n.values=r}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Za(n.settings)&&(t.settings={inTangents:ds(n.settings.inTangents,Float32Array),outTangents:ds(n.settings.outTangents,Float32Array)}),t}function Hg(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function Ip(n,e,t,i){let r=cM(i);switch(t){case pp:return n*e;case Ku:return n*e/r.components*r.byteLength;case Zu:return n*e/r.components*r.byteLength;case _s:return n*e*2/r.components*r.byteLength;case ju:return n*e*2/r.components*r.byteLength;case mp:return n*e*3/r.components*r.byteLength;case Bi:return n*e*4/r.components*r.byteLength;case Ju:return n*e*4/r.components*r.byteLength;case Dl:case Ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fl:case Ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eh:case nh:return Math.max(n,16)*Math.max(e,8)/4;case Qu:case th:return Math.max(n,8)*Math.max(e,8)/2;case ih:case rh:case oh:case ah:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sh:case Bl:case lh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case hh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case dh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case fh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ph:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case mh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case gh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case xh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case vh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case _h:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case bh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Mh:case Sh:case Th:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wh:case Ah:return Math.ceil(n/4)*Math.ceil(e/4)*8;case kl:case Rh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cM(n){switch(n){case xi:case up:return{byteLength:1,components:1};case ua:case hp:case nr:return{byteLength:2,components:1};case Yu:case $u:return{byteLength:2,components:4};case tr:case qu:case Ri:return{byteLength:4,components:1};case dp:case fp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Xg,Zf,qg,Nl,Yg,aa,mr,vn,_n,io,vs,jf,Jf,Qf,In,ro,$g,Kg,zu,Zg,jg,Hn,Jg,Qg,ep,Yn,ex,tx,nx,Gu,ix,rx,sx,ox,ax,lu,cu,uu,qo,hu,du,fu,pu,tp,lx,cx,gr,np,ip,rp,sp,op,ap,lp,Of,ux,cp,so,la,Vu,Wu,fi,Oi,Yo,rn,Xu,oo,sn,ca,An,xi,up,hp,ua,qu,tr,Ri,nr,Yu,$u,ao,dp,fp,pp,mp,Bi,Or,Vr,Ku,Zu,_s,ju,Ju,Dl,Ol,Fl,Ul,Qu,eh,th,nh,ih,rh,sh,oh,ah,Bl,lh,ch,uh,hh,dh,fh,ph,mh,gh,xh,vh,_h,yh,bh,Eh,Mh,Sh,Th,wh,Ah,kl,Rh,Ws,Xs,ou,Ff,Uf,Bf,kf,hx,gp,Hl,ha,dx,Ch,fx,Wt,Rn,cn,tl,Ft,au,px,mx,gx,xx,xp,vx,_x,vp,_p,yp,lo,bp,Fi,$o,Q0,Zo,Mx,dr,Jn,eg,ja,qs,vi,Ae,ei,O,lf,tg,nt,cf,ng,ig,pt,Po,mu,tE,Ys,nE,hf,wn,bt,gu,kn,il,xu,Ne,Lo,Ki,iE,rE,as,Nc,Si,rg,sg,Qi,rl,sE,og,No,Rr,Dc,za,oE,aE,ag,lg,cg,ug,lE,Do,df,on,tt,cE,jo,Sx,ls,Oc,Ee,Qn,er,Zi,Cr,pf,Ir,Oo,Fo,hg,mf,gf,xf,vf,_f,yf,fs,ai,Pr,ji,Fc,Uo,Bo,ko,cs,us,ks,Ga,Uc,Bc,Hs,Tn,kc,uE,gn,sl,ol,ze,hE,Va,Ef,pi,dE,Di,Mf,Ho,Ti,Wa,Bn,Rt,$s,oi,ps,Sf,fE,pE,Ji,mE,mi,Lr,Tf,Hc,zc,Ks,xn,fg,zs,Gc,pg,Vc,Wc,Xc,wf,qc,mg,Yc,ke,Xa,gg,xg,xE,vg,Kc,Af,_g,Rf,al,Jo,ms,yg,vE,ll,un,zo,bg,Zc,Eg,_E,qa,Ya,Ct,Gs,yE,jc,gs,Mg,vu,Qo,_u,yu,Sg,$a,Jc,Cf,Tg,Zs,wg,Ag,cl,ul,ea,Rg,Hf,eu,tu,hl,ta,dl,fl,Fr,pl,ml,wi,gl,js,li,xl,bu,Ui,vl,Eu,Ig,Pg,If,Pf,Lf,Mu,Su,Tu,wu,Au,Ru,Js,Cu,RE,Vf,El,eo,Ml,Je,Cn,to,Sl,Ph,YE,$E,Le,Iu,no,ci,Pu,Lu,fr,Nu,Du,Ou,Fu,gi,Ur,Tl,Br,Uu,kr,Hr,xs,wl,hr,Bu,Ix,pr,Nr,Wf,ia,Go,ku,zr,ra,Nf,zg,Gg,sa,ru,su,ur,Al,hs,Vg,Wg,mn,Xf,Rl,qf,Cl,Ai,Yf,Il,Gr,ui,Df,Pl,Vo,Wo,oa,Hu,Rp,tM,Cp,nM,iM,rM,sM,oM,aM,lM,$f,Vt,G3,Ll,Kf,Pp=Dt(()=>{Xg=0,Zf=1,qg=2,Nl=1,Yg=2,aa=3,mr=0,vn=1,_n=2,io=0,vs=1,jf=2,Jf=3,Qf=4,In=5,ro=100,$g=101,Kg=102,zu=103,Zg=104,jg=200,Hn=201,Jg=202,Qg=203,ep=204,Yn=205,ex=206,tx=207,nx=208,Gu=209,ix=210,rx=211,sx=212,ox=213,ax=214,lu=0,cu=1,uu=2,qo=3,hu=4,du=5,fu=6,pu=7,tp=0,lx=1,cx=2,gr=0,np=1,ip=2,rp=3,sp=4,op=5,ap=6,lp=7,Of="attached",ux="detached",cp=300,so=301,la=302,Vu=303,Wu=304,fi=1e3,Oi=1001,Yo=1002,rn=1003,Xu=1004,oo=1005,sn=1006,ca=1007,An=1008,xi=1009,up=1010,hp=1011,ua=1012,qu=1013,tr=1014,Ri=1015,nr=1016,Yu=1017,$u=1018,ao=1020,dp=35902,fp=35899,pp=1021,mp=1022,Bi=1023,Or=1026,Vr=1027,Ku=1028,Zu=1029,_s=1030,ju=1031,Ju=1033,Dl=33776,Ol=33777,Fl=33778,Ul=33779,Qu=35840,eh=35841,th=35842,nh=35843,ih=36196,rh=37492,sh=37496,oh=37488,ah=37489,Bl=37490,lh=37491,ch=37808,uh=37809,hh=37810,dh=37811,fh=37812,ph=37813,mh=37814,gh=37815,xh=37816,vh=37817,_h=37818,yh=37819,bh=37820,Eh=37821,Mh=36492,Sh=36494,Th=36495,wh=36283,Ah=36284,kl=36285,Rh=36286,Ws=2300,Xs=2301,ou=2302,Ff=2303,Uf=2400,Bf=2401,kf=2402,hx=2500,gp=0,Hl=1,ha=2,dx=3200,Ch=0,fx=1,Wt="",Rn="srgb",cn="srgb-linear",tl="linear",Ft="srgb",au=7680,px=519,mx=512,gx=513,xx=514,xp=515,vx=516,_x=517,vp=518,_p=519,yp=35044,lo=35048,bp="300 es",Fi=2e3,$o=2001;Q0={},Zo=null;Mx={[lu]:lu,[uu]:fu,[hu]:hu,[qo]:du,[cu]:cu,[fu]:uu,[pu]:pu,[du]:qo},dr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eg=1234567,ja=Math.PI/180,qs=180/Math.PI;vi={DEG2RAD:ja,RAD2DEG:qs,generateUUID:xr,clamp:dt,euclideanModulo:Ep,mapLinear:k1,inverseLerp:H1,lerp:Ja,damp:z1,pingpong:G1,smoothstep:V1,smootherstep:W1,randInt:X1,randFloat:q1,randFloatSpread:Y1,seededRandom:$1,degToRad:K1,radToDeg:Z1,isPowerOfTwo:j1,ceilPowerOfTwo:J1,floorPowerOfTwo:Mp,setQuaternionFromProperEuler:Q1,normalize:Tp,denormalize:Sp},Ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ei=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],d=s[o+0],f=s[o+1],m=s[o+2],y=s[o+3];if(h!==y||l!==d||c!==f||u!==m){let g=l*d+c*f+u*m+h*y;g<0&&(d=-d,f=-f,m=-m,y=-y,g=-g);let p=1-a;if(g<.9995){let x=Math.acos(g),v=Math.sin(x);p=Math.sin(p*x)/v,a=Math.sin(a*x)/v,l=l*p+d*a,c=c*p+f*a,u=u*p+m*a,h=h*p+y*a}else{l=l*p+d*a,c=c*p+f*a,u=u*p+m*a,h=h*p+y*a;let x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],d=s[o+1],f=s[o+2],m=s[o+3];return e[t]=a*m+u*h+l*f-c*d,e[t+1]=l*m+u*d+c*h-a*f,e[t+2]=c*m+u*f+a*d-l*h,e[t+3]=u*m-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),d=l(i/2),f=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return lf.copy(this).projectOnVector(e),this.sub(lf)}reflect(e){return this.sub(lf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lf=new O,tg=new ei,nt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],m=i[8],y=r[0],g=r[3],p=r[6],x=r[1],v=r[4],_=r[7],M=r[2],S=r[5],b=r[8];return s[0]=o*y+a*x+l*M,s[3]=o*g+a*v+l*S,s[6]=o*p+a*_+l*b,s[1]=c*y+u*x+h*M,s[4]=c*g+u*v+h*S,s[7]=c*p+u*_+h*b,s[2]=d*y+f*x+m*M,s[5]=d*g+f*v+m*S,s[8]=d*p+f*_+m*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,f=c*s-o*l,m=t*h+i*d+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=h*y,e[1]=(r*c-u*i)*y,e[2]=(a*i-r*o)*y,e[3]=d*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=f*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cf.makeScale(e,t)),this}rotate(e){return Vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cf.makeRotation(-e)),this}translate(e,t){return Vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cf=new nt,ng=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ig=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pt=eE();mu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Po===void 0&&(Po=Ko("canvas")),Po.width=e.width,Po.height=e.height;let r=Po.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Po}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ko("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Dr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Dr(t[i]/255)*255):t[i]=Dr(t[i]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tE=0,Ys=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tE++}),this.uuid=xr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(uf(r[o].image)):s.push(uf(r[o]))}else s=uf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};nE=0,hf=new O,wn=class n extends dr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Oi,r=Oi,s=sn,o=An,a=Bi,l=xi,c=n.DEFAULT_ANISOTROPY,u=Wt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nE++}),this.uuid=xr(),this.name="",this.source=new Ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hf).x}get height(){return this.source.getSize(hf).y}get depth(){return this.source.getSize(hf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fi:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case Yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fi:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case Yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=cp;wn.DEFAULT_ANISOTROPY=1;bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(f+1)/2,M=(p+1)/2,S=(u+d)/4,b=(h+y)/4,E=(m+g)/4;return v>_&&v>M?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=S/i,s=b/i):_>M?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=S/r,s=E/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=b/s,r=E/s),this.set(i,r,s,t),this}let x=Math.sqrt((g-m)*(g-m)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(h-y)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gu=class extends dr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new wn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ys(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends gu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},il=class extends wn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},xu=class extends wn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ne=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,l,c,u,h,d,f,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,d,f,m,y,g)}set(e,t,i,r,s,o,a,l,c,u,h,d,f,m,y,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Lo.setFromMatrixColumn(e,0).length(),s=1/Lo.setFromMatrixColumn(e,1).length(),o=1/Lo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,f=o*h,m=a*u,y=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+m*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,m=c*u,y=c*h;t[0]=d+y*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,m=c*u,y=c*h;t[0]=d-y*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,m=a*u,y=a*h;t[0]=l*u,t[4]=m*c-f,t[8]=d*c+y,t[1]=l*h,t[5]=y*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,y=a*c;t[0]=l*u,t[4]=y-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+m,t[10]=d-y*h}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,y=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+y,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(iE,e,rE)}lookAt(e,t,i){let r=this.elements;return Si.subVectors(e,t),Si.lengthSq()===0&&(Si.z=1),Si.normalize(),as.crossVectors(i,Si),as.lengthSq()===0&&(Math.abs(i.z)===1?Si.x+=1e-4:Si.z+=1e-4,Si.normalize(),as.crossVectors(i,Si)),as.normalize(),Nc.crossVectors(Si,as),r[0]=as.x,r[4]=Nc.x,r[8]=Si.x,r[1]=as.y,r[5]=Nc.y,r[9]=Si.y,r[2]=as.z,r[6]=Nc.z,r[10]=Si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],m=i[2],y=i[6],g=i[10],p=i[14],x=i[3],v=i[7],_=i[11],M=i[15],S=r[0],b=r[4],E=r[8],R=r[12],T=r[1],I=r[5],L=r[9],H=r[13],C=r[2],Z=r[6],B=r[10],D=r[14],J=r[3],P=r[7],k=r[11],W=r[15];return s[0]=o*S+a*T+l*C+c*J,s[4]=o*b+a*I+l*Z+c*P,s[8]=o*E+a*L+l*B+c*k,s[12]=o*R+a*H+l*D+c*W,s[1]=u*S+h*T+d*C+f*J,s[5]=u*b+h*I+d*Z+f*P,s[9]=u*E+h*L+d*B+f*k,s[13]=u*R+h*H+d*D+f*W,s[2]=m*S+y*T+g*C+p*J,s[6]=m*b+y*I+g*Z+p*P,s[10]=m*E+y*L+g*B+p*k,s[14]=m*R+y*H+g*D+p*W,s[3]=x*S+v*T+_*C+M*J,s[7]=x*b+v*I+_*Z+M*P,s[11]=x*E+v*L+_*B+M*k,s[15]=x*R+v*H+_*D+M*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],y=e[7],g=e[11],p=e[15],x=l*f-c*d,v=a*f-c*h,_=a*d-l*h,M=o*f-c*u,S=o*d-l*u,b=o*h-a*u;return t*(y*x-g*v+p*_)-i*(m*x-g*M+p*S)+r*(m*v-y*M+p*b)-s*(m*_-y*S+g*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],y=e[13],g=e[14],p=e[15],x=t*a-i*o,v=t*l-r*o,_=t*c-s*o,M=i*l-r*a,S=i*c-s*a,b=r*c-s*l,E=u*y-h*m,R=u*g-d*m,T=u*p-f*m,I=h*g-d*y,L=h*p-f*y,H=d*p-f*g,C=x*H-v*L+_*I+M*T-S*R+b*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/C;return e[0]=(a*H-l*L+c*I)*Z,e[1]=(r*L-i*H-s*I)*Z,e[2]=(y*b-g*S+p*M)*Z,e[3]=(d*S-h*b-f*M)*Z,e[4]=(l*T-o*H-c*R)*Z,e[5]=(t*H-r*T+s*R)*Z,e[6]=(g*_-m*b-p*v)*Z,e[7]=(u*b-d*_+f*v)*Z,e[8]=(o*L-a*T+c*E)*Z,e[9]=(i*T-t*L-s*E)*Z,e[10]=(m*S-y*_+p*x)*Z,e[11]=(h*_-u*S-f*x)*Z,e[12]=(a*R-o*I-l*E)*Z,e[13]=(t*I-i*R+r*E)*Z,e[14]=(y*v-m*M-g*x)*Z,e[15]=(u*M-h*v+d*x)*Z,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,d=s*c,f=s*u,m=s*h,y=o*u,g=o*h,p=a*h,x=l*c,v=l*u,_=l*h,M=i.x,S=i.y,b=i.z;return r[0]=(1-(y+p))*M,r[1]=(f+_)*M,r[2]=(m-v)*M,r[3]=0,r[4]=(f-_)*S,r[5]=(1-(d+p))*S,r[6]=(g+x)*S,r[7]=0,r[8]=(m+v)*b,r[9]=(g-x)*b,r[10]=(1-(d+y))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Lo.set(r[0],r[1],r[2]).length(),a=Lo.set(r[4],r[5],r[6]).length(),l=Lo.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ki.copy(this);let c=1/o,u=1/a,h=1/l;return Ki.elements[0]*=c,Ki.elements[1]*=c,Ki.elements[2]*=c,Ki.elements[4]*=u,Ki.elements[5]*=u,Ki.elements[6]*=u,Ki.elements[8]*=h,Ki.elements[9]*=h,Ki.elements[10]*=h,t.setFromRotationMatrix(Ki),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Fi,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r),m,y;if(l)m=s/(o-s),y=o*s/(o-s);else if(a===Fi)m=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===$o)m=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Fi,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),f=-(i+r)/(i-r),m,y;if(l)m=1/(o-s),y=o/(o-s);else if(a===Fi)m=-2/(o-s),y=-(o+s)/(o-s);else if(a===$o)m=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Lo=new O,Ki=new Ne,iE=new O(0,0,0),rE=new O(1,1,1),as=new O,Nc=new O,Si=new O,rg=new Ne,sg=new ei,Qi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return rg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sg.setFromEuler(this),this.setFromQuaternion(sg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qi.DEFAULT_ORDER="XYZ";rl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sE=0,og=new O,No=new ei,Rr=new Ne,Dc=new O,za=new O,oE=new O,aE=new ei,ag=new O(1,0,0),lg=new O(0,1,0),cg=new O(0,0,1),ug={type:"added"},lE={type:"removed"},Do={type:"childadded",child:null},df={type:"childremoved",child:null},on=class n extends dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sE++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new Qi,i=new ei,r=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ne},normalMatrix:{value:new nt}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return No.setFromAxisAngle(e,t),this.quaternion.multiply(No),this}rotateOnWorldAxis(e,t){return No.setFromAxisAngle(e,t),this.quaternion.premultiply(No),this}rotateX(e){return this.rotateOnAxis(ag,e)}rotateY(e){return this.rotateOnAxis(lg,e)}rotateZ(e){return this.rotateOnAxis(cg,e)}translateOnAxis(e,t){return og.copy(e).applyQuaternion(this.quaternion),this.position.add(og.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ag,e)}translateY(e){return this.translateOnAxis(lg,e)}translateZ(e){return this.translateOnAxis(cg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Dc.copy(e):Dc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rr.lookAt(za,Dc,this.up):Rr.lookAt(Dc,za,this.up),this.quaternion.setFromRotationMatrix(Rr),r&&(Rr.extractRotation(r.matrixWorld),No.setFromRotationMatrix(Rr),this.quaternion.premultiply(No.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ug),Do.child=e,this.dispatchEvent(Do),Do.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lE),df.child=e,this.dispatchEvent(df),df.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ug),Do.child=e,this.dispatchEvent(Do),Do.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,e,oE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,aE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};on.DEFAULT_UP=new O(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;tt=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},cE={type:"move"},jo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cE)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new tt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Sx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},Oc={h:0,s:0,l:0};Ee=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=pt.workingColorSpace){if(e=Ep(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=ff(o,s,e+1/3),this.g=ff(o,s,e),this.b=ff(o,s,e-1/3)}return pt.colorSpaceToWorking(this,r),this}setStyle(e,t=Rn){function i(s){s!==void 0&&parseFloat(s)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){let i=Sx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}copyLinearToSRGB(e){return this.r=Xo(e.r),this.g=Xo(e.g),this.b=Xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return pt.workingToColorSpace(Qn.copy(this),e),Math.round(dt(Qn.r*255,0,255))*65536+Math.round(dt(Qn.g*255,0,255))*256+Math.round(dt(Qn.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(Qn.copy(this),t);let i=Qn.r,r=Qn.g,s=Qn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(Qn.copy(this),t),e.r=Qn.r,e.g=Qn.g,e.b=Qn.b,e}getStyle(e=Rn){pt.workingToColorSpace(Qn.copy(this),e);let t=Qn.r,i=Qn.g,r=Qn.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+t,ls.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ls),e.getHSL(Oc);let i=Ja(ls.h,Oc.h,t),r=Ja(ls.s,Oc.s,t),s=Ja(ls.l,Oc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new Ee;Ee.NAMES=Sx;er=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zi=new O,Cr=new O,pf=new O,Ir=new O,Oo=new O,Fo=new O,hg=new O,mf=new O,gf=new O,xf=new O,vf=new bt,_f=new bt,yf=new bt,fs=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Zi.subVectors(e,t),r.cross(Zi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Zi.subVectors(r,t),Cr.subVectors(i,t),pf.subVectors(e,t);let o=Zi.dot(Zi),a=Zi.dot(Cr),l=Zi.dot(pf),c=Cr.dot(Cr),u=Cr.dot(pf),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,m=(o*u-a*l)*d;return s.set(1-f-m,m,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ir)===null?!1:Ir.x>=0&&Ir.y>=0&&Ir.x+Ir.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Ir)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ir.x),l.addScaledVector(o,Ir.y),l.addScaledVector(a,Ir.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return vf.setScalar(0),_f.setScalar(0),yf.setScalar(0),vf.fromBufferAttribute(e,t),_f.fromBufferAttribute(e,i),yf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(vf,s.x),o.addScaledVector(_f,s.y),o.addScaledVector(yf,s.z),o}static isFrontFacing(e,t,i,r){return Zi.subVectors(i,t),Cr.subVectors(e,t),Zi.cross(Cr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zi.subVectors(this.c,this.b),Cr.subVectors(this.a,this.b),Zi.cross(Cr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Oo.subVectors(r,i),Fo.subVectors(s,i),mf.subVectors(e,i);let l=Oo.dot(mf),c=Fo.dot(mf);if(l<=0&&c<=0)return t.copy(i);gf.subVectors(e,r);let u=Oo.dot(gf),h=Fo.dot(gf);if(u>=0&&h<=u)return t.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Oo,o);xf.subVectors(e,s);let f=Oo.dot(xf),m=Fo.dot(xf);if(m>=0&&f<=m)return t.copy(s);let y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Fo,a);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return hg.subVectors(s,r),a=(h-u)/(h-u+(f-m)),t.copy(r).addScaledVector(hg,a);let p=1/(g+y+d);return o=y*p,a=d*p,t.copy(i).addScaledVector(Oo,o).addScaledVector(Fo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ai=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ji):ji.fromBufferAttribute(s,o),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fc.copy(i.boundingBox)),Fc.applyMatrix4(e.matrixWorld),this.union(Fc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ga),Uc.subVectors(this.max,Ga),Uo.subVectors(e.a,Ga),Bo.subVectors(e.b,Ga),ko.subVectors(e.c,Ga),cs.subVectors(Bo,Uo),us.subVectors(ko,Bo),ks.subVectors(Uo,ko);let t=[0,-cs.z,cs.y,0,-us.z,us.y,0,-ks.z,ks.y,cs.z,0,-cs.x,us.z,0,-us.x,ks.z,0,-ks.x,-cs.y,cs.x,0,-us.y,us.x,0,-ks.y,ks.x,0];return!bf(t,Uo,Bo,ko,Uc)||(t=[1,0,0,0,1,0,0,0,1],!bf(t,Uo,Bo,ko,Uc))?!1:(Bc.crossVectors(cs,us),t=[Bc.x,Bc.y,Bc.z],bf(t,Uo,Bo,ko,Uc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pr=[new O,new O,new O,new O,new O,new O,new O,new O],ji=new O,Fc=new ai,Uo=new O,Bo=new O,ko=new O,cs=new O,us=new O,ks=new O,Ga=new O,Uc=new O,Bc=new O,Hs=new O;Tn=new O,kc=new Ae,uE=0,gn=class extends dr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uE++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=yp,this.updateRanges=[],this.gpuType=Ri,this.version=0,this._normalizationScale=e!==void 0?Ih(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)kc.fromBufferAttribute(this,t),kc.applyMatrix3(e),this.setXY(t,kc.x,kc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix3(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tp(e,this.array)}},sl=class extends gn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},ol=class extends gn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},ze=class extends gn{constructor(e,t,i){super(new Float32Array(e),t,i)}},hE=new ai,Va=new O,Ef=new O,pi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):hE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Va.subVectors(e,this.center);let t=Va.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Va,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ef.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Va.copy(e.center).add(Ef)),this.expandByPoint(Va.copy(e.center).sub(Ef))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dE=0,Di=new Ne,Mf=new on,Ho=new O,Ti=new ai,Wa=new ai,Bn=new O,Rt=class n extends dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dE++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(U1(e)?ol:sl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new nt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Di.makeRotationFromQuaternion(e),this.applyMatrix4(Di),this}rotateX(e){return Di.makeRotationX(e),this.applyMatrix4(Di),this}rotateY(e){return Di.makeRotationY(e),this.applyMatrix4(Di),this}rotateZ(e){return Di.makeRotationZ(e),this.applyMatrix4(Di),this}translate(e,t,i){return Di.makeTranslation(e,t,i),this.applyMatrix4(Di),this}scale(e,t,i){return Di.makeScale(e,t,i),this.applyMatrix4(Di),this}lookAt(e){return Mf.lookAt(e),Mf.updateMatrix(),this.applyMatrix4(Mf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ho).negate(),this.translate(Ho.x,Ho.y,Ho.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ze(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Ti.setFromBufferAttribute(s),this.morphTargetsRelative?(Bn.addVectors(this.boundingBox.min,Ti.min),this.boundingBox.expandByPoint(Bn),Bn.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(Bn)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(Ti.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Wa.setFromBufferAttribute(a),this.morphTargetsRelative?(Bn.addVectors(Ti.min,Wa.min),Ti.expandByPoint(Bn),Bn.addVectors(Ti.max,Wa.max),Ti.expandByPoint(Bn)):(Ti.expandByPoint(Wa.min),Ti.expandByPoint(Wa.max))}Ti.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Bn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Bn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Bn.fromBufferAttribute(a,c),l&&(Ho.fromBufferAttribute(e,c),Bn.add(Ho)),r=Math.max(r,i.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new gn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new O,l[R]=new O;let u=new O,h=new O,d=new O,f=new Ae,m=new Ae,y=new Ae,g=new O,p=new O;function x(R,T,I){c[R]=c[T]=c[I]=1,u.fromBufferAttribute(i,R),h.fromBufferAttribute(i,T),d.fromBufferAttribute(i,I),f.fromBufferAttribute(s,R),m.fromBufferAttribute(s,T),y.fromBufferAttribute(s,I),h.sub(u),d.sub(u),m.sub(f),y.sub(f);let L=1/(m.x*y.y-y.x*m.y);isFinite(L)&&(g.copy(h).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(L),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-y.x).multiplyScalar(L),a[R].add(g),a[T].add(g),a[I].add(g),l[R].add(p),l[T].add(p),l[I].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,T=v.length;R<T;++R){let I=v[R],L=I.start,H=I.count;for(let C=L,Z=L+H;C<Z;C+=3)x(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let _=new O,M=new O,S=new O,b=new O;function E(R){S.fromBufferAttribute(r,R),b.copy(S);let T=a[R];_.copy(T),_.sub(S.multiplyScalar(S.dot(T))).normalize(),M.crossVectors(b,T);let L=M.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,L)}for(let R=0,T=i.count;R<T;++R)c[R]&&E(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new O,s=new O,o=new O,a=new O,l=new O,c=new O,u=new O,h=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Bn.fromBufferAttribute(e,t),Bn.normalize(),e.setXYZ(t,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new gn(d,u,h)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$s=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yp,this.updateRanges=[],this.version=0,this.uuid=xr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};oi=new O,ps=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Ih(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.applyMatrix4(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.applyNormalMatrix(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.transformDirection(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){nl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){nl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tp(e,this.data.array)}},Sf=new O,fE=new O,pE=new nt,Ji=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Sf.subVectors(i,t).cross(fE.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Sf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||pE.getNormalMatrix(e),r=this.coplanarPoint(Sf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mE=0,mi=class extends dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mE++}),this.uuid=xr(),this.name="",this.type="Material",this.blending=vs,this.side=mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ep,this.blendDst=Yn,this.blendEquation=ro,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=qo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=px,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=au,this.stencilZFail=au,this.stencilZPass=au,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ji().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ae().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Lr=new O,Tf=new O,Hc=new O,zc=new O,Ks=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Lr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Lr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Lr.copy(this.origin).addScaledVector(this.direction,t),Lr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Tf.copy(e).add(t).multiplyScalar(.5),Hc.copy(t).sub(e).normalize(),zc.copy(this.origin).sub(Tf);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Hc),a=zc.dot(this.direction),l=-zc.dot(Hc),c=zc.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*l-a,d=o*a-l,m=s*u,h>=0)if(d>=-m)if(d<=m){let y=1/u;h*=y,d*=y,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Tf).addScaledVector(Hc,d),f}intersectSphere(e,t){if(e.radius<0)return null;Lr.subVectors(e.center,this.origin);let i=Lr.dot(this.direction),r=Lr.dot(Lr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Lr)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,m=t.x-o.x,y=t.y-o.y,g=t.z-o.z,p=i.x-o.x,x=i.y-o.y,v=i.z-o.z,_=Math.abs(l),M=Math.abs(c),S=Math.abs(u),b,E,R,T,I,L,H,C,Z,B,D,J;if(_>=M&&_>=S?(R=l,L=h,Z=m,J=p,l>=0?(b=c,E=u,T=d,I=f,H=y,C=g,B=x,D=v):(b=u,E=c,T=f,I=d,H=g,C=y,B=v,D=x)):M>=S?(R=c,L=d,Z=y,J=x,c>=0?(b=u,E=l,T=f,I=h,H=g,C=m,B=v,D=p):(b=l,E=u,T=h,I=f,H=m,C=g,B=p,D=v)):(R=u,L=f,Z=g,J=v,u>=0?(b=l,E=c,T=h,I=d,H=m,C=y,B=p,D=x):(b=c,E=l,T=d,I=h,H=y,C=m,B=x,D=p)),R===0)return null;let P=b/R,k=E/R,W=1/R,K=T-P*L,V=I-k*L,U=H-P*Z,X=C-k*Z,F=B-P*J,j=D-k*J,G=F*X-j*U,q=K*j-V*F,he=U*V-X*K;if(r){if(G<0||q<0||he<0)return null}else if((G<0||q<0||he<0)&&(G>0||q>0||he>0))return null;let Q=G+q+he;if(Q===0)return null;let pe=W*(G*L+q*Z+he*J);return(Q>0?pe<0:pe>0)?null:this.at(pe/Q,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xn=class extends mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=tp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fg=new Ne,zs=new Ks,Gc=new pi,pg=new O,Vc=new O,Wc=new O,Xc=new O,wf=new O,qc=new O,mg=new O,Yc=new O,ke=class extends on{constructor(e=new Rt,t=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){qc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(wf.fromBufferAttribute(h,e),o?qc.addScaledVector(wf,u):qc.addScaledVector(wf.sub(t),u))}t.add(qc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gc.copy(i.boundingSphere),Gc.applyMatrix4(s),zs.copy(e.ray).recast(e.near),!(Gc.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Gc,pg)===null||zs.origin.distanceToSquared(pg)>(e.far-e.near)**2))&&(fg.copy(s).invert(),zs.copy(e.ray).applyMatrix4(fg),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=x,M=v;_<M;_+=3){let S=a.getX(_),b=a.getX(_+1),E=a.getX(_+2);r=$c(this,p,e,i,c,u,h,S,b,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){let x=a.getX(g),v=a.getX(g+1),_=a.getX(g+2);r=$c(this,o,e,i,c,u,h,x,v,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=x,M=v;_<M;_+=3){let S=_,b=_+1,E=_+2;r=$c(this,p,e,i,c,u,h,S,b,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){let x=g,v=g+1,_=g+2;r=$c(this,o,e,i,c,u,h,x,v,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};Xa=new bt,gg=new bt,xg=new bt,xE=new bt,vg=new Ne,Kc=new O,Af=new pi,_g=new Ne,Rf=new Ks,al=class extends ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Of,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ai),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Kc),this.boundingBox.expandByPoint(Kc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Kc),this.boundingSphere.expandByPoint(Kc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Af.copy(this.boundingSphere),Af.applyMatrix4(r),e.ray.intersectsSphere(Af)!==!1&&(_g.copy(r).invert(),Rf.copy(e.ray).applyMatrix4(_g),!(this.boundingBox!==null&&Rf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Rf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Of?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ux?this.bindMatrixInverse.copy(this.bindMatrix).invert():qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;gg.fromBufferAttribute(r.attributes.skinIndex,e),xg.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Xa.copy(t),t.set(0,0,0,0)):(Xa.set(t.x,t.y,t.z,1),t.set(0,0,0)),Xa.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=xg.getComponent(s);if(o!==0){let a=gg.getComponent(s);vg.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(xE.copy(Xa).applyMatrix4(vg),o)}}return t.isVector4&&(t.w=Xa.w),t.applyMatrix4(this.bindMatrixInverse)}},Jo=class extends on{constructor(){super(),this.isBone=!0,this.type="Bone"}},ms=class extends wn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=rn,u=rn,h,d){super(null,o,a,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yg=new Ne,vE=new Ne,ll=class n{constructor(e=[],t=[]){this.uuid=xr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ne;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:vE;yg.multiplyMatrices(a,t[s]),yg.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new ms(t,e,e,Bi,Ri);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],o=t[s];o===void 0&&(qe("Skeleton: No bone found with UUID:",s),o=new Jo),this.bones.push(o),this.boneInverses.push(new Ne().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}},un=class extends gn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zo=new Ne,bg=new Ne,Zc=[],Eg=new ai,_E=new Ne,qa=new ke,Ya=new pi,Ct=class extends ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new un(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,_E)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zo),Eg.copy(e.boundingBox).applyMatrix4(zo),this.boundingBox.union(Eg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zo),Ya.copy(e.boundingSphere).applyMatrix4(zo),this.boundingSphere.union(Ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(qa.geometry=this.geometry,qa.material=this.material,qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ya.copy(this.boundingSphere),Ya.applyMatrix4(i),e.ray.intersectsSphere(Ya)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,zo),bg.multiplyMatrices(i,zo),qa.matrixWorld=bg,qa.raycast(e,Zc);for(let o=0,a=Zc.length;o<a;o++){let l=Zc[o];l.instanceId=s,l.object=this,t.push(l)}Zc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new un(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ms(new Float32Array(r*this.count),r,this.count,Ku,Ri));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gs=new pi,yE=new Ae(.5,.5),jc=new O,gs=class{constructor(e=new Ji,t=new Ji,i=new Ji,r=new Ji,s=new Ji,o=new Ji){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],f=s[7],m=s[8],y=s[9],g=s[10],p=s[11],x=s[12],v=s[13],_=s[14],M=s[15];if(r[0].setComponents(c-o,f-u,p-m,M-x).normalize(),r[1].setComponents(c+o,f+u,p+m,M+x).normalize(),r[2].setComponents(c+a,f+h,p+y,M+v).normalize(),r[3].setComponents(c-a,f-h,p-y,M-v).normalize(),i)r[4].setComponents(l,d,g,_).normalize(),r[5].setComponents(c-l,f-d,p-g,M-_).normalize();else if(r[4].setComponents(c-l,f-d,p-g,M-_).normalize(),t===Fi)r[5].setComponents(c+l,f+d,p+g,M+_).normalize();else if(t===$o)r[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){Gs.center.set(0,0,0);let t=yE.distanceTo(e.center);return Gs.radius=.7071067811865476+t,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(jc.x=r.normal.x>0?e.max.x:e.min.x,jc.y=r.normal.y>0?e.max.y:e.min.y,jc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(jc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mg=new Ne,vu=class n{constructor(){this.coordinateSystem=Fi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Mg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new gs),i[r].setFromProjectionMatrix(Mg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new gs),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}},Qo=class extends mi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_u=new O,yu=new O,Sg=new Ne,$a=new Ks,Jc=new pi,Cf=new O,Tg=new O,Zs=class extends on{constructor(e=new Rt,t=new Qo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)_u.fromBufferAttribute(t,r-1),yu.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=_u.distanceTo(yu);e.setAttribute("lineDistance",new ze(i,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jc.copy(i.boundingSphere),Jc.applyMatrix4(r),Jc.radius+=s,e.ray.intersectsSphere(Jc)===!1)return;Sg.copy(r).invert(),$a.copy(e.ray).applyMatrix4(Sg);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let y=f,g=m-1;y<g;y+=c){let p=u.getX(y),x=u.getX(y+1),v=Qc(this,e,$a,l,p,x,y);v&&t.push(v)}if(this.isLineLoop){let y=u.getX(m-1),g=u.getX(f),p=Qc(this,e,$a,l,y,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let y=f,g=m-1;y<g;y+=c){let p=Qc(this,e,$a,l,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=Qc(this,e,$a,l,m-1,f,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};wg=new O,Ag=new O,cl=class extends Zs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)wg.fromBufferAttribute(t,r),Ag.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+wg.distanceTo(Ag);e.setAttribute("lineDistance",new ze(i,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ul=class extends Zs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ea=class extends mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rg=new Ne,Hf=new Ks,eu=new pi,tu=new O,hl=class extends on{constructor(e=new Rt,t=new ea){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),eu.copy(i.boundingSphere),eu.applyMatrix4(r),eu.radius+=s,e.ray.intersectsSphere(eu)===!1)return;Rg.copy(r).invert(),Hf.copy(e.ray).applyMatrix4(Rg);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,y=f;m<y;m++){let g=c.getX(m);tu.fromBufferAttribute(h,g),Cg(tu,g,l,r,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,y=f;m<y;m++)tu.fromBufferAttribute(h,m),Cg(tu,m,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};ta=class extends wn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=rn,this.minFilter=rn,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Ys(Object.assign({},e.image)),this}},dl=class extends wn{constructor(e=[],t=so,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fl=class extends wn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fr=class extends wn{constructor(e,t,i=tr,r,s,o,a=rn,l=rn,c,u=Or,h=1){if(u!==Or&&u!==Vr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ys(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pl=class extends Fr{constructor(e,t=tr,i=so,r,s,o=rn,a=rn,l,c=Or){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ml=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wi=class n extends Rt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(u,3)),this.setAttribute("uv",new ze(h,2));function m(y,g,p,x,v,_,M,S,b,E,R){let T=_/b,I=M/E,L=_/2,H=M/2,C=S/2,Z=b+1,B=E+1,D=0,J=0,P=new O;for(let k=0;k<B;k++){let W=k*I-H;for(let K=0;K<Z;K++){let V=K*T-L;P[y]=V*x,P[g]=W*v,P[p]=C,c.push(P.x,P.y,P.z),P[y]=0,P[g]=0,P[p]=S>0?1:-1,u.push(P.x,P.y,P.z),h.push(K/b),h.push(1-k/E),D+=1}}for(let k=0;k<E;k++)for(let W=0;W<b;W++){let K=d+W+Z*k,V=d+W+Z*(k+1),U=d+(W+1)+Z*(k+1),X=d+(W+1)+Z*k;l.push(K,V,X),l.push(V,U,X),J+=6}a.addGroup(f,J,R),f+=J,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},gl=class n extends Rt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,m=i*2+s,y=r+1,g=new O,p=new O;for(let x=0;x<=m;x++){let v=0,_=0,M=0,S=0;if(x<=i){let R=x/i,T=R*Math.PI/2;_=-u-e*Math.cos(T),M=e*Math.sin(T),S=-e*Math.cos(T),v=R*h}else if(x<=i+s){let R=(x-i)/s;_=-u+R*t,M=e,S=0,v=h+R*d}else{let R=(x-i-s)/i,T=R*Math.PI/2;_=u+e*Math.sin(T),M=e*Math.cos(T),S=e*Math.sin(T),v=h+d+R*h}let b=Math.max(0,Math.min(1,v/f)),E=0;x===0?E=.5/r:x===m&&(E=-.5/r);for(let R=0;R<=r;R++){let T=R/r,I=T*Math.PI*2,L=Math.sin(I),H=Math.cos(I);p.x=-M*H,p.y=_,p.z=M*L,a.push(p.x,p.y,p.z),g.set(-M*H,S,M*L),g.normalize(),l.push(g.x,g.y,g.z),c.push(T+E,b)}if(x>0){let R=(x-1)*y;for(let T=0;T<r;T++){let I=R+T,L=R+T+1,H=x*y+T,C=x*y+T+1;o.push(I,L,H),o.push(L,C,H)}}}this.setIndex(o),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},js=class n extends Rt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new O,u=new Ae;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=i+h/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ze(o,3)),this.setAttribute("normal",new ze(a,3)),this.setAttribute("uv",new ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},li=class n extends Rt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],f=[],m=0,y=[],g=i/2,p=0;x(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new ze(h,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(f,2));function x(){let _=new O,M=new O,S=0,b=(t-e)/i;for(let E=0;E<=s;E++){let R=[],T=E/s,I=T*(t-e)+e;for(let L=0;L<=r;L++){let H=L/r,C=H*l+a,Z=Math.sin(C),B=Math.cos(C);M.x=I*Z,M.y=-T*i+g,M.z=I*B,h.push(M.x,M.y,M.z),_.set(Z,b,B).normalize(),d.push(_.x,_.y,_.z),f.push(H,1-T),R.push(m++)}y.push(R)}for(let E=0;E<r;E++)for(let R=0;R<s;R++){let T=y[R][E],I=y[R+1][E],L=y[R+1][E+1],H=y[R][E+1];(e>0||R!==0)&&(u.push(T,I,H),S+=3),(t>0||R!==s-1)&&(u.push(I,L,H),S+=3)}c.addGroup(p,S,0),p+=S}function v(_){let M=m,S=new Ae,b=new O,E=0,R=_===!0?e:t,T=_===!0?1:-1;for(let L=1;L<=r;L++)h.push(0,g*T,0),d.push(0,T,0),f.push(.5,.5),m++;let I=m;for(let L=0;L<=r;L++){let C=L/r*l+a,Z=Math.cos(C),B=Math.sin(C);b.x=R*B,b.y=g*T,b.z=R*Z,h.push(b.x,b.y,b.z),d.push(0,T,0),S.x=Z*.5+.5,S.y=B*.5*T+.5,f.push(S.x,S.y),m++}for(let L=0;L<r;L++){let H=M+L,C=I+L;_===!0?u.push(C,C+1,H):u.push(C+1,C,H),E+=3}c.addGroup(p,E,_===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xl=class n extends li{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bu=class n extends Rt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new ze(s,3)),this.setAttribute("normal",new ze(s.slice(),3)),this.setAttribute("uv",new ze(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let v=new O,_=new O,M=new O;for(let S=0;S<t.length;S+=3)f(t[S+0],v),f(t[S+1],_),f(t[S+2],M),l(v,_,M,x)}function l(x,v,_,M){let S=M+1,b=[];for(let E=0;E<=S;E++){b[E]=[];let R=x.clone().lerp(_,E/S),T=v.clone().lerp(_,E/S),I=S-E;for(let L=0;L<=I;L++)L===0&&E===S?b[E][L]=R:b[E][L]=R.clone().lerp(T,L/I)}for(let E=0;E<S;E++)for(let R=0;R<2*(S-E)-1;R++){let T=Math.floor(R/2);R%2===0?(d(b[E][T+1]),d(b[E+1][T]),d(b[E][T])):(d(b[E][T+1]),d(b[E+1][T+1]),d(b[E+1][T]))}}function c(x){let v=new O;for(let _=0;_<s.length;_+=3)v.x=s[_+0],v.y=s[_+1],v.z=s[_+2],v.normalize().multiplyScalar(x),s[_+0]=v.x,s[_+1]=v.y,s[_+2]=v.z}function u(){let x=new O;for(let v=0;v<s.length;v+=3){x.x=s[v+0],x.y=s[v+1],x.z=s[v+2];let _=g(x)/2/Math.PI+.5,M=p(x)/Math.PI+.5;o.push(_,1-M)}m(),h()}function h(){for(let x=0;x<o.length;x+=6){let v=o[x+0],_=o[x+2],M=o[x+4],S=Math.max(v,_,M),b=Math.min(v,_,M);S>.9&&b<.1&&(v<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),M<.2&&(o[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function f(x,v){let _=x*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function m(){let x=new O,v=new O,_=new O,M=new O,S=new Ae,b=new Ae,E=new Ae;for(let R=0,T=0;R<s.length;R+=9,T+=6){x.set(s[R+0],s[R+1],s[R+2]),v.set(s[R+3],s[R+4],s[R+5]),_.set(s[R+6],s[R+7],s[R+8]),S.set(o[T+0],o[T+1]),b.set(o[T+2],o[T+3]),E.set(o[T+4],o[T+5]),M.copy(x).add(v).add(_).divideScalar(3);let I=g(M);y(S,T+0,x,I),y(b,T+2,v,I),y(E,T+4,_,I)}}function y(x,v,_,M){M<0&&x.x===1&&(o[v]=x.x-1),_.x===0&&_.z===0&&(o[v]=M/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],d=i[r+1]-u,f=(o-u)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ae:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,r=[],s=[],o=[],a=new O,l=new Ne;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new O)}s[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(dt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(dt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],f*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},vl=class extends Ui{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ae){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Eu=class extends vl{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};Ig=new O,Pg=new O,If=new wp,Pf=new wp,Lf=new wp,Mu=class extends Ui{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new O){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Pg.subVectors(r[0],r[1]).add(r[0]),c=Pg);let h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Ig.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ig),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),f),y=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),If.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,y,g),Pf.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,y,g),Lf.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,y,g)}else this.curveType==="catmullrom"&&(If.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Pf.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Lf.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(If.calc(l),Pf.calc(l),Lf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Su=class extends Ui{constructor(e=new Ae,t=new Ae,i=new Ae,r=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ae){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(el(e,r.x,s.x,o.x,a.x),el(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tu=class extends Ui{constructor(e=new O,t=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new O){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(el(e,r.x,s.x,o.x,a.x),el(e,r.y,s.y,o.y,a.y),el(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wu=class extends Ui{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Au=class extends Ui{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ru=class extends Ui{constructor(e=new Ae,t=new Ae,i=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ae){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Qa(e,r.x,s.x,o.x),Qa(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Js=class extends Ui{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Qa(e,r.x,s.x,o.x),Qa(e,r.y,s.y,o.y),Qa(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cu=class extends Ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(Lg(a,l.x,c.x,u.x,h.x),Lg(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Ae().fromArray(r))}return this}},RE=Object.freeze({__proto__:null,ArcCurve:Eu,CatmullRomCurve3:Mu,CubicBezierCurve:Su,CubicBezierCurve3:Tu,EllipseCurve:vl,LineCurve:wu,LineCurve3:Au,QuadraticBezierCurve:Ru,QuadraticBezierCurve3:Js,SplineCurve:Cu});Vf=class{static triangulate(e,t,i=2){return CE(e,t,i)}},El=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Dg(e),Og(i,e);let o=e.length;t.forEach(Dg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Og(i,t[l]);let a=Vf.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};eo=class n extends Rt{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=dt(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,h=new O,d=new Ae,f=new O,m=new O,y=new O,g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(m)}for(let x=0;x<=t;x++){let v=i+x*u*r,_=Math.sin(v),M=Math.cos(v);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*_,h.y=e[S].y,h.z=e[S].x*M,o.push(h.x,h.y,h.z),d.x=x/t,d.y=S/(e.length-1),a.push(d.x,d.y);let b=l[3*S+0]*_,E=l[3*S+1],R=l[3*S+0]*M;c.push(b,E,R)}}for(let x=0;x<t;x++)for(let v=0;v<e.length-1;v++){let _=v+x*e.length,M=_,S=_+e.length,b=_+e.length+1,E=_+1;s.push(M,S,E),s.push(b,E,S)}this.setIndex(s),this.setAttribute("position",new ze(o,3)),this.setAttribute("uv",new ze(a,2)),this.setAttribute("normal",new ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ml=class n extends bu{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Je=class n extends Rt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,d=t/l,f=[],m=[],y=[],g=[];for(let p=0;p<u;p++){let x=p*d-o;for(let v=0;v<c;v++){let _=v*h-s;m.push(_,-x,0),y.push(0,0,1),g.push(v/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let v=x+c*p,_=x+c*(p+1),M=x+1+c*(p+1),S=x+1+c*p;f.push(v,_,S),f.push(_,M,S)}this.setIndex(f),this.setAttribute("position",new ze(m,3)),this.setAttribute("normal",new ze(y,3)),this.setAttribute("uv",new ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Cn=class n extends Rt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new O,d=new O,f=[],m=[],y=[],g=[];for(let p=0;p<=i;p++){let x=[],v=p/i,_=o+v*a,M=e*Math.cos(_),S=Math.sqrt(e*e-M*M),b=0;p===0&&o===0?b=.5/t:p===i&&l===Math.PI&&(b=-.5/t);for(let E=0;E<=t;E++){let R=E/t,T=r+R*s;h.x=-S*Math.cos(T),h.y=M,h.z=S*Math.sin(T),m.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),g.push(R+b,1-v),x.push(c++)}u.push(x)}for(let p=0;p<i;p++)for(let x=0;x<t;x++){let v=u[p][x+1],_=u[p][x],M=u[p+1][x],S=u[p+1][x+1];(p!==0||o>0)&&f.push(v,_,S),(p!==i-1||l<Math.PI)&&f.push(_,M,S)}this.setIndex(f),this.setAttribute("position",new ze(m,3)),this.setAttribute("normal",new ze(y,3)),this.setAttribute("uv",new ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},to=class n extends Rt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],u=[],h=[],d=new O,f=new O,m=new O;for(let y=0;y<=i;y++){let g=o+y/i*a;for(let p=0;p<=r;p++){let x=p/r*s;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),m.subVectors(f,d).normalize(),u.push(m.x,m.y,m.z),h.push(p/r),h.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=r;g++){let p=(r+1)*y+g-1,x=(r+1)*(y-1)+g-1,v=(r+1)*(y-1)+g,_=(r+1)*y+g;l.push(p,x,_),l.push(x,v,_)}this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(u,3)),this.setAttribute("uv",new ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Sl=class n extends Rt{constructor(e=new Js(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new Ae,u=new O,h=[],d=[],f=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new ze(h,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(f,2));function y(){for(let v=0;v<t;v++)g(v);g(s===!1?t:0),x(),p()}function g(v){u=e.getPointAt(v/t,u);let _=o.normals[v],M=o.binormals[v];for(let S=0;S<=r;S++){let b=S/r*Math.PI*2,E=Math.sin(b),R=-Math.cos(b);l.x=R*_.x+E*M.x,l.y=R*_.y+E*M.y,l.z=R*_.z+E*M.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let _=1;_<=r;_++){let M=(r+1)*(v-1)+(_-1),S=(r+1)*v+(_-1),b=(r+1)*v+_,E=(r+1)*(v-1)+_;m.push(M,S,E),m.push(S,b,E)}}function x(){for(let v=0;v<=t;v++)for(let _=0;_<=r;_++)c.x=v/t,c.y=_/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new RE[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};Ph={clone:co,merge:ti},YE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$E=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=YE,this.fragmentShader=$E,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=co(e.uniforms),this.uniformsGroups=qE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ee().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ae().fromArray(r.value);break;case"v3":this.uniforms[i].value=new O().fromArray(r.value);break;case"v4":this.uniforms[i].value=new bt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new nt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ne().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Iu=class extends Le{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},no=class extends mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ch,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ci=class extends no{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Pu=class extends mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lu=class extends mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};fr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nu=class extends fr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uf,endingEnd:Uf}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bf:s=e,a=2*t-i;break;case kf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bf:o=e,l=2*i-t;break;case kf:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(r-t),y=m*m,g=y*m,p=-d*g+2*d*y-d*m,x=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*m+1,v=(-1-f)*g+(1.5+f)*y+.5*m,_=f*g-f*y;for(let M=0;M!==a;++M)s[M]=p*o[u+M]+x*o[c+M]+v*o[l+M]+_*o[h+M];return s}},Du=class extends fr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*h+o[l+d]*u;return s}},Ou=class extends fr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Fu=class extends fr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(i-t)/(r-t),y=1-m;for(let g=0;g!==a;++g)s[g]=o[c+g]*y+o[l+g]*m;return s}let d=a*2,f=e-1;for(let m=0;m!==a;++m){let y=o[c+m],g=o[l+m],p=f*d+m*2,x=h[p],v=h[p+1],_=e*d+m*2,M=u[_],S=u[_+1],b=JE(i,t,x,M,r);s[m]=Cx(b,y,v,S,g)}return s}};gi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ds(t,this.TimeBufferType),this.values=ds(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ds(e.times,Array),values:ds(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Za(e.settings)&&(i.settings={inTangents:ds(e.settings.inTangents,Array),outTangents:ds(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ws:t=this.InterpolantFactoryMethodDiscrete;break;case Xs:t=this.InterpolantFactoryMethodLinear;break;case ou:t=this.InterpolantFactoryMethodSmooth;break;case Ff:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return Xs;case this.InterpolantFactoryMethodSmooth:return ou;case this.InterpolantFactoryMethodBezier:return Ff}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Za(this.settings)&&(Bg(this.settings.inTangents,e),Bg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Za(this.settings)&&(kg(this.settings.inTangents,e),kg(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){et("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&B1(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ou,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let m=0;m!==i;++m){let y=t[h+m];if(y!==t[d+m]||y!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Za(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Xs;Ur=class extends gi{constructor(e,t,i){super(e,t,i)}};Ur.prototype.ValueTypeName="bool";Ur.prototype.ValueBufferType=Array;Ur.prototype.DefaultInterpolation=Ws;Ur.prototype.InterpolantFactoryMethodLinear=void 0;Ur.prototype.InterpolantFactoryMethodSmooth=void 0;Tl=class extends gi{constructor(e,t,i,r){super(e,t,i,r)}};Tl.prototype.ValueTypeName="color";Br=class extends gi{constructor(e,t,i,r){super(e,t,i,r)}};Br.prototype.ValueTypeName="number";Uu=class extends fr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)ei.slerpFlat(s,0,o,c-a,o,c,l);return s}},kr=class extends gi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Uu(this.times,this.values,this.getValueSize(),e)}};kr.prototype.ValueTypeName="quaternion";kr.prototype.InterpolantFactoryMethodSmooth=void 0;Hr=class extends gi{constructor(e,t,i){super(e,t,i)}};Hr.prototype.ValueTypeName="string";Hr.prototype.ValueBufferType=Array;Hr.prototype.DefaultInterpolation=Ws;Hr.prototype.InterpolantFactoryMethodLinear=void 0;Hr.prototype.InterpolantFactoryMethodSmooth=void 0;xs=class extends gi{constructor(e,t,i,r){super(e,t,i,r)}};xs.prototype.ValueTypeName="vector";wl=class{constructor(e="",t=-1,i=[],r=hx){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=xr(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(eM(i[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=i.length;s!==o;++s)t.push(gi.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let u=KE(l);l=Ug(l,1,u),c=Ug(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Br(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(s);if(u&&u.length>1){let h=u[1],d=r[h];d||(r[h]=d=[]),d.push(c)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};hr={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Hg(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Hg(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};Bu=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ix=new Bu,pr=class{constructor(e){this.manager=e!==void 0?e:Ix,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};pr.DEFAULT_MATERIAL_NAME="__DEFAULT";Nr={},Wf=class extends Error{constructor(e,t){super(e),this.response=t}},ia=class extends pr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=hr.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Nr[e]!==void 0){Nr[e].push({onLoad:t,onProgress:i,onError:r});return}Nr[e]=[],Nr[e].push({onLoad:t,onProgress:i,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Nr[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,y=0,g=new ReadableStream({start(p){x();function x(){h.read().then(({done:v,value:_})=>{if(v)p.close();else{y+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:f});for(let S=0,b=u.length;S<b;S++){let E=u[S];E.onProgress&&E.onProgress(M)}p.enqueue(_),x()}},v=>{p.error(v)})}}});return new Response(g)}else throw new Wf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{hr.add(`file:${e}`,c);let u=Nr[e];delete Nr[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Nr[e];if(u===void 0)throw this.manager.itemError(e),c;delete Nr[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Go=new WeakMap,ku=class extends pr{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=hr.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=Go.get(o);h===void 0&&(h=[],Go.set(o,h)),h.push({onLoad:t,onError:r})}return o}let a=Ko("img");function l(){u(),t&&t(this);let h=Go.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Go.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),hr.remove(`image:${e}`);let d=Go.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(h)}Go.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),hr.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}},zr=class extends pr{constructor(e){super(e)}load(e,t,i,r){let s=new wn,o=new ku(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},ra=class extends on{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Nf=new Ne,zg=new O,Gg=new O,sa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gs,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zg.setFromMatrixPosition(e.matrixWorld),t.position.copy(zg),Gg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Nf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Nf,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===$o||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Nf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ru=new O,su=new ei,ur=new O,Al=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ru,su,ur),ur.x===1&&ur.y===1&&ur.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ru,su,ur.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ru,su,ur),ur.x===1&&ur.y===1&&ur.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ru,su,ur.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hs=new O,Vg=new Ae,Wg=new Ae,mn=class extends Al{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ja*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,Vg,Wg),t.subVectors(Wg,Vg)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ja*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xf=class extends sa{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=qs*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Rl=class extends ra{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Xf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},qf=class extends sa{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},Cl=class extends ra{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new qf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ai=class extends Al{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yf=class extends sa{constructor(){super(new Ai(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Il=class extends ra{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new Yf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Gr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ui=class extends Rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Df=new WeakMap,Pl=class extends pr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=hr.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{Df.has(o)===!0?(r&&r(Df.get(o)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return hr.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Df.set(l,c),hr.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});hr.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Vo=-90,Wo=1,oa=class extends on{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mn(Vo,Wo,e,t);r.layers=this.layers,this.add(r);let s=new mn(Vo,Wo,e,t);s.layers=this.layers,this.add(s);let o=new mn(Vo,Wo,e,t);o.layers=this.layers,this.add(o);let a=new mn(Vo,Wo,e,t);a.layers=this.layers,this.add(a);let l=new mn(Vo,Wo,e,t);l.layers=this.layers,this.add(l);let c=new mn(Vo,Wo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$o)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Hu=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Rp="\\[\\]\\.:\\/",tM=new RegExp("["+Rp+"]","g"),Cp="[^"+Rp+"]",nM="[^"+Rp.replace("\\.","")+"]",iM=/((?:WC+[\/:])*)/.source.replace("WC",Cp),rM=/(WCOD+)?/.source.replace("WCOD",nM),sM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cp),oM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cp),aM=new RegExp("^"+iM+rM+sM+oM+"$"),lM=["material","materials","bones","map"],$f=class{constructor(e,t,i){let r=i||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tM,"")}static parseTrackName(e){let t=aM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);lM.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=$f;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];G3=new Float32Array(1),Ll=class extends $s{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Kf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Jx(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function hM(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],y=h[f];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++d,h[d]=y)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let y=h[f];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}function qT(n,e,t,i,r,s){let o=new Ee(0),a=r===!0?0:1,l,c,u=null,h=0,d=null;function f(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let _=x.backgroundBlurriness>0;v=e.get(v,_)}return v}function m(x){let v=!1,_=f(x);_===null?g(o,a):_&&_.isColor&&(g(_,1),v=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(x,v){let _=f(v);_&&_.isCubeTexture?(c===void 0&&(c=new ke(new wi(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:co(_r.backgroundCube.uniforms),vertexShader:_r.backgroundCube.vertexShader,fragmentShader:_r.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,S,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(XT.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qx),c.material.toneMapped=pt.getTransfer(_.colorSpace)!==Ft,(u!==_||h!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ke(new Je(2,2),new Le({name:"BackgroundMaterial",uniforms:co(_r.background.uniforms),vertexShader:_r.background.vertexShader,fragmentShader:_r.background.fragmentShader,side:mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=pt.getTransfer(_.colorSpace)!==Ft,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,d=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,v){x.getRGB(Lh,Ap(n)),t.buffers.color.setClear(Lh.r,Lh.g,Lh.b,v,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),a=v,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(o,a)},render:m,addToRenderList:y,dispose:p}}function YT(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(I,L,H,C,Z){let B=!1,D=h(I,C,H,L);s!==D&&(s=D,c(s.object)),B=f(I,C,H,Z),B&&m(I,C,H,Z),Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,_(I,L,H,C),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function h(I,L,H,C){let Z=C.wireframe===!0,B=i[L.id];B===void 0&&(B={},i[L.id]=B);let D=I.isInstancedMesh===!0?I.id:0,J=B[D];J===void 0&&(J={},B[D]=J);let P=J[H.id];P===void 0&&(P={},J[H.id]=P);let k=P[Z];return k===void 0&&(k=d(l()),P[Z]=k),k}function d(I){let L=[],H=[],C=[];for(let Z=0;Z<t;Z++)L[Z]=0,H[Z]=0,C[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:C,object:I,attributes:{},index:null}}function f(I,L,H,C){let Z=s.attributes,B=L.attributes,D=0,J=H.getAttributes();for(let P in J)if(J[P].location>=0){let W=Z[P],K=B[P];if(K===void 0&&(P==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),P==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),W===void 0||W.attribute!==K||K&&W.data!==K.data)return!0;D++}return s.attributesNum!==D||s.index!==C}function m(I,L,H,C){let Z={},B=L.attributes,D=0,J=H.getAttributes();for(let P in J)if(J[P].location>=0){let W=B[P];W===void 0&&(P==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),P==="instanceColor"&&I.instanceColor&&(W=I.instanceColor));let K={};K.attribute=W,W&&W.data&&(K.data=W.data),Z[P]=K,D++}s.attributes=Z,s.attributesNum=D,s.index=C}function y(){let I=s.newAttributes;for(let L=0,H=I.length;L<H;L++)I[L]=0}function g(I){p(I,0)}function p(I,L){let H=s.newAttributes,C=s.enabledAttributes,Z=s.attributeDivisors;H[I]=1,C[I]===0&&(n.enableVertexAttribArray(I),C[I]=1),Z[I]!==L&&(n.vertexAttribDivisor(I,L),Z[I]=L)}function x(){let I=s.newAttributes,L=s.enabledAttributes;for(let H=0,C=L.length;H<C;H++)L[H]!==I[H]&&(n.disableVertexAttribArray(H),L[H]=0)}function v(I,L,H,C,Z,B,D){D===!0?n.vertexAttribIPointer(I,L,H,Z,B):n.vertexAttribPointer(I,L,H,C,Z,B)}function _(I,L,H,C){y();let Z=C.attributes,B=H.getAttributes(),D=L.defaultAttributeValues;for(let J in B){let P=B[J];if(P.location>=0){let k=Z[J];if(k===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(k=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(k=I.instanceColor)),k!==void 0){let W=k.normalized,K=k.itemSize,V=e.get(k);if(V===void 0)continue;let U=V.buffer,X=V.type,F=V.bytesPerElement,j=X===n.INT||X===n.UNSIGNED_INT||k.gpuType===qu;if(k.isInterleavedBufferAttribute){let G=k.data,q=G.isInterleavedBuffer===!0?G.stride:G.itemSize,he=k.offset;if(G.isInstancedInterleavedBuffer||G.isInstancedBufferAttribute){for(let Q=0;Q<P.locationSize;Q++)p(P.location+Q,G.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Q=0;Q<P.locationSize;Q++)g(P.location+Q);n.bindBuffer(n.ARRAY_BUFFER,U);for(let Q=0;Q<P.locationSize;Q++)v(P.location+Q,K/P.locationSize,X,W,q*F,(he+K/P.locationSize*Q)*F,j)}else{if(k.isInstancedBufferAttribute){for(let G=0;G<P.locationSize;G++)p(P.location+G,k.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let G=0;G<P.locationSize;G++)g(P.location+G);n.bindBuffer(n.ARRAY_BUFFER,U);for(let G=0;G<P.locationSize;G++)v(P.location+G,K/P.locationSize,X,W,K*F,K/P.locationSize*G*F,j)}}else if(D!==void 0){let W=D[J];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(P.location,W);break;case 3:n.vertexAttrib3fv(P.location,W);break;case 4:n.vertexAttrib4fv(P.location,W);break;default:n.vertexAttrib1fv(P.location,W)}}}}x()}function M(){R();for(let I in i){let L=i[I];for(let H in L){let C=L[H];for(let Z in C){let B=C[Z];for(let D in B)u(B[D].object),delete B[D];delete C[Z]}}delete i[I]}}function S(I){if(i[I.id]===void 0)return;let L=i[I.id];for(let H in L){let C=L[H];for(let Z in C){let B=C[Z];for(let D in B)u(B[D].object),delete B[D];delete C[Z]}}delete i[I.id]}function b(I){for(let L in i){let H=i[L];for(let C in H){let Z=H[C];if(Z[I.id]===void 0)continue;let B=Z[I.id];for(let D in B)u(B[D].object),delete B[D];delete Z[I.id]}}}function E(I){for(let L in i){let H=i[L],C=I.isInstancedMesh===!0?I.id:0,Z=H[C];if(Z!==void 0){for(let B in Z){let D=Z[B];for(let J in D)u(D[J].object),delete D[J];delete Z[B]}delete H[C],Object.keys(H).length===0&&delete i[L]}}}function R(){T(),o=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:b,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function $T(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function KT(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(b){return!(b!==Bi&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let E=b===nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==xi&&b!==Ri&&!E&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(qe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:_,maxSamples:M,samples:S}}function ZT(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Ji,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||r;return r=d,i=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!r||m===null||m.length===0||s&&!g)s?u(null):c();else{let x=s?0:i,v=x*4,_=p.clippingState||null;l.value=_,_=u(m,d,v,f);for(let M=0;M!==v;++M)_[M]=t[M];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,m){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let p=f+y*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=f;v!==y;++v,_+=4)o.copy(h[v]).applyMatrix4(x,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function Lx(n,e,t){return new Vl(n,{minFilter:An,generateMipmaps:e,type:nr,colorSpace:cn,depthBuffer:t})}function Wl(n,e,t){return new Le({name:n,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:vn,blending:io,depthTest:!1,depthWrite:!1})}function nw(){return Wl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ev}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; 

		}

		
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					
					
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function iw(){return Wl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tv}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						
						
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rw(){return Wl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${JT}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Nx(){return Wl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Dx(){return Wl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sw(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,f=!1){return d==null?null:f?o(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===Vu||f===Wu)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new Vl(m.height);return y.fromEquirectangularTexture(n,d),e.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Vu||f===Wu,y=f===so||f===la;if(m||y){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Dh(n)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return m&&x&&x.height>0||y&&x&&l(x)?(i===null&&(i=new Dh(n)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function a(d,f){return f===Vu?d.mapping=so:f===Wu&&(d.mapping=la),d}function l(d){let f=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function ow(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Vs("WebGLRenderer: "+i+" extension not supported."),r}}}function aw(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);let y=s.get(m);y&&(e.remove(y),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(m){let y=m.attributes;for(let g in y)e.update(y[g],n.ARRAY_BUFFER)}function h(m){let y=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let x=y!==null?y.array.length:g.array.length/3-1,v=g.count>=65535?ol:sl,_=new v(Math.ceil(x/3)*6,1),M=_.array;if(y!==null){let b=y.array;p=y.version;for(let E=0,R=0;E<x;E+=3){let T=b[E+0],I=b[E+1],L=b[E+2];M[R++]=T,M[R++]=I,M[R++]=I,M[R++]=L,M[R++]=L,M[R++]=T}}else{p=g.version;for(let b=0,E=0;b<x;b+=3){let R=b+0,T=b+1,I=b+2;M[E++]=R,M[E++]=T,M[E++]=T,M[E++]=I,M[E++]=I,M[E++]=R}}_.version=p;let S=s.get(m);S&&e.remove(S),s.set(m,_)}function d(m){let y=s.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&h(m)}else h(m);return s.get(m)}function f(){for(let m in r){let y=r[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function lw(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,s,h*o),t.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,s,h*o,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,f);let y=0;for(let g=0;g<f;g++)y+=d[g];t.update(y,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function cw(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:et("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function uw(n,e,t){let i=new WeakMap,r=new bt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let R=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),y===!0&&(v=3);let _=a.attributes.position.count*v,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*M*4*h),b=new il(S,_,M,h);b.type=Ri,b.needsUpdate=!0;let E=v*4;for(let T=0;T<h;T++){let I=g[T],L=p[T],H=x[T],C=_*M*4*T;for(let Z=0;Z<I.count;Z++){let B=Z*E;f===!0&&(r.fromBufferAttribute(I,Z),S[C+B+0]=r.x,S[C+B+1]=r.y,S[C+B+2]=r.z,S[C+B+3]=0),m===!0&&(r.fromBufferAttribute(L,Z),S[C+B+4]=r.x,S[C+B+5]=r.y,S[C+B+6]=r.z,S[C+B+7]=0),y===!0&&(r.fromBufferAttribute(H,Z),S[C+B+8]=r.x,S[C+B+9]=r.y,S[C+B+10]=r.z,S[C+B+11]=H.itemSize===4?r.w:1)}}d={count:h,texture:b,size:new Ae(_,M)},i.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function hw(n,e,t,i,r){let s=new WeakMap;function o(c){let u=r.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return d}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}function fw(n,e,t,i,r,s){let o=new kn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Rt;u.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ze([0,2,0,0,2,0],2));let h=new Iu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ke(u,h),f=new Ai(-1,1,1,-1,0,1),m=null,y=null,g=!1,p,x=null,v=[],_=!1;this.setSize=function(M,S){o.setSize(M,S),a!==null&&a.setSize(M,S),l!==null&&l.setSize(M,S);for(let b=0;b<v.length;b++){let E=v[b];E.setSize&&E.setSize(M,S)}},this.setEffects=function(M){v=M,_=v.length>0&&v[0].isRenderPass===!0;let S=o.width,b=o.height;v.length>0&&a===null&&(a=new kn(S,b,{type:nr,depthBuffer:!1,stencilBuffer:!1}),l=new kn(S,b,{type:nr,depthBuffer:!1,stencilBuffer:!1}));let E=r===!0&&v.some(R=>R.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new Fr(S,b),s===!0&&(c.format=Vr,c.type=ao)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let R=0;R<v.length;R++){let T=v[R];T.setSize&&T.setSize(S,b),E&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(M,S){if(g||M.toneMapping===gr&&v.length===0)return!1;if(x=S,S!==null){let b=S.width,E=S.height;(o.width!==b||o.height!==E)&&this.setSize(b,E)}return _===!1&&M.setRenderTarget(o),p=M.toneMapping,M.toneMapping=gr,!0},this.hasRenderPass=function(){return _},this.end=function(M,S){M.toneMapping=p,g=!0;let b=o,E=a;for(let R=0;R<v.length;R++){let T=v[R];T.enabled!==!1&&(T.render(M,E,b,S),T.needsSwap!==!1&&(b=E,E=E===a?l:a))}if(m!==M.outputColorSpace||y!==M.toneMapping){m=M.outputColorSpace,y=M.toneMapping,h.defines={},pt.getTransfer(m)===Ft&&(h.defines.SRGB_TRANSFER="");let R=dw[y];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(x),M.render(d,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}function fa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Ox[r];if(s===void 0&&(s=new Float32Array(r),Ox[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fh(n,e){let t=Fx[e];t===void 0&&(t=new Int32Array(e),Fx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function pw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function mw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2fv(this.addr,e),Ln(t,e)}}function gw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pn(t,e))return;n.uniform3fv(this.addr,e),Ln(t,e)}}function xw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4fv(this.addr,e),Ln(t,e)}}function vw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ln(t,e)}else{if(Pn(t,i))return;kx.set(i),n.uniformMatrix2fv(this.addr,!1,kx),Ln(t,i)}}function _w(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ln(t,e)}else{if(Pn(t,i))return;Bx.set(i),n.uniformMatrix3fv(this.addr,!1,Bx),Ln(t,i)}}function yw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ln(t,e)}else{if(Pn(t,i))return;Ux.set(i),n.uniformMatrix4fv(this.addr,!1,Ux),Ln(t,i)}}function bw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ew(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2iv(this.addr,e),Ln(t,e)}}function Mw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;n.uniform3iv(this.addr,e),Ln(t,e)}}function Sw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4iv(this.addr,e),Ln(t,e)}}function Tw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ww(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2uiv(this.addr,e),Ln(t,e)}}function Aw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;n.uniform3uiv(this.addr,e),Ln(t,e)}}function Rw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4uiv(this.addr,e),Ln(t,e)}}function Uh(n){return n.version===0&&(n.compareFunction=_p,n.needsUpdate=!0),n}function Cw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Uh(iv):s=nv,t.setTexture2D(e||s,r)}function Iw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||ov,r)}function Pw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Uh(rv):s=av,t.setTextureCube(e||s,r)}function Lw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||sv,r)}function Nw(n){switch(n){case 5126:return pw;case 35664:return mw;case 35665:return gw;case 35666:return xw;case 35674:return vw;case 35675:return _w;case 35676:return yw;case 5124:case 35670:return bw;case 35667:case 35671:return Ew;case 35668:case 35672:return Mw;case 35669:case 35673:return Sw;case 5125:return Tw;case 36294:return ww;case 36295:return Aw;case 36296:return Rw;case 35678:case 36198:case 36298:case 36306:case 35682:return Cw;case 35679:case 36299:case 36307:return Iw;case 35680:case 36300:case 36308:case 36293:return Pw;case 36289:case 36303:case 36311:case 36292:return Lw}}function Dw(n,e){n.uniform1fv(this.addr,e)}function Ow(n,e){let t=fa(e,this.size,2);n.uniform2fv(this.addr,t)}function Fw(n,e){let t=fa(e,this.size,3);n.uniform3fv(this.addr,t)}function Uw(n,e){let t=fa(e,this.size,4);n.uniform4fv(this.addr,t)}function Bw(n,e){let t=fa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function kw(n,e){let t=fa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Hw(n,e){let t=fa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function zw(n,e){n.uniform1iv(this.addr,e)}function Gw(n,e){n.uniform2iv(this.addr,e)}function Vw(n,e){n.uniform3iv(this.addr,e)}function Ww(n,e){n.uniform4iv(this.addr,e)}function Xw(n,e){n.uniform1uiv(this.addr,e)}function qw(n,e){n.uniform2uiv(this.addr,e)}function Yw(n,e){n.uniform3uiv(this.addr,e)}function $w(n,e){n.uniform4uiv(this.addr,e)}function Kw(n,e,t){let i=this.cache,r=e.length,s=Fh(t,r);Pn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Uh(iv):o=nv;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function Zw(n,e,t){let i=this.cache,r=e.length,s=Fh(t,r);Pn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ov,s[o])}function jw(n,e,t){let i=this.cache,r=e.length,s=Fh(t,r);Pn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Uh(rv):o=av;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function Jw(n,e,t){let i=this.cache,r=e.length,s=Fh(t,r);Pn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||sv,s[o])}function Qw(n){switch(n){case 5126:return Dw;case 35664:return Ow;case 35665:return Fw;case 35666:return Uw;case 35674:return Bw;case 35675:return kw;case 35676:return Hw;case 5124:case 35670:return zw;case 35667:case 35671:return Gw;case 35668:case 35672:return Vw;case 35669:case 35673:return Ww;case 5125:return Xw;case 36294:return qw;case 36295:return Yw;case 36296:return $w;case 35678:case 36198:case 36298:case 36306:case 35682:return Kw;case 35679:case 36299:case 36307:return Zw;case 35680:case 36300:case 36308:case 36293:return jw;case 36289:case 36303:case 36311:case 36292:return Jw}}function Hx(n,e){n.seq.push(e),n.map[e.id]=e}function eA(n,e,t){let i=n.name,r=i.length;for(Lp.lastIndex=0;;){let s=Lp.exec(i),o=Lp.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Hx(t,c===void 0?new Dp(a,n,e):new Op(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Fp(a),Hx(t,h)),t=h}}}function zx(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function iA(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function rA(n){pt._getMatrix(Gx,pt.workingColorSpace,n);let e=`mat3( ${Gx.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(n)){case tl:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Vx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+iA(n.getShaderSource(e),a)}else return s}function sA(n,e){let t=rA(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function aA(n,e){let t=oA[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function lA(){pt.getLuminanceCoefficients(Nh);let n=Nh.x.toFixed(4),e=Nh.y.toFixed(4),t=Nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gl).join(`
`)}function uA(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function hA(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Gl(n){return n!==""}function Wx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Up(n){return n.replace(dA,fA)}function fA(n,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Up(t)}function qx(n){return n.replace(pA,mA)}function mA(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Yx(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function xA(n){return gA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function _A(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":vA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function bA(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":yA[n.combine]||"ENVMAP_BLENDING_NONE"}function EA(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=xA(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=_A(t),h=bA(t),d=cA(t),f=uA(s),m=r.createProgram(),y,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Gl).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Gl).join(`
`),g.length>0&&(g+=`
`)):(y=[Yx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gl).join(`
`),g=[Yx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gr?"#define TONE_MAPPING":"",t.toneMapping!==gr?ft.tonemapping_pars_fragment:"",t.toneMapping!==gr?aA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,sA("linearToOutputTexel",t.outputColorSpace),lA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gl).join(`
`)),o=Up(o),o=Wx(o,t),o=Xx(o,t),a=Up(a),a=Wx(a,t),a=Xx(a,t),o=qx(o),a=qx(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===bp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=p+y+o,v=p+g+a,_=zx(r,r.VERTEX_SHADER,x),M=zx(r,r.FRAGMENT_SHADER,v);r.attachShader(m,_),r.attachShader(m,M),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function S(T){if(n.debug.checkShaderErrors){let I=r.getProgramInfoLog(m)||"",L=r.getShaderInfoLog(_)||"",H=r.getShaderInfoLog(M)||"",C=I.trim(),Z=L.trim(),B=H.trim(),D=!0,J=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,_,M);else{let P=Vx(r,_,"vertex"),k=Vx(r,M,"fragment");et("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+C+`
`+P+`
`+k)}else C!==""?qe("WebGLProgram: Program Info Log:",C):(Z===""||B==="")&&(J=!1);J&&(T.diagnostics={runnable:D,programLog:C,vertexShader:{log:Z,prefix:y},fragmentShader:{log:B,prefix:g}})}r.deleteShader(_),r.deleteShader(M),b=new da(r,m),E=hA(r,m)}let b;this.getUniforms=function(){return b===void 0&&S(this),b};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(m,tA)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nA++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=M,this}function SA(n){return n===_s||n===Bl||n===kl}function TA(n,e,t,i,r,s){let o=new rl,a=new Bp,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,E,R,T,I,L){let H=T.fog,C=I.geometry,Z=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?T.environment:null,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,D=e.get(b.envMap||Z,B),J=d[b.type],P=i.precision;b.precision!==null&&(P=i.getMaxPrecision(b.precision),P!==b.precision&&qe("WebGLProgram.getParameters:",b.precision,"not supported, using",P,"instead."));let k=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,W=k!==void 0?k.length:0,K=0;C.morphAttributes.position!==void 0&&(K=1),C.morphAttributes.normal!==void 0&&(K=2),C.morphAttributes.color!==void 0&&(K=3);let V,U,X,F;if(J){let we=_r[J];V=we.vertexShader,U=we.fragmentShader}else{V=b.vertexShader,U=b.fragmentShader;let we=a.getVertexShaderStage(b),It=a.getFragmentShaderStage(b);a.update(b,we,It),X=we.id,F=It.id}let j=n.getRenderTarget(),G=n.state.buffers.depth.getReversed(),q=I.isInstancedMesh===!0,he=I.isBatchedMesh===!0,Q=!!b.map,pe=!!b.matcap,oe=!!D,ce=oe&&D.isPMREMTexture===!0,Ie=!!b.aoMap,Oe=!!b.lightMap,ct=!!b.bumpMap&&b.wireframe===!1,ut=!!b.normalMap,Nt=!!b.displacementMap,rt=!!b.emissiveMap,wt=!!b.metalnessMap,Bt=!!b.roughnessMap,bn=b.anisotropy>0,$=b.clearcoat>0,Nn=b.diffuseRoughness>0,yt=b.dispersion>0,kt=b.retroreflectivity>0,_e=b.iridescence>0,zt=b.sheen>0,Ye=b.transmission>0,$e=bn&&!!b.anisotropyMap,N=$&&!!b.clearcoatMap,w=$&&!!b.clearcoatNormalMap,ee=$&&!!b.clearcoatRoughnessMap,me=Nn&&!!b.diffuseRoughnessMap,ue=_e&&!!b.iridescenceMap,ye=_e&&!!b.iridescenceThicknessMap,ve=zt&&!!b.sheenColorMap,se=zt&&!!b.sheenRoughnessMap,ae=!!b.specularMap,Me=!!b.specularColorMap,z=!!b.specularIntensityMap,le=Ye&&!!b.transmissionMap,re=Ye&&!!b.thicknessMap,ge=!!b.gradientMap,xe=!!b.alphaMap,be=b.alphaTest>0,We=!!b.alphaHash,Qe=!!b.extensions,fe=gr;b.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(fe=n.toneMapping);let De=ce?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,st={shaderID:J,shaderType:b.type,shaderName:b.name,vertexShader:V,fragmentShader:U,defines:b.defines,customVertexShaderID:X,customFragmentShaderID:F,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:P,batching:he,batchingColor:he&&I._colorsTexture!==null,instancing:q,instancingColor:q&&I.instanceColor!==null,instancingMorph:q&&I.morphTexture!==null,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Q,matcap:pe,envMap:oe,envMapMode:oe&&D.mapping,envMapPMREM:ce,envMapMaxLod:ce?De.length-1:null,envMapSize:ce?De[0].width:null,aoMap:Ie,lightMap:Oe,bumpMap:ct,normalMap:ut,displacementMap:Nt,emissiveMap:rt,normalMapObjectSpace:ut&&b.normalMapType===fx,normalMapTangentSpace:ut&&b.normalMapType===Ch,packedNormalMap:ut&&b.normalMapType===Ch&&SA(b.normalMap.format),metalnessMap:wt,roughnessMap:Bt,anisotropy:bn,anisotropyMap:$e,clearcoat:$,clearcoatMap:N,clearcoatNormalMap:w,clearcoatRoughnessMap:ee,diffuseRoughness:Nn,diffuseRoughnessMap:me,dispersion:yt,retroreflection:kt,iridescence:_e,iridescenceMap:ue,iridescenceThicknessMap:ye,sheen:zt,sheenColorMap:ve,sheenRoughnessMap:se,specularMap:ae,specularColorMap:Me,specularIntensityMap:z,transmission:Ye,transmissionMap:le,thicknessMap:re,gradientMap:ge,opaque:b.transparent===!1&&b.blending===vs&&b.alphaToCoverage===!1,alphaMap:xe,alphaTest:be,alphaHash:We,combine:b.combine,mapUv:Q&&f(b.map.channel),aoMapUv:Ie&&f(b.aoMap.channel),lightMapUv:Oe&&f(b.lightMap.channel),bumpMapUv:ct&&f(b.bumpMap.channel),normalMapUv:ut&&f(b.normalMap.channel),displacementMapUv:Nt&&f(b.displacementMap.channel),emissiveMapUv:rt&&f(b.emissiveMap.channel),metalnessMapUv:wt&&f(b.metalnessMap.channel),roughnessMapUv:Bt&&f(b.roughnessMap.channel),anisotropyMapUv:$e&&f(b.anisotropyMap.channel),clearcoatMapUv:N&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:se&&f(b.sheenRoughnessMap.channel),specularMapUv:ae&&f(b.specularMap.channel),specularColorMapUv:Me&&f(b.specularColorMap.channel),specularIntensityMapUv:z&&f(b.specularIntensityMap.channel),transmissionMapUv:le&&f(b.transmissionMap.channel),thicknessMapUv:re&&f(b.thicknessMap.channel),alphaMapUv:xe&&f(b.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ut||bn),vertexNormals:!!C.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!C.attributes.uv&&(Q||xe),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||C.attributes.normal===void 0&&ut===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:G,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:K,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:L.filter(we=>we.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:Q&&b.map.isVideoTexture===!0&&pt.getTransfer(b.map.colorSpace)===Ft,decodeVideoTextureEmissive:rt&&b.emissiveMap.isVideoTexture===!0&&pt.getTransfer(b.emissiveMap.colorSpace)===Ft,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===_n,flipSided:b.side===vn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Qe&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&b.extensions.multiDraw===!0||he)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function y(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)E.push(R),E.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(g(E,b),p(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function g(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapPMREM),b.push(E.envMapMaxLod),b.push(E.envMapSize),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.diffuseRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.numSunLights),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numSunLightShadows),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.numLightProbeGrids),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function p(b,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function x(b){let E=d[b.type],R;if(E){let T=_r[E];R=Ph.clone(T.uniforms)}else R=b.uniforms;return R}function v(b,E){let R=u.get(E);return R!==void 0?++R.usedTimes:(R=new EA(n,E,b,r),c.push(R),u.set(E,R)),R}function _(b){if(--b.usedTimes===0){let E=c.indexOf(b);c[E]=c[c.length-1],c.pop(),u.delete(b.cacheKey),b.destroy()}}function M(b){a.remove(b)}function S(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:x,acquireProgram:v,releaseProgram:_,releaseShaderCache:M,programs:c,dispose:S}}function wA(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function AA(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function $x(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Kx(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,y,g,p){let x=n[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:p},n[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=m,x.materialVariant=o(d),x.groupOrder=y,x.renderOrder=d.renderOrder,x.z=g,x.group=p),e++,x}function l(d,f,m,y,g,p,x){x.reversedDepth===!0&&(g=-g);let v=a(d,f,m,y,g,p);m.transmission>0?i.push(v):m.transparent===!0?r.push(v):t.push(v)}function c(d,f,m,y,g,p){let x=a(d,f,m,y,g,p);m.transmission>0?i.unshift(x):m.transparent===!0?r.unshift(x):t.unshift(x)}function u(d,f){t.length>1&&t.sort(d||AA),i.length>1&&i.sort(f||$x),r.length>1&&r.sort(f||$x)}function h(){for(let d=e,f=n.length;d<f;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function RA(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Kx,n.set(i,[o])):r>=s.length?(o=new Kx,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function CA(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Ee};break;case"SpotLight":t={position:new O,direction:new O,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function IA(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function LA(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function NA(n){let e=new CA,t=IA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let r=new O,s=new Ne,o=new Ne;function a(c){let u=0,h=0,d=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let f=0,m=0,y=0,g=0,p=0,x=0,v=0,_=0,M=0,S=0,b=0,E=0,R=0,T=0;c.sort(LA);for(let L=0,H=c.length;L<H;L++){let C=c[L],Z=C.color,B=C.intensity,D=C.distance,J=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===_s?J=C.shadow.map.texture:J=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=Z.r*B,h+=Z.g*B,d+=Z.b*B;else if(C.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(C.sh.coefficients[P],B);T++}else if(C.isSunLight){let P=e.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,W=t.get(C);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[m]=W,i.sunShadowMap[m]=J;let K=k.getViewportCount();for(let V=0;V<K;V++)i.sunShadowMatrix[y+V]=k.getMatrix(V),i.sunShadowCascade[y+V]=k._cascadeData[V];y+=K,m++}i.sun[f]=P,f++}else if(C.isDirectionalLight){let P=e.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,W=t.get(C);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,i.directionalShadow[g]=W,i.directionalShadowMap[g]=J,i.directionalShadowMatrix[g]=C.shadow.matrix,M++}i.directional[g]=P,g++}else if(C.isSpotLight){let P=e.get(C);P.position.setFromMatrixPosition(C.matrixWorld),P.color.copy(Z).multiplyScalar(B),P.distance=D,P.coneCos=Math.cos(C.angle),P.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),P.decay=C.decay,i.spot[x]=P;let k=C.shadow;if(C.map&&(i.spotLightMap[E]=C.map,E++,k.updateMatrices(C),C.castShadow&&R++),i.spotLightMatrix[x]=k.matrix,C.castShadow){let W=t.get(C);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=J,b++}x++}else if(C.isRectAreaLight){let P=e.get(C);P.color.copy(Z).multiplyScalar(B),P.halfWidth.set(C.width*.5,0,0),P.halfHeight.set(0,C.height*.5,0),i.rectArea[v]=P,v++}else if(C.isPointLight){let P=e.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),P.distance=C.distance,P.decay=C.decay,C.castShadow){let k=C.shadow,W=t.get(C);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,W.shadowCameraNear=k.camera.near,W.shadowCameraFar=k.camera.far,i.pointShadow[p]=W,i.pointShadowMap[p]=J,i.pointShadowMatrix[p]=C.shadow.matrix,S++}i.point[p]=P,p++}else if(C.isHemisphereLight){let P=e.get(C);P.skyColor.copy(C.color).multiplyScalar(B),P.groundColor.copy(C.groundColor).multiplyScalar(B),i.hemi[_]=P,_++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let I=i.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==p||I.spotLength!==x||I.rectAreaLength!==v||I.hemiLength!==_||I.numSunShadows!==m||I.numDirectionalShadows!==M||I.numPointShadows!==S||I.numSpotShadows!==b||I.numSpotMaps!==E||I.numLightProbes!==T)&&(i.sun.length=f,i.directional.length=g,i.spot.length=x,i.rectArea.length=v,i.point.length=p,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+E-R,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=T,I.sunLength=f,I.directionalLength=g,I.pointLength=p,I.spotLength=x,I.rectAreaLength=v,I.hemiLength=_,I.numSunShadows=m,I.numDirectionalShadows=M,I.numPointShadows=S,I.numSpotShadows=b,I.numSpotMaps=E,I.numLightProbes=T,i.version=PA++)}function l(c,u){let h=0,d=0,f=0,m=0,y=0,g=0,p=u.matrixWorldInverse;for(let x=0,v=c.length;x<v;x++){let _=c[x];if(_.isSunLight){let M=i.sun[h];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(p),h++}else if(_.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),d++}else if(_.isSpotLight){let M=i.spot[m];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let M=i.rectArea[y];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),o.identity(),s.copy(_.matrixWorld),s.premultiply(p),o.extractRotation(s),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:i}}function Zx(n){let e=new NA(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function DA(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Zx(n),e.set(r,[a])):s>=o.length?(a=new Zx(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function kA(n,e,t){let i=new gs,r=new Ae,s=new Ae,o=new bt,a=new Pu,l=new Lu,c={},u=t.maxTextureSize,h={[mr]:vn,[vn]:mr,[_n]:_n},d=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:OA,fragmentShader:FA}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Rt;m.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ke(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nl;let p=this.type;this.render=function(S,b,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Yg&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Nl);let R=n.getRenderTarget(),T=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),L=n.state;L.setBlending(io),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let H=p!==this.type;H&&b.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(Z=>Z.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,Z=S.length;C<Z;C++){let B=S[C],D=B.shadow;if(D===void 0){qe("WebGLShadowMap:",B,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);let J=D.getFrameExtents();r.multiply(J),s.copy(D.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/J.x),r.x=s.x*J.x,D.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/J.y),r.y=s.y*J.y,D.mapSize.y=s.y));let P=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=P,D.map===null||H===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===aa){if(B.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new kn(r.x,r.y,{format:_s,type:nr,minFilter:sn,magFilter:sn,generateMipmaps:!1}),D.map.texture.name=B.name+".shadowMap",D.map.depthTexture=new Fr(r.x,r.y,Ri),D.map.depthTexture.name=B.name+".shadowMapDepth",D.map.depthTexture.format=Or,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=rn,D.map.depthTexture.magFilter=rn}else B.isPointLight?(D.map=new Vl(r.x),D.map.depthTexture=new pl(r.x,tr)):(D.map=new kn(r.x,r.y),D.map.depthTexture=new Fr(r.x,r.y,tr)),D.map.depthTexture.name=B.name+".shadowMap",D.map.depthTexture.format=Or,this.type===Nl?(D.map.depthTexture.compareFunction=P?vp:xp,D.map.depthTexture.minFilter=sn,D.map.depthTexture.magFilter=sn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=rn,D.map.depthTexture.magFilter=rn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==r.x||D.map.height!==r.y)&&D.map.setSize(r.x,r.y);let k=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();B.isPointLight!==!0&&D.updateMatrices(B,E);let W=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:E.layers;for(let K=0;K<k;K++){let V=D.getCamera(K);if(B.isPointLight){let U=D.camera,X=D.matrix,F=B.distance||U.far;F!==U.far&&(U.far=F,U.updateProjectionMatrix()),zl.setFromMatrixPosition(B.matrixWorld),U.position.copy(zl),Np.copy(U.position),Np.add(UA[K]),U.up.copy(BA[K]),U.lookAt(Np),U.updateMatrixWorld(),X.makeTranslation(-zl.x,-zl.y,-zl.z),jx.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),D._frustum.setFromProjectionMatrix(jx,U.coordinateSystem,U.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,K),n.clear();else{K===0&&(n.setRenderTarget(D.map),n.clear());let U=D.getViewport(K);o.set(s.x*U.x,s.y*U.y,s.x*U.z,s.y*U.w),L.viewport(o)}i=D.getFrustum(K),_(b,E,V,B,W,this.type)}D.isPointLightShadow!==!0&&this.type===aa&&x(D,E),D.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(R,T,I)};function x(S,b){let E=e.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new kn(r.x,r.y,{format:_s,type:nr}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(b,null,E,d,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(b,null,E,f,y,null)}function v(S,b,E,R){let T=null,I=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)T=I;else if(T=E.isPointLight===!0?l:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let L=T.uuid,H=b.uuid,C=c[L];C===void 0&&(C={},c[L]=C);let Z=C[H];Z===void 0&&(Z=T.clone(),C[H]=Z,b.addEventListener("dispose",M)),T=Z}if(T.visible=b.visible,T.wireframe=b.wireframe,R===aa?T.side=b.shadowSide!==null?b.shadowSide:b.side:T.side=b.shadowSide!==null?b.shadowSide:h[b.side],T.alphaMap=b.alphaMap,T.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,T.map=b.map,T.clipShadows=b.clipShadows,T.clippingPlanes=b.clippingPlanes,T.clipIntersection=b.clipIntersection,T.displacementMap=b.displacementMap,T.displacementScale=b.displacementScale,T.displacementBias=b.displacementBias,T.wireframeLinewidth=b.wireframeLinewidth,T.linewidth=b.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=n.properties.get(T);L.light=E}return T}function _(S,b,E,R,T,I){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===aa)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let C=e.update(S),Z=S.material;if(Array.isArray(Z)){let B=C.groups;for(let D=0,J=B.length;D<J;D++){let P=B[D],k=Z[P.materialIndex];if(k&&k.visible){let W=v(S,k,R,I);S.onBeforeShadow(n,S,b,E,C,W,P),n.renderBufferDirect(E,null,C,W,S,P),S.onAfterShadow(n,S,b,E,C,W,P)}}}else if(Z.visible){let B=v(S,Z,R,I);S.onBeforeShadow(n,S,b,E,C,B,null),n.renderBufferDirect(E,null,C,B,S,null),S.onAfterShadow(n,S,b,E,C,B,null)}}let H=S.children;for(let C=0,Z=H.length;C<Z;C++)_(H[C],b,E,R,T,I)}function M(S){S.target.removeEventListener("dispose",M);for(let E in c){let R=c[E],T=S.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function HA(n,e){function t(){let z=!1,le=new bt,re=null,ge=new bt(0,0,0,0);return{setMask:function(xe){re!==xe&&!z&&(n.colorMask(xe,xe,xe,xe),re=xe)},setLocked:function(xe){z=xe},setClear:function(xe,be,We,Qe,fe){fe===!0&&(xe*=Qe,be*=Qe,We*=Qe),le.set(xe,be,We,Qe),ge.equals(le)===!1&&(n.clearColor(xe,be,We,Qe),ge.copy(le))},reset:function(){z=!1,re=null,ge.set(-1,0,0,0)}}}function i(){let z=!1,le=!1,re=null,ge=null,xe=null;return{setReversed:function(be){if(le!==be){let We=e.get("EXT_clip_control");be?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),le=be;let Qe=xe;xe=null,this.setClear(Qe)}},getReversed:function(){return le},setTest:function(be){be?G(n.DEPTH_TEST):q(n.DEPTH_TEST)},setMask:function(be){re!==be&&!z&&(n.depthMask(be),re=be)},setFunc:function(be){if(le&&(be=Mx[be]),ge!==be){switch(be){case lu:n.depthFunc(n.NEVER);break;case cu:n.depthFunc(n.ALWAYS);break;case uu:n.depthFunc(n.LESS);break;case qo:n.depthFunc(n.LEQUAL);break;case hu:n.depthFunc(n.EQUAL);break;case du:n.depthFunc(n.GEQUAL);break;case fu:n.depthFunc(n.GREATER);break;case pu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=be}},setLocked:function(be){z=be},setClear:function(be){xe!==be&&(xe=be,le&&(be=1-be),n.clearDepth(be))},reset:function(){z=!1,re=null,ge=null,xe=null,le=!1}}}function r(){let z=!1,le=null,re=null,ge=null,xe=null,be=null,We=null,Qe=null,fe=null;return{setTest:function(De){z||(De?G(n.STENCIL_TEST):q(n.STENCIL_TEST))},setMask:function(De){le!==De&&!z&&(n.stencilMask(De),le=De)},setFunc:function(De,st,we){(re!==De||ge!==st||xe!==we)&&(n.stencilFunc(De,st,we),re=De,ge=st,xe=we)},setOp:function(De,st,we){(be!==De||We!==st||Qe!==we)&&(n.stencilOp(De,st,we),be=De,We=st,Qe=we)},setLocked:function(De){z=De},setClear:function(De){fe!==De&&(n.clearStencil(De),fe=De)},reset:function(){z=!1,le=null,re=null,ge=null,xe=null,be=null,We=null,Qe=null,fe=null}}}let s=new t,o=new i,a=new r,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,m=[],y=null,g=!1,p=null,x=null,v=null,_=null,M=null,S=null,b=null,E=new Ee(0,0,0),R=0,T=!1,I=null,L=null,H=null,C=null,Z=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,J=0,P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(P)[1]),D=J>=1):P.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),D=J>=2);let k=null,W={},K=n.getParameter(n.SCISSOR_BOX),V=n.getParameter(n.VIEWPORT),U=new bt().fromArray(K),X=new bt().fromArray(V);function F(z,le,re,ge){let xe=new Uint8Array(4),be=n.createTexture();n.bindTexture(z,be),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<re;We++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(le+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return be}let j={};j[n.TEXTURE_2D]=F(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=F(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=F(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=F(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(n.DEPTH_TEST),o.setFunc(qo),ct(!1),ut(Zf),G(n.CULL_FACE),Ie(io);function G(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function q(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function he(z,le){return d[z]!==le?(n.bindFramebuffer(z,le),d[z]=le,z===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=le),z===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=le),!0):!1}function Q(z,le){let re=m,ge=!1;if(z){re=f.get(le),re===void 0&&(re=[],f.set(le,re));let xe=z.textures;if(re.length!==xe.length||re[0]!==n.COLOR_ATTACHMENT0){for(let be=0,We=xe.length;be<We;be++)re[be]=n.COLOR_ATTACHMENT0+be;re.length=xe.length,ge=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,ge=!0);ge&&n.drawBuffers(re)}function pe(z){return y!==z?(n.useProgram(z),y=z,!0):!1}let oe={[ro]:n.FUNC_ADD,[$g]:n.FUNC_SUBTRACT,[Kg]:n.FUNC_REVERSE_SUBTRACT};oe[zu]=n.MIN,oe[Zg]=n.MAX;let ce={[jg]:n.ZERO,[Hn]:n.ONE,[Jg]:n.SRC_COLOR,[ep]:n.SRC_ALPHA,[ix]:n.SRC_ALPHA_SATURATE,[nx]:n.DST_COLOR,[ex]:n.DST_ALPHA,[Qg]:n.ONE_MINUS_SRC_COLOR,[Yn]:n.ONE_MINUS_SRC_ALPHA,[Gu]:n.ONE_MINUS_DST_COLOR,[tx]:n.ONE_MINUS_DST_ALPHA,[rx]:n.CONSTANT_COLOR,[sx]:n.ONE_MINUS_CONSTANT_COLOR,[ox]:n.CONSTANT_ALPHA,[ax]:n.ONE_MINUS_CONSTANT_ALPHA};function Ie(z,le,re,ge,xe,be,We,Qe,fe,De){if(z===io){g===!0&&(q(n.BLEND),g=!1);return}if(g===!1&&(G(n.BLEND),g=!0),z!==In){if(z!==p||De!==T){if((x!==ro||M!==ro)&&(n.blendEquation(n.FUNC_ADD),x=ro,M=ro),De)switch(z){case vs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jf:n.blendFunc(n.ONE,n.ONE);break;case Jf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:et("WebGLState: Invalid blending: ",z);break}else switch(z){case vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Jf:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qf:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",z);break}v=null,_=null,S=null,b=null,E.set(0,0,0),R=0,p=z,T=De}return}xe=xe||le,be=be||re,We=We||ge,(le!==x||xe!==M)&&(n.blendEquationSeparate(oe[le],oe[xe]),x=le,M=xe),(re!==v||ge!==_||be!==S||We!==b)&&(n.blendFuncSeparate(ce[re],ce[ge],ce[be],ce[We]),v=re,_=ge,S=be,b=We),(Qe.equals(E)===!1||fe!==R)&&(n.blendColor(Qe.r,Qe.g,Qe.b,fe),E.copy(Qe),R=fe),p=z,T=!1}function Oe(z,le){z.side===_n?q(n.CULL_FACE):G(n.CULL_FACE);let re=z.side===vn;le&&(re=!re),ct(re),z.blending===vs&&z.transparent===!1?Ie(io):Ie(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);let ge=z.stencilWrite;a.setTest(ge),ge&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),rt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?G(n.SAMPLE_ALPHA_TO_COVERAGE):q(n.SAMPLE_ALPHA_TO_COVERAGE)}function ct(z){I!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),I=z)}function ut(z){z!==Xg?(G(n.CULL_FACE),z!==L&&(z===Zf?n.cullFace(n.BACK):z===qg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):q(n.CULL_FACE),L=z}function Nt(z){z!==H&&(D&&n.lineWidth(z),H=z)}function rt(z,le,re){z?(G(n.POLYGON_OFFSET_FILL),(C!==le||Z!==re)&&(C=le,Z=re,o.getReversed()&&(le=-le,re=-re),n.polygonOffset(le,re))):q(n.POLYGON_OFFSET_FILL)}function wt(z){z?G(n.SCISSOR_TEST):q(n.SCISSOR_TEST)}function Bt(z){z===void 0&&(z=n.TEXTURE0+B-1),k!==z&&(n.activeTexture(z),k=z)}function bn(z,le,re){re===void 0&&(k===null?re=n.TEXTURE0+B-1:re=k);let ge=W[re];ge===void 0&&(ge={type:void 0,texture:void 0},W[re]=ge),(ge.type!==z||ge.texture!==le)&&(k!==re&&(n.activeTexture(re),k=re),n.bindTexture(z,le||j[z]),ge.type=z,ge.texture=le)}function $(){let z=W[k];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Nn(){try{n.compressedTexImage2D(...arguments)}catch(z){et("WebGLState:",z)}}function yt(){try{n.compressedTexImage3D(...arguments)}catch(z){et("WebGLState:",z)}}function kt(){try{n.texSubImage2D(...arguments)}catch(z){et("WebGLState:",z)}}function _e(){try{n.texSubImage3D(...arguments)}catch(z){et("WebGLState:",z)}}function zt(){try{n.compressedTexSubImage2D(...arguments)}catch(z){et("WebGLState:",z)}}function Ye(){try{n.compressedTexSubImage3D(...arguments)}catch(z){et("WebGLState:",z)}}function $e(){try{n.texStorage2D(...arguments)}catch(z){et("WebGLState:",z)}}function N(){try{n.texStorage3D(...arguments)}catch(z){et("WebGLState:",z)}}function w(){try{n.texImage2D(...arguments)}catch(z){et("WebGLState:",z)}}function ee(){try{n.texImage3D(...arguments)}catch(z){et("WebGLState:",z)}}function me(z){return h[z]!==void 0?h[z]:n.getParameter(z)}function ue(z,le){h[z]!==le&&(n.pixelStorei(z,le),h[z]=le)}function ye(z){U.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),U.copy(z))}function ve(z){X.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),X.copy(z))}function se(z,le){let re=c.get(le);re===void 0&&(re=new WeakMap,c.set(le,re));let ge=re.get(z);ge===void 0&&(ge=n.getUniformBlockIndex(le,z.name),n.uniformBlockBinding(le,ge,ge),re.set(z,ge))}function ae(z,le,re){let xe=c.get(le).get(z);l[xe]!==re&&(n.bindBufferBase(n.UNIFORM_BUFFER,xe,re),l[xe]=re)}function Me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},k=null,W={},d={},l={},f=new WeakMap,m=[],y=null,g=!1,p=null,x=null,v=null,_=null,M=null,S=null,b=null,E=new Ee(0,0,0),R=0,T=!1,I=null,L=null,H=null,C=null,Z=null,U.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:G,disable:q,bindFramebuffer:he,drawBuffers:Q,useProgram:pe,setBlending:Ie,setMaterial:Oe,setFlipSided:ct,setCullFace:ut,setLineWidth:Nt,setPolygonOffset:rt,setScissorTest:wt,activeTexture:Bt,bindTexture:bn,unbindTexture:$,compressedTexImage2D:Nn,compressedTexImage3D:yt,texImage2D:w,texImage3D:ee,pixelStorei:ue,getParameter:me,updateUBOMapping:se,uniformBlockBinding:ae,texStorage2D:$e,texStorage3D:N,texSubImage2D:kt,texSubImage3D:_e,compressedTexSubImage2D:zt,compressedTexSubImage3D:Ye,scissor:ye,viewport:ve,reset:Me}}function zA(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,u=new WeakMap,h=new Set,d,f=new WeakMap,m=new Set,y=new FinalizationRegistry(N=>m.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,w){return g?new OffscreenCanvas(N,w):Ko("canvas")}function x(N,w,ee){let me=1,ue=$e(N);if((ue.width>ee||ue.height>ee)&&(me=ee/Math.max(ue.width,ue.height)),me<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ye=Math.floor(me*ue.width),ve=Math.floor(me*ue.height);d===void 0&&(d=p(ye,ve));let se=w?p(ye,ve):d;return se.width=ye,se.height=ve,se.getContext("2d").drawImage(N,0,0,ye,ve),qe("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ye+"x"+ve+")."),se}else return"data"in N&&qe("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),N;return N}function v(N){return N.generateMipmaps}function _(N){n.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(N,w,ee,me,ue,ye=!1){if(N!==null){if(n[N]!==void 0)return n[N];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ve;me&&(ve=e.get("EXT_texture_norm16"),ve||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=w;if(w===n.RED&&(ee===n.FLOAT&&(se=n.R32F),ee===n.HALF_FLOAT&&(se=n.R16F),ee===n.UNSIGNED_BYTE&&(se=n.R8),ee===n.UNSIGNED_SHORT&&ve&&(se=ve.R16_EXT),ee===n.SHORT&&ve&&(se=ve.R16_SNORM_EXT)),w===n.RED_INTEGER&&(ee===n.UNSIGNED_BYTE&&(se=n.R8UI),ee===n.UNSIGNED_SHORT&&(se=n.R16UI),ee===n.UNSIGNED_INT&&(se=n.R32UI),ee===n.BYTE&&(se=n.R8I),ee===n.SHORT&&(se=n.R16I),ee===n.INT&&(se=n.R32I)),w===n.RG&&(ee===n.FLOAT&&(se=n.RG32F),ee===n.HALF_FLOAT&&(se=n.RG16F),ee===n.UNSIGNED_BYTE&&(se=n.RG8),ee===n.UNSIGNED_SHORT&&ve&&(se=ve.RG16_EXT),ee===n.SHORT&&ve&&(se=ve.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(ee===n.UNSIGNED_BYTE&&(se=n.RG8UI),ee===n.UNSIGNED_SHORT&&(se=n.RG16UI),ee===n.UNSIGNED_INT&&(se=n.RG32UI),ee===n.BYTE&&(se=n.RG8I),ee===n.SHORT&&(se=n.RG16I),ee===n.INT&&(se=n.RG32I)),w===n.RGB_INTEGER&&(ee===n.UNSIGNED_BYTE&&(se=n.RGB8UI),ee===n.UNSIGNED_SHORT&&(se=n.RGB16UI),ee===n.UNSIGNED_INT&&(se=n.RGB32UI),ee===n.BYTE&&(se=n.RGB8I),ee===n.SHORT&&(se=n.RGB16I),ee===n.INT&&(se=n.RGB32I)),w===n.RGBA_INTEGER&&(ee===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),ee===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),ee===n.UNSIGNED_INT&&(se=n.RGBA32UI),ee===n.BYTE&&(se=n.RGBA8I),ee===n.SHORT&&(se=n.RGBA16I),ee===n.INT&&(se=n.RGBA32I)),w===n.RGB&&(ee===n.UNSIGNED_SHORT&&ve&&(se=ve.RGB16_EXT),ee===n.SHORT&&ve&&(se=ve.RGB16_SNORM_EXT),ee===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),ee===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),w===n.RGBA){let ae=ye?tl:pt.getTransfer(ue);ee===n.FLOAT&&(se=n.RGBA32F),ee===n.HALF_FLOAT&&(se=n.RGBA16F),ee===n.UNSIGNED_BYTE&&(se=ae===Ft?n.SRGB8_ALPHA8:n.RGBA8),ee===n.UNSIGNED_SHORT&&ve&&(se=ve.RGBA16_EXT),ee===n.SHORT&&ve&&(se=ve.RGBA16_SNORM_EXT),ee===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),ee===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function b(N,w){let ee;return N?w===null||w===tr||w===ao?ee=n.DEPTH24_STENCIL8:w===Ri?ee=n.DEPTH32F_STENCIL8:w===ua&&(ee=n.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===tr||w===ao?ee=n.DEPTH_COMPONENT24:w===Ri?ee=n.DEPTH_COMPONENT32F:w===ua&&(ee=n.DEPTH_COMPONENT16),ee}function E(N,w){return v(N)===!0||N.isFramebufferTexture&&N.minFilter!==rn&&N.minFilter!==sn?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function R(N){let w=new WeakRef(N);i.get(N).__ref=w,m.add(w),y.register(N,w,w)}function T(N){let w=i.get(N).__ref;w!==void 0&&(m.delete(w),y.unregister(w))}function I(N){H(N.target)}function L(N){C(N.target)}function H(N){N.removeEventListener("dispose",I),T(N),B(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&h.delete(N)}function C(N){N.removeEventListener("dispose",L),T(N),J(N)}function Z(){for(let N of m){let w=N.deref();w!==void 0&&(w.isRenderTarget===!0?C(w):H(w))}m.clear(),h.clear()}function B(N){let w=i.get(N);if(w.__webglInit===void 0)return;let ee=N.source,me=f.get(ee);if(me){let ue=me[w.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&D(N),Object.keys(me).length===0&&f.delete(ee)}i.remove(N)}function D(N){let w=i.get(N);n.deleteTexture(w.__webglTexture);let ee=N.source,me=f.get(ee);delete me[w.__cacheKey],o.memory.textures--}function J(N){let w=i.get(N);w.__depthDisposeCallback&&w.__depthDisposeCallback();let ee=N.depthTexture;if(ee&&ee.renderTarget===N&&H(ee),N.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(w.__webglFramebuffer[ue]))for(let ye=0;ye<w.__webglFramebuffer[ue].length;ye++)n.deleteFramebuffer(w.__webglFramebuffer[ue][ye]);else n.deleteFramebuffer(w.__webglFramebuffer[ue]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ue])}else{if(Array.isArray(w.__webglFramebuffer))for(let ue=0;ue<w.__webglFramebuffer.length;ue++)n.deleteFramebuffer(w.__webglFramebuffer[ue]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ue=0;ue<w.__webglColorRenderbuffer.length;ue++)w.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ue]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let me=N.textures;for(let ue=0,ye=me.length;ue<ye;ue++){let ve=i.get(me[ue]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),o.memory.textures--),i.remove(me[ue])}i.remove(N)}let P=0;function k(){P=0}function W(){return P}function K(N){P=N}function V(){let N=P;return N>=r.maxTextures&&qe("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),P+=1,N}function U(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.mipmapsAutoUpdate),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function X(N,w){let ee=i.get(N);if(N.isVideoTexture&&zt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&ee.__version!==N.version){let me=N.image;if(me===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Oe(ee,N,w);return}}else N.isExternalTexture&&(ee.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture,n.TEXTURE0+w)}function F(N,w){let ee=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ee.__version!==N.version){Oe(ee,N,w);return}else N.isExternalTexture&&(ee.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ee.__webglTexture,n.TEXTURE0+w)}function j(N,w){let ee=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ee.__version!==N.version){Oe(ee,N,w);return}t.bindTexture(n.TEXTURE_3D,ee.__webglTexture,n.TEXTURE0+w)}function G(N,w){let ee=i.get(N);if(N.version>0&&ee.__version!==N.version){ct(ee,N,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture,n.TEXTURE0+w)}let q={[fi]:n.REPEAT,[Oi]:n.CLAMP_TO_EDGE,[Yo]:n.MIRRORED_REPEAT},he={[rn]:n.NEAREST,[Xu]:n.NEAREST_MIPMAP_NEAREST,[oo]:n.NEAREST_MIPMAP_LINEAR,[sn]:n.LINEAR,[ca]:n.LINEAR_MIPMAP_NEAREST,[An]:n.LINEAR_MIPMAP_LINEAR},Q={[mx]:n.NEVER,[_p]:n.ALWAYS,[gx]:n.LESS,[xp]:n.LEQUAL,[xx]:n.EQUAL,[vp]:n.GEQUAL,[vx]:n.GREATER,[_x]:n.NOTEQUAL};function pe(N,w){if(w.type===Ri&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===sn||w.magFilter===ca||w.magFilter===oo||w.magFilter===An||w.minFilter===sn||w.minFilter===ca||w.minFilter===oo||w.minFilter===An)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,q[w.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,q[w.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,q[w.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,he[w.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,he[w.minFilter]),w.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Q[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===rn||w.minFilter!==oo&&w.minFilter!==An||w.type===Ri&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function oe(N,w){let ee=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",I),R(w));let me=w.source,ue=f.get(me);ue===void 0&&(ue={},f.set(me,ue));let ye=U(w);if(ye!==N.__cacheKey){ue[ye]===void 0&&(ue[ye]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),ue[ye].usedTimes++;let ve=ue[N.__cacheKey];ve!==void 0&&(ue[N.__cacheKey].usedTimes--,ve.usedTimes===0&&D(w)),N.__cacheKey=ye,N.__webglTexture=ue[ye].texture}return ee}function ce(N,w,ee){return Math.floor(Math.floor(N/ee)/w)}function Ie(N,w,ee,me){let ye=N.updateRanges;if(ye.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,ee,me,w.data);else{ye.sort((z,le)=>z.start-le.start);let ve=0;for(let z=1;z<ye.length;z++){let le=ye[ve],re=ye[z],ge=le.start+le.count,xe=ce(re.start,w.width,4),be=ce(le.start,w.width,4);re.start<=ge+1&&xe===be&&ce(re.start+re.count-1,w.width,4)===xe?le.count=Math.max(le.count,re.start+re.count-le.start):(++ve,ye[ve]=re)}ye.length=ve+1;let se=t.getParameter(n.UNPACK_ROW_LENGTH),ae=t.getParameter(n.UNPACK_SKIP_PIXELS),Me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let z=0,le=ye.length;z<le;z++){let re=ye[z],ge=Math.floor(re.start/4),xe=Math.ceil(re.count/4),be=ge%w.width,We=Math.floor(ge/w.width),Qe=xe,fe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,be),t.pixelStorei(n.UNPACK_SKIP_ROWS,We),t.texSubImage2D(n.TEXTURE_2D,0,be,We,Qe,fe,ee,me,w.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Me)}}function Oe(N,w,ee){let me=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(me=n.TEXTURE_3D);let ue=oe(N,w),ye=w.source;t.bindTexture(me,N.__webglTexture,n.TEXTURE0+ee);let ve=i.get(ye);if(ye.version!==ve.__version||ue===!0){if(t.activeTexture(n.TEXTURE0+ee),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let fe=pt.getPrimaries(pt.workingColorSpace),De=w.colorSpace===Wt?null:pt.getPrimaries(w.colorSpace),st=w.colorSpace===Wt||fe===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let ae=x(w.image,!1,r.maxTextureSize);ae=Ye(w,ae);let Me=s.convert(w.format,w.colorSpace),z=s.convert(w.type),le=S(w.internalFormat,Me,z,w.normalized,w.colorSpace,w.isVideoTexture);pe(me,w);let re,ge=w.mipmaps,xe=w.isVideoTexture!==!0,be=ve.__version===void 0||ue===!0,We=ye.dataReady,Qe=E(w,ae);if(w.isDepthTexture)le=b(w.format===Vr,w.type),be&&(xe?t.texStorage2D(n.TEXTURE_2D,1,le,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,le,ae.width,ae.height,0,Me,z,null));else if(w.isDataTexture)if(ge.length>0){xe&&be&&t.texStorage2D(n.TEXTURE_2D,Qe,le,ge[0].width,ge[0].height);for(let fe=0,De=ge.length;fe<De;fe++)re=ge[fe],xe?We&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,re.width,re.height,Me,z,re.data):t.texImage2D(n.TEXTURE_2D,fe,le,re.width,re.height,0,Me,z,re.data);w.generateMipmaps=!1}else xe?(be&&t.texStorage2D(n.TEXTURE_2D,Qe,le,ae.width,ae.height),We&&Ie(w,ae,Me,z)):t.texImage2D(n.TEXTURE_2D,0,le,ae.width,ae.height,0,Me,z,ae.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){xe&&be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,le,ge[0].width,ge[0].height,ae.depth);for(let fe=0,De=ge.length;fe<De;fe++)if(re=ge[fe],w.format!==Bi)if(Me!==null)if(xe){if(We)if(w.layerUpdates.size>0){let st=Ip(re.width,re.height,w.format,w.type);for(let we of w.layerUpdates){let It=re.data.subarray(we*st/re.data.BYTES_PER_ELEMENT,(we+1)*st/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,we,re.width,re.height,1,Me,It)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,re.width,re.height,ae.depth,Me,re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,le,re.width,re.height,ae.depth,0,re.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?We&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,re.width,re.height,ae.depth,Me,z,re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,le,re.width,re.height,ae.depth,0,Me,z,re.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{xe&&be&&t.texStorage2D(n.TEXTURE_2D,Qe,le,ge[0].width,ge[0].height);for(let fe=0,De=ge.length;fe<De;fe++)re=ge[fe],w.format!==Bi?Me!==null?xe?We&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,re.width,re.height,Me,re.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,le,re.width,re.height,0,re.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?We&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,re.width,re.height,Me,z,re.data):t.texImage2D(n.TEXTURE_2D,fe,le,re.width,re.height,0,Me,z,re.data)}else if(w.isDataArrayTexture)if(xe){if(be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,le,ae.width,ae.height,ae.depth),We)if(w.layerUpdates.size>0){let fe=Ip(ae.width,ae.height,w.format,w.type);for(let De of w.layerUpdates){let st=ae.data.subarray(De*fe/ae.data.BYTES_PER_ELEMENT,(De+1)*fe/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,De,ae.width,ae.height,1,Me,z,st)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Me,z,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,le,ae.width,ae.height,ae.depth,0,Me,z,ae.data);else if(w.isData3DTexture)xe?(be&&t.texStorage3D(n.TEXTURE_3D,Qe,le,ae.width,ae.height,ae.depth),We&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Me,z,ae.data)):t.texImage3D(n.TEXTURE_3D,0,le,ae.width,ae.height,ae.depth,0,Me,z,ae.data);else if(w.isFramebufferTexture){if(be)if(xe)t.texStorage2D(n.TEXTURE_2D,Qe,le,ae.width,ae.height);else{let fe=ae.width,De=ae.height;for(let st=0;st<Qe;st++)t.texImage2D(n.TEXTURE_2D,st,le,fe,De,0,Me,z,null),fe>>=1,De>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){let fe=n.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),ae.parentNode!==fe){fe.appendChild(ae),h.add(w),fe.onpaint=De=>{let st=De.changedElements;for(let we of h)st.includes(we.image)&&(we.needsUpdate=!0)},fe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ae);else{let st=n.RGBA,we=n.RGBA,It=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,st,we,It,ae)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ge.length>0){if(xe&&be){let fe=$e(ge[0]);t.texStorage2D(n.TEXTURE_2D,Qe,le,fe.width,fe.height)}for(let fe=0,De=ge.length;fe<De;fe++)re=ge[fe],xe?We&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Me,z,re):t.texImage2D(n.TEXTURE_2D,fe,le,Me,z,re);w.generateMipmaps=!1}else if(xe){if(be){let fe=$e(ae);t.texStorage2D(n.TEXTURE_2D,Qe,le,fe.width,fe.height)}We&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,z,ae)}else t.texImage2D(n.TEXTURE_2D,0,le,Me,z,ae);v(w)&&w.mipmapsAutoUpdate===!0&&_(me),ve.__version=ye.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function ct(N,w,ee){if(w.image.length!==6)return;let me=oe(N,w),ue=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+ee);let ye=i.get(ue);if(ue.version!==ye.__version||me===!0){t.activeTexture(n.TEXTURE0+ee);let ve=pt.getPrimaries(pt.workingColorSpace),se=w.colorSpace===Wt?null:pt.getPrimaries(w.colorSpace),ae=w.colorSpace===Wt||ve===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Me=w.isCompressedTexture||w.image[0].isCompressedTexture,z=w.image[0]&&w.image[0].isDataTexture,le=[];for(let we=0;we<6;we++)!Me&&!z?le[we]=x(w.image[we],!0,r.maxCubemapSize):le[we]=z?w.image[we].image:w.image[we],le[we]=Ye(w,le[we]);let re=le[0],ge=s.convert(w.format,w.colorSpace),xe=s.convert(w.type),be=S(w.internalFormat,ge,xe,w.normalized,w.colorSpace),We=w.isVideoTexture!==!0,Qe=ye.__version===void 0||me===!0,fe=ue.dataReady,De=E(w,re);pe(n.TEXTURE_CUBE_MAP,w);let st;if(w.isDepthTexture){if(be=b(w.format===Vr,w.type),Qe)if(We)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,be,re.width,re.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,be,re.width,re.height,0,ge,xe,null)}else if(Me){We&&Qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,De,be,re.width,re.height);for(let we=0;we<6;we++){st=le[we].mipmaps;for(let It=0;It<st.length;It++){let ht=st[It];w.format!==Bi?ge!==null?We?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,It,0,0,ht.width,ht.height,ge,ht.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,It,be,ht.width,ht.height,0,ht.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,It,0,0,ht.width,ht.height,ge,xe,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,It,be,ht.width,ht.height,0,ge,xe,ht.data)}}}else{if(st=w.mipmaps,We&&Qe){st.length>0&&De++;let we=$e(le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,De,be,we.width,we.height)}for(let we=0;we<6;we++)if(z){We?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,le[we].width,le[we].height,ge,xe,le[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,be,le[we].width,le[we].height,0,ge,xe,le[we].data);for(let It=0;It<st.length;It++){let St=st[It].image[we].image;We?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,It+1,0,0,St.width,St.height,ge,xe,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,It+1,be,St.width,St.height,0,ge,xe,St.data)}}else{We?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ge,xe,le[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,be,ge,xe,le[we]);for(let It=0;It<st.length;It++){let ht=st[It];We?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,It+1,0,0,ge,xe,ht.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,It+1,be,ge,xe,ht.image[we])}}}v(w)&&w.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),ye.__version=ue.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function ut(N,w,ee,me,ue,ye){let ve=s.convert(ee.format,ee.colorSpace),se=s.convert(ee.type),ae=S(ee.internalFormat,ve,se,ee.normalized,ee.colorSpace),Me=i.get(w),z=i.get(ee);if(z.__renderTarget=w,!Me.__hasExternalTextures){let le=Math.max(1,w.width>>ye),re=Math.max(1,w.height>>ye);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,ye,ae,le,re,w.depth,0,ve,se,null):t.texImage2D(ue,ye,ae,le,re,0,ve,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),_e(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ue,z.__webglTexture,0,kt(w)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,ue,z.__webglTexture,ye),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(N,w,ee){if(n.bindRenderbuffer(n.RENDERBUFFER,N),w.depthBuffer){let me=w.depthTexture,ue=me&&me.isDepthTexture?me.type:null,ye=b(w.stencilBuffer,ue),ve=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_e(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(w),ye,w.width,w.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(w),ye,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ye,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,N)}else{let me=w.textures;for(let ue=0;ue<me.length;ue++){let ye=me[ue],ve=s.convert(ye.format,ye.colorSpace),se=s.convert(ye.type),ae=S(ye.internalFormat,ve,se,ye.normalized,ye.colorSpace);_e(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(w),ae,w.width,w.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(w),ae,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ae,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function rt(N,w,ee){let me=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=i.get(w.depthTexture);ue.__renderTarget=w;let ye=me?w.depthTexture.image[0]:w.depthTexture.image;(!ue.__webglTexture||ye.width!==w.width||ye.height!==w.height)&&(ye.width=w.width,ye.height=w.height,w.depthTexture.needsUpdate=!0),me?G(w.depthTexture,0):X(w.depthTexture,0);let ve=ue.__webglTexture,se=kt(w),ae=me?n.TEXTURE_CUBE_MAP_POSITIVE_X+ee:n.TEXTURE_2D,Me=w.depthTexture.format===Vr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Or)_e(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,ae,ve,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,Me,ae,ve,0);else if(w.depthTexture.format===Vr)_e(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,ae,ve,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,Me,ae,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(N){let w=i.get(N),ee=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let me=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),me){let ue=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,me.removeEventListener("dispose",ue)};me.addEventListener("dispose",ue),w.__depthDisposeCallback=ue}w.__boundDepthTexture=me}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(ee)for(let me=0;me<6;me++)rt(w.__webglFramebuffer[me],N,me);else N.texture.mipmaps.length>0?rt(w.__webglFramebuffer[0],N,0):rt(w.__webglFramebuffer,N,0);else if(ee){w.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[me]),w.__webglDepthbuffer[me]===void 0)w.__webglDepthbuffer[me]=n.createRenderbuffer(),Nt(w.__webglDepthbuffer[me],N,!1);else{let ue=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=w.__webglDepthbuffer[me];n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,ye)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Nt(w.__webglDepthbuffer,N,!1);else{let ue=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,ye)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(N,w,ee){let me=i.get(N);w!==void 0&&ut(me.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ee!==void 0&&wt(N)}function bn(N){let w=N.texture,ee=i.get(N),me=i.get(w);N.addEventListener("dispose",L),R(N);let ue=N.textures,ye=N.isWebGLCubeRenderTarget===!0,ve=ue.length>1;if(ve||(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=w.version,o.memory.textures++),ye){ee.__webglFramebuffer=[];for(let se=0;se<6;se++)if(w.mipmaps.length>0){ee.__webglFramebuffer[se]=[];for(let ae=0;ae<w.mipmaps.length;ae++)ee.__webglFramebuffer[se][ae]=n.createFramebuffer()}else ee.__webglFramebuffer[se]=n.createFramebuffer()}else{if(w.mipmaps.length>0){ee.__webglFramebuffer=[];for(let se=0;se<w.mipmaps.length;se++)ee.__webglFramebuffer[se]=n.createFramebuffer()}else ee.__webglFramebuffer=n.createFramebuffer();if(ve)for(let se=0,ae=ue.length;se<ae;se++){let Me=i.get(ue[se]);Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&_e(N)===!1){ee.__webglMultisampledFramebuffer=n.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let se=0;se<ue.length;se++){let ae=ue[se];ee.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ee.__webglColorRenderbuffer[se]);let Me=s.convert(ae.format,ae.colorSpace),z=s.convert(ae.type),le=S(ae.internalFormat,Me,z,ae.normalized,ae.colorSpace,N.isXRRenderTarget===!0),re=kt(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,le,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,ee.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(ee.__webglDepthRenderbuffer=n.createRenderbuffer(),Nt(ee.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ye){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),pe(n.TEXTURE_CUBE_MAP,w);for(let se=0;se<6;se++)if(w.mipmaps.length>0)for(let ae=0;ae<w.mipmaps.length;ae++)ut(ee.__webglFramebuffer[se][ae],N,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ae);else ut(ee.__webglFramebuffer[se],N,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);v(w)?_(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let se=0,ae=ue.length;se<ae;se++){let Me=ue[se],z=i.get(Me),le=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(le=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,z.__webglTexture),pe(le,Me),ut(ee.__webglFramebuffer,N,Me,n.COLOR_ATTACHMENT0+se,le,0),v(Me)&&_(le)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(se=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,me.__webglTexture),pe(se,w),w.mipmaps.length>0)for(let ae=0;ae<w.mipmaps.length;ae++)ut(ee.__webglFramebuffer[ae],N,w,n.COLOR_ATTACHMENT0,se,ae);else ut(ee.__webglFramebuffer,N,w,n.COLOR_ATTACHMENT0,se,0);v(w)?_(se):w.mipmaps.length>0&&n.texParameteri(se,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&wt(N)}function $(N){let w=N.textures;for(let ee=0,me=w.length;ee<me;ee++){let ue=w[ee];if(v(ue)&&ue.mipmapsAutoUpdate===!0){let ye=M(N),ve=i.get(ue).__webglTexture;t.bindTexture(ye,ve),_(ye),t.unbindTexture()}}}let Nn=[];function yt(N){if(N.samples>0){if(_e(N)===!1){let w=N.textures,ee=N.width,me=N.height,ue=n.COLOR_BUFFER_BIT,ye=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(N),se=w.length>1;if(se)for(let Me=0;Me<w.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Me=0;Me<w.length;Me++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[Me]);let z=i.get(w[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,z,0)}n.blitFramebuffer(0,0,ee,me,0,0,ee,me,ue,n.NEAREST),l===!0&&(Nn.length=0,Nn.push(n.COLOR_ATTACHMENT0+Me),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Nn.push(ye),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Nn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let Me=0;Me<w.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,ve.__webglColorRenderbuffer[Me]);let z=i.get(w[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,z,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let w=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function kt(N){return Math.min(r.maxSamples,N.samples)}function _e(N){let w=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function zt(N){let w=o.render.frame;u.get(N)!==w&&(u.set(N,w),N.update())}function Ye(N,w){let ee=N.colorSpace,me=N.format,ue=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||ee!==cn&&ee!==Wt&&(pt.getTransfer(ee)===Ft?(me!==Bi||ue!==xi)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",ee)),w}function $e(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=k,this.getTextureUnits=W,this.setTextureUnits=K,this.setTexture2D=X,this.setTexture2DArray=F,this.setTexture3D=j,this.setTextureCube=G,this.rebindTextures=Bt,this.setupRenderTarget=bn,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=_e,this.dispose=Z}function GA(n,e){function t(i,r=Wt){let s,o=pt.getTransfer(r);if(i===xi)return n.UNSIGNED_BYTE;if(i===Yu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$u)return n.UNSIGNED_SHORT_5_5_5_1;if(i===dp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===up)return n.BYTE;if(i===hp)return n.SHORT;if(i===ua)return n.UNSIGNED_SHORT;if(i===qu)return n.INT;if(i===tr)return n.UNSIGNED_INT;if(i===Ri)return n.FLOAT;if(i===nr)return n.HALF_FLOAT;if(i===pp)return n.ALPHA;if(i===mp)return n.RGB;if(i===Bi)return n.RGBA;if(i===Or)return n.DEPTH_COMPONENT;if(i===Vr)return n.DEPTH_STENCIL;if(i===Ku)return n.RED;if(i===Zu)return n.RED_INTEGER;if(i===_s)return n.RG;if(i===ju)return n.RG_INTEGER;if(i===Ju)return n.RGBA_INTEGER;if(i===Dl||i===Ol||i===Fl||i===Ul)if(o===Ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Dl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ol)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ul)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Dl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ol)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ul)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qu||i===eh||i===th||i===nh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Qu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===eh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===th)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ih||i===rh||i===sh||i===oh||i===ah||i===Bl||i===lh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ih||i===rh)return o===Ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===sh)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===oh)return s.COMPRESSED_R11_EAC;if(i===ah)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Bl)return s.COMPRESSED_RG11_EAC;if(i===lh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ch||i===uh||i===hh||i===dh||i===fh||i===ph||i===mh||i===gh||i===xh||i===vh||i===_h||i===yh||i===bh||i===Eh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ch)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uh)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hh)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dh)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fh)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ph)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mh)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gh)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xh)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vh)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_h)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yh)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bh)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Eh)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mh||i===Sh||i===Th)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Mh)return o===Ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Th)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wh||i===Ah||i===kl||i===Rh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===wh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ah)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ao?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function qA(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Ap(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,x,v,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(g,p):p.isMeshLambertMaterial?(s(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),y(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,x,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===vn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===vn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),v=x.envMap,_=x.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(XA.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(lv),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function YA(n,e,t,i){let r={},s={};function o(x,v){let _=v.program;i.uniformBlockBinding(x,_,r[x.id])}function a(x,v){let _=r[x.id];_===void 0&&(m(x),_=l(x),r[x.id]=_,x.addEventListener("dispose",g));let M=v.program;i.updateUBOMapping(x,M);let S=e.render.frame;s[x.id]!==S&&(c(x),s[x.id]=S)}function l(x){let v=n.createBuffer(),_=x.__size,M=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,_,M),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function c(x){let v=r[x.id],_=x.uniforms,M=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let S=0,b=_.length;S<b;S++){let E=_[S];if(Array.isArray(E))for(let R=0,T=E.length;R<T;R++)u(E[R],S,R,M);else u(E,S,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,v,_,M){if(d(x,v,_,M)===!0){let S=x.__offset,b=x.value;if(Array.isArray(b)){let E=0;for(let R=0;R<b.length;R++){let T=b[R],I=y(T,!0);h(T,x.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(b,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,x.__data)}}function h(x,v,_){typeof x=="number"||typeof x=="boolean"?v[_]=x:x.isMatrix3?(v[_]=x.elements[0],v[_+1]=x.elements[1],v[_+2]=x.elements[2],v[_+3]=0,v[_+4]=x.elements[3],v[_+5]=x.elements[4],v[_+6]=x.elements[5],v[_+7]=0,v[_+8]=x.elements[6],v[_+9]=x.elements[7],v[_+10]=x.elements[8],v[_+11]=0):ArrayBuffer.isView(x)?v.set(x.subarray(0,v.length-_),_):x.toArray(v,_)}function d(x,v,_,M){let S=x.value,b=v+"_"+_;if(Array.isArray(S)){M[b]===void 0&&(M[b]=[]);let E=M[b],R=!1;for(let T=0;T<S.length;T++)f(S[T],E,T)===!0&&(R=!0);return R}return f(S,M,b)}function f(x,v,_){if(v[_]===void 0)return typeof x=="number"||typeof x=="boolean"?v[_]=x:ArrayBuffer.isView(x)?v[_]=x.slice():v[_]=x.clone(),!0;{let M=v[_];if(typeof x=="number"||typeof x=="boolean"){if(M!==x)return v[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(M.equals(x)===!1)return M.copy(x),!0}}return!1}function m(x){let v=x.uniforms,_=0,M=16;for(let b=0,E=v.length;b<E;b++){let R=Array.isArray(v[b])?v[b]:[v[b]];for(let T=0,I=R.length;T<I;T++){let L=R[T],H=Array.isArray(L.value)?L.value:[L.value],C=Array.isArray(v[b])||Array.isArray(L.value),Z=_;for(let D=0,J=H.length;D<J;D++){let P=H[D],k=y(P,C),W=_%M,K=W%k.boundary,V=W+K;_+=K,V!==0&&M-V<k.storage&&(_+=M-V),D===0&&(Z=_),_+=k.storage}let B=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new B((_-Z)/Float32Array.BYTES_PER_ELEMENT),L.__offset=Z}}let S=_%M;return S>0&&(_+=M-S),x.__size=_,x.__cache={},this}function y(x,v){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",x),v===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(x){let v=x.target;v.removeEventListener("dispose",g),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function p(){for(let x in r)n.deleteBuffer(r[x]);r={},s={}}return{bind:o,update:a,dispose:p}}function KA(){return vr===null&&(vr=new ms($A,16,16,_s,nr),vr.name="DFG_LUT",vr.minFilter=sn,vr.magFilter=sn,vr.wrapS=Oi,vr.wrapT=Oi,vr.generateMipmaps=!1,vr.needsUpdate=!0),vr}var dM,fM,pM,mM,gM,xM,vM,_M,yM,bM,EM,MM,SM,TM,wM,AM,RM,CM,IM,PM,LM,NM,DM,OM,FM,UM,BM,kM,HM,zM,GM,VM,WM,XM,qM,YM,$M,KM,ZM,jM,JM,QM,eS,tS,nS,iS,rS,sS,oS,aS,lS,cS,uS,hS,dS,fS,pS,mS,gS,xS,vS,_S,yS,bS,ES,MS,SS,TS,wS,AS,RS,CS,IS,PS,LS,NS,DS,OS,FS,US,BS,kS,HS,zS,GS,VS,WS,XS,qS,YS,$S,KS,ZS,jS,JS,QS,eT,tT,nT,iT,rT,sT,oT,aT,lT,cT,uT,hT,dT,fT,pT,mT,gT,xT,vT,_T,yT,bT,ET,MT,ST,TT,wT,AT,RT,CT,IT,PT,LT,NT,DT,OT,FT,UT,BT,kT,HT,zT,GT,VT,WT,ft,Re,_r,Lh,XT,Qx,Vl,Px,jT,JT,ev,tv,QT,ew,tw,Dh,dw,nv,iv,rv,sv,ov,av,Ox,Fx,Ux,Bx,kx,Dp,Op,Fp,Lp,da,tA,nA,Gx,oA,Nh,dA,pA,gA,vA,yA,MA,Bp,kp,PA,OA,FA,UA,BA,jx,zl,Np,VA,WA,Hp,zp,XA,lv,$A,vr,Oh,Et=Dt(()=>{Pp();Pp();dM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fM=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,pM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,_M=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,bM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,EM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,MM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,SM=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} `,TM=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,wM=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,AM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,RM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,CM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,IM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,PM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,LM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,NM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,DM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,OM=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} `,FM=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,UM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,BM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,HM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zM="gl_FragColor = linearToOutputTexel( gl_FragColor );",GM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,VM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,WM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,XM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,qM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,YM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$M=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,KM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ZM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,JM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,QM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tS=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nS=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,iS=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,rS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sS=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,oS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,aS=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,cS=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,uS=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,hS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fS=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,pS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_S=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,bS=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ES=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,MS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,SS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,TS=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AS=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,RS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,IS=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,PS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,DS=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,OS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,FS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,US=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,BS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,HS=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,zS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,GS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,VS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,WS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,XS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,YS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,$S=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,KS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ZS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,jS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,JS=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,QS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eT=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,tT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rT=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,sT=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,oT=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,aT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,uT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dT=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pT=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vT=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_T=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,yT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,bT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ET=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MT=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ST=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,TT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,wT=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,AT=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,RT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,CT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,IT=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,PT=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,LT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,NT=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,DT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,OT=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,FT=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,UT=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,BT=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kT=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,HT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,GT=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,VT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,WT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ft={alphahash_fragment:dM,alphahash_pars_fragment:fM,alphamap_fragment:pM,alphamap_pars_fragment:mM,alphatest_fragment:gM,alphatest_pars_fragment:xM,aomap_fragment:vM,aomap_pars_fragment:_M,batching_pars_vertex:yM,batching_vertex:bM,begin_vertex:EM,beginnormal_vertex:MM,bsdfs:SM,iridescence_fragment:TM,bumpmap_pars_fragment:wM,clipping_planes_fragment:AM,clipping_planes_pars_fragment:RM,clipping_planes_pars_vertex:CM,clipping_planes_vertex:IM,color_fragment:PM,color_pars_fragment:LM,color_pars_vertex:NM,color_vertex:DM,common:OM,defaultnormal_vertex:FM,displacementmap_pars_vertex:UM,displacementmap_vertex:BM,emissivemap_fragment:kM,emissivemap_pars_fragment:HM,colorspace_fragment:zM,colorspace_pars_fragment:GM,envmap_fragment:VM,envmap_common_pars_fragment:WM,envmap_pars_fragment:XM,envmap_pars_vertex:qM,envmap_physical_pars_fragment:iS,envmap_vertex:YM,fog_vertex:$M,fog_pars_vertex:KM,fog_fragment:ZM,fog_pars_fragment:jM,gradientmap_pars_fragment:JM,lightmap_pars_fragment:QM,lights_lambert_fragment:eS,lights_lambert_pars_fragment:tS,lights_pars_begin:nS,lights_toon_fragment:rS,lights_toon_pars_fragment:sS,lights_phong_fragment:oS,lights_phong_pars_fragment:aS,lights_physical_fragment:lS,lights_physical_pars_fragment:cS,lights_fragment_begin:uS,lights_fragment_maps:hS,lights_fragment_end:dS,lightprobes_pars_fragment:fS,logdepthbuf_fragment:pS,logdepthbuf_pars_fragment:mS,logdepthbuf_pars_vertex:gS,logdepthbuf_vertex:xS,map_fragment:vS,map_pars_fragment:_S,map_particle_fragment:yS,map_particle_pars_fragment:bS,metalnessmap_fragment:ES,metalnessmap_pars_fragment:MS,morphinstance_vertex:SS,morphcolor_vertex:TS,morphnormal_vertex:wS,morphtarget_pars_vertex:AS,morphtarget_vertex:RS,normal_fragment_begin:CS,normal_fragment_maps:IS,normal_pars_fragment:PS,normal_pars_vertex:LS,normal_vertex:NS,normalmap_pars_fragment:DS,clearcoat_normal_fragment_begin:OS,clearcoat_normal_fragment_maps:FS,clearcoat_pars_fragment:US,iridescence_pars_fragment:BS,opaque_fragment:kS,packing:HS,premultiplied_alpha_fragment:zS,project_vertex:GS,dithering_fragment:VS,dithering_pars_fragment:WS,roughnessmap_fragment:XS,roughnessmap_pars_fragment:qS,shadowmap_pars_fragment:YS,shadowmap_pars_vertex:$S,shadowmap_vertex:KS,shadowmask_pars_fragment:ZS,skinbase_vertex:jS,skinning_pars_vertex:JS,skinning_vertex:QS,skinnormal_vertex:eT,specularmap_fragment:tT,specularmap_pars_fragment:nT,tonemapping_fragment:iT,tonemapping_pars_fragment:rT,transmission_fragment:sT,transmission_pars_fragment:oT,uv_pars_fragment:aT,uv_pars_vertex:lT,uv_vertex:cT,worldpos_vertex:uT,background_vert:hT,background_frag:dT,backgroundCube_vert:fT,backgroundCube_frag:pT,cube_vert:mT,cube_frag:gT,depth_vert:xT,depth_frag:vT,distance_vert:_T,distance_frag:yT,equirect_vert:bT,equirect_frag:ET,linedashed_vert:MT,linedashed_frag:ST,meshbasic_vert:TT,meshbasic_frag:wT,meshlambert_vert:AT,meshlambert_frag:RT,meshmatcap_vert:CT,meshmatcap_frag:IT,meshnormal_vert:PT,meshnormal_frag:LT,meshphong_vert:NT,meshphong_frag:DT,meshphysical_vert:OT,meshphysical_frag:FT,meshtoon_vert:UT,meshtoon_frag:BT,points_vert:kT,points_frag:HT,shadow_vert:zT,shadow_frag:GT,sprite_vert:VT,sprite_frag:WT},Re={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},_r={basic:{uniforms:ti([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:ti([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:ti([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:ti([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:ti([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ee(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:ti([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:ti([Re.points,Re.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:ti([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:ti([Re.common,Re.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:ti([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:ti([Re.sprite,Re.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:ti([Re.common,Re.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:ti([Re.lights,Re.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};_r.physical={uniforms:ti([_r.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};Lh={r:0,b:0,g:0},XT=new Ne,Qx=new nt;Qx.set(-1,0,0,0,1,0,0,0,1);Vl=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new dl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new wi(5,5,5),s=new Le({name:"CubemapFromEquirect",uniforms:co(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:io});s.uniforms.tEquirect.value=t;let o=new ke(r,s),a=t.minFilter;return t.minFilter===An&&(t.minFilter=sn),new oa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Px=256,jT=3,JT=20,ev=256,tv=16,QT=3,ew=new O,tw=new Ee,Dh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new oa(1,10,null),this._boxMesh=new ke(new wi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=ew}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(tw));let g=new oa(i,r,u);return g.position.copy(a),g.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Px,Mp(e))}_fromTexture(e,t){e.mapping===so||e.mapping===la?this._setSize(e.image.length===0?Px:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Lx(e,!1,!1),i=Math.log2(e)-jT;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Lx(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===so||e.mapping===la?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dx()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nx()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=nw(),this._integrationMaterial=iw());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/tv);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-QT)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(ev*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rw());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};dw={[np]:"LINEAR_TONE_MAPPING",[ip]:"REINHARD_TONE_MAPPING",[rp]:"CINEON_TONE_MAPPING",[sp]:"ACES_FILMIC_TONE_MAPPING",[ap]:"AGX_TONE_MAPPING",[lp]:"NEUTRAL_TONE_MAPPING",[op]:"CUSTOM_TONE_MAPPING"};nv=new wn,iv=new Fr(1,1),rv=new pl(1),sv=new il,ov=new xu,av=new dl,Ox=[],Fx=[],Ux=new Float32Array(16),Bx=new Float32Array(9),kx=new Float32Array(4);Dp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Nw(t.type)}},Op=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qw(t.type)}},Fp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Lp=/(\w+)(\])?(\[|\.)?/g;da=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);eA(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};tA=37297,nA=0;Gx=new nt;oA={[np]:"Linear",[ip]:"Reinhard",[rp]:"Cineon",[sp]:"ACESFilmic",[ap]:"AgX",[lp]:"Neutral",[op]:"Custom"};Nh=new O;dA=/^[ \t]*#include +<([\w\d./]+)>/gm;pA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;gA={[Nl]:"SHADOWMAP_TYPE_PCF",[aa]:"SHADOWMAP_TYPE_VSM"};vA={[la]:"ENVMAP_MODE_REFRACTION"};yA={[tp]:"ENVMAP_BLENDING_MULTIPLY",[lx]:"ENVMAP_BLENDING_MIX",[cx]:"ENVMAP_BLENDING_ADD"};MA=0,Bp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new kp(e),t.set(e,i)),i}},kp=class{constructor(e){this.id=MA++,this.code=e,this.usedTimes=0}};PA=0;OA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,FA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,UA=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],BA=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],jx=new Ne,zl=new O,Np=new O;VA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,WA=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Hp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ml(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Le({vertexShader:VA,fragmentShader:WA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new Je(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zp=class extends dr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null,y=typeof XRWebGLBinding<"u",g=new Hp,p={},x=t.getContextAttributes(),v=null,_=null,M=[],S=[],b=new Ae,E=null,R=null,T=new mn;T.viewport=new bt;let I=new mn;I.viewport=new bt;let L=[T,I],H=new Hu,C=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let X=M[U];return X===void 0&&(X=new jo,M[U]=X),X.getTargetRaySpace()},this.getControllerGrip=function(U){let X=M[U];return X===void 0&&(X=new jo,M[U]=X),X.getGripSpace()},this.getHand=function(U){let X=M[U];return X===void 0&&(X=new jo,M[U]=X),X.getHandSpace()};function B(U){let X=S.indexOf(U.inputSource);if(X===-1)return;let F=M[X];F!==void 0&&(F.update(U.inputSource,U.frame,c||o),F.dispatchEvent({type:U.type,data:U.inputSource}))}function D(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",J);for(let U=0;U<M.length;U++){let X=S[U];X!==null&&(S[U]=null,M[U].disconnect(X))}C=null,Z=null,g.reset();for(let U in p)delete p[U];if(e.setRenderTarget(v),f=null,d=null,h=null,r=null,_=null,V.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(b.width,b.height,!1),R!==null){let U=R.camera;U.fov=R.fov,U.zoom=R.zoom,U.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){s=U,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(U){if(r=U,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",D),r.addEventListener("inputsourceschange",J),x.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(b),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let F=null,j=null,G=null;x.depth&&(G=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,F=x.stencil?Vr:Or,j=x.stencil?ao:tr);let q={colorFormat:t.RGBA8,depthFormat:G,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(q),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new kn(d.textureWidth,d.textureHeight,{format:Bi,type:xi,depthTexture:new Fr(d.textureWidth,d.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let F={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,F),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new kn(f.framebufferWidth,f.framebufferHeight,{format:Bi,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),V.setContext(r),V.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(U){for(let X=0;X<U.removed.length;X++){let F=U.removed[X],j=S.indexOf(F);j>=0&&(S[j]=null,M[j].disconnect(F))}for(let X=0;X<U.added.length;X++){let F=U.added[X],j=S.indexOf(F);if(j===-1){for(let q=0;q<M.length;q++)if(q>=S.length){S.push(F),j=q;break}else if(S[q]===null){S[q]=F,j=q;break}if(j===-1)break}let G=M[j];G&&G.connect(F)}}function P(U,X){X===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(X.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(r===null)return;let X=U.near,F=U.far;g.texture!==null&&(g.depthNear>0&&(X=g.depthNear),g.depthFar>0&&(F=g.depthFar)),H.near=I.near=T.near=X,H.far=I.far=T.far=F,(C!==H.near||Z!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),C=H.near,Z=H.far),H.layers.mask=U.layers.mask|6,T.layers.mask=H.layers.mask&-5,I.layers.mask=H.layers.mask&-3;let j=U.parent,G=H.cameras;P(H,j);for(let q=0;q<G.length;q++)P(G[q],j);H.projectionMatrix.copy(T.projectionMatrix),H.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&U.isPerspectiveCamera&&(R={camera:U,fov:U.fov,zoom:U.zoom}),k(U,H,j)};function k(U,X,F){F===null?U.matrix.copy(X.matrixWorld):(U.matrix.copy(F.matrixWorld),U.matrix.invert(),U.matrix.multiply(X.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(X.projectionMatrix),U.projectionMatrixInverse.copy(X.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=qs*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(U){l=U,d!==null&&(d.fixedFoveation=U),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function(U){return p[U]};let W=null;function K(U,X){if(u=X.getViewerPose(c||o),m=X,u!==null){let F=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let j=!1;F.length!==H.cameras.length&&(H.cameras.length=0,j=!0);for(let Q=0;Q<F.length;Q++){let pe=F[Q],oe=null;if(f!==null)oe=f.getViewport(pe);else{let Ie=h.getViewSubImage(d,pe);oe=Ie.viewport,Q===0&&(e.setRenderTargetTextures(_,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(_))}let ce=L[Q];ce===void 0&&(ce=new mn,ce.layers.enable(Q),ce.viewport=new bt,L[Q]=ce),ce.matrix.fromArray(pe.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(pe.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(oe.x,oe.y,oe.width,oe.height),Q===0&&(H.matrix.copy(ce.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),j===!0&&H.cameras.push(ce)}let G=r.enabledFeatures;if(G&&G.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let Q=h.getDepthInformation(F[0]);Q&&Q.isValid&&Q.texture&&g.init(Q,r.renderState)}if(G&&G.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let Q=0;Q<F.length;Q++){let pe=F[Q].camera;if(pe){let oe=p[pe];oe||(oe=new ml,p[pe]=oe);let ce=h.getCameraImage(pe);oe.sourceTexture=ce}}}}for(let F=0;F<M.length;F++){let j=S[F],G=M[F];j!==null&&G!==void 0&&G.update(j,X,c||o)}W&&W(U,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),m=null}let V=new Jx;V.setAnimationLoop(K),this.setAnimationLoop=function(U){W=U},this.dispose=function(){}}},XA=new Ne,lv=new nt;lv.set(-1,0,0,0,1,0,0,0,1);$A=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vr=null;Oh=class{constructor(e={}){let{canvas:t=yx(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=xi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let y=f,g=new Set([Ju,ju,Zu]),p=new Set([xi,tr,ua,ao,Yu,$u]),x=new Uint32Array(4),v=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},M=null,S=null,b=[],E=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,L=null,H=null,C=null,Z=null;this._outputColorSpace=Rn;let B=0,D=0,J=null,P=-1,k=null,W=new bt,K=new bt,V=null,U=new Ee(0),X=0,F=t.width,j=t.height,G=1,q=null,he=null,Q=new bt(0,0,F,j),pe=new bt(0,0,F,j),oe=!1,ce=new gs,Ie=new vu,Oe=!1,ct=!1,ut=new Ne,Nt=new O,rt=new bt,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function bn(){return J===null?G:1}let $=i;function Nn(A,Y){return t.getContext(A,Y)}let yt,kt,_e,zt,Ye,$e,N,w,ee,me,ue,ye,ve,se,ae,Me,z,le,re,ge,xe,be,We;try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",we,!1),$===null){let Y="webgl2";if($=Nn(Y,A),$===null)throw Nn(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(A){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",we,!1),et("WebGLRenderer: "+A.message),A}function Qe(){yt=new ow($),yt.init(),xe=new GA($,yt),kt=new KT($,yt,e,xe),_e=new HA($,yt),kt.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),H=$.createFramebuffer(),C=$.createFramebuffer(),Z=$.createFramebuffer(),zt=new cw($),Ye=new wA,$e=new zA($,yt,_e,Ye,kt,xe,zt),N=new sw(T),w=new hM($),be=new YT($,w),ee=new aw($,w,zt,be),me=new hw($,ee,w,be,zt),le=new uw($,kt,$e),ae=new ZT(Ye),ue=new TA(T,N,yt,kt,be,ae),ye=new qA(T,Ye),ve=new RA,se=new DA(yt),z=new qT(T,N,_e,me,m,l),Me=new kA(T,me,kt),We=new YA($,zt,kt,_e),re=new $T($,yt,zt),ge=new lw($,yt,zt),zt.programs=ue.programs,T.capabilities=kt,T.extensions=yt,T.properties=Ye,T.renderLists=ve,T.shadowMap=Me,T.state=_e,T.info=zt}y!==xi&&(R=new fw(y,t.width,t.height,a,r,s));let fe=new zp(T,$);this.xr=fe,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let A=yt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=yt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(A){A!==void 0&&(G=A,this.setSize(F,j,!1))},this.getSize=function(A){return A.set(F,j)},this.setSize=function(A,Y,ie=!0){if(fe.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}F=A,j=Y,t.width=Math.floor(A*G),t.height=Math.floor(Y*G),ie===!0&&(t.style.width=A+"px",t.style.height=Y+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,Y)},this.getDrawingBufferSize=function(A){return A.set(F*G,j*G).floor()},this.setDrawingBufferSize=function(A,Y,ie){F=A,j=Y,G=ie,t.width=Math.floor(A*ie),t.height=Math.floor(Y*ie),this.setViewport(0,0,A,Y)},this.setEffects=function(A){if(y===xi){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let Y=0;Y<A.length;Y++)if(A[Y].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(W)},this.getViewport=function(A){return A.copy(Q)},this.setViewport=function(A,Y,ie,te){A.isVector4?Q.set(A.x,A.y,A.z,A.w):Q.set(A,Y,ie,te),_e.viewport(W.copy(Q).multiplyScalar(bn()).round())},this.getScissor=function(A){return A.copy(pe)},this.setScissor=function(A,Y,ie,te){A.isVector4?pe.set(A.x,A.y,A.z,A.w):pe.set(A,Y,ie,te),_e.scissor(K.copy(pe).multiplyScalar(bn()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(A){_e.setScissorTest(oe=A)},this.setOpaqueSort=function(A){q=A},this.setTransparentSort=function(A){he=A},this.getClearColor=function(A){return A.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(A=!0,Y=!0,ie=!0){let te=0;if(A){let ne=!1;if(J!==null){let Te=J.texture.format;ne=g.has(Te)}if(ne){let Te=J.texture.type,Fe=p.has(Te),Se=z.getClearColor(),Pe=z.getClearAlpha(),Ge=Se.r,it=Se.g,xt=Se.b;Fe?(x[0]=Ge,x[1]=it,x[2]=xt,x[3]=Pe,$.clearBufferuiv($.COLOR,0,x)):(v[0]=Ge,v[1]=it,v[2]=xt,v[3]=Pe,$.clearBufferiv($.COLOR,0,v))}else te|=$.COLOR_BUFFER_BIT}Y&&(te|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(te|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&$.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",we,!1),z.dispose(),ve.dispose(),se.dispose(),$e.dispose(),Ye.dispose(),N.dispose(),me.dispose(),ee.dispose(),be.dispose(),We.dispose(),ue.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",ya),fe.removeEventListener("sessionend",ba),rr.stop()};function De(A){A.preventDefault(),nl("WebGLRenderer: Context Lost."),I=!0}function st(){nl("WebGLRenderer: Context Restored."),I=!1;let A=zt.autoReset,Y=Me.enabled,ie=Me.autoUpdate,te=Me.needsUpdate,ne=Me.type;Qe(),zt.autoReset=A,Me.enabled=Y,Me.autoUpdate=ie,Me.needsUpdate=te,Me.type=ne}function we(A){et("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function It(A){let Y=A.target;Y.removeEventListener("dispose",It),ht(Y)}function ht(A){St(A),Ye.remove(A)}function St(A){let Y=Ye.get(A).programs;Y!==void 0&&(Y.forEach(function(ie){ue.releaseProgram(ie)}),A.isShaderMaterial&&ue.releaseShaderCache(A))}this.renderBufferDirect=function(A,Y,ie,te,ne,Te){Y===null&&(Y=wt);let Fe=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Se=Db(A,Y,ie,te,ne);_e.setMaterial(te,Fe);let Pe=ie.index,Ge=1;if(te.wireframe===!0){if(Pe=ee.getWireframeAttribute(ie),Pe===void 0)return;Ge=2}let it=ie.drawRange,xt=ie.attributes.position,Ue=it.start*Ge,vt=(it.start+it.count)*Ge;Te!==null&&(Ue=Math.max(Ue,Te.start*Ge),vt=Math.min(vt,(Te.start+Te.count)*Ge)),Pe!==null?(Ue=Math.max(Ue,0),vt=Math.min(vt,Pe.count)):xt!=null&&(Ue=Math.max(Ue,0),vt=Math.min(vt,xt.count));let En=vt-Ue;if(En<0||En===1/0)return;be.setup(ne,te,Se,ie,Pe);let Xt,Gt=re;if(Pe!==null&&(Xt=w.get(Pe),Gt=ge,Gt.setIndex(Xt)),ne.isMesh)te.wireframe===!0?(_e.setLineWidth(te.wireframeLinewidth*bn()),Gt.setMode($.LINES)):Gt.setMode($.TRIANGLES);else if(ne.isLine){let Kn=te.linewidth;Kn===void 0&&(Kn=1),_e.setLineWidth(Kn*bn()),ne.isLineSegments?Gt.setMode($.LINES):ne.isLineLoop?Gt.setMode($.LINE_LOOP):Gt.setMode($.LINE_STRIP)}else ne.isPoints?Gt.setMode($.POINTS):ne.isSprite&&Gt.setMode($.TRIANGLES);if(ne.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))Gt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let Kn=ne._multiDrawStarts,Be=ne._multiDrawCounts,ri=ne._multiDrawCount,Pt=Pe?w.get(Pe).bytesPerElement:1,Cs=Ye.get(te).currentProgram.getUniforms();for(let Zn=0;Zn<ri;Zn++)Cs.setValue($,"_gl_DrawID",Zn),Gt.render(Kn[Zn]/Pt,Be[Zn])}else if(ne.isInstancedMesh)Gt.renderInstances(Ue,En,ne.count);else if(ie.isInstancedBufferGeometry){let Kn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Be=Math.min(ie.instanceCount,Kn);Gt.renderInstances(Ue,En,Be)}else Gt.render(Ue,En)};function $t(A,Y,ie,te){L!==null&&A.isNodeMaterial&&L.setObject(te,A),Oe===!0&&ae.setState(A,ie,!1),A.transparent===!0&&A.side===_n&&A.forceSinglePass===!1?(A.side=vn,A.needsUpdate=!0,Ea(A,Y,te),A.side=mr,A.needsUpdate=!0,Ea(A,Y,te),A.side=_n):Ea(A,Y,te)}this.compile=function(A,Y,ie=null){ie===null&&(ie=A),L!==null&&L.renderStart(A,Y,ie),S=se.get(ie),S.init(Y),E.push(S),ie.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Y.layers)&&(S.pushLight(ne),ne.castShadow&&S.pushShadow(ne))}),A!==ie&&A.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Y.layers)&&(S.pushLight(ne),ne.castShadow&&S.pushShadow(ne))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),ct=this.localClippingEnabled,Oe=ae.init(this.clippingPlanes,ct),Oe===!0&&ae.setGlobalState(this.clippingPlanes,Y),L!==null&&Me.render(S.state.shadowsArray,ie,Y);let te=new Set;return A.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Te=ne.material;if(Te)if(Array.isArray(Te))for(let Fe=0;Fe<Te.length;Fe++){let Se=Te[Fe];$t(Se,ie,Y,ne),te.add(Se)}else $t(Te,ie,Y,ne),te.add(Te)}),S=E.pop(),L!==null&&L.renderEnd(),te},this.compileAsync=function(A,Y,ie=null){let te=this.compile(A,Y,ie);return new Promise(ne=>{function Te(){if(te.forEach(function(Fe){let Pe=Ye.get(Fe).currentProgram;(Pe===void 0||Pe.isReady())&&te.delete(Fe)}),te.size===0){ne(A);return}setTimeout(Te,10)}yt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Dn=null;function Id(A){Dn&&Dn(A)}function ya(){rr.stop()}function ba(){rr.start()}let rr=new Jx;rr.setAnimationLoop(Id),typeof self<"u"&&rr.setContext(self),this.setAnimationLoop=function(A){Dn=A,fe.setAnimationLoop(A),A===null?rr.stop():rr.start()},fe.addEventListener("sessionstart",ya),fe.addEventListener("sessionend",ba),this.render=function(A,Y){if(Y!==void 0&&Y.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(A,Y);let ie=fe.enabled===!0&&fe.isPresenting===!0,te=R!==null&&(J===null||ie)&&R.begin(T,J);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(Y),Y=fe.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,Y,J),S=se.get(A,E.length),S.init(Y),S.state.textureUnits=$e.getTextureUnits(),E.push(S),ut.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Ie.setFromArrayCamera(Y):ce.setFromProjectionMatrix(ut,Fi,Y.reversedDepth),ct=this.localClippingEnabled,Oe=ae.init(this.clippingPlanes,ct),M=ve.get(A,b.length),M.init(),b.push(M),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let Fe=T.xr.getDepthSensingMesh();Fe!==null&&Pd(Fe,Y,-1/0,T.sortObjects)}Pd(A,Y,0,T.sortObjects),M.finish(),L!==null&&L.updateLights(S.state.lightsArray),T.sortObjects===!0&&M.sort(q,he),Bt=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Bt&&z.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&ae.beginShadows();let ne=S.state.shadowsArray;if(Me.render(ne,A,Y),Oe===!0&&ae.endShadows(),(te&&R.hasRenderPass())===!1){let Fe=M.opaque,Se=M.transmissive;if(S.setupLights(),Y.isArrayCamera){let Pe=Y.cameras;if(Se.length>0)for(let Ge=0,it=Pe.length;Ge<it;Ge++){let xt=Pe[Ge];f0(Fe,Se,A,xt)}Bt&&z.render(A);for(let Ge=0,it=Pe.length;Ge<it;Ge++){let xt=Pe[Ge];d0(M,A,xt,xt.viewport)}}else Se.length>0&&f0(Fe,Se,A,Y),Bt&&z.render(A),d0(M,A,Y)}J!==null&&D===0&&($e.updateMultisampleRenderTarget(J),$e.updateRenderTargetMipmap(J)),te&&R.end(T),A.isScene===!0&&A.onAfterRender(T,A,Y),be.resetDefaultState(),P=-1,k=null,E.pop(),E.length>0?(S=E[E.length-1],$e.setTextureUnits(S.state.textureUnits),Oe===!0&&ae.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,b.pop(),b.length>0?M=b[b.length-1]:M=null,L!==null&&L.renderEnd()};function Pd(A,Y,ie,te){if(A.visible===!1)return;if(A.layers.test(Y.layers)){if(A.isGroup)ie=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Y);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Fe=Y.isArrayCamera?Ie:ce;if(!A.frustumCulled||A.intersectsFrustum(Fe)){te&&rt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ut);let Se=me.update(A),Pe=A.material;Pe.visible&&M.push(A,Se,Pe,ie,rt.z,null,Y)}}else if(A.isMesh||A.isLine||A.isPoints){let Fe=Y.isArrayCamera?Ie:ce;if(!A.frustumCulled||A.intersectsFrustum(Fe)){let Se=me.update(A),Pe=A.material;if(te&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),rt.copy(A.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),rt.copy(Se.boundingSphere.center)),rt.applyMatrix4(A.matrixWorld).applyMatrix4(ut)),Array.isArray(Pe)){let Ge=Se.groups;for(let it=0,xt=Ge.length;it<xt;it++){let Ue=Ge[it],vt=Pe[Ue.materialIndex];vt&&vt.visible&&M.push(A,Se,vt,ie,rt.z,Ue,Y)}}else Pe.visible&&M.push(A,Se,Pe,ie,rt.z,null,Y)}}}let Te=A.children;for(let Fe=0,Se=Te.length;Fe<Se;Fe++)Pd(Te[Fe],Y,ie,te)}function d0(A,Y,ie,te){let{opaque:ne,transmissive:Te,transparent:Fe}=A;S.setupLightsView(ie),Oe===!0&&ae.setGlobalState(T.clippingPlanes,ie),te&&_e.viewport(W.copy(te)),ne.length>0&&fc(ne,Y,ie),Te.length>0&&fc(Te,Y,ie),Fe.length>0&&fc(Fe,Y,ie),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function f0(A,Y,ie,te){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[te.id]===void 0){let Ue=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[te.id]=new kn(1,1,{generateMipmaps:!0,type:Ue?nr:xi,minFilter:An,samples:Math.max(4,kt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Te=S.state.transmissionRenderTarget[te.id],Fe=te.viewport||W;Te.setSize(Fe.z*T.transmissionResolutionScale,Fe.w*T.transmissionResolutionScale);let Se=T.getRenderTarget(),Pe=T.getActiveCubeFace(),Ge=T.getActiveMipmapLevel();T.setRenderTarget(Te),T.getClearColor(U),X=T.getClearAlpha(),X<1&&T.setClearColor(16777215,.5),T.clear(),Bt&&z.render(ie);let it=T.toneMapping;T.toneMapping=gr;let xt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),S.setupLightsView(te),Oe===!0&&ae.setGlobalState(T.clippingPlanes,te),fc(A,ie,te),$e.updateMultisampleRenderTarget(Te),$e.updateRenderTargetMipmap(Te),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let vt=0,En=Y.length;vt<En;vt++){let Xt=Y[vt],{object:Gt,geometry:Kn,material:Be,group:ri}=Xt;if(Be.side===_n&&Gt.layers.test(te.layers)){let Pt=Be.side;Be.side=vn,Be.needsUpdate=!0,p0(Gt,ie,te,Kn,Be,ri),Be.side=Pt,Be.needsUpdate=!0,Ue=!0}}Ue===!0&&($e.updateMultisampleRenderTarget(Te),$e.updateRenderTargetMipmap(Te))}T.setRenderTarget(Se,Pe,Ge),T.setClearColor(U,X),xt!==void 0&&(te.viewport=xt),T.toneMapping=it}function fc(A,Y,ie){let te=Y.isScene===!0?Y.overrideMaterial:null;for(let ne=0,Te=A.length;ne<Te;ne++){let Fe=A[ne],{object:Se,geometry:Pe,group:Ge}=Fe,it=Fe.material;it.allowOverride===!0&&te!==null&&(it=te),Se.layers.test(ie.layers)&&p0(Se,Y,ie,Pe,it,Ge)}}function p0(A,Y,ie,te,ne,Te){L!==null&&ne.isNodeMaterial&&L.setObject(A,ne),A.onBeforeRender(T,Y,ie,te,ne,Te),A.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ne.onBeforeRender(T,Y,ie,te,A,Te),ne.transparent===!0&&ne.side===_n&&ne.forceSinglePass===!1?(ne.side=vn,ne.needsUpdate=!0,T.renderBufferDirect(ie,Y,te,ne,A,Te),ne.side=mr,ne.needsUpdate=!0,T.renderBufferDirect(ie,Y,te,ne,A,Te),ne.side=_n):T.renderBufferDirect(ie,Y,te,ne,A,Te),A.onAfterRender(T,Y,ie,te,ne,Te)}function m0(A){let Y=0;for(let ie of A)ie.texture!==null&&Y++;return Y}function Ea(A,Y,ie){Y.isScene!==!0&&(Y=wt);let te=Ye.get(A),ne=S.state.lights,Te=S.state.shadowsArray,Fe=ne.state.version,Se=ue.getParameters(A,ne.state,Te,Y,ie,S.state.lightProbeGridArray),Pe=ue.getProgramCacheKey(Se),Ge=te.programs;te.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?Y.environment:null,te.fog=Y.fog;let it=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;te.envMap=N.get(A.envMap||te.environment,it),te.envMapRotation=te.environment!==null&&A.envMap===null?Y.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",It),Ge=new Map,te.programs=Ge,te.programVariants=new Map);let xt=Ge.get(Pe);if(xt!==void 0){if(te.currentProgram===xt&&te.lightsStateVersion===Fe)return x0(A,Se),xt}else Se.uniforms=ue.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,ie,Se),A.onBeforeCompile(Se,T),xt=ue.acquireProgram(Se,Pe),Ge.set(Pe,xt),te.uniforms=Se.uniforms;let Ue=te.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ue.clippingPlanes=ae.uniform),x0(A,Se),te.needsLights=Fb(A),te.lightsStateVersion=Fe,te.needsLights&&(Ue.ambientLightColor.value=ne.state.ambient,Ue.lightProbe.value=ne.state.probe,Ue.sunLights.value=ne.state.sun,Ue.sunLightShadows.value=ne.state.sunShadow,Ue.directionalLights.value=ne.state.directional,Ue.directionalLightShadows.value=ne.state.directionalShadow,Ue.spotLights.value=ne.state.spot,Ue.spotLightShadows.value=ne.state.spotShadow,Ue.rectAreaLights.value=ne.state.rectArea,Ue.ltc_1.value=ne.state.rectAreaLTC1,Ue.ltc_2.value=ne.state.rectAreaLTC2,Ue.pointLights.value=ne.state.point,Ue.pointLightShadows.value=ne.state.pointShadow,Ue.hemisphereLights.value=ne.state.hemi,Ue.sunShadowMatrix.value=ne.state.sunShadowMatrix,Ue.sunShadowCascade.value=ne.state.sunShadowCascade,Ue.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ue.spotLightMatrix.value=ne.state.spotLightMatrix,Ue.spotLightMap.value=ne.state.spotLightMap,Ue.pointShadowMatrix.value=ne.state.pointShadowMatrix),te.numLightProbeGrids=m0(S.state.lightProbeGridArray),te.currentProgram=xt,te.uniformsList=null,xt}function Nb(A,Y,ie,te,ne){let Te=Ye.get(A),Fe=Te.currentProgram.id+","+te+","+ne,Se=Te.programVariants.get(Fe);return Se===void 0?(Se=Ea(A,Y,ie),Te.programVariants.set(Fe,Se)):(Te.currentProgram=Se,Te.uniformsList=null,Te.outputColorSpace=te,Te.toneMapping=ne),Se}function g0(A){if(A.uniformsList===null){let Y=A.currentProgram.getUniforms();A.uniformsList=da.seqWithValue(Y.seq,A.uniforms)}return A.uniformsList}function x0(A,Y){let ie=Ye.get(A);ie.outputColorSpace=Y.outputColorSpace,ie.batching=Y.batching,ie.batchingColor=Y.batchingColor,ie.instancing=Y.instancing,ie.instancingColor=Y.instancingColor,ie.instancingMorph=Y.instancingMorph,ie.skinning=Y.skinning,ie.morphTargets=Y.morphTargets,ie.morphNormals=Y.morphNormals,ie.morphColors=Y.morphColors,ie.morphTargetsCount=Y.morphTargetsCount,ie.numClippingPlanes=Y.numClippingPlanes,ie.numIntersection=Y.numClipIntersection,ie.vertexAlphas=Y.vertexAlphas,ie.vertexTangents=Y.vertexTangents,ie.toneMapping=Y.toneMapping}function Db(A,Y,ie,te,ne){Y.isScene!==!0&&(Y=wt),$e.resetTextureUnits();let Te=Y.fog,Fe=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?Y.environment:null,Se=J===null?T.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:pt.workingColorSpace,Pe=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Ge=N.get(te.envMap||Fe,Pe),it=te.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,xt=!!ie.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ue=!!ie.morphAttributes.position,vt=!!ie.morphAttributes.normal,En=!!ie.morphAttributes.color,Xt=gr;te.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Xt=T.toneMapping);let Gt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Kn=Gt!==void 0?Gt.length:0,Be=Ye.get(te),ri=S.state.lights;if(Oe===!0&&(ct===!0||A!==k)){let en=A===k&&te.id===P;ae.setState(te,A,en)}let Pt=!1,Cs=!1;te.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==ri.state.version||ne.isBatchedMesh&&Be.batching===!1||!ne.isBatchedMesh&&Be.batching===!0||ne.isBatchedMesh&&Be.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&Be.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&Be.instancing===!1||!ne.isInstancedMesh&&Be.instancing===!0||ne.isSkinnedMesh&&Be.skinning===!1||!ne.isSkinnedMesh&&Be.skinning===!0||ne.isInstancedMesh&&Be.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Be.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Be.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Be.instancingMorph===!1&&ne.morphTexture!==null||Be.envMap!==Ge||te.fog===!0&&Be.fog!==Te||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ae.numPlanes||Be.numIntersection!==ae.numIntersection)||Be.vertexAlphas!==it||Be.vertexTangents!==xt||Be.morphTargets!==Ue||Be.morphNormals!==vt||Be.morphColors!==En||Be.morphTargetsCount!==Kn||Be.numLightProbeGrids!==m0(S.state.lightProbeGridArray)?Pt=!0:(Be.outputColorSpace!==Se||Be.toneMapping!==Xt)&&(Cs=!0):(Pt=!0,Be.__version=te.version);let Zn=Be.currentProgram;(Pt===!0||Cs===!0)&&(Zn=Cs===!0?Nb(te,Y,ne,Se,Xt):Ea(te,Y,ne),L&&te.isNodeMaterial&&L.onUpdateProgram(te,Zn,Be));let pc=!1,Zr=!1,Is=!1,At=Zn.getUniforms(),Vn=Be.uniforms;if(_e.useProgram(Zn.program)&&(pc=!0,Zr=!0,Is=!0),te.id!==P&&(P=te.id,Zr=!0),pc||k!==A){_e.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),At.setValue($,"projectionMatrix",A.projectionMatrix),At.setValue($,"viewMatrix",A.matrixWorldInverse);let On=At.map.cameraPosition;On!==void 0&&On.setValue($,Nt.setFromMatrixPosition(A.matrixWorld)),kt.logarithmicDepthBuffer&&At.setValue($,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&At.setValue($,"isOrthographic",A.isOrthographicCamera===!0),k!==A&&(k=A,Zr=!0,Is=!0)}if(Be.needsLights&&(ri.state.sunShadowMap.length>0&&At.setValue($,"sunShadowMap",ri.state.sunShadowMap,$e),ri.state.directionalShadowMap.length>0&&At.setValue($,"directionalShadowMap",ri.state.directionalShadowMap,$e),ri.state.spotShadowMap.length>0&&At.setValue($,"spotShadowMap",ri.state.spotShadowMap,$e),ri.state.pointShadowMap.length>0&&At.setValue($,"pointShadowMap",ri.state.pointShadowMap,$e)),ne.isSkinnedMesh){At.setOptional($,ne,"bindMatrix"),At.setOptional($,ne,"bindMatrixInverse");let en=ne.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),At.setValue($,"boneTexture",en.boneTexture,$e))}ne.isBatchedMesh&&(At.setOptional($,ne,"batchingTexture"),At.setValue($,"batchingTexture",ne._matricesTexture,$e),At.setOptional($,ne,"batchingIdTexture"),At.setValue($,"batchingIdTexture",ne._indirectTexture,$e),At.setOptional($,ne,"batchingColorTexture"),ne._colorsTexture!==null&&At.setValue($,"batchingColorTexture",ne._colorsTexture,$e));let Xi=ie.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&le.update(ne,ie,Zn),(Zr||Be.receiveShadow!==ne.receiveShadow)&&(Be.receiveShadow=ne.receiveShadow,At.setValue($,"receiveShadow",ne.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&Y.environment!==null&&(Vn.envMapIntensity.value=Y.environmentIntensity),Vn.dfgLUT!==void 0&&(Vn.dfgLUT.value=KA()),Zr){if(At.setValue($,"toneMappingExposure",T.toneMappingExposure),Be.needsLights&&Ob(Vn,Is),Te&&te.fog===!0&&ye.refreshFogUniforms(Vn,Te),ye.refreshMaterialUniforms(Vn,te,G,j,S.state.transmissionRenderTarget[A.id]),Be.needsLights&&Be.numLightProbeGrids>0){let en=_,On=0;for(let Sr of S.state.lightProbeGridArray)Sr.texture!==null&&(en.textures[On]=Sr.texture,en.min[On]=Sr.boundingBox.min,en.max[On]=Sr.boundingBox.max,en.resolution[On]=Sr.resolution,On++);for(let Sr in en)en[Sr].length=On;Vn.probesSH.value=en.textures,Vn.probesMin.value=en.min,Vn.probesMax.value=en.max,Vn.probesResolution.value=en.resolution}da.upload($,g0(Be),Vn,$e)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(da.upload($,g0(Be),Vn,$e),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&At.setValue($,"center",ne.center),At.setValue($,"modelViewMatrix",ne.modelViewMatrix),At.setValue($,"normalMatrix",ne.normalMatrix),At.setValue($,"modelMatrix",ne.matrixWorld),te.uniformsGroups!==void 0){let en=te.uniformsGroups;for(let On=0,Sr=en.length;On<Sr;On++){let _0=en[On];We.update(_0,Zn),We.bind(_0,Zn)}}return Zn}function Ob(A,Y){A.ambientLightColor.needsUpdate=Y,A.lightProbe.needsUpdate=Y,A.sunLights.needsUpdate=Y,A.sunLightShadows.needsUpdate=Y,A.directionalLights.needsUpdate=Y,A.directionalLightShadows.needsUpdate=Y,A.pointLights.needsUpdate=Y,A.pointLightShadows.needsUpdate=Y,A.spotLights.needsUpdate=Y,A.spotLightShadows.needsUpdate=Y,A.rectAreaLights.needsUpdate=Y,A.hemisphereLights.needsUpdate=Y}function Fb(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(A,Y,ie){let te=Ye.get(A);te.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Ye.get(A.texture).__webglTexture=Y,Ye.get(A.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ie,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Y){let ie=Ye.get(A);ie.__webglFramebuffer=Y,ie.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(A,Y=0,ie=0){J=A,B=Y,D=ie;let te=null,ne=!1,Te=!1;if(A){let Se=Ye.get(A);if(Se.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer($.FRAMEBUFFER,Se.__webglFramebuffer),W.copy(A.viewport),K.copy(A.scissor),V=A.scissorTest,_e.viewport(W),_e.scissor(K),_e.setScissorTest(V),P=-1;return}else if(Se.__webglFramebuffer===void 0)$e.setupRenderTarget(A);else if(Se.__hasExternalTextures)$e.rebindTextures(A,Ye.get(A.texture).__webglTexture,Ye.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let it=A.depthTexture;if(Se.__boundDepthTexture!==it){if(it!==null&&Ye.has(it)&&(A.width!==it.image.width||A.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(A)}}let Pe=A.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Te=!0);let Ge=Ye.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ge[Y])?te=Ge[Y][ie]:te=Ge[Y],ne=!0):A.samples>0&&$e.useMultisampledRTT(A)===!1?te=Ye.get(A).__webglMultisampledFramebuffer:Array.isArray(Ge)?te=Ge[ie]:te=Ge,W.copy(A.viewport),K.copy(A.scissor),V=A.scissorTest}else W.copy(Q).multiplyScalar(G).floor(),K.copy(pe).multiplyScalar(G).floor(),V=oe;if(ie!==0&&(te=H),_e.bindFramebuffer($.FRAMEBUFFER,te)&&_e.drawBuffers(A,te),_e.viewport(W),_e.scissor(K),_e.setScissorTest(V),ne){let Se=Ye.get(A.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Se.__webglTexture,ie)}else if(Te){let Se=Y;for(let Pe=0;Pe<A.textures.length;Pe++){let Ge=Ye.get(A.textures[Pe]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Pe,Ge.__webglTexture,ie,Se)}}else if(A!==null&&ie!==0){let Se=Ye.get(A.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Se.__webglTexture,ie)}P=-1};function v0(A){let Y=Ye.get(A);return(Y.__readFormat!==A.format||Y.__readType!==A.type)&&(Y.__readFormat=A.format,Y.__readType=A.type,Y.__formatReadable=kt.textureFormatReadable(A.format),Y.__typeReadable=kt.textureTypeReadable(A.type)),Y}this.readRenderTargetPixels=function(A,Y,ie,te,ne,Te,Fe,Se=0){if(!(A&&A.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(Pe=Pe[Fe],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){_e.bindFramebuffer($.FRAMEBUFFER,Pe);try{let Ge=A.textures[Se],it=Ge.format,xt=Ge.type;A.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Se);let Ue=v0(Ge);if(Ue.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=A.width-te&&ie>=0&&ie<=A.height-ne&&$.readPixels(Y,ie,te,ne,xe.convert(it),xe.convert(xt),Te)}finally{let Ge=J!==null?Ye.get(J).__webglFramebuffer:null;_e.bindFramebuffer($.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,Y,ie,te,ne,Te,Fe,Se=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(Pe=Pe[Fe],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(Y>=0&&Y<=A.width-te&&ie>=0&&ie<=A.height-ne){_e.bindFramebuffer($.FRAMEBUFFER,Pe);let Ge=A.textures[Se],it=Ge.format,xt=Ge.type;A.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Se);let Ue=v0(Ge);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,vt),$.bufferData($.PIXEL_PACK_BUFFER,Te.byteLength,$.STREAM_READ),$.readPixels(Y,ie,te,ne,xe.convert(it),xe.convert(xt),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let En=J!==null?Ye.get(J).__webglFramebuffer:null;_e.bindFramebuffer($.FRAMEBUFFER,En);let Xt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Ex($,Xt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,vt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Te),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(vt),$.deleteSync(Xt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Y=null,ie=0){let te=Math.pow(2,-ie),ne=Math.floor(A.image.width*te),Te=Math.floor(A.image.height*te),Fe=Y!==null?Y.x:0,Se=Y!==null?Y.y:0;$e.setTexture2D(A,0),$.copyTexSubImage2D($.TEXTURE_2D,ie,0,0,Fe,Se,ne,Te),_e.unbindTexture()},this.copyTextureToTexture=function(A,Y,ie=null,te=null,ne=0,Te=0){let Fe,Se,Pe,Ge,it,xt,Ue,vt,En,Xt=A.isCompressedTexture?A.mipmaps[Te]:A.image;if(ie!==null)Fe=ie.max.x-ie.min.x,Se=ie.max.y-ie.min.y,Pe=ie.isBox3?ie.max.z-ie.min.z:1,Ge=ie.min.x,it=ie.min.y,xt=ie.isBox3?ie.min.z:0;else{let At=Math.pow(2,-ne);Fe=Math.floor(Xt.width*At),Se=Math.floor(Xt.height*At),A.isDataArrayTexture?Pe=Xt.depth:A.isData3DTexture?Pe=Math.floor(Xt.depth*At):Pe=1,Ge=0,it=0,xt=0}te!==null?(Ue=te.x,vt=te.y,En=te.z):(Ue=0,vt=0,En=0);let Gt=xe.convert(Y.format),Kn=xe.convert(Y.type),Be;Y.isData3DTexture?($e.setTexture3D(Y,0),Be=$.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?($e.setTexture2DArray(Y,0),Be=$.TEXTURE_2D_ARRAY):($e.setTexture2D(Y,0),Be=$.TEXTURE_2D),_e.activeTexture($.TEXTURE0),_e.pixelStorei($.UNPACK_FLIP_Y_WEBGL,Y.flipY),_e.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),_e.pixelStorei($.UNPACK_ALIGNMENT,Y.unpackAlignment);let ri=_e.getParameter($.UNPACK_ROW_LENGTH),Pt=_e.getParameter($.UNPACK_IMAGE_HEIGHT),Cs=_e.getParameter($.UNPACK_SKIP_PIXELS),Zn=_e.getParameter($.UNPACK_SKIP_ROWS),pc=_e.getParameter($.UNPACK_SKIP_IMAGES);_e.pixelStorei($.UNPACK_ROW_LENGTH,Xt.width),_e.pixelStorei($.UNPACK_IMAGE_HEIGHT,Xt.height),_e.pixelStorei($.UNPACK_SKIP_PIXELS,Ge),_e.pixelStorei($.UNPACK_SKIP_ROWS,it),_e.pixelStorei($.UNPACK_SKIP_IMAGES,xt);let Zr=A.isDataArrayTexture||A.isData3DTexture,Is=Y.isDataArrayTexture||Y.isData3DTexture;if(A.isDepthTexture){let At=Ye.get(A),Vn=Ye.get(Y),Xi=Ye.get(At.__renderTarget),en=Ye.get(Vn.__renderTarget);_e.bindFramebuffer($.READ_FRAMEBUFFER,Xi.__webglFramebuffer),_e.bindFramebuffer($.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let On=0;On<Pe;On++)Zr&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ye.get(A).__webglTexture,ne,xt+On),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ye.get(Y).__webglTexture,Te,En+On)),$.blitFramebuffer(Ge,it,Ge+Fe,it+Se,Ue,vt,Ue+Fe,vt+Se,$.DEPTH_BUFFER_BIT,$.NEAREST);_e.bindFramebuffer($.READ_FRAMEBUFFER,null),_e.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(ne!==0||A.isRenderTargetTexture||Ye.has(A)){let At=Ye.get(A),Vn=Ye.get(Y);_e.bindFramebuffer($.READ_FRAMEBUFFER,C),_e.bindFramebuffer($.DRAW_FRAMEBUFFER,Z);for(let Xi=0;Xi<Pe;Xi++)Zr?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,At.__webglTexture,ne,xt+Xi):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,At.__webglTexture,ne),Is?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Vn.__webglTexture,Te,En+Xi):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Vn.__webglTexture,Te),ne!==0?$.blitFramebuffer(Ge,it,Ge+Fe,it+Se,Ue,vt,Ue+Fe,vt+Se,$.COLOR_BUFFER_BIT,$.NEAREST):Is?$.copyTexSubImage3D(Be,Te,Ue,vt,En+Xi,Ge,it,Fe,Se):$.copyTexSubImage2D(Be,Te,Ue,vt,Ge,it,Fe,Se);_e.bindFramebuffer($.READ_FRAMEBUFFER,null),_e.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Is?A.isDataTexture||A.isData3DTexture?$.texSubImage3D(Be,Te,Ue,vt,En,Fe,Se,Pe,Gt,Kn,Xt.data):Y.isCompressedArrayTexture?$.compressedTexSubImage3D(Be,Te,Ue,vt,En,Fe,Se,Pe,Gt,Xt.data):$.texSubImage3D(Be,Te,Ue,vt,En,Fe,Se,Pe,Gt,Kn,Xt):A.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Te,Ue,vt,Fe,Se,Gt,Kn,Xt.data):A.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Te,Ue,vt,Xt.width,Xt.height,Gt,Xt.data):$.texSubImage2D($.TEXTURE_2D,Te,Ue,vt,Fe,Se,Gt,Kn,Xt);_e.pixelStorei($.UNPACK_ROW_LENGTH,ri),_e.pixelStorei($.UNPACK_IMAGE_HEIGHT,Pt),_e.pixelStorei($.UNPACK_SKIP_PIXELS,Cs),_e.pixelStorei($.UNPACK_SKIP_ROWS,Zn),_e.pixelStorei($.UNPACK_SKIP_IMAGES,pc),Te===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&$.generateMipmap(Be),_e.unbindTexture()},this.initRenderTarget=function(A){Ye.get(A).__webglFramebuffer===void 0&&$e.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?$e.setTextureCube(A,0):A.isData3DTexture?$e.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?$e.setTexture2DArray(A,0):$e.setTexture2D(A,0),_e.unbindTexture()},this.resetState=function(){B=0,D=0,J=null,_e.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}});function Bh(n,e){let t=(e-90)/(yn-90);return{x:160+(n-160)/t,y:yn,z:90/Math.tan(Math.PI/12)*(1/t-1)}}function cv(n,e,t,i){let r=[],s=e[9]<n[9];for(let l=0;l<512;l++){let c=Ce(l),u=!!n[c+0],h=!!e[c+0];if(!u&&!h)continue;let d=u&&n[c+1]===e[c+1],f=(g,p,x)=>r.push({type:p,kind:t.enemyNames[g[c+2]],x:g[c+4]>>16,y:g[c+5]>>16,z:g[c+6]>>16,value:x}),m=g=>{let p=t.enemyNames[g[c+2]],x=i[p];if(!x)throw new Error(`no look for "${p}" in its stage`);return x};if(u){let g=m(n);(d?!h&&e[c+3]<=0:s)?f(d?e:n,"died"):g.blast&&n[c+23]===1&&(!h||!d||e[c+23]===0)&&f(n,"blast",g.blast)}if(!h)continue;let y=m(e);if(e[c+23]>(d?Math.max(0,n[c+23]):0)&&f(e,"charge",e[c+23]),!d){y.trail==="flame"&&f(e,"launched");continue}e[c+21]===ZA&&f(e,"hit"),n[c+5]>>16<yn!=e[c+5]>>16<yn&&f(e,"splash")}for(let l=0;l<2048;l++){let c=jt(l);e[c+0]&&!n[c+0]&&r.push({type:"shot",kind:e[c+1]===1?"player":"enemy",x:e[c+2]>>16,y:e[c+3]>>16,z:e[c+4]>>16})}let o=e[3]>>16,a=e[4]>>16;e[5]>n[5]&&r.push({type:"playerHit",kind:"player",x:o,y:a,z:0});for(let l of t.signals)qn(e,t,l)&&r.push({type:"signal",kind:l,x:o,y:a,z:0});return r}var yn,ZA,kh=Dt(()=>{"use strict";Kt();Co();yn=150;ZA=4});function pv(n){let e=new Float32Array(n*Gp),t=0,i=0;return{data:e,FIELDS:Gp,get head(){return t},get count(){return i},add(r){e.set([r.x,r.y,r.z,r.born,r.vx,r.vy,r.drag,r.gravity,r.life,r.from,r.to,r.cell,r.angle,r.spin,r.alpha,r.glow,...r.start,r.moved,...r.end,0],t*Gp),t=(t+1)%n,i=Math.min(n,i+1)},clear(){e.fill(0),t=i=0}}}function Xl(...n){let e=2166136261;for(let t of n)e=Math.imul(e^(t|0),16777619)>>>0;return(t=0,i=1)=>{e=e+1831565813>>>0;let r=Math.imul(e^e>>>15,1|e);return r=r+Math.imul(r^r>>>7,61|r)^r,t+((r^r>>>14)>>>0)/4294967296*(i-t)}}function Vp(n,e,t,i,r,s,o){let a=()=>ni(n,e,t,i,s,o),l=[],c=Math.round(6+r*.45);l.push({...a(),cell:Xp+Math.floor(n(0,3)),from:r*1.3,to:r*2.4,life:9,start:zh,end:ys,glow:.7});for(let u=0;u<c;u++){let h=(u+n(0,.8))/c*6.283,d=r*n(.13,.19),f=Math.cos(h),m=Math.sin(h),y=u%3>0;l.push({...a(),x:e+f*r*.25,y:t+m*r*.25,vx:f*d,vy:m*d,drag:.2,gravity:-.004,cell:uo+Math.floor(n(0,3)),from:r*.45,to:r*n(.6,.85),life:y?n(14,24):n(26,26+r*.7),start:y?ys:Gh,end:y?Gh:Wp,alpha:y?.95:.7,glow:y?.45:0})}for(let u=0;u<c;u++){let h=n(0,6.283),d=r*n(.12,.3);l.push({...a(),vx:Math.cos(h)*d,vy:Math.sin(h)*d,drag:.08,gravity:.04,cell:Wh+Math.floor(n(0,4)),from:3.2,to:1,life:n(14,30),start:zh,end:ys,glow:1})}return l}function mv(n,e,t,i,r,s){let o=i*(i>40?1.25:1.5),a=[{...ni(n,e,yn-o*.38,t,r,s),angle:0,spin:0,cell:i>40?JA:i>20?eR:QA,from:o,to:o,life:i>40?78:i>20?48:34,start:hi,end:hi}],l=Math.round(8+i*.6),c=Math.sqrt(i);for(let u=0;u<l;u++){let h=n(-1,1);a.push({...ni(n,e+h*i*.4,yn,t,r,s),vx:h*i*.035,vy:-n(.6,1)*c*.62*(1-Math.abs(h)*.5),gravity:.13,cell:qp,from:2+c*.4,to:2+c*n(.5,1.1),life:n(24,30+c*2),start:hi,end:hi,alpha:.9})}if(i>20)for(let u=0;u<i/9;u++)a.push({...ni(n,e+n(-.35,.35)*i,yn-2,t-1,r+n(0,12),s),vx:n(-.25,.25),vy:-n(.1,.35),drag:.03,cell:jA,from:i*.2,to:i*n(.45,.7),life:n(46,80),alpha:.4});return a}function bs(n,e,t,i){let r=Xl(t,n.x,n.y,n.type.length*31+n.type.charCodeAt(0)),s=ni(r,n.x,n.y,n.z,t,i);switch(n.type){case"blast":return Vp(r,n.x,n.y,n.z,n.value,t,i);case"died":return!e||e.explosion==="none"?[]:Vp(r,n.x,n.y,n.z,e.explosion==="big"?nR/2:11,t,i);case"splash":return mv(r,n.x,n.z,e?.splash??12,t,i);case"playerHit":return Vp(r,n.x,n.y,n.z,13,t,i);case"hit":{let[o,a]=e?.struck??[6,3],l=n.x-o,c=n.y+r(-a,a);return e?.faint?[{...s,x:l,y:c,z:n.z-24,cell:uv,from:5,to:8,life:4,start:hi,end:hv,glow:.9}]:[{...s,x:l,y:c,z:n.z-24,cell:uv,from:9,to:15,life:5,start:hi,end:hv,glow:.9},...[0,1].map(()=>({...ni(r,l,c,n.z-24,t,i),vx:-r(.8,2.4),vy:r(-1.4,1.4),gravity:.05,cell:Wh+Math.floor(r(0,4)),from:2.6,to:.8,life:r(9,16),start:hi,end:ys,glow:1}))]}case"shot":return n.kind==="enemy"?[{...s,cell:Xp,from:4,to:10,life:6,start:zh,end:ys,glow:1}]:[];default:return[]}}function Yp(n,e,t,i,r,s){let o=Xl(r,e,i,n.length);return n==="splash"?mv(o,e,i,60,r,s):Array.from({length:9},()=>({...ni(o,e+o(-70,70),t+o(-4,8),i,r,s),vx:o(-.4,.4),vy:o(.3,1.1),drag:.03,cell:uo+Math.floor(o(0,3)),from:9,to:o(24,38),life:o(40,65),start:Vh,end:Vh,alpha:.75}))}function Xh(n,e,t,i,r){let s=Xl(i,n,e,53),o=()=>ni(s,n,e,t,i,r),a=[1,.45,.55],l=[.62,.12,.7];return[{...o(),cell:Xp,from:18,to:50,life:9,start:hi,end:a,glow:.8},...Array.from({length:30},(c,u)=>{let h=u/30*6.283+s(0,.2),d=s(2,7);return{...o(),vx:Math.cos(h)*d,vy:Math.sin(h)*d,drag:.05,gravity:.05,cell:Wh+Math.floor(s(0,4)),from:s(7,14),to:3,life:s(24,60),start:hi,end:u%2?a:l,glow:.8}})]}function gv(n,e,t,i){let r=Math.min(1,(e-(yn-dv))/(dv-12)),s=Xl(t,Math.round(n*8),Math.round(e*8),41);return r<=0?[]:Array.from({length:Math.floor(r*3+s())},()=>({...ni(s,n+s(-14,8),yn,s(-8,8),t,i),vx:-s(.5,1.9),vy:-s(.5,.8+r*1.3),gravity:.09,cell:qp,from:s(2,4),to:s(5,6+r*5),life:s(14,28),start:hi,end:hi,alpha:.55+.4*r}))}function xv(n,e,t){let i=Math.hypot(n.vx,n.vy),r=[];if(i<.5)return r;let s=n.x-n.vx/i*7,o=n.y-n.vy/i*7;for(let a=Math.min(t,fv);a>=0;a--){let l={x:s-n.vx*a,y:o-n.vy*a,vx:n.vx*(1-1.4/i),vy:n.vy*(1-1.4/i),drag:0,gravity:0,born:e-a,angle:0,spin:0,cell:tR,moved:0,glow:.3};r.push({...l,z:n.z,from:6,to:1.2,life:fv,start:ys,end:Gh,alpha:.9}),a<=14&&r.push({...l,z:n.z-.5,from:4.2,to:1,life:14,start:[1,1,.86],end:[1,.86,.36],alpha:1})}return r}function vv(n,e,t,i){let r=Xl(t,Math.round(n.x*8),Math.round(n.y*8),77);if(e.trail==="flame"){let s=Math.hypot(n.vx,n.vy);return s<.5?[]:t%2?[]:[{...ni(r,n.x-n.vx/s*7,n.y-n.vy/s*7,n.z+2,t,i),vy:-.05,cell:uo+Math.floor(r(0,3)),from:3.5,to:9,life:26,start:hi,end:Hh,alpha:.4}]}if(e.trail==="fire"&&n.y<=yn)return[...t%2?[]:[{...ni(r,n.x+r(-18,26),n.y-r(4,14),n.z-r(4,14),t,i),vy:-r(.4,.9),cell:uo+Math.floor(r(0,3)),from:r(9,15),to:4,life:22,start:ys,end:Gh,alpha:.95,glow:.4}],...t%4?[]:[{...ni(r,n.x+r(-10,24),n.y-18,n.z-6,t,i),vx:r(.1,.4),vy:-r(.4,.8),drag:.01,cell:uo+Math.floor(r(0,3)),from:9,to:r(24,34),life:70,start:Wp,end:Hh,alpha:.8}]];if(e.trail==="smoke"){let s=n.health<.36?3:n.health<.52?6:n.health<.76?12:0;if(!s||t%s||n.y>yn)return[];let o=[{...ni(r,n.x+r(6,16),n.y-10,n.z+6,t,i),vx:r(.2,.6),vy:-r(.35,.6),drag:.02,cell:uo+Math.floor(r(0,3)),from:8,to:r(20,30),life:56,start:n.health<.36?Wp:Hh,end:Hh,alpha:.85}];return n.health<.36&&t%9===0&&o.push({...ni(r,n.x+r(-8,14),n.y+r(-10,6),n.z-24,t,i),vx:r(-1,1),vy:-r(.4,1.4),gravity:.08,cell:Wh+Math.floor(r(0,4)),from:3,to:1,life:20,start:zh,end:ys,glow:1}),o}if(e.trail==="dust"&&n.y<0&&t%3===0)return[{...ni(r,n.x+r(-10,10),1,n.z,t,i),vx:r(-.2,.2),vy:r(.3,.8),drag:.03,cell:uo+Math.floor(r(0,3)),from:4,to:12,life:34,start:Vh,end:Vh,alpha:.6}];if(e.dives&&n.y>yn&&t%3===0){let s=Bh(n.x,n.y);return[{...ni(r,s.x+r(-4,4),yn-1,s.z,t,i),vy:-r(.1,.3),cell:qp,from:3,to:7,life:20,start:hi,end:iR,alpha:.95}]}return[]}var uo,jA,Xp,uv,JA,QA,eR,qp,Wh,tR,nR,zh,ys,Gh,Hh,Wp,Vh,hi,iR,hv,Gp,ni,dv,fv,ql=Dt(()=>{"use strict";kh();uo=0,jA=3,Xp=4,uv=7,JA=8,QA=9,eR=10,qp=11,Wh=12,tR=-1,nR=60,zh=[1,.95,.78],ys=[1,.52,.16],Gh=[.62,.2,.1],Hh=[.46,.45,.46],Wp=[.22,.21,.23],Vh=[.72,.69,.64],hi=[1,1,1],iR=[.75,.9,1],hv=[.5,.91,1],Gp=24;ni=(n,e,t,i,r,s)=>({x:e,y:t,z:i,vx:0,vy:0,drag:0,gravity:0,born:r,life:20,from:4,to:8,angle:n(0,6.28),spin:n(-.02,.02),start:hi,end:hi,alpha:1,glow:0,cell:0,moved:s});dv=34;fv=19});function sR(n=256){let e=(l,c)=>(l%c+c)%c,t=(l,c,u)=>{let h=Math.sin(l*127.1+c*311.7+u*74.7)*43758.5453;return h-Math.floor(h)},i=(l,c,u,h)=>{let d=l/n*u,f=c/n*u,m=Math.floor(d),y=Math.floor(f),g=d-m,p=f-y,x=g*g*(3-2*g),v=p*p*(3-2*p),_=(M,S)=>t(e(m+M,u),e(y+S,u),h);return(_(0,0)*(1-x)+_(1,0)*x)*(1-v)+(_(0,1)*(1-x)+_(1,1)*x)*v},r=new Float32Array(n*n),s=new Float32Array(n*n),o=new Uint8Array(n*n*4);for(let l=0;l<n;l++)for(let c=0;c<n;c++)for(let u=0,h=.5,d=5;u<5;u++,h/=2,d*=2)r[l*n+c]+=h*i(c,l,d,u),s[l*n+c]+=h*(1-Math.abs(2*i(c,l,d,u+9)-1));for(let l=0;l<n;l++)for(let c=0;c<n;c++){let u=l*n+c,h=d=>128+(d-r[u])*1500;o.set([r[u]*255,s[u]*255,h(r[l*n+e(c+1,n)]),h(r[e(l+1,n)*n+c])].map(d=>Math.max(0,Math.min(255,d))),u*4)}let a=new ms(o,n,n);return a.wrapS=a.wrapT=fi,a.magFilter=sn,a.minFilter=An,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}function Mv(n,e,t,i,r,s){Yl=[...Yl,{x:n,y:e,z:t,moved:i,tick:r,force:Math.min(1.6,s/13)}].slice(1-$n)}function Sv(){Yl=[]}function Tv(n,e,t){Ci.clock.value=n/60,Ci.lamps.value.forEach((i,r)=>{let s=Yl[r],o=s?n-s.tick:0;r===$n-1?i.set(t.x+16,t.y,6,t.on?.35*hn.fire.light*(.8+.2*Math.sin(n*2.1)):0):s&&o<45?i.set(s.x-160+s.moved-e,90-s.y,14-s.z,s.force*hn.fire.light*Math.exp(-o/11)):i.w=0})}function Rv(n){let{sun:e,glow:t}=Ci,{smoothstep:i}=vi;return Yh.at.copy(e.value).multiplyScalar(Av).add(n),Yh.colour.setRGB(1,.95-.13*t.value,.82-.26*t.value),Yh.strength=i(e.value.y,-.03,.03)*(1-i(Ci.grey.value,.25,.5)),Yh}function Cv(n,e,t,i,r=0){Ci.grey.value=r,Ci.day.value.copy(i),Ci.sun.value.copy(n),Ci.glow.value=e,Ci.signs.value.setRGB(0,0,0),Ci.drama.value=t,Ci.noon.value=vi.smoothstep(n.y,.125,.3)}var hn,qh,rR,_v,$n,Ci,Tt,pa,Mt,Wr,$h,yv,bv,Ev,Kh,IP,Yl,wv,Av,Yh,zn=Dt(()=>{"use strict";Et();hn={metal:{value:.95,sat:1.05,shadow:.12,mid:.36,high:.4,soft:.5,streak:.5,core:.25,glint:1,edge:.45,plates:.6,wear:.6,sky:[1,.72,.5],ground:[.16,.07,.1],rim:[2.1,.95,.3],from:[.75,.4,-.35],wide:.34},fire:{light:2,size:1.7,hot:1,halo:1},sky:{value:.95,sat:1.25},sea:{near:2366008,mid:6040640,swell:1.2,path:1.2,mirror:.34}},qh={near:3164336,mid:6255316,dayNear:1860270,dayMid:4888268},rR={16722456:1,4837631:1,16723888:1,16748502:1,16765166:1,14221284:1,15222330:1,6160288:1,3104126:2,4026260:2,12174541:3,16052196:4,14702138:4,14721084:4,15924223:4,15920610:4,13225686:5,12173515:5,9081765:5,11384e3:5,9147084:5,7037788:5,9410815:1},_v=n=>rR[n]??0;$n=4,Ci={grain:{value:sR()},lamps:{value:Array.from({length:$n},()=>new bt)},hues:{value:Array.from({length:$n},()=>new O(1,.62,.28))},sun:{value:new O(.33,0,-1)},signs:{value:new Ee(0,0,0)},glow:{value:0},clock:{value:0},drama:{value:0},noon:{value:0},grey:{value:0},day:{value:new Ee(1,1,1)}};Ci.hues.value[$n-1].set(.45,.85,1);Tt=()=>Ci,pa=n=>Wr([n>>16,n>>8&255,n&255].map(e=>e/255)),Mt=n=>n.toFixed(4),Wr=n=>`vec3(${n.map(Mt).join(",")})`,$h=(n=>`
  uniform sampler2D grain; uniform float glow; uniform vec4 lamps[${$n}]; uniform vec3 hues[${$n}];
  float dice(vec2 i) { return fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453); }
  vec3 metal(vec3 c, vec3 n, vec3 w, vec3 o, vec3 on, vec3 light, float kind, float plates) {
    vec3 e = normalize(cameraPosition - w), r = reflect(-e, n);
    float f = 1.0 - max(dot(n, e), 0.0);
    if (kind > 0.5 && kind < 1.5) return mix(mix(c, vec3(1.0), 0.8), c, smoothstep(0.02, 0.32, f)) * (1.05 - 0.45 * smoothstep(0.6, 1.0, f)); 
    float l = dot(n, normalize(vec3(-0.35, 0.8, 0.5)));
    bool glass = kind > 1.5 && kind < 2.5, cloth = kind > 3.5 && kind < 4.5, smoothed = kind > 4.5;
    float grey = dot(c, vec3(0.3, 0.59, 0.11));
    c = max(mix(vec3(grey), c, ${Mt(n.sat)}), 0.0) * ${Mt(n.value)};
    vec2 q = abs(on.y) > 0.7 ? o.xz : abs(on.x) > 0.7 ? o.zy : o.xy, g = texture2D(grain, q * 0.047).rg;
    if (cloth) return c * light * (0.5 + 0.35 * smoothstep(-0.4, 0.5, l) + 0.25 * smoothstep(0.3, 0.9, l)) + ${Wr(n.rim)} * 0.35 * smoothstep(0.5, 0.95, f) * max(0.0, dot(n, ${Wr(n.from)}));
    
    vec2 z = q / vec2(34.0, 26.0) + 0.37;
    vec2 k = abs(fract(z) - 0.5), wide = fwidth(z) * 0.8 + 0.004;
    float seam = max(smoothstep(0.5 - wide.x, 0.5, k.x), smoothstep(0.5 - wide.y, 0.5, k.y)) * plates * (glass ? 0.0 : 1.0) * ${Mt(n.plates)} * (1.0 - smoothstep(0.12, 0.4, max(wide.x, wide.y)));
    c *= 1.0 + (dice(floor(z)) - 0.5) * 0.12 * ${Mt(n.plates)} * plates;
    if (smoothed) {
      vec3 d = c * light * mix(vec3(0.40, 0.45, 0.58), vec3(1.08), smoothstep(-0.75, 0.75, l)) * (1.0 - 0.4 * seam);
      for (int i = 0; i < ${$n}; i++) { vec3 to = lamps[i].xyz - w; d += hues[i] * lamps[i].w / (1.0 + dot(to, to) * 0.0011) * c * 0.8 * smoothstep(-0.25, 0.9, dot(n, normalize(to))); }
      return d;
    }
    c *= 1.0 - ${Mt(n.wear)} * smoothstep(0.42, 0.62, g.r) * 0.4;
    vec3 back = light * clamp(0.12 + glow * 2.0, 0.0, 1.0) * 1.3; 
    
    float tone = ${Mt(n.shadow)} + ${Mt(n.mid)} * smoothstep(-0.1 - ${Mt(n.soft)}, 0.1 + ${Mt(n.soft)}, l) + ${Mt(n.high)} * smoothstep(0.62 - ${Mt(n.soft)} * 0.5, 0.64 + ${Mt(n.soft)} * 0.5, l);
    float h = r.y + (g.r - 0.45) * ${Mt(n.wear)} * 0.4, streak = smoothstep(0.04, 0.06 + ${Mt(n.soft)} * 0.3, h) * (1.0 - smoothstep(0.26, 0.3 + ${Mt(n.soft)}, h));
    float core = smoothstep(-0.5, -0.3 + ${Mt(n.soft)} * 0.2, h) * (1.0 - smoothstep(-0.02, 0.05, h));
    vec3 d = c * tone * 1.25 + c * ${Wr(n.ground)} * 1.6 * smoothstep(0.1, -0.7, n.y);
    d *= 1.0 - ${Mt(n.core)} * core;
    d += (c * 0.75 + 0.12) * ${Wr(n.sky)} * streak * (glass ? 1.1 : ${Mt(n.streak)});
    d *= 1.0 - 0.62 * seam;
    d *= 1.0 - ${Mt(n.edge)} * smoothstep(0.5, 0.96, f);
    d *= light;
    d += c * back * ${Wr(n.rim)} * 0.7 * smoothstep(-0.1, 0.8, dot(n, normalize(${Wr(n.from)})));
    d += back * ${Wr(n.rim)} * smoothstep(${Mt(n.wide)}, ${Mt(n.wide+.3)}, f) * smoothstep(0.05, 0.6, dot(n, normalize(${Wr(n.from)}))) * (0.45 + c * 0.6);
    d += vec3(1.0, 0.98, 0.94) * ${Mt(n.glint)} * smoothstep(0.955, 0.985, dot(r, normalize(vec3(-0.35, 0.8, 0.5)))) * (glass ? 1.0 : 0.75);
    for (int i = 0; i < ${$n}; i++) { vec3 to = lamps[i].xyz - w; float a = lamps[i].w / (1.0 + dot(to, to) * 0.0011); d += hues[i] * a * (c * 0.8 + 0.1) * smoothstep(-0.25, 0.9, dot(n, normalize(to))); }
    return d;
  }`)(hn.metal),yv=(n=>`
  uniform sampler2D grain; uniform float clock; uniform float drama, noon, grey;
  float deck(vec3 n) { return grey > 0.0 ? smoothstep(0.0, 0.3, grey * 2.0 - 1.05 + 0.75 * n.x + 0.9 * (texture2D(grain, n.xz / (max(n.y, 0.0) + 0.16) * 0.06 + clock * vec2(0.0012, 0.0)).r - 0.45)) : 0.0; } 
  vec3 heaven(vec3 n, vec3 foot, vec3 top, vec3 sun, float glow) {
    float s = max(dot(n, normalize(vec3(sun.x, max(sun.y, 0.0), sun.z))), 0.0), y = max(n.y, 0.0), near = pow(s, 14.0);
    vec3 c = mix(foot, top, smoothstep(0.0, 0.24, y));
    c = max(mix(vec3(dot(c, vec3(0.3, 0.59, 0.11))), c, ${Mt(n.sat)}), 0.0) * ${Mt(n.value)};
    c = mix(c * mix(vec3(1.0), vec3(1.1, 1.0, 1.12), (1.0 - drama) * (1.0 - glow)), vec3(0.98, 0.56, 0.72), (1.0 - drama) * 0.42 * glow * smoothstep(0.03, 0.13, y) * (1.0 - smoothstep(0.13, 0.34, y))); 
    c = mix(c, mix(vec3(1.0, 0.68, 0.5), vec3(1.0, 0.78, 0.42), drama), glow * 0.75 * near * (1.0 - smoothstep(0.0, 0.16, y)));
    c = mix(c, mix(c * vec3(0.62, 0.45, 0.62), vec3(0.88, 0.34, 0.24), smoothstep(0.16, 0.0, y) * 0.6), drama * 0.85);
    c += vec3(1.0, 0.5, 0.2) * glow * pow(s, 60.0) * 0.16; 
    
    vec3 blue = mix(vec3(0.44, 0.76, 0.98), vec3(0.06, 0.33, 0.80), smoothstep(0.05, 0.30, y));
    c = mix(c, mix(vec3(1.0, 0.94, 0.80), blue, smoothstep(-0.02, 0.10, y)) + vec3(0.20, 0.17, 0.08) * pow(s, 9.0), noon);
    if (grey > 0.0) { 
      vec2 p = n.xz / (y + 0.16) + clock * vec2(0.02, 0.0); float h = texture2D(grain, p * 0.07).r * 0.6 + texture2D(grain, p * vec2(0.17, 0.23) + 0.3).r * 0.4;
      vec3 lid = mix(vec3(0.84, 0.87, 0.89), mix(vec3(0.66, 0.71, 0.78), vec3(0.42, 0.47, 0.56), smoothstep(0.6, 1.0, grey)), smoothstep(0.0, 0.26, y));
      c = mix(c, lid * mix(1.0, mix(0.80, 1.14, smoothstep(0.34, 0.62, h)), smoothstep(0.0, 0.10, y)), deck(n));
    }
    return c;
  }`)(hn.sky),bv=(n=>`float dim = 0.3 + 0.75 * dot(light, vec3(0.34)); vec3 near = mix(mix(${pa(qh.near)}, ${pa(qh.dayNear)}, (1.0 - glow) * smoothstep(0.8, 1.0, light.g)), ${pa(n.near)}, drama) * dim, mid = mix(mix(${pa(qh.mid)}, ${pa(qh.dayMid)}, (1.0 - glow) * smoothstep(0.8, 1.0, light.g)), ${pa(n.mid)}, drama) * dim;`)(hn.sea),Ev=`float out1 = smoothstep(0.0, 1.0, log2(1.0 + away / 260.0) / 3.6);
    vec3 low1 = mix(vec3(0.02, 0.15, 0.42), vec3(0.04, 0.40, 0.62), out1), high1 = mix(vec3(0.05, 0.44, 0.64), vec3(0.18, 0.71, 0.75), pow(out1, 0.75)); `,Kh=((n,e)=>`
  uniform float glow, drama, noon;
  vec3 seaAt(vec3 far, vec3 light, float away) {
    ${bv}
    far = mix(vec3(dot(far, vec3(0.34))), far, ${Mt(Math.min(1,e.sat))}) * ${Mt(e.value)};
    vec3 c = mix(mix(near, mid, 0.5), mix(near, mid, 0.35), 0.75 * smoothstep(350.0, 2400.0, away));
    ${Ev}
    c = mix(c, mix(low1, high1, 0.55) * dim, noon);
    far = mix(far, vec3(0.42, 0.80, 0.90), noon * 0.75);
    c = mix(c, far, ${Mt(n.mirror)} * pow(1.0 - 60.0 / length(vec2(away + 336.0, 60.0)), 3.0));
    return mix(c, far, ${Mt(n.mirror)} * 0.9 * smoothstep(700.0, 5000.0, away));
  }`)(hn.sea,hn.sky),IP=((n,e)=>`
  uniform sampler2D grain; uniform vec3 sun; uniform float glow; uniform float drama, noon;
  vec3 water(vec3 far, vec3 light, vec2 p, float flown, float time, float away, float shade) {
    vec2 q = vec2(p.x + flown, p.y); ${bv}
    far = mix(vec3(dot(far, vec3(0.34))), far, ${Mt(Math.min(1,e.sat))}) * ${Mt(e.value)};
    vec4 a = texture2D(grain, q * vec2(0.0031, 0.0046) + time * vec2(0.006, 0.009)), b = texture2D(grain, (q + q.yx * vec2(0.21, -0.33)) * vec2(0.0083, 0.0127) - time * vec2(0.013, 0.012)), d = texture2D(grain, q * vec2(0.027, 0.049) + time * vec2(0.02, -0.03));
    float soft = 1.0 - smoothstep(150.0, 2200.0, away), calm = (1.0 - glow) * smoothstep(0.8, 1.0, light.g), hill = dot(vec3(a.r, b.r, d.r), mix(vec3(0.5, 0.32, 0.18), vec3(0.3, 0.4, 0.3), calm)); 
    vec2 slope = ((a.ba - 0.5) * 0.9 + (b.ba - 0.5) * 0.8 + (d.ba - 0.5) * 0.6) * ${Mt(n.swell)};
    vec3 n = normalize(vec3(-slope.x, 1.6, -slope.y)), e = normalize(vec3(cameraPosition.x - p.x, cameraPosition.y + 60.0, cameraPosition.z - p.y)), r = reflect(-e, n);
    float mirror = pow(1.0 - max(dot(n, e), 0.0), 3.0);
    vec3 c = mix(near * mix(0.8, 0.55, drama), mid * mix(1.05, 1.2, drama), smoothstep(0.34 - 0.16 * calm, 0.62 + 0.14 * calm, hill + slope.y * mix(0.25, 0.4, calm)));
    
    
    c = mix(c, mix(near, mid, 0.35), 0.75 * smoothstep(350.0, 2400.0, away)); 
    
    ${Ev}
    c = mix(c, mix(low1, high1, mix(smoothstep(0.24, 0.72, hill + slope.y * 0.4), 0.6, 0.8 * smoothstep(350.0, 2400.0, away))) * dim, noon);
    far = mix(far, vec3(0.42, 0.80, 0.90), noon * 0.75);
    c = mix(c, far, clamp(mirror * ${Mt(n.mirror)}, 0.0, 0.8));
    c = mix(c, far, ${Mt(n.mirror)} * 0.9 * smoothstep(700.0, 5000.0, away));
    
    vec3 low = normalize(vec3(sun.x, max(sun.y, 0.0) + 0.05, sun.z));
    
    vec2 to = normalize(p - cameraPosition.xz), at = normalize(sun.xz);
    float off = (to.x * at.y - to.y * at.x) / (0.045 + 0.075 * exp(-away / 500.0)) + slope.x * 1.6 * soft, road = dot(to, at) > 0.0 ? exp(-off * off) * (0.75 + 0.25 * soft) : 0.0;
    float gold = road * mix(0.45, 0.12 + 1.5 * smoothstep(0.48, 0.6, b.r * 0.55 + d.r * 0.45), soft) * ${Mt(n.path)} * glow; c *= 1.0 - vec3(0.3, 0.55, 0.85) * (1.0 - drama) * min(gold, 1.0); 
    c += vec3(1.0, 0.6, 0.26) * gold;
    
    float lane = dot(to, at) > 0.0 ? exp(-pow((to.x * at.y - to.y * at.x) / 0.17 + slope.x * 0.8, 2.0)) : 0.0;
    float s1 = texture2D(grain, (q + q.yx * vec2(0.13, 0.05)) * vec2(0.0171, 0.071) + time * vec2(0.03, -0.02)).r, s2 = texture2D(grain, (q - q.yx * vec2(0.31, 0.04)) * vec2(0.0093, 0.043) - time * vec2(0.02, 0.03) + 0.5).r;
    float spark = mix(0.10, smoothstep(0.585, 0.66, s1 * 0.5 + s2 * 0.3 + b.r * 0.2 + 0.035 * lane), soft);
    c += vec3(1.0, 0.86, 0.52) * noon * lane * (spark * 0.62 + 0.07) * (1.0 - shade);
    return c * (1.0 - shade * mix(0.3, 0.66, smoothstep(200.0, 1150.0, -p.y))); 
  }`)(hn.sea,hn.sky),Yl=[];wv=(n,e)=>Yl.map(t=>({x:t.x-160+t.moved-e,y:90-t.y,z:10-t.z,force:t.force,left:Math.exp(-(n-t.tick)/7)})).filter(t=>t.left>.02),Av=5e3,Yh={at:new O,radius:Av*.0424,colour:new Ee,strength:0}});function ki(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;$l.copy(e),$l[i]=0,$l.normalize();let c=.5*o/(o+a),u=1-$l.angleTo(n)/l;return Math.sign($l[t])===1?u*c:a/(o+a)+c+c*(1-u)}var $l,Zh,Iv=Dt(()=>{Et();$l=new O;Zh=class n extends wi{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new O,c=new O,u=new O(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,y=new O,g=.5/o;for(let p=0,x=0;p<h.length;p+=3,x+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*s,h[p+1]=u.y*Math.sign(l.y)+c.y*s,h[p+2]=u.z*Math.sign(l.z)+c.z*s,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:y.set(1,0,0),f[x+0]=ki(y,c,"z","y",s,i),f[x+1]=1-ki(y,c,"y","z",s,t);break;case 1:y.set(-1,0,0),f[x+0]=1-ki(y,c,"z","y",s,i),f[x+1]=1-ki(y,c,"y","z",s,t);break;case 2:y.set(0,1,0),f[x+0]=1-ki(y,c,"x","z",s,e),f[x+1]=ki(y,c,"z","x",s,i);break;case 3:y.set(0,-1,0),f[x+0]=1-ki(y,c,"x","z",s,e),f[x+1]=1-ki(y,c,"z","x",s,i);break;case 4:y.set(0,0,1),f[x+0]=1-ki(y,c,"x","y",s,e),f[x+1]=1-ki(y,c,"y","x",s,t);break;case 5:y.set(0,0,-1),f[x+0]=ki(y,c,"x","y",s,e),f[x+1]=1-ki(y,c,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}}});function Gn(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Rt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){let h=n[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,h=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=n[d].attributes.position.count}l.setIndex(h)}for(let u in s){let h=Pv(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let y=0;y<o[u].length;++y)f.push(o[u][y][d]);let m=Pv(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function Pv(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new gn(o,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let m=0;m<t;m++){let y=u.getComponent(d,m);a.setComponent(d+h,m,y)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function jh(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count,o=0,a=Object.keys(n.attributes),l=[],c=new Map,u=[],h=["getX","getY","getZ","getW"],d=e*.5,f=Math.log10(1/e),m=Math.pow(10,f),y=d*m;for(let p=0;p<s;p++){let x=i?i.getX(p):p,v="";for(let _=0,M=a.length;_<M;_++){let S=a[_],b=n.getAttribute(S),E=b.itemSize;for(let R=0;R<E;R++)v+=`${Math.trunc(b[h[R]](x)*m+y)},`}v in t?u.push(t[v]):(l.push(x),t[v]=o,u.push(o),o++)}let g=n.clone();for(let p in n.attributes)g.setAttribute(p,Lv(n.attributes[p],l,c));for(let p in n.morphAttributes)g.morphAttributes[p]=n.morphAttributes[p].map(x=>Lv(x,l,c));return g.setIndex(u),g}function $p(n,e){if(e===gp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===ha||e===Hl){let t=n.getIndex();if(t===null){let s=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)s.push(a);n.setIndex(s),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===ha)for(let s=1;s<=i;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(r),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function Lv(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,r=i?n.data:n,s=i?r.stride:n.itemSize,o=i?t.get(r):void 0;if(o===void 0){let l=new r.array.constructor(e.length*s);for(let c=0;c<e.length;c++)for(let u=0;u<s;u++)l[c*s+u]=r.array[e[c]*s+u];o=i?new r.constructor(l,s,r.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(r.usage),i&&t.set(r,o)}let a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}var Xr=Dt(()=>{Et()});var oR,Jh,ho,Nv,Dv,Ov,Fv=Dt(()=>{"use strict";Et();zn();oR={steps:[[[.16,.08,.22],[.02,.01,.06]],[[.4,.22,.5],[.02,.01,.08]],[[.78,.62,.8],[0,0,.04]],[[1.16,1.12,1.04],[.06,.03,.01]],[[1.42,1.32,1.14],[.3,.27,.18]]],cuts:[-.45,-.14,.2,.5],engine:.5,lift:.022,edge:.78,glint:1},Jh=n=>`vec3(${n.map(e=>e.toFixed(4)).join(",")})`,ho=n=>n.toFixed(4),Nv=(n=>`
  uniform vec4 lamps[${$n}]; uniform vec3 hues[${$n}];
  float cut(float at, float v) { float w = fwidth(v) * 0.7 + 0.0005; return smoothstep(at - w, at + w, v); }
  vec3 deep(vec3 c) { return c * ${Jh(n.steps[0][0])} + ${Jh(n.steps[0][1])}; }
  vec3 drawn(vec3 c, vec3 n, vec3 w, vec3 middle, float kind, vec3 light) {
    vec3 v = normalize(mat3(viewMatrix) * n);
    float l = dot(v, normalize(vec3(-0.5, 0.76, 0.42))), turned = 1.0 - v.z;
    if (kind > 0.5 && kind < 1.5) { 
      vec3 e = mix(c * vec3(0.5, 0.3, 0.42), c, cut(0.45, v.z));
      e = mix(e, mix(c, vec3(1.0, 0.72, 0.36), 0.6), cut(0.8, v.z)); e = mix(e, vec3(1.0, 0.95, 0.8), cut(0.93, v.z));
      return mix(e, vec3(1.0, 0.98, 0.92), cut(0.975, dot(v, normalize(vec3(-0.5, 0.6, 0.62)))));
    }
    vec3 to = w - middle;
    l = l * ${ho(n.engine)} + clamp((to.y - to.x * 0.5) * ${ho(n.lift)}, -0.35, 0.35);
    vec3 s = deep(c);
    ${n.steps.slice(1).map(([e,t],i)=>`s = mix(s, c * ${Jh(e)} + ${Jh(t)}, cut(${ho(n.cuts[i])}, l));`).join(`
    `)}
    if (kind > 1.5 && kind < 2.5) s = mix(s, vec3(0.86, 0.95, 1.0), 0.75 * cut(0.0, 0.09 - abs(v.x * 0.8 - v.y * 0.6 + 0.62))); 
    s = mix(s, deep(c), cut(${ho(n.edge)}, turned) * (1.0 - cut(0.35, l))); 
    s = mix(s, max(s, mix(c, vec3(1.0, 0.98, 0.92), 0.86)), ${ho(n.glint)} * cut(0.972, dot(v, normalize(vec3(-0.42, 0.62, 0.66)))));
    s *= light;
    for (int i = 0; i < ${$n}; i++) { 
      vec3 f = lamps[i].xyz - w; float a = lamps[i].w / (1.0 + dot(f, f) * 0.0011) * smoothstep(-0.2, 0.8, dot(n, normalize(f)));
      s += hues[i] * (c * 0.7 + 0.12) * (cut(0.16, a) * 0.28 + cut(0.45, a) * 0.42 + cut(0.95, a) * 0.6);
    }
    return s;
  }`)(oR),Dv=(n,e)=>new Le({uniforms:{...n,...Tt()},vertexShader:`${e} attribute vec3 tint; attribute vec4 made; varying vec3 vN, vC, vState, vW, vO, vOn, vMid; varying vec4 vMade; varying float vH;
    void main() {
      mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position, 1.0), p = viewMatrix * w, mid = m * vec4(0.0, 0.0, 0.0, 1.0);
      vN = mat3(m) * normal; vC = tint; vState = instanceColor; vW = w.xyz; vO = position; vOn = normal; vMade = made; vMid = mid.xyz; vH = haze(-p.z); gl_Position = projectionMatrix * p;
    }`,fragmentShader:`uniform vec3 air, light; uniform float clock; varying vec3 vN, vC, vState, vW, vO, vOn, vMid; varying vec4 vMade; varying float vH; ${Nv}
    void main() {
      if (vMade.w > 2.5 && vMade.w < 3.5) { 
        vec3 d = vO - vMade.xyz; vec2 q = abs(vOn.y) > 0.5 ? d.xz : d.xy; float t = clock * 7.0, r = length(q), a = abs(fract(atan(q.y, q.x) / 1.5708 + t) - 0.5) * 1.5708 * r;
        if (a > 0.9 + r * 0.03 && r > 1.6) discard;
      }
      vec3 c = drawn(vC, normalize(vN), vW, vMid, vMade.w, light), far = mix(vec3(dot(air, vec3(0.34))), air, ${ho(Math.min(1,hn.sky.sat))});
      c = mix(c, vec3(1.0, 0.25, 0.15), vState.g * 0.6);
      gl_FragColor = vec4(mix(mix(c, vec3(1.0), vState.r * 0.85), far, vH), 1.0);
    }`}),Ov=(n,e,t)=>new Le({uniforms:{...n,...Tt()},side:vn,vertexShader:`${e} attribute vec3 tint; varying vec3 vC; varying float vH;
    void main() { mat4 m = viewMatrix * modelMatrix * instanceMatrix; vec4 p = m * vec4(position + normal * ${ho(t)}, 1.0); vC = tint; vH = haze(-p.z); gl_Position = projectionMatrix * p; }`,fragmentShader:`uniform vec3 air, light; varying vec3 vC; varying float vH; ${Nv} void main() { gl_FragColor = vec4(mix(deep(vC) * light, air, vH), 1.0); }`})});function qr(n,e,t=.6){let i=n.map(([d,f])=>{let m=d.index?d.toNonIndexed():d,y=Ht(f),g=m.attributes.position.count;m.deleteAttribute("uv"),m.computeBoundingBox();let p=m.boundingBox.getCenter(new O),x=_v(f);return m.setAttribute("made",new ze(Array.from({length:g},()=>[p.x,p.y,p.z,x]).flat(),4)),m.setAttribute("tint",new ze(Array.from({length:g},()=>[y.r,y.g,y.b]).flat(),3)),m}),r=i.filter(d=>d.attributes.made.getW(0)!==3).map(d=>{let f=new Rt().setAttribute("position",d.attributes.position),m=jh(f,.001);return m.computeVertexNormals(),m.setAttribute("tint",new ze(Array.from({length:m.attributes.position.count},()=>[...d.attributes.tint.array.slice(0,3)]).flat(),3)),m}),s={air:{value:ir.clone()},light:{value:Ht(16777215)},dim:{value:0},roof:{value:new O}},o=new Ct(Gn(i),t?aR(s):new Le({uniforms:s,vertexShader:`${Es} attribute vec3 tint; varying vec3 vN, vC, vState; varying float vH;
      void main() {
        mat4 w = modelMatrix * instanceMatrix; vec4 p = viewMatrix * w * vec4(position, 1.0);
        vN = mat3(w) * normal; vC = tint; vState = instanceColor; vH = haze(-p.z); gl_Position = projectionMatrix * p;
      }`,fragmentShader:`uniform vec3 air, light; varying vec3 vN, vC, vState; varying float vH;
      void main() {
        float l = dot(normalize(vN), normalize(vec3(-0.4, 0.8, 0.45)));
        vec3 c = vC * (0.62 + 0.26 * smoothstep(-0.05, 0.05, l) + 0.18 * smoothstep(0.6, 0.66, l)) * light;
        c = mix(c, vec3(1.0, 0.25, 0.15), vState.g * 0.6);
        gl_FragColor = vec4(mix(mix(c, vec3(1.0), vState.r * 0.85), air, vH), 1.0);
      }`}),e);o.setColorAt(0,new Ee(0,0,0));let a=new Ct(Gn(r),Ov(s,Es,t*.75),e);a.instanceMatrix=o.instanceMatrix;for(let d of[a,o])d.frustumCulled=!1,d.count=0;let l=new Ee,c=new Ee(0,0,0),u=0,h=new tt().add(o);return{object:h,draw(){t&&(o.material=Dv(s,Es),h.add(a))},dim:s.dim,roof:s.roof.value,air:s.air.value,light:s.light.value,start(){u=0},put(d,f=0,m=0,y=0){u!==e&&(o.setMatrixAt(u,d),o.setColorAt(u++,f||m?l.setRGB(f,m,0):c))},done(){a.count=o.count=u,a.visible=o.visible=u>0,o.instanceMatrix.needsUpdate=o.instanceColor.needsUpdate=!0}}}var Ht,ir,Uv,Es,Hi,qt,aR,_i=Dt(()=>{"use strict";Et();Iv();Xr();Fv();zn();Ht=n=>new Ee().setHex(n,cn),ir=Ht(12181234),Uv=Ht(13759485),Es="float haze(float d) { return clamp((d - 330.0) / 1500.0, 0.0, 1.0); }",Hi=(n,e=0,t=0,i=0,r=0,s=0,o=0)=>n.applyMatrix4(new Ne().makeRotationFromEuler(new Qi(r,s,o)).setPosition(e,t,i)),qt=(n,e,t,i=0,r=0,s=0,o=0)=>Hi(new Zh(n,e,t,2,Math.min(1.2,Math.min(n,e,t)*.24)),i,r,s,0,0,o),aR=n=>new Le({uniforms:{...n,...Tt()},vertexShader:`${Es} attribute vec3 tint; attribute vec4 made; varying vec3 vN, vC, vState, vW, vO, vOn; varying vec4 vMade; varying float vH;
    void main() {
      mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position, 1.0), p = viewMatrix * w;
      vN = mat3(m) * normal; vC = tint; vState = instanceColor; vW = w.xyz; vO = position; vOn = normal; vMade = made; vH = haze(-p.z); gl_Position = projectionMatrix * p;
    }`,fragmentShader:`uniform vec3 air, light, roof; uniform float clock, dim; varying vec3 vN, vC, vState, vW, vO, vOn; varying vec4 vMade; varying float vH; ${$h}
    void main() {
      if (vMade.w > 2.5 && vMade.w < 3.5) { 
        vec3 d = vO - vMade.xyz; vec2 q = abs(vOn.y) > 0.5 ? d.xz : d.xy; float r = length(q), a = abs(fract(atan(q.y, q.x) / 1.5708 + clock * 7.0) - 0.5) * 1.5708 * r;
        if (a > 0.9 + r * 0.03 && r > 1.6) discard;
      }
      vec3 c = metal(vC, normalize(vN), vW, vO, vOn, light, vMade.w, 1.0), far = mix(vec3(dot(air, vec3(0.34))), air, ${Math.min(1,hn.sky.sat).toFixed(2)});
      
      float side = smoothstep(0.1, 0.9, normalize(vN).x * sign(vW.x - roof.x)), back = smoothstep(roof.y + 40.0, roof.y - 760.0, vW.z);
      c *= mix(vec3(1.0), mix(vec3(0.94, 0.95, 0.97), vec3(0.54, 0.58, 0.68), back), roof.z * (1.0 - 0.45 * side));
      c = mix(c, vec3(1.0, 0.25, 0.15), vState.g * 0.6);
      gl_FragColor = vec4(mix(mix(c, vec3(1.0), vState.r * 0.85), far, max(vH * (1.0 - roof.z), dim)), 1.0);
    }`})});function kv(n,e,t,i){let r={foot:{value:Ht(0)},top:{value:Ht(0)},sun:{value:new O},glow:{value:0},stars:{value:1}},s=new ke(new Cn(5e3,32,16),new Le({side:vn,depthWrite:!1,uniforms:{...Tt(),...r},vertexShader:"varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0); }",fragmentShader:`uniform vec3 foot, top, sun; uniform float glow, stars; varying vec3 d; ${yv}
      float rnd(vec3 i) { return fract(sin(dot(i, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
      void main() {
        vec3 n = normalize(d); float s = dot(n, sun);
        vec3 c = heaven(n, foot, top, sun, glow);
        vec3 q = n * 90.0, i = floor(q); float r = rnd(i);
        c += 0.6 * stars * step(0.965, r) * (1.0 - smoothstep(0.14, 0.22, length(fract(q) - 0.5))) * smoothstep(0.02, 0.2, n.y) * (0.4 + 0.6 * rnd(i + 7.0));
        c = mix(c, mix(vec3(1.0, 0.95, 0.72), vec3(1.0), smoothstep(0.9993, 1.0, s)), smoothstep(0.9990, 0.9992, s) * (1.0 - deck(n))); 
        gl_FragColor = vec4(c, 1.0);
      }`}));s.frustumCulled=!1,s.renderOrder=-9;let o=Ht(0),a=Ht(0),l=Ht(0),c=(u,h)=>{for(let d of t)d.light.copy(u),d.air.copy(h);for(let d of i)d.light.copy(u).lerp(lR,.55)};return{object:s,light:o,foot:r.foot.value,follow(u){s.visible=e.object.visible=!1,c(u.light,u.foot)},at(u){s.visible=e.object.visible=!0;let h=n.findIndex(p=>p.from>u),d=n[h<0?n.length-1:h],f=n[h<0?n.length-1:Math.max(0,h-1)],m=d===f?0:(u-f.from)/(d.from-f.from),y=p=>(f[p]??0)+((d[p]??0)-(f[p]??0))*m,g=(p,x)=>x.lerpColors(a.setHex(f[p],cn),l.setHex(d[p],cn),m);g("top",r.top.value),g("foot",r.foot.value),g("light",o),r.stars.value=y("stars"),r.glow.value=y("glow"),r.sun.value.set(.33,y("sun"),-1).normalize(),Cv(r.sun.value,r.glow.value,y("drama"),o,y("grey")),e.far.copy(r.foot.value),e.glint.copy(cR).multiply(o).lerp(r.foot.value,.35),c(o,r.foot.value)}}}var Bv,lR,cR,Hv=Dt(()=>{"use strict";Et();zn();_i();Bv={from:95,top:9228795,foot:16772816,light:16777215,stars:0,sun:.34,glow:0},lR=Ht(16777215),cR=Ht(15596287)});function Vv(n,e){let t=new kn(Kl*2,Kl),i=new kn(1,1,{depthBuffer:!1}),r=new mn(5,1,10,6e3),s=new Ai(-1,1,1,-1,0,1),o=new Le({depthTest:!1,depthWrite:!1,transparent:!0,uniforms:{seen:{value:t.texture},fresh:{value:1}},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D seen; uniform float fresh;
      void main() {
        vec2 sum = vec2(0.0); float n = 0.0;
        for (int i = 0; i < ${Kp}; i++) for (int j = 0; j < ${Kp}; j++) {
          vec2 p = (vec2(float(i), float(j)) + 0.5) / ${Kp}.0, d = p * 2.0 - 1.0; if (dot(d, d) > 1.0) continue;
          sum += vec2(texture2D(seen, p * vec2(0.5, 1.0)).a, texture2D(seen, p * vec2(0.5, 1.0) + vec2(0.5, 0.0)).a); n += 1.0;
        }
        sum /= n; gl_FragColor = vec4(vec3((1.0 - smoothstep(0.0, ${uR}, sum.x)) * (1.0 - 0.5 * smoothstep(0.0, 0.8, sum.y))), fresh);
      }`}),a=new ke(new Je(2,2),o),l=new er().add(a);a.frustumCulled=!1;let c=[[1,.62,0],[-1.2,.34,1],[-.8,.14,2],[-.6,.042,3]],u=[[-1,-1],[1,-1],[1,1],[-1,1]],h=new Rt,d=p=>new ze(c.flatMap(x=>u.flatMap(v=>p(x,v))),3);h.setAttribute("position",d((p,[x,v])=>[x,v,0])).setAttribute("spot",d(p=>[...p])).setIndex(c.flatMap((p,x)=>[0,1,2,0,2,3].map(v=>x*4+v)));let f={left:{value:i.texture},at:{value:new Ae},wide:{value:16/9},colour:{value:new Ee},strength:{value:0}},m=new ke(h,new Le({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:f,blending:In,blendSrc:Gu,blendDst:Hn,vertexShader:`attribute vec3 spot; uniform vec2 at; uniform float wide; varying vec2 p; varying float kind;
      void main() { p = position.xy; kind = spot.z; vec2 q = spot.x > 0.0 ? at : clamp(at, -1.0, 1.0); gl_Position = vec4(q * spot.x + p * spot.y * vec2(1.0 / wide, 1.0), 0.0, 1.0); }`,fragmentShader:`uniform sampler2D left; uniform vec3 colour; uniform float strength; varying vec2 p; varying float kind;
      float ray(float across, float along, float to) { return exp(-across * across * 1600.0 / (0.35 + along)) * pow(max(0.0, 1.0 - along / to), 1.6); }
      void main() {
        float r = length(p), a = strength * texture2D(left, vec2(0.5)).r; vec3 c;
        if (kind < 0.5) { 
          vec2 q = abs(p), d = abs(vec2(p.x + p.y, p.x - p.y)) * 0.7071;
          float star = ray(q.y, q.x, 0.8) + ray(q.x, q.y, 0.8) + 0.8 * (ray(d.x, d.y, 1.0) + ray(d.y, d.x, 1.0));
          c = colour * (0.55 * pow(max(0.0, 1.0 - r), 2.2) + 0.42 * star) + vec3(0.6) * exp(-r * r * 40.0);
          c = 0.6 * (1.0 - exp(-c / 0.6)); 
        } else { 
          float disc = 1.0 - smoothstep(0.9, 1.0, r); disc *= 0.72 + 0.28 * smoothstep(0.4, 0.95, r);
          c = disc * (kind < 1.5 ? mix(colour, vec3(1.0), 0.4) * 0.16 : kind < 2.5 ? vec3(0.42, 0.62, 1.0) * 0.25 : vec3(1.0, 0.36, 0.34) * 0.36);
        }
        gl_FragColor = vec4(c * a, 1.0);
      }`}));m.frustumCulled=!1,m.renderOrder=100;let y=new O,g=-1;return{object:m,render(p,x,v){x.updateMatrixWorld(),p&&y.copy(p.at).applyMatrix4(x.matrixWorldInverse);let _=!!p&&y.z<0,M=Math.tan(x.fov*Math.PI/360);if(_&&f.at.value.set(y.x/-y.z/M/x.aspect,y.y/-y.z/M),f.strength.value=_?p.strength*(1-vi.smoothstep(Math.max(Math.abs(f.at.value.x),Math.abs(f.at.value.y)),1,1.6)):0,m.visible=f.strength.value>.002,!p||!m.visible){g=-1;return}f.wide.value=x.aspect,f.colour.value.copy(p.colour);let S=y.length(),b=v-g;r.position.copy(x.position),r.up.copy(x.up),r.lookAt(p.at),r.fov=Math.atan(p.radius/S)*360/Math.PI,r.far=S,r.updateProjectionMatrix(),o.uniforms.fresh.value=g<0||b<0||b>30?1:1-Math.exp(-b/hR),g=v;let{autoClear:E}=n,R=n.getClearAlpha();n.autoClear=!1,n.setClearAlpha(0),n.setRenderTarget(t),n.clear();for(let[T,I]of[zv,Zp].entries())t.viewport.set(T*Kl,0,Kl,Kl),n.setRenderTarget(t),r.layers.set(I),n.render(e,r);n.setRenderTarget(i),n.render(l,s),n.setRenderTarget(null),n.autoClear=E,n.setClearAlpha(R)}}}var zv,Zp,uR,hR,Kl,Kp,Gv,jp=Dt(()=>{"use strict";Et();zv=1,Zp=2,uR=.34,hR=3,Kl=24,Kp=12,Gv=n=>n.traverse(e=>{e instanceof ke&&e.material.depthWrite&&!e.userData.thin&&e.layers.enable(zv)})});function Xv(n,e,t,i,r=1,s=0){let o=((n-Jp(t,r,s)+e/2)%e+e)%e-e/2,a=e/2-o;return i.came&&a>Wv(t,i.came,r,s)||i.left&&a<=Wv(t,i.left,r,s)?null:o}var Jp,Wv,qv=Dt(()=>{"use strict";Jp=(n,e,t)=>n.moved*e+n.now*t,Wv=(n,e,t=1,i=0)=>Jp(n,t,i)-Jp(e,t,i)});function Kv(n){n.colorSpace=Wt,n.anisotropy=4;let e=Array.from({length:td},(l,c)=>{let u=c>=ed,h=u?td-ed:ed,d=u?c-ed:c,f=.26+.7*((d*.618+.15+.12*Zl(c,2))%1),m=-4900+1900*f*Zl(c,3),y=336-m,[g,p,x,v]=Yv[(c*3+(u?1:0))%Yv.length],_=y*(.035+.19*f*Zl(c,5)**1.6)*(u?1.4:1)*fR;return{x:(d+1.7*Zl(c,1))/h*$v,y:f*y*.268,z:m,wide:_,high:_*v*pR/x,cut:[g/Qh[0],1-(p+v)/Qh[1],x/Qh[0],v/Qh[1]],from:u?.05+.42*Zl(c,7):-1}}).sort((l,c)=>l.z-c.z),t=new ui().copy(new Je(1,1)),i=new un(new Float32Array(td*3),3).setUsage(lo),r=(l,c)=>new un(new Float32Array(e.flatMap(c)),l);t.setAttribute("place",i).setAttribute("cut",r(4,l=>l.cut)).setAttribute("size",r(3,l=>[l.wide,l.high,l.from])),t.instanceCount=td;let s=ir.clone(),o=Ht(16777215),a=new ke(t,new Le({transparent:!0,depthWrite:!1,uniforms:{...Tt(),map:{value:n},air:{value:s},light:{value:o}},vertexShader:`attribute vec3 place, size; attribute vec4 cut; uniform float drama, grey; uniform vec3 sun; varying vec2 vUv, vQ, vSun; varying float vShow, vLow;
      void main() {
        vec4 p = viewMatrix * vec4(place, 1.0); vec3 s = mat3(viewMatrix) * sun; p.xy += position.xy * size.xy;
        vUv = cut.xy + uv * cut.zw; vQ = position.xy; vSun = s.xy / max(-s.z, 0.2) + p.xy / p.z; 
        vShow = size.z < 0.0 ? 1.0 : smoothstep(size.z, size.z + 0.22, max(drama, grey * 0.8)); vLow = 1.0 - smoothstep(0.08, 0.2, place.y / (336.0 - place.z)); gl_Position = projectionMatrix * p;
      }`,fragmentShader:`uniform sampler2D map; uniform vec3 air, light, sun; uniform float drama, glow, noon, grey; varying vec2 vUv, vQ, vSun; varying float vShow, vLow;
      void main() {
        vec4 t = texture2D(map, vUv, 1.0); t.a = mix(t.a, texture2D(map, vUv, 3.0).a, 0.6); float a = smoothstep(0.02, 1.0, t.a) * vShow * ${mR}; 
        if (a < 0.004) discard;
        float day = smoothstep(0.07, 0.24, sun.y), dawn = smoothstep(0.0, 0.7, glow), bright = clamp(smoothstep(0.66, 0.94, t.r) * 0.6 + 0.4 * (vQ.y + 0.45), 0.0, 1.0);
        vec3 lit = mix(mix(air * 1.05 + vec3(0.10, 0.08, 0.16), vec3(1.0, 0.74, 0.74) * (0.35 + 0.65 * light), dawn), vec3(1.0, 1.0, 0.995), day);
        vec3 shade = mix(mix(air * 0.95 + vec3(0.05, 0.03, 0.10), vec3(0.72, 0.47, 0.68) * (0.35 + 0.65 * light), dawn), vec3(0.76, 0.84, 0.94), day);
        shade = mix(shade, vec3(0.56, 0.68, 0.88), noon); bright = mix(bright, smoothstep(-0.35, 0.35, vQ.y + 0.5 * (bright - 0.5)), noon);
        lit = mix(lit, vec3(0.40, 0.23, 0.38), drama * 0.95); shade = mix(shade, vec3(0.15, 0.09, 0.21), drama * 0.95);
        lit = mix(lit, vec3(0.80, 0.83, 0.86) * mix(1.0, 0.8, grey), grey); shade = mix(shade, vec3(0.52, 0.57, 0.65) * mix(1.0, 0.8, grey), grey);
        vec3 c = mix(shade, lit, bright);
        float near = exp(-dot(vSun, vSun) * 5.0), rim = (1.0 - smoothstep(0.5, 1.0, t.a)) * smoothstep(0.1, 0.8, dot(normalize(vQ + 1e-4), normalize(vSun + 1e-4)));
        c += mix(vec3(1.0, 0.62, 0.25), vec3(1.0, 0.36, 0.14), drama) * rim * glow * (0.08 + 0.75 * near) + mix(vec3(0.30, 0.15, 0.04), vec3(0.42, 0.10, 0.03), drama) * smoothstep(0.1, -0.5, vQ.y) * glow * near; 
        c += vec3(0.46, 0.38, 0.20) * noon * (1.0 - grey) * (1.0 - smoothstep(0.7, 1.0, t.a)) * smoothstep(0.0, 0.8, dot(normalize(vQ + 1e-4), normalize(vSun + 1e-4))); 
        gl_FragColor = vec4(mix(c, air, 0.3 * vLow), a);
      }`}));return a.frustumCulled=!1,a.renderOrder=-8.8,a.layers.enable(Zp),{object:a,air:s,light:o,render(l,c){e.forEach((u,h)=>{let d=Xv(u.x,$v,l,c,1,dR);i.setXYZ(h,d??1e6,u.y,u.z)}),i.needsUpdate=!0}}}var Qh,Yv,$v,ed,td,dR,fR,pR,mR,Zl,Zv=Dt(()=>{"use strict";Et();jp();qv();zn();_i();Qh=[2048,230],Yv=[[36,10,262,146],[734,20,278,148],[1040,102,212,122],[1778,76,246,142]],$v=6800,ed=6,td=15,dR=.35,fR=1.5,pR=.6,mR=.8,Zl=(n,e)=>{let t=Math.sin(n*127.1+e*311.7+9.4)*43758.5453;return t-Math.floor(t)}});function gR(n,e){let t=n.length,i=(o,a)=>{let l=(o[0]-a[0])**2+(o[1]-a[1])**2;return l?l*Math.log(l):0},r=Array.from({length:t+3},(o,a)=>a<t?[...n.map(l=>i(n[a],l)),1,...n[a],...e[a]]:[...n.map(l=>[1,...l][a-t]),0,0,0,0,0]);for(let o=0;o<t+3;o++){let a=r.reduce((l,c,u)=>u>=o&&Math.abs(c[o])>Math.abs(r[l][o])?u:l,o);[r[o],r[a]]=[r[a],r[o]],r.forEach((l,c)=>{if(c===o)return;let u=l[o]/r[o][o];if(u)for(let h=o;h<t+5;h++)l[h]-=u*r[o][h]})}let s=r.map((o,a)=>[o[t+3]/o[a],o[t+4]/o[a]]);return o=>{let a=[...n.map(l=>i(o,l)),1,...o];return[0,1].map(l=>a.reduce((c,u,h)=>c+u*s[h][l],0))}}function jl({middle:n,turn:e,scale:t}){let i=Math.cos(e)*t/100,r=Math.sin(e)*t/100;return([s,o])=>{let a=s-n[0],l=n[1]-o;return[a*i-l*r,a*r+l*i]}}function Jl(n,e,t,i){let r=n.clone(),{uv:s}=r.attributes,o=jl(i),a=gR(t.from,t.to),l=[];for(let c=0;c<s.count;c++){let u=a([s.getX(c)*e.width,s.getY(c)*e.height]);l.push(...o(u),u[0]/e.width,u[1]/e.height)}return r.setAttribute("other",new ze(l,4))}var jv=Dt(()=>{"use strict";Et()});function xR(n,e){return Array.from({length:n.blades},(t,i)=>{let r=new wi(n.radius,.35,n.wide,6,1,1).translate(n.radius/2,0,0),s=r.attributes.position;for(let o=0;o<s.count;o++){let a=s.getX(o)/n.radius;r.attributes.uv.setXY(o,n.from[0]+(n.to[0]-n.from[0])*a,n.from[1]+(n.to[1]-n.from[1])*a),s.setZ(o,s.getZ(o)*(a<.1?.5:1)),s.setY(o,s.getY(o)+a*a*n.radius*.06)}return r.computeVertexNormals(),e_(r.rotateY(i/n.blades*Math.PI*2).translate(e.x,e.y,e.z),e,1)})}function nd(n,e,t,...i){n.updateMatrixWorld(!0);let r=[],s={body:0,tail:2,gun:3};n.traverse(c=>{if(!(c instanceof ke))return;let u=c.geometry.clone().applyMatrix4(c.matrixWorld).scale(e,e,e);r.push(e_(u,c.getWorldPosition(new O).multiplyScalar(e),s[c.name]))});let[o,a]=t.middle,l=({at:c,z:u=0})=>new O((c[0]-o)*t.width/100*e,(a-c[1])*t.height/100*e,u);return Gn([...r,...i.flatMap(c=>xR(c,l(c)))])}function id(n,e,t,i=1,r=[0,0,0],s=[],o,a=0){for(let p of[...e,...o??[]])p.colorSpace=Wt,p.flipY=!1,p.anisotropy=8,p.needsUpdate=!0;let l={air:{value:ir.clone()},light:{value:Ht(16777215)},dim:{value:0},before:{value:e[0]},after:{value:e[1]},before2:{value:o?.[0]??null},after2:{value:o?.[1]??null},changed:{value:0},eye:{value:new O(...r)},rim:{value:0},warm:{value:0}},c=n.clone();if(t){c.rotateY(Math.PI);let p=c.attributes.hinge;for(let x=0;x<p.count;x++)p.setXYZW(x,-p.getX(x),p.getY(x),-p.getZ(x),p.getW(x))}let u=new Ct(c,new Le({uniforms:{...Tt(),...l},defines:{...o&&{BENT:1},...a&&{AFLOAT:a.toFixed(2)}},vertexShader:`${Es} attribute vec4 hinge;
      #ifdef BENT
      attribute vec4 other; varying vec4 vOther;
      #endif
      #ifdef AFLOAT
      uniform vec3 air, light; varying vec3 vSea, vShade; ${Kh}
      #endif
      uniform float clock; varying vec3 vN, vW, vState; varying vec2 vUv; varying float vH, vBlade;
      vec2 spin(vec2 v, float a) { float s = sin(a), c = cos(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }
      vec3 part(vec3 v, float aim) {
        if (hinge.w > 0.5 && hinge.w < 1.5) { v.xz = spin(v.xz, clock * 17.0); v.yz = spin(v.yz, 0.13); } 
        else if (hinge.w > 1.5 && hinge.w < 2.5) v.xy = spin(v.xy, clock * 23.0);
        else if (hinge.w > 3.5) v.xz = spin(v.xz, aim);
        else if (hinge.w > 2.5) v.xy = spin(v.xy, aim);
        return v;
      }
      void main() {
        mat4 m = modelMatrix * instanceMatrix; vec3 mid = m[3].xyz, to = cameraPosition - mid;
        float away = atan(to.x, to.z) - atan(m[2].x, m[2].z), over = away - clamp(away, -${Qv.toFixed(2)}, ${Qv.toFixed(2)});
        vec3 own = position;
        #ifdef BENT
        own.xy = mix(own.xy, other.xy, instanceColor.b); vOther = vec4(other.zw, instanceColor.b, 0.0);
        #endif
        vec3 w = mat3(m) * (part(own - hinge.xyz, instanceColor.b) + hinge.xyz), n = mat3(m) * part(normal, instanceColor.b);
        w.zx = spin(w.zx, over); n.zx = spin(n.zx, over); w += mid;
        vec4 p = viewMatrix * vec4(w, 1.0);
        vN = n; vW = w; vState = instanceColor; vUv = uv; vBlade = hinge.w == 1.0 ? 1.0 : 0.0; vH = haze(-p.z); gl_Position = projectionMatrix * p;
        #ifdef AFLOAT
        vSea = seaAt(air, mix(light * vec3(0.93, 0.98, 1.0), air, 0.35), -p.z - 336.0); vH *= mix(0.72, AFLOAT, noon);
        vShade = mix(vec3(1.0), vec3(0.42, 0.40, 0.56), max(glow, drama) * (1.0 - noon));
        #endif
      }`,fragmentShader:`uniform sampler2D before, after, before2, after2;
      #ifdef BENT
      varying vec4 vOther;
      #endif
      uniform vec3 air, light, eye; uniform float changed, dim;
      #ifdef AFLOAT
      varying vec3 vSea, vShade;
      #endif
      varying vec3 vN, vW, vState; varying vec2 vUv; varying float vH, vBlade; ${Qp}
      void main() {
        
        vec3 a = texture2D(before, vUv).rgb, b = texture2D(after, vUv).rgb;
        #ifdef BENT
        float across = 0.5 * smoothstep(0.3, 0.5, vOther.z); a = mix(a, texture2D(before2, vOther.xy).rgb, across); b = mix(b, texture2D(after2, vOther.xy).rgb, across); 
        #endif
        float way = vUv.x * 0.75 + texture2D(grain, vUv * vec2(1.7, 1.0)).r * 0.5, at = changed * 1.5 - 0.1, iris = 1.0 - smoothstep(0.85, 1.0, length((vUv - eye.xy) * vec2(1.0, 0.5625)) / max(eye.z, 1e-4)), k = max(smoothstep(at + 0.02, at - 0.02, way), iris * step(0.001, changed)), seam = smoothstep(0.09, 0.0, abs(way - at)) * step(0.001, changed) * step(changed, 0.999);
        vec3 c = mix(a, b, k);
        float lamp = max((1.0 - k) * smoothstep(0.14, 0.32, min(a.g, a.b) - a.r), k * smoothstep(0.22, 0.5, b.r - max(b.g, b.b) * 1.1));
        lamp = max(lamp, iris * smoothstep(0.1, 0.35, max(c.r, c.g) - c.b));
        vec3 d = lit(c, normalize(vN), vW, light);
        c = mix(d, c * 1.15, lamp * (1.0 - vBlade)) + vec3(1.0, 0.22, 0.12) * seam;
        c = mix(c, vec3(1.0, 0.25, 0.15) * (0.45 + 1.3 * dot(c, vec3(0.34))), vState.g * ${s.length?"0.2":"0.75"}); 
        vec3 into = air;
        #ifdef AFLOAT
        into = vSea; c *= vShade;
        #endif
        gl_FragColor = vec4(mix(mix(c, vec3(1.0), vState.r * 0.85), into, max(vH, dim)), 1.0);
      }`}),i);u.setColorAt(0,new Ee(0,0,0)),u.frustumCulled=!1,u.count=0;let h=new Ct(new Je(2,2),new Le({transparent:!0,depthWrite:!1,blending:In,blendSrc:Hn,blendDst:Yn,vertexShader:"varying vec2 q; varying float on; void main() { q = position.xy; on = instanceColor.g; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); gl_Position.z -= 0.03 * gl_Position.w; }",fragmentShader:"varying vec2 q; varying float on; void main() { float r = length(q), heart = smoothstep(0.24, 0.12, r) + smoothstep(0.075, 0.03, min(abs(q.x), abs(q.y)) / max(0.05, 1.0 - r)) * smoothstep(1.0, 0.6, r), a = max(0.0, 1.0 - r); a *= a; heart = min(heart, 1.0); gl_FragColor = vec4(mix(vec3(1.0, 0.72, 0.16) * a * 1.5, vec3(1.0, 0.97, 0.78), heart), max(heart, a * 0.8)) * on; }"}),Math.max(1,i*s.length)),d=new O,f=new Ne;h.setColorAt(0,new Ee(0,0,0)),h.frustumCulled=!1,h.count=0,h.renderOrder=8;let m=new Ee,y=0,g=0;return{object:new tt().add(u,...s.length?[h]:[]),draw(){},dim:l.dim,air:l.air.value,light:l.light.value,changed:l.changed,rim:l.rim,warm:l.warm,start(){y=g=0},put(p,x=0,v=0,_=0){if(y!==i&&(u.setMatrixAt(y,p),u.setColorAt(y++,m.setRGB(x,v,_)),v))for(let{at:[M,S],size:b,to:E,hinge:R}of s){let T=E?M+(E[0]-M)*_:M,I=E?S+(E[1]-S)*_:S,[L,H]=R??[T,I],C=Math.cos(_),Z=Math.sin(_),B=b*(.7+.3*v);d.set(L+(T-L)*C-(I-H)*Z,H+(T-L)*Z+(I-H)*C,0).applyMatrix4(p),h.setMatrixAt(g,f.makeScale(B,B,1).setPosition(d.x,d.y,d.z)),h.setColorAt(g++,m.setRGB(0,v,0))}},done(){u.count=y,u.visible=y>0,u.instanceMatrix.needsUpdate=u.instanceColor.needsUpdate=!0,h.count=g,h.visible=g>0,h.instanceMatrix.needsUpdate=h.instanceColor.needsUpdate=!0}}}var Jv,Qp,Qv,e_,rd=Dt(()=>{"use strict";Et();Xr();zn();_i();Jv=n=>`vec3(${n.map(e=>e.toFixed(3)).join(",")})`,Qp=`uniform sampler2D grain; uniform float glow, rim, warm; uniform vec3 signs; uniform vec4 lamps[${$n}]; uniform vec3 hues[${$n}];
  vec3 lit(vec3 c, vec3 n, vec3 w, vec3 light) {
    float edge = 1.0 - max(dot(n, normalize(cameraPosition - w)), 0.0), up = dot(n, normalize(vec3(-0.35, 0.8, 0.5)));
    vec3 d = c * light * mix(0.66, 1.3, smoothstep(-0.7, 0.95, up)), sun = ${Jv(hn.metal.rim)} * clamp(glow * 1.6, 0.0, 1.0);
    d += (c * 0.8 + 0.16) * sun * smoothstep(0.3, 0.85, edge) * smoothstep(-0.1, 0.7, dot(n, normalize(${Jv(hn.metal.from)})));
    d += rim * vec3(1.0, 0.62, 0.32) * clamp(glow * 1.6 + warm, 0.0, 1.0) * smoothstep(0.5, 0.8, edge) * smoothstep(-0.25, 0.35, dot(n, normalize(vec3(0.55, 0.75, 0.0)))); 
    d += rim * signs * smoothstep(0.55, 0.85, edge);
    d += light * vec3(0.3, 0.36, 0.46) * smoothstep(0.35, 0.95, edge) * smoothstep(-0.2, 0.7, n.y); 
    for (int i = 0; i < ${$n}; i++) { vec3 to = lamps[i].xyz - w; d += hues[i] * lamps[i].w / (1.0 + dot(to, to) * 0.0011) * (c * 0.9 + 0.08) * smoothstep(-0.25, 0.9, dot(n, normalize(to))); }
    return d;
  }`,Qv=.5,e_=(n,e,t)=>n.setAttribute("hinge",new ze(Array.from({length:n.attributes.position.count},()=>[e.x,e.y,e.z,t]).flat(),4))});function yR(){let n=new Je(9,3.6,6,1).translate(4.5,0,0).scale(sd,sd,sd),e=new Ct(n,new Le({transparent:!0,depthWrite:!1,side:_n,uniforms:Tt(),vertexShader:"varying vec2 q; varying float own; void main() { q = uv; own = instanceMatrix[3].x * 0.7 + instanceMatrix[3].y; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float clock; varying vec2 q; varying float own;
      void main() { float long1 = 0.8 + 0.2 * sin(clock * 47.0 + own), x = q.x / long1, y = abs(q.y - 0.5) * 2.0, a = smoothstep(1.0, 0.25, y / max(0.02, 1.0 - x)) * smoothstep(1.0, 0.5, x);
        gl_FragColor = vec4(mix(vec3(1.0, 0.93, 0.72), vec3(1.0, 0.45, 0.10), smoothstep(0.0, 0.55, x + y * 0.4)), a * 0.95); }`}),em);return e.frustumCulled=!1,e.count=0,e}async function ER({model:n,picture:e}){let[t,i,r,...s]=await Promise.all([n("fighter.glb"),n("fighter-top.glb"),n("fighter-belly.glb"),...["friendly","taken","top-friendly","top-taken","belly-taken"].map(R=>e(`fighter-${R}.webp`))]),[o,a,l,c,u]=s,h=(R,T)=>nd(R,T.scale,{...yr,middle:[T.middle[0]/yr.width,T.middle[1]/yr.height]}).rotateZ(T.turn),d=h(t,yi),f=R=>({from:R.to,to:R.from}),m=[o,a],y=[l,c],g=[u,u],p=[[Jl(d,yr,n_,Ms),yi,Ms,m,y],[Jl(h(i,Ms),yr,f(n_),yi),Ms,yi,y,m],[Jl(d,yr,vR,Ss),yi,Ss,m,g],[Jl(h(r,Ss),yr,_R,yi),Ss,yi,g,m]],x=R=>{let[T,I]=R.flame.map(jl(R));return{x:T[0],y:T[1],turn:Math.atan2(T[1]-I[1],T[0]-I[0])}},[v,_,M]=[yi,Ms,Ss].map(x),S=R=>{let T=p.map(([J,P,k,W,K])=>{let V=jl(P),U=jl(k),X=[P.eye,...P.guns].map((F,j)=>({at:V(F),to:U([k.eye,...k.guns][j]),size:j?5:7}));return id(J,W,!1,em,[P.eye[0]/yr.width,P.eye[1]/yr.height,42/yr.width],X,K)}),I=yR(),L=new Ne,{dim:H,air:C,light:Z,changed:B}=T[0];B.value=R;let D=0;return{object:new tt().add(...T.map(J=>J.object),I),draw(){},dim:H,air:C,light:Z,changed:B,start(){for(let J of T)J.start();D=0},put(J,P,k,W=0){let K=Math.abs(W),V=(W<0?2:0)+(K<.5?0:1),U=W<0?M:_;T[V].put(J,P,k,K<.5?K:1-K);let X=(F,j)=>F+(j-F)*K;D<em&&I.setMatrixAt(D++,L.makeRotationZ(X(v.turn,U.turn)).setPosition(X(v.x,U.x),X(v.y,U.y),-1.5*sd).premultiply(J))},done(){for(let J of T)J.dim.value=H.value,J.air.copy(C),J.light.copy(Z),J.changed.value=B.value,J.rim.value=.9,J.done();I.count=D,I.visible=D>0,I.instanceMatrix.needsUpdate=!0}}},b=S(0),E={shape:S(1),...o_};return{shapes:{friendly:{shape:S(0),...i_},turning:{shape:b,...i_},hostile:E,scout:E},changed:b.changed}}var od,em,sd,t_,yr,yi,Ms,Ss,tm,n_,r_,vR,_R,s_,o_,i_,bR,a_,l_=Dt(()=>{"use strict";Et();jv();rd();zn();od=3.3,em=24,sd=od/4.3,t_=(n,e)=>Math.max(-e,Math.min(e,n)),yr={width:1024,height:576},yi={middle:[520,300],turn:0,scale:od,eye:[413,316],guns:[[212,370],[482,500]],flame:[[757,267],[560,307]]},Ms={middle:[540,300],turn:-.2,scale:od,eye:[452,385],guns:[[297,420],[563,530]],flame:[[722,200],[600,440]]},Ss={middle:[560,290],turn:.55,scale:od*.88,eye:[405,165],guns:[[218,226],[588,309]],flame:[[822,400],[600,312]]},tm=n=>({from:n.map(e=>e[0]),to:n.map(e=>e[1])}),n_=tm([[yi.eye,Ms.eye],[yi.guns[0],Ms.guns[0]],[yi.guns[1],Ms.guns[1]],[[330,320],[365,300]],[[600,440],[632,405]],[[385,228],[410,308]],[[497,272],[543,375]],[[428,416],[470,445]],[[365,382],[405,405]],[[503,360],[532,422]],[[545,150],[548,102]],[[688,188],[682,165]],[[575,177],[585,188]],[[555,385],[575,395]],[[610,280],[630,290]],[[318,167],[275,123]],[[248,197],[222,180]],[[378,235],[390,243]],[[740,485],[790,482]],[[797,455],[827,422]],[[720,315],[745,262]],[[625,345],[690,360]],[[440,174],[428,137]],[[578,52],[498,12]],[[565,140],[490,118]],[[816,160],[816,190]],[[680,268],[690,242]],[[768,275],[750,232]]]),r_=[[yi.eye,Ss.eye],[yi.guns[0],Ss.guns[0]],[yi.guns[1],Ss.guns[1]],[[330,320],[320,290]],[[600,440],[675,345]],[[385,228],[372,128]],[[497,272],[467,83]],[[505,350],[500,160]],[[428,416],[400,222]],[[365,382],[350,215]],[[545,150],[535,95]],[[688,188],[620,165]],[[560,330],[560,300]],[[600,400],[610,420]],[[740,485],[835,95]],[[797,455],[887,148]],[[720,315],[735,300]],[[625,345],[655,170]],[[578,52],[575,80]],[[816,160],[828,235]],[[768,275],[835,408]]],vR=tm([...r_,[[318,167],[534,118]],[[248,197],[563,136]],[[378,235],[385,118]]]),_R=tm([...r_.map(([n,e])=>[e,n]),[[345,515],[458,425]],[[300,490],[440,430]],[[260,415],[418,415]],[[410,390],[475,400]]]),s_=n=>Math.sign(n)*vi.smoothstep(Math.abs(n),.12,.9),o_={roll:({vx:n,dive:e,tick:t,e:i})=>t_(e*.1,.12)-t_(Math.max(0,n)*.1,.2)+.03*Math.sin(t*.07+i*2),turn:({tick:n,e})=>.06*Math.sin(n*.03+e),aim:({dive:n})=>s_(n)},i_={...o_,aim:({dive:n})=>Math.max(0,s_(n))};a_=n=>bR??=ER(n)});var c_,u_,h_=Dt(()=>{"use strict";c_={round:38,sail:50,curved:46,slab:40,tall:30,saucer:56,arch:62,stalk:60},u_=[15987958,15327161,11855082]});function ec(n,e,t,i,r,s){let o=new Rt,a=(l,c)=>new ze(l,c);return o.setAttribute("position",a(n.flat(),3)).setAttribute("normal",a(e.flat(),3)).setAttribute("lift",a(t,1)).setAttribute("cell",a(i,2)).setAttribute("skin",a(n.map(()=>r),1)),s?o.setIndex(s).toNonIndexed():o}function Yr(n,e,t=0,i=0){let r=n.index?n.toNonIndexed():n,s=r.attributes.position.count,o=r.attributes.uv;return r.setAttribute("lift",new ze(new Array(s).fill(t),1)).setAttribute("skin",new ze(new Array(s).fill(e),1)),r.setAttribute("cell",new ze(Array.from({length:s},(a,l)=>i?[o.getX(l)*i,o.getY(l)]:[0,0]).flat(),2)),r.deleteAttribute("uv"),r}function Ql(n,e,t,i=1){let r=n.map(([s,o,a])=>new Ae(s,o+a*v_));return ec(n.map(([s,o])=>[s,o,e]),n.map(()=>[0,0,Math.sign(e)]),n.map(s=>s[2]),n.flatMap(([s])=>[s/i,0]),t,El.triangulateShape(r,[]).flat())}function im(n,e,t){let i=[Ql(n,e/2,br),Ql(n,-e/2,br)];return n.forEach((r,s)=>{let o=n[(s+1)%n.length],a=o[1]-r[1]+(o[2]-r[2])*v_,l=o[0]-r[0],c=Math.hypot(l,a)||1,u=[a/c,-l/c,0],h=Math.abs(l)<.01&&Math.abs(o[2]-r[2])===1,d=Math.round(e/t);i.push(ec([[r[0],r[1],e/2],[o[0],o[1],e/2],[o[0],o[1],-e/2],[r[0],r[1],-e/2]],[u,u,u,u],[r[2],o[2],o[2],r[2]],[0,0,0,0,d,0,d,0],h?ad:br,[0,1,2,0,2,3]))}),i}function p_(n,e){let t=Math.round(n/12);return[...im(f_(n),e,12),Ql(f_(n).map(([i,r,s])=>[i*.97,r,s]),e/2+.4,ad,n*.97/t),Yr(new wi(5,1,9).translate(n/2+1,.5,0),br,0),...__(n/2+1.5),...tc(-n/5,0),fo(7,4,5,n/5,2,4)]}function y_(n,e){let i=Array.from({length:33},(s,o)=>{let a=o/32*Math.PI*2;return[Math.sin(a),Math.cos(a)]});return i.slice(0,32).map(([s,o],a)=>{let[l,c]=i[a+1],u=[[s,0,o],[l,0,c],[l,0,c],[s,0,o]];return ec([[s*n,0,o*n],[l*n,0,c*n],[l*n,0,c*n],[s*n,0,o*n]],u,[0,0,1,1],new Array(8).fill(0),e,[0,1,2,0,2,3])})}function m_(n){return[...y_(n,MR),Yr(new li(n+.8,n+.8,7,32).translate(0,0,0),br,1),...tc(-4,0),fo(8,4,5,n*.45,5,3),fo(1.6,9,1.6,-n*.8,6,6),fo(12,1.6,1.6,-n*.8-6,11,6)]}function g_(n,e){let i=[],r=[],s=[];for(let o=0;o<=10;o++){let a=o/10,l=2+40*(1-a)**2.1,c=n+3+16*(1-a)**2;i.push([-l,0,c],[l,0,c]),r.push(a*1.08,a*1.08),o&&s.push(2*o-2,2*o-1,2*o+1,2*o-2,2*o+1,2*o)}return ec(i,i.map(()=>[0,.25,.97]),r,i.flatMap(()=>[0,0]),SR,s).rotateY(e)}function nm(n,e,t=0){let i=r=>new eo(r.map(([s,o])=>new Ae(s*n,e+o*n)),32);return[Yr(i([[.45,.02],[.8,.12],[1,.24]]),br,t),Yr(i([[1,.24],[.97,.42]]),d_,t,18),Yr(i([[.97,.42],[.94,.45]]),br,t),Yr(i([[.94,.45],[.6,.6]]),d_,t,18),Yr(i([[.6,.6],[.55,.62],[0,.63]]),br,t)]}function TR(){let t=(r,s)=>b_(12,o=>{let a=o*2-1;return[-37+26*(1-Math.sqrt(1-a*a*.98))+s,0,1-o*r-(1-r)/2]}),i=(r,s=1)=>[[37-r,0,(1-s)/2],[37-r,0,1-(1-s)/2],...t(s,r)];return[...im(i(0),46,12),Ql(i(3,.96),46/2+.4,ad,12),...__(74/2+1.5),...tc(6,0)]}function wR(){let i=s=>b_(8,o=>[8+Math.cos(o*Math.PI/2)*(34-s),-34+Math.sin(o*Math.PI/2)*(34-s),1]),r=s=>[[-42+s,0,0],[42-s,0,0],...i(s),[-42+s,-s,1]];return[...im(r(0),44,12),Ql(r(3),44/2+.4,ad,13),...nm(30,-62,1).map(s=>s.translate(84/2+4,0,14)),...tc(-24,0),fo(7,4,5,0,2,4)]}async function M_(n){let[e,t,i]=await Promise.all([n("tex-facade-blue.webp"),n("tex-facade-orange.webp"),n("tex-concrete.webp")]);for(let r of[e,t,i])r.colorSpace=Wt,r.wrapS=r.wrapT=fi,r.anisotropy=4;return{blueWall:{value:e},orangeWall:{value:t},bareWall:{value:i}}}function S_(n,e){return Object.keys(c_).map(t=>{let i=n.filter(a=>a.kind===t),r=new ui().copy(Gn(AR[t]())),s=(a,l)=>new un(new Float32Array(i.flatMap(l)),a);r.setAttribute("place",s(4,(a,l)=>[a.x,.06+.8*(l*.618%1),a.z,a.turn])).setAttribute("size",s(3,a=>[a.high,a.scale,a.orange?1:0])).setAttribute("tint",s(3,a=>{let l=Ht(u_[a.tint]);return[l.r,l.g,l.b]})),r.instanceCount=i.length;let o=new ke(r,e);return o.frustumCulled=!1,o})}var br,ad,MR,x_,d_,SR,v_,fo,f_,tc,__,b_,AR,RR,E_,rm=Dt(()=>{"use strict";Et();Xr();_i();h_();br=0,ad=1,MR=2,x_=3,d_=4,SR=5,v_=140;fo=(n,e,t,i,r,s,o=x_,a=1)=>Yr(new wi(n,e,t).translate(i,r,s),o,a);f_=n=>[[-n/2,0,0],[n/2,0,0],[n/2,0,1],[-n/2,0,1]],tc=(n,e)=>[fo(1.6,22,1.6,n,11,e),fo(1.6,18,1.6,n+5,9,e)];__=n=>[-5,5].map(e=>ec([[n,0,e],[n,0,-e],[n,0,-e],[n,0,e]],[0,1,2,3].map(()=>[.6,0,.8*Math.sign(e)]),[0,0,1,1],new Array(8).fill(0),x_,[0,1,2,0,2,3])).slice(0,1);b_=(n,e)=>Array.from({length:n+1},(t,i)=>e(i/n));AR={round:()=>m_(34),sail:()=>[...m_(34),g_(34,0),g_(34,Math.PI/2)],curved:TR,slab:()=>p_(66,44),tall:()=>p_(44,38),saucer:()=>[Yr(new li(24,34,9,32).translate(0,4.5,0),br),...nm(50,4)],arch:wR,stalk:()=>[...y_(7,br),...nm(56,0,1),...tc(-3,0).map(n=>n.translate(0,34,0))]},RR=`vec3 sunlit(vec3 c, vec3 n) {
    float lit = max(smoothstep(-0.5, 0.7, n.x), smoothstep(0.5, 0.9, n.y)); return c * mix(vec3(0.60, 0.70, 0.92), vec3(1.20, 1.11, 0.94), lit) * mix(1.0, 0.86, smoothstep(0.1, 0.9, -n.x));
  }`,E_=`uniform float grey, worn; uniform sampler2D grain, blueWall, orangeWall, bareWall; varying vec3 vT; varying vec2 vC; varying vec3 vY; varying float vS; flat varying float vB, vO; ${RR}
      float home = 0.0; 
      vec3 overcast(vec3 c, vec3 n) { return c * mix(1.0, 0.66, smoothstep(0.74, 1.0, grey)) * mix(vec3(0.62, 0.68, 0.79), vec3(0.93, 0.95, 0.99), clamp(0.55 + 0.45 * n.y + 0.16 * n.x + 0.10 * n.z, 0.0, 1.0)); } 
      float inside(float v, float lo, float hi) { float f = fract(v), e = fwidth(v) * 0.7; return smoothstep(lo - e, lo + e, f) * (1.0 - smoothstep(hi - e, hi + e, f)); }
      
      vec3 aged(vec3 n) {
        bool ring = vS > 3.5 && vS < 4.5, band = vS > 1.5 && vS < 2.5, walls = vS > 0.5 && vS < 2.5; float top = smoothstep(0.5, 0.9, n.y), around = atan(n.x, n.z);
        float along = band || !walls ? around * 40.0 : vC.x * 12.0, dirt = texture2D(grain, vec2(along * 0.021 + vB * 7.0, vY.y * 0.0016)).r, spots = texture2D(grain, vec2(along, vY.y) * 0.011 + vB).r;
        vec3 c = mix(vec3(0.86, 0.885, 0.90), vec3(0.93, 0.945, 0.95), top) * (0.90 + 0.18 * spots) * mix(1.0, smoothstep(0.35, 0.95, texture2D(bareWall, vec2(along / 52.0 + vB * 7.0, -vY.y / 90.0)).g) * 1.04, 1.0 - top); if (vS > 2.5 && vS < 3.5) c *= 0.66;
        c *= 1.0 - 0.42 * smoothstep(0.50, 0.78, dirt) * (0.35 + 0.65 * exp(-vY.y / 70.0)) * (1.0 - top);
        if (ring) { float rib = inside(vC.x, 0.06, 0.94); vec3 dome = mix(vec3(0.72, 0.20, 0.03), vec3(1.0, 0.55, 0.16), smoothstep(0.1, 1.0, n.y * 0.6 + 0.5 * vC.y + 0.4 * n.x)); home = rib; return mix(vec3(0.60, 0.62, 0.64), dome, rib); }
        if (!walls) return c;
        vec2 at = vec2((band ? around * 3.8197 : vC.x * 1.5) + floor(vB * 57.0), (6.0 - vY.y) / 17.0 + floor(vB * 23.0)) / vec2(8.0, 4.0);
        vec3 drawn = vO > 0.5 ? texture2D(orangeWall, at).rgb : texture2D(blueWall, at).rgb; float front = step(6.0, vY.y) * step(8.0, vY.x);
        home = front * smoothstep(0.12, 0.45, drawn.r - drawn.b); if (vO > 0.5) drawn = mix(drawn, min(drawn * vec3(1.20, 1.14, 1.0) + vec3(0.14, 0.03, 0.0), 1.0), home); 
        else { drawn = mix(drawn, vec3(0.10, 0.12, 0.27) + 0.10 * drawn, smoothstep(0.02, 0.16, drawn.r - drawn.b)) + vec3(0.03, 0.05, 0.05) * front; home = 0.0; } 
        return mix(c, drawn, front);
      }
      vec3 facade(vec3 n) {
        float side = smoothstep(0.15, 0.75, n.x), top = smoothstep(0.5, 0.9, n.y), light = mix(mix(0.74, 0.97, side), 1.04, top) - 0.10 * smoothstep(0.2, 0.9, -n.x);
        vec3 c = (vS > 2.5 ? vT : vB > 0.8 ? vec3(0.62, 0.75, 0.95) : vec3(0.96, 0.97, 1.0)) * light, glass = mix(vec3(0.27, 0.30, 0.56), vec3(0.45, 0.49, 0.83), max(side, smoothstep(20.0, 210.0, vY.x) * 0.45)) * (0.92 + 0.2 * light);
        float window = 0.0;
        if (vS > 0.5 && vS < 1.5) window = inside(vC.x, 0.13, 0.87) * inside(vY.y / 13.0, 0.28, 0.92);
        else if (vS > 1.5 && vS < 2.5) window = inside(vY.y / 13.0, 0.36, 1.05);
        else if (vS > 2.5 && vS < 3.5) c = vec3(0.60, 0.62, 0.66) * light;
        else if (vS > 4.5) c = vec3(0.97) * mix(light, 1.0, 0.6);
        else if (vS > 3.5) window = inside(vC.x, 0.08, 0.92) * smoothstep(0.04, 0.12, vC.y) * (1.0 - smoothstep(0.88, 0.96, vC.y));
        window *= step(4.0, vY.y + step(3.5, vS) * 1000.0) * step(6.0, vY.x);
        
        bool ring = vS > 3.5, flat1 = vS < 1.5; vec2 part = vec2(4.0, flat1 ? max(vY.x + vY.y - 13.0, 5.0) : vY.x + vY.y); 
        float e = max(fwidth(vY.y) * 0.7, 0.001), sheet = vO < 0.5 || vS < 0.5 ? 0.0 : flat1 ? smoothstep(part.x - e, part.x + e, vY.y) * (1.0 - smoothstep(part.y - e, part.y + e, vY.y)) : window;
        if (vO > 0.5) window = 0.0;
        if (sheet > 0.0) {
          float pane = ring || flat1 ? vC.x : atan(n.x, n.z) * 3.2, down = ring ? vC.y : (vY.y - part.x) / (part.y - part.x);
          float frame = ring ? 1.0 : inside(pane, 0.05, 0.95) * (flat1 && (vY.y - part.x < 2.5 || part.y - vY.y < 2.5) ? 0.0 : 1.0);
          float floors = !flat1 ? 1.0 : inside(vY.y / 13.0, 0.13, 0.95), room = 0.5 + 0.5 * sin(floor(pane) * 2.4 + floor(vY.y / 13.0) * 3.7 + vB * 40.0);
          vec3 neon = mix(vec3(0.98, 0.35, 0.05), vec3(1.0, 0.53, 0.15), max(side, 0.35 + 0.3 * down)); 
          neon *= (0.90 + 0.10 * floors) * (0.93 + 0.07 * room); 
          neon = mix(neon, vec3(0.84, 0.88, 1.0), 0.5 * smoothstep(0.55, 0.0, down) * (0.5 + 0.5 * smoothstep(0.35, 1.0, 1.0 - abs(n.z)))); 
          float slant = !flat1 ? smoothstep(0.20, 0.0, abs(n.x - 0.45)) : smoothstep(0.34, 0.26, abs(fract(vC.x * 0.16 + vY.y * 0.006 + vB * 3.0) - 0.5) + 0.12);
          neon += vec3(0.30, 0.26, 0.20) * slant * smoothstep(-0.3, 0.4, n.x); 
          glass = mix(vec3(0.98) * light, neon, frame); window = sheet;
        }
        c = mix(c, glass, window) * mix(0.82, 1.0, smoothstep(0.0, 34.0, vY.x));
        vec3 old = worn > 0.0 ? aged(n) : c; c = mix(c, old, worn);
        return mix(mix(sunlit(c, n), overcast(c, n), grey), c * (1.02 + 0.1 * n.x), 0.85 * home); 
      }`});function w_(){let n=new ui().copy(new Je(1,1).translate(0,.5,0)),e=(r,s)=>{let o=Math.sin(r*127.1+s*311.7)*43758.5453;return o-Math.floor(o)};n.setAttribute("drop",new un(new Float32Array(Array.from({length:T_},(r,s)=>[e(s,1),e(s,2),e(s,3),e(s,4)]).flat()),4));let t={...Tt(),now:{value:0},moved:{value:0},roof:{value:new O(1e6,1e6,0)}},i=new ke(n,new Le({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:`attribute vec4 drop; uniform float now, moved; uniform vec3 roof; varying float vA, vY;
      void main() {
        float z = mix(-230.0, 70.0, drop.z), away = (336.0 - z) / 336.0, wide = 420.0 * away, high = 230.0 * away, speed = 6.5 + 2.5 * drop.w, y = high * 0.5 - mod(drop.y * high + now * speed, high), x = mod(drop.x * wide - moved * 0.9 - now * 1.1, wide) - wide * 0.5;
        if (z > roof.z && x > roof.x && x < roof.y) z = 1e5; 
        float len = 13.0 + 11.0 * drop.w; vec2 way = normalize(vec2(-3.4, -speed)); 
        vA = mix(0.24, 0.44, drop.z); vY = position.y;
        gl_Position = projectionMatrix * viewMatrix * vec4(vec3(x, y, z) + vec3(-way * position.y * len + vec2(-way.y, way.x) * position.x * 0.36, 0.0), 1.0);
      }`,fragmentShader:"varying float vA, vY; void main() { gl_FragColor = vec4(0.82, 0.87, 0.93, vA * smoothstep(0.0, 0.25, vY) * smoothstep(1.0, 0.4, vY)); }"}));return i.frustumCulled=!1,i.renderOrder=6,{object:i,roof:t.roof.value,render(r,s,o){n.instanceCount=Math.round(T_*Math.min(1,r)),i.visible=n.instanceCount>0,t.now.value=s%1e5,t.moved.value=o}}}var T_,A_=Dt(()=>{"use strict";Et();zn();T_=700});function C_(n){let e=(E,R)=>{let T=E.index?E.toNonIndexed():E;return T.deleteAttribute("uv"),T.setAttribute("lamp",new ze(new Array(T.attributes.position.count).fill(R),1))},t=(E,R)=>[e(new Cn(E,20,12).scale(1,1,.45).translate(0,0,R),1),e(new to(E*1.12,E*.22,8,24).translate(0,0,R),0)],i=Gn([...[1,-1].map(E=>e(new Cn(4.6,28,9,0,Math.PI*2,0,Math.PI/2-.09).scale(1,E,1).rotateZ(.35),0)),e(new Cn(4.3,28,14),1),...t(2,3.9),...[0,1,2].map(E=>e(new xl(.9,3.4,4).translate(0,5.6,0).rotateZ(E*2.094+.5),0))].map(E=>(E.attributes.normal&&E.boundingBox===null&&E.computeBoundingBox(),E))),r=Gn([e(new Ml(1.9,1),0),...t(.95,1.5)]),s={air:{value:ir.clone()},light:{value:Ht(16777215)},dim:{value:0},rim:{value:1},warm:{value:.6}},o=new Le({uniforms:{...Tt(),...s},side:_n,vertexShader:"attribute float lamp; varying vec3 vN, vW, vO; varying float vLamp; void main() { mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position, 1.0); vN = mat3(m) * normal; vW = w.xyz; vO = position; vLamp = lamp; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 light; uniform float clock; varying vec3 vN, vW, vO; varying float vLamp; ${Qp}
      void main() {
        vec3 n = normalize(vN), e = normalize(cameraPosition - vW); if (dot(n, e) < 0.0) n = -n;
        vec3 metal = lit(vec3(0.13, 0.12, 0.17) * (0.7 + 0.8 * texture2D(grain, vO.xy * 0.05 + vO.z * 0.03).r), n, vW, light);
        metal += vec3(0.75, 0.10, 0.45) * 0.55 * pow(1.0 - max(dot(n, e), 0.0), 2.0); 
        vec3 heart = mix(vec3(0.82, 0.03, 0.26), vec3(1.0, 0.50, 0.62), smoothstep(0.75, 1.0, dot(n, e))) * (0.9 + 0.2 * sin(clock * 17.0));
        gl_FragColor = vec4(mix(metal, heart, vLamp), 1.0);
      }`}),a=new Ct(i,o,n),l=new Ct(r,o,n*3),c=new Ct(new Je(1,1),new Le({transparent:!0,depthWrite:!1,blending:In,blendSrc:Hn,blendDst:Yn,uniforms:{clock:Tt().clock},vertexShader:"varying vec2 q; varying vec3 s; void main() { q = uv; s = instanceColor; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); gl_Position.z -= 0.03 * s.b * gl_Position.w; }",fragmentShader:`uniform float clock; varying vec2 q; varying vec3 s;
      void main() {
        if (s.b < 0.5) { float a = max(0.0, 1.0 - 2.0 * length(q - 0.5)); a *= a; gl_FragColor = vec4(vec3(0.70, 0.05, 0.40) * a * s.r, a * 0.35 * s.r); return; }
        float way = q.x, mid = 0.5 + 0.16 * sin(way * 19.0 - clock * 30.0 + s.g * 9.0) * way * (1.0 - way) * 4.0, d = abs(q.y - mid), core = smoothstep(0.07, 0.02, d), glow = max(0.0, 1.0 - d * 2.6);
        float run = 0.6 + 0.4 * sin(way * 26.0 - clock * 45.0 + s.g * 5.0); 
        gl_FragColor = vec4((vec3(1.0, 0.48, 0.66) * core + vec3(0.78, 0.04, 0.36) * glow * glow * 0.8) * run, max(core, glow * glow * 0.4) * run) * s.r;
      }`}),n*(4+IR));for(let E of[a,l,c])E.frustumCulled=!1,E.count=0;c.setColorAt(0,CR),c.renderOrder=8;let u=new O,h=new O,d=new O,f=new O,m=new Ne,y=new Ee,g=new O,p=new O,x=0,v=0,_=0,M=!1,S=(E,R,T)=>{c.setMatrixAt(v,m.makeScale(R,R,1).setPosition(E.x,E.y,E.z-3)),c.setColorAt(v++,y.setRGB(T,0,0))};return{shape:{shape:{object:new tt().add(a,l,c),draw(){},dim:s.dim,air:s.air.value,light:s.light.value,start(){x=v=0},put(E){if(x!==n){a.setMatrixAt(x,E),u.setFromMatrixPosition(E),S(u,34,1);for(let R=0;R<3;R++){PR(R,_+x*9,h).add(u),l.setMatrixAt(x*3+R,m.makeTranslation(h.x,h.y,h.z)),S(h,11,.8);let T=h.distanceTo(p);!M||T>R_||(f.subVectors(p,h).add(d.set((R-1)*13,R%2*5-2,0)),d.copy(h).addScaledVector(f,.5),c.setMatrixAt(v,m.makeBasis(f,g.set(-f.y,f.x,0).normalize().multiplyScalar(5),u.set(0,0,1)).setPosition(d)),c.setColorAt(v++,y.setRGB(Math.min(1,(R_-T)/40),R+x*3,1)),u.setFromMatrixPosition(E))}x++}},done(){a.count=x,l.count=x*3,c.count=v;for(let E of[a,l,c])E.visible=x>0,E.instanceMatrix.needsUpdate=!0;c.instanceColor.needsUpdate=!0}},roll:E=>(_=E.tick,Math.sin(E.tick*.06+E.e)*.25)},aim(E){M=!!E,E&&p.set(E.x,E.y,E.z)}}}var CR,IR,R_,PR,I_=Dt(()=>{"use strict";Et();Xr();rd();zn();_i();CR=new Ee(1,.12,.32),IR=3,R_=150,PR=(n,e,t)=>{let i=e*.11+n*2.094;return t.set(Math.cos(i)*9.5,Math.sin(i)*7,Math.sin(i+.9)*5)}});async function D_(n){let e=[...new Set(Object.values(om).map(([i])=>i))],t=new Map(await Promise.all(e.map(async i=>{let r=await n(`${i}.webp`);return r.colorSpace=Wt,r.generateMipmaps=!0,r.minFilter=An,[i,r]})));return Object.fromEntries(Object.entries(om).map(([i,[r]])=>[i,t.get(r)]))}function ma(n,e,t,i=!1){let r=n[e],[,s,o,a]=om[e],{width:l,height:c}=r.image,u=s/a,h=new Ct(new Je(u,u*c*o/l),new Le({...L_,uniforms:{map:{value:r}},vertexShader:"varying vec2 q; void main() { q = uv; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D map; varying vec2 q; ${N_}
      float near(float lod) { vec2 d = exp2(lod) * 0.5 / vec2(textureSize(map, 0)); return 0.25 * (textureLod(map, q + d, lod).a + textureLod(map, q - d, lod).a + textureLod(map, q + vec2(d.x, -d.y), lod).a + textureLod(map, q + vec2(-d.x, d.y), lod).a); }
      void main() {
        vec4 c = texture2D(map, q); vec2 e = min(q, 1.0 - q); float out0 = smoothstep(0.0, 0.10, min(e.x, e.y)), rim = 1.0 - smoothstep(0.45, 0.80, near(2.6));
        float heat = smoothstep(0.25, 0.75, c.r - c.b);
        
        vec3 body = c.rgb * (1.0 + 0.9 * heat) + vec3(0.20, 0.42, 0.06) * c.r * (0.25 + heat) + vec3(0.20, 0.075, 0.01) + vec3(1.0, 0.72, 0.26) * rim;
        gl_FragColor = glowing(near(5.2) * 1.5 * out0, (near(3.6) * 0.75 + near(4.8) * 0.55) * out0, vec4(body, c.a));
      }`}),t),d=new tt().add(h),f=i?new Ct(new Je(1.3,200).translate(0,109,0),new xn({color:1314831}),t):null;f&&(f.instanceMatrix=h.instanceMatrix,d.add(f));let m=f?[h,f]:[h],y={value:0};for(let p of m)p.frustumCulled=!1,p.count=0,p.renderOrder=6;let g=0;return{object:d,draw(){},dim:y,air:new Ee,light:new Ee,start(){g=0},put(p){g<t&&h.setMatrixAt(g++,p)},done(){for(let p of m)p.count=g,p.visible=g>0;h.instanceMatrix.needsUpdate=!0}}}function F_(){let n=new ke(new Je(64,64),new Le({...L_,vertexShader:"varying vec2 q; void main() { q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 q; ${N_} void main() { float r = length(q), rim = smoothstep(14.4, 13.6, r); gl_FragColor = glowing(smoothstep(31.0, 13.0, r) * 0.9, 1.1 * exp(-max(0.0, r - 13.0) / 4.2) * smoothstep(32.0, 24.0, r), vec4(1.0, 0.72, 0.30, rim)); }`}));return n.renderOrder=-1,n.visible=!1,{mesh:n}}function U_(n){let t=new un(new Float32Array(48),4),i=new un(new Float32Array(24),2),r={value:0},s=new ui().copy(new Je(1,1)).setAttribute("box",t).setAttribute("how",i),o=new ke(s,new Le({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{run:r},vertexShader:"attribute vec4 box; attribute vec2 how; varying vec2 q, size; varying float much, way; void main() { q = uv; size = box.zw; way = how.x; much = how.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(box.xy + position.xy * box.zw, -14.0, 1.0); }",fragmentShader:`uniform float run; varying vec2 q, size; varying float much, way;
      void main() {
        
        vec2 p = way < 0.5 ? vec2((1.0 - q.x) * size.x, q.y) : way < 1.5 ? vec2((1.0 - q.y) * size.y, q.x) : vec2(q.x * size.x, q.y);
        float wide = way > 0.5 && way < 1.5 ? size.x : size.y, across = abs(p.y - 0.5) * 2.0, point = min(wide * 0.5, 26.0);
        float bar = smoothstep(0.50, 0.58, abs(fract((p.x + across * point - run) / 26.0) - 0.5) * 2.0), side = smoothstep(1.0 - 3.2 / wide, 1.0 - 1.8 / wide, across);
        gl_FragColor = vec4(1.0, 0.16, 0.10, much * max(side * 0.95, 0.10 + 0.34 * bar));
      }`}));o.frustumCulled=!1,o.renderOrder=7;let a=n.enemyNames;return{object:o,render(l,c,u,h){let d=[];u&&h>=0&&h<sm+P_&&d.push([0,230,...NR[u],"left",h>sm?1-(h-sm)/P_:Math.min(1,h/5)]);for(let f=0;f<512;f++){let m=Ce(f);if(!l[m+0]||l[m+23]<=0)continue;let y=l[m+4]/65536,g=l[m+5]/65536;switch(a[l[m+2]]){case"rubble":case"rubble_at":d.push([y-9,y+9,0,166,"down",.8]);break;case"load":d.push([y-14,y+14,g+10,166,"down",.8]);break;case"stuck_girder":d.push([y-6,y+6,g+20,166,"down",.8]);break;case"bounce_pipe":d.push([0,30,96,166,"right",1]);break;case"bucket_arm":g<160&&d.push([y-130,y-10,g-11,g+11,"left",.8]);break}}s.instanceCount=Math.min(12,d.length),o.visible=d.length>0,r.value=c*1.3,d.slice(0,12).forEach(([f,m,y,g,p,x],v)=>{t.setXYZW(v,(f+m)/2-160,90-(y+g)/2,m-f,g-y),i.setXY(v,LR[p],x*(.8+.2*Math.sin(c*.7)))}),t.needsUpdate=i.needsUpdate=!0}}}var L_,N_,om,O_,sm,P_,LR,NR,am=Dt(()=>{"use strict";Et();Kt();L_={transparent:!0,depthWrite:!1,blending:In,blendSrc:Hn,blendDst:Yn},N_="vec4 glowing(float smoke, float glow, vec4 body) { smoke = min(0.82, smoke); vec3 c = vec3(0.05, 0.03, 0.035) * smoke + vec3(1.0, 0.40, 0.06) * glow; return vec4(mix(c, body.rgb, body.a), max(smoke, body.a)); }",om={girder:["hot-girder",26,1.5,.695],beam:["hot-girder",42,1.75,.695],rubble:["hot-concrete",22,.95,.695],pipe:["hot-pipe-end",20,1,.691],load:["hot-load",29,.85,.695],wave:["hot-sandwave",50,1.25,.695]};O_=n=>({girder:{shape:ma(n,"girder",12),roll:({vx:e,vy:t,tick:i,e:r})=>Math.abs(e)>1.6?Math.atan2(-t,e):i*.25+r},stuck_girder:{shape:ma(n,"beam",6),roll:({vx:e,tick:t})=>Math.abs(e)>.5?t*.3:1.5},rubble:{shape:ma(n,"rubble",12),roll:({vy:e,tick:t,e:i})=>e>1?t*.06+i:Math.sin(t*1.4)*.12},bounce_pipe:{shape:ma(n,"pipe",6),roll:({tick:e})=>-e*.22},load:{shape:ma(n,"load",4,!0)},street_wave:{shape:ma(n,"wave",8),roll:({tick:e,e:t})=>Math.sin(e*.5+t)*.04}});sm=63,P_=26,LR={left:0,down:1,right:2},NR={race:[66,168],leap:[0,104]}});async function W_({model:n,picture:e}){let t=Object.fromEntries(await Promise.all(kR.map(async i=>{let[r,s]=await Promise.all([n(`gorilla-${i}.glb`),e(`gorilla-${i}-worn.webp`)]),o=V_[i],a=nd(r,o.size,{width:1024,height:576,middle:[o.middle[0]/1024,o.middle[1]/576]});if(o.high&&a.scale(1,o.high,1),o.to){let l=o.to[0]-o.middle[0],c=o.middle[1]-o.to[1];a.rotateZ(-Math.atan2(c,l)).scale(G_*100/(Math.hypot(l,c)*o.size),1,1)}return[i,{body:a,skin:s}]})));return(i,r=1,s=1)=>{let o=id(t[i].body,[t[i].skin,t[i].skin],!1,r);return o.light.setRGB(.93*s,.97*s,1.04*s),o}}function Y_(n,e){let t=new tt,i=Object.fromEntries(HR.map(K=>[n.enemyNames.indexOf(K),K])),r=(K,V=1)=>qr(K,V),[s,o,a,l,c,u,h,d,f,m,y,g,p,x]=[e("torso"),e("cab"),e("mixer"),e("dump"),e("hatch"),e("open"),e("blade"),e("boom"),e("ball"),e("tracks"),e("bucket"),e("upper"),e("lower"),e("waist")],v={tracks:e("tracks",1,.55),bucket:e("bucket",1,.6),upper:e("upper",1,.6),lower:e("lower",1,.6)},_=r([[new Cn(1.7,12,8),OR]],2),M=r([[new Cn(8,18,12),FR],[new Cn(5.5,16,10).translate(-3,1,4),UR]]),S=r([[Hi(new to(1.8,.7,6,12).scale(.75,1.5,1),0,0,0),B_]],40),b=r([[Hi(new li(4,4,7,16),0,0,0,Math.PI/2),DR],[qt(5,8,4,0,-1,0),B_]]),E=F_(),R=[s,o,a,l,c,u,h,d,f,m,y,g,p,x,...Object.values(v)],T=[...R,_,M,S,b];for(let K of T)t.add(K.object);t.add(E.mesh);let I=new Ne,L=new Ne,H=new Ne,C=(K,V,U=0,X=0,F=1)=>I.makeRotationZ(X).multiply(H.makeScale(F,1,1)).setPosition(K,V,U);for(let K of T)K.start(),K.put(C(0,0)),K.done();let Z=(K,V,U,X,F,j,G=0)=>K.put(C(V,U,j,Math.atan2(F-U,X-V),Math.max(.05,Math.hypot(X-V,F-U)/G_)),G);function B(K,V,U,X,F,j,G,q,he){let Q=Math.max(1,Math.hypot(F-U,j-X)),pe=q*Math.max(1,Q/(q*2)+.02),oe=Math.atan2(j-X,F-U),ce=Math.acos(nc(Q/(2*pe),-1,1)),Ie=U+Math.cos(oe-ce)*pe,Oe=X+Math.sin(oe-ce)*pe;Z(K,U,X,Ie,Oe,G,he),Z(V,Ie,Oe,F,j,G+2,he)}function D(K,V,U,X,F){Z(x,K,V,U,X,F+2)}let J=new Map,P=J,k=null,W=K=>{let V=new Map;for(let U=0;U<512;U++){let X=Ce(U),F=i[K[X+2]];K[X+0]&&F&&V.set(F,{x:K[X+4]/65536-160,y:90-K[X+5]/65536,z:-K[X+6]/65536,flash:Math.min(1,K[X+21]/4),charge:K[X+23],health:K[X+3]/n.enemies[K[X+2]*4],gen:K[X+1]})}return V};return{object:t,reset(){J=P=new Map,k=null},tick(K,V,U){U<0||(J=W(K),P=W(V),k=V)},render({x:K,y:V,z:U,tick:X,alpha:F,health:j}){let G=ht=>{let St=P.get(ht),$t=J.get(ht);return!St||!$t||$t.gen!==St.gen?St:{...St,x:$t.x+(St.x-$t.x)*F,y:$t.y+(St.y-$t.y)*F,z:$t.z+(St.z-$t.z)*F}},q=k?Ni(k,n,"gorilla_rises"):0,he=G("boss_gorilla"),Q=!!k&&Ni(k,n,"hatch_out")>0,pe=!!k&&Ni(k,n,"goes_berserk")>0,oe=q?q+F-1:1e6,ce=lm(oe),Ie=ht=>oe>=ic[ht],Oe=(ht,St,$t,Dn,Id=0)=>{let[ya,ba,rr]=zR[ht];return ce>=1?[St,$t,Dn]:[z_+ya+(St-z_-ya)*ce,ba+($t-ba)*ce+Id*Math.sin(Math.PI*ce),U+rr+(Dn-U-rr)*ce]},ct=ht=>{let St=n.signals.indexOf(ht),$t=k&&St>=0?k[sr(St)+1]:0,Dn=$t?k[0]-$t+F:1e6;return nc(Dn/14)*nc((100-Dn)/14)},ut=ct("gorilla_races"),Nt=ct("gorilla_leaps"),rt=nc((V+23)/H_),wt=-.3*rt+.24*ut-.16*Nt+.012*Math.sin(X*(pe?.5:.09)),Bt=(he?.flash??0)*.05,bn=(he?.charge??0)>0,[$,Nn]=Oe("hull",K,V,U),yt=Math.cos(wt),kt=Math.sin(wt),_e=(ht,St)=>[$+ht*yt-St*kt,Nn+ht*kt+St*yt],zt=(ht,St)=>{let[$t,Dn]=_e(ht,St);return{x:$t,y:Dn}};E.mesh.visible=!1;for(let ht of T)ht.start();let Ye=V<-23?V-44:Math.max(k_+11,V-H_-44),$e=K+14-4*rt,N=Oe("dozer",$e-8,Ye+2,U-24);Ie(0)&&m.put(C(...Oe("digger",$e+2,Ye,U+15))),Ie(1)&&v.tracks.put(C(...N));let w=zt(6,-12);Ie(1)&&D($e+(N[0]+8-$e)*(1-ce),Ye+2,w.x,w.y,U),Ie(1)&&s.put(C(..._e(2,0),U,wt),Bt),Ie(2)&&a.put(C(...Oe("mixer",..._e(30,15),U-9,22),wt-.12*ce),Bt),Ie(3)&&l.put(C(...Oe("dump",..._e(38,-13),U-2,14),wt),Bt);let[ee,me,ue]=Oe("cab",..._e(-7.5,23),U+1,16);Ie(0)&&o.put(C(ee,me,ue,wt*.4),Bt);let ye=bn?2+.5*Math.sin(X*.8):pe?1.5:1;Ie(0)&&_.put(C(ee-5.4,me+17,ue+14).multiply(H.makeScale(ye,ye,ye)),0,bn?1:0);let ve=G("hatch_core"),se=!!ve&&Math.abs(ve.x-K+37)<12&&Math.abs(ve.y-V-6)<16,ae=zt(-23,-3.5),Me=I.makeRotationZ(wt).multiply(L.makeRotationY(.4)).setPosition(ae.x,ae.y,U+16);Q&&u.light.setScalar(X%6<4?.9:.35),Ie(1)&&(Q||se?u:c).put(Me),ve&&se&&Ie(1)&&M.put(C(ve.x,ve.y,U+24).multiply(H.makeScale(1+.07*Math.sin(X*.7),1+.07*Math.sin(X*.7),1)),ve.flash);let z=G("blade");z&&Ie(1)&&h.put(I.makeRotationZ(.12*rt).multiply(L.makeRotationY(.35)).setPosition(z.x,z.y,z.z+20),z.flash*.16);let le=zt(-2,12),re={x:$-62+34*rt,y:Math.min(76,Math.max(k_+10,V-46+114*rt))};re.x+=-26*ut+22*Nt,re.y+=(74-re.y)*Nt,Ie(1)&&(B(v.upper,v.lower,le.x,le.y,re.x+5,re.y+10-20*rt,U-26,50,0),v.bucket.put(C(re.x,re.y,U-25,-2.4*rt)));let ge=G("bucket_arm"),[xe,be,We]=Oe("shoulder",..._e(16,7),U+22,16),Qe={x:xe,y:be};if(ge&&Ie(0)){let ht=ge.charge>0?Math.sin(X*1.7)*1.2:0,[St,$t,Dn]=Oe("bucket",ge.x,ge.y,U+25);B(g,p,Qe.x,Qe.y,St+5,$t+10,We,58,ge.flash*.16),y.put(C(St,$t+ht,Dn),ge.flash*.16,ge.charge>0&&Math.sin(X*.6)>0?1:0)}else Ie(0)&&Z(g,Qe.x,Qe.y,Qe.x-9,Qe.y-32,U+20);let fe=G("crane_end"),De=G("wrecking_ball"),[st,we,It]=Oe("mast",..._e(22,22),U-12,20);if(fe&&Ie(4)&&(Z(d,st,we,fe.x,fe.y,It,fe.flash*.3),b.put(C(fe.x,fe.y,U-6),fe.flash),De)){let ht=Math.hypot(De.x-fe.x,De.y+14-fe.y),St=Math.min(40,Math.max(1,Math.round(ht/BR))),$t=Math.atan2(De.x-fe.x,fe.y-De.y-14);for(let Dn=0;Dn<St;Dn++)S.put(C(fe.x+(De.x-fe.x)*(Dn+.5)/St,fe.y+(De.y+14-fe.y)*(Dn+.5)/St,U-4,$t));fe.x<K-20&&(E.mesh.visible=!0,E.mesh.position.set(De.x,De.y,De.z-1)),f.put(C(De.x,De.y,De.z,$t),0,De.charge>0&&Math.sin(X*.6)>0?1:0)}for(let ht of T)ht.done()}}}var B_,DR,OR,FR,UR,BR,G_,V_,kR,X_,HR,k_,H_,po,Er,ic,z_,zR,q_,lm,nc,cm=Dt(()=>{"use strict";Et();Kt();Co();rd();_i();am();B_=4866880,DR=9261616,OR=16722456,FR=16723888,UR=16765166,BR=5,G_=50,V_={torso:{size:11.5,middle:[600,280]},cab:{size:8,middle:[517,372]},mixer:{size:7.5,middle:[510,250]},dump:{size:6,middle:[500,290],high:1.3},tracks:{size:8.6,middle:[540,360]},blade:{size:5.8,middle:[505,310],high:1.3},bucket:{size:8.5,middle:[335,420]},ball:{size:7.3,middle:[512,312]},hatch:{size:6,middle:[518,275]},open:{size:6,middle:[540,270]},waist:{size:12,middle:[510,480],to:[515,92]},upper:{size:11,middle:[855,130],to:[322,300]},lower:{size:12.5,middle:[803,128],to:[394,298]},boom:{size:9.5,middle:[959,290],to:[77,292]}},kR=Object.keys(V_);X_={loose_blade:"blade",loose_ball:"ball",loose_boom:"boom",loose_arm:"bucket"},HR=["boss_gorilla","blade","hatch_core","bucket_arm","crane_end","wrecking_ball"],k_=-80,H_=35,po=[45,63,81,99,117],Er=[129,219],ic=[150,157,164,171,178],z_=102,zR={digger:[-107,-69,14],cab:[-90,-57,14],shoulder:[-95,-45,14],bucket:[-145,-66,14],dozer:[-24,-69,0],hull:[-24,-41,0],mixer:[64,-45,-50],dump:[-224,-50,-95],mast:[-30,-52,-75]},q_=(n,e)=>e>po[n]&&(e>po[n]+20||e%6<3),lm=n=>{let e=nc((n-Er[0])/(Er[1]-Er[0]));return e*e*(3-2*e)},nc=(n,e=0,t=1)=>Math.max(e,Math.min(t,n))});async function $_(n){return Object.fromEntries(await Promise.all(VR.map(async e=>{let t=await n(`site-${e}.webp`);return t.colorSpace=Wt,t.wrapS=t.wrapT=fi,t.generateMipmaps=!0,t.minFilter=An,[e,t]})))}function ga(n,e,t,i,r,s=1){let{width:o,height:a}=n.image,l=e*a/o,c=new ke(Gn([...t].sort((u,h)=>u[2]-h[2]).map(([u,h,d])=>new Je(e,l).translate(u,h+l/2,d))),WR(n,i,r,s));return c.renderOrder=1,c}function K_(n,e,t,i){return new ke(Gn(e),new Le({uniforms:{map:{value:n},air:{value:t},dim:{value:i}},vertexShader:"varying vec3 vW, vN; void main() { vW = position; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D map; uniform vec3 air; uniform float dim; varying vec3 vW, vN;
      void main() { vec2 q = abs(vN.x) > 0.5 ? vW.zy : abs(vN.y) > 0.5 ? vW.xz : vW.xy; vec3 c = texture2D(map, q / 74.0).rgb * (0.86 + 0.24 * vN.y + 0.1 * vN.z); gl_FragColor = vec4(mix(c, air, dim), 1.0); }`}))}function Z_(n,e){let t=rc.map(({name:i,wide:r,z:s,eye:o})=>{let a=ga(n[i],r,[[0,0,0]],e,-s*.0011);return a.material.uniforms.eye.value.set(o[0],1-o[1],0),a});return{object:new tt().add(...t),render(i,r){t.forEach((s,o)=>{let{x:a,z:l}=um(o,i),c=q_(o,i),u=i>Er[0];s.visible=i<ic[o],s.position.set(a+(c?.5*Math.sin(r*1.9+o):0),GR-1+(u?1.6*Math.abs(Math.sin(r*.55+o)):0),l),s.rotation.z=u?.03*Math.sin(r*.5+o*2):0,s.material.uniforms.eye.value.z=c?1:0})}}}var GR,VR,WR,rc,XR,um,hm=Dt(()=>{"use strict";Et();Xr();cm();GR=-80,VR=["excavator","bulldozer","mixer","dumptruck","crane","fence","girders","hut","concrete","sand","tracks"];WR=(n,e,t,i=1)=>new Le({transparent:!0,uniforms:{map:{value:n},air:{value:e},dim:{value:t},tint:{value:i},eye:{value:new O(0,0,0)}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D map; uniform vec3 air, eye; uniform float dim, tint; varying vec2 vUv;
    void main() {
      vec4 c = texture2D(map, vUv); if (c.a < 0.25) discard;
      vec2 size = vec2(textureSize(map, 0)); float d = length((vUv - eye.xy) * size / size.y);
      vec3 lit = mix(c.rgb * tint * vec3(0.94, 0.98, 1.04), air, dim) + eye.z * (vec3(1.0, 0.16, 0.09) * smoothstep(0.035, 0.028, d) + vec3(0.9, 0.05, 0.03) * 0.7 * pow(max(0.0, 1.0 - d * 6.0), 2.0));
      gl_FragColor = vec4(lit, c.a);
    }`});rc=[{name:"excavator",x:-5,z:-14,wide:92,eye:[.62,.4]},{name:"bulldozer",x:78,z:-22,wide:78,eye:[.5,.17]},{name:"mixer",x:166,z:-84,wide:92,eye:[.115,.34]},{name:"dumptruck",x:-122,z:-129,wide:96,eye:[.115,.24]},{name:"crane",x:72,z:-109,wide:104,eye:[.115,.52]}],XR=84,um=(n,e)=>{let{x:t,z:i}=rc[n],r=lm(e);return{x:t+(XR-t)*r,z:i+(-20-i)*r}}});function ld(n,e,t=1,i=1,r){let s=new eo(qR.map(([u,h])=>new Ae(u,h)),36),o=s.attributes.position;for(let u=0;u<o.count;u++){let h=o.getX(u),d=o.getY(u),f=o.getZ(u),m=Math.atan2(f,h),y=1+.1*Math.sin(3*m+1)+.06*Math.sin(7*m+6*d);o.setXYZ(u,h*y+.12*d,d*(1+.05*Math.sin(5*m)),f*y)}s.scale(t,i,t*.7),s.computeVertexNormals();let a={air:{value:r??ir.clone()},light:{value:Ht(16777215)},dim:{value:0},roof:{value:new O}},l=new Ct(s,new Le({side:_n,uniforms:{...Tt(),...a,soil:{value:n}},vertexShader:`varying vec3 vN, vW; varying float vD, vUp, vOwn; void main() { mat4 m = instanceMatrix; vec3 s = vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2])); vN = mat3(modelMatrix) * mat3(m) * (normal / s);
      vec4 w = modelMatrix * m * vec4(position, 1.0), v = viewMatrix * w; vOwn = m[3].x; vW = vec3(position.x * sqrt(s.x) + vOwn, w.yz); vUp = position.y / ${i.toFixed(1)}; vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:`uniform sampler2D grain, soil; uniform vec3 air; uniform float dim; varying vec3 vN, vW; varying float vD, vUp, vOwn;
      void main() {
        vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
        vec2 q = vec2(vW.x, vW.y * 1.4 + vW.z + vOwn);
        vec3 c = mix(texture2D(soil, q / 58.0).rgb, texture2D(soil, q / 190.0 + 0.3).rgb, 0.4) * vec3(0.98, 0.91, 0.81) * mix(0.62, 1.16, smoothstep(-0.25, 0.95, dot(n, normalize(vec3(0.25, 0.85, 0.45)))));
        c *= mix(0.70, 1.0, smoothstep(0.0, 0.35, vUp)) * (0.94 + 0.12 * texture2D(grain, vec2(vW.x * 0.05, vW.y * 0.012)).r); 
        gl_FragColor = vec4(mix(c, air, max(dim, 0.72 * smoothstep(420.0, 1050.0, vD))), 1.0);
      }`}),e);l.frustumCulled=!1;let c=0;return{object:new tt().add(l),draw(){},dim:a.dim,roof:a.roof.value,air:a.air.value,light:a.light.value,start(){c=0},put(u){c<e&&l.setMatrixAt(c++,u)},done(){l.count=c,l.visible=c>0,l.instanceMatrix.needsUpdate=!0}}}var qR,dm=Dt(()=>{"use strict";Et();zn();_i();qR=[[1,0],[.86,.06],[.68,.24],[.46,.55],[.26,.84],[.12,.97],[0,1]]});function ty(n,e,t,i={value:0}){let r=new Le({uniforms:{...Tt(),...t,dusk:i,air:{value:e},worn:{value:1}},side:_n,vertexShader:`attribute float lift, skin; attribute vec2 cell; attribute vec4 place; attribute vec3 tint, size; varying vec3 vN, vT, vY; varying vec2 vC; varying float vS, vZ; flat varying float vB, vO;
      void main() {
        vO = size.z; vB = fract(place.y * 7.31 + place.x * 0.0137); float c = cos(place.w), s = sin(place.w); vec3 p = position; p.y += lift * size.x / size.y;
        vY = vec3(p.y * size.y, size.x - p.y * size.y, 0.0); p = vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x) * size.y;
        vN = vec3(c * normal.x + s * normal.z, normal.y, c * normal.z - s * normal.x); vT = tint; vC = cell; vS = skin; vZ = place.z;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p + vec3(place.x, ${_t.toFixed(1)}, place.z), 1.0);
      }`,fragmentShader:`uniform vec3 air; uniform float dusk; varying vec3 vN; varying float vZ; ${E_}
      void main() {
        vec3 c = facade(normalize(vN));
        c = mix(c, vec3(0.44, 0.49, 0.56), 0.34 * (1.0 - home)); 
        c *= 1.0 - 0.3 * home * smoothstep(-300.0, -200.0, vZ); 
        c *= mix(vec3(1.0), vec3(0.42, 0.42, 0.56) + 0.42 * smoothstep(30.0, 260.0, vY.x), dusk * (1.0 - 0.75 * home));
        c *= mix(0.80, 1.0, smoothstep(-160.0, -300.0, vZ)); float far = 0.10 + 0.72 * smoothstep(-180.0, -820.0, vZ) + 0.04 * step(vZ, -1200.0);
        gl_FragColor = vec4(mix(c, air, max(far * (1.0 - 0.3 * home), 0.45 * smoothstep(70.0, 0.0, vY.x) * smoothstep(-200.0, -420.0, vZ))), 1.0); 
      }`});return new tt().add(...S_(n,r))}function iy(n,e={glsl:"",main:"",uniforms:{}},t={value:0}){let i={value:new bt(0,0,0,0)},r={value:0},s={value:0},o=new ke(new Je(4200,1500).rotateX(-Math.PI/2).translate(-450,_t,-640),new Le({transparent:!0,uniforms:{...Tt(),...e.uniforms,him:i,at:r,veil:s,dusk:t,air:{value:n}},vertexShader:"varying vec3 vW; varying float vD; void main() { vW = position; vec4 p = modelViewMatrix * vec4(position, 1.0); vD = -p.z; gl_Position = projectionMatrix * p; }",fragmentShader:`uniform sampler2D grain; uniform float clock; uniform vec3 air; uniform vec4 him; uniform float at, veil, dusk; varying vec3 vW; varying float vD; ${e.glsl}
      float dice(vec2 i) { return fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453); }
      float rings(vec2 q) { vec2 i = floor(q), f = fract(q) - 0.5; float age = fract(clock * 1.7 + dice(i)), r = length(f - 0.25 * (vec2(dice(i + 3.0), dice(i + 7.0)) - 0.5)); return smoothstep(0.05, 0.0, abs(r - age * 0.34)) * (1.0 - age); }
      void main() {
        vec2 q = vec2(vW.x + at, vW.z); float edge = 0.0, falls = 1.0, rough = texture2D(grain, q * 0.031).r, patches = 0.47 + 0.10 * sin(q.x * 0.031 + 1.7 * sin(q.y * 0.043 + 0.6)) * sin(q.y * 0.071 + 1.3 * sin(q.x * 0.0173)) + 0.07 * sin(q.x * 0.0117 + q.y * 0.052) + 0.16 * (texture2D(grain, q * vec2(0.0021, 0.0047) + 0.3).r - 0.5);
        float walk = smoothstep(${(sc+.6).toFixed(1)}, ${(sc-.6).toFixed(1)}, q.y), top = walk * step(${(sc-18).toFixed(1)}, q.y), face = step(${sc.toFixed(1)}, q.y) * step(q.y, ${(sc+7).toFixed(1)}); 
        float pool = smoothstep(0.0, 0.022, patches - mix(0.50, 0.62, walk)) * (1.0 - max(top, face)), rim = smoothstep(-0.03, 0.0, patches - mix(0.50, 0.62, walk)) * (1.0 - pool), damp = texture2D(grain, q * vec2(0.0031, 0.0067) + 0.6).r;
        vec3 c = mix(vec3(0.17, 0.185, 0.21), vec3(0.27, 0.285, 0.31), 0.5 * rough + smoothstep(0.35, 0.65, damp) * 0.5); 
        float line = step(abs(q.y + 12.0), 1.7) * step(fract(q.x / 84.0), 0.45); c = mix(c, vec3(0.70, 0.72, 0.74), line * (0.85 - 0.7 * pool));
        vec2 slab = abs(fract(q / vec2(34.0, 30.0)) - 0.5); float joint = max(smoothstep(0.478, 0.49, slab.x), smoothstep(0.47, 0.49, slab.y));
        vec3 stone = vec3(0.45, 0.48, 0.52) * (0.86 + 0.16 * rough + 0.10 * damp) * (1.0 - 0.26 * joint * (1.0 - top)) * (1.0 - 0.16 * smoothstep(-110.0, -170.0, q.y));
        stone = mix(stone, vec3(0.62, 0.65, 0.69) * (1.0 - 0.4 * step(0.985, fract(q.x / 51.0))), top); c = mix(c, stone, walk); c = mix(c, vec3(0.13, 0.14, 0.165), face);
        c *= mix(vec3(1.0), mix(vec3(0.46, 0.45, 0.58), vec3(0.60, 0.59, 0.74), walk), dusk);
        c *= 1.0 - 0.35 * rim * (1.0 - max(top, face)); c = mix(c, c * 0.5, pool);
        ${e.main}
        c += 0.13 * falls * rings(q / vec2(9.2, 13.0)) * (0.35 + 0.65 * pool);
        vec2 s = (vW.xz - vec2(him.x, -2.0)) / vec2(him.y, 30.0); float dark = him.z * smoothstep(1.0, 0.25, length(s)); c *= 1.0 - dark;
        float mist = max(veil, clamp((vD - 420.0) / 420.0, 0.0, 1.0)), shine = mix(mix(0.10 - 0.05 * walk + dusk * (0.30 - 0.30 * walk), 0.0, edge), mix(0.66 - 0.26 * walk + 0.12 * dusk, 0.62, edge), pool) * (1.0 - dark);
        gl_FragColor = vec4(mix(c, air, mist), 1.0 - shine * (1.0 - mist));
      }`})),a=new ke(o.geometry,new xn({colorWrite:!1}));return a.position.y=-.2,a.renderOrder=-4,{object:new tt().add(a,o),him:i.value,at:r,veil:s}}function ry(){let n={value:1},e=new ke(new Je(6e3,1500).translate(0,750,-2700),new Le({transparent:!0,depthWrite:!1,uniforms:{...Tt(),much:n},vertexShader:"varying vec2 q; void main() { q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D grain; uniform float clock, much; varying vec2 q; void main() { float h = texture2D(grain, q * vec2(0.00022, 0.0005) + vec2(clock * 0.001, 0.0)).r; gl_FragColor = vec4(0.13, 0.15, 0.18, much * 0.72 * smoothstep(120.0, 620.0, q.y + (h - 0.5) * 700.0)); }"}));return e.renderOrder=-8.5,{object:e,much:n}}var _t,sc,j_,Yt,oc,J_,Q_,ey,ny,cd,sy,oy,ay,fm=Dt(()=>{"use strict";Et();zn();_i();rm();_t=-80,sc=-58,j_=2303790,Yt=(n,e,t,i,r,s=0,o=!1)=>({kind:n,x:e,z:t,high:i,scale:r,turn:s,tint:0,orange:o}),oc=906.831,J_=[Yt("slab",-212,-150,330,1.45,.1),Yt("round",-118,-200,330,1.1),Yt("slab",216,-160,330,1.45,-.12,!0),Yt("round",330,-190,330,1.2),Yt("slab",-330,-170,330,1.45),Yt("stalk",-34,-330,132,.8,0,!0),Yt("sail",150,-400,250,1),Yt("tall",420,-260,300,1.2,-.1),Yt("curved",-170,-440,210,1.1,.15),Yt("round",270,-480,260,1.1),Yt("slab",-300,-480,260,1.2),Yt("slab",520,-470,230,1.1,.1),Yt("slab",46,-700,104,.9,.1),Yt("round",150,-740,130,.9),Yt("tall",-60,-760,122,.9),Yt("curved",-210,-720,170,1),Yt("slab",260,-740,200,1.1,0,!0),...Array.from({length:30},(n,e)=>Yt(["slab","round","tall","curved"][e%4],-763+e*88+e*37%24,-1300-e*53%160,150+e*61%90,.9))],Q_=[-150,0,176,330],ey=[[-232,130,-95,96,60],[-232,112,-60,118,34],[-70,100,60,128,30],[250,88,150,130,26],[250,88,420,120,40]];ny=n=>{let e=n.clone();return e.traverse(t=>{t.renderOrder=-5}),e.scale.y=-1,e.position.y=2*_t-n.position.y,e};cd=n=>{let e=qr(n,1,0);return e.start(),e.put(new Ne),e.done(),e},sy=(n,e,t,i,r,s)=>[new Sl(new Js(new O(n,e,r),new O((n+t)/2,Math.min(e,i)-s,r),new O(t,i,r)),20,.55,5),j_],oy=n=>n.map(e=>[qt(2.4,62,2.4,e,_t+31,-72),j_]),ay=n=>new tt().add(...n.map(e=>new ke(Hi(new Cn(4.4,16,12),e,_t+65,-72),new xn({color:Ht(16768150)}))))});function cy(n,e){n.colorSpace=Wt;let t=n.image,i=490,r=new ke(new Je(i*t.width/t.height,i).translate(0,i/2+40,0),new Le({transparent:!0,uniforms:{map:{value:n},air:{value:e}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D map; uniform vec3 air; varying vec2 vUv; void main() { vec4 c = texture2D(map, vUv); if (c.a < 0.5) discard; gl_FragColor = vec4(mix(c.rgb, air, 0.32), c.a); }"}));return r.renderOrder=-8,r}function uy(n){let e={air:{value:n},now:{value:0},hit:{value:new bt(0,0,1e4,0)}},t=new ke(new Je(pm*2.1,ud*1.05).translate(0,ly+ud*.525,0),new Le({transparent:!0,depthWrite:!1,uniforms:e,blending:In,blendSrc:Hn,blendDst:Yn,vertexShader:"varying vec2 at; void main() { at = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 air; uniform float now; uniform vec4 hit; varying vec2 at;
      
      float comb(vec2 p) { vec2 s = vec2(1.0, 1.7320508), a = mod(p, s) - s * 0.5, b = mod(p + s * 0.5, s) - s * 0.5; a = abs(dot(a, a) < dot(b, b) ? a : b); return 2.0 * max(a.x, dot(a, s * 0.5)); }
      void main() {
        vec2 q = vec2(at.x / ${pm.toFixed(1)}, (at.y - ${ly.toFixed(1)}) / ${ud.toFixed(1)});
        float d = pow(abs(q.x), 2.6) + pow(max(q.y, 0.0), 2.6), soft = fwidth(d);
        if (d > 1.0 + soft) discard;
        float inside = 1.0 - smoothstep(1.0 - soft, 1.0 + soft, d), depth = sqrt(max(0.0, 1.0 - d)), edge = pow(1.0 - depth, 3.0);
        vec2 round = vec2(q.x / (0.35 + 0.65 * depth), q.y) * vec2(${pm.toFixed(1)}, ${ud.toFixed(1)}) / 34.0; 
        float cell = smoothstep(0.80, 0.97, comb(round));
        
        float band = q.y + 0.22 * q.x - (mod(now, 420.0) / 170.0 * 1.5 - 0.2), sheen = smoothstep(0.17, 0.0, abs(band));
        
        float far = length(at - hit.xy), age = max(hit.z, 0.0), front = far - age * 8.5, fade = 1.0 - smoothstep(0.35, 1.0, age / ${YR.toFixed(1)});
        float wave = hit.w * step(0.0, hit.z) * fade * (exp(-front * front / 900.0) + 0.55 * exp(-pow(front + 95.0, 2.0) / 900.0) + 0.28 * step(front, 0.0));
        float open = 34.0 * hit.w * smoothstep(-22.0, -2.0, hit.z) * (1.0 - smoothstep(6.0, 46.0, hit.z)), hole = open > 0.5 ? 1.0 - smoothstep(open - 5.0, open, far) : 0.0, lip = open > 0.5 ? exp(-pow((far - open) / 7.0, 2.0)) : 0.0;
        float a = 0.05 + 0.5 * edge + sheen * (0.10 + 0.34 * cell) + wave * (0.42 + 0.5 * cell);
        a = clamp(max(a * (1.0 - hole), lip), 0.0, 0.95) * inside;
        vec3 c = mix(vec3(0.50, 0.10, 0.62), vec3(0.72, 0.05, 0.26), clamp(q.y * 1.1 + 0.3 * sheen, 0.0, 1.0));
        c = mix(c, vec3(1.0, 0.40, 0.56), clamp(wave * (0.25 + 0.6 * cell) + lip * 0.8 + sheen * cell * 0.3, 0.0, 1.0));
        gl_FragColor = vec4(mix(c, air, 0.22) * a, a);
      }`}));return t.renderOrder=-6.95,{object:t,render(i,r){e.now.value=i,r?e.hit.value.set(r.x,r.y,r.ago,r.force):e.hit.value.w=0}}}var pm,ud,ly,YR,hy=Dt(()=>{"use strict";Et();pm=215,ud=585,ly=10,YR=90});function xy(n,e,t){let i=Ht(12765904),r=iy(i,QR(t.tracks)),s=ty(e2,i,n),o=cy(e,i),a=uy(i),l=new tt().add(o,a.object),c=new tt;l.position.y=-145,o.position.set(20,0,dy),a.object.position.set(110,0,dy+95);let u=Q_.map(T=>T-oc),h=cd([...oy(u),...ey.map(([T,I,L,H,C])=>sy(T-oc,I,L-oc,H,-110,C)),...[[-250,0],[-228,0],[-239,17]].flatMap(([T,I])=>py(T,_t+10+I,-100,10)),...[[-196,0],[-174,0],[-152,0],[-185,17],[-163,17]].flatMap(([T,I])=>py(T-22,_t+10+I,-128,10))]),d=-84,f=25,m=7,y=f*m,g=cd([[qt(112,y-2,44,d,_t+y/2,-326),JR],...[-58,-44,-29,-14,0,14,29,44,58].map((T,I)=>[qt(1.6,9+I%3*4,1.6,d+T,_t+y+7,-296),ZR]),...[-72,-48,-24,0].map(T=>[qt(1.6,y-12,1.6,d+T,_t+y/2-6,-276),hd]),...[1,2,3,4,5,6].flatMap(T=>[[qt(76,2,11,d-36,_t+T*f,-280),jR],[qt(76,1.2,1.2,d-36,_t+T*f+9,-275),hd]])]),p=K_(t.concrete,[...Array.from({length:m+1},(T,I)=>qt(124,6,62,d,_t+I*f,-320)),...[-58,-29,0,29,58].map(T=>qt(7,y,7,d+T,_t+y/2,-293)),...[[-43,1],[15,2],[-14,4],[43,5]].map(([T,I])=>qt(23,f-6,2,d+T,_t+(I+.5)*f,-296))],i,.3),x=cd([[40,262,-1],[300,290,-1],[-440,250,1]].flatMap(([T,I,L])=>[[qt(6,I,6,T,_t+I/2,-430),fy],[qt(170,5,5,T+L*50,_t+I,-430),fy],[qt(18,14,10,T-L*30,_t+I-7,-430),gy],[qt(1.2,66,1.2,T+L*104,_t+I-34,-430),hd]]));h.dim.value=.05,g.dim.value=.34,x.dim.value=.46;let v=ld(t.sand,my.length+1,1,1,i),_=new Ne,M=Z_(t,i),S=ga(t.fence,36,Array.from({length:13},(T,I)=>[-690+I*35,_t,-84]),i,.05),b=new tt().add(ga(t.fence,36,Array.from({length:28},(T,I)=>[-520+I*35,_t,-400]),i,.3),ga(t.hut,52,[[-470,_t,-230],[-466,_t+32,-231],[-190,_t,-236],[236,_t,-250],[232,_t+32,-251]],i,.24,.8),ga(t.girders,62,[[14,_t,-40],[18,_t+15,-41],[-420,_t,-96]],i,.06,.8)),E=ay(u),R=new ke(new js(1,32).rotateX(-Math.PI/2),new xn({color:Ht(723472)}));R.position.set(KR,_t+.5,-4);for(let T of[h.object,E,s,S])c.add(ny(T));return c.add(s,h.object,S,b,g.object,p,x.object,E,v.object,M.object,r.object,R),{object:new tt().add(ry().object,l,c),hole:R,him:r.him,lit:[h,g,x],render(T,I,L,H){c.position.x=-I,l.position.x=-I*.05,a.render(T),M.render(L,T),v.start();for(let[J,P,k,W]of my)v.put(_.makeScale(k,W,k).setPosition(J,_t-.5,P));let{x:C,z:Z,wide:B,high:D}=dd;v.put(_.makeScale(B*(1.5-.5*H),Math.max(.5,D*(.12+.88*H)),B).setPosition(C-14*(1-H),_t-.5,Z)),v.done()}}}var $R,KR,dy,fy,gy,hd,ZR,jR,JR,QR,e2,py,my,dd,vy=Dt(()=>{"use strict";Et();_i();fm();hy();hm();dm();$R=-560,KR=72,dy=-1985,fy=9271888,gy=9081241,hd=2303790,ZR=8215114,jR=8153682,JR=3026224,QR=n=>({glsl:"uniform sampler2D tracks;",uniforms:{tracks:{value:n}},main:`edge = smoothstep(-26.0, 26.0, q.x - (${$R.toFixed(1)}) + 150.0 * (texture2D(grain, q * vec2(0.004, 0.011)).r - 0.5) + 0.35 * q.y);
        vec3 s1 = texture2D(tracks, q / vec2(118.0, 92.0)).rgb * vec3(1.04, 0.98, 0.88) * (1.05 + 0.5 * (texture2D(grain, q * 0.0043).r - 0.5));
        float wet = smoothstep(0.52, 0.60, texture2D(grain, q * vec2(0.0061, 0.017) + 0.71).r); s1 *= 1.0 - 0.45 * wet;
        c = mix(c, s1, edge); pool = mix(pool, wet, edge);`}),e2=[...J_.map(n=>({...n,x:n.x-oc})),Yt("round",-420,-640,190,1),Yt("slab",-300,-780,150,1,.1),Yt("curved",-160,-860,170,1),Yt("sail",210,-820,190,.9),Yt("slab",330,-700,220,1.1,-.1,!0),Yt("tall",440,-760,210,1),Yt("round",60,-900,120,.9)],py=(n,e,t,i,r=gy)=>[[Hi(new li(i,i,34,20),n,e,t,Math.PI/2),r],[Hi(new li(i*.74,i*.74,34.4,20),n,e,t,Math.PI/2),hd]],my=[[-470,-120,44,26],[-380,-190,70,44],[-300,-110,38,24],[-215,-150,60,40],[-140,-100,34,20],[-20,-190,74,46],[62,-150,52,30],[204,-140,60,42],[300,-210,80,56],[-330,-330,90,60],[130,-340,96,58],[-80,-300,70,36],[390,-330,90,62],...Array.from({length:13},(n,e)=>[-520+e*62+e*29%23,44+e*7%9,30+e*13%14,8+e*5%4])],dd={x:-66,z:-16,wide:27,high:23}});var yy={};y0(yy,{createScene:()=>u2});function c2(n,e,t){let i=Object.fromEntries(Object.entries(X_).map(([o,a])=>[o,{shape:n(a,2,.5),roll:({tick:l,vy:c})=>c>0?Math.sin(l*.03)*.6:0}])),r=(o,a,l)=>[[Hi(new li(l,l,22,20),o,a,0,Math.PI/2),o2],[Hi(new li(l*.74,l*.74,22.4,20),o,a,0,Math.PI/2),_y],[qt(1.2,l*.3,22.6,o,a+l*.87,0),_y]],s={...i,fence_panel:{shape:qr([[qt(22,2.2,1.6,0,11.5),mm],[qt(22,2.2,1.6,0,-10),mm],...[-10.4,10.4].map(o=>[qt(2,26,2,o,0),mm]),...[-7,-3.5,0,3.5,7].map(o=>[qt(.8,21,.8,o,.7),s2]),...[-9,9].map(o=>[qt(6,3,9,o,-12.6),r2])],10),roll:({y:o})=>-1.5*Math.min(1,Math.max(0,(-57-o)/11))},pipe_stack:{shape:qr([...r(-8.5,-4,7.8),...r(8.5,-4,7.8),...r(0,9.6,7.8)],6)},pipe:{shape:qr(r(0,0,7.8),18),roll:({tick:o,e:a})=>o*.2+a},sand_mound:{shape:ld(e,4,22,17)}};for(let{shape:o}of Object.values(s))o.draw=()=>{};return{...s,...O_(t)}}var t2,fd,n2,i2,mm,r2,s2,o2,_y,gm,zi,xm,a2,l2,u2,by=Dt(()=>{"use strict";Et();Kt();Co();ql();Hv();Zv();_i();l_();rm();A_();I_();hm();cm();am();dm();fm();vy();t2={...Bv,from:0,foot:13883870,light:14870768,grey:1},fd=55,n2=8747106,i2=10128758,mm=9279388,r2=10499112,s2=10134440,o2=10133668,_y=3816770,gm=[1,.31,.85],zi=(n,e,t,i,r,s,o=0)=>Yp("crack",n,e,t,r,s).slice(0,Math.ceil(9*i)).map((a,l)=>({...a,x:n+(a.x-n)*.35*i,vx:a.vx*1.6+o*(.6+l*.12),vy:-1.1-l*7%9*.32*(.6+i),gravity:.11,drag:.02,from:3+4*i,to:8+13*i,life:26+l*11%16,start:[.54,.48,.39],end:[.44,.4,.34],alpha:.9})),xm=12,a2=70,l2=()=>{let n=qr([[qt(13,6,11,0,0),n2],[qt(8,7,8,4,2,2,.5),i2]],xm),e=new Ne,t=new Ne;return{object:n.object,show(i,r){if(n.start(),r>=0&&r<a2)for(let s=0;s<xm;s++){let o=s/(xm-1)*2-1,a=2.6+s*7%5*.45,l=_t+2+a*r-.075*r*r;l>_t-4&&n.put(e.makeTranslation(i+o*(30+r*1.1),l,-44-s*5%4*9).multiply(t.makeRotationZ(r*.09*(o+.2)+s)))}n.done()}}};u2=async({ir:n,model:e,picture:t})=>{let[i,r,s,o,a,l,c]=await Promise.all([D_(t),a_({model:e,picture:t}),W_({model:e,picture:t}),$_(t),M_(t),t("dark-tower.webp"),t("clouds-high.webp")]),u=xy(a,l,o),h=Kv(c),d=w_(),f=C_(5),m={object:new tt,far:new Ee,glint:new Ee},y=n.enemyNames.map(L=>["rubble","rubble_at","load","stuck_girder"].includes(L)),g=new Float32Array(512),p=U_(n),x=l2(),v=null,_={x:0,tick:-999},M=0,S=kv([t2],m,u.lit,[]),b=n.enemyNames.indexOf("wrecking_ball"),E=n.enemyNames.indexOf("boss_gorilla"),R=n.enemyNames.indexOf("sand_mound"),T=n.enemyNames.map(L=>L==="takeover_ball"),I={...c2(s,o.sand,i),takeover_ball:f.shape,scout:r.shapes.scout};return{object:new tt().add(S.object,h.object,u.object,d.object,p.object,x.object),sky:S,shapes:I,characters:{gorilla:Y_(n,s)},edge:()=>!0,tick({prev:L,cur:H,moved:C}){let Z=[],B=[],D=H[0],J=0,P=j=>{let G=n.enemyNames.indexOf(j);for(let q=0;q<512;q++)if(H[Ce(q)+0]&&H[Ce(q)+2]===G)return Ce(q);return-1},k=P("boss_gorilla"),W=k<0?238:H[k+4]/65536,K=k<0?113:H[k+5]/65536;M>D&&(M=0);let V=Ni(H,n,"gorilla_rises");if(V&&V<=Er[1]&&rc.forEach((j,G)=>{let q=um(G,V),he=160+q.x,Q=-q.z,pe=oe=>B.push(...Xh(he,142,Q-14,D,C).map(ce=>({...ce,vx:ce.vx*oe,vy:ce.vy*oe,from:ce.from*oe*.5,to:ce.to*oe*.66,start:gm})));V===18*G+1&&B.push(...Xh(174,26,1050,D,C)),V===po[G]+1&&pe(.6),V===ic[G]&&(pe(1),J+=2,Z.push({type:"sound",kind:"boom-part",x:he,y:140,z:Q}),B.push(...zi(he,160,Q-4,1,D,C))),V>po[G]&&(V+G*2)%5===1&&Z.push({type:"hit",kind:"parked_machines",x:he+(V*7+G*5)%31-15,y:146,z:Q}),V>Er[0]&&(V+G)%6===0&&B.push(...zi(he,166,Q+6,.35,D,C))}),V&&V<=po[4]+1)for(let j=0;j<512;j++){let G=Ce(j),q=H[G+6]/65536,he=1+q/336;H[G+0]&&T[H[G+2]]&&B.push(...[0,1].map(Q=>({...Xh(H[G+4]/65536,H[G+5]/65536,q+3,D,C)[0],cell:-1,from:(Q?5:13)*he,to:3*he,life:Q?24:14,start:Q?[1,.75,.95]:gm,end:gm,alpha:Q?1:.7,glow:0})))}if(V>Er[0]&&V<Er[1]&&(J+=.5),qn(H,n,"gorilla_locks")){J+=5,B.push(...zi(200,166,0,.9,D,C,-1),...zi(262,166,0,.9,D,C,1));for(let[j,G]of[[214,100],[238,118],[262,104]])Z.push({type:"hit",kind:"parked_machines",x:j,y:G,z:-24})}if(v&&v.tick>D&&(v=null),_.tick>D&&(_={x:0,tick:-999}),qn(H,n,"gorilla_races")&&(v={way:"race",tick:D}),qn(H,n,"gorilla_leaps")&&(v={way:"leap",tick:D}),qn(H,n,"street_breaks")&&(v=null),qn(H,n,"gorilla_stomps")){_={x:W-210,tick:D};for(let[j,G]of[[-50,0],[-95,3],[0,3],[60,6]])B.push(...zi(W+j,166,0,1,D+G,C))}D-_.tick<14&&(J+=1.6);let U=v?.way==="race"?D-v.tick:0;U>63&&U<92&&U%2&&B.push(...zi(W+30,167,8,.45,D,C,1)),!M&&U>63&&W-100<160+dd.x+10&&(M=D),M&&D-M<12&&(B.push(...zi(160+dd.x+D-M,156,14,1,D,C,-1.6)),J+=1);let X=P("wrecking_ball");qn(H,n,"ball_lands")&&X>=0&&(B.push(...zi(H[X+4]/65536,166,0,.8,D,C)),J+=2),qn(H,n,"hatch_out")&&Z.push({type:"blast",kind:"boss_gorilla",x:W-34,y:K-6,z:-20,value:30});let F=Ni(H,n,"street_breaks");if(F&&F<130&&F%9===1&&(Z.push({type:"blast",kind:"boss_gorilla",x:W+F*37%70-35,y:Math.min(165,K+F*53%80-40),z:-20,value:16}),J+=1),F===fd&&(B.push(...zi(232,164,0,1,D,C,-1),...zi(232,164,0,1,D+4,C,1)),J+=4),F>fd&&F<fd+170)for(let j of[-1,1])for(let G=0;G<4;G++){let q=58-(F*13+G*31)%22,[he]=Yp("crack",232,168,0,D+G*7+j,C);B.push({...he,x:232+j*q,y:165+(F*5+G*3)%7,z:20-(F*11+G*17)%40,vx:-j*1.1,vy:.1,gravity:.07,drag:0,from:7,to:14,life:30,start:[.56,.5,.4],end:[.3,.27,.22],alpha:.95})}for(let j=0;j<512;j++)if(H[Ce(j)+0]&&n.enemyNames[H[Ce(j)+2]]==="street_wave"&&D%2){let[G]=bs({type:"hit",kind:"",x:H[Ce(j)+4]/65536+D*7%15-4,y:154,z:0},void 0,D,C).slice(1);B.push({...G,vx:D*5%9*.22-.4,vy:-1.4-D*11%7*.2,gravity:.09,from:3.2,to:1,life:24,start:[1,.9,.6],end:[1,.35,.05]})}for(let j=0;j<512;j++){let G=Ce(j),q=L[G+5]/65536;if(!L[G+0]||!y[L[G+2]]||q<130)continue;(H[G+0]?H[G+5]===L[G+5]&&q-g[j]>1:q>145)&&B.push(...zi(L[G+4]/65536,166,6,.5,D,C))}g.forEach((j,G)=>{g[G]=L[Ce(G)+0]?L[Ce(G)+5]/65536:999});for(let j=0;j<512;j++){let G=Ce(j);if(!(!L[G+0]||L[G+2]!==R))for(let q=0;q<2048;q++){let he=jt(q);L[he+0]&&!H[he+0]&&L[he+1]===1&&Math.abs(L[he+2]-L[G+4])/65536<34&&Math.abs(L[he+3]-L[G+5])/65536<14&&B.push(...zi(L[he+2]/65536+6,L[he+3]/65536,0,.4,D,C,-.6))}}if(X>=0&&L[X+0]&&L[X+2]===b)for(let j=0;j<2048;j++){let G=jt(j);if(!L[G+0]||H[G+0]||L[G+1]!==1)continue;let q=(L[G+2]+L[G+5])/65536,he=(L[G+3]+L[G+6])/65536;Math.hypot(q-H[X+4]/65536,he-H[X+5]/65536)<15&&B.push(...bs({type:"hit",kind:"wrecking_ball",x:q,y:he,z:0},void 0,D,C))}return{events:Z,births:B,shake:J}},render(L,H,C,Z){let B=Ni(L,n,"gorilla_rises"),D=B?B+H-L[0]:0,J=rc[po.findIndex(V=>D<V)];f.aim(B&&J?{x:J.x,y:-52,z:J.z}:void 0),S.at(0),u.render(H,C,D,M?Math.max(0,1-(H-M)/12):1),d.render(1,H,C),h.render({moved:0,now:H},Z??{flown:C}),p.render(L,H,v?.way??null,H-(v?.tick??0)),x.show(_.x,H-_.tick);let P=Ni(L,n,"street_breaks")+H-L[0]-fd,k=Ni(L,n,"street_breaks")?Math.max(0,Math.min(1,P/14)):0,W=Array.from({length:512},(V,U)=>Ce(U)).find(V=>L[V+0]&&L[V+2]===E),K=W===void 0?999:113-L[W+5]/65536;return u.him.set(W===void 0?0:L[W+4]/65536-146,62,k>0||L[W+6]>>16>30||W===void 0?0:.6*Math.max(0,1-Math.max(0,K-35)/50),0),u.hole.visible=k>0,u.hole.scale.set(58*k+.01,1,34*k+.01),{rise:0,dry:!0}}}}});var de={END:0,WAIT:1,JMP:2,REP_INIT:3,REP_NEXT:4,PAR:5,RACE:6,MOVE:7,FIRE_AIMED:8,FIRE_ANGLE:9,SPAWN:10,WAIT_CLEAR:11,SCORE:12,SWING:13,WAIT_UNTIL:14,SPAWN_SELF:15,MOVE_PLAYER:16,WAIT_HP:17,PART:18,WAIT_PARTS:19,ARMOR:20,SCROLL:21,GROUND:22,TRACK:23,CHARGE:24,BEAM:25,MOVE_PLAYER_X:26,BLAST:27,WAIT_BLAST:28,LEAVE:29,FLOOR:32,WEAPONS:33,BLAST_RESET:30,MOVE_TO:31,MOVE_THROUGH:34,MOVE_PLAYER_Y:35,CHOOSE:36,SIGNAL:37,LEG:38,MOVE_PLAYER_Y_WITHIN:39,DOCK:40,WAIT_BEHIND:41},Ld=["side","behind","top","front"];function mc(...n){let e=2166136261;for(let t of n)for(let i=0;i<t.length;i++){let r=t[i];for(let s=0;s<32;s+=8)e^=r>>>s&255,e=Math.imul(e,16777619)}return(e>>>0).toString(16).padStart(8,"0")}function Nd(n,e){let t=n[e];return t^=t<<13,t^=t>>>17,t^=t<<5,n[e]=t,t>>>0}Kt();var bc=1e4,Xb=0,kd=1,Hd=-1,xc=400*65536,bo=0;function S0(n,e){for(let t=0;t<1024;t++){if(n[19]===2)return;let i=Fn(t);n[i+0]===1&&n[i+2]<=n[0]&&(bo=bc,$d(n,e,t))}}function qd(n,e,t,i,r,s=0,o=0,a=0){let l=0;for(;l<1024&&n[Fn(l)+0]!==0;)l++;if(l===1024)return n[22]++,-1;let c=Fn(l);return n.fill(0,c,c+16),n[c+0]=1,n[c+12]=s,n[c+13]=o,n[c+14]=a,n[c+1]=t,n[c+2]=n[0],n[c+3]=i,n[c+4]=i>=0?n[Ce(i)+1]:0,n[c+5]=r,$d(n,e,l),l}function Ec(n,e){n[Fn(e)+0]=0,e===0&&n[19]===0&&(n[19]=1)}function T0(n,e){for(let t=0;t<1024;t++)n[Fn(t)+0]!==0&&n[Fn(t)+5]===e&&T0(n,t);Ec(n,e)}function w0(n,e,t){for(let i=0;i<1024;i++)i!==t&&n[Fn(i)+0]!==0&&n[Fn(i)+5]===e&&T0(n,i)}function qb(n,e,t,i){let r=Fn(t);n[r+7]===kd?(w0(n,t,i),n[r+6]=Hd):n[r+6]--,n[r+0]===2&&n[r+6]<=0&&(n[r+0]=1,$d(n,e,t))}function Yb(n,e,t){let i=n[Fn(t)+5];Ec(n,t),i>=0&&qb(n,e,i,t)}function $b(n,e){n[19]=2,n[20]=e}function A0(n,e){return`${n.file}:${n.sourceMap[e[20]]}: script ran ${bc} instructions in one tick without waiting (loop without wait?)`}function Kb(n){let e=0;for(let t=0;t<512;t++)e+=n[Ce(t)+0];return e}function Zb(n,e){let t=0,i=n[Ce(e)+1];for(let r=0;r<512;r++){let s=Ce(r);n[s+0]&&n[s+15]===e&&n[s+16]===i&&t++}return t}function jb(n,e,t,i,r,s,o=-1){let a=0;for(;a<512&&n[Ce(a)+0];)a++;if(a===512)return n[22]++,-1;let l=Ce(a);if(n.fill(0,l,l+24),n[l+0]=1,n[l+15]=o,o>=0){let u=Ce(o);n[l+16]=n[u+1],n[l+17]=i-n[u+4],n[l+18]=r-n[u+5],n[l+19]=s-n[u+6]}n[l+1]=++n[21],n[l+2]=t,n[l+3]=e.enemies[t*4],n[l+4]=i,n[l+5]=r,n[l+6]=s;let c=e.enemies[t*4+2];return c>=0&&qd(n,e,c,a,-1),a}function Yd(n,e,t){Ca(n,t);let i=e.enemies[n[Ce(t)+2]*4+3];if(i>=0){bo=bc;let r=Ce(t);qd(n,e,i,-1,-1,n[r+4],n[r+5],n[r+6])}}function Ca(n,e){let t=Ce(e);n[t+0]=0;for(let i=0;i<512;i++){let r=Ce(i);n[r+0]&&n[r+15]===e&&n[r+16]===n[t+1]&&Ca(n,i)}for(let i=0;i<1024;i++){let r=Fn(i);n[r+0]!==0&&n[r+3]===e&&n[r+4]===n[t+1]&&Ec(n,i)}}var Ii={fireAimed:(n,e,t)=>{},blast:(n,e,t,i)=>{},track:(n,e,t,i)=>{},fireAngle:(n,e,t,i)=>{},swing:(n,e,t)=>{n[11]=e}};function Od(n,e,t,i){i?n[Ce(e)+20]|=t:n[Ce(e)+20]&=~t}function $d(n,e,t){let i=Fn(t),r=e.code,s=n[i+3];if(s>=0&&(!n[Ce(s)+0]||n[Ce(s)+1]!==n[i+4]))return Ec(n,t);let o=n[i+1];for(;;){if(n[19]===2)return;if(--bo<0)return $b(n,o);switch(r[o]){case de.END:return Yb(n,e,t);case de.WAIT:n[i+2]=n[0]+r[o+1],n[i+1]=o+2;return;case de.WAIT_UNTIL:if(n[0]<n[30]+r[o+1]){n[i+2]=n[30]+r[o+1],n[i+1]=o;return}o+=2;break;case de.WAIT_CLEAR:if(Kb(n)>0){n[i+2]=n[0]+1,n[i+1]=o;return}o+=1;break;case de.JMP:o=r[o+1];break;case de.REP_INIT:n[i+8+r[o+1]]=r[o+2],o+=3;break;case de.REP_NEXT:o=--n[i+8+r[o+1]]>0?r[o+2]:o+3;break;case de.PAR:case de.RACE:{let a=r[o+1];n[i+0]=3,n[i+7]=r[o]===de.RACE?kd:Xb,n[i+6]=a,n[i+1]=o+2+a;let l=!1;for(let c=0;c<a&&n[i+6]!==Hd;c++)if(qd(n,e,r[o+2+c],s,t,n[i+12],n[i+13],n[i+14])<0&&(l=!0,n[i+7]===kd?(w0(n,t,-1),n[i+6]=Hd):n[i+6]--),n[19]===2)return;if(n[i+6]>0){n[i+0]=2;return}if(n[i+0]=1,o+=2+a,l){n[i+2]=n[0]+1,n[i+1]=o;return}break}case de.MOVE:case de.MOVE_TO:case de.MOVE_PLAYER_X:case de.MOVE_PLAYER_Y:case de.MOVE_PLAYER_Y_WITHIN:case de.MOVE_PLAYER:{let a=Ce(s),l=n[a+15]>=0,c=r[o]===de.MOVE_PLAYER_Y_WITHIN,u=c||r[o]===de.MOVE_PLAYER_Y,h=u||r[o]===de.MOVE_PLAYER||r[o]===de.MOVE_PLAYER_X,d=r[o+(h?1:4)];if(n[a+7]=l?n[a+17]:n[a+4],n[a+8]=l?n[a+18]:n[a+5],n[a+9]=l?n[a+19]:n[a+6],n[a+10]=u?0:h?n[3]-n[a+4]:r[o+1],n[a+11]=r[o]===de.MOVE_PLAYER_X?0:h?n[4]-n[a+5]:r[o+2],n[a+12]=h?0:r[o+3],c){let f=r[o+2],m=l?n[a+18]:0;n[a+11]=Math.max(-f-m,Math.min(f-m,n[a+11]))}r[o]===de.MOVE_TO&&(n[a+10]-=n[a+7],n[a+11]-=n[a+8],n[a+12]-=n[a+9]),d<0&&(d=Math.max(1,Math.ceil(Math.sqrt(n[a+10]**2+n[a+11]**2+n[a+12]**2)/-d))),n[a+13]=0,n[a+14]=d,n[i+2]=n[0]+d,n[i+1]=o+(c?3:h?2:5);return}case de.MOVE_THROUGH:{let a=Ce(s),l=n[3]-n[a+4],c=n[4]-n[a+5],u=Math.sqrt(l*l+c*c),h=n[a+15]>=0?17:4;n[a+7]=n[a+h],n[a+8]=n[a+h+1],n[a+9]=n[a+h+2],n[a+10]=u?Math.trunc(l*xc/u):-xc,n[a+11]=u?Math.trunc(c*xc/u):0,n[a+12]=0,n[a+13]=0,n[a+14]=Math.ceil(xc/r[o+1]),n[i+2]=n[0]+n[a+14],n[i+1]=o+2;return}case de.CHOOSE:o=r[o+2+Nd(n,1)%r[o+1]];break;case de.WAIT_HP:if(n[Ce(s)+3]>=r[o+1]){n[i+2]=n[0]+1,n[i+1]=o;return}o+=2;break;case de.WAIT_BEHIND:if(n[i+12]=n[3]<r[o+1]?n[i+12]||n[0]+1:0,!n[i+12]||n[0]+1-n[i+12]<r[o+2]){n[i+2]=n[0]+1,n[i+1]=o;return}n[i+12]=0,o+=3;break;case de.WAIT_PARTS:if(Zb(n,s)>0){n[i+2]=n[0]+1,n[i+1]=o;return}o+=1;break;case de.ARMOR:Od(n,s,1,r[o+1]),o+=2;break;case de.TRACK:Ii.track(n,s,r[o+1],r[o+2]),o+=3;break;case de.CHARGE:case de.BEAM:n[Ce(s)+23]=r[o]===de.CHARGE?r[o+1]:-r[o+1],n[i+2]=n[0]+r[o+1],n[i+1]=o+2;return;case de.BLAST:Ii.blast(n,e,s,r[o+1]),o+=2;break;case de.BLAST_RESET:Od(n,s,4,0),o+=1;break;case de.WAIT_BLAST:if(!(n[Ce(s)+20]&4)){n[i+2]=n[0]+1,n[i+1]=o;return}o+=1;break;case de.LEAVE:return Ca(n,s);case de.GROUND:Od(n,s,2,r[o+1]),o+=2;break;case de.WEAPONS:if(n[28]=1-r[o+1],n[28]&&n[0]===0)for(let a=0;a<2048;a++)n[jt(a)+0]=0;o+=2;break;case de.LEG:n[29]++,n[30]=n[0],o++;break;case de.DOCK:n[31]=r[o+1],o+=2;break;case de.FLOOR:n[27]=r[o+1],o+=2;break;case de.SCROLL:n[24]=r[o+1],n[26]=1,o+=2;break;case de.FIRE_AIMED:Ii.fireAimed(n,s,r[o+1]),o+=2;break;case de.FIRE_ANGLE:Ii.fireAngle(n,s,r[o+1],r[o+2]),o+=3;break;case de.SPAWN:case de.SPAWN_SELF:case de.PART:{n[i+1]=o+5;let a=r[o],l=s>=0?Ce(s):-1,c=a===de.SPAWN?0:l>=0?n[l+4]:n[i+12],u=a===de.SPAWN?0:l>=0?n[l+5]:n[i+13],h=a===de.SPAWN?0:l>=0?n[l+6]:n[i+14],d=bo;if(bo=bc,jb(n,e,r[o+1],c+r[o+2],u+r[o+3],h+r[o+4],a===de.PART?s:-1),bo=d,n[i+0]!==1)return;o+=5;break}case de.SIGNAL:{let a=sr(r[o+1]);n[a+1]=n[0]+1,n[a]||=n[a+1],o+=2;break}case de.SCORE:n[2]+=r[o+1],o+=2;break;case de.SWING:if(Ii.swing(n,r[o+1],r[o+2]),r[o+2]>0){n[i+2]=n[0]+r[o+2],n[i+1]=o+3;return}o+=3;break;default:throw new Error(`bad opcode ${r[o]} at ${o}`)}}}var Ia=[0,402,804,1206,1608,2010,2412,2814,3216,3617,4019,4420,4821,5222,5623,6023,6424,6824,7224,7623,8022,8421,8820,9218,9616,10014,10411,10808,11204,11600,11996,12391,12785,13180,13573,13966,14359,14751,15143,15534,15924,16314,16703,17091,17479,17867,18253,18639,19024,19409,19792,20175,20557,20939,21320,21699,22078,22457,22834,23210,23586,23961,24335,24708,25080,25451,25821,26190,26558,26925,27291,27656,28020,28383,28745,29106,29466,29824,30182,30538,30893,31248,31600,31952,32303,32652,33e3,33347,33692,34037,34380,34721,35062,35401,35738,36075,36410,36744,37076,37407,37736,38064,38391,38716,39040,39362,39683,40002,40320,40636,40951,41264,41576,41886,42194,42501,42806,43110,43412,43713,44011,44308,44604,44898,45190,45480,45769,46056,46341,46624,46906,47186,47464,47741,48015,48288,48559,48828,49095,49361,49624,49886,50146,50404,50660,50914,51166,51417,51665,51911,52156,52398,52639,52878,53114,53349,53581,53812,54040,54267,54491,54714,54934,55152,55368,55582,55794,56004,56212,56418,56621,56823,57022,57219,57414,57607,57798,57986,58172,58356,58538,58718,58896,59071,59244,59415,59583,59750,59914,60075,60235,60392,60547,60700,60851,60999,61145,61288,61429,61568,61705,61839,61971,62101,62228,62353,62476,62596,62714,62830,62943,63054,63162,63268,63372,63473,63572,63668,63763,63854,63944,64031,64115,64197,64277,64354,64429,64501,64571,64639,64704,64766,64827,64884,64940,64993,65043,65091,65137,65180,65220,65259,65294,65328,65358,65387,65413,65436,65457,65476,65492,65505,65516,65525,65531,65535,65536];function Ls(n,e){let t=n>>16,i=n&65535;return Math.imul(t,e)+Math.floor(i*e/65536)|0}function rs(n){let e=n&1023,t=e&255;switch(e>>8){case 0:return Ia[t];case 1:return Ia[256-t];case 2:return-Ia[t]|0;default:return-Ia[256-t]|0}}Kt();var Jb=[[1,0,0,-1],[1,0,0,-1],[0,1,1,0],[-1,0,0,-1]],Qb=120;function R0(n,e,t){n[12]=n[11],n[11]=e,n[13]=n[0],n[14]=t,Kd(n)}var e1=n=>n[0]-n[13]<n[14];function Oa(n){return n[0]-n[13]>=n[14]>>1?n[11]:n[12]}function Kd(n){let e=Jb[Oa(n)];n[15]=e[0],n[16]=e[1],n[17]=e[2],n[18]=e[3]}function C0(n,e){let t=e>>gc&7;t>0&&t<=4&&!e1(n)&&R0(n,t-1,Qb)}Ii.swing=R0;Kt();var Ei=65536,wc=163840,Us=4,i1=6,P0=8*Ei,r1=12,Zd=6*Ei,s1=43,o1=20,Ac=4*Ei,L0=16,a1=60,l1=10,c1=32,ss=0,k0=1,u1=4,h1=8*1200*Ei;function d1(n){if(n<2)return n;let e=n,t=Math.floor((e+1)/2);for(;t<e;)e=t,t=Math.floor((e+Math.floor(n/e))/2);return e}function Yi(n,e,t,i,r,s,o,a,l,c){let u=0;for(;u<2048&&n[jt(u)+0];)u++;if(u===2048){n[22]++;return}let h=jt(u);n[h+0]=1,n[h+1]=e,n[h+2]=t,n[h+3]=i,n[h+4]=r,n[h+5]=s,n[h+6]=o,n[h+7]=a,n[h+8]=l,n[h+9]=c}var Ao=n=>rs(n+256),ef=(n,e)=>{let t=Oa(n);return t!==1&&t!==3&&Math.abs(n[e+6]>>16)>Ma};function f1(n,e,t){let i=Ce(e);if(ef(n,i))return;let r=(n[3]>>16)-(n[i+4]>>16),s=(n[4]>>16)-(n[i+5]>>16),o=-(n[i+6]>>16),a=d1(r*r+s*s+o*o);if(a===0)return Yi(n,2,n[i+4],n[i+5],n[i+6],t,0,0,ss,0);Yi(n,2,n[i+4],n[i+5],n[i+6],Math.trunc(t*r/a),Math.trunc(t*s/a),Math.trunc(t*o/a),ss,0)}function p1(n,e,t,i){let r=Ce(e);ef(n,r)||Yi(n,2,n[r+4],n[r+5],n[r+6],Ls(i,Ao(t)),Ls(i,rs(t)),0,ss,t)}Ii.fireAimed=f1;Ii.fireAngle=p1;var m1=4,g1=3,Ua=(n,e,t)=>Ao(t)*((n[4]>>16)-(n[e+5]>>16))-rs(t)*((n[3]>>16)-(n[e+4]>>16));function x1(n,e,t,i){let r=Ce(e),s=Rc(n[r+22],t,i);for(let o=0;o<m1;o++)if(s<i&&Ua(n,r,s)>0&&Ua(n,r,s+1)>=0)s++;else if(s>t&&Ua(n,r,s)<0&&Ua(n,r,s-1)<=0)s--;else break;n[r+22]=s}Ii.track=x1;function v1(n,e,t,i){let r=Ce(t);if(ef(n,r))return;let s=n[r+4]>>16,o=n[r+5]>>16,a=n[r+6]>>16;n[6]===0&&tf((n[3]>>16)-s,(n[4]>>16)-o,a,i+Us)&&Tc(n);for(let l=0;l<512;l++){let c=Ce(l);l===t||!n[c+0]||ka((n[c+4]>>16)-s,(n[c+5]>>16)-o,(n[c+6]>>16)-a,e.enemies[n[c+2]*4+1],i)&&(n[c+20]|=4)}}Ii.blast=v1;var _1=(n,e)=>{let t=n[e+22];return Ao(t)*((n[3]>>16)-(n[e+4]>>16))+rs(t)*((n[4]>>16)-(n[e+5]>>16))>0&&Math.abs(Ua(n,e,t))<=(g1+Us)*Ei&&Math.abs(n[e+6]>>16)<=Ma},Rc=(n,e,t)=>n<e?e:n>t?t:n,N0=(n,e,t)=>(e&t)!==0&&(n[10]&t)===0;function y1(n,e){if(n[7]>0&&n[7]--,n[23]>0&&n[23]--,!(e&Ke.FIRE)||n[28])return;let t=n[3],i=n[4],r=Oa(n),s=r===1||r===3,o=r===3?-1:1;if(n[7]===0&&(n[7]=i1,s?Yi(n,1,t,i,0,0,0,o*P0,ss,0):Yi(n,1,t,i,0,P0,0,0,ss,0)),n[23]===0)if(n[8]===0){n[23]=r1;for(let a=-1;a<=1;a++)if(s)Yi(n,1,t,i,0,a*Ei,0,o*Zd,ss,0);else{let l=a*s1&1023;Yi(n,1,t,i,0,Ls(Zd,Ao(l)),Ls(Zd,rs(l)),0,ss,l)}}else n[23]=o1,s?Yi(n,1,t,i,0,0,0,o*Ac,ss,0):Yi(n,1,t,i,0,Ac,0,0,k0,0)}function b1(n,e){if(!(n[9]<=0)){n[9]--;for(let t=0;t<2048;t++)n[jt(t)+1]===2&&(n[jt(t)+0]=0);for(let t=0;t<512;t++){let i=Ce(t);!n[i+0]||Math.abs(n[i+6]>>16)>c1||(n[i+3]-=l1,n[i+3]<=0&&Yd(n,e,t))}}}var D0=(n,e)=>{let t=e-n,i=Rc(Math.trunc(t/14),-O0,O0);return Math.abs(t)<=Ei/8?e:n+(Math.abs(i)<Ei/8?Math.sign(t)*(Ei/8):i)};function H0(n,e,t){C0(n,t);let i=(t&Ke.RIGHT?1:0)-(t&Ke.LEFT?1:0),r=(t&Ke.UP?1:0)-(t&Ke.DOWN?1:0),s=n[15]*i+n[17]*r,o=n[16]*i+n[18]*r;n[31]?(n[3]=D0(n[3],(n[31]>>16)*Ei),n[4]=D0(n[4],(n[31]&65535)*Ei)):(n[3]=Rc(n[3]+s*wc,0,320*Ei),n[4]=Rc(n[4]+o*wc,0,n[27]||180*Ei)),n[6]>0&&n[6]--,N0(n,t,Ke.SWITCH)&&(n[8]^=1),N0(n,t,Ke.BOMB)&&b1(n,e),y1(n,t),n[10]=t}var O0=1.4*65536|0,E1=4,M1=(n,e)=>{let t=0;for(let i=n[e+15];i>=0&&t<E1;i=n[Ce(i)+15])t++;return t};function z0(n){n[25]=(n[25]+n[24])%h1;let e=0;for(let t=0;t<=e;t++)for(let i=0;i<512;i++){let r=Ce(i);if(!n[r+0])continue;let s=M1(n,r),o=s>0;if(s>e&&(e=s),s===t){if(n[r+23]&&(n[r+23]-=Math.sign(n[r+23])),t===0&&n[r+21]>0&&n[r+21]--,t===0&&n[r+20]&2&&(n[r+4]-=n[24],n[r+7]-=n[24]),n[r+13]<n[r+14]){let a=++n[r+13],l=n[r+14],c=o?17:4;n[r+c]=n[r+7]+Math.trunc(n[r+10]*a/l),n[r+c+1]=n[r+8]+Math.trunc(n[r+11]*a/l),n[r+c+2]=n[r+9]+Math.trunc(n[r+12]*a/l)}if(o){n[r+21]>0&&n[r+21]--;let a=Ce(n[r+15]);n[r+4]=n[a+4]+n[r+17],n[r+5]=n[a+5]+n[r+18],n[r+6]=n[a+6]+n[r+19]}}}}function S1(n,e,t){let i=-1,r=1/0;for(let s=0;s<512;s++){let o=Ce(s);if(!n[o+0])continue;let a=(n[o+4]>>16)-e,l=(n[o+5]>>16)-t,c=n[o+6]>>16,u=a*a+l*l+c*c;u<r&&(i=s,r=u)}return i}function G0(n){for(let e=0;e<2048;e++){let t=jt(e);if(n[t+0]){if(n[t+8]===k0){let i=n[t+2]>>16,r=n[t+3]>>16,s=S1(n,i,r),o=n[t+9];if(s>=0){let a=(n[Ce(s)+4]>>16)-i,l=(n[Ce(s)+5]>>16)-r,c=Ao(o)*l-rs(o)*a;c>0?o=o+L0&1023:c<0&&(o=o-L0&1023)}n[t+9]=o,n[t+5]=Ls(Ac,Ao(o)),n[t+6]=Ls(Ac,rs(o))}n[t+2]+=n[t+5],n[t+3]+=n[t+6],n[t+4]+=n[t+7]}}}function tf(n,e,t,i){return n*n+e*e<=i*i&&Math.abs(t)<=i}function ka(n,e,t,i,r){let s=(i&65535)+r,o=i>>16;return o===0?tf(n,e,t,s):Math.abs(n)<=s&&Math.abs(e)<=o+r&&Math.abs(t)<=o+r}function Tc(n){n[5]++,n[6]=a1}var T1=(n,e)=>n<0||n>320||e<0||e>180;function V0(n,e){let t=Oa(n)===0,i=n[3]>>16,r=n[4]>>16;for(let s=0;s<2048;s++){let o=jt(s);if(!n[o+0])continue;let a=n[o+2]>>16,l=n[o+3]>>16,c=n[o+4]>>16;if(n[o+1]===2){n[6]===0&&tf(a-i,l-r,c,Us)&&(n[o+0]=0,Tc(n));continue}if(!(t&&T1(a,l)))for(let u=0;u<512;u++){let h=Ce(u);if(!n[h+0])continue;let d=e.enemies[n[h+2]*4+1];if(ka(a-(n[h+4]>>16),l-(n[h+5]>>16),c-(n[h+6]>>16),d,0)){if(n[o+0]=0,n[h+20]&1)break;n[h+21]=u1,--n[h+3]<=0&&Yd(n,e,u);break}}}if(!(n[6]>0))for(let s=0;s<512;s++){let o=Ce(s);if(!n[o+0]||e.harmless[n[o+2]])continue;if(n[o+23]<0&&_1(n,o))return Tc(n);let a=e.enemies[n[o+2]*4+1];if(ka((n[o+4]>>16)-i,(n[o+5]>>16)-r,n[o+6]>>16,a,Us))return Tc(n)}}var F0=(n,e,t)=>n<-40||n>360||e<-40||e>220||t<-400||t>1200;function W0(n,e){for(let i=0;i<512;i++){let r=Ce(i);if(n[r+15]>=0||e.boss[n[r+2]])continue;let s=e.enemies[n[r+2]*4+1],o=s>>16?s&65535:0,a=n[r+4]>>16;n[r+0]&&F0(a<160?a+o:a-o,n[r+5]>>16,n[r+6]>>16)&&Ca(n,i)}let t=n[11]!==n[12]&&n[0]-n[13]===n[14]>>1;for(let i=0;i<2048;i++){let r=jt(i);n[r+0]&&(F0(n[r+2]>>16,n[r+3]>>16,n[r+4]>>16)||t&&n[r+1]===1)&&(n[r+0]=0)}}Kt();function w1(n,e){let t=new Int32Array(49312);t[1]=e>>>0||1,t[3]=40<<16,t[4]=90<<16,t[9]=3,t[15]=1,t[18]=-1;let i=Fn(0);return t[i+0]=1,t[i+1]=n.stagePc,t[i+3]=-1,t[i+5]=-1,t}function A1(n,e,t){return n[19]===2?n[19]:(H0(n,e,t),S0(n,e),n[19]===2?n[19]:(z0(n),G0(n),V0(n,e),W0(n,e),Kd(n),n[0]++,n[19]))}function Ro(n,e){let t=w1(n,e),i=t.subarray(0,sr(n.signals.length));return{state:t,step:r=>A1(t,n,r),hash:()=>mc(i)}}Kt();Co();var of={gun:["Wapen bij de start",1,1,5,1],lives:["Levens",3,1,9,1],shield:["Schild: treffers",1,0,5,1],shieldSeconds:["Schild: seconden tot weer vol",12,1,20,.5],safeSeconds:["Onkwetsbaar na leven kwijt (s)",2,.5,5,.5],extraLife:["Extra leven bij score",5e4,1e3,5e5,1e3],bombs:["Bommen",1,0,9,1],fullGun:["Vol wapen: extra schoten per s",12,0,40,1],powerUpGap:["Power-up uit zwerm: minste tijd ertussen (s)",20,0,120,5],powerUpPoints:["Power-up bij vol wapen: punten",500,0,5e3,100],maxMultiplier:["Multiplier: hoogste",8,1,20,1],hitsPerStep:["Multiplier: treffers per stap (\xD7 stand)",24,1,60,1],multiplierSeconds:["Multiplier: seconden tot stap terug",1.5,.5,10,.5],hitPoints:["Punten per treffer",10,0,100,1],phaseBonus:["Fasebonus",1e3,0,1e4,100],credits:["Credits per hele formatie",100,0,1e3,10],phaseSeconds:["Baasfase: langste duur (s)",35,5,180,5],chaseSeconds:["Achtervolging: langste duur (s)",45,5,180,5],fierce:["Baas feller bij hoogste multiplier (% sneller, 0 = uit)",0,0,100,10]},R1=Object.keys(of),Y0=Object.fromEntries(R1.map(n=>[n,of[n][1]])),Pc=({gun:n=Y0.gun})=>({...Y0,gun:n});var Ic=5,C1=30,I1=5,$0=60,K0=5,Z0=3/8,P1=45,L1=12,N1=.6,j0=3,Io=n=>structuredClone(n),Sn=n=>n>>16,D1=(n,{fierce:e,maxMultiplier:t})=>e/100*Math.max(0,Math.min(1,(n/t-Z0)/(1-Z0)));function O1(n,e){for(let t=0;t<512;t++){let i=Ce(t);if(!(!n[i+0]||!e.boss[n[i+2]]||n[i+23]||n[i+20]&1)){n[i+14]-n[i+13]>1&&n[i+13]++;for(let r=0;r<1024;r++){let s=Fn(r);n[s+0]===1&&n[s+3]===t&&n[s+4]===n[i+1]&&n[s+2]-n[0]>1&&n[s+2]--}}}}function J0(n,e,t){let i=Ro(n,e),r=i.state,s=r.slice();r[9]=t.bombs;let o={score:0,credits:0,lives:t.lives,shield:t.shield,shieldWait:0,level:t.gun,multiplier:1,fill:0,timer:0,extra:!1,pickups:[],phase:0,phaseTicks:0,timedOut:!1,gunTicks:0,haste:0,over:!1,overTicks:0,continues:0,distance:0,ended:!1},a={stage:n.hash,seed:e,settings:{...t},inputs:[]},l=[],c={swarms:[],clock:0,dropped:-1/0},u=new Set,h=0,d=0,f={state:r.slice(),rules:Io(o),memory:Io(c)},m=P=>{l.push(P)},y=()=>{o.fill=0,o.timer=Math.round(t.multiplierSeconds*60),o.multiplier>1&&(o.multiplier--,m({type:"step down"}))},g=()=>{o.shield=t.shield,o.shieldWait=0},p=[];function x(){for(let P=0;P<2048;P++){let k=jt(P);!r[k+0]||r[k+1]!==2||s[k+0]&&s[k+2]+s[k+5]===r[k+2]&&s[k+3]+s[k+6]===r[k+3]||(p[P]=v(Sn(r[k+2]),Sn(r[k+3])))}}function v(P,k,W=!1){let K=1/0,V="";for(let U=0;U<512;U++){let X=Ce(U);if(!s[X+0]||W&&n.boss[s[X+2]])continue;let F=Math.hypot(Sn(s[X+4])-P,Sn(s[X+5])-k);F<K&&(K=F,V=n.enemyNames[s[X+2]])}return V}function _(){let P=Sn(r[3]),k=Sn(r[4]);for(let W=0;W<2048;W++){let K=jt(W);if(r[K+1]===2&&s[K+0]&&!r[K+0]&&Math.hypot(Sn(r[K+2])-P,Sn(r[K+3])-k)<=Us+1)return{cause:"kogel",by:p[W]??""}}for(let W=0;W<512;W++){let K=Ce(W),V=n.enemyNames[r[K+2]];if(!(!r[K+0]||n.harmless[r[K+2]])){if(r[K+23]<0)return{cause:"straal",by:V};if(ka(Sn(r[K+4])-P,Sn(r[K+5])-k,Sn(r[K+6]),n.enemies[r[K+2]*4+1],Us))return{cause:"botsing",by:V}}}return{cause:"ontploffing",by:v(P,k,!0)}}let M={x:0,y:0};function S(){let P=0,k=!1,W=r[9]<s[9];c.clock++;for(let K=0;K<512;K++){let V=Ce(K),U=s[V+0]===1,X=r[V+0]===1,F=U&&s[V+1]===r[V+1],j=Sn(r[V+4]),G=Sn(r[V+5]);if(U&&(!X||!F)){let q=F?r[V+3]<=0:W,he=s[V+1];q&&(M={x:Sn(s[V+4]),y:Sn(s[V+5])}),q&&!W&&!n.spare[s[V+2]]&&(P+=s[V+3]);for(let Q of c.swarms)if(Q.left.delete(he)){if(q||(Q.broken=!0),Q.left.size||Q.broken||Q.size<I1)continue;n.credits[Q.kind]?(b(Sn(s[V+4]),Sn(s[V+5]),{credits:t.credits}),Q.broken=!0):c.clock-c.dropped>=t.powerUpGap*60&&(b(Sn(s[V+4]),Sn(s[V+5])),Q.broken=!0,c.dropped=c.clock)}}else F&&!W&&!n.spare[r[V+2]]&&r[V+3]<s[V+3]&&(P+=s[V+3]-r[V+3]);if(X){if(!F&&!n.boss[r[V+2]]&&!n.harmless[r[V+2]]){let q=c.swarms.find(he=>he.kind===r[V+2]&&c.clock-he.last<=$0);q?(q.left.add(r[V+1]),q.size++,q.last=c.clock):c.swarms.push({kind:r[V+2],left:new Set([r[V+1]]),size:1,last:c.clock,broken:!1})}!n.spare[r[V+2]]&&!(r[V+20]&1)&&j>=0&&j<=320&&G>=0&&G<=150&&Math.abs(Sn(r[V+6]))<=Ma&&(k=!0)}}return c.swarms=c.swarms.filter(K=>K.left.size||c.clock-K.last<=$0),qn(r,n,q0)&&b(M.x,M.y,{bomb:!0}),{landed:P,target:k}}function b(P,k,W={}){let K={id:++h,x:Math.max(60,Math.min(300,P)),y:Math.max(20,Math.min(130,k)),age:0,...W};o.pickups.push(K),m({type:"drop",x:K.x,y:K.y})}function E(){let P=r[3]/65536,k=r[4]/65536;o.pickups=o.pickups.filter(W=>{let K=P-W.x,V=k-W.y,U=Math.sqrt(K*K+V*V);return W.age++,U<=L1?W.credits?(o.credits+=W.credits,m({type:"credits",x:W.x,y:W.y}),!1):W.bomb?(r[9]=Math.min(of.bombs[3],r[9]+1),m({type:"bomb",x:W.x,y:W.y}),!1):(o.level<Ic?o.level++:o.score+=t.powerUpPoints*o.multiplier,u.add(W.id),m({type:"power-up",x:W.x,y:W.y}),!1):(U<=P1?(W.x+=K/U*j0,W.y+=V/U*j0):W.x-=N1,W.x>-10)})}function R(P){let k=t.fullGun*(o.level-1)/(Ic-1);if(!(!(P&Ke.FIRE)||r[28]||!k)&&(o.gunTicks+=k,!(o.gunTicks<120))){o.gunTicks-=120;for(let W of[-K0,K0])Yi(r,1,r[3],r[4]+W*65536,0,8*65536,0,0,0,0)}}function T(){for(let P=0;P<1024;P++){let k=Fn(P),W=r[k+3],K=Ce(W);if(r[k+0]!==1||W<0||n.code[r[k+1]]!==de.WAIT_HP||!n.boss[r[K+2]]||r[K+1]!==r[k+4])continue;let V=n.code[r[k+1]+1];if(!(!r[K+0]||r[K+20]&1||r[K+3]<V)){if(++o.phaseTicks<I())return;r[K+3]=V-1,o.timedOut=!0}}}let I=()=>(s[24]?t.chaseSeconds:t.phaseSeconds)*60;function L(P){if(o.score+=(r[2]-s[2]+P*t.hitPoints)*o.multiplier,!qn(r,n,X0))return!1;let k=o.timedOut?0:Math.round(t.phaseBonus*(1+Math.max(0,1-o.phaseTicks/I())))*o.multiplier;return o.score+=k,m({type:"phase",n:o.phase+1,bonus:k,ticks:o.phaseTicks}),o.phase++,o.phaseTicks=0,o.timedOut=!1,b(200,60),!0}function H(){let P=_();if(o.shield>0)return o.shield--,o.shieldWait=Math.round(t.shieldSeconds*60),y(),m({type:"shield lost",...P});if(o.lives--,o.multiplier=1,o.fill=0,o.timer=0,o.lives<=0)return o.over=!0,o.overTicks=0,m({type:"over",...P});Z(),m({type:"life lost",...P})}function C(){for(let P=0;P<2048;P++)r[jt(P)+1]===2&&(r[jt(P)+0]=0)}function Z(){g(),C(),r[6]=Math.round(t.safeSeconds*60)}function B(){let{level:P}=o,k=o.continues+1,W=!1,K=r[8];r.set(f.state),Object.assign(o,Io(f.rules),{level:P,continues:k,extra:W,score:0,lives:t.lives,multiplier:1,fill:0,timer:0,over:!1,overTicks:0}),c=Io(f.memory),o.pickups=o.pickups.filter(V=>V.credits||!u.has(V.id)),r[9]=t.bombs,r[8]=K,Z(),m({type:"continue"})}function D(P){l.length=0,o.ended||a.inputs.push(P);let k=(P&~d&Ke.FIRE)!==0;if(d=P,o.over)return++o.overTicks>C1&&k&&B(),r[19];(o.haste+=D1(o.multiplier,t))>=1&&(o.haste--,O1(r,n)),s.set(r);let W=sf(r,n);W&&(r[6]=2);let K=i.step(P);W&&(r[6]=0),qn(r,n,rf)&&C(),K&&!o.ended&&(o.ended=!0,m({type:"end"})),o.distance+=r[24]/65536,o.shieldWait>0&&--o.shieldWait===0&&o.shield<t.shield&&(g(),m({type:"shield back"})),r[9]<s[9]&&y(),x();let{landed:V,target:U}=S(),X=L(V);return V?(o.timer=Math.round(t.multiplierSeconds*60),o.fill+=V,o.multiplier>=t.maxMultiplier?o.fill=0:o.fill>=t.hitsPerStep*o.multiplier&&(o.multiplier++,o.fill=0,m({type:"step up"}))):U&&o.multiplier+o.fill>1&&--o.timer<=0&&y(),E(),R(P),T(),!o.extra&&o.score>=t.extraLife&&(o.extra=!0,o.lives++,m({type:"extra life"})),(X||qn(r,n,nf))&&(f={state:r.slice(),rules:Io(o),memory:Io(c)},m({type:"checkpoint"})),r[5]>s[5]&&!o.ended&&!sf(r,n)&&H(),K}function J(){let P=2166136261;for(let k of i.hash()+JSON.stringify([o,c.swarms.map(W=>[W.kind,[...W.left],W.size,W.broken])]))P=Math.imul(P^k.charCodeAt(0),16777619)>>>0;return P.toString(16).padStart(8,"0")}return{state:r,rules:o,happened:l,run:a,step:D,hash:J}}var af={};y0(af,{GORILLA:()=>F1});var Mi={model:null,explosion:"none"},Lc={hit:"hit-metal",died:"boom-part"},os=n=>({model:n,explosion:"none"}),F1={name:"gorilla",title:"Bouwrobot",content:["stages/gorilla/construction.sl"],replay:"replays/gorilla.json",origin:"gorilla_rises",parts:["bouwplaats","fase 1: luik","fase 2: kogel","fase 3: razend","zakt weg"],looks:{site_bomb_drone:{model:"scout",explosion:"small",sound:{died:"boom-drone",hit:"hit-metal",charge:"mine-blink"}},boss_gorilla:{model:"gorilla",explosion:"big",trail:"smoke",faint:!0,struck:[30,14],sound:{hit:"hit-metal",charge:"dash-warning"}},blade:{...Mi,explosion:"big",faint:!0,struck:[14,9],sound:Lc},hatch_core:{...Mi,explosion:"big",struck:[7,5],sound:Lc},bucket_arm:{...Mi,explosion:"big",faint:!0,struck:[10,5],sound:{...Lc,charge:"mine-blink"}},crane_end:{...Mi,explosion:"big",faint:!0,struck:[6,4],sound:Lc},wrecking_ball:{...Mi,sound:{charge:"mine-blink"}},fence_panel:{model:"fence_panel",explosion:"none",struck:[3,8],sound:{hit:"hit-metal",died:"boom-drone"}},fence_down:os("fence_panel"),pipe_stack:{model:"pipe_stack",explosion:"none",struck:[8,6],sound:{hit:"hit-metal",died:"boom-drone"}},pipe_loose:os("pipe"),sand_mound:os("sand_mound"),parked_digger:Mi,parked_machines:{...Mi,struck:[0,9]},takeover_ball:os("takeover_ball"),girder:{model:"girder",explosion:"small",sound:{died:"boom-drone"}},street_wave:{model:"street_wave",explosion:"none"},rubble:{model:"rubble",explosion:"none",trail:"dust"},rubble_at:{model:"rubble",explosion:"none",trail:"dust"},bounce_pipe:{model:"bounce_pipe",explosion:"small",sound:{hit:"hit-metal",died:"boom-drone",charge:"mine-blink"}},stuck_girder:{model:"stuck_girder",explosion:"small",sound:{hit:"hit-metal",died:"boom-drone"}},load:{model:"load",explosion:"small",sound:{hit:"hit-metal",died:"boom-drone",charge:"mine-blink"}},loose_blade:os("loose_blade"),loose_arm:os("loose_arm"),loose_ball:os("loose_ball"),loose_boom:os("loose_boom"),sign:{...Mi,blast:1},hatch_blast:{...Mi,blast:9},stomp_shots:Mi,stomp_rubble:Mi,eye_shot:Mi,ball_shots:Mi},music:{site_ahead:{song:"s1-5-gorilla-a",section:"combat",quantize:"pattern",ring:1},gorilla_rises:{song:"s1-5-gorilla-a",section:"boss",quantize:"beat",via:{section:"transition"}},hatch_out:{song:"s1-5-gorilla-a",section:"boss2",quantize:"pattern",via:{section:"to_boss2"}},goes_berserk:{song:"s1-5-gorilla-a",section:"boss3",quantize:"pattern",via:{section:"to_boss3"}},street_breaks:{song:"s1-5-gorilla-a",section:"calm",quantize:"pattern",ring:1}},radio:{},sounds:{machine_taken:["boom-machine"],gorilla_locks:["gorilla-stomp"],gorilla_rears:["gorilla-rise"],gorilla_stomps:["gorilla-stomp"],gorilla_leaps:["gorilla-rise"],ball_lands:["gorilla-stomp"],hatch_out:["bridge-groan"],goes_berserk:["dash-warning"],street_breaks:["bridge-crash"]},noises:{"gorilla-rise":{level:1,tell:!0,takes:3},"gorilla-stomp":{level:.8,tell:!0,takes:3},"bridge-groan":{level:.7,tell:!0},"bridge-crash":{level:1,tell:!0}},moments:[["the way there",60,580],["phase 1",900,1600]]};var h2=n=>Object.values(n).find(e=>e.content),My=[{stage:h2(af),scene:()=>Promise.resolve().then(()=>(by(),yy))}],Ey=My.map(n=>n.stage),Sy={gorilla:{stage:{...Ey[0],legs:Ey},scene:My[0].scene}};var ac=class extends Error{};async function Ts(n,e=[300,1e3,3e3]){for(let t of e)try{return await n()}catch{await new Promise(i=>setTimeout(i,t))}try{return await n()}catch(t){throw new ac(t instanceof Error?t.message:"a picture did not come",{cause:t})}}var Ty=(n,e,t)=>Ts(async()=>{let i=await fetch(n,t);if(!i.ok)throw new Error(`${n}: ${i.status}`);return e(i)}),pd=n=>Ty(n,e=>e.arrayBuffer()),vm=n=>Ty(`../${n}`,e=>e.text(),{cache:"no-store"});Kt();var md="p1-3",wy=600,$r=class extends Error{};function _m(n){let e=n;if(typeof e!="object"||e===null)throw new $r("Replay must be a JSON object.");if(typeof e.engine!="string"||typeof e.contentHash!="string")throw new $r("Replay needs engine and contentHash strings.");if(!Number.isInteger(e.seed))throw new $r("Replay field seed must be an integer.");if(!Array.isArray(e.inputs)||!Array.isArray(e.hashes))throw new $r("Replay needs inputs and hashes arrays.");let t=e.inputs.findIndex(i=>!Number.isInteger(i)||i<0||i>1023);if(t!==-1)throw new $r(`Replay input at tick ${t} must be an integer from 0 to 1023.`);return e}async function Ay(n,e,t,i){if(n.engine!==md||n.contentHash!==e.hash)throw new $r(`Replay was made with engine ${n.engine} / content ${n.contentHash}; this build is engine ${md} / content ${e.hash}. Re-record the replay.`);let r=await t(e,n.seed),s=new Map(n.hashes);for(let o=0;o<n.inputs.length;o++){r.step(n.inputs[o]),i?.(o+1,r);let a=s.get(o+1);if(a!==void 0&&a!==r.hash())throw new $r(`diverged at tick ${o+1}`)}return{hash:r.hash(),ticks:n.inputs.length}}Kt();var gd=1e3/60,d2=3,f2=["side","behind","top","front"];async function Ry(n){let{ir:e,view:t,canvas:i,hud:r,params:s,create:o=Ro}=n,a=new Int32Array(49312);s.has("replay")?await l():await c();async function l(){let u=_m(await(await fetch(s.get("replay"))).json()),h=new Set((s.get("shots")??"").split(",").filter(Boolean).map(Number)),d=[],f=!0,m=await Ay(u,e,o,(y,g)=>{f&&a.set(g.state),f=!1,t.tick?.(a,g.state),h.has(y)&&(t.render(a,g.state,1),d.push({tick:y,png:i.toDataURL("image/png")})),a.set(g.state)});window.__result={...m,shots:d}}async function c(){let u=s.has("live")?_m(await(await fetch(s.get("live"))).json()):null,h=u?.seed??d2,d=o(e,h),f=await n.startAudio?.()??null,m=Number(s.get("bench")??0),y=[],g=[],p=[],x=0;try{new PerformanceObserver(X=>x+=X.getEntries().length).observe({type:"longtask"})}catch{}let v=0,_=0,M=!1,S=m?` \xB7 bench running ${m} s\u2026`:"",b=[],E=[],R=new Set,T=0,I=[],L=0,H=0,C=performance.now(),Z=0,B=0;addEventListener("keydown",X=>{n.debugViews&&X.key>="1"&&X.key<="4"&&(T=Number(X.key)),X.key==="Enter"&&D(),X.key==="F9"&&J(),R.add(X.code),(X.code.startsWith("Arrow")||X.code==="Space")&&X.preventDefault()}),addEventListener("keyup",X=>R.delete(X.code)),addEventListener("blur",()=>R.clear());function D(){u||(h=(Date.now()&16777215)+1),d=o(e,h),t.reset?.(),b=[],E=[],Z=B=0}function J(){let X={engine:md,contentHash:e.hash,file:e.file,seed:h,inputs:b,hashes:[...E,[b.length,d.hash()]]},F=document.createElement("a");F.href=URL.createObjectURL(new Blob([JSON.stringify(X)],{type:"application/json"})),F.download=`greybox-${Date.now()}.json`,F.click()}function P(){let X=(...G)=>G.some(q=>R.has(q)),F=n.device?.bits(d.state)??0;X("ArrowUp","KeyW")&&(F|=Ke.UP),X("ArrowDown","KeyS")&&(F|=Ke.DOWN),X("ArrowLeft","KeyA")&&(F|=Ke.LEFT),X("ArrowRight","KeyD")&&(F|=Ke.RIGHT),X("KeyZ","Space")&&(F|=Ke.FIRE),X("KeyX")&&(F|=Ke.SWITCH),X("KeyC")&&(F|=Ke.BOMB);let j=navigator.getGamepads?.().find(G=>G);if(j){let[G=0,q=0]=j.axes,he=Q=>j.buttons[Q]?.pressed;(q<-.3||he(12))&&(F|=Ke.UP),(q>.3||he(13))&&(F|=Ke.DOWN),(G<-.3||he(14))&&(F|=Ke.LEFT),(G>.3||he(15))&&(F|=Ke.RIGHT),he(0)&&(F|=Ke.FIRE),he(2)&&(F|=Ke.SWITCH),he(1)&&(F|=Ke.BOMB)}return T&&(F|=T<<gc),T=0,F}function k(){a.set(d.state);let X=u?u.inputs[b.length]??0:P();b.push(X);let F=performance.now();d.step(X),I.push(performance.now()-F),I.length>60&&I.shift(),b.length%wy===0&&E.push([b.length,d.hash()]),t.tick?.(a,d.state),f?.tick(d.state,a)}let W=0,K=performance.now();function V(X){if(n.device?.paused()){K=X,requestAnimationFrame(V);return}let F=X-K;F>25&&F<1e3&&b.length>60&&(Z++,B=Math.max(B,F));let j=performance.now(),G=f?.music?.mainThreadMs??0;W+=Math.min(X-K,250),K=X;let q=0;for(;W>=gd&&q<2;)k(),W-=gd,q++;W>=gd&&(W=0),t.render(a,d.state,W/gd),m&&!M&&U(X,performance.now()-j,(f?.music?.mainThreadMs??0)-G),L++,X-C>=1e3&&(H=L,L=0,C=X);let he=d.state,Q=I.reduce((oe,ce)=>oe+ce,0)/(I.length||1),pe=he[19]===2?` \xB7 ERROR ${A0(e,he)}`:he[19]===1?" \xB7 STAGE END (Enter)":"";r.textContent=[`score ${he[2]}`,`hits ${he[5]}`,`bombs ${he[9]}`,`secondary ${he[8]?"homing":"spread"}`,`view ${f2[he[11]]}`,`t ${(he[0]/60).toFixed(1)} s`,`${H} fps`,`hitches ${Z}${Z?` (worst ${B.toFixed(0)} ms)`:""}`,`sim ${Q.toFixed(3)} / ${Math.max(0,...I).toFixed(3)} ms`].join(" \xB7 ")+pe+S+(f&&f.ctx.state!=="running"?" \xB7 press a key for sound":""),requestAnimationFrame(V)}requestAnimationFrame(V);function U(X,F,j){if(_?y.push(X-v):_=X,v=X,g.push(F),p.push(j),X-_<m*1e3)return;M=!0;let G=(he,Q)=>[...he].sort((pe,oe)=>pe-oe)[Math.min(he.length-1,Math.floor(he.length*Q))],q={music:!!f,frames:y.length,frameP50:G(y,.5),frameP99:G(y,.99),over17_5:y.filter(he=>he>17.5).length,workP99:G(g,.99),musicP99:G(p,.99),musicMax:Math.max(...p),longTasks:x,audioState:f?.ctx.state??"off",ticks:d.state[0],cues:f?.cues??[],landed:f?.music?.debug.landed??[]};window.__bench=q,r.dataset.bench=JSON.stringify(q),S=` \xB7 BENCH ${q.music?"music on":"music off"}: frame p99 ${q.frameP99.toFixed(1)} ms, >17.5 ms ${q.over17_5}/${q.frames}, work p99 ${q.workP99.toFixed(2)} ms, music p99 ${q.musicP99.toFixed(2)} ms, long tasks ${q.longTasks}`,document.title="bench done"}}}Kt();ql();var ws=class extends Error{diagnostics;constructor(e){super(e.map(t=>`${t.file}:${t.line}:${t.col}: ${t.message}`).join(`
`)),this.diagnostics=e}},p2=n=>/[A-Za-z_]/.test(n),Cy=n=>/[A-Za-z0-9_]/.test(n),lc=n=>n>="0"&&n<="9";function Iy(n,e){let t=[],i=0,r=1,s=0,o=a=>{for(;i<a;i++)n[i]===`
`&&(r++,s=i+1)};for(;;){let a=i;for(;i<n.length;){let m=n[i];if(m===" "||m==="	"||m==="\r"||m===`
`)o(i+1);else if(m==="#"){let y=n.indexOf(`
`,i);o(y<0?n.length:y)}else break}let l=n.slice(a,i),c=r,u=i-s+1;if(i>=n.length)return t.push({kind:"eof",text:"",leading:l,line:c,col:u}),t;let h=n[i],d=i+1,f;if(p2(h)){for(;d<n.length&&Cy(n[d]);)d++;f="ident"}else if(lc(h)||h==="-"&&lc(n[i+1]??"")){for(;d<n.length&&lc(n[d]);)d++;if(n[d]==="."&&lc(n[d+1]??""))for(d++;d<n.length&&lc(n[d]);)d++;f="number",(n[d]==="s"||n[d]==="t")&&!Cy(n[d+1]??"")&&(d++,f="duration")}else if("{}(),".includes(h))f="punct";else throw new ws([{file:e,line:c,col:u,message:`unexpected character "${h}"`}]);t.push({kind:f,text:n.slice(i,d),leading:l,line:c,col:u}),o(d)}}function xa(n,e){let t="",i=3;for(let r of e){let s=m2(n,r);s<i&&(t=r,i=s)}return t?`, did you mean "${t}"?`:""}function m2(n,e){let t=Array.from({length:e.length+1},(i,r)=>r);for(let i=1;i<=n.length;i++){let r=[i];for(let s=1;s<=e.length;s++)r[s]=Math.min(t[s]+1,r[s-1]+1,t[s-1]+(n[i-1]===e[s-1]?0:1));t=r}return t[e.length]}var Py=["wait","loop","repeat","parallel","race","move","fire","spawn","score","swing","view","at","part","armor","scroll","ground","track","charge","beam","leave","blast","floor","weapons","fly","choose","signal","leg","dock"],ym=["boss","harmless","credits","spare"],g2=["hp","hitbox",...ym,"behaviour","on"];function va(n){return"text"in n}function Ly(n,e){let t=Iy(n,e),i=0,r=()=>t[i],s=(x,v)=>{throw new ws([{file:e,line:x.line,col:x.col,message:v}])},o=x=>x.kind==="eof"?"reached end of file":`found "${x.text}"`,a=x=>x.children.push(t[i++]),l=(x,v)=>{let _=r();(_.text!==v||_.kind==="eof")&&s(_,`expected "${v}" but ${o(_)}`),a(x)},c=[],u=(x,v,_)=>{let M=r();(v==="number"||v==="duration")&&M.kind==="ident"&&c.includes(M.text)?M.param=v:M.kind!==v&&s(M,`expected ${_} but ${o(M)}`),a(x)};function h(){let x={kind:"block",children:[]};for(l(x,"{");r().text!=="}"||r().kind==="eof";)r().kind==="eof"&&s(r(),'expected "}" but reached end of file'),x.children.push(y());return a(x),x}function d(){let x={kind:"vec",children:[]};return l(x,"("),u(x,"number","a number"),l(x,","),u(x,"number","a number"),r().text===","&&(a(x),u(x,"number","a number")),l(x,")"),x}function f(x,v){let _={kind:"args",children:[]};for(l(_,"(");r().kind==="ident"&&c.includes(r().text)?r().param="any":x.includes(r().kind)||s(r(),`expected ${v} but ${o(r())}`),a(_),r().text===",";)a(_);return l(_,")"),_}function m(x){for(l(x,"{"),x.children.push(h());r().text==="{";)x.children.push(h());l(x,"}")}function y(){let x=r();(x.kind!=="ident"||!Py.includes(x.text))&&s(x,`unknown statement "${x.text}"${xa(x.text,Py)}`);let v={kind:x.text,children:[]};switch(a(v),x.text){case"wait":r().text==="clear"||r().text==="blasted"?a(v):r().text==="hp"?(a(v),l(v,"below"),u(v,"number","a number")):r().text==="player"?(a(v),l(v,"behind"),u(v,"number","an x"),l(v,"for"),u(v,"duration","a duration like 2s")):r().text==="parts"?(a(v),l(v,"clear")):u(v,"duration",'a duration like 1.2s or 30t, "clear", "hp below <n>", "blasted", "player behind <x> for <duration>" or "parts clear"');break;case"loop":v.children.push(h());break;case"repeat":u(v,"number","a count"),v.children.push(h());break;case"parallel":case"race":case"choose":m(v);break;case"fly":do v.children.push(d());while(r().text==="(");l(v,"speed"),u(v,"number","a speed");break;case"move":if(r().text==="through"){a(v),l(v,"player"),l(v,"speed"),u(v,"number","a speed");break}if(r().text==="to"?(a(v),r().text==="("?v.children.push(d()):(l(v,"player"),r().text==="x"?a(v):r().text==="y"&&(a(v),r().text==="within"&&(a(v),u(v,"number","a distance"))))):(l(v,"by"),v.children.push(d())),r().text==="speed"){a(v),u(v,"number","a speed");break}l(v,"over"),u(v,"duration","a duration");break;case"fire":r().text==="aimed"?a(v):(l(v,"at"),u(v,"number","an angle in degrees")),l(v,"speed"),u(v,"number","a speed");break;case"spawn":case"part":u(v,"ident","an enemy name"),r().text==="("&&v.children.push(f(["number","duration"],"a number or a duration")),l(v,"at"),x.text==="spawn"&&r().text==="self"&&a(v),v.children.push(d());break;case"armor":case"weapons":case"ground":r().text==="on"||r().text==="off"?a(v):l(v,"on");break;case"track":l(v,"player"),l(v,"from"),u(v,"number","an angle in degrees"),l(v,"to"),u(v,"number","an angle in degrees"),l(v,"over"),u(v,"duration","a duration");break;case"charge":case"beam":u(v,"duration","a duration");break;case"dock":r().text==="off"?a(v):v.children.push(d());break;case"floor":u(v,"number","a height");break;case"blast":u(v,"number","a radius");break;case"scroll":u(v,"number","a speed");break;case"score":u(v,"number","a number");break;case"swing":u(v,"ident","a view"),l(v,"over"),u(v,"duration","a duration");break;case"view":u(v,"ident","a view");break;case"signal":u(v,"ident","a name for this moment");break;case"at":u(v,"duration","a duration"),v.children.push(r().text==="{"?h():y());break}return v}function g(x){for(l(x,"{");r().text!=="}";){let v=r();v.kind==="eof"&&s(v,'expected "}" but reached end of file'),g2.includes(v.text)||s(v,`unknown field "${v.text}"${xa(v.text,["hp","hitbox",...ym,"behaviour","on death"])}`);let _={kind:v.text==="on"?"death":v.text,children:[]};a(_),v.text==="hp"||v.text==="hitbox"?(u(_,"number","a number"),v.text==="hitbox"&&(r().kind==="number"||c.includes(r().text))&&u(_,"number","a number")):ym.includes(v.text)||(v.text==="on"&&l(_,"death"),_.children.push(h())),x.children.push(_)}a(x)}let p={kind:"file",children:[]};for(;r().kind!=="eof";){let x=r();x.text!=="enemy"&&x.text!=="stage"&&s(x,`unexpected "${x.text}"`);let v={kind:x.text,children:[]};if(a(v),u(v,"ident","a name"),x.text==="enemy")c=[],r().text==="("&&v.children.push(f(["ident"],"a name")),c=v.children.filter(_=>!va(_)).flatMap(_=>_.children.filter(va).filter(M=>M.kind==="ident").map(M=>M.text)),g(v),c=[];else{let _=h();v.children.push(_)}p.children.push(v)}return a(p),p}Kt();var x2=["view","at","floor","weapons","leg","dock"],v2=["move","fire","fly"],_2=["score","spawn","wait","signal"],y2=["part","armor","ground","track","charge","beam","leave","blast"],xd=4,Dy=6,Oy=1e3,di=n=>n.children.filter(va),dn=n=>n.children.filter(e=>!va(e)),b2=n=>Math.round(n*65536);function bm(n,e){let t=Ly(n,e),i=[],r=(F,j)=>i.push({file:e,line:F.line,col:F.col,message:j}),s=[],o=[],a=(F,...j)=>{for(let G of j)s.push(G),o.push(F)},l=dn(t),c=l.filter(F=>F.kind==="enemy"),u=F=>dn(F).filter(j=>j.kind==="args").flatMap(di).filter(j=>j.kind==="ident").map(j=>j.text),h=[],d=(F,j)=>({kind:F.kind,children:F.children.map(G=>{if(!va(G))return d(G,j);let q=G.param&&j.get(G.text);return q?(G.param!=="any"&&q.kind!==G.param&&r(q,`${G.text} must be a ${G.param}, got ${q.text}`),{...G,kind:q.kind,text:q.text,param:void 0,line:G.param==="any"?q.line:G.line,col:G.param==="any"?q.col:G.col}):G})}),f=c.map(F=>di(F)[1].text);c.forEach((F,j)=>{f.indexOf(f[j])!==j&&r(di(F)[1],`enemy "${f[j]}" defined twice`)});function m(F,j=1){let G=parseFloat(F.text),q=F.text.endsWith("s")?G*60:G,he=Math.round(q);return Math.abs(q-he)>1e-9?(r(F,`duration ${F.text} is not a whole number of ticks (${+q.toFixed(3)}t)`),1):(he<j&&r(F,j===1?"duration must be at least 1 tick":"duration must not be negative"),he)}function y(F,j,G){let q=Number(F.text);return(!Number.isInteger(q)||q<j)&&r(F,`${G} must be a whole number \u2265 ${j}`),q}function g(F){let j=Ld.indexOf(F.text);return j<0&&r(F,`unknown view "${F.text}"${xa(F.text,Ld)}`),Math.max(j,0)}let p=c.filter(F=>!u(F).length);function x(F){let j=di(F)[1],G=dn(F).filter(oe=>oe.kind==="args").flatMap(di).filter(oe=>oe.kind==="number"||oe.kind==="duration"),q=f.indexOf(j.text);if(q<0)return r(j,`unknown enemy "${j.text}"${xa(j.text,f)}`),0;let he=u(c[q]);if(he.length!==G.length)return r(j,`${j.text} needs ${he.length} arguments, got ${G.length}`),0;if(!he.length)return p.indexOf(c[q]);let Q=`${j.text}(${G.map(oe=>oe.text)})`,pe=h.findIndex(oe=>oe.key===Q);return pe<0&&(pe=h.push({key:Q,decl:d(c[q],new Map(he.map((oe,ce)=>[oe,G[ce]])))})-1),p.length+pe}let v=F=>F[F.length-2].text==="speed"?-_(F[F.length-1]):m(F[F.length-1]);function _(F){let j=Math.round(Number(F.text)*65536/60);return j>0?j:(r(F,"speed must be more than 0"),1)}let M=F=>{let j=di(F).filter(G=>G.kind==="number").map(G=>b2(Number(G.text)));return[j[0],j[1],j[2]??0]},S=[];function b(F){let j=S.indexOf(F.text);return j>=0?j:S.length===64?(r(F,`more than ${64} different signals`),0):S.push(F.text)-1}let E=-1,R="";function T(F,j,G){for(let q of dn(F))I(q,j,G)}function I(F,j,G){let q=di(F),he=q[0],Q=he.line;if(j!=="stage"&&x2.includes(F.kind))return r(he,`"${F.kind}" is only allowed in a stage`);if(j!=="behaviour"&&y2.includes(F.kind))return r(he,`"${F.kind}" is only allowed in behaviour`);if(j==="death"&&!_2.includes(F.kind))return r(he,`"${F.kind}" is not allowed in "on death"`);if(j==="stage"&&v2.includes(F.kind))return r(he,`"${F.kind}" is only allowed in an enemy`);switch(F.kind){case"wait":if(q[1].text==="clear")a(Q,de.WAIT_CLEAR);else if(q[1].text==="blasted"){if(j!=="behaviour")return r(he,'"wait blasted" is only allowed in behaviour');a(Q,de.BLAST_RESET),a(Q,de.WAIT_BLAST)}else if(q[1].text==="player"){if(j==="death")return r(he,'"wait player" is not allowed in "on death"');a(Q,de.WAIT_BEHIND,y(q[3],1,"x")*65536,m(q[5]))}else if(q[1].text==="hp"||q[1].text==="parts"){if(j!=="behaviour")return r(he,`"wait ${q[1].text}" is only allowed in behaviour`);q[1].text==="hp"?a(Q,de.WAIT_HP,y(q[3],1,"hp")):a(Q,de.WAIT_PARTS)}else a(Q,de.WAIT,m(q[1]));return;case"loop":{let pe=s.length;T(dn(F)[0],j,G),a(Q,de.JMP,pe);return}case"repeat":{if(G>=xd)return r(he,`repeat nested deeper than ${xd}`);a(Q,de.REP_INIT,G,y(q[1],1,"repeat count"));let pe=s.length;T(dn(F)[0],j,G+1),a(Q,de.REP_NEXT,G,pe);return}case"parallel":case"race":{let pe=dn(F);a(Q,F.kind==="race"?de.RACE:de.PAR,pe.length);let oe=s.length;a(Q,...pe.map(()=>0)),a(Q,de.JMP,0);let ce=s.length-1;pe.forEach((Ie,Oe)=>{s[oe+Oe]=s.length,T(Ie,j,G),a(Q,de.END)}),s[ce]=s.length;return}case"move":q[1].text==="through"?a(Q,de.MOVE_THROUGH,_(q[4])):q[1].text==="to"&&dn(F).length?a(Q,de.MOVE_TO,...M(dn(F)[0]),v(q)):q[4]?.text==="within"?a(Q,de.MOVE_PLAYER_Y_WITHIN,v(q),y(q[5],1,"within")*65536):q[1].text==="to"?a(Q,q[3].text==="x"?de.MOVE_PLAYER_X:q[3].text==="y"?de.MOVE_PLAYER_Y:de.MOVE_PLAYER,v(q)):a(Q,de.MOVE,...M(dn(F)[0]),v(q));return;case"fly":{let pe=_(q[q.length-1]),oe=dn(F).map(M);a(Q,de.MOVE_TO,...oe[0],-pe);for(let ce=0;ce+1<oe.length;ce++){let Ie=oe[Math.max(0,ce-1)],Oe=oe[ce],ct=oe[ce+1],ut=oe[Math.min(oe.length-1,ce+2)],Nt=Math.max(1,Math.round(Math.hypot(ct[0]-Oe[0],ct[1]-Oe[1],ct[2]-Oe[2])/pe));for(let rt=0;rt<Nt;rt+=Dy){let wt=Math.min(Nt,rt+Dy),Bt=wt/Nt,bn=[0,1,2].map($=>Math.round(.5*(2*Oe[$]+(ct[$]-Ie[$])*Bt+(2*Ie[$]-5*Oe[$]+4*ct[$]-ut[$])*Bt*Bt+(3*Oe[$]-Ie[$]-3*ct[$]+ut[$])*Bt**3)));a(Q,de.MOVE_TO,...bn,wt-rt)}}return}case"choose":{let pe=dn(F);a(Q,de.CHOOSE,pe.length);let oe=s.length;a(Q,...pe.map(()=>0));let ce=pe.map((Ie,Oe)=>(s[oe+Oe]=s.length,T(Ie,j,G),a(Q,de.JMP,0),s.length-1));for(let Ie of ce)s[Ie]=s.length;return}case"fire":{let pe=Math.round(Number(q[q.length-1].text)*65536/60);q[1].text==="aimed"?a(Q,de.FIRE_AIMED,pe):a(Q,de.FIRE_ANGLE,(Math.round(Number(q[2].text)*1024/360)%1024+1024)%1024,pe);return}case"spawn":if(q[3]?.text==="self"){if(j==="stage")return r(q[3],'"spawn at self" is only allowed in an enemy');a(Q,de.SPAWN_SELF,x(F),...M(dn(F).at(-1)))}else a(Q,de.SPAWN,x(F),...M(dn(F).at(-1)));return;case"part":a(Q,de.PART,x(F),...M(dn(F).at(-1)));return;case"armor":a(Q,de.ARMOR,q[1].text==="on"?1:0);return;case"track":{if(G>=xd)return r(he,`track nested deeper than ${xd} repeats`);let pe=Number(q[3].text),oe=Number(q[5].text);if(pe<0||oe>360||pe>=oe)return r(q[3],"track needs 0 \u2264 from < to \u2264 360");a(Q,de.REP_INIT,G,m(q[7]));let ce=s.length;a(Q,de.TRACK,Math.round(pe*1024/360),Math.round(oe*1024/360)),a(Q,de.WAIT,1),a(Q,de.REP_NEXT,G,ce);return}case"blast":a(Q,de.BLAST,y(q[1],1,"blast radius"));return;case"leave":a(Q,de.LEAVE);return;case"charge":a(Q,de.CHARGE,m(q[1]));return;case"beam":a(Q,de.BEAM,m(q[1]));return;case"ground":a(Q,de.GROUND,q[1].text==="on"?1:0);return;case"weapons":a(Q,de.WEAPONS,q[1].text==="on"?1:0);return;case"leg":a(Q,de.LEG),E=-1;return;case"dock":{let[pe,oe]=dn(F).length?M(dn(F)[0]).map(ce=>Math.round(ce/65536)):[0,0];if(dn(F).length&&!(pe>0&&pe<=320&&oe>0&&oe<=180))return r(q[0],"dock at a place on the screen");a(Q,de.DOCK,pe*65536+oe);return}case"floor":a(Q,de.FLOOR,y(q[1],1,"floor")*65536);return;case"scroll":if(Number(q[1].text)<0)return r(q[1],"scroll must not be negative");a(Q,de.SCROLL,Math.round(Number(q[1].text)*65536/60));return;case"signal":a(Q,de.SIGNAL,b(q[1]));return;case"score":a(Q,de.SCORE,y(q[1],0,"score"));return;case"swing":a(Q,de.SWING,g(q[1]),m(q[3]));return;case"view":a(Q,de.SWING,g(q[1]),0);return;case"at":{let pe=m(q[1],0);pe<E?r(q[1],`"at ${q[1].text}" is earlier than the previous "at ${R}"`):(E=pe,R=q[1].text),a(Q,de.WAIT_UNTIL,pe);let oe=dn(F)[0];oe.kind==="block"?T(oe,j,G):I(oe,j,G);return}}}let L=[],H=[],C=[],Z=[],B=[],D=[],J=F=>{H.push(di(F)[1].text);let j=di(F)[1],G=dn(F),q=Ie=>G.find(Oe=>Oe.kind===Ie);C.push(!!q("boss")),Z.push(!!q("harmless")),B.push(!!q("credits")),D.push(!!q("spare"));let he=Ie=>{let Oe=q(Ie);return Oe?y(di(Oe)[1],1,Ie):(r(j,`enemy "${j.text}" needs ${Ie}`),1)},Q=(Ie,Oe)=>{let ct=q(Ie);if(!ct)return-1;let ut=s.length;return T(dn(ct)[0],Oe,0),a(di(ct)[0].line,de.END),ut},pe=he("hp"),oe=he("hitbox"),ce=q("hitbox")&&di(q("hitbox"))[2];ce&&(oe|=y(ce,1,"hitbox")<<16),L.push(pe,oe,Q("behaviour","behaviour"),Q("death","death"))},P=0,k=()=>{for(;P<h.length;P++){if(P>Oy)return r(di(h[P].decl)[1],`more than ${Oy} different argument sets: does an enemy spawn itself with new values?`);J(h[P].decl)}};p.forEach(J),k();let W=l.filter(F=>F.kind==="stage"),K=0;if(W.length===0?i.push({file:e,line:1,col:1,message:"file needs a stage"}):W.length>1?r(di(W[1])[0],"only one stage per file"):(K=s.length,T(dn(W[0])[0],"stage",0),a(di(W[0])[0].line,de.END)),k(),i.length)throw new ws(i);let V=F=>F.flatMap((j,G)=>j?[G]:[]),U=Int32Array.from(s),X=Int32Array.from(L);return{file:e,code:U,enemies:X,enemyNames:H,boss:C,harmless:Z,credits:B,spare:D,signals:S,stagePc:K,sourceMap:Int32Array.from(o),hash:mc(U,X,[K],V(C),V(Z),...B.includes(!0)?[[-1],V(B)]:[],...D.includes(!0)?[[-2],V(D)]:[],[...S.join(" ")].map(F=>F.charCodeAt(0)))}}Kt();Co();var cc=n=>[...new Set([n.via?.song??n.song,n.song])];function Mm(n,e){let t=Object.values(n.music).filter(i=>(i.ring||i.via)&&cc(i).includes(e));return Math.max(0,...t.map(i=>1+ +(i.song===e)+ +(!!i.via&&(i.via.song??i.song)===e)))}var Sm=(n,e)=>Object.values(n.music).flatMap(t=>[...t.via?[{song:t.song,...t.via}]:[],t]).filter(t=>t.song===e).map(t=>t.section);function Em(n){return n.reduceRight((e,t)=>{let i=o=>{let a=o.search(/^stage /m);return{enemies:o.slice(0,a),stage:o.slice(a).trimEnd()}},r=i(t),s=i(e);return`${s.enemies}${r.enemies}${r.stage.slice(0,-1)}${s.stage.slice(s.stage.indexOf("{")+1)}
`})}async function E2(n,e){let t=await Promise.all(n.map(async i=>Em(await Promise.all(i.content.map(e)))));return Em(t.map((i,r)=>r?i.replace(/^(stage [^{]*\{)/m,`$1
  leg
  signal checkpoint
`):i))}async function Fy(n,e,t=!1){let i=t?[]:await Promise.all((n.shared??[]).map(e)),r=o=>[o,...i].join(`
`);if(n.legs)return bm(r(await E2(n.legs,e)),`${n.name}.sl`);let s=t?n.content.slice(-1):n.content;return bm(r(Em(await Promise.all(s.map(e)))),s[0].split("/").pop())}function Uy(n,e){let t=Ro(n,1),i=0;for(let r=0;r<7200;r++){if(t.step(0),Ni(t.state,n,e))return{ticks:r,distance:i};i+=t.state[24]/65536}throw new Error(`${n.file}: "signal ${e}" does not come`)}function As(n,e,t){return e.signals.reduce((i,r)=>t[r]&&qn(n,e,r)?t[r]:i,null)}function By(n){let e=i=>[...new Set(Object.values(i.music).flatMap(cc))],t=e(n.legs?.[0]??n);return{first:t,later:e(n).filter(i=>!t.includes(i))}}function ky(){let n=new Map;return{add(e,t){n.set(e,t),e.onended=()=>n.delete(e)},get busy(){return[...n.values()].filter(Boolean).length},stop(){for(let e of[...n.keys()])e.stop();n.clear()}}}function Hy(n,e,t){let i,r=new Promise((s,o)=>{i=setTimeout(()=>o(new Error(`no answer in ${e} ms`)),e)});return Promise.race([Promise.resolve().then(n),r]).catch(s=>(t(s),null)).finally(()=>clearTimeout(i))}Et();Et();zn();_i();var uc=.41;function Tm(n,e){n.colorSpace=Wt,n.anisotropy=8;let t={map:{value:n},air:{value:ir.clone()},clock:Tt().clock},i=new gl(uc/2,1-uc,8,24).rotateZ(Math.PI/2),r=i.attributes.position;for(let u=0;u<r.count;u++)i.attributes.uv.setXY(u,r.getX(u)+.5,r.getY(u)/uc+.5);let s={uniforms:t,depthTest:!1,transparent:!0},o=`${Es} varying vec2 at; varying vec3 vN; varying float vH;
    void main() { at = PLACE; vN = mat3(modelMatrix * instanceMatrix) * normal; vec4 p = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vH = haze(-p.z); gl_Position = projectionMatrix * p; }`,a=new Ct(i,new Le({...s,defines:{PLACE:"uv"},vertexShader:o,fragmentShader:`uniform sampler2D map; uniform vec3 air; varying vec2 at; varying vec3 vN; varying float vH;
      void main() {
        vec3 c = texture2D(map, at).rgb, n = normalize(vN); float glass = smoothstep(0.05, 0.3, c.g - max(c.r, c.b));
        c *= mix(0.85 + 0.35 * smoothstep(-0.5, 0.9, n.y), 1.12, glass);
        gl_FragColor = vec4(mix(c, air, vH), 1.0);
      }`}),e),l=new Ct(new Je(2.7,2.15),new Le({...s,depthWrite:!1,defines:{PLACE:"position.xy"},vertexShader:o,blending:In,blendSrc:Hn,blendDst:Yn,fragmentShader:`uniform float clock; varying vec2 at; varying float vH;
      void main() {
        float d = length(vec2(max(abs(at.x) - ${((1-uc)/2).toFixed(3)}, 0.0), at.y)) - ${(uc/2).toFixed(3)}, a = max(0.0, 1.0 - max(d, 0.0) / 0.84);
        a = a * a * (0.72 + 0.28 * sin(clock * 6.0)) * (1.0 - vH);
        gl_FragColor = vec4(mix(vec3(0.16, 1.0, 0.36), vec3(0.8, 1.0, 0.84), a * a * 0.8) * a, a * 0.75);
      }`}),e);for(let u of[a,l])u.frustumCulled=!1,u.count=0;l.renderOrder=8,a.renderOrder=9;let c=0;return{object:new tt().add(l,a),start(){c=0},put(u){c!==e&&(a.setMatrixAt(c,u),l.setMatrixAt(c++,u))},done(){for(let u of[a,l])u.count=c,u.instanceMatrix.needsUpdate=!0}}}zn();Kt();function vd(n,e){let t=document.createElement("canvas");return t.width=t.height=n,e(t.getContext("2d"),n),new fl(t)}var wm=(n,e,t,i=vs)=>new ke(new Je(e,t),new xn({map:n,transparent:!0,depthWrite:!1,depthTest:!1,blending:i}));async function zy(n){let e=vd(256,(x,v)=>{let _=x.createRadialGradient(v/2,v/2,v*.2,v/2,v/2,v*.49);_.addColorStop(0,"#ffffff00"),_.addColorStop(.7,"#7fe7ff30"),_.addColorStop(.9,"#7fe7ffb0"),_.addColorStop(.95,"#ffffffff"),_.addColorStop(1,"#7fe7ff00"),x.fillStyle=_,x.fillRect(0,0,v,v)}),t=new ke(new Cn(1,48,32),new Le({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{map:{value:e},opacity:{value:1}},vertexShader:"varying vec3 p, eye; void main() { p = position; eye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D map; uniform float opacity; varying vec3 p, eye; void main() {
      float d = dot(normalize(p), normalize(eye - p)); vec4 c = texture2D(map, vec2(0.5 + 0.49 * sqrt(max(0.0, 1.0 - d * d)), 0.5)); gl_FragColor = vec4(c.rgb, c.a * opacity); }`})),i=vd(128,(x,v)=>{x.lineWidth=9,x.strokeStyle="#0c3420",x.fillStyle="#c9f7d6",x.beginPath(),x.arc(v/2,v/2,v/2-10,0,7),x.fill(),x.stroke(),x.strokeStyle="#2fbf62",x.lineWidth=7,x.beginPath(),x.arc(v/2,v/2,v/2-24,0,7),x.stroke(),x.fillStyle="#0c3420",x.font="bold 62px ui-monospace, Menlo, monospace",x.textAlign="center",x.textBaseline="middle",x.fillText("C",v/2,v/2+4)}),r=vd(128,(x,v)=>{let _=x.createRadialGradient(v/2,v/2,0,v/2,v/2,v/2);_.addColorStop(0,"#d8ffe4ff"),_.addColorStop(1,"#d8ffe400"),x.fillStyle=_,x.fillRect(0,0,v,v)}),s=vd(128,(x,v)=>{let _=x.createRadialGradient(v/2,v/2,0,v/2,v/2,v/2);_.addColorStop(0,"#081018e0"),_.addColorStop(.5,"#081018b0"),_.addColorStop(1,"#08101800"),x.fillStyle=_,x.fillRect(0,0,v,v)}),o=wm(s,48,48).material,a=Array.from({length:8},()=>{let x=new tt,v=new ke(new Je(48,48),o),_=wm(r,34,34),M=wm(i,13,13);return v.renderOrder=5,v.position.z=-50,v.material.depthTest=!0,_.renderOrder=8,M.renderOrder=9,x.add(_,M,v),x.visible=!1,n.add(x),x}),l=x=>Ts(()=>new zr().loadAsync(`../art/${x}`)),c=Tm(await l("capsule.webp"),8),u=Tm(await l("capsule-bomb.webp"),8),h=new Ne,d=new O().setScalar(17),f=new O,m=new ei,y=new O(0,0,1);t.renderOrder=10,n.add(t,c.object,u.object);let g=x=>x/65536,p=0;return{flash(){p=1},tick(){p*=.9},render(x,v,_,M){let S=E=>g(x[E])+(g(v[E])-g(x[E]))*_,b=v[0]+_;t.visible=!M.over&&(M.shield>0||p>.05),t.position.set(S(3)-160,90-S(4)+.8,0),t.scale.set(20,13.5,20).multiplyScalar(1+p*.35),t.material.uniforms.opacity.value=Math.min(1,(M.shield>0?.5+.08*Math.sin(b*.1):0)+p),c.start(),u.start(),o.opacity=Math.min(1,Tt().signs.value.r*3),a.forEach((E,R)=>{let T=M.pickups[R];E.visible=!!T,T&&(E.position.set(T.x-160,90-T.y+1.5*Math.sin(T.age*.08),12),E.children[0].visible=E.children[1].visible=!!T.credits,T.credits?E.children[0].scale.setScalar(1+.2*Math.sin(T.age*.15)):(T.bomb?u:c).put(h.compose(f.copy(E.position),m.setFromAxisAngle(y,.14*Math.sin(T.age*.05)),d)))}),c.done(),u.done()}}}Kt();var Zt=96,M2=3,S2=20,T2=14,w2=210,Gy=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),Am=(()=>{let n=[[4,20,11],[24,104,58],[72,214,130],[168,255,200],[226,255,236]],e=new Uint8ClampedArray(256*3);for(let t=0;t<256;t++){let i=t/255*(n.length-1),r=Math.min(n.length-2,Math.floor(i));for(let s=0;s<3;s++)e[t*3+s]=n[r][s]+(n[r+1][s]-n[r][s])*(i-r)}return e})();function A2(n){let e=document.createElement("canvas"),t=document.createElement("canvas"),i=h=>{let d=t.getContext("2d",{willReadFrequently:!0});return h&&(e.width=e.height=12,e.getContext("2d").drawImage(n,0,0,12,12)),d.drawImage(h?e:n,0,0,Zt,Zt),d.getImageData(0,0,Zt,Zt).data};t.width=t.height=Zt;let r=i(!1).slice(),s=i(!0),o=new Float32Array(Zt*Zt),a=new Float32Array(Zt*Zt),l=(h,d)=>(h[d*4]*.35+h[d*4+1]*.5+h[d*4+2]*.15)/255,c=1,u=0;for(let h=0;h<Zt*Zt;h++)o[h]=l(r,h),c=Math.min(c,o[h]),u=Math.max(u,o[h]);for(let h=0;h<Zt*Zt;h++)o[h]=((o[h]-c)/(u-c||1))**1.5*.8+l(s,h)*.2,a[h]=Math.max(0,Math.min(1,(r[h*4]-1.2*Math.max(r[h*4+1],r[h*4+2]))/60));return{light:o,red:a}}function Vy(n){n.width=n.height=Zt;let e=n.getContext("2d"),t=e.createImageData(Zt,Zt),i=new Map,r=null,s=!1,o=!1,a=1,l=()=>(a=a*1103515245+12345&2147483647)/2147483647;function c(u,h){let d=r?i.get(r):void 0,f=!!Gy?.matches,m=f?0:Math.max(0,1-u/S2),y=f?0:Math.max(0,1-h/T2),g=s&&!f&&u%74<9?.4:0,p=d?Math.min(.9,.05+(s?.17:0)+g+m*.85):1,x=f?-99:u%w2/60*(Zt+24)-12,v=1+(m&&u%6<3?.35:0)+y*.8,_=Math.max(.012,(1-y)**2);for(let M=0;M<Zt;M++){let S=(M-Zt/2)/_+Zt/2,b=Math.floor(S),E=Math.max(0,1-Math.abs(M-x)/7),R=Math.round(E*5+((g||m>.3)&&l()<.25?(l()-.5)*22:0));for(let T=0;T<Zt;T++){let I=(M*Zt+T)*4,L=b*Zt+Math.max(0,Math.min(Zt-1,T+R)),H=b>=0&&b<Zt,C=l(),Z=d&&H?d.light[L]:0,B=H?(Z*(1-p)+C*p*(d?.75:.62)+E*.16)*v:0,D=Math.max(0,Math.min(255,Math.round(B*255)))*3,J=d&&s&&H?d.red[L]*(1-p*.6):0;t.data[I]=Am[D]*(1-J)+255*J,t.data[I+1]=Am[D+1]*(1-J)+46*J,t.data[I+2]=Am[D+2]*(1-J)+38*J,t.data[I+3]=255}}e.putImageData(t,0,0)}return{prepare(u){Ts(async()=>{let h=new Image;return h.src=`../art/${u}`,await h.decode(),h}).then(h=>{i.set(u,A2(h)),o=!1},()=>{})},show(u,h=!1){r=u||null,s=h,o=!1},tick(u,h){(Gy?.matches?o:u%M2)||(o=!0,c(u,h))}}}Kt();Kt();var mo=wc/65536,_d=24*mo,R2=2;function Wy(){let n=new Map,e={x:0,y:0},t=new Map,i=0,r=[0,0],s=!1,o=()=>{e.x=e.y=0,i&=~(Ke.LEFT|Ke.RIGHT|Ke.UP|Ke.DOWN)};return{down(a,l,c){n.size||(s=!0,o()),n.set(a,{x:l,y:c})},move(a,l,c,u){let h=n.get(a);h&&(n.keys().next().value===a&&(e.x=Math.max(-_d,Math.min(_d,e.x+(l-h.x)*u)),e.y=Math.max(-_d,Math.min(_d,e.y+(c-h.y)*u))),Object.assign(h,{x:l,y:c}))},up(a){n.keys().next().value===a&&o(),n.delete(a)},tap(a){t.set(a,Math.min(R2,(t.get(a)??0)+1))},release(){n.clear(),t.clear(),o(),s=!1},bits(a){let l=a[3]-r[0],c=a[4]-r[1],u=Math.sign(l*a[15]+c*a[16]),h=Math.sign(l*a[17]+c*a[18]);r=[a[3],a[4]];let d={x:i&Ke.RIGHT?1:i&Ke.LEFT?-1:0,y:i&Ke.DOWN?1:i&Ke.UP?-1:0};d.x&&(e.x=u===d.x?e.x-d.x*mo:0),d.y&&(e.y=-h===d.y?e.y-d.y*mo:0);let f=0;e.x>=mo?f|=Ke.RIGHT:e.x<=-mo&&(f|=Ke.LEFT),e.y>=mo?f|=Ke.DOWN:e.y<=-mo&&(f|=Ke.UP),s&&i&Ke.FIRE||(n.size||s)&&(f|=Ke.FIRE,s=!1);for(let[m,y]of t)y&&!(i&m)&&(f|=m,t.set(m,y-1));return i=f}}}var C2=1.2,Kr=()=>document.body.classList.contains("touch"),yd=(n,e="")=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${n}"/>${e}</svg>`;function Xy(n){let e=Wy(),t=matchMedia("(orientation: portrait)"),{classList:i}=document.body,r=!1,s=!1,o;i.toggle("touch",matchMedia("(pointer: coarse)").matches),document.body.insertAdjacentHTML("beforeend",`
    <div id="pads">
      <button id="t-pause" aria-label="Pause">${yd("M8 5v14M16 5v14")}</button>
      <button id="t-sound" aria-label="Sound on or off">${yd("M4 9.5v5h3.5l5 4v-13l-5 4z",'<path class="on" d="M16 9q2 3 0 6M18.5 6.5q4 5.5 0 11"/><path class="off" d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>')}</button>
      <button id="t-weapon">${yd("M4 12h9M4 12l9-6M4 12l9 6M16 12h4M16 4.2l3-2M16 19.8l3 2")}<span>WEAPON</span></button>
      <button id="t-bomb">${yd("M12 8a6.5 6.5 0 1 0 .01 0zM12 8V4.5q0-2 3-2")}<span>BOMB</span></button>
    </div>
    <button id="halt" hidden><b class="flat">PAUSED</b><span class="flat">Tap to go on</span><b class="up">Turn your phone sideways</b></button>`);let a=document.getElementById("halt"),l={"t-pause":c,"t-sound":()=>{i.contains("no-sound")?o?.again():o?.mute()},"t-weapon":()=>e.tap(Ke.SWITCH),"t-bomb":()=>e.tap(Ke.BOMB)};function c(){!r||s||!Kr()||(s=!0,a.hidden=!1,e.release(),o?.hold(!0))}function u(){!Kr()||document.fullscreenElement||document.documentElement.requestFullscreen?.({navigationUI:"hide"}).then(()=>screen.orientation.lock?.("landscape")).catch(()=>{})}a.onclick=()=>{u(),!t.matches&&(s=!1,a.hidden=!0,o?.hold(!1))},t.addEventListener("change",()=>{t.matches&&c()}),document.addEventListener("visibilitychange",()=>{document.hidden&&c()}),addEventListener("pointerdown",h=>{if(h.pointerType!=="touch"||(i.add("touch"),!r||s))return;let d=h.target.closest?.("#pads button");d?(l[d.id](),d.animate([{filter:"brightness(2)"},{}],250)):e.down(h.pointerId,h.clientX,h.clientY)},!0),addEventListener("pointermove",h=>e.move(h.pointerId,h.clientX,h.clientY,320/n.clientWidth*C2));for(let h of["pointerup","pointercancel"])addEventListener(h,d=>e.up(d.pointerId));addEventListener("blur",()=>e.release()),addEventListener("keydown",h=>{h.isTrusted&&!s&&i.remove("touch")}),document.addEventListener("touchstart",h=>{r&&h.cancelable&&!a.contains(h.target)&&h.preventDefault()},{passive:!1});for(let h of["gesturestart","contextmenu"])document.addEventListener(h,d=>{r&&Kr()&&d.preventDefault()});return{bits:e.bits,paused:()=>s,sound(h){o=h,s&&h.hold(!0)},play(){r=!0,(document.hidden||t.matches)&&c()},sideways(){return u(),new Promise(h=>{let d=()=>{Kr()&&t.matches||(t.removeEventListener("change",d),h())};t.addEventListener("change",d),d()})}}}var qy={move:["\u25C0 \u25B2 \u25BC \u25B6","DRAG",Ke.UP|Ke.DOWN|Ke.LEFT|Ke.RIGHT],fire:["Z","HOLD TO FIRE",Ke.FIRE]};function Yy(n,e,{radio:t,hints:i={}}){n.innerHTML=`
    <div class="top"><span>SCORE <b id="score">0</b></span><span>GERAAKT <b id="hits">0</b></span></div>
    <div id="radio" hidden><i class="tube" hidden><canvas></canvas></i><div><b></b><p></p></div></div>
    <div id="hint" hidden></div>`;let r=_=>n.querySelector(_),s=r("#score"),o=r("#hits"),a=r("#radio"),l=r("#radio p"),c=r("#radio b"),u=r("#radio .tube"),h=Vy(n.querySelector("#radio canvas")),d=r("#hint");for(let _ of new Set(Object.values(t).map(M=>M.portrait)))_&&h.prepare(_);let f=null,m=0,y=-1/0,g="",p=0,x="",v=(_,M)=>{_.textContent!==M&&(_.textContent=M)};return{tick(_){let M=_[0],S=As(_,e,t);S&&(g=S.text,p=M,y=M+60*S.seconds+30,u.hidden=S.portrait===void 0,c.hidden=!S.who,a.classList.toggle("high",!!S.high),h.show(S.portrait??"",S.breaksIn),v(c,S.who??""));let b=As(_,e,i);if(b&&(f=b,m=M,v(d,qy[b][Kr()?1:0])),f&&M-m>50&&_[10]&qy[f][2]&&(f=null),d.hidden!==!f&&(d.hidden=!f),f&&(d.style.left=`${_[3]/65536/3.2}%`,d.style.top=`${_[4]/65536/1.8}%`),a.hidden!==M>=y&&(a.hidden=M>=y),M<y){u.hidden||h.tick(M-p,y-M);let E=g.slice(0,Math.max(0,Math.floor((M-p-12)*.8)));E!==x&&(l.textContent=x=E)}return v(s,String(_[2])),v(o,String(_[5])),!!S},reset(){y=-1/0,f=null,d.hidden=!0,a.hidden=!0,l.textContent=x=""}}}Kt();function $y(n){n.innerHTML=`
    <div class="left"><div>SCORE <b id="r-score">0</b></div><div id="r-multi"><b>\xD71</b><i><u></u></i></div></div>
    <div class="right"><span id="r-credits"></span><span id="r-lives"></span><span id="r-bombs"></span><span id="r-gun"></span></div>
    <div id="r-middle" hidden><h1></h1><p></p></div>`;let e=g=>n.querySelector(g),t=e("#r-score"),i=e("#r-multi"),r=e("#r-multi b"),s=e("#r-multi u"),o=e("#r-credits"),a=e("#r-lives"),l=e("#r-bombs"),c=e("#r-gun"),u=e("#r-middle"),h=e("#r-middle h1"),d=e("#r-middle p"),f=(g,p)=>{g.textContent!==p&&(g.textContent=p)},m=(g,p)=>{g.classList.remove("up","down"),g.offsetWidth,g.classList.add(p)},y=0;return{tick(g){let{rules:p,happened:x,run:v}=g;p.over||(y=0);for(let _ of x)_.type==="step up"&&m(i,"up"),_.type==="step down"&&m(i,"down"),_.type==="life lost"&&(m(a,"down"),m(i,"down")),_.type==="extra life"&&m(a,"up"),_.type==="power-up"&&m(c,"up"),_.type==="credits"&&m(o,"up"),_.type==="bomb"&&m(l,"up"),_.type==="over"&&(y=p.score);f(t,p.score.toLocaleString("en-US")),f(r,`\xD7${p.multiplier}`),i.style.opacity=p.multiplier>1?"1":"0.55",s.style.width=`${p.multiplier+p.fill>1?Math.max(0,Math.min(100,p.timer/(v.settings.multiplierSeconds*60)*100)):0}%`,f(o,p.credits?`CREDITS ${p.credits}`:""),f(a,`LIVES ${p.lives}`),f(l,`BOMB ${"\u25CF".repeat(g.state[9])||"\u2013"}`),f(c,`WEAPON ${"\u25AE".repeat(p.level)}${"\u25AF".repeat(Ic-p.level)}`),u.hidden=!p.over&&!p.ended,p.over?(f(h,"CONTINUE?"),f(d,`${Kr()?"Tap to go on":"Press fire"}. You go back a little and keep your guns. Your score (${y.toLocaleString("en-US")}) starts at 0.`)):p.ended&&(f(h,p.continues?"ALL CLEAR":"ALL CLEAR, NO CONTINUES!"),f(d,`Score ${p.score.toLocaleString("en-US")} \xB7 ${Kr()?"Tap":"Press Enter"} to fly again`))}}}Kt();var bd=class extends Error{},I2="Extended Module: ";var P2=263,L2=40,N2=n=>n?[L2,0,0,0,...new Array(P2-33).fill(0)]:[],Ed=class{pos=0;b;constructor(e){this.b=e}need(e){if(this.pos+e>this.b.length)throw new bd(`byte ${this.pos}: unexpected end of file`)}u8(){return this.need(1),this.b[this.pos++]}i8(){return this.u8()<<24>>24}u16(){this.need(2);let e=this.b[this.pos]|this.b[this.pos+1]<<8;return this.pos+=2,e}u32(){this.need(4);let e=(this.b[this.pos]|this.b[this.pos+1]<<8|this.b[this.pos+2]<<16)+this.b[this.pos+3]*16777216;return this.pos+=4,e}bytes(e){this.need(e);let t=this.b.subarray(this.pos,this.pos+e);return this.pos+=e,t}str(e){return String.fromCharCode(...this.bytes(e)).replace(/[\0 ]+$/,"")}get left(){return this.b.length-this.pos}};function Ky(n){let e=new Ed(n);if(e.str(17)!==I2.trimEnd())throw new bd("byte 0: not an XM file");let t=e.str(20);e.u8(),e.str(20),e.u16();let i=e.pos,r=e.u32(),s=e.u16(),o=e.u16(),a=e.u16(),l=e.u16(),c=e.u16(),u=e.u16(),h=e.u16(),d=e.u16(),f=[...e.bytes(256)].slice(0,s);e.pos=i+r;let m=[];for(let x=0;x<l;x++){let v=e.pos,_=e.u32();e.u8();let M=e.u16(),S=e.u16();e.pos=v+_;let b=new Array(M*a*5).fill(0),E=new Ed(e.bytes(S));for(let R=0;S&&R<M*a;R++){let T=E.u8(),I=R*5;if(T&128)for(let L=0;L<5;L++)b[I+L]=T&1<<L?E.u8():0;else{b[I]=T;for(let L=1;L<5;L++)b[I+L]=E.u8()}}m.push({rows:M,data:b})}let y=[];for(let x=0;x<c;x++){let v=e.pos,_=e.u32(),M=e.str(22),S=e.u8(),b=e.u16(),E=[...e.bytes(Math.max(0,_-29))],R=b?E[0]|E[1]<<8|E[2]<<16|E[3]<<24:0;e.pos=v+Math.max(_,29);let T=[],I=[];for(let H=0;H<b;H++){let C=e.pos,Z=e.u32(),B=e.u32(),D=e.u32(),J=e.u8(),P=e.i8(),k=e.u8(),W=e.u8(),K=e.i8();e.u8();let V=e.str(22);e.pos=C+R;let U=k&16?16:8,X=U/8;I.push(Z),T.push({name:V,data:new Int16Array(0),bits:U,loop:k&3,loopStart:B/X,loopLen:D/X,volume:J,finetune:P,pan:W,relNote:K})}T.forEach((H,C)=>{let Z=e.bytes(I[C]),B=Z.length/(H.bits/8);H.data=new Int16Array(B);let D=0;for(let J=0;J<B;J++)H.bits===8?H.data[J]=D=D+Z[J]<<24>>24:H.data[J]=D=D+(Z[2*J]|Z[2*J+1]<<8)<<16>>16});let L=N2(b);y.push({name:M,type:S,samples:T,extra:E.length===L.length&&E.every((H,C)=>H===L[C])?null:E})}let g=4,p=[];if(e.left>=8&&e.str(4)==="XMT1"){let x=JSON.parse(new TextDecoder().decode(e.bytes(e.u32())));g=x.beat,p=x.sections;for(let[v,_,M,S]of x.samples){let b=y[v].samples[_];M!=null&&(b.file=M),S!=null&&(b.base=S)}}return{title:t,tempo:h,bpm:d,channels:a,beat:g,restart:o,linear:(u&1)===1,instruments:y,sections:p,order:f,patterns:m}}async function Zy(n,e){await n.audioWorklet.addModule(new URL("music.player.js",e).href);let t=new Worker(new URL("music.worker.js",e),{type:"module"}),i=new MessageChannel,r=new AudioWorkletNode(n,"speedlazer-music",{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2]});t.postMessage({cmd:"start",rate:n.sampleRate,port:i.port1},[i.port1]),r.port.postMessage({port:i.port2},[i.port2]),t.onerror=g=>console.error("music worker:",g.message);let s=n.createGain();r.connect(s).connect(n.destination);let o=0,a=g=>{let p=performance.now();try{return g()}finally{o+=performance.now()-p}},l={order:0,row:0,time:0},c=[],u=new Map,h=new Map,d=new Map,f={lastForward:null,lastReversed:null,landed:[],faded:[],rang:[],errors:0},m=0;r.port.onmessage=t.onmessage=g=>a(()=>{let p=g.data;if(p.cmd==="pos"){l={order:p.order,row:p.row,time:p.time};for(let x of c)x({...l,song:p.song})}else p.cmd==="landed"?f.landed.push({order:p.order,at:p.at}):p.cmd==="faded"?f.faded.push(p.at):p.cmd==="rang"?f.rang.push(p.at):p.cmd==="loaded"?u.get(`load:${p.name}`)?.(p):p.cmd==="rendered"?u.get(`render:${p.id}`)?.(p):p.cmd==="error"&&(f.errors++,console.error("music:",p.message))});let y=(g,p,x=[])=>new Promise(v=>{u.set(g,_=>{u.delete(g),v(_)}),t.postMessage(p,x)});return{context:n,output:s,debug:f,get mainThreadMs(){return o},load:(g,p,x=0,v=[])=>a(()=>{let _=Ky(new Uint8Array(p));h.set(g,new Map(_.sections.map(S=>[S.name,S.from]))),d.set(g,new Map(_.sections.map(S=>[S.name,{from:S.from,to:S.to}])));let M=p.slice(0);return y(`load:${g}`,{cmd:"load",name:g,bytes:M,beat:_.beat,ready:x,plan:v.map(S=>h.get(g).get(S))},[M]).then(()=>{})}),play:(g,p=0)=>a(()=>t.postMessage({cmd:"play",name:g,order:p})),jump:(g,p,x,{ring:v,then:_}={})=>a(()=>t.postMessage({cmd:"jump",order:g,quantize:p,name:x,ring:v,then:_&&{name:_.song,order:_.order,after:_.after}})),stop:()=>a(()=>t.postMessage({cmd:"stop"})),crossfade:(g,p,x)=>a(()=>t.postMessage({cmd:"crossfade",name:g,order:p,seconds:x})),playReversed:async(g,p,x)=>{let v=String(++m),_=await a(()=>y(`render:${v}`,{cmd:"render",id:v,name:g,from:p,to:x}));a(()=>{let M=n.createBuffer(2,Math.max(1,_.left.length),n.sampleRate);M.copyToChannel(_.left.slice().reverse(),0),M.copyToChannel(_.right.slice().reverse(),1),f.lastForward=_.left,f.lastReversed=M;let S=n.createBufferSource();S.buffer=M,S.connect(s),S.start()})},position:()=>l,onPosition:g=>{c.push(g)},sections:g=>h.get(g)??new Map,ranges:g=>d.get(g)??new Map}}Kt();var D2=12,O2={"player-shot":{level:.22},"hit-metal":{level:.16},"enemy-shot":{level:.5},splash:{level:.4},"boom-drone":{level:.21,own:!0,takes:4,small:!0},"boom-machine":{level:.28,own:!0,takes:4},"boom-mine":{level:.23,own:!0,takes:4},"boom-water":{level:.29,own:!0,takes:3},"boom-part":{level:.26,own:!0,takes:3,big:!0},"rocket-launch":{level:.18,own:!0,takes:4},catapult:{level:.29,own:!0,middle:!0,tell:!0},"mine-blink":{level:.5,tell:!0},"dash-warning":{level:.6,tell:!0},"player-hit":{level:.9,tell:!0},"radio-on":{level:.45},powerup:{level:.9,own:!0}},Qy=["../sound/rocket-near-1.wav","../sound/rocket-near-2.wav"],hc=n=>({...O2,...n.noises}),eb=(n,e)=>(e.takes?Array.from({length:e.takes},(t,i)=>`${n}-${i+1}`):[n]).map(t=>e.own?`../sound/${t}.wav`:`../../p2/content/sfx/${t}.wav`);function F2(n,{looks:e,sounds:t}){if(n.type==="signal")return t[n.kind]??[];if(n.type==="sound")return[n.kind];if(n.type==="playerHit")return["player-hit"];if(n.type==="shot")return[n.kind==="player"?"player-shot":"enemy-shot"];let i=e[n.kind]?.sound?.[n.type];return i?[i]:[]}function U2(n,e,t){let i=new Map,r=hc(e),s=a=>!!r[a].tell;for(let a of n)for(let l of F2(a,e)){if(!r[l])throw new Error(`no sound "${l}"`);let c=i.get(l)??{n:0,x:0};i.set(l,{n:c.n+1,x:c.x+a.x})}let o=Math.max(0,D2-t);return[...i].sort(([a],[l])=>Number(s(l))-Number(s(a))||r[l].level-r[a].level).filter(([a])=>o-- >0||s(a)).map(([a,{n:l,x:c}])=>({sound:a,gain:r[a].level*Math.min(1.6,1+Math.log2(l)*.25),pan:r[a].middle?0:Math.max(-.7,Math.min(.7,(c/l/160-1)*.7))}))}var B2=15,k2=3,jy=15;function Rm(n,e){let t=hc(n),i=new Map,r=0,s=[],o=-1/0;return{tick(a,l){return r++,s=s.filter(c=>r-c<B2),U2(a,n,l).flatMap(c=>{let u=t[c.sound],{gain:h}=c,d=0,f=0;if(u.small){if(s.length>=k2)return[];h*=.75**s.length,s.push(r)}if(u.big&&(r<o+jy&&(d=(o+jy-r)/60,h*=.63),o=r+d*60),u.takes){let m=i.get(c.sound)??u.takes;f=Math.floor(e()*(i.has(c.sound)?u.takes-1:u.takes)),f>=m&&f++,i.set(c.sound,f),h*=10**((e()*2-1)/20)}return[{...c,gain:h,wait:d,take:f,rate:u.takes?2**((e()*2-1)/12):1}]})}}}var H2=3,Jy=.47;function tb(n,e,t){let i=[];for(let r=0;r<512;r++){let s=Ce(r);if(!n[s+0]||!t[e.enemyNames[n[s+2]]]?.whoosh||Math.abs(n[s+6]>>16)>=12)continue;let o=n[s+4]/65536,a=o-n[3]/65536,l=1/(1+(Math.hypot(a,(n[s+5]-n[4])/65536*.6)/85)**2);i.push({id:`${r}-${n[s+1]}`,near:l*Jy,far:.35*Math.sqrt(l)*Jy,pitch:a>0?.8+.55*l:1.35-.7*Math.min(1,-a/40),pan:Math.max(-.9,Math.min(.9,(o/160-1)*.9))})}return i.sort((r,s)=>s.near-r.near).slice(0,H2)}function nb(n,e){let t=!1,i=!1,r=!1,s=0,o=()=>t&&!i&&!e(),a=()=>{o()&&n.state!=="running"&&n.resume().catch(()=>{})};return{wake(){t=!0,a()},run:a,hold(l){i=l,l?n.suspend().catch(()=>{}):a()},hide(){n.suspend().catch(()=>{})},ready(){r=!0},missing(){return s=o()&&!(r&&n.state==="running")?s+1:0,s>=3}}}var Cm=.6,ib=.8;function Im(n){let e=new URL("../dist/music/",document.baseURI).href,t=d=>pd(`${e}${d}.xm`),{first:i,later:r}=By(n),s=[...Object.entries(hc(n)).map(([d,f])=>[d,eb(d,f)]),["flying",Qy]].flatMap(([d,f])=>f.map((m,y)=>[d,y,pd(m)])),o=i.map(d=>[d,t(d)]),a=["music.player.js","music.worker.js","libopenmpt.worklet.js"].map(d=>pd(e+d)),l=Promise.allSettled([...a,...s.map(d=>d[2]),...o.map(d=>d[1])]),c=new Map,u=new Map,h=l;for(let d of r){let f=h.then(()=>t(d));f.then(m=>u.set(d,m),()=>{}),c.set(d,f),h=f.catch(()=>{})}return{base:e,song:t,noises:s,songs:o,later:r,ready:l,early:c,here:u}}function Pm(){let n=new AudioContext,e=nb(n,()=>document.hidden);addEventListener("keydown",e.wake);for(let t of["pointerdown","pointerup","touchend","click"])addEventListener(t,e.wake);return document.addEventListener("visibilitychange",()=>{document.hidden?e.hide():e.run()}),n.addEventListener("statechange",e.run),setInterval(()=>document.body.classList.toggle("no-sound",e.missing()),500),{ctx:n,...e}}async function rb(n,e,t=Im(n),i=Pm()){let{ctx:r}=i,s=new Map,o=hc(n),[a]=await Promise.all([Zy(r,t.base),...t.noises.map(async([B,D,J])=>{let P=s.get(B)??[];s.set(B,P);try{P[D]=await r.decodeAudioData((await J).slice(0))}catch(k){console.warn(`no sound "${B}":`,k)}})]);for(let[B,D]of[...t.songs,...t.here])try{await a.load(B,await D,Mm(n,B),Sm(n,B))}catch(J){console.warn(`no song "${B}" yet:`,J),t.later.unshift(B)}let l=null;async function c(){for(let B of t.later)for(let D=1,J=t.early.get(B)??t.song(B);!a.sections(B).size;D*=2,J=t.song(B))try{await a.load(B,await J,Mm(n,B),Sm(n,B)),l&&cc(l).includes(B)&&C(l);break}catch(P){if(console.warn(`no song "${B}" yet:`,P),D>32)break;await new Promise(k=>setTimeout(k,D*1e3))}}function u(B,D){let J=r.createConstantSource(),P=r.createBiquadFilter();return B.value=0,J.offset.value=D,P.frequency.value=30,P.Q.value=-3,J.connect(P).connect(B),J.start(),J}let h=u(a.output.gain,Cm).offset,d=r.createGain(),f=r.createDynamicsCompressor();d.gain.value=ib,d.connect(f).connect(r.destination),f.channelCountMode="explicit";let m=r.createConstantSource();m.offset.value=1e-5,m.connect(f),m.start();let y=r.createGain();y.connect(d);let g=u(y.gain,1).offset,p=!1,x=ky(),v=()=>{p=document.body.classList.toggle("muted",!p),h.cancelScheduledValues(0),h.value=p?0:Cm,d.gain.value=p?0:ib};addEventListener("keydown",B=>{B.code==="KeyM"&&!B.repeat&&v()});function _(B){for(let[D,J]of[[g,1],...p?[]:[[h,Cm]]])D.cancelScheduledValues(B),D.setTargetAtTime(J*.45,B,.012),D.setTargetAtTime(J,B+.35,.25)}function M(B,D,J=0,{take:P,rate:k=1,wait:W=0}={}){let K=s.get(B)??[],V=K[P??Math.floor(Math.random()*K.length)];if(!V||r.state!=="running")return;let U=r.createBufferSource(),X=r.createGain(),F=r.createStereoPanner(),{big:j,tell:G}=o[B],q=r.currentTime+W;U.buffer=V,U.playbackRate.value=k,X.gain.value=D,F.pan.value=J,U.connect(X).connect(F).connect(j||G?d:y),x.add(U,B!=="player-shot"&&B!=="hit-metal"),U.start(q),j&&_(q+.02)}let S=.1,b=new Map;function E(B){let D=r.currentTime+S,J=s.get("flying");if(!(r.state!=="running"||!J[0]||!J[1])){for(let P of B){let k=b.get(P.id),W=(K,V)=>{K.cancelScheduledValues(D),K.setTargetAtTime(V,D,.02)};if(!k){let K=r.createStereoPanner(),V=u(K.pan,P.pan),U=Math.random()*2;K.connect(d),k={p:V,loops:J.map(X=>{let F=r.createBufferSource(),j=r.createGain(),G=u(j.gain,0);return F.buffer=X,F.loop=!0,F.playbackRate.value=P.pitch,F.connect(j).connect(K),F.start(D,U),{src:F,g:G}})},b.set(P.id,k)}W(k.p.offset,P.pan),k.loops.forEach(({src:K,g:V},U)=>{W(K.playbackRate,P.pitch),W(V.offset,U?P.far:P.near),V.offset.setTargetAtTime(0,D+.2,.03)})}for(let[P,k]of b)if(!B.some(W=>W.id===P)){b.delete(P);for(let{src:W,g:K}of k.loops)K.offset.cancelScheduledValues(D),K.offset.setTargetAtTime(0,D,.02),W.stop(D+.5),K.stop(D+.6);k.p.stop(D+.6)}}}let R=Rm(n,Math.random),T=[],I=!1,L,H=null,C=B=>{if(H=B,l=cc(B).some(W=>t.later.includes(W)&&!a.sections(W).size)?B:null,L||=c(),l)return;let D=(W,K)=>{let V=a.ranges(W).get(K);if(!V)throw new Error(`no section ${K} in ${W}`);return V},{from:J}=D(B.song,B.section),P=B.via?.song??B.song,k=B.via&&D(P,B.via.section);I?a.jump(k?.from??J,B.quantize,P,{ring:B.ring,then:k&&{song:B.song,order:J,after:k.to}}):a.play(B.song,J),I=!0,T.push({section:B.section,at:r.currentTime})},Z={music:a,ctx:r,cues:T,tick(B,D){navigator.getGamepads?.().some(P=>P?.buttons.some(k=>k.pressed))&&i.wake(),E(B[0]===D[0]?[]:tb(B,e,n.looks));let J=B[0]===D[0]?null:As(B,e,n.music);J&&(J.song!==H?.song||J.section!==H.section)&&C(J)}};return i.ready(),{audio:Z,go:C,play:M,mute:v,reset(){H=null,x.stop(),E([]),R=Rm(n,Math.random)},radio:()=>M("radio-on",.45),events(B){for(let D of R.tick(B,x.busy))M(D.sound,D.gain,D.pan,D)}}}Et();Et();Xr();function sb(n){let e=new Map,t=new Map,i=n.clone();return ob(n,i,function(r,s){e.set(s,r),t.set(r,s)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,o=e.get(r),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),i}function ob(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)ob(n.children[i],e.children[i],t)}var Md=class extends pr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Bm(t)}),this.register(function(t){return new km(t)}),this.register(function(t){return new Hm(t)}),this.register(function(t){return new Km(t)}),this.register(function(t){return new Zm(t)}),this.register(function(t){return new jm(t)}),this.register(function(t){return new Gm(t)}),this.register(function(t){return new Vm(t)}),this.register(function(t){return new Wm(t)}),this.register(function(t){return new Xm(t)}),this.register(function(t){return new Um(t)}),this.register(function(t){return new qm(t)}),this.register(function(t){return new zm(t)}),this.register(function(t){return new $m(t)}),this.register(function(t){return new Ym(t)}),this.register(function(t){return new Om(t)}),this.register(function(t){return new Sd(t,mt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Sd(t,mt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Jm(t)})}load(e,t,i,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Gr.extractUrlBase(e);o=Gr.resolveURL(c,this.path)}else o=Gr.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new ia(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===hb){try{o[mt.KHR_BINARY_GLTF]=new Qm(e)}catch(h){r&&r(h);return}s=JSON.parse(o[mt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new o0(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(h){case mt.KHR_MATERIALS_UNLIT:o[h]=new Fm;break;case mt.KHR_DRACO_MESH_COMPRESSION:o[h]=new e0(s,this.dracoLoader);break;case mt.KHR_TEXTURE_TRANSFORM:o[h]=new t0;break;case mt.KHR_MESH_QUANTIZATION:o[h]=new n0;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}};function z2(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function an(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Om=class{constructor(e){this.parser=e,this.name=mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new Ee(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],cn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Il(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Cl(u),c.distance=h;break;case"spot":c=new Rl(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Mr(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},Fm=class{constructor(){this.name=mt.KHR_MATERIALS_UNLIT}getMaterialType(){return xn}extendParams(e,t,i){let r=[];e.color=new Ee(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],cn),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,Rn))}return Promise.all(r)}},Um=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=an(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Bm=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return an(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=an(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ae(s,s)}return Promise.all(r)}},km=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return an(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=an(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(r)}},Hm=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return an(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=an(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},zm=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return an(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=an(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}},Gm=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SHEEN}getMaterialType(e){return an(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=an(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],cn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Rn)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}},Vm=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return an(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=an(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(r)}},Wm=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_VOLUME}getMaterialType(e){return an(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=an(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let s=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(s[0],s[1],s[2],cn),Promise.all(r)}},Xm=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IOR}getMaterialType(e){return an(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=an(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},qm=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return an(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=an(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let s=i.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(s[0],s[1],s[2],cn),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Rn)),Promise.all(r)}},Ym=class{constructor(e){this.parser=e,this.name=mt.EXT_MATERIALS_BUMP}getMaterialType(e){return an(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=an(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(r)}},$m=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return an(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=an(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}},Km=class{constructor(e){this.parser=e,this.name=mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Zm=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},jm=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},Sd=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,r.mode,r.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,r.mode,r.filter),f})})}else return null}},Jm=class{constructor(e){this.name=mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let c of r.primitives)if(c.mode!==Gi.TRIANGLES&&c.mode!==Gi.TRIANGLE_STRIP&&c.mode!==Gi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let m of h){let y=new Ne,g=new O,p=new ei,x=new O(1,1,1),v=new Ct(m.geometry,m.material,d);for(let M=0;M<d;M++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&x.fromBufferAttribute(l.SCALE,M),v.setMatrixAt(M,y.compose(g,p,x));let _=null;for(let M in l)if(M==="_COLOR_0"){let S=l[M];v.instanceColor=new un(S.array,S.itemSize,S.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(_===null){let b=v.geometry;_=new Rt,_.name=b.name;for(let E in b.attributes)_.setAttribute(E,b.attributes[E]);for(let E in b.morphAttributes)_.morphAttributes[E]=b.morphAttributes[E];b.index!==null&&_.setIndex(b.index),_.morphTargetsRelative=b.morphTargetsRelative;for(let E of b.groups)_.addGroup(E.start,E.count,E.materialIndex);b.boundingBox!==null&&(_.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(_.boundingSphere=b.boundingSphere.clone()),_.drawRange.start=b.drawRange.start,_.drawRange.count=b.drawRange.count,_.userData=Object.assign({},b.userData),v.geometry=_}let S=l[M];_.setAttribute(M,new un(S.array,S.itemSize,S.normalized))}on.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),f.push(v)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},hb="glTF",dc=12,ab={JSON:1313821514,BIN:5130562},Qm=class{constructor(e){this.name=mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,dc),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==hb)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-dc,s=new DataView(e,dc),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===ab.JSON){let c=new Uint8Array(e,dc+o,a);this.content=i.decode(c)}else if(l===ab.BIN){let c=dc+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},e0=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=r0[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=r0[u]||u.toLowerCase();if(o[u]!==void 0){let d=i.accessors[e.attributes[u]],f=_a[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,d){r.decodeDracoFile(u,function(f){for(let m in f.attributes){let y=f.attributes[m],g=l[m];g!==void 0&&(y.normalized=g)}h(f)},a,c,cn,d)})})}},t0=class{constructor(){this.name=mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},n0=class{constructor(){this.name=mt.KHR_MESH_QUANTIZATION}},Td=class extends fr{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=i[s+o];return t}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=r-t,h=(i-t)/u,d=h*h,f=d*h,m=e*c,y=m-c,g=-2*f+3*d,p=f-d,x=1-g,v=p-d+h;for(let _=0;_!==a;_++){let M=o[y+_+a],S=o[y+_+l]*u,b=o[m+_+a],E=o[m+_]*u;s[_]=x*M+v*S+g*b+p*E}return s}},G2=new ei,i0=class extends Td{interpolate_(e,t,i,r){let s=super.interpolate_(e,t,i,r);return G2.fromArray(s).normalize().toArray(s),s}},Gi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},_a={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},lb={9728:rn,9729:sn,9984:Xu,9985:ca,9986:oo,9987:An},cb={33071:Oi,33648:Yo,10497:fi},Lm={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},r0={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Rs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},V2={CUBICSPLINE:void 0,LINEAR:Xs,STEP:Ws},Nm={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function W2(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new no({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:mr})),n.DefaultMaterial}function go(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Mr(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function X2(n,e,t){let i=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(i){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(d)}if(r){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(d)}if(s){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return i&&(n.morphAttributes.position=u),r&&(n.morphAttributes.normal=h),s&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function q2(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Y2(n){let e,t=n.extensions&&n.extensions[mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Dm(t.attributes):e=n.indices+":"+Dm(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+Dm(n.targets[i]);return e}function Dm(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function s0(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $2(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var K2=new Ne,o0=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new z2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&o<98?(this.textureLoader=new zr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Pl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ia(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return go(s,a,r),Mr(a,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())s(u,a.children[c])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[mt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){i.load(Gr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Lm[r.type],a=_a[r.componentType],l=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new gn(c,o,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Lm[r.type],c=_a[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=r.byteOffset||0,f=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,m=r.normalized===!0,y,g;if(f&&f!==h){let p=Math.floor(d/f),x="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,v=t.cache.get(x);v||(y=new c(a,p*f,r.count*f/u),v=new $s(y,f/u),t.cache.add(x,v)),g=new ps(v,l,d%f/u,m)}else a===null?y=new c(r.count*l):y=new c(a,d,r.count*l),g=new gn(y,l,m);if(r.sparse!==void 0){let p=Lm.SCALAR,x=_a[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,_=r.sparse.values.byteOffset||0,M=new x(o[1],v,r.sparse.count*p),S=new c(o[2],_,r.sparse.count*l);a!==null&&(g=new gn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,E=M.length;b<E;b++){let R=M[b];if(g.setX(R,S[b*l]),l>=2&&g.setY(R,S[b*l+1]),l>=3&&g.setZ(R,S[b*l+2]),l>=4&&g.setW(R,S[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,i){let r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return u.magFilter=lb[d.magFilter]||sn,u.minFilter=lb[d.minFilter]||An,u.wrapS=cb[d.wrapS]||fi,u.wrapT=cb[d.wrapT]||fi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==rn&&u.minFilter!==sn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=r.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=i.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,m){t.parse(d,f,m)})});else{if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,m){let y=f;t.isImageBitmapLoader===!0&&(y=function(g){let p=new wn(g);p.needsUpdate=!0,f(p)}),t.load(Gr.resolveURL(d,s.path),y,void 0,m)})})}let h=u.then(function(d){return c===!0&&a.revokeObjectURL(l),Mr(d,o),d.userData.mimeType=o.mimeType||$2(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,i,r){let s=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),s.extensions[mt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[mt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[mt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new ea,mi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Qo,mi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(r||s||o){let a="ClonedMaterial:"+i.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return no}loadMaterial(e){let t=this,i=this.json,r=this.extensions,s=i.materials[e],o,a={},l=s.extensions||{},c=[];if(l[mt.KHR_MATERIALS_UNLIT]){let h=r[mt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new Ee(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],cn),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Rn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=_n);let u=s.alphaMode||Nm.OPAQUE;if(u===Nm.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Nm.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==xn&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Ae(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==xn&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==xn){let h=s.emissiveFactor;a.emissive=new Ee().setRGB(h[0],h[1],h[2],cn)}return s.emissiveTexture!==void 0&&o!==xn&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Rn)),Promise.all(c).then(function(){let h=new o(a);return s.name&&(h.name=s.name),Mr(h,s),t.associations.set(h,{materials:e}),s.extensions&&go(r,h,s),h})}createUniqueName(e){let t=Vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function s(a){return i[mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return ub(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Y2(c),h=r[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[mt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=ub(new Rt,c,t),c.mode===Gi.TRIANGLE_STRIP?d=d.then(f=>$p(f,Hl)):c.mode===Gi.TRIANGLE_FAN&&(d=d.then(f=>$p(f,ha))),r[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,r=this.extensions,s=i.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?W2(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,m=u.length;f<m;f++){let y=u[f],g=o[f],p,x=c[f];if(g.mode===Gi.TRIANGLES||g.mode===Gi.TRIANGLE_STRIP||g.mode===Gi.TRIANGLE_FAN||g.mode===void 0){let v=s.isSkinnedMesh===!0,_=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");v&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=v&&_?new al(y,x):new ke(y,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===Gi.LINES)p=new cl(y,x);else if(g.mode===Gi.LINE_STRIP)p=new Zs(y,x);else if(g.mode===Gi.LINE_LOOP)p=new ul(y,x);else if(g.mode===Gi.POINTS)p=new hl(y,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&q2(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Mr(p,s),g.extensions&&go(r,p,g),t.assignFinalMaterial(p),h.push(p)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return s.extensions&&go(r,h[0],s),h[0];let d=new tt;s.extensions&&go(r,d,s),t.associations.set(d,{meshes:e});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new mn(vi.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Ai(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Mr(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let s=r.pop(),o=r,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new Ne;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ll(a,l)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=r.channels.length;h<d;h++){let f=r.channels[h],m=r.samplers[f.sampler],y=f.target,g=y.node,p=r.parameters!==void 0?r.parameters[m.input]:m.input,x=r.parameters!==void 0?r.parameters[m.output]:m.output;y.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(m),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],m=h[2],y=h[3],g=h[4],p=[];for(let v=0,_=d.length;v<_;v++){let M=d[v],S=f[v],b=m[v],E=y[v],R=g[v];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let T=i._createAnimationTracks(M,S,b,E,R);if(T)for(let I=0;I<T.length;I++)p.push(T[I])}let x=new wl(s,void 0,p);return Mr(x,r),x})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){let o=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=r.weights.length;l<c;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,u=a.length;c<u;c++)o.push(i.getDependency("node",a[c]));let l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,K2)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,m=h[0];u.pivot=new O().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(s.isBone===!0?u=new Jo:c.length>1?u=new tt:c.length===1?u=c[0]:u=new on,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=o),Mr(u,s),s.extensions&&go(i,u,s),s.matrix!==void 0){let h=new Ne;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,s=new tt;i.name&&(s.name=r.createUniqueName(i.name)),Mr(s,i),i.extensions&&go(t,s,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?s.add(sb(d)):s.add(d)}let c=u=>{let h=new Map;for(let[d,f]of r.associations)(d instanceof mi||d instanceof wn)&&h.set(d,f);return u.traverse(d=>{let f=r.associations.get(d);f!=null&&h.set(d,f)}),h};return r.associations=c(s),s})}_createAnimationTracks(e,t,i,r,s){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Rs[s.path]===Rs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Rs[s.path]){case Rs.weights:u=Br;break;case Rs.rotation:u=kr;break;case Rs.translation:case Rs.scale:u=xs;break;default:i.itemSize===1?u=Br:u=xs;break}let h=r.interpolation!==void 0?V2[r.interpolation]:Xs,d=this._getArrayFromAccessor(i);for(let f=0,m=l.length;f<m;f++){let y=new u(l[f]+"."+Rs[s.path],t.array,d,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=s0(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof kr?i0:Td;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Z2(n,e,t){let i=e.attributes,r=new ai;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(r.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),a.normalized){let u=s0(_a[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new O,l=new O;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let y=s0(_a[d.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}n.boundingBox=r;let o=new pi;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=o}function ub(n,e,t){let i=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=r0[o]||o.toLowerCase();a in n.attributes||r.push(s(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});r.push(o)}return pt.workingColorSpace!==cn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),Mr(n,e),Z2(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?X2(n,e.targets,t):n})}Kt();Et();Et();var wd={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Ae(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};function db(n){let e=new Ae,t=new ta(1,1),i=new Le({uniforms:Ph.clone(wd.uniforms),vertexShader:wd.vertexShader,fragmentShader:wd.fragmentShader,depthTest:!1,depthWrite:!1}),r=new er().add(new ke(new Je(2,2),i)),s=new Ai(-1,1,1,-1,0,1);return r.children[0].frustumCulled=!1,()=>{n.getDrawingBufferSize(e),(t.image.width!==e.x||t.image.height!==e.y)&&(t.dispose(),t=new ta(e.x,e.y),t.minFilter=t.magFilter=sn,i.uniforms.tDiffuse.value=t,i.uniforms.resolution.value.set(1/e.x,1/e.y)),n.copyFramebufferToTexture(t),n.render(r,s)}}ql();kh();var fb=4;function pb(n,e,t,i,r=0){if(t.some(o=>i[o]?.narrow))return 0;let s=n*.88+r;for(let o of e)o.type==="blast"&&o.value>=16&&(s+=1.2),(o.type==="playerHit"||o.type==="splash"&&(i[o.kind]?.splash??0)>=40)&&(s=fb);return Math.min(fb,s)}Et();Kt();Et();Xr();var mb="uniform vec3 hazeColor; uniform float haze; uniform float opacity;";var J2=n=>new Le({transparent:!0,side:vn,uniforms:{opacity:{value:1},haze:{value:0},hazeColor:{value:new Ee(15981784)}},vertexShader:`void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position + normal * ${n.toFixed(3)}, 1.0); }`,fragmentShader:`${mb} void main() { gl_FragColor = vec4(mix(vec3(0.02, 0.01, 0.03), hazeColor, haze), opacity); }`});function gb(n,e){let t=[],i=[],r=null;n.updateMatrixWorld(!0),n.traverse(u=>{if(!(u instanceof ke))return;let h=u.material,d=u.geometry.clone().applyMatrix4(u.matrixWorld),f=d.attributes.position.count,m=h.color.clone().convertLinearToSRGB();h.map&&(r=h.map);let y=h.map?1:h.name.startsWith("glow")?2:0,g=new Rt().setIndex(d.index);if(g.setAttribute("position",d.attributes.position),g.setAttribute("normal",d.attributes.normal),g.setAttribute("uv",d.attributes.uv??new gn(new Float32Array(f*2),2)),g.setAttribute("paint",new gn(new Float32Array(f*4).map((v,_)=>[m.r,m.g,m.b,y][_%4]),4)),t.push(g),y===2)return;let p=new Rt().setIndex(d.index);p.setAttribute("position",d.attributes.position);let x=jh(p,.001);x.computeVertexNormals(),i.push(x)});let s=Gn(t),o=Gn(i);s.computeBoundingBox();let a=e/(s.boundingBox.max.x-s.boundingBox.min.x);s.scale(a,a,a),o.scale(a,a,a);let l=r;l.colorSpace=Wt,l.anisotropy=8,l.needsUpdate=!0;let c=new Le({transparent:!0,uniforms:{map:{value:l},opacity:{value:1},haze:{value:0},hazeColor:{value:new Ee(15981784)}},vertexShader:"attribute vec4 paint; varying vec4 vC; varying vec2 vUv; varying vec3 vN; void main() { vC = paint; vUv = uv; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`${mb} uniform sampler2D map; varying vec4 vC; varying vec2 vUv; varying vec3 vN;
      void main() {
        float l = dot(normalize(vN), normalize(vec3(0.25, 0.85, 0.45)));
        float tone = 0.62 + 0.3 * smoothstep(-0.25, 0.05, l) + 0.16 * smoothstep(0.45, 0.6, l) + 0.2 * smoothstep(0.93, 0.97, l);
        vec3 drawn = texture2D(map, vUv).rgb * (0.86 + 0.16 * smoothstep(-0.3, 0.2, l));
        vec3 c = vC.a > 1.5 ? vC.rgb : vC.a > 0.5 ? drawn : vC.rgb * tone;
        gl_FragColor = vec4(mix(c, hazeColor, haze), opacity);
      }`});return{body:new ke(s,c),line:new ke(o,J2(e*.0065))}}kh();zn();Et();Xr();zn();var xb=12;function vb(){let n=(o,a)=>o.setAttribute("up",new ze(new Array(o.attributes.position.count).fill(a),1)),e=Gn([n(new Je(3.4,3.2).rotateX(-Math.PI/2).translate(.5,.3,0),0),n(new Je(2.5,4.4).translate(.12,1.6,1.02),1)]),t={value:0},i=new Ct(e,new Le({transparent:!0,depthWrite:!1,uniforms:{...Tt(),moved:t},vertexShader:`attribute float up; uniform float moved; varying vec3 vP, vC; varying float vUp, vX, vThere; void main() { vP = position; vec4 mid = instanceMatrix[3]; vThere = instanceMatrix[1].y * smoothstep(-164.0, -121.0, mid.x + instanceMatrix[0].x) * smoothstep(166.0, 156.0, mid.x - instanceMatrix[0].x); 
      vUp = up; vC = instanceColor; vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vX = w.x + moved; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform sampler2D grain; uniform float clock; varying vec3 vP, vC; varying float vUp, vX, vThere;
      void main() {
        float a, n = texture2D(grain, vec2(vX * 0.021 + clock * 0.05, vP.z * 0.12 + vUp * 0.4 + clock * 0.02)).r, fine = texture2D(grain, vec2(vX * 0.075, vP.z * 0.3 - clock * 0.06 + vP.y * 0.03)).r;
        n = n * 0.6 + fine * 0.4;
        if (vUp > 0.5) { 
          float top = (0.35 + 2.2 * exp(-pow((vP.x + 0.86) * 5.0, 2.0)) + 0.5 * smoothstep(0.6, 1.0, vP.x)) * max(0.0, 2.2 * n - 0.25);
          a = smoothstep(top, top - 0.45, vP.y) * smoothstep(-1.12, -1.0, vP.x) * (1.0 - smoothstep(1.0, 1.3, vP.x));
        } else {
          float back = smoothstep(0.7, 2.2, vP.x), wide = mix(1.0, 1.35, smoothstep(-1.0, 2.0, vP.x)), z = abs(vP.z) / wide; 
          float edge = 1.0 - smoothstep(0.0, 0.42, abs(z - 1.0)), ends = smoothstep(-1.2, -0.95, vP.x) * (1.0 - back);
          a = smoothstep(0.62, 0.35, n + 0.35 * (1.0 - max(edge, (1.0 - back) * 0.45 * step(z, 1.0))) + 0.2 * back) * ends;
        }
        gl_FragColor = vec4(mix(vec3(0.72, 0.86, 0.96), vec3(1.0), smoothstep(0.35, 0.8, a)) * vC, a * 0.9 * vThere);
      }`}),xb);i.setColorAt(0,new Ee(1,1,1)),i.frustumCulled=!1,i.renderOrder=1,i.count=0;let r=new Ne,s=0;return{object:i,start(){s=0},put(o,a,l,c,u,h,d){s<xb&&h>0&&(i.setMatrixAt(s,r.makeScale(c,h,u).setPosition(o,a,l)),i.setColorAt(s++,d))},done(o){t.value=o,i.count=s,i.visible=s>0,i.instanceMatrix.needsUpdate=i.instanceColor.needsUpdate=!0}}}_i();Et();var xo=40,_b=30,a0=[[.75,4.6,1,.33,[1,.8,.45],[.9,.2,.16]],[-.1,2.9,.8,.8,[1,.97,.62],[1,.84,.36]]],Q2=17,e3=2.5,t3=n=>{let e=Math.max(-1,Math.min(1,n/e3));return Q2*(1+(e>0?.5:.45)*e)};function yb(){let n=xo*a0.length,e=new ui().copy(new Je(1,1)),t=new un(new Float32Array(n*4),4).setUsage(lo),i=new Float32Array(n*4);for(let l=0;l<n;l++){let c=l%xo/xo,u=c**.8,[,,,h,d,f]=a0[Math.floor(l/xo)];i.set([...d.map((m,y)=>m+(f[y]-m)*u),h*(1-c)**1.2],l*4)}e.setAttribute("place",t).setAttribute("hue",new un(i,4)),e.instanceCount=n;let r=new ke(e,new Le({transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 place, hue; varying vec2 p; varying vec4 c; void main() { p = position.xy * 2.0; c = hue; vec4 v = viewMatrix * vec4(place.xyz, 1.0); v.xy += position.xy * place.w; gl_Position = projectionMatrix * v; }",fragmentShader:"varying vec2 p; varying vec4 c; void main() { float a = max(0.0, 1.0 - dot(p, p)); gl_FragColor = vec4(c.rgb, c.a * a); }"}));r.frustumCulled=!1,r.renderOrder=8;let s=[],o=0,a=0;return{object:r,reset(){s.length=o=a=0},tick(l,c){a=o,o+=(l-o)*.14,s.unshift(c),s.length=Math.min(s.length,_b+3)},render(l,c,u,h,d=1){let f=t3(a+(o-a)*u)*d*(1+.05*Math.sin(h*1.7)+.04*Math.sin(h*2.9));a0.forEach(([m,y,g],p)=>{for(let x=0;x<xo;x++){let v=x/xo,_=v*_b*g+1-u,M=Math.floor(_),S=s[Math.min(M,s.length-1)]??c,b=s[Math.min(M+1,s.length-1)]??c;t.setXYZW(p*xo+x,l.x-v*f*g,l.y+m*(1-.5*v)+(S+(b-S)*(_-M)-c)*.22*v,l.z,y*(1-v)+.5)}}),t.needsUpdate=!0}}}var Vi=n=>n/65536,n3=new O(26,9,1).multiplyScalar(1+.6*hn.fire.halo**2),i3=new O(17,17,1),r3=n=>new Le({uniforms:{map:n,...Tt()},vertexShader:"attribute vec4 paint; varying vec4 vC; varying vec2 vUv; varying vec3 vN, vW, vO, vOn; void main() { vC = paint; vUv = uv; vO = position; vOn = normal; vN = mat3(modelMatrix) * normal; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform sampler2D map; varying vec4 vC; varying vec2 vUv; varying vec3 vN, vW, vO, vOn; ${$h}
    void main() { vec3 c = vC.a > 1.5 ? vC.rgb : metal(vC.a > 0.5 ? texture2D(map, vUv).rgb : vC.rgb, normalize(vN), vW, vO, vOn, vec3(1.08), 0.0, 0.0); gl_FragColor = vec4(c, 1.0); }`});function bb(n,e,t,{shapes:i,characters:r,aside:s=a=>a,edge:o=()=>!1}){let a=new tt,l=Object.values(i).map(P=>P.shape),c=Object.values(r);for(let P of l)P.draw();for(let P of[...l,...c])a.add(P.object);let u=new tt,h=gb(t,24);u.add(new ke(h.body.geometry,r3(h.body.material.uniforms.map))),a.add(u);let d=yb(),f=new O,m=new O,{position:y,paint:g}=h.body.geometry.attributes,p=new ai;for(let P=0;P<y.count;P++)g.getW(P)===2&&p.expandByPoint(m.fromBufferAttribute(y,P));p.getCenter(f),a.add(d.object);let x=[{ours:!0,size:[5.4,1.25,1.25],hex:2071784,z:0},{ours:!0,size:[4.6,.75,.75],hex:16056319,z:1.5},{ours:!1,size:[3.4,3.4,3.4],hex:16734751,z:-2},{ours:!1,size:[2.5,2.5,2.5],hex:16765503,z:3},{ours:!1,size:[1.2,1.2,1.2],hex:16777215,z:6}].map(P=>{let k=new Ct(new Cn(1,12,8).scale(P.size[0],P.size[1],P.size[2]),new xn({color:Ht(P.hex)}),2048);return k.frustumCulled=!1,k.userData.thin=!0,a.add(k),{...P,mesh:k,n:0}}),v=new Ct(new Je(1,1),new Le({transparent:!0,depthWrite:!1,blending:In,blendSrc:Hn,blendDst:Yn,vertexShader:"varying vec2 p; varying vec3 c; void main() { p = position.xy * 2.0; c = instanceColor; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 p; varying vec3 c; void main() { float a = max(0.0, 1.0 - length(p)); a *= a * ${hn.fire.halo.toFixed(2)}; gl_FragColor = vec4(c * a, step(c.r, c.b) * min(1.0, a * 0.9)); }`}),2056),_=new Ee,M=new Ee(1.5,.6,.16),S=new Ee(3,2.5,1.7),b=new Ee(.2,.68,1.05),E=new Ee(1,.42,.1),R=new Ct(new Je(19,19),new Le({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p; void main() { p = position.xy / 9.5; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 p; void main() { gl_FragColor = vec4(0.05, 0.03, 0.035, 0.85 * smoothstep(1.0, 0.35, length(p))); }"}),2048);R.frustumCulled=!1,R.count=0,R.renderOrder=8,a.add(R),v.setColorAt(0,b),v.frustumCulled=!1,v.count=0,v.renderOrder=9,a.add(v);let T=new Ct(new js(1,24).rotateX(-Math.PI/2).scale(8,1,15),new Le({transparent:!0,depthWrite:!1,blending:In,blendEquation:zu,vertexShader:"varying vec2 q; void main() { q = position.xz / vec2(8.0, 15.0); gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position * vec3(1.25, 1.0, 1.25), 1.0); }",fragmentShader:"varying vec2 q; void main() { gl_FragColor = vec4(mix(vec3(0.6, 0.75, 1.0), vec3(0.06, 0.18, 0.34), smoothstep(1.0, 0.25, length(q))), 1.0); }"}),64);T.frustumCulled=!1,T.renderOrder=8,a.add(T);let I=vb();a.add(I.object);let L=n.enemyNames.map(P=>e[P]),H=new Ne,C=new Ne,Z=0,B=0,D=new Float32Array(512),J=new Float32Array(512);return{object:a,reset(){Z=B=0,D.fill(0),J.fill(0),d.reset();for(let P of c)P.reset()},prepare(){for(let P of l)P.start(),P.put(H.makeTranslation(0,0,0)),P.done();for(let P of x)P.mesh.count=1,P.mesh.visible=!0;T.count=v.count=R.count=1,I.object.count=1;for(let P of c)P.object.visible=!0},tick(P,k){B=Z,J.set(D);for(let K=0;K<512;K++){let V=Ce(K);P[V+0]&&k[V+0]&&P[V+1]===k[V+1]?D[K]+=(Vi(k[V+5]-P[V+5])-D[K])*.14:D[K]=J[K]=0}for(let[K,V]of Object.entries(r)){let U=-1;for(let X=0;X<512;X++)k[Ce(X)+0]&&L[k[Ce(X)+2]]?.model===K&&(U=Ce(X));V.tick(P,k,U)}let W=Vi(k[4]-P[4]);d.tick(Vi(k[3]-P[3]),90-Vi(k[4])),Z+=(Math.max(-1,Math.min(1,W/2))-Z)*.16},render(P,k,W,K,V=1){let U=k[0]+W,X=B+(Z-B)*W,F=(oe,ce,Ie)=>Ie?Vi(P[oe+ce])+(Vi(k[oe+ce])-Vi(P[oe+ce]))*W:Vi(k[oe+ce]);for(let oe of l)oe.start();for(let oe of c)oe.object.visible=!1;let j=0;I.start();for(let oe=0;oe<512;oe++){let ce=Ce(oe);if(!k[ce+0])continue;let Ie=!!P[ce+0]&&P[ce+1]===k[ce+1],Oe=k[ce+2],{model:ct,dives:ut,wake:Nt}=L[Oe],rt=-F(ce,6,Ie),wt=s(F(ce,4,Ie)-160,rt),Bt=90-F(ce,5,Ie),bn=Math.min(1,k[ce+21]/4),$=k[ce+23];if(ct===null)continue;let Nn=r[ct];if(Nn){Nn.object.visible=!0,Nn.render({x:wt,y:Bt,z:rt,tick:U,alpha:W,health:k[ce+3]/n.enemies[Oe*4],flash:bn,charge:$});continue}let yt=i[ct];if(!yt)throw new Error(`the scene has no "${ct}"`);let kt=Ie?Vi(k[ce+4]-P[ce+4]):0,_e=Ie?Vi(k[ce+5]-P[ce+5]):0;if(ut&&90-Bt>yn&&j<64){let $e=Bh(wt+160,90-Bt);T.setMatrixAt(j++,H.makeTranslation($e.x-160,90-$e.y+.4,-$e.z))}let zt={vx:kt,vy:_e,dive:J[oe]+(D[oe]-J[oe])*W,dx:Vi(k[3]-k[ce+4]),dy:Vi(k[4]-k[ce+5]),y:Bt,tick:U,e:oe,barrel:k[ce+22]/512*Math.PI,health:k[ce+3]/n.enemies[Oe*4]};H.makeRotationZ(yt.roll?.(zt)??0),yt.turn&&H.multiply(C.makeRotationY(yt.turn(zt)));let Ye=$>0?Math.sin(U*($<24?1.3:.6))>0?1:.25:0;yt.shape.put(H.setPosition(wt,Bt,rt),bn,Ye,yt.aim?.(zt)),Nt&&I.put(wt,90-yn,rt-(Nt[2]??0),Nt[0],Nt[1],Math.min(1,(yn+4-(90-Bt))/6),yt.shape.light)}for(let oe of l)oe.done();I.done(K),T.count=j,T.visible=j>0,T.instanceMatrix.needsUpdate=!0;let G={x:F(0,3,!0)-160,y:90-F(0,4,!0)},q=0,he=0,Q=!1;for(let oe of x)oe.n=0;for(let oe=0;oe<2048;oe++){let ce=jt(oe);if(!k[ce+0])continue;let Ie=!!P[ce+0],Oe=k[ce+1]===1,ct=F(ce,2,Ie)-160,ut=90-F(ce,3,Ie),Nt=-F(ce,4,Ie),rt=Oe&&Ie?Math.atan2(P[ce+3]-k[ce+3],k[ce+2]-P[ce+2]):0;v.setMatrixAt(q,H.makeRotationZ(rt).scale(Oe?n3:i3).setPosition(ct-(Oe?3:0),ut,Nt-3)),v.setColorAt(q++,Oe?b:E),!Oe&&o()&&R.setMatrixAt(he++,H.makeTranslation(ct,ut,Nt-5)),Q||=Oe&&ct-G.x<30;for(let wt of x)wt.ours===Oe&&wt.mesh.setMatrixAt(wt.n++,H.makeRotationZ(rt).setPosition(ct,ut,Nt+wt.z))}for(let oe of x)oe.mesh.count=oe.n,oe.mesh.visible=oe.n>0,oe.mesh.instanceMatrix.needsUpdate=!0;for(let oe of wv(U-1,K))for(let[ce,Ie]of[[74,M],[30,S]])q<v.instanceMatrix.count&&(v.setMatrixAt(q,H.makeScale(ce*oe.force*(1.3-.5*oe.left),ce*oe.force*(1.3-.5*oe.left),1).setPosition(oe.x,oe.y,oe.z)),v.setColorAt(q++,_.copy(Ie).multiplyScalar(oe.left)));R.count=he,R.visible=he>0,R.instanceMatrix.needsUpdate=!0,v.count=q,v.visible=q>0,v.instanceMatrix.needsUpdate=v.instanceColor.needsUpdate=!0,Tv(U-1,K,{on:Q,...G}),u.position.set(G.x,G.y,0),u.rotation.set(X*.55,0,-X*.1);let pe=k[6]===0||Math.floor(k[0]/4)%2===0;for(let oe of u.children)oe.layers[pe?"enable":"disable"](0);u.updateMatrixWorld(),d.render(m.copy(f).applyMatrix4(u.matrixWorld),G.y,W,U,V)}}}function Eb(n){let e=n.getExtension("EXT_disjoint_timer_query_webgl2"),t=[],i=[],r=s=>{let o=[...i].sort((a,l)=>a-l);return o.length?o[Math.min(o.length-1,Math.floor(o.length*s))].toFixed(1):"-"};return{time(s){if(!e)return s();for(;t.length&&n.getQueryParameter(t[0],n.QUERY_RESULT_AVAILABLE);)i.push(n.getQueryParameter(t[0],n.QUERY_RESULT)/1e6),n.deleteQuery(t.shift());let o=n.createQuery();n.beginQuery(e.TIME_ELAPSED_EXT,o),s(),n.endQuery(e.TIME_ELAPSED_EXT),t.push(o)},clear(){i=[]},median:()=>r(.5),p99:()=>r(.99),name(){let s=n.getExtension("WEBGL_debug_renderer_info");return s?String(n.getParameter(s.UNMASKED_RENDERER_WEBGL)):"?"}}}jp();Et();ql();zn();zn();var Mb=`
  uniform vec3 day; ${Kh}
  float wet(vec2 p) { return texture2D(grain, p).r; }
  vec4 splash(vec2 q, float k, float kind, float own) {
    vec3 sea = seaAt(day, day, 0.0), deep = mix(sea, day * vec3(0.05, 0.42, 0.52), 0.55 - 0.35 * glow), clear = mix(sea, day * mix(vec3(0.38, 0.80, 0.86), vec3(0.62, 0.68, 0.92), glow), 0.7);
    vec3 white = day * mix(vec3(0.93, 0.98, 1.0), vec3(0.92, 0.90, 1.08), glow) + vec3(0.30, 0.12, 0.04) * glow * smoothstep(-0.3, 0.4, q.x); 
    if (kind < 3.5) { 
      float r = length(q) * 2.0, n = wet(q * 0.5 + own + k * 0.06);
      return vec4(mix(clear, white, 0.75), smoothstep(1.0, 0.1, r + (n - 0.5) * 1.3) * smoothstep(0.0, 0.15, k) * (1.0 - k));
    }
    if (kind > 10.5) { 
      float a = 0.0, lit = 0.0;
      for (int i = 0; i < 4; i++) {
        float f = float(i), s = 0.10 * (1.0 - 0.22 * f); vec2 at = vec2((fract(own * 3.1 + f * 0.755) - 0.5) * 0.6, (fract(own * 7.3 + f * 0.618) - 0.5) * 0.7), d = (q - at) / vec2(s * 1.6, s);
        float b = 1.0 - dot(d, d); if (b > a) { a = b; lit = d.y; }
      }
      return vec4(mix(clear, white, 0.75 + 0.25 * lit), smoothstep(0.0, 0.45, a) * (1.0 - smoothstep(0.7, 1.0, k)));
    }
    bool tower = kind < 8.5;
    float up = 1.0 - pow(1.0 - min(1.0, k / 0.3), 2.5), fall = smoothstep(0.42, 1.0, k), y = q.y + 0.38, high = up * (1.0 - fall * fall), body, foam, thick;
    if (tower) {
      float top = 0.80 * high + 0.02, v = y / top; vec2 g = vec2(q.x * 0.9 + own, (y - top) * 0.42); 
      float n = wet(g), fine = wet(g * vec2(3.1, 2.3) + 0.4), grit = wet(g * vec2(7.0, 4.0)), lean = (wet(vec2(own * 3.0, (y - top) * 0.3)) - 0.5) * 0.16 * y;
      float wide = mix(0.15, 0.075, smoothstep(0.0, 0.3, y)) + 0.075 * smoothstep(0.45, 0.85, v) + 0.10 * exp(-y * 13.0) + 0.05 * fall;
      wide *= 0.1 + 1.25 * n + 0.6 * fine;
      float side = 1.0 - abs(q.x - lean) / wide, cap = (top - y) / 0.13 + (n + fine - 1.0) * 1.6 - pow(abs(q.x - lean) / 0.16, 2.0) * 0.5;
      thick = min(side * 1.7, cap);
      body = smoothstep(0.0, 0.3, thick + (fine + grit - 1.0) * 1.1);
      foam = max(smoothstep(1.0, 0.25, thick + (grit - 0.5)), smoothstep(0.35, 0.85, v + (n + fine - 1.0) * 0.9)) + smoothstep(0.46, 0.60, wet(vec2(q.x * 3.4 + own, (y - top) * 0.5))) * 0.85 + smoothstep(0.25, 0.0, y) * 0.6; 
      body *= smoothstep(fall * 1.05 - 0.25, fall * 1.05 + 0.05, n * 0.7 + fine * 0.5); 
    } else {
      float open = kind < 9.5 ? 1.15 : 0.8, tall = kind < 9.5 ? 0.62 : 0.86; vec2 d = vec2(q.x * (1.0 - 0.25 * k), y + 0.10);
      float a = atan(d.x, d.y), r = length(d), jets = 0.5 + 0.5 * sin(a * (kind < 9.5 ? 13.0 : 15.0) + own * 40.0 + (wet(vec2(a * 0.3, own)) - 0.5) * 7.0), n = wet(vec2(a * 0.5 + own, r * 0.7 - high * 0.5)), fine = wet(vec2(a * 1.6 + own, r * 1.9 - high * 1.3));
      float reach = 0.10 + tall * high * (0.42 + 0.58 * jets * (0.4 + 1.2 * n)) * (1.0 - 0.5 * smoothstep(0.1, open, abs(a))), grit = wet(q * 2.3 + vec2(own, own - high * 0.8));
      thick = min((reach - r) / 0.2, (open - abs(a)) / 0.3);
      body = smoothstep(0.0, 0.45, thick + (fine + grit - 1.0) * 1.9 * smoothstep(0.05, 0.4, r)); 
      foam = max(smoothstep(1.1, 0.2, thick), smoothstep(0.42, 0.58, fine) * 0.9) * 0.85 + 0.1;
      body *= smoothstep(fall * 1.1 - 0.25, fall * 1.1 + 0.05, n * 0.6 + fine * 0.6);
    }
    body *= smoothstep(-0.012, 0.012, y);
    
    float ring = length(vec2(q.x, y * 5.0)) / (0.12 + 0.34 * sqrt(k)), at = smoothstep(1.0, 0.75, ring + (wet(q * vec2(1.6, 6.0) + own) - 0.5) * 0.9) * (1.0 - smoothstep(0.55, 1.0, k)) * smoothstep(0.0, 0.05, k);
    foam = clamp(foam, 0.0, 1.0); white *= mix(vec3(0.70, 0.82, 0.92), vec3(1.0), smoothstep(0.36, 0.62, wet(q * vec2(2.6, 1.7) + vec2(own, -high * 0.9)) + q.x * 0.25)); 
    vec3 c = mix(mix(clear, deep, smoothstep(0.2, 1.6, thick)), white, foam);
    float a = body * mix(0.72, 0.95, foam) * smoothstep(0.0, 0.04, k);
    float rest = at * 0.75 * (1.0 - a);
    return vec4((c * a + white * rest) / max(a + rest, 1e-3), a + rest);
  }`;function l0(n,e=2e4){let t=pv(e),i=t.FIELDS,r=new Ll(t.data,i).setUsage(lo),s=new ui;s.setAttribute("position",new ze([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),s.setIndex([0,1,2,0,2,3]),["a","b","c","d","e","f"].forEach((c,u)=>s.setAttribute(c,new ps(r,4,u*4))),s.instanceCount=0,n.colorSpace=Wt,n.generateMipmaps=!0,n.minFilter=An;let o=new Le({transparent:!0,depthWrite:!1,depthTest:!0,blending:In,blendSrc:Hn,blendDst:Yn,uniforms:{...Tt(),sheet:{value:n},now:{value:0},moved:{value:0}},vertexShader:`
      attribute vec4 a, b, c, d, e, f; uniform float now, moved; varying vec2 vUv; varying vec4 vC; varying float vGlow, vRag, vOwn; varying vec2 vSoft; varying vec4 vWater; varying float vOwnW;
      void main() {
        float age = now - a.w, k = age / max(c.x, 1.0);
        if (c.x < 0.5 || k < 0.0 || k >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; } 
        float dist = b.z > 0.0 ? (1.0 - exp(-b.z * age)) / b.z : age, size = mix(c.y, c.z, 1.0 - (1.0 - k) * (1.0 - k)) * mix(1.0, ${hn.fire.size.toFixed(2)}, step(0.4, d.w));
        vec2 p = a.xy + b.xy * dist + vec2(c.w < 0.0 ? 0.0 : e.w - moved, 0.5 * b.w * age * age);
        float w = c.w > 10.5 ? atan(-(b.y + b.w * age), b.x) : d.x + d.y * age; 
        vec2 q = mat2(cos(w), sin(w), -sin(w), cos(w)) * position.xy * size * (c.w > 11.5 ? vec2(2.2, 1.0) : c.w > 10.5 ? vec2(1.7, 1.0) : vec2(1.0));
        gl_Position = projectionMatrix * (viewMatrix * vec4(p.x - 160.0, 90.0 - p.y, -a.z + 1.0, 1.0) + vec4(q, 0.0, 0.0)); 
        vUv = (vec2(mod(c.w, 4.0), 3.0 - floor(c.w / 4.0)) + position.xy + 0.5) / 4.0;
        vSoft = c.w < 0.0 ? position.xy * 2.0 : vec2(9.0);
        vC = vec4(mix(e.rgb, f.rgb, sqrt(k)), d.z * min(1.0, (1.0 - k) * 1.6) * (1.0 - k));
        vWater = vec4(position.xy, k, c.w == 3.0 || (c.w > 7.5 && c.w < 11.5) ? c.w : -1.0); if (vWater.w > 0.0) { vC.a = d.z; vOwnW = fract(a.w * 0.37 + a.x * 0.113); }
        vGlow = d.w; vOwn = fract(d.x * 7.0); vRag = c.w < 6.5 ? 0.35 + 0.65 * k : 0.0; 
      }`,fragmentShader:`
      uniform sampler2D sheet, grain; varying vec2 vUv; varying vec4 vC; varying float vGlow, vRag, vOwn; varying vec2 vSoft; varying vec4 vWater; varying float vOwnW; ${Mb}
      void main() {
        if (vWater.w > 0.0) { vec4 s = splash(vWater.xy, vWater.z, vWater.w, vOwnW) * vec4(vC.rgb, 1.0); s.a *= vC.a; gl_FragColor = vec4(s.rgb * s.a, s.a); return; }
        if (vSoft.x < 5.0) { float a = max(0.0, 1.0 - dot(vSoft, vSoft)) * vC.a; gl_FragColor = vec4(vC.rgb * a, a * (1.0 - vGlow)); return; }
        float t = texture2D(sheet, vUv).r * (1.0 + vRag * (texture2D(grain, vUv * 1.3 + vOwn).r * 5.0 - 2.7)), solid = smoothstep(0.05, 0.62, t) * vC.a;
        float hot = step(0.4, vGlow) * vC.a; vec3 c = vC.rgb * mix(0.5, 1.25, t); 
        c = mix(c, vec3(1.25, 1.1, 0.8), smoothstep(0.45, 0.95, t * (0.5 + hot * 0.7)) * ${hn.fire.hot.toFixed(2)} * hot);
        gl_FragColor = vec4(c * solid, solid * (1.0 - vGlow));
      }`}),a=new ke(s,o);a.frustumCulled=!1,a.renderOrder=10;let l=0;return{object:a,add(c){for(let u of c)t.add(u)},prepare(){s.instanceCount=1},update(c,u){let{head:h,count:d}=t;h!==l&&(r.clearUpdateRanges(),h>l?r.addUpdateRange(l*i,(h-l)*i):(r.addUpdateRange(l*i,(e-l)*i),h&&r.addUpdateRange(0,h*i)),r.needsUpdate=!0,l=h),s.instanceCount=d,o.uniforms.now.value=c,o.uniforms.moved.value=u},clear(){t.clear(),l=0,r.clearUpdateRanges(),r.needsUpdate=!0,s.instanceCount=0}}}Et();var s3=540,Sb=400,o3=700;function Tb(n,e=0){if(e>1&&n/e>=Sb&&n/e<=o3)return e;let t=Math.round(n/s3);return t>1&&n/t>=Sb?t:1}function wb(n){let e=new kn(2,2),t=new Ai(-1,1,1,-1,0,1),i=new ke(new Je(2,2),new Le({depthTest:!1,depthWrite:!1,uniforms:{map:{value:e.texture}},vertexShader:"varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 at; void main() { gl_FragColor = vec4(texture2D(map, at).rgb, 1.0); }"})),r=new er().add(i);return i.frustumCulled=!1,{setSize(s,o){e.setSize(s*2,o*2)},draw(s,o){n.setRenderTarget(e),n.render(s,o),n.setRenderTarget(null),n.render(r,t)}}}zn();_i();var a3=1080,ii=n=>n/65536;async function Ab(n,e,{looks:t},i,r,s){let o=new Oh({canvas:n,antialias:!1,preserveDrawingBuffer:!0});o.outputColorSpace=cn,o.setClearColor(Uv);let a=new mn(30,16/9,10,6e3),l=new er,c=90/Math.tan(Math.PI/12),u=new O,h=vi.lerp;a.position.z=c;function d({behind:V=0,back:U=0,sink:X=0},F,j){let G=V*1.47,q=h(c,165,V)*(1+.18*U);u.set((F+50)*V,(j+16+X)*V,0),a.position.set(u.x-Math.sin(G)*q,u.y+14*V,Math.cos(G)*q),V?a.lookAt(u):a.rotation.set(0,0,0)}let f=V=>new URL(V,document.baseURI).href,m=async V=>(await Ts(()=>new Md().loadAsync(f(V)))).scene,y=V=>Ts(()=>new zr().loadAsync(f(`../art/${V}`))),[g,p,x]=await Promise.all([m("../../p3/art/ship.glb"),y("effects.webp"),i({ir:e,picture:y,model:V=>m(`../art/${V}`)})]),v=bb(e,t,g,x),_=l0(p),M=l0(p,4096),S=new Map;l.add(x.object,v.object,M.object,_.object);let b=Vv(o,l);Gv(l),l.add(b.object);let E=db(o),R=Eb(o.getContext()),T=-r,I=0,L=0,H=!1,C=n.parentElement,Z=new URLSearchParams(location.search).get("pixels")==="0"?null:wb(o),B=0,D=0,J=()=>{},P=()=>{B>1?Z.draw(l,a):(o.render(l,a),E())};function k(){let V=Math.round(C.clientWidth*devicePixelRatio);if(!(!V||V===D)){if(D=V,B=Z?Tb(V*9/16,B):1,B>1){let[U,X]=[V,V*9/16].map(F=>Math.ceil(F/B-.01));o.setPixelRatio(1),o.setSize(U,X,!1),Z.setSize(U,X),Object.assign(n.style,{width:`${U*B/devicePixelRatio}px`,height:`${X*B/devicePixelRatio}px`,imageRendering:"pixelated"})}else{let U=V/devicePixelRatio,X=Math.round(U*9/16);o.setPixelRatio(Math.min(devicePixelRatio,2,a3/X)),o.setSize(U,X,!1),Object.assign(n.style,{width:"",height:"",imageRendering:""})}J()}}k(),new ResizeObserver(k).observe(C),addEventListener("resize",k);function W(){v.prepare(),x.render(new Int32Array(49312),0,0),_.prepare(),M.prepare();let V=[];l.traverse(U=>{let{visible:X,frustumCulled:F}=U;V.push(()=>Object.assign(U,{visible:X,frustumCulled:F})),U.visible=!0,U.frustumCulled=!1}),b.render({at:new O(0,0,-4e3),radius:100,colour:new Ee,strength:1},a,0),P();for(let U of V)U();_.clear(),M.clear()}W();let K=V=>{_.clear(),M.clear(),S.clear(),v.reset(),Sv(),T=V,I=L=0};return{chip:R,scene:l,at:K,prepare:W,sparks:_.add,memory:()=>`${o.info.memory.geometries} shapes, ${o.info.memory.textures} pictures, ${o.info.programs.length} shaders`,reset:()=>K(-r),tick(V,U){let X=U[0],F=T;T+=ii(U[24]),v.tick(V,U);let j=x.tick({prev:V,cur:U,from:F,moved:T}),G=[...cv(V,U,e,t).filter(Q=>!H||Q.type!=="splash"),...j.events];s(G,U),_.add(j.births);for(let Q of G){let pe=bs(Q,t[Q.kind],X,T);_.add(pe),pe.length&&(Q.type==="blast"||Q.type==="died"||Q.type==="playerHit")&&Mv(Q.x,Q.y,Q.z,T,X,Q.value??(t[Q.kind]?.explosion==="big"?30:13))}if(!H)for(let Q=0;Q<2048;Q++){let pe=jt(Q),oe=ii(U[pe+3]),ce=ii(V[pe+3]);U[pe+0]&&V[pe+0]&&ce<=yn&&oe>yn&&oe-ce<9&&_.add(bs({type:"splash",kind:"",x:ii(U[pe+2]),y:oe,z:ii(U[pe+4])},{model:null,explosion:"none",splash:9},X,T))}let q=[],he=new Set;S.size&&M.clear();for(let Q=0;Q<512;Q++){let pe=Ce(Q);if(!U[pe+0])continue;let oe=U[pe+2],ce=e.enemyNames[oe],Ie=ii(U[pe+4]),Oe=ii(U[pe+5]);if(q.push(ce),!V[pe+0]||V[pe+1]!==U[pe+1])continue;let ct={kind:ce,x:x.aside?x.aside(Ie-160,-ii(U[pe+6]))+160:Ie,y:Oe,z:ii(U[pe+6]),vx:Ie-ii(V[pe+4]),vy:Oe-ii(V[pe+5]),health:U[pe+3]/e.enemies[oe*4]};if(_.add(vv(ct,t[ce],X,T)),t[ce].trail!=="flame")continue;let ut=S.get(Q),Nt=ut?ut.age+1:0,rt=xv(ct,X,Nt);rt.length&&(M.add(rt),S.set(Q,{age:Nt,now:rt}),he.add(Q))}for(let[Q,{now:pe}]of S)he.has(Q)||(_.add(pe),S.delete(Q));L<5&&!H&&_.add(gv(ii(U[3]),ii(U[4]),X,T)),I=pb(I,G,q,t,j.shake)},render(V,U,X){let F=U[0]+X-1,j=T+ii(U[24])*(X-1),G=x.render(U,F,j),q=he=>ii(V[he])+ii(U[he]-V[he])*X;L=G.rise,H=!!G.dry,d(G,q(3)-160,90-q(4)),a.position.x+=I*Math.sin(F*1.9),a.position.y+=I*Math.sin(F*2.7+1),v.render(V,U,X,j,G.heat),_.update(F,j),M.update(F,j),R.time(()=>{b.render(Rv(a.position),a,F),P()}),J=P}}}var Wi=n=>document.getElementById(n),c0=1e3/60;async function Rb({stage:n,scene:e},t){let{params:i,fight:r=!1}=t,s=i.has("silent")||i.has("replay")?null:Im(n),{createScene:o}=await e(),a=await Fy(n,vm,r),l=Uy(a,n.origin),c=Wi("view"),u=Yy(Wi("over"),a,n),h=$y(Wi("rules")),d,f=null,m=null,y=!1;async function g(){y=!1;try{m??=Pm(),f=await rb(n,a,s,m),v&&f.go(v)}catch(R){throw y=!0,R}}let p=await Ab(c,a,n,o,l.distance,(R,T)=>{u.tick(T)&&f?.radio(),f?.events(R)}),x=await zy(p.scene);p.prepare();let v=null,_=null,M=n.ahead&&!["live","replay"].some(R=>i.has(R))?JSON.parse(await vm(n.ahead)):null,S=!1,b=!1;function E(){let R=d.state.slice(),T=1e5,I=-T,L=performance.now(),H=!0,C=requestAnimationFrame(function Z(B){for(let D=0;D<2&&B-L>=c0;D++,L+=c0)R[0]=++I||(I=-T),p.tick?.(R,R),x.tick();B-L>=c0&&(L=B),x.render(R,R,1,d.rules),p.render(R,R,1),H&&t.waiting?.(),H=!1,C=requestAnimationFrame(Z)});return()=>{cancelAnimationFrame(C),t.leaving?.(c),p.reset?.(),u.reset(),h.tick(d)}}await Ry({ir:a,canvas:c,hud:t.hud,params:i,device:t.touch,create(R,T){if(d=J0(R,M?.seed??T,M?Pc(n):t.settings()),v=_=null,M){for(let I of M.inputs)d.step(I),v=As(d.state,R,n.music)??v;S=!0,_=v}return t.begin?.(d),d},view:{reset(){t.reset?.(),p.reset?.(),u.reset(),f?.reset(),h.tick(d)},tick(R,T){let{rules:I,happened:L}=d,H=I.over&&!L.length;t.tick?.(T),b=S||L.some(D=>D.type==="continue"),S=!1,b?(p.at(I.distance-l.distance),u.reset(),f?.reset(),(v=_)&&f?.go(v)):H||(v=As(T,a,n.music)??v,p.tick?.(R,T),x.tick());let C=T[3]/65536,Z=T[4]/65536,B=I.distance-l.distance;for(let D of L)D.type==="checkpoint"&&(_=v),(D.type==="shield lost"||D.type==="shield back"||D.type==="life lost"||D.type==="continue")&&x.flash(),(D.type==="life lost"||D.type==="over")&&(p.sparks(bs({type:"blast",kind:"player",x:C,y:Z,z:0,value:26},void 0,T[0],B)),f?.play("boom-machine",.45)),(D.type==="power-up"||D.type==="bomb"||D.type==="extra life")&&f?.play("powerup",.9),D.type==="credits"&&f?.play("powerup",.45);h.tick(d)},render(R,T,I){let L=b||d.rules.over?T:R,H=L===T?1:I;x.render(L,T,H,d.rules),p.render(L,T,H)}},startAudio:async()=>{let R=t.ready&&E();if(s&&(await s.ready,await Hy(g,8e3,L=>{console.warn("no sound:",L),t.silent?.()})),await t.ready?.(),R?.(),!m)return null;let{ctx:T,hold:I}=m;return t.touch?.sound({hold:I,mute:()=>f?.mute(),again(){y&&g().catch(L=>console.warn("no sound:",L))}}),{ctx:T,get music(){return f?.audio.music},get cues(){return f?.audio.cues??[]},tick(L,H){!b&&!d.rules.over&&f?.audio.tick(L,H)}}}})}var vo=Wi("go"),Rd=Xy(Wi("screen"));/iPhone|iPod/.test(navigator.userAgent)&&document.body.classList.add("iphone");var l3=()=>new Promise(n=>{vo.disabled=!1,vo.textContent="Start",vo.onclick=async()=>{let e=Rd.sideways();vo.textContent="Turn your phone",await e,vo.textContent="Start",n()},addEventListener("keydown",e=>{(e.code==="Enter"||e.code==="Space")&&n()})}),Cd=Wi("shade"),Ib=document.querySelector("#front svg"),Ad=new Image;function Pb(){let[n,e]=[320,Math.round(320*innerHeight/innerWidth)],t=parseFloat(getComputedStyle(Wi("front")).fontSize)*n/innerWidth;Object.assign(Cd,{width:n,height:e});let i=Cd.getContext("2d"),r=i.createLinearGradient(0,0,0,e),s=i.createRadialGradient(0,0,0,0,0,1);for(let[o,a]of[[0,"#0b1016b0"],[.45,"#0b101670"],[.7,"#0b101640"],[.9,"#0b1016e0"],[1,"#0b1016e0"]])r.addColorStop(o,a);s.addColorStop(.45,"#080d18b8"),s.addColorStop(1,"#080d1800"),i.fillStyle=r,i.fillRect(0,0,n,e),i.translate(n/2,e*.275),i.scale(40*t,6.5*t),i.fillStyle=s,i.fillRect(-1,-1,2,2)}Pb();addEventListener("resize",Pb);Ad.src=`data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(Ib).replace("<svg",'<svg width="1950" height="240"'))}`;var u0,Lb=!1,h0=0;addEventListener("pointerdown",n=>{n.pointerType==="touch"&&h0>60&&!Rd.paused()&&!n.target.closest("#pads")&&dispatchEvent(new KeyboardEvent("keydown",{key:"Enter"}))});addEventListener("keydown",n=>{(n.code==="F9"||n.key==="Enter"&&Lb&&!u0?.rules.ended)&&n.stopImmediatePropagation()},!0);var Cb=Object.values(Sy).find(n=>n.stage.legs);try{await Rb(Cb,{params:new URLSearchParams,hud:document.createElement("div"),settings:()=>Pc(Cb.stage),begin(n){u0=n,h0=0},tick(){u0?.rules.ended&&h0++},touch:Rd,ready:l3,waiting(){Wi("front").classList.add("seen")},leaving(n){let e=Wi("old"),t=e.getContext("2d"),i=e.getBoundingClientRect(),r=devicePixelRatio,s=(o,{left:a,top:l,width:c,height:u})=>t.drawImage(o,(a-i.left)*r,(l-i.top)*r,c*r,u*r);Object.assign(e,{width:Math.round(i.width*r),height:Math.round(i.height*r)}),t.imageSmoothingEnabled=n.style.imageRendering!=="pixelated",s(n,n.getBoundingClientRect()),t.imageSmoothingEnabled=!0,s(Cd,Cd.getBoundingClientRect()),Ad.complete&&Ad.naturalWidth&&s(Ad,Ib.getBoundingClientRect()),Wi("front").hidden=Lb=!0,document.body.classList.add("playing"),Rd.play(),setTimeout(()=>{e.hidden=!0,e.width=0},700)}})}catch(n){console.error(n),document.body.classList.remove("playing"),Wi("front").hidden=!1,n instanceof ac?window.lost():(vo.disabled=!0,vo.textContent="This browser cannot run the game")}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
