var KE=Object.defineProperty;var lt=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var gu=(n,e)=>{for(var t in e)KE(n,t,{get:e[t],enumerable:!0})};var rs,Je,vu,al,Ye,cn,Cn,Xt=lt(()=>{"use strict";rs=n=>49184+n*2,Je={UP:1,DOWN:2,LEFT:4,RIGHT:8,FIRE:16,SWITCH:32,BOMB:64},vu=7,al=32,Ye=n=>32+n*24,cn=n=>12320+n*10,Cn=n=>32800+n*16});function ji(n,e,t){let i=e.signals.indexOf(t);return i>=0&&n[0]>0&&n[rs(i)+1]===n[0]}function Ip(n,e){let t=i=>{let r=e.signals.indexOf(i);return r<0?0:n[rs(r)+1]};return t(Cp)>t(Rp)}function Si(n,e,t){let i=e.signals.indexOf(t),r=i<0?0:n[rs(i)];return r?n[0]-r+1:0}var Xx,Rp,Cp,qx,Qs=lt(()=>{"use strict";Xt();Xx="phase_over",Rp="checkpoint",Cp="boss_beaten",qx="leaves_bomb"});var Qx,YS,ev,Lp=lt(()=>{"use strict";Qx="stages/common/water.sl",YS={model:"scout",explosion:"small",splash:14,sound:{died:"boom-drone",hit:"hit-metal",charge:"mine-blink",splash:"splash"}},ev={scout_wave:YS,flak:{model:"shell",explosion:"small",trail:"flame",blast:16,sound:{launched:"enemy-shot",charge:"mine-blink",blast:"boom-mine",died:"boom-drone"}},patrol_boat:{model:"gunboat",wake:[58,13.6],explosion:"none",trail:"smoke",struck:[35,9],sound:{hit:"hit-metal",charge:"mine-blink"}},boat_wreck:{model:"gunboat",wake:[58,13.6],explosion:"none",blast:34,splash:46,sound:{blast:"boom-water",splash:"splash"}},sub:{model:"submarine",wake:[54,12,26],explosion:"small",dives:!0,splash:36,struck:[14,9],sound:{hit:"hit-metal",splash:"splash",charge:"mine-blink",died:"boom-water"}},torpedo:{model:"torpedo",explosion:"small",blast:12,dives:!0,splash:26,sound:{charge:"mine-blink",splash:"splash",blast:"rocket-launch",died:"boom-drone"}}}});function jS(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function JS(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function pa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cy(){let n=pa("canvas");return n.style.display="block",n}function Wl(...n){let e="THREE."+n.shift();ma?ma("log",e,...n):console.log(e,...n)}function Iy(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xe(...n){n=Iy(n);let e="THREE."+n.shift();if(ma)ma("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function rt(...n){n=Iy(n);let e="THREE."+n.shift();if(ma)ma("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ro(...n){let e=n.join(" ");e in lv||(lv[e]=!0,Xe(...n))}function Py(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function ar(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[t&63|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]).toLowerCase()}function gt(n,e,t){return Math.max(e,Math.min(t,n))}function jm(n,e){return(n%e+e)%e}function QS(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function eM(n,e,t){return n!==e?(t-n)/(e-n):0}function Hl(n,e,t){return(1-t)*n+t*e}function tM(n,e,t,i){return Hl(n,e,1-Math.exp(-t*i))}function nM(n,e=1){return e-Math.abs(jm(n,e*2)-e)}function iM(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function rM(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function sM(n,e){return n+Math.floor(Math.random()*(e-n+1))}function oM(n,e){return n+Math.random()*(e-n)}function aM(n){return n*(.5-Math.random())}function lM(n){n!==void 0&&(cv=n);let e=cv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cM(n){return n*kl}function uM(n){return n*ao}function hM(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function dM(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Jm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function fM(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),d=o((e-i)/2),f=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*m,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*m,a*l);break;case"ZYZ":n.set(c*m,c*f,a*u,a*l);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Cd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qm(n,e){if(e.constructor===Float32Array)return n;let t=Cd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function e0(n,e){if(e.constructor===Float32Array)return n;let t=Cd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function pM(){let n={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ot&&(r.r=kr(r.r),r.g=kr(r.g),r.b=kr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(r.r=ua(r.r),r.g=ua(r.g),r.b=ua(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===kt?Vl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[rn]:{primaries:e,whitePoint:i,transfer:Vl,toXYZ:hv,fromXYZ:dv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:i,transfer:Ot,toXYZ:hv,fromXYZ:dv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),n}function kr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ua(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function kp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}function Gp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Zp(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){to.fromArray(n,s);let a=r.x*Math.abs(to.x)+r.y*Math.abs(to.y)+r.z*Math.abs(to.z),c=e.dot(to),l=t.dot(to),u=i.dot(to);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}function bv(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ar()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function IM(n,e,t,i,r,s,o,a){let c;if(e.side===pn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===xr,a),c===null)return null;Zu.copy(a),Zu.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Zu);return l<t.near||l>t.far?null:{distance:l,point:Zu.clone(),object:n}}function ju(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,qu),n.getVertexPosition(c,Yu),n.getVertexPosition(l,$u);let u=IM(n,e,t,i,qu,Yu,$u,Mv);if(u){let h=new D;_s.getBarycoord(Mv,qu,Yu,$u,h),r&&(u.uv=_s.getInterpolatedAttribute(r,a,c,l,h,new me)),s&&(u.uv1=_s.getInterpolatedAttribute(s,a,c,l,h,new me)),o&&(u.normal=_s.getInterpolatedAttribute(o,a,c,l,h,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new D,materialIndex:0};_s.getNormal(qu,Yu,$u,d.normal),u.face=d,u.barycoord=h}return u}function nh(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(Eh.fromBufferAttribute(a,r),Sh.fromBufferAttribute(a,s),t.distanceSqToSegment(Eh,Sh,rm,Dv)>i)return;rm.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(rm);if(!(l<e.near||l>e.far))return{distance:l,point:Dv.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}function Bv(n,e,t,i,r,s,o){let a=mm.distanceSqToPoint(n);if(a<t){let c=new D;mm.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function t0(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let d=(o-s)/l-(a-s)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,r(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}function zv(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function OM(n,e){let t=1-n;return t*t*e}function UM(n,e){return 2*(1-n)*n*e}function FM(n,e){return n*n*e}function zl(n,e,t,i){return OM(n,e)+UM(n,t)+FM(n,i)}function BM(n,e){let t=1-n;return t*t*t*e}function kM(n,e){let t=1-n;return 3*t*t*n*e}function HM(n,e){return 3*(1-n)*n*n*e}function zM(n,e){return n*n*n*e}function Gl(n,e,t,i,r){return BM(n,e)+kM(n,t)+HM(n,i)+zM(n,r)}function GM(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Dy(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=YM(n,e,s,t)),n.length>80*t){a=n[0],c=n[1];let u=a,h=c;for(let d=t;d<r;d+=t){let f=n[d],m=n[d+1];f<a&&(a=f),m<c&&(c=m),f>u&&(u=f),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return uc(s,o,t,a,c,l,0),o}function Dy(n,e,t,i,r){let s;if(r===rw(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Gv(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Gv(o/i|0,n[o],n[o+1],s);return s&&wa(s,s.next)&&(dc(s),s=s.next),s}function po(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(wa(t,t.next)||jt(t.prev,t,t.next)===0)){if(dc(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function uc(n,e,t,i,r,s,o){if(!n)return;!o&&s&&JM(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?WM(n,i,r,s):VM(n)){e.push(c.i,n.i,l.i),dc(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=XM(po(n),e),uc(n,e,t,i,r,s,2)):o===2&&qM(n,e,t,i,r,s):uc(po(n),e,t,i,r,s,1);break}}}function VM(n){let e=n.prev,t=n,i=n.next;if(jt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(r,s,o),h=Math.min(a,c,l),d=Math.max(r,s,o),f=Math.max(a,c,l),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&Fl(r,a,s,c,o,l,m.x,m.y)&&jt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function WM(n,e,t,i){let r=n.prev,s=n,o=n.next;if(jt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,d=o.y,f=Math.min(a,c,l),m=Math.min(u,h,d),y=Math.max(a,c,l),g=Math.max(u,h,d),p=gm(f,m,e,t,i),v=gm(y,g,e,t,i),x=n.prevZ,_=n.nextZ;for(;x&&x.z>=p&&_&&_.z<=v;){if(x.x>=f&&x.x<=y&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&Fl(a,u,c,h,l,d,x.x,x.y)&&jt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=y&&_.y>=m&&_.y<=g&&_!==r&&_!==o&&Fl(a,u,c,h,l,d,_.x,_.y)&&jt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=y&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&Fl(a,u,c,h,l,d,x.x,x.y)&&jt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=y&&_.y>=m&&_.y<=g&&_!==r&&_!==o&&Fl(a,u,c,h,l,d,_.x,_.y)&&jt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function XM(n,e){let t=n;do{let i=t.prev,r=t.next.next;!wa(i,r)&&Uy(i,t,t.next,r)&&hc(i,r)&&hc(r,i)&&(e.push(i.i,t.i,r.i),dc(t),dc(t.next),t=n=r),t=t.next}while(t!==n);return po(t)}function qM(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&tw(o,a)){let c=Fy(o,a);o=po(o,o.next),c=po(c,c.next),uc(o,e,t,i,r,s,0),uc(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function YM(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=Dy(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(ew(l))}r.sort($M);for(let s=0;s<r.length;s++)t=KM(r[s],t);return t}function $M(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function KM(n,e){let t=ZM(n,e);if(!t)return e;let i=Fy(t,n);return po(i,i.next),po(t,t.next)}function ZM(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(wa(n,t))return t;do{if(wa(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Oy(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let h=Math.abs(r-t.y)/(i-t.x);hc(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&jM(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function jM(n,e){return jt(n.prev,n,e.prev)<0&&jt(e.next,n,n.next)<0}function JM(n,e,t,i){let r=n;do r.z===0&&(r.z=gm(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,QM(r)}function QM(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function gm(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function ew(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Oy(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Fl(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Oy(n,e,t,i,r,s,o,a)}function tw(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!nw(n,e)&&(hc(n,e)&&hc(e,n)&&iw(n,e)&&(jt(n.prev,n,e.prev)||jt(n,e.prev,e))||wa(n,e)&&jt(n.prev,n,n.next)>0&&jt(e.prev,e,e.next)>0)}function jt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function wa(n,e){return n.x===e.x&&n.y===e.y}function Uy(n,e,t,i){let r=oh(jt(n,e,t)),s=oh(jt(n,e,i)),o=oh(jt(t,i,n)),a=oh(jt(t,i,e));return!!(r!==s&&o!==a||r===0&&sh(n,t,e)||s===0&&sh(n,i,e)||o===0&&sh(t,n,i)||a===0&&sh(t,e,i))}function sh(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function oh(n){return n>0?1:n<0?-1:0}function nw(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Uy(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function hc(n,e){return jt(n.prev,n,n.next)<0?jt(n,e,n.next)>=0&&jt(n,n.prev,e)>=0:jt(n,e,n.prev)<0||jt(n,n.next,e)<0}function iw(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Fy(n,e){let t=xm(n.i,n.x,n.y),i=xm(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Gv(n,e,t,i){let r=xm(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function dc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function xm(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rw(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}function Vv(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Wv(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function ow(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Eo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Xv(r))r.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Xv(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function $n(n){let e={};for(let t=0;t<n.length;t++){let i=Eo(n[t]);for(let r in i)e[r]=i[r]}return e}function Xv(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function aw(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function n0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}function ys(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Bl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function uw(n){function e(r,s){return n[r]-n[s]}let t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function qv(n,e,t){let i=n.length,r=new n.constructor(i);for(let s=0,o=0;o!==i;++s){let a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=n[a+c]}return r}function hw(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let o=s[i];if(o!==void 0)if(Array.isArray(o))do o=s[i],o!==void 0&&(e.push(s.time),t.push(...o)),s=n[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[i],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do o=s[i],o!==void 0&&(e.push(s.time),t.push(o)),s=n[r++];while(s!==void 0)}function By(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function dw(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function fw(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=By(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let c=dw(s,e,t,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}function Yv(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function $v(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function pw(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Vr;case"vector":case"vector2":case"vector3":case"vector4":return Ms;case"color":return pc;case"quaternion":return Wr;case"bool":case"boolean":return Gr;case"string":return Xr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function mw(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=pw(n.type);if(n.times===void 0){let i=[],r=[];hw(n.keys,i,r,"value"),n.times=i,n.values=r}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Bl(n.settings)&&(t.settings={inTangents:ys(n.settings.inTangents,Float32Array),outTangents:ys(n.settings.outTangents,Float32Array)}),t}function Kv(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function s0(n,e,t,i){let r=Mw(i);switch(t){case Vm:return n*e;case $h:return n*e/r.components*r.byteLength;case Kh:return n*e/r.components*r.byteLength;case Ts:return n*e*2/r.components*r.byteLength;case Zh:return n*e*2/r.components*r.byteLength;case Wm:return n*e*3/r.components*r.byteLength;case Gi:return n*e*4/r.components*r.byteLength;case jh:return n*e*4/r.components*r.byteLength;case Sc:case Mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wc:case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qh:case td:return Math.max(n,16)*Math.max(e,8)/4;case Jh:case ed:return Math.max(n,8)*Math.max(e,8)/2;case nd:case id:case sd:case od:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case rd:case Ac:case ad:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ld:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ud:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case dd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case fd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case pd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case md:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case gd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case xd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case _d:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ed:case Sd:case Md:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wd:case Td:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Rc:case Ad:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mw(n){switch(n){case pi:case km:return{byteLength:1,components:1};case Da:case Hm:case or:return{byteLength:2,components:1};case qh:case Yh:return{byteLength:2,components:4};case sr:case Xh:case Ci:return{byteLength:4,components:1};case zm:case Gm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var ey,wm,ty,Ec,ny,Pa,xr,pn,Dt,xo,ws,Tm,Am,Rm,ri,vo,iy,ry,Hh,sy,oy,fi,ay,ly,Cm,Ri,cy,uy,hy,zh,dy,fy,py,my,gy,hh,dh,fh,ha,ph,mh,gh,xh,Im,xy,vy,vr,Pm,Lm,Nm,Dm,Om,Um,Fm,um,yy,Bm,yo,La,Gh,Vh,zi,ki,da,Jt,Wh,_o,Qt,Na,Yn,pi,km,Hm,Da,Xh,sr,Ci,or,qh,Yh,bo,zm,Gm,Vm,Wm,Gi,Hr,$r,$h,Kh,Ts,Zh,jh,Sc,Mc,wc,Tc,Jh,Qh,ed,td,nd,id,rd,sd,od,Ac,ad,ld,cd,ud,hd,dd,fd,pd,md,gd,xd,vd,yd,_d,bd,Ed,Sd,Md,wd,Td,Rc,Ad,so,oo,ch,hm,dm,fm,pm,_y,Xm,Cc,Oa,by,Rd,Ey,kt,Mn,rn,Vl,Ot,uh,Sy,My,wy,Ty,qm,Ay,Ry,Ym,$m,Km,Kr,Zm,Hi,fa,lv,ma,Ly,pr,Vn,cv,kl,ao,kn,me,Xn,D,Fp,uv,ot,Bp,hv,dv,yt,Zo,vh,mM,lo,gM,Hp,_n,Rt,yh,Nn,Xl,_h,Ue,jo,Ji,xM,vM,ps,Uu,Mi,fv,pv,nr,ql,yM,mv,Jo,Lr,Fu,Cl,_M,bM,gv,xv,vv,yv,EM,Qo,zp,en,$e,SM,ga,Ny,ms,Bu,Ee,Wn,ir,Qi,Nr,Vp,Dr,ea,ta,_v,Wp,Xp,qp,Yp,$p,Kp,_s,ti,Or,er,ku,na,ia,ra,gs,xs,eo,Il,Hu,zu,to,yn,Gu,MM,fn,Yl,$l,Ge,wM,Pl,jp,ci,TM,Bi,Jp,sa,wi,Ll,Ln,bt,co,ei,bs,Qp,AM,RM,tr,CM,ui,Ur,em,Vu,Wu,uo,qn,Ev,no,Xu,Sv,qu,Yu,$u,tm,Ku,Mv,Zu,Fe,Nl,wv,Tv,PM,Av,Ju,nm,Rv,im,Kl,xa,Es,Cv,LM,Zl,sn,oa,Iv,Qu,Pv,NM,Dl,Ol,Ut,io,DM,eh,Ss,Lv,bh,va,Eh,Sh,Nv,Ul,th,rm,Dv,ho,Ov,Uv,jl,Jl,ya,Fv,mm,ih,rh,Ql,_a,ec,tc,zr,nc,ic,Kt,rc,sc,rr,Ti,ba,Mh,kv,Hv,sm,om,am,Ea,oc,wh,ac,Th,lc,Sa,cc,Ah,Rh,fo,Ma,vm,Br,mo,sw,fc,Qe,hi,Ta,Id,lw,cw,Ce,Ch,go,ni,Ih,Ph,mr,Lh,Nh,Dh,Oh,di,Gr,pc,Vr,Uh,Wr,Xr,Ms,mc,fr,Fh,ky,gr,Fr,ym,Aa,aa,Bh,qr,Ra,lm,Zv,jv,Ca,ah,lh,dr,gc,vs,Jv,Qv,dn,_m,xc,bm,vc,Ai,Em,yc,Yr,ii,cm,_c,la,ca,Ia,kh,i0,gw,r0,xw,vw,yw,_w,bw,Ew,Sw,Sm,Gt,OP,bc,Mm,o0=lt(()=>{ey=0,wm=1,ty=2,Ec=1,ny=2,Pa=3,xr=0,pn=1,Dt=2,xo=0,ws=1,Tm=2,Am=3,Rm=4,ri=5,vo=100,iy=101,ry=102,Hh=103,sy=104,oy=200,fi=201,ay=202,ly=203,Cm=204,Ri=205,cy=206,uy=207,hy=208,zh=209,dy=210,fy=211,py=212,my=213,gy=214,hh=0,dh=1,fh=2,ha=3,ph=4,mh=5,gh=6,xh=7,Im=0,xy=1,vy=2,vr=0,Pm=1,Lm=2,Nm=3,Dm=4,Om=5,Um=6,Fm=7,um="attached",yy="detached",Bm=300,yo=301,La=302,Gh=303,Vh=304,zi=1e3,ki=1001,da=1002,Jt=1003,Wh=1004,_o=1005,Qt=1006,Na=1007,Yn=1008,pi=1009,km=1010,Hm=1011,Da=1012,Xh=1013,sr=1014,Ci=1015,or=1016,qh=1017,Yh=1018,bo=1020,zm=35902,Gm=35899,Vm=1021,Wm=1022,Gi=1023,Hr=1026,$r=1027,$h=1028,Kh=1029,Ts=1030,Zh=1031,jh=1033,Sc=33776,Mc=33777,wc=33778,Tc=33779,Jh=35840,Qh=35841,ed=35842,td=35843,nd=36196,id=37492,rd=37496,sd=37488,od=37489,Ac=37490,ad=37491,ld=37808,cd=37809,ud=37810,hd=37811,dd=37812,fd=37813,pd=37814,md=37815,gd=37816,xd=37817,vd=37818,yd=37819,_d=37820,bd=37821,Ed=36492,Sd=36494,Md=36495,wd=36283,Td=36284,Rc=36285,Ad=36286,so=2300,oo=2301,ch=2302,hm=2303,dm=2400,fm=2401,pm=2402,_y=2500,Xm=0,Cc=1,Oa=2,by=3200,Rd=0,Ey=1,kt="",Mn="srgb",rn="srgb-linear",Vl="linear",Ot="srgb",uh=7680,Sy=519,My=512,wy=513,Ty=514,qm=515,Ay=516,Ry=517,Ym=518,$m=519,Km=35044,Kr=35048,Zm="300 es",Hi=2e3,fa=2001;lv={},ma=null;Ly={[hh]:hh,[fh]:gh,[ph]:ph,[ha]:mh,[dh]:dh,[gh]:fh,[xh]:xh,[mh]:ha},pr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cv=1234567,kl=Math.PI/180,ao=180/Math.PI;kn={DEG2RAD:kl,RAD2DEG:ao,generateUUID:ar,clamp:gt,euclideanModulo:jm,mapLinear:QS,inverseLerp:eM,lerp:Hl,damp:tM,pingpong:nM,smoothstep:iM,smootherstep:rM,randInt:sM,randFloat:oM,randFloatSpread:aM,seededRandom:lM,degToRad:cM,radToDeg:uM,isPowerOfTwo:hM,ceilPowerOfTwo:dM,floorPowerOfTwo:Jm,setQuaternionFromProperEuler:fM,normalize:e0,denormalize:Qm},me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3],d=s[o+0],f=s[o+1],m=s[o+2],y=s[o+3];if(h!==y||c!==d||l!==f||u!==m){let g=c*d+l*f+u*m+h*y;g<0&&(d=-d,f=-f,m=-m,y=-y,g=-g);let p=1-a;if(g<.9995){let v=Math.acos(g),x=Math.sin(v);p=Math.sin(p*v)/x,a=Math.sin(a*v)/x,c=c*p+d*a,l=l*p+f*a,u=u*p+m*a,h=h*p+y*a}else{c=c*p+d*a,l=l*p+f*a,u=u*p+m*a,h=h*p+y*a;let v=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=v,l*=v,u*=v,h*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[o],d=s[o+1],f=s[o+2],m=s[o+3];return e[t]=a*m+u*h+c*f-l*d,e[t+1]=c*m+u*d+l*h-a*f,e[t+2]=l*m+u*f+a*d-c*h,e[t+3]=u*m-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),h=a(s/2),d=c(i/2),f=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"YZX":this._x=d*u*h+l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h-d*f*m;break;case"XZY":this._x=d*u*h-l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h+d*f*m;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uv.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fp.copy(this).projectOnVector(e),this.sub(Fp)}reflect(e){return this.sub(Fp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fp=new D,uv=new Xn,ot=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],f=i[5],m=i[8],y=r[0],g=r[3],p=r[6],v=r[1],x=r[4],_=r[7],E=r[2],M=r[5],b=r[8];return s[0]=o*y+a*v+c*E,s[3]=o*g+a*x+c*M,s[6]=o*p+a*_+c*b,s[1]=l*y+u*v+h*E,s[4]=l*g+u*x+h*M,s[7]=l*p+u*_+h*b,s[2]=d*y+f*v+m*E,s[5]=d*g+f*x+m*M,s[8]=d*p+f*_+m*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*s,f=l*s-o*c,m=t*h+i*d+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=h*y,e[1]=(r*l-u*i)*y,e[2]=(a*i-r*o)*y,e[3]=d*y,e[4]=(u*t-r*c)*y,e[5]=(r*s-a*t)*y,e[6]=f*y,e[7]=(i*c-l*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return ro("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bp.makeScale(e,t)),this}rotate(e){return ro("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bp.makeRotation(-e)),this}translate(e,t){return ro("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bp=new ot,hv=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dv=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);yt=pM();vh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Zo===void 0&&(Zo=pa("canvas")),Zo.width=e.width,Zo.height=e.height;let r=Zo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Zo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=kr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(kr(t[i]/255)*255):t[i]=kr(t[i]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mM=0,lo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mM++}),this.uuid=ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(kp(r[o].image)):s.push(kp(r[o]))}else s=kp(r);i.url=s}return t||(e.images[this.uuid]=i),i}};gM=0,Hp=new D,_n=class n extends pr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ki,r=ki,s=Qt,o=Yn,a=Gi,c=pi,l=n.DEFAULT_ANISOTROPY,u=kt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gM++}),this.uuid=ar(),this.name="",this.source=new lo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hp).x}get height(){return this.source.getSize(Hp).y}get depth(){return this.source.getSize(Hp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zi:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zi:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Bm;_n.DEFAULT_ANISOTROPY=1;Rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],m=c[9],y=c[2],g=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,_=(f+1)/2,E=(p+1)/2,M=(u+d)/4,b=(h+y)/4,S=(m+g)/4;return x>_&&x>E?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=M/i,s=b/i):_>E?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=M/r,s=S/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=b/s,r=S/s),this.set(i,r,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-y)/v,this.z=(d-u)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yh=class extends pr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new _n({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new lo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends yh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xl=class extends _n{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},_h=class extends _n{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ue=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,c,l,u,h,d,f,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,h,d,f,m,y,g)}set(e,t,i,r,s,o,a,c,l,u,h,d,f,m,y,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/jo.setFromMatrixColumn(e,0).length(),s=1/jo.setFromMatrixColumn(e,1).length(),o=1/jo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,f=o*h,m=a*u,y=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+m*l,t[5]=d-y*l,t[9]=-a*c,t[2]=y-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,m=l*u,y=l*h;t[0]=d+y*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=y+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,m=l*u,y=l*h;t[0]=d-y*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=y-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,m=a*u,y=a*h;t[0]=c*u,t[4]=m*l-f,t[8]=d*l+y,t[1]=c*h,t[5]=y*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,y=a*l;t[0]=c*u,t[4]=y-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+m,t[10]=d-y*h}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,y=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+y,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xM,e,vM)}lookAt(e,t,i){let r=this.elements;return Mi.subVectors(e,t),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),ps.crossVectors(i,Mi),ps.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),ps.crossVectors(i,Mi)),ps.normalize(),Uu.crossVectors(Mi,ps),r[0]=ps.x,r[4]=Uu.x,r[8]=Mi.x,r[1]=ps.y,r[5]=Uu.y,r[9]=Mi.y,r[2]=ps.z,r[6]=Uu.z,r[10]=Mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],f=i[13],m=i[2],y=i[6],g=i[10],p=i[14],v=i[3],x=i[7],_=i[11],E=i[15],M=r[0],b=r[4],S=r[8],R=r[12],A=r[1],P=r[5],B=r[9],V=r[13],L=r[2],q=r[6],U=r[10],O=r[14],Z=r[3],C=r[7],N=r[11],k=r[15];return s[0]=o*M+a*A+c*L+l*Z,s[4]=o*b+a*P+c*q+l*C,s[8]=o*S+a*B+c*U+l*N,s[12]=o*R+a*V+c*O+l*k,s[1]=u*M+h*A+d*L+f*Z,s[5]=u*b+h*P+d*q+f*C,s[9]=u*S+h*B+d*U+f*N,s[13]=u*R+h*V+d*O+f*k,s[2]=m*M+y*A+g*L+p*Z,s[6]=m*b+y*P+g*q+p*C,s[10]=m*S+y*B+g*U+p*N,s[14]=m*R+y*V+g*O+p*k,s[3]=v*M+x*A+_*L+E*Z,s[7]=v*b+x*P+_*q+E*C,s[11]=v*S+x*B+_*U+E*N,s[15]=v*R+x*V+_*O+E*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],y=e[7],g=e[11],p=e[15],v=c*f-l*d,x=a*f-l*h,_=a*d-c*h,E=o*f-l*u,M=o*d-c*u,b=o*h-a*u;return t*(y*v-g*x+p*_)-i*(m*v-g*E+p*M)+r*(m*x-y*E+p*b)-s*(m*_-y*M+g*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-i*(s*u-a*c)+r*(s*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],y=e[13],g=e[14],p=e[15],v=t*a-i*o,x=t*c-r*o,_=t*l-s*o,E=i*c-r*a,M=i*l-s*a,b=r*l-s*c,S=u*y-h*m,R=u*g-d*m,A=u*p-f*m,P=h*g-d*y,B=h*p-f*y,V=d*p-f*g,L=v*V-x*B+_*P+E*A-M*R+b*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/L;return e[0]=(a*V-c*B+l*P)*q,e[1]=(r*B-i*V-s*P)*q,e[2]=(y*b-g*M+p*E)*q,e[3]=(d*M-h*b-f*E)*q,e[4]=(c*A-o*V-l*R)*q,e[5]=(t*V-r*A+s*R)*q,e[6]=(g*_-m*b-p*x)*q,e[7]=(u*b-d*_+f*x)*q,e[8]=(o*B-a*A+l*S)*q,e[9]=(i*A-t*B-s*S)*q,e[10]=(m*M-y*_+p*v)*q,e[11]=(h*_-u*M-f*v)*q,e[12]=(a*R-o*P-c*S)*q,e[13]=(t*P-i*R+r*S)*q,e[14]=(y*x-m*E-g*v)*q,e[15]=(u*E-h*x+d*v)*q,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,d=s*l,f=s*u,m=s*h,y=o*u,g=o*h,p=a*h,v=c*l,x=c*u,_=c*h,E=i.x,M=i.y,b=i.z;return r[0]=(1-(y+p))*E,r[1]=(f+_)*E,r[2]=(m-x)*E,r[3]=0,r[4]=(f-_)*M,r[5]=(1-(d+p))*M,r[6]=(g+v)*M,r[7]=0,r[8]=(m+x)*b,r[9]=(g-v)*b,r[10]=(1-(d+y))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=jo.set(r[0],r[1],r[2]).length(),a=jo.set(r[4],r[5],r[6]).length(),c=jo.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ji.copy(this);let l=1/o,u=1/a,h=1/c;return Ji.elements[0]*=l,Ji.elements[1]*=l,Ji.elements[2]*=l,Ji.elements[4]*=u,Ji.elements[5]*=u,Ji.elements[6]*=u,Ji.elements[8]*=h,Ji.elements[9]*=h,Ji.elements[10]*=h,t.setFromRotationMatrix(Ji),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,r,s,o,a=Hi,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r),m,y;if(c)m=s/(o-s),y=o*s/(o-s);else if(a===Hi)m=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===fa)m=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Hi,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),f=-(i+r)/(i-r),m,y;if(c)m=1/(o-s),y=o/(o-s);else if(a===Hi)m=-2/(o-s),y=-(o+s)/(o-s);else if(a===fa)m=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},jo=new D,Ji=new Ue,xM=new D(0,0,0),vM=new D(1,1,1),ps=new D,Uu=new D,Mi=new D,fv=new Ue,pv=new Xn,nr=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return fv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fv,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pv.setFromEuler(this),this.setFromQuaternion(pv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nr.DEFAULT_ORDER="XYZ";ql=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yM=0,mv=new D,Jo=new Xn,Lr=new Ue,Fu=new D,Cl=new D,_M=new D,bM=new Xn,gv=new D(1,0,0),xv=new D(0,1,0),vv=new D(0,0,1),yv={type:"added"},EM={type:"removed"},Qo={type:"childadded",child:null},zp={type:"childremoved",child:null},en=class n extends pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yM++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new nr,i=new Xn,r=new D(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ue},normalMatrix:{value:new ot}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ql,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jo.setFromAxisAngle(e,t),this.quaternion.multiply(Jo),this}rotateOnWorldAxis(e,t){return Jo.setFromAxisAngle(e,t),this.quaternion.premultiply(Jo),this}rotateX(e){return this.rotateOnAxis(gv,e)}rotateY(e){return this.rotateOnAxis(xv,e)}rotateZ(e){return this.rotateOnAxis(vv,e)}translateOnAxis(e,t){return mv.copy(e).applyQuaternion(this.quaternion),this.position.add(mv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gv,e)}translateY(e){return this.translateOnAxis(xv,e)}translateZ(e){return this.translateOnAxis(vv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Lr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fu.copy(e):Fu.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Cl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Lr.lookAt(Cl,Fu,this.up):Lr.lookAt(Fu,Cl,this.up),this.quaternion.setFromRotationMatrix(Lr),r&&(Lr.extractRotation(r.matrixWorld),Jo.setFromRotationMatrix(Lr),this.quaternion.premultiply(Jo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yv),Qo.child=e,this.dispatchEvent(Qo),Qo.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(EM),zp.child=e,this.dispatchEvent(zp),zp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Lr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Lr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Lr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yv),Qo.child=e,this.dispatchEvent(Qo),Qo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cl,e,_M),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cl,bM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new D(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;$e=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},SM={type:"move"},ga=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),p=this._getHandJoint(l,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(SM)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new $e;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ny={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},Bu={h:0,s:0,l:0};Ee=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=yt.workingColorSpace){if(e=jm(e,1),t=gt(t,0,1),i=gt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Gp(o,s,e+1/3),this.g=Gp(o,s,e),this.b=Gp(o,s,e-1/3)}return yt.colorSpaceToWorking(this,r),this}setStyle(e,t=Mn){function i(s){s!==void 0&&parseFloat(s)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){let i=Ny[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}copyLinearToSRGB(e){return this.r=ua(e.r),this.g=ua(e.g),this.b=ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return yt.workingToColorSpace(Wn.copy(this),e),Math.round(gt(Wn.r*255,0,255))*65536+Math.round(gt(Wn.g*255,0,255))*256+Math.round(gt(Wn.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Wn.copy(this),t);let i=Wn.r,r=Wn.g,s=Wn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Wn.copy(this),t),e.r=Wn.r,e.g=Wn.g,e.b=Wn.b,e}getStyle(e=Mn){yt.workingToColorSpace(Wn.copy(this),e);let t=Wn.r,i=Wn.g,r=Wn.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(Bu);let i=Hl(ms.h,Bu.h,t),r=Hl(ms.s,Bu.s,t),s=Hl(ms.l,Bu.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new Ee;Ee.NAMES=Ny;ir=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nr,this.environmentIntensity=1,this.environmentRotation=new nr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qi=new D,Nr=new D,Vp=new D,Dr=new D,ea=new D,ta=new D,_v=new D,Wp=new D,Xp=new D,qp=new D,Yp=new Rt,$p=new Rt,Kp=new Rt,_s=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Qi.subVectors(e,t),r.cross(Qi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Qi.subVectors(r,t),Nr.subVectors(i,t),Vp.subVectors(e,t);let o=Qi.dot(Qi),a=Qi.dot(Nr),c=Qi.dot(Vp),l=Nr.dot(Nr),u=Nr.dot(Vp),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,m=(o*u-a*c)*d;return s.set(1-f-m,m,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Dr)===null?!1:Dr.x>=0&&Dr.y>=0&&Dr.x+Dr.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Dr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Dr.x),c.addScaledVector(o,Dr.y),c.addScaledVector(a,Dr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Yp.setScalar(0),$p.setScalar(0),Kp.setScalar(0),Yp.fromBufferAttribute(e,t),$p.fromBufferAttribute(e,i),Kp.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Yp,s.x),o.addScaledVector($p,s.y),o.addScaledVector(Kp,s.z),o}static isFrontFacing(e,t,i,r){return Qi.subVectors(i,t),Nr.subVectors(e,t),Qi.cross(Nr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qi.subVectors(this.c,this.b),Nr.subVectors(this.a,this.b),Qi.cross(Nr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;ea.subVectors(r,i),ta.subVectors(s,i),Wp.subVectors(e,i);let c=ea.dot(Wp),l=ta.dot(Wp);if(c<=0&&l<=0)return t.copy(i);Xp.subVectors(e,r);let u=ea.dot(Xp),h=ta.dot(Xp);if(u>=0&&h<=u)return t.copy(r);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(i).addScaledVector(ea,o);qp.subVectors(e,s);let f=ea.dot(qp),m=ta.dot(qp);if(m>=0&&f<=m)return t.copy(s);let y=f*l-c*m;if(y<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(ta,a);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return _v.subVectors(s,r),a=(h-u)/(h-u+(f-m)),t.copy(r).addScaledVector(_v,a);let p=1/(g+y+d);return o=y*p,a=d*p,t.copy(i).addScaledVector(ea,o).addScaledVector(ta,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ti=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(er.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(er.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=er.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,er):er.fromBufferAttribute(s,o),er.applyMatrix4(e.matrixWorld),this.expandByPoint(er);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ku.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ku.copy(i.boundingBox)),ku.applyMatrix4(e.matrixWorld),this.union(ku)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,er),er.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Il),Hu.subVectors(this.max,Il),na.subVectors(e.a,Il),ia.subVectors(e.b,Il),ra.subVectors(e.c,Il),gs.subVectors(ia,na),xs.subVectors(ra,ia),eo.subVectors(na,ra);let t=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-eo.z,eo.y,gs.z,0,-gs.x,xs.z,0,-xs.x,eo.z,0,-eo.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-eo.y,eo.x,0];return!Zp(t,na,ia,ra,Hu)||(t=[1,0,0,0,1,0,0,0,1],!Zp(t,na,ia,ra,Hu))?!1:(zu.crossVectors(gs,xs),t=[zu.x,zu.y,zu.z],Zp(t,na,ia,ra,Hu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,er).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(er).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Or[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Or[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Or[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Or[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Or[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Or[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Or[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Or[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Or),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Or=[new D,new D,new D,new D,new D,new D,new D,new D],er=new D,ku=new ti,na=new D,ia=new D,ra=new D,gs=new D,xs=new D,eo=new D,Il=new D,Hu=new D,zu=new D,to=new D;yn=new D,Gu=new me,MM=0,fn=class extends pr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:MM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Km,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=e!==void 0?Cd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Gu.fromBufferAttribute(this,t),Gu.applyMatrix3(e),this.setXY(t,Gu.x,Gu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix3(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):e0(e,this.array)}},Yl=class extends fn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},$l=class extends fn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Ge=class extends fn{constructor(e,t,i){super(new Float32Array(e),t,i)}},wM=new ti,Pl=new D,jp=new D,ci=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):wM.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pl.subVectors(e,this.center);let t=Pl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Pl,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pl.copy(e.center).add(jp)),this.expandByPoint(Pl.copy(e.center).sub(jp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},TM=0,Bi=new Ue,Jp=new en,sa=new D,wi=new ti,Ll=new ti,Ln=new D,bt=class n extends pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:TM++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jS(e)?$l:Yl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ot().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bi.makeRotationFromQuaternion(e),this.applyMatrix4(Bi),this}rotateX(e){return Bi.makeRotationX(e),this.applyMatrix4(Bi),this}rotateY(e){return Bi.makeRotationY(e),this.applyMatrix4(Bi),this}rotateZ(e){return Bi.makeRotationZ(e),this.applyMatrix4(Bi),this}translate(e,t,i){return Bi.makeTranslation(e,t,i),this.applyMatrix4(Bi),this}scale(e,t,i){return Bi.makeScale(e,t,i),this.applyMatrix4(Bi),this}lookAt(e){return Jp.lookAt(e),Jp.updateMatrix(),this.applyMatrix4(Jp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sa).negate(),this.translate(sa.x,sa.y,sa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ge(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];wi.setFromBufferAttribute(s),this.morphTargetsRelative?(Ln.addVectors(this.boundingBox.min,wi.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,wi.max),this.boundingBox.expandByPoint(Ln)):(this.boundingBox.expandByPoint(wi.min),this.boundingBox.expandByPoint(wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(wi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ll.setFromBufferAttribute(a),this.morphTargetsRelative?(Ln.addVectors(wi.min,Ll.min),wi.expandByPoint(Ln),Ln.addVectors(wi.max,Ll.max),wi.expandByPoint(Ln)):(wi.expandByPoint(Ll.min),wi.expandByPoint(Ll.max))}wi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Ln.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ln));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ln.fromBufferAttribute(a,l),c&&(sa.fromBufferAttribute(e,l),Ln.add(sa)),r=Math.max(r,i.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new fn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new D,c[R]=new D;let u=new D,h=new D,d=new D,f=new me,m=new me,y=new me,g=new D,p=new D;function v(R,A,P){l[R]=l[A]=l[P]=1,u.fromBufferAttribute(i,R),h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,P),f.fromBufferAttribute(s,R),m.fromBufferAttribute(s,A),y.fromBufferAttribute(s,P),h.sub(u),d.sub(u),m.sub(f),y.sub(f);let B=1/(m.x*y.y-y.x*m.y);isFinite(B)&&(g.copy(h).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(B),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-y.x).multiplyScalar(B),a[R].add(g),a[A].add(g),a[P].add(g),c[R].add(p),c[A].add(p),c[P].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,A=x.length;R<A;++R){let P=x[R],B=P.start,V=P.count;for(let L=B,q=B+V;L<q;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let _=new D,E=new D,M=new D,b=new D;function S(R){M.fromBufferAttribute(r,R),b.copy(M);let A=a[R];_.copy(A),_.sub(M.multiplyScalar(M.dot(A))).normalize(),E.crossVectors(b,A);let B=E.dot(c[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,B)}for(let R=0,A=i.count;R<A;++R)l[R]&&S(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new D,s=new D,o=new D,a=new D,c=new D,l=new D,u=new D,h=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ln.fromBufferAttribute(e,t),Ln.normalize(),e.setXYZ(t,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,m=0;for(let y=0,g=c.length;y<g;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*u;for(let p=0;p<u;p++)d[m++]=l[f++]}return new fn(d,u,h)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},co=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Km,this.updateRanges=[],this.version=0,this.uuid=ar()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bv(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bv(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};ei=new D,bs=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Cd(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Wl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Wl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):e0(e,this.data.array)}},Qp=new D,AM=new D,RM=new ot,tr=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Qp.subVectors(i,t).cross(AM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Qp),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||RM.getNormalMatrix(e),r=this.coplanarPoint(Qp).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},CM=0,ui=class extends pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:CM++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=ws,this.side=xr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cm,this.blendDst=Ri,this.blendEquation=vo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=ha,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uh,this.stencilZFail=uh,this.stencilZPass=uh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new tr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ur=new D,em=new D,Vu=new D,Wu=new D,uo=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ur.copy(this.origin).addScaledVector(this.direction,t),Ur.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){em.copy(e).add(t).multiplyScalar(.5),Vu.copy(t).sub(e).normalize(),Wu.copy(this.origin).sub(em);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Vu),a=Wu.dot(this.direction),c=-Wu.dot(Vu),l=Wu.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*c-a,d=o*a-c,m=s*u,h>=0)if(d>=-m)if(d<=m){let y=1/u;h*=y,d*=y,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(em).addScaledVector(Vu,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ur.subVectors(e.center,this.origin);let i=Ur.dot(this.direction),r=Ur.dot(Ur)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ur)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,m=t.x-o.x,y=t.y-o.y,g=t.z-o.z,p=i.x-o.x,v=i.y-o.y,x=i.z-o.z,_=Math.abs(c),E=Math.abs(l),M=Math.abs(u),b,S,R,A,P,B,V,L,q,U,O,Z;if(_>=E&&_>=M?(R=c,B=h,q=m,Z=p,c>=0?(b=l,S=u,A=d,P=f,V=y,L=g,U=v,O=x):(b=u,S=l,A=f,P=d,V=g,L=y,U=x,O=v)):E>=M?(R=l,B=d,q=y,Z=v,l>=0?(b=u,S=c,A=f,P=h,V=g,L=m,U=x,O=p):(b=c,S=u,A=h,P=f,V=m,L=g,U=p,O=x)):(R=u,B=f,q=g,Z=x,u>=0?(b=c,S=l,A=h,P=d,V=m,L=y,U=p,O=v):(b=l,S=c,A=d,P=h,V=y,L=m,U=v,O=p)),R===0)return null;let C=b/R,N=S/R,k=1/R,Y=A-C*B,$=P-N*B,z=V-C*q,K=L-N*q,F=U-C*Z,Q=O-N*Z,J=F*K-Q*z,X=Y*Q-$*F,_e=z*$-K*Y;if(r){if(J<0||X<0||_e<0)return null}else if((J<0||X<0||_e<0)&&(J>0||X>0||_e>0))return null;let ie=J+X+_e;if(ie===0)return null;let fe=k*(J*B+X*q+_e*Z);return(ie>0?fe<0:fe>0)?null:this.at(fe/ie,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qn=class extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nr,this.combine=Im,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ev=new Ue,no=new uo,Xu=new ci,Sv=new D,qu=new D,Yu=new D,$u=new D,tm=new D,Ku=new D,Mv=new D,Zu=new D,Fe=class extends en{constructor(e=new bt,t=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ku.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(tm.fromBufferAttribute(h,e),o?Ku.addScaledVector(tm,u):Ku.addScaledVector(tm.sub(t),u))}t.add(Ku)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xu.copy(i.boundingSphere),Xu.applyMatrix4(s),no.copy(e.ray).recast(e.near),!(Xu.containsPoint(no.origin)===!1&&(no.intersectSphere(Xu,Sv)===null||no.origin.distanceToSquared(Sv)>(e.far-e.near)**2))&&(Ev.copy(s).invert(),no.copy(e.ray).applyMatrix4(Ev),!(i.boundingBox!==null&&no.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,no)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],p=o[g.materialIndex],v=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,E=x;_<E;_+=3){let M=a.getX(_),b=a.getX(_+1),S=a.getX(_+2);r=ju(this,p,e,i,l,u,h,M,b,S),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){let v=a.getX(g),x=a.getX(g+1),_=a.getX(g+2);r=ju(this,o,e,i,l,u,h,v,x,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],p=o[g.materialIndex],v=Math.max(g.start,f.start),x=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,E=x;_<E;_+=3){let M=_,b=_+1,S=_+2;r=ju(this,p,e,i,l,u,h,M,b,S),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){let v=g,x=g+1,_=g+2;r=ju(this,o,e,i,l,u,h,v,x,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};Nl=new Rt,wv=new Rt,Tv=new Rt,PM=new Rt,Av=new Ue,Ju=new D,nm=new ci,Rv=new Ue,im=new uo,Kl=class extends Fe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=um,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ti),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ju),this.boundingBox.expandByPoint(Ju)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ci),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ju),this.boundingSphere.expandByPoint(Ju)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nm.copy(this.boundingSphere),nm.applyMatrix4(r),e.ray.intersectsSphere(nm)!==!1&&(Rv.copy(r).invert(),im.copy(e.ray).applyMatrix4(Rv),!(this.boundingBox!==null&&im.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,im)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Rt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===um?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yy?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;wv.fromBufferAttribute(r.attributes.skinIndex,e),Tv.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Nl.copy(t),t.set(0,0,0,0)):(Nl.set(t.x,t.y,t.z,1),t.set(0,0,0)),Nl.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=Tv.getComponent(s);if(o!==0){let a=wv.getComponent(s);Av.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(PM.copy(Nl).applyMatrix4(Av),o)}}return t.isVector4&&(t.w=Nl.w),t.applyMatrix4(this.bindMatrixInverse)}},xa=class extends en{constructor(){super(),this.isBone=!0,this.type="Bone"}},Es=class extends _n{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Jt,u=Jt,h,d){super(null,o,a,c,l,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cv=new Ue,LM=new Ue,Zl=class n{constructor(e=[],t=[]){this.uuid=ar(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ue;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:LM;Cv.multiplyMatrices(a,t[s]),Cv.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Es(t,e,e,Gi,Ci);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],o=t[s];o===void 0&&(Xe("Skeleton: No bone found with UUID:",s),o=new xa),this.bones.push(o),this.boneInverses.push(new Ue().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}},sn=class extends fn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oa=new Ue,Iv=new Ue,Qu=[],Pv=new ti,NM=new Ue,Dl=new Fe,Ol=new ci,Ut=class extends Fe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,NM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,oa),Pv.copy(e.boundingBox).applyMatrix4(oa),this.boundingBox.union(Pv)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,oa),Ol.copy(e.boundingSphere).applyMatrix4(oa),this.boundingSphere.union(Ol)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Dl.geometry=this.geometry,Dl.material=this.material,Dl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ol.copy(this.boundingSphere),Ol.applyMatrix4(i),e.ray.intersectsSphere(Ol)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,oa),Iv.multiplyMatrices(i,oa),Dl.matrixWorld=Iv,Dl.raycast(e,Qu);for(let o=0,a=Qu.length;o<a;o++){let c=Qu[o];c.instanceId=s,c.object=this,t.push(c)}Qu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new sn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Es(new Float32Array(r*this.count),r,this.count,$h,Ci));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;return s[c]=a,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},io=new ci,DM=new me(.5,.5),eh=new D,Ss=class{constructor(e=new tr,t=new tr,i=new tr,r=new tr,s=new tr,o=new tr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Hi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],d=s[6],f=s[7],m=s[8],y=s[9],g=s[10],p=s[11],v=s[12],x=s[13],_=s[14],E=s[15];if(r[0].setComponents(l-o,f-u,p-m,E-v).normalize(),r[1].setComponents(l+o,f+u,p+m,E+v).normalize(),r[2].setComponents(l+a,f+h,p+y,E+x).normalize(),r[3].setComponents(l-a,f-h,p-y,E-x).normalize(),i)r[4].setComponents(c,d,g,_).normalize(),r[5].setComponents(l-c,f-d,p-g,E-_).normalize();else if(r[4].setComponents(l-c,f-d,p-g,E-_).normalize(),t===Hi)r[5].setComponents(l+c,f+d,p+g,E+_).normalize();else if(t===fa)r[5].setComponents(c,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),io.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),io.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(io)}intersectsSprite(e){io.center.set(0,0,0);let t=DM.distanceTo(e.center);return io.radius=.7071067811865476+t,io.applyMatrix4(e.matrixWorld),this.intersectsSphere(io)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(eh.x=r.normal.x>0?e.max.x:e.min.x,eh.y=r.normal.y>0?e.max.y:e.min.y,eh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(eh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lv=new Ue,bh=class n{constructor(){this.coordinateSystem=Hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Lv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ss),i[r].setFromProjectionMatrix(Lv,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ss),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}},va=class extends ui{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Eh=new D,Sh=new D,Nv=new Ue,Ul=new uo,th=new ci,rm=new D,Dv=new D,ho=class extends en{constructor(e=new bt,t=new va){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Eh.fromBufferAttribute(t,r-1),Sh.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Eh.distanceTo(Sh);e.setAttribute("lineDistance",new Ge(i,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),th.copy(i.boundingSphere),th.applyMatrix4(r),th.radius+=s,e.ray.intersectsSphere(th)===!1)return;Nv.copy(r).invert(),Ul.copy(e.ray).applyMatrix4(Nv);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let y=f,g=m-1;y<g;y+=l){let p=u.getX(y),v=u.getX(y+1),x=nh(this,e,Ul,c,p,v,y);x&&t.push(x)}if(this.isLineLoop){let y=u.getX(m-1),g=u.getX(f),p=nh(this,e,Ul,c,y,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let y=f,g=m-1;y<g;y+=l){let p=nh(this,e,Ul,c,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=nh(this,e,Ul,c,m-1,f,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};Ov=new D,Uv=new D,jl=class extends ho{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Ov.fromBufferAttribute(t,r),Uv.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Ov.distanceTo(Uv);e.setAttribute("lineDistance",new Ge(i,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Jl=class extends ho{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ya=class extends ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fv=new Ue,mm=new uo,ih=new ci,rh=new D,Ql=class extends en{constructor(e=new bt,t=new ya){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ih.copy(i.boundingSphere),ih.applyMatrix4(r),ih.radius+=s,e.ray.intersectsSphere(ih)===!1)return;Fv.copy(r).invert(),mm.copy(e.ray).applyMatrix4(Fv);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,y=f;m<y;m++){let g=l.getX(m);rh.fromBufferAttribute(h,g),Bv(rh,g,c,r,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,y=f;m<y;m++)rh.fromBufferAttribute(h,m),Bv(rh,m,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};_a=class extends _n{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Jt,this.minFilter=Jt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new lo(Object.assign({},e.image)),this}},ec=class extends _n{constructor(e=[],t=yo,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tc=class extends _n{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},zr=class extends _n{constructor(e,t,i=sr,r,s,o,a=Jt,c=Jt,l,u=Hr,h=1){if(u!==Hr&&u!==$r)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},nc=class extends zr{constructor(e,t=sr,i=yo,r,s,o=Jt,a=Jt,c,l=Hr){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ic=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Kt=class n extends bt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(u,3)),this.setAttribute("uv",new Ge(h,2));function m(y,g,p,v,x,_,E,M,b,S,R){let A=_/b,P=E/S,B=_/2,V=E/2,L=M/2,q=b+1,U=S+1,O=0,Z=0,C=new D;for(let N=0;N<U;N++){let k=N*P-V;for(let Y=0;Y<q;Y++){let $=Y*A-B;C[y]=$*v,C[g]=k*x,C[p]=L,l.push(C.x,C.y,C.z),C[y]=0,C[g]=0,C[p]=M>0?1:-1,u.push(C.x,C.y,C.z),h.push(Y/b),h.push(1-N/S),O+=1}}for(let N=0;N<S;N++)for(let k=0;k<b;k++){let Y=d+k+q*N,$=d+k+q*(N+1),z=d+(k+1)+q*(N+1),K=d+(k+1)+q*N;c.push(Y,$,K),c.push($,z,K),Z+=6}a.addGroup(f,Z,R),f+=Z,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},rc=class n extends bt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],c=[],l=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,m=i*2+s,y=r+1,g=new D,p=new D;for(let v=0;v<=m;v++){let x=0,_=0,E=0,M=0;if(v<=i){let R=v/i,A=R*Math.PI/2;_=-u-e*Math.cos(A),E=e*Math.sin(A),M=-e*Math.cos(A),x=R*h}else if(v<=i+s){let R=(v-i)/s;_=-u+R*t,E=e,M=0,x=h+R*d}else{let R=(v-i-s)/i,A=R*Math.PI/2;_=u+e*Math.sin(A),E=e*Math.cos(A),M=e*Math.sin(A),x=h+d+R*h}let b=Math.max(0,Math.min(1,x/f)),S=0;v===0?S=.5/r:v===m&&(S=-.5/r);for(let R=0;R<=r;R++){let A=R/r,P=A*Math.PI*2,B=Math.sin(P),V=Math.cos(P);p.x=-E*V,p.y=_,p.z=E*B,a.push(p.x,p.y,p.z),g.set(-E*V,M,E*B),g.normalize(),c.push(g.x,g.y,g.z),l.push(A+S,b)}if(v>0){let R=(v-1)*y;for(let A=0;A<r;A++){let P=R+A,B=R+A+1,V=v*y+A,L=v*y+A+1;o.push(P,B,V),o.push(B,L,V)}}}this.setIndex(o),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(c,3)),this.setAttribute("uv",new Ge(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},sc=class n extends bt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new D,u=new me;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=i+h/t*r;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ge(o,3)),this.setAttribute("normal",new Ge(a,3)),this.setAttribute("uv",new Ge(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},rr=class n extends bt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],f=[],m=0,y=[],g=i/2,p=0;v(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new Ge(h,3)),this.setAttribute("normal",new Ge(d,3)),this.setAttribute("uv",new Ge(f,2));function v(){let _=new D,E=new D,M=0,b=(t-e)/i;for(let S=0;S<=s;S++){let R=[],A=S/s,P=A*(t-e)+e;for(let B=0;B<=r;B++){let V=B/r,L=V*c+a,q=Math.sin(L),U=Math.cos(L);E.x=P*q,E.y=-A*i+g,E.z=P*U,h.push(E.x,E.y,E.z),_.set(q,b,U).normalize(),d.push(_.x,_.y,_.z),f.push(V,1-A),R.push(m++)}y.push(R)}for(let S=0;S<r;S++)for(let R=0;R<s;R++){let A=y[R][S],P=y[R+1][S],B=y[R+1][S+1],V=y[R][S+1];(e>0||R!==0)&&(u.push(A,P,V),M+=3),(t>0||R!==s-1)&&(u.push(P,B,V),M+=3)}l.addGroup(p,M,0),p+=M}function x(_){let E=m,M=new me,b=new D,S=0,R=_===!0?e:t,A=_===!0?1:-1;for(let B=1;B<=r;B++)h.push(0,g*A,0),d.push(0,A,0),f.push(.5,.5),m++;let P=m;for(let B=0;B<=r;B++){let L=B/r*c+a,q=Math.cos(L),U=Math.sin(L);b.x=R*U,b.y=g*A,b.z=R*q,h.push(b.x,b.y,b.z),d.push(0,A,0),M.x=q*.5+.5,M.y=U*.5*A+.5,f.push(M.x,M.y),m++}for(let B=0;B<r;B++){let V=E+B,L=P+B;_===!0?u.push(L,L+1,V):u.push(L+1,L,V),S+=3}l.addGroup(p,S,_===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let u=i[r],d=i[r+1]-u,f=(o-u)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new me:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,r=[],s=[],o=[],a=new D,c=new Ue;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new D)}s[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(gt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(gt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],f*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ba=class extends Ti{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new me){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Mh=class extends ba{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};kv=new D,Hv=new D,sm=new t0,om=new t0,am=new t0,Ea=class extends Ti{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(Hv.subVectors(r[0],r[1]).add(r[0]),l=Hv);let h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(kv.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=kv),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),f),y=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),sm.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,m,y,g),om.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,m,y,g),am.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,m,y,g)}else this.curveType==="catmullrom"&&(sm.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),om.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),am.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return i.set(sm.calc(c),om.calc(c),am.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};oc=class extends Ti{constructor(e=new me,t=new me,i=new me,r=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new me){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Gl(e,r.x,s.x,o.x,a.x),Gl(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wh=class extends Ti{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Gl(e,r.x,s.x,o.x,a.x),Gl(e,r.y,s.y,o.y,a.y),Gl(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ac=class extends Ti{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Th=class extends Ti{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lc=class extends Ti{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(zl(e,r.x,s.x,o.x),zl(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends Ti{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(zl(e,r.x,s.x,o.x),zl(e,r.y,s.y,o.y),zl(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends Ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(zv(a,c.x,l.x,u.x,h.x),zv(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new me().fromArray(r))}return this}},Ah=Object.freeze({__proto__:null,ArcCurve:Mh,CatmullRomCurve3:Ea,CubicBezierCurve:oc,CubicBezierCurve3:wh,EllipseCurve:ba,LineCurve:ac,LineCurve3:Th,QuadraticBezierCurve:lc,QuadraticBezierCurve3:Sa,SplineCurve:cc}),Rh=class extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ah[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Ah[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},fo=class extends Rh{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ac(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new lc(this.currentPoint.clone(),new me(e,t),new me(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new oc(this.currentPoint.clone(),new me(e,t),new me(i,r),new me(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new cc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){let l=new ba(e,t,i,r,s,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ma=class extends fo{constructor(e){super(e),this.uuid=ar(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new fo().fromJSON(r))}return this}};vm=class{static triangulate(e,t,i=2){return GM(e,t,i)}},Br=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Vv(e),Wv(i,e);let o=e.length;t.forEach(Vv);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,Wv(i,t[c]);let a=vm.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};mo=class n extends bt{constructor(e=new Ma([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ge(r,3)),this.setAttribute("uv",new Ge(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:sw,x,_=!1,E,M,b,S;if(p){x=p.getSpacedPoints(u),_=!0,d=!1;let j=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(u,j),M=new D,b=new D,S=new D}d||(g=0,f=0,m=0,y=0);let R=a.extractPoints(l),A=R.shape,P=R.holes;if(!Br.isClockWise(A)){A=A.reverse();for(let j=0,ue=P.length;j<ue;j++){let he=P[j];Br.isClockWise(he)&&(P[j]=he.reverse())}}function V(j){let he=10000000000000001e-36,ve=j[0];for(let xe=1;xe<=j.length;xe++){let We=xe%j.length,Le=j[We],et=Le.x-ve.x,it=Le.y-ve.y,St=et*et+it*it,G=Math.max(Math.abs(Le.x),Math.abs(Le.y),Math.abs(ve.x),Math.abs(ve.y)),$t=he*G*G;if(St<=$t){j.splice(We,1),xe--;continue}ve=Le}}V(A),P.forEach(V);let L=P.length,q=A;for(let j=0;j<L;j++){let ue=P[j];A=A.concat(ue)}function U(j,ue,he){return ue||rt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ue,he)}let O=A.length;function Z(j,ue,he){let ve,xe,We,Le=j.x-ue.x,et=j.y-ue.y,it=he.x-j.x,St=he.y-j.y,G=Le*Le+et*et,$t=Le*St-et*it;if(Math.abs($t)>Number.EPSILON){let st=Math.sqrt(G),Ft=Math.sqrt(it*it+St*St),we=ue.x-et/st,Vt=ue.y+Le/st,Ke=he.x-St/Ft,je=he.y+it/Ft,I=((Ke-we)*St-(je-Vt)*it)/(Le*St-et*it);ve=we+Le*I-j.x,xe=Vt+et*I-j.y;let w=ve*ve+xe*xe;if(w<=2)return new me(ve,xe);We=Math.sqrt(w/2)}else{let st=!1;Le>Number.EPSILON?it>Number.EPSILON&&(st=!0):Le<-Number.EPSILON?it<-Number.EPSILON&&(st=!0):Math.sign(et)===Math.sign(St)&&(st=!0),st?(ve=-et,xe=Le,We=Math.sqrt(G)):(ve=Le,xe=et,We=Math.sqrt(G/2))}return new me(ve/We,xe/We)}let C=[];for(let j=0,ue=q.length,he=ue-1,ve=j+1;j<ue;j++,he++,ve++)he===ue&&(he=0),ve===ue&&(ve=0),C[j]=Z(q[j],q[he],q[ve]);let N=[],k,Y=C.concat();for(let j=0,ue=L;j<ue;j++){let he=P[j];k=[];for(let ve=0,xe=he.length,We=xe-1,Le=ve+1;ve<xe;ve++,We++,Le++)We===xe&&(We=0),Le===xe&&(Le=0),k[ve]=Z(he[ve],he[We],he[Le]);N.push(k),Y=Y.concat(k)}let $;if(g===0)$=Br.triangulateShape(q,P);else{let j=[],ue=[];for(let he=0;he<g;he++){let ve=he/g,xe=f*Math.cos(ve*Math.PI/2),We=m*Math.sin(ve*Math.PI/2)+y;for(let Le=0,et=q.length;Le<et;Le++){let it=U(q[Le],C[Le],We);X(it.x,it.y,-xe),ve===0&&j.push(it)}for(let Le=0,et=L;Le<et;Le++){let it=P[Le];k=N[Le];let St=[];for(let G=0,$t=it.length;G<$t;G++){let st=U(it[G],k[G],We);X(st.x,st.y,-xe),ve===0&&St.push(st)}ve===0&&ue.push(St)}}$=Br.triangulateShape(j,ue)}let z=$.length,K=m+y;for(let j=0;j<O;j++){let ue=d?U(A[j],Y[j],K):A[j];_?(b.copy(E.normals[0]).multiplyScalar(ue.x),M.copy(E.binormals[0]).multiplyScalar(ue.y),S.copy(x[0]).add(b).add(M),X(S.x,S.y,S.z)):X(ue.x,ue.y,0)}for(let j=1;j<=u;j++)for(let ue=0;ue<O;ue++){let he=d?U(A[ue],Y[ue],K):A[ue];_?(b.copy(E.normals[j]).multiplyScalar(he.x),M.copy(E.binormals[j]).multiplyScalar(he.y),S.copy(x[j]).add(b).add(M),X(S.x,S.y,S.z)):X(he.x,he.y,h/u*j)}for(let j=g-1;j>=0;j--){let ue=j/g,he=f*Math.cos(ue*Math.PI/2),ve=m*Math.sin(ue*Math.PI/2)+y;for(let xe=0,We=q.length;xe<We;xe++){let Le=U(q[xe],C[xe],ve);X(Le.x,Le.y,h+he)}for(let xe=0,We=P.length;xe<We;xe++){let Le=P[xe];k=N[xe];for(let et=0,it=Le.length;et<it;et++){let St=U(Le[et],k[et],ve);_?X(St.x,St.y+x[u-1].y,x[u-1].x+he):X(St.x,St.y,h+he)}}}F(),Q();function F(){let j=r.length/3;if(d){let ue=0,he=O*ue;for(let ve=0;ve<z;ve++){let xe=$[ve];_e(xe[2]+he,xe[1]+he,xe[0]+he)}ue=u+g*2,he=O*ue;for(let ve=0;ve<z;ve++){let xe=$[ve];_e(xe[0]+he,xe[1]+he,xe[2]+he)}}else{for(let ue=0;ue<z;ue++){let he=$[ue];_e(he[2],he[1],he[0])}for(let ue=0;ue<z;ue++){let he=$[ue];_e(he[0]+O*u,he[1]+O*u,he[2]+O*u)}}i.addGroup(j,r.length/3-j,0)}function Q(){let j=r.length/3,ue=0;J(q,ue),ue+=q.length;for(let he=0,ve=P.length;he<ve;he++){let xe=P[he];J(xe,ue),ue+=xe.length}i.addGroup(j,r.length/3-j,1)}function J(j,ue){let he=j.length;for(;--he>=0;){let ve=he,xe=he-1;xe<0&&(xe=j.length-1);for(let We=0,Le=u+g*2;We<Le;We++){let et=O*We,it=O*(We+1),St=ue+ve+et,G=ue+xe+et,$t=ue+xe+it,st=ue+ve+it;ie(St,G,$t,st)}}}function X(j,ue,he){c.push(j),c.push(ue),c.push(he)}function _e(j,ue,he){fe(j),fe(ue),fe(he);let ve=r.length/3,xe=v.generateTopUV(i,r,ve-3,ve-2,ve-1);se(xe[0]),se(xe[1]),se(xe[2])}function ie(j,ue,he,ve){fe(j),fe(ue),fe(ve),fe(ue),fe(he),fe(ve);let xe=r.length/3,We=v.generateSideWallUV(i,r,xe-6,xe-3,xe-2,xe-1);se(We[0]),se(We[1]),se(We[3]),se(We[1]),se(We[2]),se(We[3])}function fe(j){r.push(c[j*3+0]),r.push(c[j*3+1]),r.push(c[j*3+2])}function se(j){s.push(j.x),s.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return ow(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ah[r.type]().fromJSON(r)),new n(i,e.options)}},sw={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[r*3],u=e[r*3+1];return[new me(s,o),new me(a,c),new me(l,u)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[r*3],f=e[r*3+1],m=e[r*3+2],y=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new me(o,1-c),new me(l,1-h),new me(d,1-m),new me(y,1-p)]:[new me(a,1-c),new me(u,1-h),new me(f,1-m),new me(g,1-p)]}};fc=class n extends bt{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=gt(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/t,h=new D,d=new me,f=new D,m=new D,y=new D,g=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-g,f.z=p*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:y.normalize(),c.push(y.x,y.y,y.z);break;default:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(m)}for(let v=0;v<=t;v++){let x=i+v*u*r,_=Math.sin(x),E=Math.cos(x);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*_,h.y=e[M].y,h.z=e[M].x*E,o.push(h.x,h.y,h.z),d.x=v/t,d.y=M/(e.length-1),a.push(d.x,d.y);let b=c[3*M+0]*_,S=c[3*M+1],R=c[3*M+0]*E;l.push(b,S,R)}}for(let v=0;v<t;v++)for(let x=0;x<e.length-1;x++){let _=x+v*e.length,E=_,M=_+e.length,b=_+e.length+1,S=_+1;s.push(E,M,S),s.push(b,S,M)}this.setIndex(s),this.setAttribute("position",new Ge(o,3)),this.setAttribute("uv",new Ge(a,2)),this.setAttribute("normal",new Ge(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Qe=class n extends bt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,h=e/a,d=t/c,f=[],m=[],y=[],g=[];for(let p=0;p<u;p++){let v=p*d-o;for(let x=0;x<l;x++){let _=x*h-s;m.push(_,-v,0),y.push(0,0,1),g.push(x/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let x=v+l*p,_=v+l*(p+1),E=v+1+l*(p+1),M=v+1+l*p;f.push(x,_,M),f.push(_,E,M)}this.setIndex(f),this.setAttribute("position",new Ge(m,3)),this.setAttribute("normal",new Ge(y,3)),this.setAttribute("uv",new Ge(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},hi=class n extends bt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new D,d=new D,f=[],m=[],y=[],g=[];for(let p=0;p<=i;p++){let v=[],x=p/i,_=o+x*a,E=e*Math.cos(_),M=Math.sqrt(e*e-E*E),b=0;p===0&&o===0?b=.5/t:p===i&&c===Math.PI&&(b=-.5/t);for(let S=0;S<=t;S++){let R=S/t,A=r+R*s;h.x=-M*Math.cos(A),h.y=E,h.z=M*Math.sin(A),m.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),g.push(R+b,1-x),v.push(l++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let x=u[p][v+1],_=u[p][v],E=u[p+1][v],M=u[p+1][v+1];(p!==0||o>0)&&f.push(x,_,M),(p!==i-1||c<Math.PI)&&f.push(_,E,M)}this.setIndex(f),this.setAttribute("position",new Ge(m,3)),this.setAttribute("normal",new Ge(y,3)),this.setAttribute("uv",new Ge(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ta=class n extends bt{constructor(e=new Sa(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,l=new me,u=new D,h=[],d=[],f=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new Ge(h,3)),this.setAttribute("normal",new Ge(d,3)),this.setAttribute("uv",new Ge(f,2));function y(){for(let x=0;x<t;x++)g(x);g(s===!1?t:0),v(),p()}function g(x){u=e.getPointAt(x/t,u);let _=o.normals[x],E=o.binormals[x];for(let M=0;M<=r;M++){let b=M/r*Math.PI*2,S=Math.sin(b),R=-Math.cos(b);c.x=R*_.x+S*E.x,c.y=R*_.y+S*E.y,c.z=R*_.z+S*E.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let _=1;_<=r;_++){let E=(r+1)*(x-1)+(_-1),M=(r+1)*x+(_-1),b=(r+1)*x+_,S=(r+1)*(x-1)+_;m.push(E,M,S),m.push(M,b,S)}}function v(){for(let x=0;x<=t;x++)for(let _=0;_<=r;_++)l.x=x/t,l.y=_/r,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ah[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};Id={clone:Eo,merge:$n},lw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lw,this.fragmentShader=cw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Eo(e.uniforms),this.uniformsGroups=aw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ee().setHex(r.value);break;case"v2":this.uniforms[i].value=new me().fromArray(r.value);break;case"v3":this.uniforms[i].value=new D().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Rt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ot().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ue().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ch=class extends Ce{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},go=class extends ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rd,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ni=class extends go{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ro('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ro('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ih=class extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=by,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ph=class extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};mr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Lh=class extends mr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dm,endingEnd:dm}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case fm:s=e,a=2*t-i;break;case pm:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case fm:o=e,c=2*i-t;break;case pm:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(r-t),y=m*m,g=y*m,p=-d*g+2*d*y-d*m,v=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*m+1,x=(-1-f)*g+(1.5+f)*y+.5*m,_=f*g-f*y;for(let E=0;E!==a;++E)s[E]=p*o[u+E]+v*o[l+E]+x*o[c+E]+_*o[h+E];return s}},Nh=class extends mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[l+d]*h+o[c+d]*u;return s}},Dh=class extends mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Oh=class extends mr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(i-t)/(r-t),y=1-m;for(let g=0;g!==a;++g)s[g]=o[l+g]*y+o[c+g]*m;return s}let d=a*2,f=e-1;for(let m=0;m!==a;++m){let y=o[l+m],g=o[c+m],p=f*d+m*2,v=h[p],x=h[p+1],_=e*d+m*2,E=u[_],M=u[_+1],b=fw(i,t,v,E,r);s[m]=By(b,y,x,M,g)}return s}};di=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ys(t,this.TimeBufferType),this.values=ys(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ys(e.times,Array),values:ys(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Bl(e.settings)&&(i.settings={inTangents:ys(e.settings.inTangents,Array),outTangents:ys(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Dh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Oh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case so:t=this.InterpolantFactoryMethodDiscrete;break;case oo:t=this.InterpolantFactoryMethodLinear;break;case ch:t=this.InterpolantFactoryMethodSmooth;break;case hm:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return ch;case this.InterpolantFactoryMethodBezier:return hm}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Bl(this.settings)&&(Yv(this.settings.inTangents,e),Yv(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Bl(this.settings)&&($v(this.settings.inTangents,e),$v(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){rt("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){rt("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&JS(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){rt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ch,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*i,d=h-i,f=h+i;for(let m=0;m!==i;++m){let y=t[h+m];if(y!==t[d+m]||y!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Bl(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=oo;Gr=class extends di{constructor(e,t,i){super(e,t,i)}};Gr.prototype.ValueTypeName="bool";Gr.prototype.ValueBufferType=Array;Gr.prototype.DefaultInterpolation=so;Gr.prototype.InterpolantFactoryMethodLinear=void 0;Gr.prototype.InterpolantFactoryMethodSmooth=void 0;pc=class extends di{constructor(e,t,i,r){super(e,t,i,r)}};pc.prototype.ValueTypeName="color";Vr=class extends di{constructor(e,t,i,r){super(e,t,i,r)}};Vr.prototype.ValueTypeName="number";Uh=class extends mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Xn.slerpFlat(s,0,o,l-a,o,l,c);return s}},Wr=class extends di{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Uh(this.times,this.values,this.getValueSize(),e)}};Wr.prototype.ValueTypeName="quaternion";Wr.prototype.InterpolantFactoryMethodSmooth=void 0;Xr=class extends di{constructor(e,t,i){super(e,t,i)}};Xr.prototype.ValueTypeName="string";Xr.prototype.ValueBufferType=Array;Xr.prototype.DefaultInterpolation=so;Xr.prototype.InterpolantFactoryMethodLinear=void 0;Xr.prototype.InterpolantFactoryMethodSmooth=void 0;Ms=class extends di{constructor(e,t,i,r){super(e,t,i,r)}};Ms.prototype.ValueTypeName="vector";mc=class{constructor(e="",t=-1,i=[],r=_y){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=ar(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(mw(i[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=i.length;s!==o;++s)t.push(di.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let u=uw(c);c=qv(c,1,u),l=qv(l,1,u),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new Vr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(s);if(u&&u.length>1){let h=u[1],d=r[h];d||(r[h]=d=[]),d.push(l)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};fr={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Kv(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Kv(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};Fh=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ky=new Fh,gr=class{constructor(e){this.manager=e!==void 0?e:ky,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};gr.DEFAULT_MATERIAL_NAME="__DEFAULT";Fr={},ym=class extends Error{constructor(e,t){super(e),this.response=t}},Aa=class extends gr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=fr.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Fr[e]!==void 0){Fr[e].push({onLoad:t,onProgress:i,onError:r});return}Fr[e]=[],Fr[e].push({onLoad:t,onProgress:i,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Xe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Fr[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,y=0,g=new ReadableStream({start(p){v();function v(){h.read().then(({done:x,value:_})=>{if(x)p.close();else{y+=_.byteLength;let E=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:f});for(let M=0,b=u.length;M<b;M++){let S=u[M];S.onProgress&&S.onProgress(E)}p.enqueue(_),v()}},x=>{p.error(x)})}}});return new Response(g)}else throw new ym(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{fr.add(`file:${e}`,l);let u=Fr[e];delete Fr[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=Fr[e];if(u===void 0)throw this.manager.itemError(e),l;delete Fr[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},aa=new WeakMap,Bh=class extends gr{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=fr.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=aa.get(o);h===void 0&&(h=[],aa.set(o,h)),h.push({onLoad:t,onError:r})}return o}let a=pa("img");function c(){u(),t&&t(this);let h=aa.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}aa.delete(this),s.manager.itemEnd(e)}function l(h){u(),r&&r(h),fr.remove(`image:${e}`);let d=aa.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(h)}aa.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),fr.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}},qr=class extends gr{constructor(e){super(e)}load(e,t,i,r){let s=new _n,o=new Bh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},Ra=class extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},lm=new Ue,Zv=new D,jv=new D,Ca=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zv.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zv),jv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){lm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(lm,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===fa||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(lm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ah=new D,lh=new Xn,dr=new D,gc=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ah,lh,dr),dr.x===1&&dr.y===1&&dr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ah,lh,dr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ah,lh,dr),dr.x===1&&dr.y===1&&dr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ah,lh,dr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vs=new D,Jv=new me,Qv=new me,dn=class extends gc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(kl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ao*2*Math.atan(Math.tan(kl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vs.x,vs.y).multiplyScalar(-e/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vs.x,vs.y).multiplyScalar(-e/vs.z)}getViewSize(e,t){return this.getViewBounds(e,Jv,Qv),t.subVectors(Qv,Jv)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(kl*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_m=class extends Ca{constructor(){super(new dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=ao*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},xc=class extends Ra{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new _m}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},bm=class extends Ca{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},vc=class extends Ra{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new bm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ai=class extends gc{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Em=class extends Ca{constructor(){super(new Ai(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yc=class extends Ra{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Em}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Yr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ii=class extends bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},cm=new WeakMap,_c=class extends gr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Xe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Xe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=fr.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{cm.has(o)===!0?(r&&r(cm.get(o)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(l),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(l){return fr.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),cm.set(c,l),fr.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});fr.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},la=-90,ca=1,Ia=class extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new dn(la,ca,e,t);r.layers=this.layers,this.add(r);let s=new dn(la,ca,e,t);s.layers=this.layers,this.add(s);let o=new dn(la,ca,e,t);o.layers=this.layers,this.add(o);let a=new dn(la,ca,e,t);a.layers=this.layers,this.add(a);let c=new dn(la,ca,e,t);c.layers=this.layers,this.add(c);let l=new dn(la,ca,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},kh=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},i0="\\[\\]\\.:\\/",gw=new RegExp("["+i0+"]","g"),r0="[^"+i0+"]",xw="[^"+i0.replace("\\.","")+"]",vw=/((?:WC+[\/:])*)/.source.replace("WC",r0),yw=/(WCOD+)?/.source.replace("WCOD",xw),_w=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",r0),bw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",r0),Ew=new RegExp("^"+vw+yw+_w+bw+"$"),Sw=["material","materials","bones","map"],Sm=class{constructor(e,t,i){let r=i||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gw,"")}static parseTrackName(e){let t=Ew.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Sw.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Sm;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];OP=new Float32Array(1),bc=class extends co{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Mm=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function a_(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Tw(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],y=h[f];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++d,h[d]=y)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let y=h[f];n.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}function aR(n,e,t,i,r,s){let o=new Ee(0),a=r===!0?0:1,c,l,u=null,h=0,d=null;function f(v){let x=v.isScene===!0?v.background:null;if(x&&x.isTexture){let _=v.backgroundBlurriness>0;x=e.get(x,_)}return x}function m(v){let x=!1,_=f(v);_===null?g(o,a):_&&_.isColor&&(g(_,1),x=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(v,x){let _=f(x);_&&_.isCubeTexture?(l===void 0&&(l=new Fe(new Kt(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:Eo(_r.backgroundCube.uniforms),vertexShader:_r.backgroundCube.vertexShader,fragmentShader:_r.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(oR.makeRotationFromEuler(x.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(l_),l.material.toneMapped=yt.getTransfer(_.colorSpace)!==Ot,(u!==_||h!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Fe(new Qe(2,2),new Ce({name:"BackgroundMaterial",uniforms:Eo(_r.background.uniforms),vertexShader:_r.background.vertexShader,fragmentShader:_r.background.fragmentShader,side:xr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=yt.getTransfer(_.colorSpace)!==Ot,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,x){v.getRGB(Pd,n0(n)),t.buffers.color.setClear(Pd.r,Pd.g,Pd.b,x,s)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,x=1){o.set(v),a=x,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:m,addToRenderList:y,dispose:p}}function lR(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(P,B,V,L,q){let U=!1,O=h(P,L,V,B);s!==O&&(s=O,l(s.object)),U=f(P,L,V,q),U&&m(P,L,V,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,_(P,B,V,L),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function h(P,B,V,L){let q=L.wireframe===!0,U=i[B.id];U===void 0&&(U={},i[B.id]=U);let O=P.isInstancedMesh===!0?P.id:0,Z=U[O];Z===void 0&&(Z={},U[O]=Z);let C=Z[V.id];C===void 0&&(C={},Z[V.id]=C);let N=C[q];return N===void 0&&(N=d(c()),C[q]=N),N}function d(P){let B=[],V=[],L=[];for(let q=0;q<t;q++)B[q]=0,V[q]=0,L[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:V,attributeDivisors:L,object:P,attributes:{},index:null}}function f(P,B,V,L){let q=s.attributes,U=B.attributes,O=0,Z=V.getAttributes();for(let C in Z)if(Z[C].location>=0){let k=q[C],Y=U[C];if(Y===void 0&&(C==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),C==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor)),k===void 0||k.attribute!==Y||Y&&k.data!==Y.data)return!0;O++}return s.attributesNum!==O||s.index!==L}function m(P,B,V,L){let q={},U=B.attributes,O=0,Z=V.getAttributes();for(let C in Z)if(Z[C].location>=0){let k=U[C];k===void 0&&(C==="instanceMatrix"&&P.instanceMatrix&&(k=P.instanceMatrix),C==="instanceColor"&&P.instanceColor&&(k=P.instanceColor));let Y={};Y.attribute=k,k&&k.data&&(Y.data=k.data),q[C]=Y,O++}s.attributes=q,s.attributesNum=O,s.index=L}function y(){let P=s.newAttributes;for(let B=0,V=P.length;B<V;B++)P[B]=0}function g(P){p(P,0)}function p(P,B){let V=s.newAttributes,L=s.enabledAttributes,q=s.attributeDivisors;V[P]=1,L[P]===0&&(n.enableVertexAttribArray(P),L[P]=1),q[P]!==B&&(n.vertexAttribDivisor(P,B),q[P]=B)}function v(){let P=s.newAttributes,B=s.enabledAttributes;for(let V=0,L=B.length;V<L;V++)B[V]!==P[V]&&(n.disableVertexAttribArray(V),B[V]=0)}function x(P,B,V,L,q,U,O){O===!0?n.vertexAttribIPointer(P,B,V,q,U):n.vertexAttribPointer(P,B,V,L,q,U)}function _(P,B,V,L){y();let q=L.attributes,U=V.getAttributes(),O=B.defaultAttributeValues;for(let Z in U){let C=U[Z];if(C.location>=0){let N=q[Z];if(N===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&(N=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&(N=P.instanceColor)),N!==void 0){let k=N.normalized,Y=N.itemSize,$=e.get(N);if($===void 0)continue;let z=$.buffer,K=$.type,F=$.bytesPerElement,Q=K===n.INT||K===n.UNSIGNED_INT||N.gpuType===Xh;if(N.isInterleavedBufferAttribute){let J=N.data,X=J.isInterleavedBuffer===!0?J.stride:J.itemSize,_e=N.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let ie=0;ie<C.locationSize;ie++)p(C.location+ie,J.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ie=0;ie<C.locationSize;ie++)g(C.location+ie);n.bindBuffer(n.ARRAY_BUFFER,z);for(let ie=0;ie<C.locationSize;ie++)x(C.location+ie,Y/C.locationSize,K,k,X*F,(_e+Y/C.locationSize*ie)*F,Q)}else{if(N.isInstancedBufferAttribute){for(let J=0;J<C.locationSize;J++)p(C.location+J,N.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let J=0;J<C.locationSize;J++)g(C.location+J);n.bindBuffer(n.ARRAY_BUFFER,z);for(let J=0;J<C.locationSize;J++)x(C.location+J,Y/C.locationSize,K,k,Y*F,Y/C.locationSize*J*F,Q)}}else if(O!==void 0){let k=O[Z];if(k!==void 0)switch(k.length){case 2:n.vertexAttrib2fv(C.location,k);break;case 3:n.vertexAttrib3fv(C.location,k);break;case 4:n.vertexAttrib4fv(C.location,k);break;default:n.vertexAttrib1fv(C.location,k)}}}}v()}function E(){R();for(let P in i){let B=i[P];for(let V in B){let L=B[V];for(let q in L){let U=L[q];for(let O in U)u(U[O].object),delete U[O];delete L[q]}}delete i[P]}}function M(P){if(i[P.id]===void 0)return;let B=i[P.id];for(let V in B){let L=B[V];for(let q in L){let U=L[q];for(let O in U)u(U[O].object),delete U[O];delete L[q]}}delete i[P.id]}function b(P){for(let B in i){let V=i[B];for(let L in V){let q=V[L];if(q[P.id]===void 0)continue;let U=q[P.id];for(let O in U)u(U[O].object),delete U[O];delete q[P.id]}}}function S(P){for(let B in i){let V=i[B],L=P.isInstancedMesh===!0?P.id:0,q=V[L];if(q!==void 0){for(let U in q){let O=q[U];for(let Z in O)u(O[Z].object),delete O[Z];delete q[U]}delete V[L],Object.keys(V).length===0&&delete i[B]}}}function R(){A(),o=!0,s!==r&&(s=r,l(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function cR(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function uR(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(b){return!(b!==Gi&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let S=b===or&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==pi&&b!==Ci&&!S&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Xe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:_,maxSamples:E,samples:M}}function hR(n){let e=this,t=null,i=0,r=!1,s=!1,o=new tr,a=new ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||r;return r=d,i=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!r||m===null||m.length===0||s&&!g)s?u(null):l();else{let v=s?0:i,x=v*4,_=p.clippingState||null;c.value=_,_=u(m,d,x,f);for(let E=0;E!==x;++E)_[E]=t[E];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,m){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=c.value,m!==!0||g===null){let p=f+y*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,_=f;x!==y;++x,_+=4)o.copy(h[x]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function zy(n,e,t){return new Lc(n,{minFilter:Yn,generateMipmaps:e,type:or,colorSpace:rn,depthBuffer:t})}function Nc(n,e,t){return new Ce({name:n,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:pn,blending:xo,depthTest:!1,depthWrite:!1})}function xR(){return Nc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${c_}u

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
	`)}function vR(){return Nc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:u_}},`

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
	`)}function yR(){return Nc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fR}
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
	`)}function Gy(){return Nc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vy(){return Nc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function _R(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,f=!1){return d==null?null:f?o(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===Gh||f===Vh)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new Lc(m.height);return y.fromEquirectangularTexture(n,d),e.set(d,y),d.addEventListener("dispose",l),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Gh||f===Vh,y=f===yo||f===La;if(m||y){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Nd(n)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return m&&v&&v.height>0||y&&v&&c(v)?(i===null&&(i=new Nd(n)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function a(d,f){return f===Gh?d.mapping=yo:f===Vh&&(d.mapping=La),d}function c(d){let f=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&f++;return f===m}function l(d){let f=d.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function bR(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ro("WebGLRenderer: "+i+" extension not supported."),r}}}function ER(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);let y=s.get(m);y&&(e.remove(y),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(m){let y=m.attributes;for(let g in y)e.update(y[g],n.ARRAY_BUFFER)}function h(m){let y=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=y!==null?y.array.length:g.array.length/3-1,x=g.count>=65535?$l:Yl,_=new x(Math.ceil(v/3)*6,1),E=_.array;if(y!==null){let b=y.array;p=y.version;for(let S=0,R=0;S<v;S+=3){let A=b[S+0],P=b[S+1],B=b[S+2];E[R++]=A,E[R++]=P,E[R++]=P,E[R++]=B,E[R++]=B,E[R++]=A}}else{p=g.version;for(let b=0,S=0;b<v;b+=3){let R=b+0,A=b+1,P=b+2;E[S++]=R,E[S++]=A,E[S++]=A,E[S++]=P,E[S++]=P,E[S++]=R}}_.version=p;let M=s.get(m);M&&e.remove(M),s.set(m,_)}function d(m){let y=s.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&h(m)}else h(m);return s.get(m)}function f(){for(let m in r){let y=r[m].deref();y!==void 0&&c(y)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function SR(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,d){n.drawElements(i,d,s,h*o),t.update(d,i,1)}function l(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,s,h*o,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,f);let y=0;for(let g=0;g<f;g++)y+=d[g];t.update(y,i,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function MR(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function wR(n,e,t){let i=new WeakMap,r=new Rt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let R=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],x=0;f===!0&&(x=1),m===!0&&(x=2),y===!0&&(x=3);let _=a.attributes.position.count*x,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*E*4*h),b=new Xl(M,_,E,h);b.type=Ci,b.needsUpdate=!0;let S=x*4;for(let A=0;A<h;A++){let P=g[A],B=p[A],V=v[A],L=_*E*4*A;for(let q=0;q<P.count;q++){let U=q*S;f===!0&&(r.fromBufferAttribute(P,q),M[L+U+0]=r.x,M[L+U+1]=r.y,M[L+U+2]=r.z,M[L+U+3]=0),m===!0&&(r.fromBufferAttribute(B,q),M[L+U+4]=r.x,M[L+U+5]=r.y,M[L+U+6]=r.z,M[L+U+7]=0),y===!0&&(r.fromBufferAttribute(V,q),M[L+U+8]=r.x,M[L+U+9]=r.y,M[L+U+10]=r.z,M[L+U+11]=V.itemSize===4?r.w:1)}}d={count:h,texture:b,size:new me(_,E)},i.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function TR(n,e,t,i,r){let s=new WeakMap;function o(l){let u=r.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return d}function a(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}function RR(n,e,t,i,r,s){let o=new Nn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new bt;u.setAttribute("position",new Ge([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ge([0,2,0,0,2,0],2));let h=new Ch({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Fe(u,h),f=new Ai(-1,1,1,-1,0,1),m=null,y=null,g=!1,p,v=null,x=[],_=!1;this.setSize=function(E,M){o.setSize(E,M),a!==null&&a.setSize(E,M),c!==null&&c.setSize(E,M);for(let b=0;b<x.length;b++){let S=x[b];S.setSize&&S.setSize(E,M)}},this.setEffects=function(E){x=E,_=x.length>0&&x[0].isRenderPass===!0;let M=o.width,b=o.height;x.length>0&&a===null&&(a=new Nn(M,b,{type:or,depthBuffer:!1,stencilBuffer:!1}),c=new Nn(M,b,{type:or,depthBuffer:!1,stencilBuffer:!1}));let S=r===!0&&x.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new zr(M,b),s===!0&&(l.format=$r,l.type=bo)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<x.length;R++){let A=x[R];A.setSize&&A.setSize(M,b),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(E,M){if(g||E.toneMapping===vr&&x.length===0)return!1;if(v=M,M!==null){let b=M.width,S=M.height;(o.width!==b||o.height!==S)&&this.setSize(b,S)}return _===!1&&E.setRenderTarget(o),p=E.toneMapping,E.toneMapping=vr,!0},this.hasRenderPass=function(){return _},this.end=function(E,M){E.toneMapping=p,g=!0;let b=o,S=a;for(let R=0;R<x.length;R++){let A=x[R];A.enabled!==!1&&(A.render(E,S,b,M),A.needsSwap!==!1&&(b=S,S=S===a?c:a))}if(m!==E.outputColorSpace||y!==E.toneMapping){m=E.outputColorSpace,y=E.toneMapping,h.defines={},yt.getTransfer(m)===Ot&&(h.defines.SRGB_TRANSFER="");let R=AR[y];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,E.setRenderTarget(v),E.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}function Fa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Wy[r];if(s===void 0&&(s=new Float32Array(r),Wy[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function wn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Od(n,e){let t=Xy[e];t===void 0&&(t=new Int32Array(e),Xy[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function CR(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function IR(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;n.uniform2fv(this.addr,e),Tn(t,e)}}function PR(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wn(t,e))return;n.uniform3fv(this.addr,e),Tn(t,e)}}function LR(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;n.uniform4fv(this.addr,e),Tn(t,e)}}function NR(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(wn(t,i))return;$y.set(i),n.uniformMatrix2fv(this.addr,!1,$y),Tn(t,i)}}function DR(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(wn(t,i))return;Yy.set(i),n.uniformMatrix3fv(this.addr,!1,Yy),Tn(t,i)}}function OR(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(wn(t,i))return;qy.set(i),n.uniformMatrix4fv(this.addr,!1,qy),Tn(t,i)}}function UR(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function FR(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;n.uniform2iv(this.addr,e),Tn(t,e)}}function BR(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;n.uniform3iv(this.addr,e),Tn(t,e)}}function kR(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;n.uniform4iv(this.addr,e),Tn(t,e)}}function HR(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function zR(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;n.uniform2uiv(this.addr,e),Tn(t,e)}}function GR(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;n.uniform3uiv(this.addr,e),Tn(t,e)}}function VR(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;n.uniform4uiv(this.addr,e),Tn(t,e)}}function Ud(n){return n.version===0&&(n.compareFunction=$m,n.needsUpdate=!0),n}function WR(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Ud(d_):s=h_,t.setTexture2D(e||s,r)}function XR(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||m_,r)}function qR(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Ud(f_):s=g_,t.setTextureCube(e||s,r)}function YR(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||p_,r)}function $R(n){switch(n){case 5126:return CR;case 35664:return IR;case 35665:return PR;case 35666:return LR;case 35674:return NR;case 35675:return DR;case 35676:return OR;case 5124:case 35670:return UR;case 35667:case 35671:return FR;case 35668:case 35672:return BR;case 35669:case 35673:return kR;case 5125:return HR;case 36294:return zR;case 36295:return GR;case 36296:return VR;case 35678:case 36198:case 36298:case 36306:case 35682:return WR;case 35679:case 36299:case 36307:return XR;case 35680:case 36300:case 36308:case 36293:return qR;case 36289:case 36303:case 36311:case 36292:return YR}}function KR(n,e){n.uniform1fv(this.addr,e)}function ZR(n,e){let t=Fa(e,this.size,2);n.uniform2fv(this.addr,t)}function jR(n,e){let t=Fa(e,this.size,3);n.uniform3fv(this.addr,t)}function JR(n,e){let t=Fa(e,this.size,4);n.uniform4fv(this.addr,t)}function QR(n,e){let t=Fa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function e2(n,e){let t=Fa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function t2(n,e){let t=Fa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function n2(n,e){n.uniform1iv(this.addr,e)}function i2(n,e){n.uniform2iv(this.addr,e)}function r2(n,e){n.uniform3iv(this.addr,e)}function s2(n,e){n.uniform4iv(this.addr,e)}function o2(n,e){n.uniform1uiv(this.addr,e)}function a2(n,e){n.uniform2uiv(this.addr,e)}function l2(n,e){n.uniform3uiv(this.addr,e)}function c2(n,e){n.uniform4uiv(this.addr,e)}function u2(n,e,t){let i=this.cache,r=e.length,s=Od(t,r);wn(i,s)||(n.uniform1iv(this.addr,s),Tn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ud(d_):o=h_;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function h2(n,e,t){let i=this.cache,r=e.length,s=Od(t,r);wn(i,s)||(n.uniform1iv(this.addr,s),Tn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||m_,s[o])}function d2(n,e,t){let i=this.cache,r=e.length,s=Od(t,r);wn(i,s)||(n.uniform1iv(this.addr,s),Tn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ud(f_):o=g_;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function f2(n,e,t){let i=this.cache,r=e.length,s=Od(t,r);wn(i,s)||(n.uniform1iv(this.addr,s),Tn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||p_,s[o])}function p2(n){switch(n){case 5126:return KR;case 35664:return ZR;case 35665:return jR;case 35666:return JR;case 35674:return QR;case 35675:return e2;case 35676:return t2;case 5124:case 35670:return n2;case 35667:case 35671:return i2;case 35668:case 35672:return r2;case 35669:case 35673:return s2;case 5125:return o2;case 36294:return a2;case 36295:return l2;case 36296:return c2;case 35678:case 36198:case 36298:case 36306:case 35682:return u2;case 35679:case 36299:case 36307:return h2;case 35680:case 36300:case 36308:case 36293:return d2;case 36289:case 36303:case 36311:case 36292:return f2}}function Ky(n,e){n.seq.push(e),n.map[e.id]=e}function m2(n,e,t){let i=n.name,r=i.length;for(a0.lastIndex=0;;){let s=a0.exec(i),o=a0.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Ky(t,l===void 0?new c0(a,n,e):new u0(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new h0(a),Ky(t,h)),t=h}}}function Zy(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function v2(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function y2(n){yt._getMatrix(jy,yt.workingColorSpace,n);let e=`mat3( ${jy.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case Vl:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Jy(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+v2(n.getShaderSource(e),a)}else return s}function _2(n,e){let t=y2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function E2(n,e){let t=b2[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function S2(){yt.getLuminanceCoefficients(Ld);let n=Ld.x.toFixed(4),e=Ld.y.toFixed(4),t=Ld.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pc).join(`
`)}function w2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function T2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Pc(n){return n!==""}function Qy(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function e_(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function d0(n){return n.replace(A2,R2)}function R2(n,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return d0(t)}function t_(n){return n.replace(C2,I2)}function I2(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function n_(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function L2(n){return P2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function D2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":N2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function U2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":O2[n.combine]||"ENVMAP_BLENDING_NONE"}function F2(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=L2(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=D2(t),h=U2(t),d=M2(t),f=w2(s),m=r.createProgram(),y,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Pc).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Pc).join(`
`),g.length>0&&(g+=`
`)):(y=[n_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pc).join(`
`),g=[n_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vr?"#define TONE_MAPPING":"",t.toneMapping!==vr?xt.tonemapping_pars_fragment:"",t.toneMapping!==vr?E2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,_2("linearToOutputTexel",t.outputColorSpace),S2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pc).join(`
`)),o=d0(o),o=Qy(o,t),o=e_(o,t),a=d0(a),a=Qy(a,t),a=e_(a,t),o=t_(o),a=t_(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Zm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+y+o,x=p+g+a,_=Zy(r,r.VERTEX_SHADER,v),E=Zy(r,r.FRAGMENT_SHADER,x);r.attachShader(m,_),r.attachShader(m,E),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function M(A){if(n.debug.checkShaderErrors){let P=r.getProgramInfoLog(m)||"",B=r.getShaderInfoLog(_)||"",V=r.getShaderInfoLog(E)||"",L=P.trim(),q=B.trim(),U=V.trim(),O=!0,Z=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,_,E);else{let C=Jy(r,_,"vertex"),N=Jy(r,E,"fragment");rt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+C+`
`+N)}else L!==""?Xe("WebGLProgram: Program Info Log:",L):(q===""||U==="")&&(Z=!1);Z&&(A.diagnostics={runnable:O,programLog:L,vertexShader:{log:q,prefix:y},fragmentShader:{log:U,prefix:g}})}r.deleteShader(_),r.deleteShader(E),b=new Ua(r,m),S=T2(r,m)}let b;this.getUniforms=function(){return b===void 0&&M(this),b};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(m,g2)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=x2++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=E,this}function k2(n){return n===Ts||n===Ac||n===Rc}function H2(n,e,t,i,r,s){let o=new ql,a=new f0,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,R,A,P,B){let V=A.fog,L=P.geometry,q=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?A.environment:null,U=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,O=e.get(b.envMap||q,U),Z=d[b.type],C=i.precision;b.precision!==null&&(C=i.getMaxPrecision(b.precision),C!==b.precision&&Xe("WebGLProgram.getParameters:",b.precision,"not supported, using",C,"instead."));let N=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,k=N!==void 0?N.length:0,Y=0;L.morphAttributes.position!==void 0&&(Y=1),L.morphAttributes.normal!==void 0&&(Y=2),L.morphAttributes.color!==void 0&&(Y=3);let $,z,K,F;if(Z){let Ne=_r[Z];$=Ne.vertexShader,z=Ne.fragmentShader}else{$=b.vertexShader,z=b.fragmentShader;let Ne=a.getVertexShaderStage(b),Bt=a.getFragmentShaderStage(b);a.update(b,Ne,Bt),K=Ne.id,F=Bt.id}let Q=n.getRenderTarget(),J=n.state.buffers.depth.getReversed(),X=P.isInstancedMesh===!0,_e=P.isBatchedMesh===!0,ie=!!b.map,fe=!!b.matcap,se=!!O,j=se&&O.isPMREMTexture===!0,ue=!!b.aoMap,he=!!b.lightMap,ve=!!b.bumpMap&&b.wireframe===!1,xe=!!b.normalMap,We=!!b.displacementMap,Le=!!b.emissiveMap,et=!!b.metalnessMap,it=!!b.roughnessMap,St=b.anisotropy>0,G=b.clearcoat>0,$t=b.diffuseRoughness>0,st=b.dispersion>0,Ft=b.retroreflectivity>0,we=b.iridescence>0,Vt=b.sheen>0,Ke=b.transmission>0,je=St&&!!b.anisotropyMap,I=G&&!!b.clearcoatMap,w=G&&!!b.clearcoatNormalMap,te=G&&!!b.clearcoatRoughnessMap,ge=$t&&!!b.diffuseRoughnessMap,de=we&&!!b.iridescenceMap,Se=we&&!!b.iridescenceThicknessMap,Ie=Vt&&!!b.sheenColorMap,ae=Vt&&!!b.sheenRoughnessMap,le=!!b.specularMap,Te=!!b.specularColorMap,H=!!b.specularIntensityMap,ce=Ke&&!!b.transmissionMap,oe=Ke&&!!b.thicknessMap,Ae=!!b.gradientMap,be=!!b.alphaMap,Me=b.alphaTest>0,qe=!!b.alphaHash,mt=!!b.extensions,ye=vr;b.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ye=n.toneMapping);let Ze=j?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,ft={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:$,fragmentShader:z,defines:b.defines,customVertexShaderID:K,customFragmentShaderID:F,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:C,batching:_e,batchingColor:_e&&P._colorsTexture!==null,instancing:X,instancingColor:X&&P.instanceColor!==null,instancingMorph:X&&P.morphTexture!==null,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:ie,matcap:fe,envMap:se,envMapMode:se&&O.mapping,envMapPMREM:j,envMapMaxLod:j?Ze.length-1:null,envMapSize:j?Ze[0].width:null,aoMap:ue,lightMap:he,bumpMap:ve,normalMap:xe,displacementMap:We,emissiveMap:Le,normalMapObjectSpace:xe&&b.normalMapType===Ey,normalMapTangentSpace:xe&&b.normalMapType===Rd,packedNormalMap:xe&&b.normalMapType===Rd&&k2(b.normalMap.format),metalnessMap:et,roughnessMap:it,anisotropy:St,anisotropyMap:je,clearcoat:G,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:te,diffuseRoughness:$t,diffuseRoughnessMap:ge,dispersion:st,retroreflection:Ft,iridescence:we,iridescenceMap:de,iridescenceThicknessMap:Se,sheen:Vt,sheenColorMap:Ie,sheenRoughnessMap:ae,specularMap:le,specularColorMap:Te,specularIntensityMap:H,transmission:Ke,transmissionMap:ce,thicknessMap:oe,gradientMap:Ae,opaque:b.transparent===!1&&b.blending===ws&&b.alphaToCoverage===!1,alphaMap:be,alphaTest:Me,alphaHash:qe,combine:b.combine,mapUv:ie&&f(b.map.channel),aoMapUv:ue&&f(b.aoMap.channel),lightMapUv:he&&f(b.lightMap.channel),bumpMapUv:ve&&f(b.bumpMap.channel),normalMapUv:xe&&f(b.normalMap.channel),displacementMapUv:We&&f(b.displacementMap.channel),emissiveMapUv:Le&&f(b.emissiveMap.channel),metalnessMapUv:et&&f(b.metalnessMap.channel),roughnessMapUv:it&&f(b.roughnessMap.channel),anisotropyMapUv:je&&f(b.anisotropyMap.channel),clearcoatMapUv:I&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:de&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:ae&&f(b.sheenRoughnessMap.channel),specularMapUv:le&&f(b.specularMap.channel),specularColorMapUv:Te&&f(b.specularColorMap.channel),specularIntensityMapUv:H&&f(b.specularIntensityMap.channel),transmissionMapUv:ce&&f(b.transmissionMap.channel),thicknessMapUv:oe&&f(b.thicknessMap.channel),alphaMapUv:be&&f(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(xe||St),vertexNormals:!!L.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(ie||be),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||L.attributes.normal===void 0&&xe===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:J,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:Y,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:B.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ye,decodeVideoTexture:ie&&b.map.isVideoTexture===!0&&yt.getTransfer(b.map.colorSpace)===Ot,decodeVideoTextureEmissive:Le&&b.emissiveMap.isVideoTexture===!0&&yt.getTransfer(b.emissiveMap.colorSpace)===Ot,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Dt,flipSided:b.side===pn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:mt&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&b.extensions.multiDraw===!0||_e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function y(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)S.push(R),S.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(g(S,b),p(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function g(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function p(b,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function v(b){let S=d[b.type],R;if(S){let A=_r[S];R=Id.clone(A.uniforms)}else R=b.uniforms;return R}function x(b,S){let R=u.get(S);return R!==void 0?++R.usedTimes:(R=new F2(n,S,b,r),l.push(R),u.set(S,R)),R}function _(b){if(--b.usedTimes===0){let S=l.indexOf(b);l[S]=l[l.length-1],l.pop(),u.delete(b.cacheKey),b.destroy()}}function E(b){a.remove(b)}function M(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:v,acquireProgram:x,releaseProgram:_,releaseShaderCache:E,programs:l,dispose:M}}function z2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function G2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function i_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function r_(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,y,g,p){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:p},n[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=m,v.materialVariant=o(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=g,v.group=p),e++,v}function c(d,f,m,y,g,p,v){v.reversedDepth===!0&&(g=-g);let x=a(d,f,m,y,g,p);m.transmission>0?i.push(x):m.transparent===!0?r.push(x):t.push(x)}function l(d,f,m,y,g,p){let v=a(d,f,m,y,g,p);m.transmission>0?i.unshift(v):m.transparent===!0?r.unshift(v):t.unshift(v)}function u(d,f){t.length>1&&t.sort(d||G2),i.length>1&&i.sort(f||i_),r.length>1&&r.sort(f||i_)}function h(){for(let d=e,f=n.length;d<f;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:h,sort:u}}function V2(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new r_,n.set(i,[o])):r>=s.length?(o=new r_,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function W2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ee};break;case"SpotLight":t={position:new D,direction:new D,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function X2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function Y2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $2(n){let e=new W2,t=X2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let r=new D,s=new Ue,o=new Ue;function a(l){let u=0,h=0,d=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let f=0,m=0,y=0,g=0,p=0,v=0,x=0,_=0,E=0,M=0,b=0,S=0,R=0,A=0;l.sort(Y2);for(let B=0,V=l.length;B<V;B++){let L=l[B],q=L.color,U=L.intensity,O=L.distance,Z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ts?Z=L.shadow.map.texture:Z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=q.r*U,h+=q.g*U,d+=q.b*U;else if(L.isLightProbe){for(let C=0;C<9;C++)i.probe[C].addScaledVector(L.sh.coefficients[C],U);A++}else if(L.isSunLight){let C=e.get(L);if(C.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let N=L.shadow,k=t.get(L);k.shadowIntensity=N.intensity,k.shadowBias=N.bias,k.shadowNormalBias=N.normalBias,k.shadowRadius=N.radius,k.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),i.sunShadow[m]=k,i.sunShadowMap[m]=Z;let Y=N.getViewportCount();for(let $=0;$<Y;$++)i.sunShadowMatrix[y+$]=N.getMatrix($),i.sunShadowCascade[y+$]=N._cascadeData[$];y+=Y,m++}i.sun[f]=C,f++}else if(L.isDirectionalLight){let C=e.get(L);if(C.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let N=L.shadow,k=t.get(L);k.shadowIntensity=N.intensity,k.shadowBias=N.bias,k.shadowNormalBias=N.normalBias,k.shadowRadius=N.radius,k.shadowMapSize=N.mapSize,i.directionalShadow[g]=k,i.directionalShadowMap[g]=Z,i.directionalShadowMatrix[g]=L.shadow.matrix,E++}i.directional[g]=C,g++}else if(L.isSpotLight){let C=e.get(L);C.position.setFromMatrixPosition(L.matrixWorld),C.color.copy(q).multiplyScalar(U),C.distance=O,C.coneCos=Math.cos(L.angle),C.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),C.decay=L.decay,i.spot[v]=C;let N=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,N.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[v]=N.matrix,L.castShadow){let k=t.get(L);k.shadowIntensity=N.intensity,k.shadowBias=N.bias,k.shadowNormalBias=N.normalBias,k.shadowRadius=N.radius,k.shadowMapSize=N.mapSize,i.spotShadow[v]=k,i.spotShadowMap[v]=Z,b++}v++}else if(L.isRectAreaLight){let C=e.get(L);C.color.copy(q).multiplyScalar(U),C.halfWidth.set(L.width*.5,0,0),C.halfHeight.set(0,L.height*.5,0),i.rectArea[x]=C,x++}else if(L.isPointLight){let C=e.get(L);if(C.color.copy(L.color).multiplyScalar(L.intensity),C.distance=L.distance,C.decay=L.decay,L.castShadow){let N=L.shadow,k=t.get(L);k.shadowIntensity=N.intensity,k.shadowBias=N.bias,k.shadowNormalBias=N.normalBias,k.shadowRadius=N.radius,k.shadowMapSize=N.mapSize,k.shadowCameraNear=N.camera.near,k.shadowCameraFar=N.camera.far,i.pointShadow[p]=k,i.pointShadowMap[p]=Z,i.pointShadowMatrix[p]=L.shadow.matrix,M++}i.point[p]=C,p++}else if(L.isHemisphereLight){let C=e.get(L);C.skyColor.copy(L.color).multiplyScalar(U),C.groundColor.copy(L.groundColor).multiplyScalar(U),i.hemi[_]=C,_++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let P=i.hash;(P.sunLength!==f||P.directionalLength!==g||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==x||P.hemiLength!==_||P.numSunShadows!==m||P.numDirectionalShadows!==E||P.numPointShadows!==M||P.numSpotShadows!==b||P.numSpotMaps!==S||P.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=g,i.spot.length=v,i.rectArea.length=x,i.point.length=p,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,P.sunLength=f,P.directionalLength=g,P.pointLength=p,P.spotLength=v,P.rectAreaLength=x,P.hemiLength=_,P.numSunShadows=m,P.numDirectionalShadows=E,P.numPointShadows=M,P.numSpotShadows=b,P.numSpotMaps=S,P.numLightProbes=A,i.version=q2++)}function c(l,u){let h=0,d=0,f=0,m=0,y=0,g=0,p=u.matrixWorldInverse;for(let v=0,x=l.length;v<x;v++){let _=l[v];if(_.isSunLight){let E=i.sun[h];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),h++}else if(_.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),d++}else if(_.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),o.identity(),s.copy(_.matrixWorld),s.premultiply(p),o.extractRotation(s),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:i}}function s_(n){let e=new $2(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function c(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function K2(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new s_(n),e.set(r,[a])):s>=o.length?(a=new s_(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function e3(n,e,t){let i=new Ss,r=new me,s=new me,o=new Rt,a=new Ih,c=new Ph,l={},u=t.maxTextureSize,h={[xr]:pn,[pn]:xr,[Dt]:Dt},d=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Z2,fragmentShader:j2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new bt;m.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Fe(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ec;let p=this.type;this.render=function(M,b,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===ny&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ec);let R=n.getRenderTarget(),A=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),B=n.state;B.setBlending(xo),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let V=p!==this.type;V&&b.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(q=>q.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,q=M.length;L<q;L++){let U=M[L],O=U.shadow;if(O===void 0){Xe("WebGLShadowMap:",U,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let Z=O.getFrameExtents();r.multiply(Z),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Z.x),r.x=s.x*Z.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Z.y),r.y=s.y*Z.y,O.mapSize.y=s.y));let C=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=C,O.map===null||V===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Pa){if(U.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Nn(r.x,r.y,{format:Ts,type:or,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),O.map.texture.name=U.name+".shadowMap",O.map.depthTexture=new zr(r.x,r.y,Ci),O.map.depthTexture.name=U.name+".shadowMapDepth",O.map.depthTexture.format=Hr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Jt,O.map.depthTexture.magFilter=Jt}else U.isPointLight?(O.map=new Lc(r.x),O.map.depthTexture=new nc(r.x,sr)):(O.map=new Nn(r.x,r.y),O.map.depthTexture=new zr(r.x,r.y,sr)),O.map.depthTexture.name=U.name+".shadowMap",O.map.depthTexture.format=Hr,this.type===Ec?(O.map.depthTexture.compareFunction=C?Ym:qm,O.map.depthTexture.minFilter=Qt,O.map.depthTexture.magFilter=Qt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Jt,O.map.depthTexture.magFilter=Jt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);let N=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();U.isPointLight!==!0&&O.updateMatrices(U,S);let k=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let Y=0;Y<N;Y++){let $=O.getCamera(Y);if(U.isPointLight){let z=O.camera,K=O.matrix,F=U.distance||z.far;F!==z.far&&(z.far=F,z.updateProjectionMatrix()),Ic.setFromMatrixPosition(U.matrixWorld),z.position.copy(Ic),l0.copy(z.position),l0.add(J2[Y]),z.up.copy(Q2[Y]),z.lookAt(l0),z.updateMatrixWorld(),K.makeTranslation(-Ic.x,-Ic.y,-Ic.z),o_.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),O._frustum.setFromProjectionMatrix(o_,z.coordinateSystem,z.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,Y),n.clear();else{Y===0&&(n.setRenderTarget(O.map),n.clear());let z=O.getViewport(Y);o.set(s.x*z.x,s.y*z.y,s.x*z.z,s.y*z.w),B.viewport(o)}i=O.getFrustum(Y),_(b,S,$,U,k,this.type)}O.isPointLightShadow!==!0&&this.type===Pa&&v(O,S),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(R,A,P)};function v(M,b){let S=e.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Nn(r.x,r.y,{format:Ts,type:or}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(b,null,S,d,y,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(b,null,S,f,y,null)}function x(M,b,S,R){let A=null,P=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)A=P;else if(A=S.isPointLight===!0?c:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let B=A.uuid,V=b.uuid,L=l[B];L===void 0&&(L={},l[B]=L);let q=L[V];q===void 0&&(q=A.clone(),L[V]=q,b.addEventListener("dispose",E)),A=q}if(A.visible=b.visible,A.wireframe=b.wireframe,R===Pa?A.side=b.shadowSide!==null?b.shadowSide:b.side:A.side=b.shadowSide!==null?b.shadowSide:h[b.side],A.alphaMap=b.alphaMap,A.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,A.map=b.map,A.clipShadows=b.clipShadows,A.clippingPlanes=b.clippingPlanes,A.clipIntersection=b.clipIntersection,A.displacementMap=b.displacementMap,A.displacementScale=b.displacementScale,A.displacementBias=b.displacementBias,A.wireframeLinewidth=b.wireframeLinewidth,A.linewidth=b.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let B=n.properties.get(A);B.light=S}return A}function _(M,b,S,R,A,P){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===Pa)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let L=e.update(M),q=M.material;if(Array.isArray(q)){let U=L.groups;for(let O=0,Z=U.length;O<Z;O++){let C=U[O],N=q[C.materialIndex];if(N&&N.visible){let k=x(M,N,R,P);M.onBeforeShadow(n,M,b,S,L,k,C),n.renderBufferDirect(S,null,L,k,M,C),M.onAfterShadow(n,M,b,S,L,k,C)}}}else if(q.visible){let U=x(M,q,R,P);M.onBeforeShadow(n,M,b,S,L,U,null),n.renderBufferDirect(S,null,L,U,M,null),M.onAfterShadow(n,M,b,S,L,U,null)}}let V=M.children;for(let L=0,q=V.length;L<q;L++)_(V[L],b,S,R,A,P)}function E(M){M.target.removeEventListener("dispose",E);for(let S in l){let R=l[S],A=M.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function t3(n,e){function t(){let H=!1,ce=new Rt,oe=null,Ae=new Rt(0,0,0,0);return{setMask:function(be){oe!==be&&!H&&(n.colorMask(be,be,be,be),oe=be)},setLocked:function(be){H=be},setClear:function(be,Me,qe,mt,ye){ye===!0&&(be*=mt,Me*=mt,qe*=mt),ce.set(be,Me,qe,mt),Ae.equals(ce)===!1&&(n.clearColor(be,Me,qe,mt),Ae.copy(ce))},reset:function(){H=!1,oe=null,Ae.set(-1,0,0,0)}}}function i(){let H=!1,ce=!1,oe=null,Ae=null,be=null;return{setReversed:function(Me){if(ce!==Me){let qe=e.get("EXT_clip_control");Me?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),ce=Me;let mt=be;be=null,this.setClear(mt)}},getReversed:function(){return ce},setTest:function(Me){Me?J(n.DEPTH_TEST):X(n.DEPTH_TEST)},setMask:function(Me){oe!==Me&&!H&&(n.depthMask(Me),oe=Me)},setFunc:function(Me){if(ce&&(Me=Ly[Me]),Ae!==Me){switch(Me){case hh:n.depthFunc(n.NEVER);break;case dh:n.depthFunc(n.ALWAYS);break;case fh:n.depthFunc(n.LESS);break;case ha:n.depthFunc(n.LEQUAL);break;case ph:n.depthFunc(n.EQUAL);break;case mh:n.depthFunc(n.GEQUAL);break;case gh:n.depthFunc(n.GREATER);break;case xh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=Me}},setLocked:function(Me){H=Me},setClear:function(Me){be!==Me&&(be=Me,ce&&(Me=1-Me),n.clearDepth(Me))},reset:function(){H=!1,oe=null,Ae=null,be=null,ce=!1}}}function r(){let H=!1,ce=null,oe=null,Ae=null,be=null,Me=null,qe=null,mt=null,ye=null;return{setTest:function(Ze){H||(Ze?J(n.STENCIL_TEST):X(n.STENCIL_TEST))},setMask:function(Ze){ce!==Ze&&!H&&(n.stencilMask(Ze),ce=Ze)},setFunc:function(Ze,ft,Ne){(oe!==Ze||Ae!==ft||be!==Ne)&&(n.stencilFunc(Ze,ft,Ne),oe=Ze,Ae=ft,be=Ne)},setOp:function(Ze,ft,Ne){(Me!==Ze||qe!==ft||mt!==Ne)&&(n.stencilOp(Ze,ft,Ne),Me=Ze,qe=ft,mt=Ne)},setLocked:function(Ze){H=Ze},setClear:function(Ze){ye!==Ze&&(n.clearStencil(Ze),ye=Ze)},reset:function(){H=!1,ce=null,oe=null,Ae=null,be=null,Me=null,qe=null,mt=null,ye=null}}}let s=new t,o=new i,a=new r,c={},l=new WeakMap,u={},h={},d={},f=new WeakMap,m=[],y=null,g=!1,p=null,v=null,x=null,_=null,E=null,M=null,b=null,S=new Ee(0,0,0),R=0,A=!1,P=null,B=null,V=null,L=null,q=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Z=0,C=n.getParameter(n.VERSION);C.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(C)[1]),O=Z>=1):C.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),O=Z>=2);let N=null,k={},Y=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),z=new Rt().fromArray(Y),K=new Rt().fromArray($);function F(H,ce,oe,Ae){let be=new Uint8Array(4),Me=n.createTexture();n.bindTexture(H,Me),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qe=0;qe<oe;qe++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(ce+qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return Me}let Q={};Q[n.TEXTURE_2D]=F(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=F(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=F(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=F(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(ha),ve(!1),xe(wm),J(n.CULL_FACE),ue(xo);function J(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function X(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function _e(H,ce){return d[H]!==ce?(n.bindFramebuffer(H,ce),d[H]=ce,H===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ce),H===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function ie(H,ce){let oe=m,Ae=!1;if(H){oe=f.get(ce),oe===void 0&&(oe=[],f.set(ce,oe));let be=H.textures;if(oe.length!==be.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,qe=be.length;Me<qe;Me++)oe[Me]=n.COLOR_ATTACHMENT0+Me;oe.length=be.length,Ae=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(oe)}function fe(H){return y!==H?(n.useProgram(H),y=H,!0):!1}let se={[vo]:n.FUNC_ADD,[iy]:n.FUNC_SUBTRACT,[ry]:n.FUNC_REVERSE_SUBTRACT};se[Hh]=n.MIN,se[sy]=n.MAX;let j={[oy]:n.ZERO,[fi]:n.ONE,[ay]:n.SRC_COLOR,[Cm]:n.SRC_ALPHA,[dy]:n.SRC_ALPHA_SATURATE,[hy]:n.DST_COLOR,[cy]:n.DST_ALPHA,[ly]:n.ONE_MINUS_SRC_COLOR,[Ri]:n.ONE_MINUS_SRC_ALPHA,[zh]:n.ONE_MINUS_DST_COLOR,[uy]:n.ONE_MINUS_DST_ALPHA,[fy]:n.CONSTANT_COLOR,[py]:n.ONE_MINUS_CONSTANT_COLOR,[my]:n.CONSTANT_ALPHA,[gy]:n.ONE_MINUS_CONSTANT_ALPHA};function ue(H,ce,oe,Ae,be,Me,qe,mt,ye,Ze){if(H===xo){g===!0&&(X(n.BLEND),g=!1);return}if(g===!1&&(J(n.BLEND),g=!0),H!==ri){if(H!==p||Ze!==A){if((v!==vo||E!==vo)&&(n.blendEquation(n.FUNC_ADD),v=vo,E=vo),Ze)switch(H){case ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tm:n.blendFunc(n.ONE,n.ONE);break;case Am:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:rt("WebGLState: Invalid blending: ",H);break}else switch(H){case ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tm:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Am:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rm:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",H);break}x=null,_=null,M=null,b=null,S.set(0,0,0),R=0,p=H,A=Ze}return}be=be||ce,Me=Me||oe,qe=qe||Ae,(ce!==v||be!==E)&&(n.blendEquationSeparate(se[ce],se[be]),v=ce,E=be),(oe!==x||Ae!==_||Me!==M||qe!==b)&&(n.blendFuncSeparate(j[oe],j[Ae],j[Me],j[qe]),x=oe,_=Ae,M=Me,b=qe),(mt.equals(S)===!1||ye!==R)&&(n.blendColor(mt.r,mt.g,mt.b,ye),S.copy(mt),R=ye),p=H,A=!1}function he(H,ce){H.side===Dt?X(n.CULL_FACE):J(n.CULL_FACE);let oe=H.side===pn;ce&&(oe=!oe),ve(oe),H.blending===ws&&H.transparent===!1?ue(xo):ue(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);let Ae=H.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Le(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):X(n.SAMPLE_ALPHA_TO_COVERAGE)}function ve(H){P!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),P=H)}function xe(H){H!==ey?(J(n.CULL_FACE),H!==B&&(H===wm?n.cullFace(n.BACK):H===ty?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):X(n.CULL_FACE),B=H}function We(H){H!==V&&(O&&n.lineWidth(H),V=H)}function Le(H,ce,oe){H?(J(n.POLYGON_OFFSET_FILL),(L!==ce||q!==oe)&&(L=ce,q=oe,o.getReversed()&&(ce=-ce,oe=-oe),n.polygonOffset(ce,oe))):X(n.POLYGON_OFFSET_FILL)}function et(H){H?J(n.SCISSOR_TEST):X(n.SCISSOR_TEST)}function it(H){H===void 0&&(H=n.TEXTURE0+U-1),N!==H&&(n.activeTexture(H),N=H)}function St(H,ce,oe){oe===void 0&&(N===null?oe=n.TEXTURE0+U-1:oe=N);let Ae=k[oe];Ae===void 0&&(Ae={type:void 0,texture:void 0},k[oe]=Ae),(Ae.type!==H||Ae.texture!==ce)&&(N!==oe&&(n.activeTexture(oe),N=oe),n.bindTexture(H,ce||Q[H]),Ae.type=H,Ae.texture=ce)}function G(){let H=k[N];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function $t(){try{n.compressedTexImage2D(...arguments)}catch(H){rt("WebGLState:",H)}}function st(){try{n.compressedTexImage3D(...arguments)}catch(H){rt("WebGLState:",H)}}function Ft(){try{n.texSubImage2D(...arguments)}catch(H){rt("WebGLState:",H)}}function we(){try{n.texSubImage3D(...arguments)}catch(H){rt("WebGLState:",H)}}function Vt(){try{n.compressedTexSubImage2D(...arguments)}catch(H){rt("WebGLState:",H)}}function Ke(){try{n.compressedTexSubImage3D(...arguments)}catch(H){rt("WebGLState:",H)}}function je(){try{n.texStorage2D(...arguments)}catch(H){rt("WebGLState:",H)}}function I(){try{n.texStorage3D(...arguments)}catch(H){rt("WebGLState:",H)}}function w(){try{n.texImage2D(...arguments)}catch(H){rt("WebGLState:",H)}}function te(){try{n.texImage3D(...arguments)}catch(H){rt("WebGLState:",H)}}function ge(H){return h[H]!==void 0?h[H]:n.getParameter(H)}function de(H,ce){h[H]!==ce&&(n.pixelStorei(H,ce),h[H]=ce)}function Se(H){z.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),z.copy(H))}function Ie(H){K.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),K.copy(H))}function ae(H,ce){let oe=l.get(ce);oe===void 0&&(oe=new WeakMap,l.set(ce,oe));let Ae=oe.get(H);Ae===void 0&&(Ae=n.getUniformBlockIndex(ce,H.name),n.uniformBlockBinding(ce,Ae,Ae),oe.set(H,Ae))}function le(H,ce,oe){let be=l.get(ce).get(H);c[be]!==oe&&(n.bindBufferBase(n.UNIFORM_BUFFER,be,oe),c[be]=oe)}function Te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},N=null,k={},d={},c={},f=new WeakMap,m=[],y=null,g=!1,p=null,v=null,x=null,_=null,E=null,M=null,b=null,S=new Ee(0,0,0),R=0,A=!1,P=null,B=null,V=null,L=null,q=null,z.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:J,disable:X,bindFramebuffer:_e,drawBuffers:ie,useProgram:fe,setBlending:ue,setMaterial:he,setFlipSided:ve,setCullFace:xe,setLineWidth:We,setPolygonOffset:Le,setScissorTest:et,activeTexture:it,bindTexture:St,unbindTexture:G,compressedTexImage2D:$t,compressedTexImage3D:st,texImage2D:w,texImage3D:te,pixelStorei:de,getParameter:ge,updateUBOMapping:ae,uniformBlockBinding:le,texStorage2D:je,texStorage3D:I,texSubImage2D:Ft,texSubImage3D:we,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Ke,scissor:Se,viewport:Ie,reset:Te}}function n3(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new me,u=new WeakMap,h=new Set,d,f=new WeakMap,m=new Set,y=new FinalizationRegistry(I=>m.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,w){return g?new OffscreenCanvas(I,w):pa("canvas")}function v(I,w,te){let ge=1,de=je(I);if((de.width>te||de.height>te)&&(ge=te/Math.max(de.width,de.height)),ge<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Se=Math.floor(ge*de.width),Ie=Math.floor(ge*de.height);d===void 0&&(d=p(Se,Ie));let ae=w?p(Se,Ie):d;return ae.width=Se,ae.height=Ie,ae.getContext("2d").drawImage(I,0,0,Se,Ie),Xe("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Se+"x"+Ie+")."),ae}else return"data"in I&&Xe("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),I;return I}function x(I){return I.generateMipmaps}function _(I){n.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,w,te,ge,de,Se=!1){if(I!==null){if(n[I]!==void 0)return n[I];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ie;ge&&(Ie=e.get("EXT_texture_norm16"),Ie||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=w;if(w===n.RED&&(te===n.FLOAT&&(ae=n.R32F),te===n.HALF_FLOAT&&(ae=n.R16F),te===n.UNSIGNED_BYTE&&(ae=n.R8),te===n.UNSIGNED_SHORT&&Ie&&(ae=Ie.R16_EXT),te===n.SHORT&&Ie&&(ae=Ie.R16_SNORM_EXT)),w===n.RED_INTEGER&&(te===n.UNSIGNED_BYTE&&(ae=n.R8UI),te===n.UNSIGNED_SHORT&&(ae=n.R16UI),te===n.UNSIGNED_INT&&(ae=n.R32UI),te===n.BYTE&&(ae=n.R8I),te===n.SHORT&&(ae=n.R16I),te===n.INT&&(ae=n.R32I)),w===n.RG&&(te===n.FLOAT&&(ae=n.RG32F),te===n.HALF_FLOAT&&(ae=n.RG16F),te===n.UNSIGNED_BYTE&&(ae=n.RG8),te===n.UNSIGNED_SHORT&&Ie&&(ae=Ie.RG16_EXT),te===n.SHORT&&Ie&&(ae=Ie.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(te===n.UNSIGNED_BYTE&&(ae=n.RG8UI),te===n.UNSIGNED_SHORT&&(ae=n.RG16UI),te===n.UNSIGNED_INT&&(ae=n.RG32UI),te===n.BYTE&&(ae=n.RG8I),te===n.SHORT&&(ae=n.RG16I),te===n.INT&&(ae=n.RG32I)),w===n.RGB_INTEGER&&(te===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),te===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),te===n.UNSIGNED_INT&&(ae=n.RGB32UI),te===n.BYTE&&(ae=n.RGB8I),te===n.SHORT&&(ae=n.RGB16I),te===n.INT&&(ae=n.RGB32I)),w===n.RGBA_INTEGER&&(te===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),te===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),te===n.UNSIGNED_INT&&(ae=n.RGBA32UI),te===n.BYTE&&(ae=n.RGBA8I),te===n.SHORT&&(ae=n.RGBA16I),te===n.INT&&(ae=n.RGBA32I)),w===n.RGB&&(te===n.UNSIGNED_SHORT&&Ie&&(ae=Ie.RGB16_EXT),te===n.SHORT&&Ie&&(ae=Ie.RGB16_SNORM_EXT),te===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),te===n.UNSIGNED_INT_10F_11F_11F_REV&&(ae=n.R11F_G11F_B10F)),w===n.RGBA){let le=Se?Vl:yt.getTransfer(de);te===n.FLOAT&&(ae=n.RGBA32F),te===n.HALF_FLOAT&&(ae=n.RGBA16F),te===n.UNSIGNED_BYTE&&(ae=le===Ot?n.SRGB8_ALPHA8:n.RGBA8),te===n.UNSIGNED_SHORT&&Ie&&(ae=Ie.RGBA16_EXT),te===n.SHORT&&Ie&&(ae=Ie.RGBA16_SNORM_EXT),te===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),te===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function b(I,w){let te;return I?w===null||w===sr||w===bo?te=n.DEPTH24_STENCIL8:w===Ci?te=n.DEPTH32F_STENCIL8:w===Da&&(te=n.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===sr||w===bo?te=n.DEPTH_COMPONENT24:w===Ci?te=n.DEPTH_COMPONENT32F:w===Da&&(te=n.DEPTH_COMPONENT16),te}function S(I,w){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==Jt&&I.minFilter!==Qt?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function R(I){let w=new WeakRef(I);i.get(I).__ref=w,m.add(w),y.register(I,w,w)}function A(I){let w=i.get(I).__ref;w!==void 0&&(m.delete(w),y.unregister(w))}function P(I){V(I.target)}function B(I){L(I.target)}function V(I){I.removeEventListener("dispose",P),A(I),U(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function L(I){I.removeEventListener("dispose",B),A(I),Z(I)}function q(){for(let I of m){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):V(w))}m.clear(),h.clear()}function U(I){let w=i.get(I);if(w.__webglInit===void 0)return;let te=I.source,ge=f.get(te);if(ge){let de=ge[w.__cacheKey];de.usedTimes--,de.usedTimes===0&&O(I),Object.keys(ge).length===0&&f.delete(te)}i.remove(I)}function O(I){let w=i.get(I);n.deleteTexture(w.__webglTexture);let te=I.source,ge=f.get(te);delete ge[w.__cacheKey],o.memory.textures--}function Z(I){let w=i.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let te=I.depthTexture;if(te&&te.renderTarget===I&&V(te),I.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(w.__webglFramebuffer[de]))for(let Se=0;Se<w.__webglFramebuffer[de].length;Se++)n.deleteFramebuffer(w.__webglFramebuffer[de][Se]);else n.deleteFramebuffer(w.__webglFramebuffer[de]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[de])}else{if(Array.isArray(w.__webglFramebuffer))for(let de=0;de<w.__webglFramebuffer.length;de++)n.deleteFramebuffer(w.__webglFramebuffer[de]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let de=0;de<w.__webglColorRenderbuffer.length;de++)w.__webglColorRenderbuffer[de]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[de]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ge=I.textures;for(let de=0,Se=ge.length;de<Se;de++){let Ie=i.get(ge[de]);Ie.__webglTexture&&(n.deleteTexture(Ie.__webglTexture),o.memory.textures--),i.remove(ge[de])}i.remove(I)}let C=0;function N(){C=0}function k(){return C}function Y(I){C=I}function $(){let I=C;return I>=r.maxTextures&&Xe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),C+=1,I}function z(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function K(I,w){let te=i.get(I);if(I.isVideoTexture&&Vt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&te.__version!==I.version){let ge=I.image;if(ge===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{he(te,I,w);return}}else I.isExternalTexture&&(te.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,te.__webglTexture,n.TEXTURE0+w)}function F(I,w){let te=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&te.__version!==I.version){he(te,I,w);return}else I.isExternalTexture&&(te.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,te.__webglTexture,n.TEXTURE0+w)}function Q(I,w){let te=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&te.__version!==I.version){he(te,I,w);return}t.bindTexture(n.TEXTURE_3D,te.__webglTexture,n.TEXTURE0+w)}function J(I,w){let te=i.get(I);if(I.version>0&&te.__version!==I.version){ve(te,I,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture,n.TEXTURE0+w)}let X={[zi]:n.REPEAT,[ki]:n.CLAMP_TO_EDGE,[da]:n.MIRRORED_REPEAT},_e={[Jt]:n.NEAREST,[Wh]:n.NEAREST_MIPMAP_NEAREST,[_o]:n.NEAREST_MIPMAP_LINEAR,[Qt]:n.LINEAR,[Na]:n.LINEAR_MIPMAP_NEAREST,[Yn]:n.LINEAR_MIPMAP_LINEAR},ie={[My]:n.NEVER,[$m]:n.ALWAYS,[wy]:n.LESS,[qm]:n.LEQUAL,[Ty]:n.EQUAL,[Ym]:n.GEQUAL,[Ay]:n.GREATER,[Ry]:n.NOTEQUAL};function fe(I,w){if(w.type===Ci&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Qt||w.magFilter===Na||w.magFilter===_o||w.magFilter===Yn||w.minFilter===Qt||w.minFilter===Na||w.minFilter===_o||w.minFilter===Yn)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,X[w.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,X[w.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,X[w.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,_e[w.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,_e[w.minFilter]),w.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ie[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Jt||w.minFilter!==_o&&w.minFilter!==Yn||w.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function se(I,w){let te=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",P),R(w));let ge=w.source,de=f.get(ge);de===void 0&&(de={},f.set(ge,de));let Se=z(w);if(Se!==I.__cacheKey){de[Se]===void 0&&(de[Se]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,te=!0),de[Se].usedTimes++;let Ie=de[I.__cacheKey];Ie!==void 0&&(de[I.__cacheKey].usedTimes--,Ie.usedTimes===0&&O(w)),I.__cacheKey=Se,I.__webglTexture=de[Se].texture}return te}function j(I,w,te){return Math.floor(Math.floor(I/te)/w)}function ue(I,w,te,ge){let Se=I.updateRanges;if(Se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,te,ge,w.data);else{Se.sort((H,ce)=>H.start-ce.start);let Ie=0;for(let H=1;H<Se.length;H++){let ce=Se[Ie],oe=Se[H],Ae=ce.start+ce.count,be=j(oe.start,w.width,4),Me=j(ce.start,w.width,4);oe.start<=Ae+1&&be===Me&&j(oe.start+oe.count-1,w.width,4)===be?ce.count=Math.max(ce.count,oe.start+oe.count-ce.start):(++Ie,Se[Ie]=oe)}Se.length=Ie+1;let ae=t.getParameter(n.UNPACK_ROW_LENGTH),le=t.getParameter(n.UNPACK_SKIP_PIXELS),Te=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let H=0,ce=Se.length;H<ce;H++){let oe=Se[H],Ae=Math.floor(oe.start/4),be=Math.ceil(oe.count/4),Me=Ae%w.width,qe=Math.floor(Ae/w.width),mt=be,ye=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(n.UNPACK_SKIP_ROWS,qe),t.texSubImage2D(n.TEXTURE_2D,0,Me,qe,mt,ye,te,ge,w.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ae),t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te)}}function he(I,w,te){let ge=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ge=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ge=n.TEXTURE_3D);let de=se(I,w),Se=w.source;t.bindTexture(ge,I.__webglTexture,n.TEXTURE0+te);let Ie=i.get(Se);if(Se.version!==Ie.__version||de===!0){if(t.activeTexture(n.TEXTURE0+te),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ye=yt.getPrimaries(yt.workingColorSpace),Ze=w.colorSpace===kt?null:yt.getPrimaries(w.colorSpace),ft=w.colorSpace===kt||ye===Ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let le=v(w.image,!1,r.maxTextureSize);le=Ke(w,le);let Te=s.convert(w.format,w.colorSpace),H=s.convert(w.type),ce=M(w.internalFormat,Te,H,w.normalized,w.colorSpace,w.isVideoTexture);fe(ge,w);let oe,Ae=w.mipmaps,be=w.isVideoTexture!==!0,Me=Ie.__version===void 0||de===!0,qe=Se.dataReady,mt=S(w,le);if(w.isDepthTexture)ce=b(w.format===$r,w.type),Me&&(be?t.texStorage2D(n.TEXTURE_2D,1,ce,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,ce,le.width,le.height,0,Te,H,null));else if(w.isDataTexture)if(Ae.length>0){be&&Me&&t.texStorage2D(n.TEXTURE_2D,mt,ce,Ae[0].width,Ae[0].height);for(let ye=0,Ze=Ae.length;ye<Ze;ye++)oe=Ae[ye],be?qe&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,oe.width,oe.height,Te,H,oe.data):t.texImage2D(n.TEXTURE_2D,ye,ce,oe.width,oe.height,0,Te,H,oe.data);w.generateMipmaps=!1}else be?(Me&&t.texStorage2D(n.TEXTURE_2D,mt,ce,le.width,le.height),qe&&ue(w,le,Te,H)):t.texImage2D(n.TEXTURE_2D,0,ce,le.width,le.height,0,Te,H,le.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){be&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,mt,ce,Ae[0].width,Ae[0].height,le.depth);for(let ye=0,Ze=Ae.length;ye<Ze;ye++)if(oe=Ae[ye],w.format!==Gi)if(Te!==null)if(be){if(qe)if(w.layerUpdates.size>0){let ft=s0(oe.width,oe.height,w.format,w.type);for(let Ne of w.layerUpdates){let Bt=oe.data.subarray(Ne*ft/oe.data.BYTES_PER_ELEMENT,(Ne+1)*ft/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,Ne,oe.width,oe.height,1,Te,Bt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,0,oe.width,oe.height,le.depth,Te,oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ye,ce,oe.width,oe.height,le.depth,0,oe.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?qe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,0,oe.width,oe.height,le.depth,Te,H,oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ye,ce,oe.width,oe.height,le.depth,0,Te,H,oe.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{be&&Me&&t.texStorage2D(n.TEXTURE_2D,mt,ce,Ae[0].width,Ae[0].height);for(let ye=0,Ze=Ae.length;ye<Ze;ye++)oe=Ae[ye],w.format!==Gi?Te!==null?be?qe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ye,0,0,oe.width,oe.height,Te,oe.data):t.compressedTexImage2D(n.TEXTURE_2D,ye,ce,oe.width,oe.height,0,oe.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?qe&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,oe.width,oe.height,Te,H,oe.data):t.texImage2D(n.TEXTURE_2D,ye,ce,oe.width,oe.height,0,Te,H,oe.data)}else if(w.isDataArrayTexture)if(be){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,mt,ce,le.width,le.height,le.depth),qe)if(w.layerUpdates.size>0){let ye=s0(le.width,le.height,w.format,w.type);for(let Ze of w.layerUpdates){let ft=le.data.subarray(Ze*ye/le.data.BYTES_PER_ELEMENT,(Ze+1)*ye/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ze,le.width,le.height,1,Te,H,ft)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Te,H,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ce,le.width,le.height,le.depth,0,Te,H,le.data);else if(w.isData3DTexture)be?(Me&&t.texStorage3D(n.TEXTURE_3D,mt,ce,le.width,le.height,le.depth),qe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Te,H,le.data)):t.texImage3D(n.TEXTURE_3D,0,ce,le.width,le.height,le.depth,0,Te,H,le.data);else if(w.isFramebufferTexture){if(Me)if(be)t.texStorage2D(n.TEXTURE_2D,mt,ce,le.width,le.height);else{let ye=le.width,Ze=le.height;for(let ft=0;ft<mt;ft++)t.texImage2D(n.TEXTURE_2D,ft,ce,ye,Ze,0,Te,H,null),ye>>=1,Ze>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){let ye=n.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),le.parentNode!==ye){ye.appendChild(le),h.add(w),ye.onpaint=Ze=>{let ft=Ze.changedElements;for(let Ne of h)ft.includes(Ne.image)&&(Ne.needsUpdate=!0)},ye.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,le);else{let ft=n.RGBA,Ne=n.RGBA,Bt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ft,Ne,Bt,le)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(be&&Me){let ye=je(Ae[0]);t.texStorage2D(n.TEXTURE_2D,mt,ce,ye.width,ye.height)}for(let ye=0,Ze=Ae.length;ye<Ze;ye++)oe=Ae[ye],be?qe&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,Te,H,oe):t.texImage2D(n.TEXTURE_2D,ye,ce,Te,H,oe);w.generateMipmaps=!1}else if(be){if(Me){let ye=je(le);t.texStorage2D(n.TEXTURE_2D,mt,ce,ye.width,ye.height)}qe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,H,le)}else t.texImage2D(n.TEXTURE_2D,0,ce,Te,H,le);x(w)&&w.mipmapsAutoUpdate===!0&&_(ge),Ie.__version=Se.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ve(I,w,te){if(w.image.length!==6)return;let ge=se(I,w),de=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+te);let Se=i.get(de);if(de.version!==Se.__version||ge===!0){t.activeTexture(n.TEXTURE0+te);let Ie=yt.getPrimaries(yt.workingColorSpace),ae=w.colorSpace===kt?null:yt.getPrimaries(w.colorSpace),le=w.colorSpace===kt||Ie===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Te=w.isCompressedTexture||w.image[0].isCompressedTexture,H=w.image[0]&&w.image[0].isDataTexture,ce=[];for(let Ne=0;Ne<6;Ne++)!Te&&!H?ce[Ne]=v(w.image[Ne],!0,r.maxCubemapSize):ce[Ne]=H?w.image[Ne].image:w.image[Ne],ce[Ne]=Ke(w,ce[Ne]);let oe=ce[0],Ae=s.convert(w.format,w.colorSpace),be=s.convert(w.type),Me=M(w.internalFormat,Ae,be,w.normalized,w.colorSpace),qe=w.isVideoTexture!==!0,mt=Se.__version===void 0||ge===!0,ye=de.dataReady,Ze=S(w,oe);fe(n.TEXTURE_CUBE_MAP,w);let ft;if(w.isDepthTexture){if(Me=b(w.format===$r,w.type),mt)if(qe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Me,oe.width,oe.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Me,oe.width,oe.height,0,Ae,be,null)}else if(Te){qe&&mt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,Me,oe.width,oe.height);for(let Ne=0;Ne<6;Ne++){ft=ce[Ne].mipmaps;for(let Bt=0;Bt<ft.length;Bt++){let An=ft[Bt];w.format!==Gi?Ae!==null?qe?ye&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt,0,0,An.width,An.height,Ae,An.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt,Me,An.width,An.height,0,An.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt,0,0,An.width,An.height,Ae,be,An.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt,Me,An.width,An.height,0,Ae,be,An.data)}}}else{if(ft=w.mipmaps,qe&&mt){ft.length>0&&Ze++;let Ne=je(ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,Me,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(H){qe?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,ce[Ne].width,ce[Ne].height,Ae,be,ce[Ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Me,ce[Ne].width,ce[Ne].height,0,Ae,be,ce[Ne].data);for(let Bt=0;Bt<ft.length;Bt++){let ns=ft[Bt].image[Ne].image;qe?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt+1,0,0,ns.width,ns.height,Ae,be,ns.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt+1,Me,ns.width,ns.height,0,Ae,be,ns.data)}}else{qe?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Ae,be,ce[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Me,Ae,be,ce[Ne]);for(let Bt=0;Bt<ft.length;Bt++){let An=ft[Bt];qe?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt+1,0,0,Ae,be,An.image[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt+1,Me,Ae,be,An.image[Ne])}}}x(w)&&w.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Se.__version=de.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function xe(I,w,te,ge,de,Se){let Ie=s.convert(te.format,te.colorSpace),ae=s.convert(te.type),le=M(te.internalFormat,Ie,ae,te.normalized,te.colorSpace),Te=i.get(w),H=i.get(te);if(H.__renderTarget=w,!Te.__hasExternalTextures){let ce=Math.max(1,w.width>>Se),oe=Math.max(1,w.height>>Se);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,Se,le,ce,oe,w.depth,0,Ie,ae,null):t.texImage2D(de,Se,le,ce,oe,0,Ie,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),we(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,de,H.__webglTexture,0,Ft(w)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ge,de,H.__webglTexture,Se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(I,w,te){if(n.bindRenderbuffer(n.RENDERBUFFER,I),w.depthBuffer){let ge=w.depthTexture,de=ge&&ge.isDepthTexture?ge.type:null,Se=b(w.stencilBuffer,de),Ie=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;we(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft(w),Se,w.width,w.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft(w),Se,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Se,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,I)}else{let ge=w.textures;for(let de=0;de<ge.length;de++){let Se=ge[de],Ie=s.convert(Se.format,Se.colorSpace),ae=s.convert(Se.type),le=M(Se.internalFormat,Ie,ae,Se.normalized,Se.colorSpace);we(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft(w),le,w.width,w.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft(w),le,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,le,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Le(I,w,te){let ge=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=i.get(w.depthTexture);de.__renderTarget=w;let Se=ge?w.depthTexture.image[0]:w.depthTexture.image;(!de.__webglTexture||Se.width!==w.width||Se.height!==w.height)&&(Se.width=w.width,Se.height=w.height,w.depthTexture.needsUpdate=!0),ge?J(w.depthTexture,0):K(w.depthTexture,0);let Ie=de.__webglTexture,ae=Ft(w),le=ge?n.TEXTURE_CUBE_MAP_POSITIVE_X+te:n.TEXTURE_2D,Te=w.depthTexture.format===$r?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Hr)we(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,le,Ie,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,Te,le,Ie,0);else if(w.depthTexture.format===$r)we(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,le,Ie,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,Te,le,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(I){let w=i.get(I),te=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let ge=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ge){let de=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ge.removeEventListener("dispose",de)};ge.addEventListener("dispose",de),w.__depthDisposeCallback=de}w.__boundDepthTexture=ge}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(te)for(let ge=0;ge<6;ge++)Le(w.__webglFramebuffer[ge],I,ge);else I.texture.mipmaps.length>0?Le(w.__webglFramebuffer[0],I,0):Le(w.__webglFramebuffer,I,0);else if(te){w.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ge]),w.__webglDepthbuffer[ge]===void 0)w.__webglDepthbuffer[ge]=n.createRenderbuffer(),We(w.__webglDepthbuffer[ge],I,!1);else{let de=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=w.__webglDepthbuffer[ge];n.bindRenderbuffer(n.RENDERBUFFER,Se),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,Se)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),We(w.__webglDepthbuffer,I,!1);else{let de=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Se),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,Se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(I,w,te){let ge=i.get(I);w!==void 0&&xe(ge.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),te!==void 0&&et(I)}function St(I){let w=I.texture,te=i.get(I),ge=i.get(w);I.addEventListener("dispose",B),R(I);let de=I.textures,Se=I.isWebGLCubeRenderTarget===!0,Ie=de.length>1;if(Ie||(ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture()),ge.__version=w.version,o.memory.textures++),Se){te.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(w.mipmaps.length>0){te.__webglFramebuffer[ae]=[];for(let le=0;le<w.mipmaps.length;le++)te.__webglFramebuffer[ae][le]=n.createFramebuffer()}else te.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(w.mipmaps.length>0){te.__webglFramebuffer=[];for(let ae=0;ae<w.mipmaps.length;ae++)te.__webglFramebuffer[ae]=n.createFramebuffer()}else te.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let ae=0,le=de.length;ae<le;ae++){let Te=i.get(de[ae]);Te.__webglTexture===void 0&&(Te.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&we(I)===!1){te.__webglMultisampledFramebuffer=n.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let ae=0;ae<de.length;ae++){let le=de[ae];te.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,te.__webglColorRenderbuffer[ae]);let Te=s.convert(le.format,le.colorSpace),H=s.convert(le.type),ce=M(le.internalFormat,Te,H,le.normalized,le.colorSpace,I.isXRRenderTarget===!0),oe=Ft(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,ce,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,te.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(te.__webglDepthRenderbuffer=n.createRenderbuffer(),We(te.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Se){t.bindTexture(n.TEXTURE_CUBE_MAP,ge.__webglTexture),fe(n.TEXTURE_CUBE_MAP,w);for(let ae=0;ae<6;ae++)if(w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)xe(te.__webglFramebuffer[ae][le],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,le);else xe(te.__webglFramebuffer[ae],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);x(w)?_(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let ae=0,le=de.length;ae<le;ae++){let Te=de[ae],H=i.get(Te),ce=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ce=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,H.__webglTexture),fe(ce,Te),xe(te.__webglFramebuffer,I,Te,n.COLOR_ATTACHMENT0+ae,ce,0),x(Te)&&_(ce)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ae=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,ge.__webglTexture),fe(ae,w),w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)xe(te.__webglFramebuffer[le],I,w,n.COLOR_ATTACHMENT0,ae,le);else xe(te.__webglFramebuffer,I,w,n.COLOR_ATTACHMENT0,ae,0);x(w)?_(ae):w.mipmaps.length>0&&n.texParameteri(ae,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&et(I)}function G(I){let w=I.textures;for(let te=0,ge=w.length;te<ge;te++){let de=w[te];if(x(de)&&de.mipmapsAutoUpdate===!0){let Se=E(I),Ie=i.get(de).__webglTexture;t.bindTexture(Se,Ie),_(Se),t.unbindTexture()}}}let $t=[];function st(I){if(I.samples>0){if(we(I)===!1){let w=I.textures,te=I.width,ge=I.height,de=n.COLOR_BUFFER_BIT,Se=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(I),ae=w.length>1;if(ae)for(let Te=0;Te<w.length;Te++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Te=0;Te<w.length;Te++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Te]);let H=i.get(w[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,H,0)}n.blitFramebuffer(0,0,te,ge,0,0,te,ge,de,n.NEAREST),c===!0&&($t.length=0,$t.push(n.COLOR_ATTACHMENT0+Te),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&$t.push(Se),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$t))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let Te=0;Te<w.length;Te++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Te]);let H=i.get(w[Te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,H,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let w=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Ft(I){return Math.min(r.maxSamples,I.samples)}function we(I){let w=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Vt(I){let w=o.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function Ke(I,w){let te=I.colorSpace,ge=I.format,de=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||te!==rn&&te!==kt&&(yt.getTransfer(te)===Ot?(ge!==Gi||de!==pi)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",te)),w}function je(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=$,this.resetTextureUnits=N,this.getTextureUnits=k,this.setTextureUnits=Y,this.setTexture2D=K,this.setTexture2DArray=F,this.setTexture3D=Q,this.setTextureCube=J,this.rebindTextures=it,this.setupRenderTarget=St,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=we,this.dispose=q}function i3(n,e){function t(i,r=kt){let s,o=yt.getTransfer(r);if(i===pi)return n.UNSIGNED_BYTE;if(i===qh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===km)return n.BYTE;if(i===Hm)return n.SHORT;if(i===Da)return n.UNSIGNED_SHORT;if(i===Xh)return n.INT;if(i===sr)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===or)return n.HALF_FLOAT;if(i===Vm)return n.ALPHA;if(i===Wm)return n.RGB;if(i===Gi)return n.RGBA;if(i===Hr)return n.DEPTH_COMPONENT;if(i===$r)return n.DEPTH_STENCIL;if(i===$h)return n.RED;if(i===Kh)return n.RED_INTEGER;if(i===Ts)return n.RG;if(i===Zh)return n.RG_INTEGER;if(i===jh)return n.RGBA_INTEGER;if(i===Sc||i===Mc||i===wc||i===Tc)if(o===Ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Sc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Tc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Sc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Tc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jh||i===Qh||i===ed||i===td)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Jh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ed)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===td)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nd||i===id||i===rd||i===sd||i===od||i===Ac||i===ad)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===nd||i===id)return o===Ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===rd)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===sd)return s.COMPRESSED_R11_EAC;if(i===od)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ac)return s.COMPRESSED_RG11_EAC;if(i===ad)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ld||i===cd||i===ud||i===hd||i===dd||i===fd||i===pd||i===md||i===gd||i===xd||i===vd||i===yd||i===_d||i===bd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ld)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cd)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ud)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hd)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dd)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fd)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pd)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===md)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gd)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xd)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vd)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yd)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_d)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bd)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ed||i===Sd||i===Md)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ed)return o===Ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Md)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wd||i===Td||i===Rc||i===Ad)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===wd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Td)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Rc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ad)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function a3(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,n0(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,v,x,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(g,p):p.isMeshLambertMaterial?(s(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),y(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,v,x):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===pn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===pn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),x=v.envMap,_=v.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(o3.makeRotationFromEuler(_)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(x_),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function l3(n,e,t,i){let r={},s={};function o(v,x){let _=x.program;i.uniformBlockBinding(v,_,r[v.id])}function a(v,x){let _=r[v.id];_===void 0&&(m(v),_=c(v),r[v.id]=_,v.addEventListener("dispose",g));let E=x.program;i.updateUBOMapping(v,E);let M=e.render.frame;s[v.id]!==M&&(l(v),s[v.id]=M)}function c(v){let x=n.createBuffer(),_=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,_,E),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function l(v){let x=r[v.id],_=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let M=0,b=_.length;M<b;M++){let S=_[M];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)u(S[R],M,R,E);else u(S,M,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,x,_,E){if(d(v,x,_,E)===!0){let M=v.__offset,b=v.value;if(Array.isArray(b)){let S=0;for(let R=0;R<b.length;R++){let A=b[R],P=y(A,!0);h(A,v.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(b,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function h(v,x,_){typeof v=="number"||typeof v=="boolean"?x[_]=v:v.isMatrix3?(x[_]=v.elements[0],x[_+1]=v.elements[1],x[_+2]=v.elements[2],x[_+3]=0,x[_+4]=v.elements[3],x[_+5]=v.elements[4],x[_+6]=v.elements[5],x[_+7]=0,x[_+8]=v.elements[6],x[_+9]=v.elements[7],x[_+10]=v.elements[8],x[_+11]=0):ArrayBuffer.isView(v)?x.set(v.subarray(0,x.length-_),_):v.toArray(x,_)}function d(v,x,_,E){let M=v.value,b=x+"_"+_;if(Array.isArray(M)){E[b]===void 0&&(E[b]=[]);let S=E[b],R=!1;for(let A=0;A<M.length;A++)f(M[A],S,A)===!0&&(R=!0);return R}return f(M,E,b)}function f(v,x,_){if(x[_]===void 0)return typeof v=="number"||typeof v=="boolean"?x[_]=v:ArrayBuffer.isView(v)?x[_]=v.slice():x[_]=v.clone(),!0;{let E=x[_];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return x[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){let x=v.uniforms,_=0,E=16;for(let b=0,S=x.length;b<S;b++){let R=Array.isArray(x[b])?x[b]:[x[b]];for(let A=0,P=R.length;A<P;A++){let B=R[A],V=Array.isArray(B.value)?B.value:[B.value],L=Array.isArray(x[b])||Array.isArray(B.value),q=_;for(let O=0,Z=V.length;O<Z;O++){let C=V[O],N=y(C,L),k=_%E,Y=k%N.boundary,$=k+Y;_+=Y,$!==0&&E-$<N.storage&&(_+=E-$),O===0&&(q=_),_+=N.storage}let U=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new U((_-q)/Float32Array.BYTES_PER_ELEMENT),B.__offset=q}}let M=_%E;return M>0&&(_+=E-M),v.__size=_,v.__cache={},this}function y(v,x){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",v),x===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(v){let x=v.target;x.removeEventListener("dispose",g),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(let v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:p}}function u3(){return yr===null&&(yr=new Es(c3,16,16,Ts,or),yr.name="DFG_LUT",yr.minFilter=Qt,yr.magFilter=Qt,yr.wrapS=ki,yr.wrapT=ki,yr.generateMipmaps=!1,yr.needsUpdate=!0),yr}var Aw,Rw,Cw,Iw,Pw,Lw,Nw,Dw,Ow,Uw,Fw,Bw,kw,Hw,zw,Gw,Vw,Ww,Xw,qw,Yw,$w,Kw,Zw,jw,Jw,Qw,eT,tT,nT,iT,rT,sT,oT,aT,lT,cT,uT,hT,dT,fT,pT,mT,gT,xT,vT,yT,_T,bT,ET,ST,MT,wT,TT,AT,RT,CT,IT,PT,LT,NT,DT,OT,UT,FT,BT,kT,HT,zT,GT,VT,WT,XT,qT,YT,$T,KT,ZT,jT,JT,QT,eA,tA,nA,iA,rA,sA,oA,aA,lA,cA,uA,hA,dA,fA,pA,mA,gA,xA,vA,yA,_A,bA,EA,SA,MA,wA,TA,AA,RA,CA,IA,PA,LA,NA,DA,OA,UA,FA,BA,kA,HA,zA,GA,VA,WA,XA,qA,YA,$A,KA,ZA,jA,JA,QA,eR,tR,nR,iR,rR,sR,xt,De,_r,Pd,oR,l_,Lc,Hy,dR,fR,c_,u_,pR,mR,gR,Nd,AR,h_,d_,f_,p_,m_,g_,Wy,Xy,qy,Yy,$y,c0,u0,h0,a0,Ua,g2,x2,jy,b2,Ld,A2,C2,P2,N2,O2,B2,f0,p0,q2,Z2,j2,J2,Q2,o_,Ic,l0,r3,s3,m0,g0,o3,x_,c3,yr,Dd,ut=lt(()=>{o0();o0();Aw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rw=`#ifdef USE_ALPHAHASH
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
#endif`,Cw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Iw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nw=`#ifdef USE_AOMAP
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
#endif`,Dw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ow=`#ifdef USE_BATCHING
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
#endif`,Uw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kw=`float G_BlinnPhong_Implicit( ) {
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
} `,Hw=`#ifdef USE_IRIDESCENCE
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
#endif`,zw=`#ifdef USE_BUMPMAP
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
#endif`,Gw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ww=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$w=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zw=`#define PI 3.141592653589793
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
} `,jw=`vec3 transformedNormal = objectNormal;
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
#endif`,Jw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nT="gl_FragColor = linearToOutputTexel( gl_FragColor );",iT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rT=`#ifdef USE_ENVMAP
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
#endif`,sT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,oT=`#ifdef USE_ENVMAP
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
#endif`,aT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lT=`#ifdef USE_ENVMAP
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
#endif`,cT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fT=`#ifdef USE_GRADIENTMAP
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
}`,pT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vT=`#ifdef USE_ENVMAP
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
#endif`,yT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_T=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ET=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ST=`PhysicalMaterial material;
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
#endif`,MT=`uniform sampler2D dfgLUT;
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
}`,wT=`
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
#endif`,TT=`#if defined( RE_IndirectDiffuse )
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
#endif`,AT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,RT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,CT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,IT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,LT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,NT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,DT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,OT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,UT=`#if defined( USE_POINTS_UV )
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
#endif`,FT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,BT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,HT=`#if defined( USE_MORPHCOLORS )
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
#endif`,zT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GT=`#ifdef USE_MORPHTARGETS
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
#endif`,VT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,WT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,XT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$T=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,KT=`#ifdef USE_NORMALMAP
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
#endif`,ZT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,JT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,QT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,oA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,aA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hA=`float getShadowMask() {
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
}`,dA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fA=`#ifdef USE_SKINNING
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
#endif`,pA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mA=`#ifdef USE_SKINNING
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
#endif`,gA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_A=`#ifdef USE_TRANSMISSION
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
#endif`,bA=`#ifdef USE_TRANSMISSION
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
#endif`,EA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,TA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,AA=`uniform sampler2D t2D;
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
}`,RA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CA=`uniform float backgroundBlurriness;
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
}`,IA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LA=`#include <common>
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
}`,NA=`#if DEPTH_PACKING == 3200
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
}`,DA=`#define DISTANCE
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
}`,OA=`#define DISTANCE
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
}`,UA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,FA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BA=`uniform float scale;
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
}`,kA=`uniform vec3 diffuse;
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
}`,HA=`#include <common>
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
}`,zA=`uniform vec3 diffuse;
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
}`,GA=`#define LAMBERT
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
}`,VA=`#define LAMBERT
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
}`,WA=`#define MATCAP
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
}`,XA=`#define MATCAP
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
}`,qA=`#define NORMAL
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
}`,YA=`#define NORMAL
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
}`,$A=`#define PHONG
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
}`,KA=`#define PHONG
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
}`,ZA=`#define STANDARD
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
}`,jA=`#define STANDARD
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
}`,JA=`#define TOON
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
}`,QA=`#define TOON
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
}`,eR=`uniform float size;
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
}`,tR=`uniform vec3 diffuse;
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
}`,nR=`#include <common>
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
}`,iR=`uniform vec3 color;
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
}`,rR=`uniform float rotation;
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
}`,sR=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:Aw,alphahash_pars_fragment:Rw,alphamap_fragment:Cw,alphamap_pars_fragment:Iw,alphatest_fragment:Pw,alphatest_pars_fragment:Lw,aomap_fragment:Nw,aomap_pars_fragment:Dw,batching_pars_vertex:Ow,batching_vertex:Uw,begin_vertex:Fw,beginnormal_vertex:Bw,bsdfs:kw,iridescence_fragment:Hw,bumpmap_pars_fragment:zw,clipping_planes_fragment:Gw,clipping_planes_pars_fragment:Vw,clipping_planes_pars_vertex:Ww,clipping_planes_vertex:Xw,color_fragment:qw,color_pars_fragment:Yw,color_pars_vertex:$w,color_vertex:Kw,common:Zw,defaultnormal_vertex:jw,displacementmap_pars_vertex:Jw,displacementmap_vertex:Qw,emissivemap_fragment:eT,emissivemap_pars_fragment:tT,colorspace_fragment:nT,colorspace_pars_fragment:iT,envmap_fragment:rT,envmap_common_pars_fragment:sT,envmap_pars_fragment:oT,envmap_pars_vertex:aT,envmap_physical_pars_fragment:vT,envmap_vertex:lT,fog_vertex:cT,fog_pars_vertex:uT,fog_fragment:hT,fog_pars_fragment:dT,gradientmap_pars_fragment:fT,lightmap_pars_fragment:pT,lights_lambert_fragment:mT,lights_lambert_pars_fragment:gT,lights_pars_begin:xT,lights_toon_fragment:yT,lights_toon_pars_fragment:_T,lights_phong_fragment:bT,lights_phong_pars_fragment:ET,lights_physical_fragment:ST,lights_physical_pars_fragment:MT,lights_fragment_begin:wT,lights_fragment_maps:TT,lights_fragment_end:AT,lightprobes_pars_fragment:RT,logdepthbuf_fragment:CT,logdepthbuf_pars_fragment:IT,logdepthbuf_pars_vertex:PT,logdepthbuf_vertex:LT,map_fragment:NT,map_pars_fragment:DT,map_particle_fragment:OT,map_particle_pars_fragment:UT,metalnessmap_fragment:FT,metalnessmap_pars_fragment:BT,morphinstance_vertex:kT,morphcolor_vertex:HT,morphnormal_vertex:zT,morphtarget_pars_vertex:GT,morphtarget_vertex:VT,normal_fragment_begin:WT,normal_fragment_maps:XT,normal_pars_fragment:qT,normal_pars_vertex:YT,normal_vertex:$T,normalmap_pars_fragment:KT,clearcoat_normal_fragment_begin:ZT,clearcoat_normal_fragment_maps:jT,clearcoat_pars_fragment:JT,iridescence_pars_fragment:QT,opaque_fragment:eA,packing:tA,premultiplied_alpha_fragment:nA,project_vertex:iA,dithering_fragment:rA,dithering_pars_fragment:sA,roughnessmap_fragment:oA,roughnessmap_pars_fragment:aA,shadowmap_pars_fragment:lA,shadowmap_pars_vertex:cA,shadowmap_vertex:uA,shadowmask_pars_fragment:hA,skinbase_vertex:dA,skinning_pars_vertex:fA,skinning_vertex:pA,skinnormal_vertex:mA,specularmap_fragment:gA,specularmap_pars_fragment:xA,tonemapping_fragment:vA,tonemapping_pars_fragment:yA,transmission_fragment:_A,transmission_pars_fragment:bA,uv_pars_fragment:EA,uv_pars_vertex:SA,uv_vertex:MA,worldpos_vertex:wA,background_vert:TA,background_frag:AA,backgroundCube_vert:RA,backgroundCube_frag:CA,cube_vert:IA,cube_frag:PA,depth_vert:LA,depth_frag:NA,distance_vert:DA,distance_frag:OA,equirect_vert:UA,equirect_frag:FA,linedashed_vert:BA,linedashed_frag:kA,meshbasic_vert:HA,meshbasic_frag:zA,meshlambert_vert:GA,meshlambert_frag:VA,meshmatcap_vert:WA,meshmatcap_frag:XA,meshnormal_vert:qA,meshnormal_frag:YA,meshphong_vert:$A,meshphong_frag:KA,meshphysical_vert:ZA,meshphysical_frag:jA,meshtoon_vert:JA,meshtoon_frag:QA,points_vert:eR,points_frag:tR,shadow_vert:nR,shadow_frag:iR,sprite_vert:rR,sprite_frag:sR},De={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},_r={basic:{uniforms:$n([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:$n([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:$n([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:$n([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:$n([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ee(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:$n([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:$n([De.points,De.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:$n([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:$n([De.common,De.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:$n([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:$n([De.sprite,De.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:$n([De.common,De.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:$n([De.lights,De.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};_r.physical={uniforms:$n([_r.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};Pd={r:0,b:0,g:0},oR=new Ue,l_=new ot;l_.set(-1,0,0,0,1,0,0,0,1);Lc=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ec(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Kt(5,5,5),s=new Ce({name:"CubemapFromEquirect",uniforms:Eo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:xo});s.uniforms.tEquirect.value=t;let o=new Fe(r,s),a=t.minFilter;return t.minFilter===Yn&&(t.minFilter=Qt),new Ia(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Hy=256,dR=3,fR=20,c_=256,u_=16,pR=3,mR=new D,gR=new Ee,Nd=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ia(1,10,null),this._boxMesh=new Fe(new Kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=mR}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(gR));let g=new Ia(i,r,u);return g.position.copy(a),g.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hy,Jm(e))}_fromTexture(e,t){e.mapping===yo||e.mapping===La?this._setSize(e.image.length===0?Hy:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=zy(e,!1,!1),i=Math.log2(e)-dR;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=zy(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===yo||e.mapping===La?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vy()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gy()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xR(),this._integrationMaterial=vR());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/u_);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-pR)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(c_*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yR());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};AR={[Pm]:"LINEAR_TONE_MAPPING",[Lm]:"REINHARD_TONE_MAPPING",[Nm]:"CINEON_TONE_MAPPING",[Dm]:"ACES_FILMIC_TONE_MAPPING",[Um]:"AGX_TONE_MAPPING",[Fm]:"NEUTRAL_TONE_MAPPING",[Om]:"CUSTOM_TONE_MAPPING"};h_=new _n,d_=new zr(1,1),f_=new nc(1),p_=new Xl,m_=new _h,g_=new ec,Wy=[],Xy=[],qy=new Float32Array(16),Yy=new Float32Array(9),$y=new Float32Array(4);c0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$R(t.type)}},u0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p2(t.type)}},h0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},a0=/(\w+)(\])?(\[|\.)?/g;Ua=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);m2(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};g2=37297,x2=0;jy=new ot;b2={[Pm]:"Linear",[Lm]:"Reinhard",[Nm]:"Cineon",[Dm]:"ACESFilmic",[Um]:"AgX",[Fm]:"Neutral",[Om]:"Custom"};Ld=new D;A2=/^[ \t]*#include +<([\w\d./]+)>/gm;C2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;P2={[Ec]:"SHADOWMAP_TYPE_PCF",[Pa]:"SHADOWMAP_TYPE_VSM"};N2={[La]:"ENVMAP_MODE_REFRACTION"};O2={[Im]:"ENVMAP_BLENDING_MULTIPLY",[xy]:"ENVMAP_BLENDING_MIX",[vy]:"ENVMAP_BLENDING_ADD"};B2=0,f0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new p0(e),t.set(e,i)),i}},p0=class{constructor(e){this.id=B2++,this.code=e,this.usedTimes=0}};q2=0;Z2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j2=`uniform sampler2D shadow_pass;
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
}`,J2=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Q2=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],o_=new Ue,Ic=new D,l0=new D;r3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s3=`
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

}`,m0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ic(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ce({vertexShader:r3,fragmentShader:s3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new Qe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},g0=class extends pr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,m=null,y=typeof XRWebGLBinding<"u",g=new m0,p={},v=t.getContextAttributes(),x=null,_=null,E=[],M=[],b=new me,S=null,R=null,A=new dn;A.viewport=new Rt;let P=new dn;P.viewport=new Rt;let B=[A,P],V=new kh,L=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let K=E[z];return K===void 0&&(K=new ga,E[z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(z){let K=E[z];return K===void 0&&(K=new ga,E[z]=K),K.getGripSpace()},this.getHand=function(z){let K=E[z];return K===void 0&&(K=new ga,E[z]=K),K.getHandSpace()};function U(z){let K=M.indexOf(z.inputSource);if(K===-1)return;let F=E[K];F!==void 0&&(F.update(z.inputSource,z.frame,l||o),F.dispatchEvent({type:z.type,data:z.inputSource}))}function O(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",Z);for(let z=0;z<E.length;z++){let K=M[z];K!==null&&(M[z]=null,E[z].disconnect(K))}L=null,q=null,g.reset();for(let z in p)delete p[z];if(e.setRenderTarget(x),f=null,d=null,h=null,r=null,_=null,$.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),R!==null){let z=R.camera;z.fov=R.fov,z.zoom=R.zoom,z.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",O),r.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let F=null,Q=null,J=null;v.depth&&(J=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,F=v.stencil?$r:Hr,Q=v.stencil?bo:sr);let X={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(X),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Nn(d.textureWidth,d.textureHeight,{format:Gi,type:pi,depthTexture:new zr(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let F={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,F),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Nn(f.framebufferWidth,f.framebufferHeight,{format:Gi,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),$.setContext(r),$.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(z){for(let K=0;K<z.removed.length;K++){let F=z.removed[K],Q=M.indexOf(F);Q>=0&&(M[Q]=null,E[Q].disconnect(F))}for(let K=0;K<z.added.length;K++){let F=z.added[K],Q=M.indexOf(F);if(Q===-1){for(let X=0;X<E.length;X++)if(X>=M.length){M.push(F),Q=X;break}else if(M[X]===null){M[X]=F,Q=X;break}if(Q===-1)break}let J=E[Q];J&&J.connect(F)}}function C(z,K){K===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(K.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;let K=z.near,F=z.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(F=g.depthFar)),V.near=P.near=A.near=K,V.far=P.far=A.far=F,(L!==V.near||q!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),L=V.near,q=V.far),V.layers.mask=z.layers.mask|6,A.layers.mask=V.layers.mask&-5,P.layers.mask=V.layers.mask&-3;let Q=z.parent,J=V.cameras;C(V,Q);for(let X=0;X<J.length;X++)C(J[X],Q);V.projectionMatrix.copy(A.projectionMatrix),V.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&z.isPerspectiveCamera&&(R={camera:z,fov:z.fov,zoom:z.zoom}),N(z,V,Q)};function N(z,K,F){F===null?z.matrix.copy(K.matrixWorld):(z.matrix.copy(F.matrixWorld),z.matrix.invert(),z.matrix.multiply(K.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=ao*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(z){c=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(V)},this.getCameraTexture=function(z){return p[z]};let k=null;function Y(z,K){if(u=K.getViewerPose(l||o),m=K,u!==null){let F=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Q=!1;F.length!==V.cameras.length&&(V.cameras.length=0,Q=!0);for(let ie=0;ie<F.length;ie++){let fe=F[ie],se=null;if(f!==null)se=f.getViewport(fe);else{let ue=h.getViewSubImage(d,fe);se=ue.viewport,ie===0&&(e.setRenderTargetTextures(_,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(_))}let j=B[ie];j===void 0&&(j=new dn,j.layers.enable(ie),j.viewport=new Rt,B[ie]=j),j.matrix.fromArray(fe.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(fe.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(se.x,se.y,se.width,se.height),ie===0&&(V.matrix.copy(j.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Q===!0&&V.cameras.push(j)}let J=r.enabledFeatures;if(J&&J.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let ie=h.getDepthInformation(F[0]);ie&&ie.isValid&&ie.texture&&g.init(ie,r.renderState)}if(J&&J.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let ie=0;ie<F.length;ie++){let fe=F[ie].camera;if(fe){let se=p[fe];se||(se=new ic,p[fe]=se);let j=h.getCameraImage(fe);se.sourceTexture=j}}}}for(let F=0;F<E.length;F++){let Q=M[F],J=E[F];Q!==null&&J!==void 0&&J.update(Q,K,l||o)}k&&k(z,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),m=null}let $=new a_;$.setAnimationLoop(Y),this.setAnimationLoop=function(z){k=z},this.dispose=function(){}}},o3=new Ue,x_=new ot;x_.set(-1,0,0,0,1,0,0,0,1);c3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yr=null;Dd=class{constructor(e={}){let{canvas:t=Cy(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=pi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let y=f,g=new Set([jh,Zh,Kh]),p=new Set([pi,sr,Da,bo,qh,Yh]),v=new Uint32Array(4),x=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},E=null,M=null,b=[],S=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,B=null,V=null,L=null,q=null;this._outputColorSpace=Mn;let U=0,O=0,Z=null,C=-1,N=null,k=new Rt,Y=new Rt,$=null,z=new Ee(0),K=0,F=t.width,Q=t.height,J=1,X=null,_e=null,ie=new Rt(0,0,F,Q),fe=new Rt(0,0,F,Q),se=!1,j=new Ss,ue=new bh,he=!1,ve=!1,xe=new Ue,We=new D,Le=new Rt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function St(){return Z===null?J:1}let G=i;function $t(T,W){return t.getContext(T,W)}let st,Ft,we,Vt,Ke,je,I,w,te,ge,de,Se,Ie,ae,le,Te,H,ce,oe,Ae,be,Me,qe;try{let T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",ft,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),G===null){let W="webgl2";if(G=$t(W,T),G===null)throw $t(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}mt()}catch(T){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),rt("WebGLRenderer: "+T.message),T}function mt(){st=new bR(G),st.init(),be=new i3(G,st),Ft=new uR(G,st,e,be),we=new t3(G,st),Ft.reversedDepthBuffer&&d&&we.buffers.depth.setReversed(!0),V=G.createFramebuffer(),L=G.createFramebuffer(),q=G.createFramebuffer(),Vt=new MR(G),Ke=new z2,je=new n3(G,st,we,Ke,Ft,be,Vt),I=new _R(A),w=new Tw(G),Me=new lR(G,w),te=new ER(G,w,Vt,Me),ge=new TR(G,te,w,Me,Vt),ce=new wR(G,Ft,je),le=new hR(Ke),de=new H2(A,I,st,Ft,Me,le),Se=new a3(A,Ke),Ie=new V2,ae=new K2(st),H=new aR(A,I,we,ge,m,c),Te=new e3(A,ge,Ft),qe=new l3(G,Vt,Ft,we),oe=new cR(G,st,Vt),Ae=new SR(G,st,Vt),Vt.programs=de.programs,A.capabilities=Ft,A.extensions=st,A.properties=Ke,A.renderLists=Ie,A.shadowMap=Te,A.state=we,A.info=Vt}y!==pi&&(R=new RR(y,t.width,t.height,a,r,s));let ye=new g0(A,G);this.xr=ye,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=st.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=st.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(T){T!==void 0&&(J=T,this.setSize(F,Q,!1))},this.getSize=function(T){return T.set(F,Q)},this.setSize=function(T,W,re=!0){if(ye.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}F=T,Q=W,t.width=Math.floor(T*J),t.height=Math.floor(W*J),re===!0&&(t.style.width=T+"px",t.style.height=W+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(F*J,Q*J).floor()},this.setDrawingBufferSize=function(T,W,re){F=T,Q=W,J=re,t.width=Math.floor(T*re),t.height=Math.floor(W*re),this.setViewport(0,0,T,W)},this.setEffects=function(T){if(y===pi){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let W=0;W<T.length;W++)if(T[W].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(k)},this.getViewport=function(T){return T.copy(ie)},this.setViewport=function(T,W,re,ee){T.isVector4?ie.set(T.x,T.y,T.z,T.w):ie.set(T,W,re,ee),we.viewport(k.copy(ie).multiplyScalar(St()).round())},this.getScissor=function(T){return T.copy(fe)},this.setScissor=function(T,W,re,ee){T.isVector4?fe.set(T.x,T.y,T.z,T.w):fe.set(T,W,re,ee),we.scissor(Y.copy(fe).multiplyScalar(St()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(T){we.setScissorTest(se=T)},this.setOpaqueSort=function(T){X=T},this.setTransparentSort=function(T){_e=T},this.getClearColor=function(T){return T.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(T=!0,W=!0,re=!0){let ee=0;if(T){let ne=!1;if(Z!==null){let Pe=Z.texture.format;ne=g.has(Pe)}if(ne){let Pe=Z.texture.type,Be=p.has(Pe),Re=H.getClearColor(),Oe=H.getClearAlpha(),Ve=Re.r,at=Re.g,Mt=Re.b;Be?(v[0]=Ve,v[1]=at,v[2]=Mt,v[3]=Oe,G.clearBufferuiv(G.COLOR,0,v)):(x[0]=Ve,x[1]=at,x[2]=Mt,x[3]=Oe,G.clearBufferiv(G.COLOR,0,x))}else ee|=G.COLOR_BUFFER_BIT}W&&(ee|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(ee|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&G.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),B=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),H.dispose(),Ie.dispose(),ae.dispose(),je.dispose(),Ke.dispose(),I.dispose(),ge.dispose(),te.dispose(),Me.dispose(),qe.dispose(),de.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",hx),ye.removeEventListener("sessionend",dx),Vs.stop()};function Ze(T){T.preventDefault(),Wl("WebGLRenderer: Context Lost."),P=!0}function ft(){Wl("WebGLRenderer: Context Restored."),P=!1;let T=Vt.autoReset,W=Te.enabled,re=Te.autoUpdate,ee=Te.needsUpdate,ne=Te.type;mt(),Vt.autoReset=T,Te.enabled=W,Te.autoUpdate=re,Te.needsUpdate=ee,Te.type=ne}function Ne(T){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Bt(T){let W=T.target;W.removeEventListener("dispose",Bt),An(W)}function An(T){ns(T),Ke.remove(T)}function ns(T){let W=Ke.get(T).programs;W!==void 0&&(W.forEach(function(re){de.releaseProgram(re)}),T.isShaderMaterial&&de.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,re,ee,ne,Pe){W===null&&(W=et);let Be=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Re=qE(T,W,re,ee,ne);we.setMaterial(ee,Be);let Oe=re.index,Ve=1;if(ee.wireframe===!0){if(Oe=te.getWireframeAttribute(re),Oe===void 0)return;Ve=2}let at=re.drawRange,Mt=re.attributes.position,ke=at.start*Ve,wt=(at.start+at.count)*Ve;Pe!==null&&(ke=Math.max(ke,Pe.start*Ve),wt=Math.min(wt,(Pe.start+Pe.count)*Ve)),Oe!==null?(ke=Math.max(ke,0),wt=Math.min(wt,Oe.count)):Mt!=null&&(ke=Math.max(ke,0),wt=Math.min(wt,Mt.count));let gn=wt-ke;if(gn<0||gn===1/0)return;Me.setup(ne,ee,Re,re,Oe);let Wt,zt=oe;if(Oe!==null&&(Wt=w.get(Oe),zt=Ae,zt.setIndex(Wt)),ne.isMesh)ee.wireframe===!0?(we.setLineWidth(ee.wireframeLinewidth*St()),zt.setMode(G.LINES)):zt.setMode(G.TRIANGLES);else if(ne.isLine){let zn=ee.linewidth;zn===void 0&&(zn=1),we.setLineWidth(zn*St()),ne.isLineSegments?zt.setMode(G.LINES):ne.isLineLoop?zt.setMode(G.LINE_LOOP):zt.setMode(G.LINE_STRIP)}else ne.isPoints?zt.setMode(G.POINTS):ne.isSprite&&zt.setMode(G.TRIANGLES);if(ne.isBatchedMesh)if(st.get("WEBGL_multi_draw"))zt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let zn=ne._multiDrawStarts,He=ne._multiDrawCounts,Qn=ne._multiDrawCount,Lt=Oe?w.get(Oe).bytesPerElement:1,Ws=Ke.get(ee).currentProgram.getUniforms();for(let Gn=0;Gn<Qn;Gn++)Ws.setValue(G,"_gl_DrawID",Gn),zt.render(zn[Gn]/Lt,He[Gn])}else if(ne.isInstancedMesh)zt.renderInstances(ke,gn,ne.count);else if(re.isInstancedBufferGeometry){let zn=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,He=Math.min(re.instanceCount,zn);zt.renderInstances(ke,gn,He)}else zt.render(ke,gn)};function ux(T,W,re,ee){B!==null&&T.isNodeMaterial&&B.setObject(ee,T),he===!0&&le.setState(T,re,!1),T.transparent===!0&&T.side===Dt&&T.forceSinglePass===!1?(T.side=pn,T.needsUpdate=!0,ol(T,W,ee),T.side=xr,T.needsUpdate=!0,ol(T,W,ee),T.side=Dt):ol(T,W,ee)}this.compile=function(T,W,re=null){re===null&&(re=T),B!==null&&B.renderStart(T,W,re),M=ae.get(re),M.init(W),S.push(M),re.traverseVisible(function(ne){ne.isLight&&ne.layers.test(W.layers)&&(M.pushLight(ne),ne.castShadow&&M.pushShadow(ne))}),T!==re&&T.traverseVisible(function(ne){ne.isLight&&ne.layers.test(W.layers)&&(M.pushLight(ne),ne.castShadow&&M.pushShadow(ne))}),M.setupLights(),B!==null&&B.updateLights(M.state.lightsArray),ve=this.localClippingEnabled,he=le.init(this.clippingPlanes,ve),he===!0&&le.setGlobalState(this.clippingPlanes,W),B!==null&&Te.render(M.state.shadowsArray,re,W);let ee=new Set;return T.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Pe=ne.material;if(Pe)if(Array.isArray(Pe))for(let Be=0;Be<Pe.length;Be++){let Re=Pe[Be];ux(Re,re,W,ne),ee.add(Re)}else ux(Pe,re,W,ne),ee.add(Pe)}),M=S.pop(),B!==null&&B.renderEnd(),ee},this.compileAsync=function(T,W,re=null){let ee=this.compile(T,W,re);return new Promise(ne=>{function Pe(){if(ee.forEach(function(Be){let Oe=Ke.get(Be).currentProgram;(Oe===void 0||Oe.isReady())&&ee.delete(Be)}),ee.size===0){ne(T);return}setTimeout(Pe,10)}st.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let ip=null;function WE(T){ip&&ip(T)}function hx(){Vs.stop()}function dx(){Vs.start()}let Vs=new a_;Vs.setAnimationLoop(WE),typeof self<"u"&&Vs.setContext(self),this.setAnimationLoop=function(T){ip=T,ye.setAnimationLoop(T),T===null?Vs.stop():Vs.start()},ye.addEventListener("sessionstart",hx),ye.addEventListener("sessionend",dx),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;B!==null&&B.renderStart(T,W);let re=ye.enabled===!0&&ye.isPresenting===!0,ee=R!==null&&(Z===null||re)&&R.begin(A,Z);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(W),W=ye.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,W,Z),M=ae.get(T,S.length),M.init(W),M.state.textureUnits=je.getTextureUnits(),S.push(M),xe.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?ue.setFromArrayCamera(W):j.setFromProjectionMatrix(xe,Hi,W.reversedDepth),ve=this.localClippingEnabled,he=le.init(this.clippingPlanes,ve),E=Ie.get(T,b.length),E.init(),b.push(E),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let Be=A.xr.getDepthSensingMesh();Be!==null&&rp(Be,W,-1/0,A.sortObjects)}rp(T,W,0,A.sortObjects),E.finish(),B!==null&&B.updateLights(M.state.lightsArray),A.sortObjects===!0&&E.sort(X,_e),it=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,it&&H.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),he===!0&&le.beginShadows();let ne=M.state.shadowsArray;if(Te.render(ne,T,W),he===!0&&le.endShadows(),(ee&&R.hasRenderPass())===!1){let Be=E.opaque,Re=E.transmissive;if(M.setupLights(),W.isArrayCamera){let Oe=W.cameras;if(Re.length>0)for(let Ve=0,at=Oe.length;Ve<at;Ve++){let Mt=Oe[Ve];px(Be,Re,T,Mt)}it&&H.render(T);for(let Ve=0,at=Oe.length;Ve<at;Ve++){let Mt=Oe[Ve];fx(E,T,Mt,Mt.viewport)}}else Re.length>0&&px(Be,Re,T,W),it&&H.render(T),fx(E,T,W)}Z!==null&&O===0&&(je.updateMultisampleRenderTarget(Z),je.updateRenderTargetMipmap(Z)),ee&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,W),Me.resetDefaultState(),C=-1,N=null,S.pop(),S.length>0?(M=S[S.length-1],je.setTextureUnits(M.state.textureUnits),he===!0&&le.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,b.pop(),b.length>0?E=b[b.length-1]:E=null,B!==null&&B.renderEnd()};function rp(T,W,re,ee){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)re=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Be=W.isArrayCamera?ue:j;if(!T.frustumCulled||T.intersectsFrustum(Be)){ee&&Le.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xe);let Re=ge.update(T),Oe=T.material;Oe.visible&&E.push(T,Re,Oe,re,Le.z,null,W)}}else if(T.isMesh||T.isLine||T.isPoints){let Be=W.isArrayCamera?ue:j;if(!T.frustumCulled||T.intersectsFrustum(Be)){let Re=ge.update(T),Oe=T.material;if(ee&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Le.copy(T.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Le.copy(Re.boundingSphere.center)),Le.applyMatrix4(T.matrixWorld).applyMatrix4(xe)),Array.isArray(Oe)){let Ve=Re.groups;for(let at=0,Mt=Ve.length;at<Mt;at++){let ke=Ve[at],wt=Oe[ke.materialIndex];wt&&wt.visible&&E.push(T,Re,wt,re,Le.z,ke,W)}}else Oe.visible&&E.push(T,Re,Oe,re,Le.z,null,W)}}}let Pe=T.children;for(let Be=0,Re=Pe.length;Be<Re;Be++)rp(Pe[Be],W,re,ee)}function fx(T,W,re,ee){let{opaque:ne,transmissive:Pe,transparent:Be}=T;M.setupLightsView(re),he===!0&&le.setGlobalState(A.clippingPlanes,re),ee&&we.viewport(k.copy(ee)),ne.length>0&&pu(ne,W,re),Pe.length>0&&pu(Pe,W,re),Be.length>0&&pu(Be,W,re),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function px(T,W,re,ee){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ee.id]===void 0){let ke=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ee.id]=new Nn(1,1,{generateMipmaps:!0,type:ke?or:pi,minFilter:Yn,samples:Math.max(4,Ft.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Pe=M.state.transmissionRenderTarget[ee.id],Be=ee.viewport||k;Pe.setSize(Be.z*A.transmissionResolutionScale,Be.w*A.transmissionResolutionScale);let Re=A.getRenderTarget(),Oe=A.getActiveCubeFace(),Ve=A.getActiveMipmapLevel();A.setRenderTarget(Pe),A.getClearColor(z),K=A.getClearAlpha(),K<1&&A.setClearColor(16777215,.5),A.clear(),it&&H.render(re);let at=A.toneMapping;A.toneMapping=vr;let Mt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),M.setupLightsView(ee),he===!0&&le.setGlobalState(A.clippingPlanes,ee),pu(T,re,ee),je.updateMultisampleRenderTarget(Pe),je.updateRenderTargetMipmap(Pe),st.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let wt=0,gn=W.length;wt<gn;wt++){let Wt=W[wt],{object:zt,geometry:zn,material:He,group:Qn}=Wt;if(He.side===Dt&&zt.layers.test(ee.layers)){let Lt=He.side;He.side=pn,He.needsUpdate=!0,mx(zt,re,ee,zn,He,Qn),He.side=Lt,He.needsUpdate=!0,ke=!0}}ke===!0&&(je.updateMultisampleRenderTarget(Pe),je.updateRenderTargetMipmap(Pe))}A.setRenderTarget(Re,Oe,Ve),A.setClearColor(z,K),Mt!==void 0&&(ee.viewport=Mt),A.toneMapping=at}function pu(T,W,re){let ee=W.isScene===!0?W.overrideMaterial:null;for(let ne=0,Pe=T.length;ne<Pe;ne++){let Be=T[ne],{object:Re,geometry:Oe,group:Ve}=Be,at=Be.material;at.allowOverride===!0&&ee!==null&&(at=ee),Re.layers.test(re.layers)&&mx(Re,W,re,Oe,at,Ve)}}function mx(T,W,re,ee,ne,Pe){B!==null&&ne.isNodeMaterial&&B.setObject(T,ne),T.onBeforeRender(A,W,re,ee,ne,Pe),T.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ne.onBeforeRender(A,W,re,ee,T,Pe),ne.transparent===!0&&ne.side===Dt&&ne.forceSinglePass===!1?(ne.side=pn,ne.needsUpdate=!0,A.renderBufferDirect(re,W,ee,ne,T,Pe),ne.side=xr,ne.needsUpdate=!0,A.renderBufferDirect(re,W,ee,ne,T,Pe),ne.side=Dt):A.renderBufferDirect(re,W,ee,ne,T,Pe),T.onAfterRender(A,W,re,ee,ne,Pe)}function gx(T){let W=0;for(let re of T)re.texture!==null&&W++;return W}function ol(T,W,re){W.isScene!==!0&&(W=et);let ee=Ke.get(T),ne=M.state.lights,Pe=M.state.shadowsArray,Be=ne.state.version,Re=de.getParameters(T,ne.state,Pe,W,re,M.state.lightProbeGridArray),Oe=de.getProgramCacheKey(Re),Ve=ee.programs;ee.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?W.environment:null,ee.fog=W.fog;let at=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;ee.envMap=I.get(T.envMap||ee.environment,at),ee.envMapRotation=ee.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",Bt),Ve=new Map,ee.programs=Ve,ee.programVariants=new Map);let Mt=Ve.get(Oe);if(Mt!==void 0){if(ee.currentProgram===Mt&&ee.lightsStateVersion===Be)return vx(T,Re),Mt}else Re.uniforms=de.getUniforms(T),B!==null&&T.isNodeMaterial&&B.build(T,re,Re),T.onBeforeCompile(Re,A),Mt=de.acquireProgram(Re,Oe),Ve.set(Oe,Mt),ee.uniforms=Re.uniforms;let ke=ee.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ke.clippingPlanes=le.uniform),vx(T,Re),ee.needsLights=$E(T),ee.lightsStateVersion=Be,ee.needsLights&&(ke.ambientLightColor.value=ne.state.ambient,ke.lightProbe.value=ne.state.probe,ke.sunLights.value=ne.state.sun,ke.sunLightShadows.value=ne.state.sunShadow,ke.directionalLights.value=ne.state.directional,ke.directionalLightShadows.value=ne.state.directionalShadow,ke.spotLights.value=ne.state.spot,ke.spotLightShadows.value=ne.state.spotShadow,ke.rectAreaLights.value=ne.state.rectArea,ke.ltc_1.value=ne.state.rectAreaLTC1,ke.ltc_2.value=ne.state.rectAreaLTC2,ke.pointLights.value=ne.state.point,ke.pointLightShadows.value=ne.state.pointShadow,ke.hemisphereLights.value=ne.state.hemi,ke.sunShadowMatrix.value=ne.state.sunShadowMatrix,ke.sunShadowCascade.value=ne.state.sunShadowCascade,ke.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,ke.spotLightMatrix.value=ne.state.spotLightMatrix,ke.spotLightMap.value=ne.state.spotLightMap,ke.pointShadowMatrix.value=ne.state.pointShadowMatrix),ee.numLightProbeGrids=gx(M.state.lightProbeGridArray),ee.currentProgram=Mt,ee.uniformsList=null,Mt}function XE(T,W,re,ee,ne){let Pe=Ke.get(T),Be=Pe.currentProgram.id+","+ee+","+ne,Re=Pe.programVariants.get(Be);return Re===void 0?(Re=ol(T,W,re),Pe.programVariants.set(Be,Re)):(Pe.currentProgram=Re,Pe.uniformsList=null,Pe.outputColorSpace=ee,Pe.toneMapping=ne),Re}function xx(T){if(T.uniformsList===null){let W=T.currentProgram.getUniforms();T.uniformsList=Ua.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function vx(T,W){let re=Ke.get(T);re.outputColorSpace=W.outputColorSpace,re.batching=W.batching,re.batchingColor=W.batchingColor,re.instancing=W.instancing,re.instancingColor=W.instancingColor,re.instancingMorph=W.instancingMorph,re.skinning=W.skinning,re.morphTargets=W.morphTargets,re.morphNormals=W.morphNormals,re.morphColors=W.morphColors,re.morphTargetsCount=W.morphTargetsCount,re.numClippingPlanes=W.numClippingPlanes,re.numIntersection=W.numClipIntersection,re.vertexAlphas=W.vertexAlphas,re.vertexTangents=W.vertexTangents,re.toneMapping=W.toneMapping}function qE(T,W,re,ee,ne){W.isScene!==!0&&(W=et),je.resetTextureUnits();let Pe=W.fog,Be=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?W.environment:null,Re=Z===null?A.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:yt.workingColorSpace,Oe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Ve=I.get(ee.envMap||Be,Oe),at=ee.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Mt=!!re.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),ke=!!re.morphAttributes.position,wt=!!re.morphAttributes.normal,gn=!!re.morphAttributes.color,Wt=vr;ee.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Wt=A.toneMapping);let zt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,zn=zt!==void 0?zt.length:0,He=Ke.get(ee),Qn=M.state.lights;if(he===!0&&(ve===!0||T!==N)){let Zt=T===N&&ee.id===C;le.setState(ee,T,Zt)}let Lt=!1,Ws=!1;ee.version===He.__version?He.needsLights&&He.lightsStateVersion!==Qn.state.version||ne.isBatchedMesh&&He.batching===!1||!ne.isBatchedMesh&&He.batching===!0||ne.isBatchedMesh&&He.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&He.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&He.instancing===!1||!ne.isInstancedMesh&&He.instancing===!0||ne.isSkinnedMesh&&He.skinning===!1||!ne.isSkinnedMesh&&He.skinning===!0||ne.isInstancedMesh&&He.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&He.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&He.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&He.instancingMorph===!1&&ne.morphTexture!==null||He.envMap!==Ve||ee.fog===!0&&He.fog!==Pe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==le.numPlanes||He.numIntersection!==le.numIntersection)||He.vertexAlphas!==at||He.vertexTangents!==Mt||He.morphTargets!==ke||He.morphNormals!==wt||He.morphColors!==gn||He.morphTargetsCount!==zn||He.numLightProbeGrids!==gx(M.state.lightProbeGridArray)?Lt=!0:(He.outputColorSpace!==Re||He.toneMapping!==Wt)&&(Ws=!0):(Lt=!0,He.__version=ee.version);let Gn=He.currentProgram;(Lt===!0||Ws===!0)&&(Gn=Ws===!0?XE(ee,W,ne,Re,Wt):ol(ee,W,ne),B&&ee.isNodeMaterial&&B.onUpdateProgram(ee,Gn,He));let mu=!1,is=!1,Xs=!1,It=Gn.getUniforms(),Un=He.uniforms;if(we.useProgram(Gn.program)&&(mu=!0,is=!0,Xs=!0),ee.id!==C&&(C=ee.id,is=!0),mu||N!==T){we.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),It.setValue(G,"projectionMatrix",T.projectionMatrix),It.setValue(G,"viewMatrix",T.matrixWorldInverse);let Rn=It.map.cameraPosition;Rn!==void 0&&Rn.setValue(G,We.setFromMatrixPosition(T.matrixWorld)),Ft.logarithmicDepthBuffer&&It.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&It.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),N!==T&&(N=T,is=!0,Xs=!0)}if(He.needsLights&&(Qn.state.sunShadowMap.length>0&&It.setValue(G,"sunShadowMap",Qn.state.sunShadowMap,je),Qn.state.directionalShadowMap.length>0&&It.setValue(G,"directionalShadowMap",Qn.state.directionalShadowMap,je),Qn.state.spotShadowMap.length>0&&It.setValue(G,"spotShadowMap",Qn.state.spotShadowMap,je),Qn.state.pointShadowMap.length>0&&It.setValue(G,"pointShadowMap",Qn.state.pointShadowMap,je)),ne.isSkinnedMesh){It.setOptional(G,ne,"bindMatrix"),It.setOptional(G,ne,"bindMatrixInverse");let Zt=ne.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),It.setValue(G,"boneTexture",Zt.boneTexture,je))}ne.isBatchedMesh&&(It.setOptional(G,ne,"batchingTexture"),It.setValue(G,"batchingTexture",ne._matricesTexture,je),It.setOptional(G,ne,"batchingIdTexture"),It.setValue(G,"batchingIdTexture",ne._indirectTexture,je),It.setOptional(G,ne,"batchingColorTexture"),ne._colorsTexture!==null&&It.setValue(G,"batchingColorTexture",ne._colorsTexture,je));let $i=re.morphAttributes;if(($i.position!==void 0||$i.normal!==void 0||$i.color!==void 0)&&ce.update(ne,re,Gn),(is||He.receiveShadow!==ne.receiveShadow)&&(He.receiveShadow=ne.receiveShadow,It.setValue(G,"receiveShadow",ne.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&W.environment!==null&&(Un.envMapIntensity.value=W.environmentIntensity),Un.dfgLUT!==void 0&&(Un.dfgLUT.value=u3()),is){if(It.setValue(G,"toneMappingExposure",A.toneMappingExposure),He.needsLights&&YE(Un,Xs),Pe&&ee.fog===!0&&Se.refreshFogUniforms(Un,Pe),Se.refreshMaterialUniforms(Un,ee,J,Q,M.state.transmissionRenderTarget[T.id]),He.needsLights&&He.numLightProbeGrids>0){let Zt=_,Rn=0;for(let Tr of M.state.lightProbeGridArray)Tr.texture!==null&&(Zt.textures[Rn]=Tr.texture,Zt.min[Rn]=Tr.boundingBox.min,Zt.max[Rn]=Tr.boundingBox.max,Zt.resolution[Rn]=Tr.resolution,Rn++);for(let Tr in Zt)Zt[Tr].length=Rn;Un.probesSH.value=Zt.textures,Un.probesMin.value=Zt.min,Un.probesMax.value=Zt.max,Un.probesResolution.value=Zt.resolution}Ua.upload(G,xx(He),Un,je)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Ua.upload(G,xx(He),Un,je),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&It.setValue(G,"center",ne.center),It.setValue(G,"modelViewMatrix",ne.modelViewMatrix),It.setValue(G,"normalMatrix",ne.normalMatrix),It.setValue(G,"modelMatrix",ne.matrixWorld),ee.uniformsGroups!==void 0){let Zt=ee.uniformsGroups;for(let Rn=0,Tr=Zt.length;Rn<Tr;Rn++){let _x=Zt[Rn];qe.update(_x,Gn),qe.bind(_x,Gn)}}return Gn}function YE(T,W){T.ambientLightColor.needsUpdate=W,T.lightProbe.needsUpdate=W,T.sunLights.needsUpdate=W,T.sunLightShadows.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function $E(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(T,W,re){let ee=Ke.get(T);ee.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Ke.get(T.texture).__webglTexture=W,Ke.get(T.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:re,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,W){let re=Ke.get(T);re.__webglFramebuffer=W,re.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(T,W=0,re=0){Z=T,U=W,O=re;let ee=null,ne=!1,Pe=!1;if(T){let Re=Ke.get(T);if(Re.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(G.FRAMEBUFFER,Re.__webglFramebuffer),k.copy(T.viewport),Y.copy(T.scissor),$=T.scissorTest,we.viewport(k),we.scissor(Y),we.setScissorTest($),C=-1;return}else if(Re.__webglFramebuffer===void 0)je.setupRenderTarget(T);else if(Re.__hasExternalTextures)je.rebindTextures(T,Ke.get(T.texture).__webglTexture,Ke.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let at=T.depthTexture;if(Re.__boundDepthTexture!==at){if(at!==null&&Ke.has(at)&&(T.width!==at.image.width||T.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(T)}}let Oe=T.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Pe=!0);let Ve=Ke.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ve[W])?ee=Ve[W][re]:ee=Ve[W],ne=!0):T.samples>0&&je.useMultisampledRTT(T)===!1?ee=Ke.get(T).__webglMultisampledFramebuffer:Array.isArray(Ve)?ee=Ve[re]:ee=Ve,k.copy(T.viewport),Y.copy(T.scissor),$=T.scissorTest}else k.copy(ie).multiplyScalar(J).floor(),Y.copy(fe).multiplyScalar(J).floor(),$=se;if(re!==0&&(ee=V),we.bindFramebuffer(G.FRAMEBUFFER,ee)&&we.drawBuffers(T,ee),we.viewport(k),we.scissor(Y),we.setScissorTest($),ne){let Re=Ke.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+W,Re.__webglTexture,re)}else if(Pe){let Re=W;for(let Oe=0;Oe<T.textures.length;Oe++){let Ve=Ke.get(T.textures[Oe]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Oe,Ve.__webglTexture,re,Re)}}else if(T!==null&&re!==0){let Re=Ke.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Re.__webglTexture,re)}C=-1};function yx(T){let W=Ke.get(T);return(W.__readFormat!==T.format||W.__readType!==T.type)&&(W.__readFormat=T.format,W.__readType=T.type,W.__formatReadable=Ft.textureFormatReadable(T.format),W.__typeReadable=Ft.textureTypeReadable(T.type)),W}this.readRenderTargetPixels=function(T,W,re,ee,ne,Pe,Be,Re=0){if(!(T&&T.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Be!==void 0&&(Oe=Oe[Be],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){we.bindFramebuffer(G.FRAMEBUFFER,Oe);try{let Ve=T.textures[Re],at=Ve.format,Mt=Ve.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Re);let ke=yx(Ve);if(ke.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-ee&&re>=0&&re<=T.height-ne&&G.readPixels(W,re,ee,ne,be.convert(at),be.convert(Mt),Pe)}finally{let Ve=Z!==null?Ke.get(Z).__webglFramebuffer:null;we.bindFramebuffer(G.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(T,W,re,ee,ne,Pe,Be,Re=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Be!==void 0&&(Oe=Oe[Be],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(W>=0&&W<=T.width-ee&&re>=0&&re<=T.height-ne){we.bindFramebuffer(G.FRAMEBUFFER,Oe);let Ve=T.textures[Re],at=Ve.format,Mt=Ve.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Re);let ke=yx(Ve);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,wt),G.bufferData(G.PIXEL_PACK_BUFFER,Pe.byteLength,G.STREAM_READ),G.readPixels(W,re,ee,ne,be.convert(at),be.convert(Mt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let gn=Z!==null?Ke.get(Z).__webglFramebuffer:null;we.bindFramebuffer(G.FRAMEBUFFER,gn);let Wt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Py(G,Wt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,wt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Pe),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(wt),G.deleteSync(Wt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,W=null,re=0){let ee=Math.pow(2,-re),ne=Math.floor(T.image.width*ee),Pe=Math.floor(T.image.height*ee),Be=W!==null?W.x:0,Re=W!==null?W.y:0;je.setTexture2D(T,0),G.copyTexSubImage2D(G.TEXTURE_2D,re,0,0,Be,Re,ne,Pe),we.unbindTexture()},this.copyTextureToTexture=function(T,W,re=null,ee=null,ne=0,Pe=0){let Be,Re,Oe,Ve,at,Mt,ke,wt,gn,Wt=T.isCompressedTexture?T.mipmaps[Pe]:T.image;if(re!==null)Be=re.max.x-re.min.x,Re=re.max.y-re.min.y,Oe=re.isBox3?re.max.z-re.min.z:1,Ve=re.min.x,at=re.min.y,Mt=re.isBox3?re.min.z:0;else{let It=Math.pow(2,-ne);Be=Math.floor(Wt.width*It),Re=Math.floor(Wt.height*It),T.isDataArrayTexture?Oe=Wt.depth:T.isData3DTexture?Oe=Math.floor(Wt.depth*It):Oe=1,Ve=0,at=0,Mt=0}ee!==null?(ke=ee.x,wt=ee.y,gn=ee.z):(ke=0,wt=0,gn=0);let zt=be.convert(W.format),zn=be.convert(W.type),He;W.isData3DTexture?(je.setTexture3D(W,0),He=G.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(je.setTexture2DArray(W,0),He=G.TEXTURE_2D_ARRAY):(je.setTexture2D(W,0),He=G.TEXTURE_2D),we.activeTexture(G.TEXTURE0),we.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,W.flipY),we.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),we.pixelStorei(G.UNPACK_ALIGNMENT,W.unpackAlignment);let Qn=we.getParameter(G.UNPACK_ROW_LENGTH),Lt=we.getParameter(G.UNPACK_IMAGE_HEIGHT),Ws=we.getParameter(G.UNPACK_SKIP_PIXELS),Gn=we.getParameter(G.UNPACK_SKIP_ROWS),mu=we.getParameter(G.UNPACK_SKIP_IMAGES);we.pixelStorei(G.UNPACK_ROW_LENGTH,Wt.width),we.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Wt.height),we.pixelStorei(G.UNPACK_SKIP_PIXELS,Ve),we.pixelStorei(G.UNPACK_SKIP_ROWS,at),we.pixelStorei(G.UNPACK_SKIP_IMAGES,Mt);let is=T.isDataArrayTexture||T.isData3DTexture,Xs=W.isDataArrayTexture||W.isData3DTexture;if(T.isDepthTexture){let It=Ke.get(T),Un=Ke.get(W),$i=Ke.get(It.__renderTarget),Zt=Ke.get(Un.__renderTarget);we.bindFramebuffer(G.READ_FRAMEBUFFER,$i.__webglFramebuffer),we.bindFramebuffer(G.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Rn=0;Rn<Oe;Rn++)is&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ke.get(T).__webglTexture,ne,Mt+Rn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ke.get(W).__webglTexture,Pe,gn+Rn)),G.blitFramebuffer(Ve,at,Ve+Be,at+Re,ke,wt,ke+Be,wt+Re,G.DEPTH_BUFFER_BIT,G.NEAREST);we.bindFramebuffer(G.READ_FRAMEBUFFER,null),we.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ne!==0||T.isRenderTargetTexture||Ke.has(T)){let It=Ke.get(T),Un=Ke.get(W);we.bindFramebuffer(G.READ_FRAMEBUFFER,L),we.bindFramebuffer(G.DRAW_FRAMEBUFFER,q);for(let $i=0;$i<Oe;$i++)is?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,It.__webglTexture,ne,Mt+$i):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,It.__webglTexture,ne),Xs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Un.__webglTexture,Pe,gn+$i):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Un.__webglTexture,Pe),ne!==0?G.blitFramebuffer(Ve,at,Ve+Be,at+Re,ke,wt,ke+Be,wt+Re,G.COLOR_BUFFER_BIT,G.NEAREST):Xs?G.copyTexSubImage3D(He,Pe,ke,wt,gn+$i,Ve,at,Be,Re):G.copyTexSubImage2D(He,Pe,ke,wt,Ve,at,Be,Re);we.bindFramebuffer(G.READ_FRAMEBUFFER,null),we.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Xs?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(He,Pe,ke,wt,gn,Be,Re,Oe,zt,zn,Wt.data):W.isCompressedArrayTexture?G.compressedTexSubImage3D(He,Pe,ke,wt,gn,Be,Re,Oe,zt,Wt.data):G.texSubImage3D(He,Pe,ke,wt,gn,Be,Re,Oe,zt,zn,Wt):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Pe,ke,wt,Be,Re,zt,zn,Wt.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Pe,ke,wt,Wt.width,Wt.height,zt,Wt.data):G.texSubImage2D(G.TEXTURE_2D,Pe,ke,wt,Be,Re,zt,zn,Wt);we.pixelStorei(G.UNPACK_ROW_LENGTH,Qn),we.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Lt),we.pixelStorei(G.UNPACK_SKIP_PIXELS,Ws),we.pixelStorei(G.UNPACK_SKIP_ROWS,Gn),we.pixelStorei(G.UNPACK_SKIP_IMAGES,mu),Pe===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&G.generateMipmap(He),we.unbindTexture()},this.initRenderTarget=function(T){Ke.get(T).__webglFramebuffer===void 0&&je.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?je.setTextureCube(T,0):T.isData3DTexture?je.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?je.setTexture2DArray(T,0):je.setTexture2D(T,0),we.unbindTexture()},this.resetState=function(){U=0,O=0,Z=null,we.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}}});function zd(n,e){let t=(e-90)/(mn-90);return{x:160+(n-160)/t,y:mn,z:90/Math.tan(Math.PI/12)*(1/t-1)}}function R_(n,e,t,i){let r=[],s=e[9]<n[9];for(let c=0;c<512;c++){let l=Ye(c),u=!!n[l+0],h=!!e[l+0];if(!u&&!h)continue;let d=u&&n[l+1]===e[l+1],f=(g,p,v)=>r.push({type:p,kind:t.enemyNames[g[l+2]],x:g[l+4]>>16,y:g[l+5]>>16,z:g[l+6]>>16,value:v}),m=g=>{let p=t.enemyNames[g[l+2]],v=i[p];if(!v)throw new Error(`no look for "${p}" in its stage`);return v};if(u){let g=m(n);(d?!h&&e[l+3]<=0:s)?f(d?e:n,"died"):g.blast&&n[l+23]===1&&(!h||!d||e[l+23]===0)&&f(n,"blast",g.blast)}if(!h)continue;let y=m(e);if(e[l+23]>(d?Math.max(0,n[l+23]):0)&&f(e,"charge",e[l+23]),!d){y.trail==="flame"&&f(e,"launched");continue}e[l+21]===b3&&f(e,"hit"),n[l+5]>>16<mn!=e[l+5]>>16<mn&&f(e,"splash")}for(let c=0;c<2048;c++){let l=cn(c);e[l+0]&&!n[l+0]&&r.push({type:"shot",kind:e[l+1]===1?"player":"enemy",x:e[l+2]>>16,y:e[l+3]>>16,z:e[l+4]>>16})}let o=e[3]>>16,a=e[4]>>16;e[5]>n[5]&&r.push({type:"playerHit",kind:"player",x:o,y:a,z:0});for(let c of t.signals)ji(e,t,c)&&r.push({type:"signal",kind:c,x:o,y:a,z:0});return r}var mn,b3,Gd=lt(()=>{"use strict";Xt();Qs();mn=150;b3=4});function N_(n){let e=new Float32Array(n*E0),t=0,i=0;return{data:e,FIELDS:E0,get head(){return t},get count(){return i},add(r){e.set([r.x,r.y,r.z,r.born,r.vx,r.vy,r.drag,r.gravity,r.life,r.from,r.to,r.cell,r.angle,r.spin,r.alpha,r.glow,...r.start,r.moved,...r.end,0],t*E0),t=(t+1)%n,i=Math.min(n,i+1)},clear(){e.fill(0),t=i=0}}}function Bc(...n){let e=2166136261;for(let t of n)e=Math.imul(e^(t|0),16777619)>>>0;return(t=0,i=1)=>{e=e+1831565813>>>0;let r=Math.imul(e^e>>>15,1|e);return r=r+Math.imul(r^r>>>7,61|r)^r,t+((r^r>>>14)>>>0)/4294967296*(i-t)}}function S0(n,e,t,i,r,s,o){let a=()=>Kn(n,e,t,i,s,o),c=[],l=Math.round(6+r*.45);c.push({...a(),cell:w0+Math.floor(n(0,3)),from:r*1.3,to:r*2.4,life:9,start:Wd,end:Is,glow:.7});for(let u=0;u<l;u++){let h=(u+n(0,.8))/l*6.283,d=r*n(.13,.19),f=Math.cos(h),m=Math.sin(h),y=u%3>0;c.push({...a(),x:e+f*r*.25,y:t+m*r*.25,vx:f*d,vy:m*d,drag:.2,gravity:-.004,cell:So+Math.floor(n(0,3)),from:r*.45,to:r*n(.6,.85),life:y?n(14,24):n(26,26+r*.7),start:y?Is:Xd,end:y?Xd:M0,alpha:y?.95:.7,glow:y?.45:0})}for(let u=0;u<l;u++){let h=n(0,6.283),d=r*n(.12,.3);c.push({...a(),vx:Math.cos(h)*d,vy:Math.sin(h)*d,drag:.08,gravity:.04,cell:Yd+Math.floor(n(0,4)),from:3.2,to:1,life:n(14,30),start:Wd,end:Is,glow:1})}return c}function D_(n,e,t,i,r,s){let o=i*(i>40?1.25:1.5),a=[{...Kn(n,e,mn-o*.38,t,r,s),angle:0,spin:0,cell:i>40?S3:i>20?w3:M3,from:o,to:o,life:i>40?78:i>20?48:34,start:oi,end:oi}],c=Math.round(8+i*.6),l=Math.sqrt(i);for(let u=0;u<c;u++){let h=n(-1,1);a.push({...Kn(n,e+h*i*.4,mn,t,r,s),vx:h*i*.035,vy:-n(.6,1)*l*.62*(1-Math.abs(h)*.5),gravity:.13,cell:T0,from:2+l*.4,to:2+l*n(.5,1.1),life:n(24,30+l*2),start:oi,end:oi,alpha:.9})}if(i>20)for(let u=0;u<i/9;u++)a.push({...Kn(n,e+n(-.35,.35)*i,mn-2,t-1,r+n(0,12),s),vx:n(-.25,.25),vy:-n(.1,.35),drag:.03,cell:E3,from:i*.2,to:i*n(.45,.7),life:n(46,80),alpha:.4});return a}function kc(n,e,t,i){let r=Bc(t,n.x,n.y,n.type.length*31+n.type.charCodeAt(0)),s=Kn(r,n.x,n.y,n.z,t,i);switch(n.type){case"blast":return S0(r,n.x,n.y,n.z,n.value,t,i);case"died":return!e||e.explosion==="none"?[]:S0(r,n.x,n.y,n.z,e.explosion==="big"?A3/2:11,t,i);case"splash":return D_(r,n.x,n.z,e?.splash??12,t,i);case"playerHit":return S0(r,n.x,n.y,n.z,13,t,i);case"hit":{let[o,a]=e?.struck??[6,3],c=n.x-o,l=n.y+r(-a,a);return e?.faint?[{...s,x:c,y:l,z:n.z-24,cell:C_,from:5,to:8,life:4,start:oi,end:I_,glow:.9}]:[{...s,x:c,y:l,z:n.z-24,cell:C_,from:9,to:15,life:5,start:oi,end:I_,glow:.9},...[0,1].map(()=>({...Kn(r,c,l,n.z-24,t,i),vx:-r(.8,2.4),vy:r(-1.4,1.4),gravity:.05,cell:Yd+Math.floor(r(0,4)),from:2.6,to:.8,life:r(9,16),start:oi,end:Is,glow:1}))]}case"shot":return n.kind==="enemy"?[{...s,cell:w0,from:4,to:10,life:6,start:Wd,end:Is,glow:1}]:[];default:return[]}}function $d(n,e,t,i,r,s){let o=Bc(r,e,i,n.length);return n==="splash"?D_(o,e,i,60,r,s):Array.from({length:9},()=>({...Kn(o,e+o(-70,70),t+o(-4,8),i,r,s),vx:o(-.4,.4),vy:o(.3,1.1),drag:.03,cell:So+Math.floor(o(0,3)),from:9,to:o(24,38),life:o(40,65),start:qd,end:qd,alpha:.75}))}function Kd(n,e,t,i,r){let s=Bc(i,n,e,53),o=()=>Kn(s,n,e,t,i,r),a=[1,.45,.55],c=[.62,.12,.7];return[{...o(),cell:w0,from:18,to:50,life:9,start:oi,end:a,glow:.8},...Array.from({length:30},(l,u)=>{let h=u/30*6.283+s(0,.2),d=s(2,7);return{...o(),vx:Math.cos(h)*d,vy:Math.sin(h)*d,drag:.05,gravity:.05,cell:Yd+Math.floor(s(0,4)),from:s(7,14),to:3,life:s(24,60),start:oi,end:u%2?a:c,glow:.8}})]}function O_(n,e,t,i){let r=Math.min(1,(e-(mn-P_))/(P_-12)),s=Bc(t,Math.round(n*8),Math.round(e*8),41);return r<=0?[]:Array.from({length:Math.floor(r*3+s())},()=>({...Kn(s,n+s(-14,8),mn,s(-8,8),t,i),vx:-s(.5,1.9),vy:-s(.5,.8+r*1.3),gravity:.09,cell:T0,from:s(2,4),to:s(5,6+r*5),life:s(14,28),start:oi,end:oi,alpha:.55+.4*r}))}function U_(n,e,t){let i=Math.hypot(n.vx,n.vy),r=[];if(i<.5)return r;let s=n.x-n.vx/i*7,o=n.y-n.vy/i*7;for(let a=Math.min(t,L_);a>=0;a--){let c={x:s-n.vx*a,y:o-n.vy*a,vx:n.vx*(1-1.4/i),vy:n.vy*(1-1.4/i),drag:0,gravity:0,born:e-a,angle:0,spin:0,cell:T3,moved:0,glow:.3};r.push({...c,z:n.z,from:6,to:1.2,life:L_,start:Is,end:Xd,alpha:.9}),a<=14&&r.push({...c,z:n.z-.5,from:4.2,to:1,life:14,start:[1,1,.86],end:[1,.86,.36],alpha:1})}return r}function F_(n,e,t,i){let r=Bc(t,Math.round(n.x*8),Math.round(n.y*8),77);if(e.trail==="flame"){let s=Math.hypot(n.vx,n.vy);return s<.5?[]:t%2?[]:[{...Kn(r,n.x-n.vx/s*7,n.y-n.vy/s*7,n.z+2,t,i),vy:-.05,cell:So+Math.floor(r(0,3)),from:3.5,to:9,life:26,start:oi,end:Vd,alpha:.4}]}if(e.trail==="fire"&&n.y<=mn)return[...t%2?[]:[{...Kn(r,n.x+r(-18,26),n.y-r(4,14),n.z-r(4,14),t,i),vy:-r(.4,.9),cell:So+Math.floor(r(0,3)),from:r(9,15),to:4,life:22,start:Is,end:Xd,alpha:.95,glow:.4}],...t%4?[]:[{...Kn(r,n.x+r(-10,24),n.y-18,n.z-6,t,i),vx:r(.1,.4),vy:-r(.4,.8),drag:.01,cell:So+Math.floor(r(0,3)),from:9,to:r(24,34),life:70,start:M0,end:Vd,alpha:.8}]];if(e.trail==="smoke"){let s=n.health<.36?3:n.health<.52?6:n.health<.76?12:0;if(!s||t%s||n.y>mn)return[];let o=[{...Kn(r,n.x+r(6,16),n.y-10,n.z+6,t,i),vx:r(.2,.6),vy:-r(.35,.6),drag:.02,cell:So+Math.floor(r(0,3)),from:8,to:r(20,30),life:56,start:n.health<.36?M0:Vd,end:Vd,alpha:.85}];return n.health<.36&&t%9===0&&o.push({...Kn(r,n.x+r(-8,14),n.y+r(-10,6),n.z-24,t,i),vx:r(-1,1),vy:-r(.4,1.4),gravity:.08,cell:Yd+Math.floor(r(0,4)),from:3,to:1,life:20,start:Wd,end:Is,glow:1}),o}if(e.trail==="dust"&&n.y<0&&t%3===0)return[{...Kn(r,n.x+r(-10,10),1,n.z,t,i),vx:r(-.2,.2),vy:r(.3,.8),drag:.03,cell:So+Math.floor(r(0,3)),from:4,to:12,life:34,start:qd,end:qd,alpha:.6}];if(e.dives&&n.y>mn&&t%3===0){let s=zd(n.x,n.y);return[{...Kn(r,s.x+r(-4,4),mn-1,s.z,t,i),vy:-r(.1,.3),cell:T0,from:3,to:7,life:20,start:oi,end:R3,alpha:.95}]}return[]}var So,E3,w0,C_,S3,M3,w3,T0,Yd,T3,A3,Wd,Is,Xd,Vd,M0,qd,oi,R3,I_,E0,Kn,P_,L_,Ha=lt(()=>{"use strict";Gd();So=0,E3=3,w0=4,C_=7,S3=8,M3=9,w3=10,T0=11,Yd=12,T3=-1,A3=60,Wd=[1,.95,.78],Is=[1,.52,.16],Xd=[.62,.2,.1],Vd=[.46,.45,.46],M0=[.22,.21,.23],qd=[.72,.69,.64],oi=[1,1,1],R3=[.75,.9,1],I_=[.5,.91,1],E0=24;Kn=(n,e,t,i,r,s)=>({x:e,y:t,z:i,vx:0,vy:0,drag:0,gravity:0,born:r,life:20,from:4,to:8,angle:n(0,6.28),spin:n(-.02,.02),start:oi,end:oi,alpha:1,glow:0,cell:0,moved:s});P_=34;L_=19});function k_(){let n=20151210,e=()=>(n=Math.imul(n^n>>>15,739982445)+2654435769|0,(n>>>0)/2**32),t=[];for(let[i,r]of C3.entries()){let s=t.length,o=0,a;for(;;){let u=r.kinds.filter(y=>y!==a),h=u[Math.floor(e()*u.length)],d=.9+e()*.25,f=Hc[h]*d;if(o+2*f+r.gap>3600)break;let m=e();t.push({kind:h,scale:d,x:o+f,z:r.z+(e()-.5)*30,high:P3[h]*r.high*(.8+e()*.4),turn:(e()<.75?-1:1)*(.25+e()*.3),tint:m<.66?0:m<.83?1:2,orange:h==="saucer"}),o+=2*f+r.gap*(.6+e()*1.4),a=h}let c=t.slice(s).filter(u=>u.kind!=="saucer"),l=t.slice(0,s).filter(u=>u.orange&&u.kind!=="saucer"&&u.z<r.z+330);for(let u=i%3,h=-9;u<c.length-2;u++){let d=l.every(f=>{let m=Math.abs(f.x-c[u].x);return Math.min(m,3600-m)>I3});u-h>2&&d&&(c[u].orange=!0,h=u)}}return t}var Hc,B_,C3,I3,P3,Mo=lt(()=>{"use strict";Hc={round:38,sail:50,curved:46,slab:40,tall:30,saucer:56,arch:62,stalk:60},B_=[15987958,15327161,11855082],C3=[{z:-1350,gap:46,high:.85,kinds:["round","sail","curved","saucer","slab","round","arch"]},{z:-1480,gap:26,high:.9,kinds:["slab","tall","round","curved","arch","sail"]},{z:-1610,gap:14,high:.85,kinds:["tall","slab","round","slab","curved"]},{z:-1750,gap:8,high:.75,kinds:["slab","round","tall","slab"]},{z:-1890,gap:4,high:.65,kinds:["slab","tall","slab","round"]},{z:-2080,gap:6,high:.55,kinds:["round","slab","tall","arch"]},{z:-2270,gap:8,high:.55,kinds:["slab","round","slab","tall"]},{z:-2480,gap:8,high:.55,kinds:["tall","slab","round","slab"]}],I3=100,P3={round:120,sail:165,curved:150,slab:135,tall:215,saucer:26,arch:135,stalk:135}});function Wc(n,e){let t=n<wo,i=t?(n>>1)-V_:n-wo>>1,r=n%2?1:-1,s=i>=(t?Gc:Gc/2),o=s?0:Math.max(0,e-(t?X_(i):20+(Gc/2-1-i)*16)-(r>0?6:0)),a=t?-30-i*Ps:-66-i*Ps*2,c=Ps/2,l=o*o*(t?.02:.009);return{deck:t,stays:s,drop:l,x:br+r*(t?Zn/2:Zn-32)-Vc(e),y:(t?(zc(a-c)+zc(a+c))/2:8-za+zc(a))-l,z:a,pitch:t?Math.atan2(zc(a-c)-zc(a+c),Ps):0,turn:r*Math.min(.9,o*(t?.005:.007)),gone:Vc(e)>=I0||!s&&(e>=700||l>320)}}var Gc,G_,V_,wo,R0,C0,Ps,br,Zn,za,Ls,W_,zc,Ga,I0,Vc,X_,L3,H_,N3,mi,q_,Y_,D3,z_,A0,$_,Zd=lt(()=>{"use strict";Mo();Gc=12,G_=21,V_=2,wo=(G_+V_)*2,R0=G_-1,C0=wo+R0,Ps=60,br=20,Zn=190,za=88,Ls=-Gc*Ps,W_=-46,zc=n=>{let e=Math.min(1,Math.max(0,(Ls-n)/(Ls- -1250)));return za+(W_-za)*e*e*(3-2*e)},Ga=-6e3,I0=1200,Vc=n=>n<Ga+I0?n-Ga:n,X_=n=>4+(Gc-1-n)*8,L3=.25,H_=-60,N3=126,mi=n=>n.toFixed(4),q_=`
  float shadow(float x, float z, float moved) {
    float high = mix(${mi(za-H_)}, ${mi(W_-H_)}, smoothstep(0.0, 1.0, (${mi(Ls)} - z) / ${mi(Ls- -1250)}));
    float dark = z <= ${mi(Ls)} ? 1.0 : 1.0 - clamp((moved - (${mi(X_(-.5))} + z * ${mi(8/Ps)})) / ${mi(N3)}, 0.0, 1.0);
    float past = moved < ${mi(Ga+I0)} ? moved - ${mi(Ga)} : moved;
    float soft = 2.0 + high * 0.05;
    return dark * smoothstep(${mi(Zn)} + soft, ${mi(Zn)} - soft, abs(x + past - ${mi(br)} - ${mi(L3)} * high));
  }`,Y_={right:0,left:0,lean:0},D3=80,z_=45,A0=(n,e)=>Math.min(1,Math.max(0,n/e)),$_=(n,e)=>({right:A0(n,z_),left:A0(n-D3,z_),lean:A0(e,90)})});var P0=lt(()=>{"use strict"});function jn(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new bt;c.morphTargetsRelative=a;let l=0;for(let u=0;u<n.length;++u){let h=n[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(t){let u=0,h=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=n[d].attributes.position.count}c.setIndex(h)}for(let u in s){let h=K_(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let y=0;y<o[u].length;++y)f.push(o[u][y][d]);let m=K_(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}}return c}function K_(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new fn(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let d=0,f=u.count;d<f;d++)for(let m=0;m<t;m++){let y=u.getComponent(d,m);a.setComponent(d+h,m,y)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function jd(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count,o=0,a=Object.keys(n.attributes),c=[],l=new Map,u=[],h=["getX","getY","getZ","getW"],d=e*.5,f=Math.log10(1/e),m=Math.pow(10,f),y=d*m;for(let p=0;p<s;p++){let v=i?i.getX(p):p,x="";for(let _=0,E=a.length;_<E;_++){let M=a[_],b=n.getAttribute(M),S=b.itemSize;for(let R=0;R<S;R++)x+=`${Math.trunc(b[h[R]](v)*m+y)},`}x in t?u.push(t[x]):(c.push(v),t[x]=o,u.push(o),o++)}let g=n.clone();for(let p in n.attributes)g.setAttribute(p,Z_(n.attributes[p],c,l));for(let p in n.morphAttributes)g.morphAttributes[p]=n.morphAttributes[p].map(v=>Z_(v,c,l));return g.setIndex(u),g}function L0(n,e){if(e===Xm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Oa||e===Cc){let t=n.getIndex();if(t===null){let s=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)s.push(a);n.setIndex(s),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===Oa)for(let s=1;s<=i;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(r),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function Z_(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,r=i?n.data:n,s=i?r.stride:n.itemSize,o=i?t.get(r):void 0;if(o===void 0){let c=new r.array.constructor(e.length*s);for(let l=0;l<e.length;l++)for(let u=0;u<s;u++)c[l*s+u]=r.array[e[l]*s+u];o=i?new r.constructor(c,s,r.meshPerAttribute):new n.constructor(c,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(r.usage),i&&t.set(r,o)}let a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}var Zr=lt(()=>{ut()});function Vi(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Xc.copy(e),Xc[i]=0,Xc.normalize();let l=.5*o/(o+a),u=1-Xc.angleTo(n)/c;return Math.sign(Xc[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Xc,Jd,j_=lt(()=>{ut();Xc=new D;Jd=class n extends Kt{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new D,l=new D,u=new D(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,y=new D,g=.5/o;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*s,h[p+1]=u.y*Math.sign(c.y)+l.y*s,h[p+2]=u.z*Math.sign(c.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:y.set(1,0,0),f[v+0]=Vi(y,l,"z","y",s,i),f[v+1]=1-Vi(y,l,"y","z",s,t);break;case 1:y.set(-1,0,0),f[v+0]=1-Vi(y,l,"z","y",s,i),f[v+1]=1-Vi(y,l,"y","z",s,t);break;case 2:y.set(0,1,0),f[v+0]=1-Vi(y,l,"x","z",s,e),f[v+1]=Vi(y,l,"z","x",s,i);break;case 3:y.set(0,-1,0),f[v+0]=1-Vi(y,l,"x","z",s,e),f[v+1]=1-Vi(y,l,"z","x",s,i);break;case 4:y.set(0,0,1),f[v+0]=1-Vi(y,l,"x","y",s,e),f[v+1]=1-Vi(y,l,"y","x",s,t);break;case 5:y.set(0,0,-1),f[v+0]=Vi(y,l,"x","y",s,e),f[v+1]=1-Vi(y,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}}});function U3(n=256){let e=(c,l)=>(c%l+l)%l,t=(c,l,u)=>{let h=Math.sin(c*127.1+l*311.7+u*74.7)*43758.5453;return h-Math.floor(h)},i=(c,l,u,h)=>{let d=c/n*u,f=l/n*u,m=Math.floor(d),y=Math.floor(f),g=d-m,p=f-y,v=g*g*(3-2*g),x=p*p*(3-2*p),_=(E,M)=>t(e(m+E,u),e(y+M,u),h);return(_(0,0)*(1-v)+_(1,0)*v)*(1-x)+(_(0,1)*(1-v)+_(1,1)*v)*x},r=new Float32Array(n*n),s=new Float32Array(n*n),o=new Uint8Array(n*n*4);for(let c=0;c<n;c++)for(let l=0;l<n;l++)for(let u=0,h=.5,d=5;u<5;u++,h/=2,d*=2)r[c*n+l]+=h*i(l,c,d,u),s[c*n+l]+=h*(1-Math.abs(2*i(l,c,d,u+9)-1));for(let c=0;c<n;c++)for(let l=0;l<n;l++){let u=c*n+l,h=d=>128+(d-r[u])*1500;o.set([r[u]*255,s[u]*255,h(r[c*n+e(l+1,n)]),h(r[e(c+1,n)*n+l])].map(d=>Math.max(0,Math.min(255,d))),u*4)}let a=new Es(o,n,n);return a.wrapS=a.wrapT=zi,a.magFilter=Qt,a.minFilter=Yn,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}function ib(n,e,t,i,r,s){qc=[...qc,{x:n,y:e,z:t,moved:i,tick:r,force:Math.min(1.6,s/13)}].slice(1-Hn)}function rb(){qc=[]}function sb(n,e,t){Ii.clock.value=n/60,Ii.lamps.value.forEach((i,r)=>{let s=qc[r],o=s?n-s.tick:0;r===Hn-1?i.set(t.x+16,t.y,6,t.on?.35*an.fire.light*(.8+.2*Math.sin(n*2.1)):0):s&&o<45?i.set(s.x-160+s.moved-e,90-s.y,14-s.z,s.force*an.fire.light*Math.exp(-o/11)):i.w=0})}function lb(n){let{sun:e,glow:t}=Ii,{smoothstep:i}=kn;return ef.at.copy(e.value).multiplyScalar(ab).add(n),ef.colour.setRGB(1,.95-.13*t.value,.82-.26*t.value),ef.strength=i(e.value.y,-.03,.03)*(1-i(Ii.grey.value,.25,.5)),ef}function cb(n,e,t,i,r=0){Ii.grey.value=r,Ii.day.value.copy(i),Ii.sun.value.copy(n),Ii.glow.value=e,Ii.signs.value.setRGB(0,0,0),Ii.drama.value=t,Ii.noon.value=kn.smoothstep(n.y,.125,.3)}var an,Qd,O3,J_,Hn,Ii,pt,Wa,Ct,jr,tf,Q_,eb,tb,Xa,nb,qc,ob,ab,ef,ln=lt(()=>{"use strict";ut();an={metal:{value:.95,sat:1.05,shadow:.12,mid:.36,high:.4,soft:.5,streak:.5,core:.25,glint:1,edge:.45,plates:.6,wear:.6,sky:[1,.72,.5],ground:[.16,.07,.1],rim:[2.1,.95,.3],from:[.75,.4,-.35],wide:.34},fire:{light:2,size:1.7,hot:1,halo:1},sky:{value:.95,sat:1.25},sea:{near:2366008,mid:6040640,swell:1.2,path:1.2,mirror:.34}},Qd={near:3164336,mid:6255316,dayNear:1860270,dayMid:4888268},O3={16722456:1,4837631:1,16723888:1,16748502:1,16765166:1,14221284:1,15222330:1,6160288:1,3104126:2,4026260:2,12174541:3,16052196:4,14702138:4,14721084:4,15924223:4,15920610:4,13225686:5,12173515:5,9081765:5,11384e3:5,9147084:5,7037788:5,9410815:1},J_=n=>O3[n]??0;Hn=4,Ii={grain:{value:U3()},lamps:{value:Array.from({length:Hn},()=>new Rt)},hues:{value:Array.from({length:Hn},()=>new D(1,.62,.28))},sun:{value:new D(.33,0,-1)},signs:{value:new Ee(0,0,0)},glow:{value:0},clock:{value:0},drama:{value:0},noon:{value:0},grey:{value:0},day:{value:new Ee(1,1,1)}};Ii.hues.value[Hn-1].set(.45,.85,1);pt=()=>Ii,Wa=n=>jr([n>>16,n>>8&255,n&255].map(e=>e/255)),Ct=n=>n.toFixed(4),jr=n=>`vec3(${n.map(Ct).join(",")})`,tf=(n=>`
  uniform sampler2D grain; uniform float glow; uniform vec4 lamps[${Hn}]; uniform vec3 hues[${Hn}];
  float dice(vec2 i) { return fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453); }
  vec3 metal(vec3 c, vec3 n, vec3 w, vec3 o, vec3 on, vec3 light, float kind, float plates) {
    vec3 e = normalize(cameraPosition - w), r = reflect(-e, n);
    float f = 1.0 - max(dot(n, e), 0.0);
    if (kind > 0.5 && kind < 1.5) return mix(mix(c, vec3(1.0), 0.8), c, smoothstep(0.02, 0.32, f)) * (1.05 - 0.45 * smoothstep(0.6, 1.0, f)); 
    float l = dot(n, normalize(vec3(-0.35, 0.8, 0.5)));
    bool glass = kind > 1.5 && kind < 2.5, cloth = kind > 3.5 && kind < 4.5, smoothed = kind > 4.5;
    float grey = dot(c, vec3(0.3, 0.59, 0.11));
    c = max(mix(vec3(grey), c, ${Ct(n.sat)}), 0.0) * ${Ct(n.value)};
    vec2 q = abs(on.y) > 0.7 ? o.xz : abs(on.x) > 0.7 ? o.zy : o.xy, g = texture2D(grain, q * 0.047).rg;
    if (cloth) return c * light * (0.5 + 0.35 * smoothstep(-0.4, 0.5, l) + 0.25 * smoothstep(0.3, 0.9, l)) + ${jr(n.rim)} * 0.35 * smoothstep(0.5, 0.95, f) * max(0.0, dot(n, ${jr(n.from)}));
    
    vec2 z = q / vec2(34.0, 26.0) + 0.37;
    vec2 k = abs(fract(z) - 0.5), wide = fwidth(z) * 0.8 + 0.004;
    float seam = max(smoothstep(0.5 - wide.x, 0.5, k.x), smoothstep(0.5 - wide.y, 0.5, k.y)) * plates * (glass ? 0.0 : 1.0) * ${Ct(n.plates)} * (1.0 - smoothstep(0.12, 0.4, max(wide.x, wide.y)));
    c *= 1.0 + (dice(floor(z)) - 0.5) * 0.12 * ${Ct(n.plates)} * plates;
    if (smoothed) {
      vec3 d = c * light * mix(vec3(0.40, 0.45, 0.58), vec3(1.08), smoothstep(-0.75, 0.75, l)) * (1.0 - 0.4 * seam);
      for (int i = 0; i < ${Hn}; i++) { vec3 to = lamps[i].xyz - w; d += hues[i] * lamps[i].w / (1.0 + dot(to, to) * 0.0011) * c * 0.8 * smoothstep(-0.25, 0.9, dot(n, normalize(to))); }
      return d;
    }
    c *= 1.0 - ${Ct(n.wear)} * smoothstep(0.42, 0.62, g.r) * 0.4;
    vec3 back = light * clamp(0.12 + glow * 2.0, 0.0, 1.0) * 1.3; 
    
    float tone = ${Ct(n.shadow)} + ${Ct(n.mid)} * smoothstep(-0.1 - ${Ct(n.soft)}, 0.1 + ${Ct(n.soft)}, l) + ${Ct(n.high)} * smoothstep(0.62 - ${Ct(n.soft)} * 0.5, 0.64 + ${Ct(n.soft)} * 0.5, l);
    float h = r.y + (g.r - 0.45) * ${Ct(n.wear)} * 0.4, streak = smoothstep(0.04, 0.06 + ${Ct(n.soft)} * 0.3, h) * (1.0 - smoothstep(0.26, 0.3 + ${Ct(n.soft)}, h));
    float core = smoothstep(-0.5, -0.3 + ${Ct(n.soft)} * 0.2, h) * (1.0 - smoothstep(-0.02, 0.05, h));
    vec3 d = c * tone * 1.25 + c * ${jr(n.ground)} * 1.6 * smoothstep(0.1, -0.7, n.y);
    d *= 1.0 - ${Ct(n.core)} * core;
    d += (c * 0.75 + 0.12) * ${jr(n.sky)} * streak * (glass ? 1.1 : ${Ct(n.streak)});
    d *= 1.0 - 0.62 * seam;
    d *= 1.0 - ${Ct(n.edge)} * smoothstep(0.5, 0.96, f);
    d *= light;
    d += c * back * ${jr(n.rim)} * 0.7 * smoothstep(-0.1, 0.8, dot(n, normalize(${jr(n.from)})));
    d += back * ${jr(n.rim)} * smoothstep(${Ct(n.wide)}, ${Ct(n.wide+.3)}, f) * smoothstep(0.05, 0.6, dot(n, normalize(${jr(n.from)}))) * (0.45 + c * 0.6);
    d += vec3(1.0, 0.98, 0.94) * ${Ct(n.glint)} * smoothstep(0.955, 0.985, dot(r, normalize(vec3(-0.35, 0.8, 0.5)))) * (glass ? 1.0 : 0.75);
    for (int i = 0; i < ${Hn}; i++) { vec3 to = lamps[i].xyz - w; float a = lamps[i].w / (1.0 + dot(to, to) * 0.0011); d += hues[i] * a * (c * 0.8 + 0.1) * smoothstep(-0.25, 0.9, dot(n, normalize(to))); }
    return d;
  }`)(an.metal),Q_=(n=>`
  uniform sampler2D grain; uniform float clock; uniform float drama, noon, grey;
  float deck(vec3 n) { return grey > 0.0 ? smoothstep(0.0, 0.3, grey * 2.0 - 1.05 + 0.75 * n.x + 0.9 * (texture2D(grain, n.xz / (max(n.y, 0.0) + 0.16) * 0.06 + clock * vec2(0.0012, 0.0)).r - 0.45)) : 0.0; } 
  vec3 heaven(vec3 n, vec3 foot, vec3 top, vec3 sun, float glow) {
    float s = max(dot(n, normalize(vec3(sun.x, max(sun.y, 0.0), sun.z))), 0.0), y = max(n.y, 0.0), near = pow(s, 14.0);
    vec3 c = mix(foot, top, smoothstep(0.0, 0.24, y));
    c = max(mix(vec3(dot(c, vec3(0.3, 0.59, 0.11))), c, ${Ct(n.sat)}), 0.0) * ${Ct(n.value)};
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
  }`)(an.sky),eb=(n=>`float dim = 0.3 + 0.75 * dot(light, vec3(0.34)); vec3 near = mix(mix(${Wa(Qd.near)}, ${Wa(Qd.dayNear)}, (1.0 - glow) * smoothstep(0.8, 1.0, light.g)), ${Wa(n.near)}, drama) * dim, mid = mix(mix(${Wa(Qd.mid)}, ${Wa(Qd.dayMid)}, (1.0 - glow) * smoothstep(0.8, 1.0, light.g)), ${Wa(n.mid)}, drama) * dim;`)(an.sea),tb=`float out1 = smoothstep(0.0, 1.0, log2(1.0 + away / 260.0) / 3.6);
    vec3 low1 = mix(vec3(0.02, 0.15, 0.42), vec3(0.04, 0.40, 0.62), out1), high1 = mix(vec3(0.05, 0.44, 0.64), vec3(0.18, 0.71, 0.75), pow(out1, 0.75)); `,Xa=((n,e)=>`
  uniform float glow, drama, noon;
  vec3 seaAt(vec3 far, vec3 light, float away) {
    ${eb}
    far = mix(vec3(dot(far, vec3(0.34))), far, ${Ct(Math.min(1,e.sat))}) * ${Ct(e.value)};
    vec3 c = mix(mix(near, mid, 0.5), mix(near, mid, 0.35), 0.75 * smoothstep(350.0, 2400.0, away));
    ${tb}
    c = mix(c, mix(low1, high1, 0.55) * dim, noon);
    far = mix(far, vec3(0.42, 0.80, 0.90), noon * 0.75);
    c = mix(c, far, ${Ct(n.mirror)} * pow(1.0 - 60.0 / length(vec2(away + 336.0, 60.0)), 3.0));
    return mix(c, far, ${Ct(n.mirror)} * 0.9 * smoothstep(700.0, 5000.0, away));
  }`)(an.sea,an.sky),nb=((n,e)=>`
  uniform sampler2D grain; uniform vec3 sun; uniform float glow; uniform float drama, noon;
  vec3 water(vec3 far, vec3 light, vec2 p, float flown, float time, float away, float shade) {
    vec2 q = vec2(p.x + flown, p.y); ${eb}
    far = mix(vec3(dot(far, vec3(0.34))), far, ${Ct(Math.min(1,e.sat))}) * ${Ct(e.value)};
    vec4 a = texture2D(grain, q * vec2(0.0031, 0.0046) + time * vec2(0.006, 0.009)), b = texture2D(grain, (q + q.yx * vec2(0.21, -0.33)) * vec2(0.0083, 0.0127) - time * vec2(0.013, 0.012)), d = texture2D(grain, q * vec2(0.027, 0.049) + time * vec2(0.02, -0.03));
    float soft = 1.0 - smoothstep(150.0, 2200.0, away), calm = (1.0 - glow) * smoothstep(0.8, 1.0, light.g), hill = dot(vec3(a.r, b.r, d.r), mix(vec3(0.5, 0.32, 0.18), vec3(0.3, 0.4, 0.3), calm)); 
    vec2 slope = ((a.ba - 0.5) * 0.9 + (b.ba - 0.5) * 0.8 + (d.ba - 0.5) * 0.6) * ${Ct(n.swell)};
    vec3 n = normalize(vec3(-slope.x, 1.6, -slope.y)), e = normalize(vec3(cameraPosition.x - p.x, cameraPosition.y + 60.0, cameraPosition.z - p.y)), r = reflect(-e, n);
    float mirror = pow(1.0 - max(dot(n, e), 0.0), 3.0);
    vec3 c = mix(near * mix(0.8, 0.55, drama), mid * mix(1.05, 1.2, drama), smoothstep(0.34 - 0.16 * calm, 0.62 + 0.14 * calm, hill + slope.y * mix(0.25, 0.4, calm)));
    
    
    c = mix(c, mix(near, mid, 0.35), 0.75 * smoothstep(350.0, 2400.0, away)); 
    
    ${tb}
    c = mix(c, mix(low1, high1, mix(smoothstep(0.24, 0.72, hill + slope.y * 0.4), 0.6, 0.8 * smoothstep(350.0, 2400.0, away))) * dim, noon);
    far = mix(far, vec3(0.42, 0.80, 0.90), noon * 0.75);
    c = mix(c, far, clamp(mirror * ${Ct(n.mirror)}, 0.0, 0.8));
    c = mix(c, far, ${Ct(n.mirror)} * 0.9 * smoothstep(700.0, 5000.0, away));
    
    vec3 low = normalize(vec3(sun.x, max(sun.y, 0.0) + 0.05, sun.z));
    
    vec2 to = normalize(p - cameraPosition.xz), at = normalize(sun.xz);
    float off = (to.x * at.y - to.y * at.x) / (0.045 + 0.075 * exp(-away / 500.0)) + slope.x * 1.6 * soft, road = dot(to, at) > 0.0 ? exp(-off * off) * (0.75 + 0.25 * soft) : 0.0;
    float gold = road * mix(0.45, 0.12 + 1.5 * smoothstep(0.48, 0.6, b.r * 0.55 + d.r * 0.45), soft) * ${Ct(n.path)} * glow; c *= 1.0 - vec3(0.3, 0.55, 0.85) * (1.0 - drama) * min(gold, 1.0); 
    c += vec3(1.0, 0.6, 0.26) * gold;
    
    float lane = dot(to, at) > 0.0 ? exp(-pow((to.x * at.y - to.y * at.x) / 0.17 + slope.x * 0.8, 2.0)) : 0.0;
    float s1 = texture2D(grain, (q + q.yx * vec2(0.13, 0.05)) * vec2(0.0171, 0.071) + time * vec2(0.03, -0.02)).r, s2 = texture2D(grain, (q - q.yx * vec2(0.31, 0.04)) * vec2(0.0093, 0.043) - time * vec2(0.02, 0.03) + 0.5).r;
    float spark = mix(0.10, smoothstep(0.585, 0.66, s1 * 0.5 + s2 * 0.3 + b.r * 0.2 + 0.035 * lane), soft);
    c += vec3(1.0, 0.86, 0.52) * noon * lane * (spark * 0.62 + 0.07) * (1.0 - shade);
    return c * (1.0 - shade * mix(0.3, 0.66, smoothstep(200.0, 1150.0, -p.y))); 
  }`)(an.sea,an.sky),qc=[];ob=(n,e)=>qc.map(t=>({x:t.x-160+t.moved-e,y:90-t.y,z:10-t.z,force:t.force,left:Math.exp(-(n-t.tick)/7)})).filter(t=>t.left>.02),ab=5e3,ef={at:new D,radius:ab*.0424,colour:new Ee,strength:0}});var F3,nf,To,ub,hb,db,fb=lt(()=>{"use strict";ut();ln();F3={steps:[[[.16,.08,.22],[.02,.01,.06]],[[.4,.22,.5],[.02,.01,.08]],[[.78,.62,.8],[0,0,.04]],[[1.16,1.12,1.04],[.06,.03,.01]],[[1.42,1.32,1.14],[.3,.27,.18]]],cuts:[-.45,-.14,.2,.5],engine:.5,lift:.022,edge:.78,glint:1},nf=n=>`vec3(${n.map(e=>e.toFixed(4)).join(",")})`,To=n=>n.toFixed(4),ub=(n=>`
  uniform vec4 lamps[${Hn}]; uniform vec3 hues[${Hn}];
  float cut(float at, float v) { float w = fwidth(v) * 0.7 + 0.0005; return smoothstep(at - w, at + w, v); }
  vec3 deep(vec3 c) { return c * ${nf(n.steps[0][0])} + ${nf(n.steps[0][1])}; }
  vec3 drawn(vec3 c, vec3 n, vec3 w, vec3 middle, float kind, vec3 light) {
    vec3 v = normalize(mat3(viewMatrix) * n);
    float l = dot(v, normalize(vec3(-0.5, 0.76, 0.42))), turned = 1.0 - v.z;
    if (kind > 0.5 && kind < 1.5) { 
      vec3 e = mix(c * vec3(0.5, 0.3, 0.42), c, cut(0.45, v.z));
      e = mix(e, mix(c, vec3(1.0, 0.72, 0.36), 0.6), cut(0.8, v.z)); e = mix(e, vec3(1.0, 0.95, 0.8), cut(0.93, v.z));
      return mix(e, vec3(1.0, 0.98, 0.92), cut(0.975, dot(v, normalize(vec3(-0.5, 0.6, 0.62)))));
    }
    vec3 to = w - middle;
    l = l * ${To(n.engine)} + clamp((to.y - to.x * 0.5) * ${To(n.lift)}, -0.35, 0.35);
    vec3 s = deep(c);
    ${n.steps.slice(1).map(([e,t],i)=>`s = mix(s, c * ${nf(e)} + ${nf(t)}, cut(${To(n.cuts[i])}, l));`).join(`
    `)}
    if (kind > 1.5 && kind < 2.5) s = mix(s, vec3(0.86, 0.95, 1.0), 0.75 * cut(0.0, 0.09 - abs(v.x * 0.8 - v.y * 0.6 + 0.62))); 
    s = mix(s, deep(c), cut(${To(n.edge)}, turned) * (1.0 - cut(0.35, l))); 
    s = mix(s, max(s, mix(c, vec3(1.0, 0.98, 0.92), 0.86)), ${To(n.glint)} * cut(0.972, dot(v, normalize(vec3(-0.42, 0.62, 0.66)))));
    s *= light;
    for (int i = 0; i < ${Hn}; i++) { 
      vec3 f = lamps[i].xyz - w; float a = lamps[i].w / (1.0 + dot(f, f) * 0.0011) * smoothstep(-0.2, 0.8, dot(n, normalize(f)));
      s += hues[i] * (c * 0.7 + 0.12) * (cut(0.16, a) * 0.28 + cut(0.45, a) * 0.42 + cut(0.95, a) * 0.6);
    }
    return s;
  }`)(F3),hb=(n,e)=>new Ce({uniforms:{...n,...pt()},vertexShader:`${e} attribute vec3 tint; attribute vec4 made; varying vec3 vN, vC, vState, vW, vO, vOn, vMid; varying vec4 vMade; varying float vH;
    void main() {
      mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position, 1.0), p = viewMatrix * w, mid = m * vec4(0.0, 0.0, 0.0, 1.0);
      vN = mat3(m) * normal; vC = tint; vState = instanceColor; vW = w.xyz; vO = position; vOn = normal; vMade = made; vMid = mid.xyz; vH = haze(-p.z); gl_Position = projectionMatrix * p;
    }`,fragmentShader:`uniform vec3 air, light; uniform float clock; varying vec3 vN, vC, vState, vW, vO, vOn, vMid; varying vec4 vMade; varying float vH; ${ub}
    void main() {
      if (vMade.w > 2.5 && vMade.w < 3.5) { 
        vec3 d = vO - vMade.xyz; vec2 q = abs(vOn.y) > 0.5 ? d.xz : d.xy; float t = clock * 7.0, r = length(q), a = abs(fract(atan(q.y, q.x) / 1.5708 + t) - 0.5) * 1.5708 * r;
        if (a > 0.9 + r * 0.03 && r > 1.6) discard;
      }
      vec3 c = drawn(vC, normalize(vN), vW, vMid, vMade.w, light), far = mix(vec3(dot(air, vec3(0.34))), air, ${To(Math.min(1,an.sky.sat))});
      c = mix(c, vec3(1.0, 0.25, 0.15), vState.g * 0.6);
      gl_FragColor = vec4(mix(mix(c, vec3(1.0), vState.r * 0.85), far, vH), 1.0);
    }`}),db=(n,e,t)=>new Ce({uniforms:{...n,...pt()},side:pn,vertexShader:`${e} attribute vec3 tint; varying vec3 vC; varying float vH;
    void main() { mat4 m = viewMatrix * modelMatrix * instanceMatrix; vec4 p = m * vec4(position + normal * ${To(t)}, 1.0); vC = tint; vH = haze(-p.z); gl_Position = projectionMatrix * p; }`,fragmentShader:`uniform vec3 air, light; varying vec3 vC; varying float vH; ${ub} void main() { gl_FragColor = vec4(mix(deep(vC) * light, air, vH), 1.0); }`})});function ai(n,e,t=.6){let i=n.map(([d,f])=>{let m=d.index?d.toNonIndexed():d,y=Pt(f),g=m.attributes.position.count;m.deleteAttribute("uv"),m.computeBoundingBox();let p=m.boundingBox.getCenter(new D),v=J_(f);return m.setAttribute("made",new Ge(Array.from({length:g},()=>[p.x,p.y,p.z,v]).flat(),4)),m.setAttribute("tint",new Ge(Array.from({length:g},()=>[y.r,y.g,y.b]).flat(),3)),m}),r=i.filter(d=>d.attributes.made.getW(0)!==3).map(d=>{let f=new bt().setAttribute("position",d.attributes.position),m=jd(f,.001);return m.computeVertexNormals(),m.setAttribute("tint",new Ge(Array.from({length:m.attributes.position.count},()=>[...d.attributes.tint.array.slice(0,3)]).flat(),3)),m}),s={air:{value:Pi.clone()},light:{value:Pt(16777215)},dim:{value:0},roof:{value:new D}},o=new Ut(jn(i),t?B3(s):new Ce({uniforms:s,vertexShader:`${Ns} attribute vec3 tint; varying vec3 vN, vC, vState; varying float vH;
      void main() {
        mat4 w = modelMatrix * instanceMatrix; vec4 p = viewMatrix * w * vec4(position, 1.0);
        vN = mat3(w) * normal; vC = tint; vState = instanceColor; vH = haze(-p.z); gl_Position = projectionMatrix * p;
      }`,fragmentShader:`uniform vec3 air, light; varying vec3 vN, vC, vState; varying float vH;
      void main() {
        float l = dot(normalize(vN), normalize(vec3(-0.4, 0.8, 0.45)));
        vec3 c = vC * (0.62 + 0.26 * smoothstep(-0.05, 0.05, l) + 0.18 * smoothstep(0.6, 0.66, l)) * light;
        c = mix(c, vec3(1.0, 0.25, 0.15), vState.g * 0.6);
        gl_FragColor = vec4(mix(mix(c, vec3(1.0), vState.r * 0.85), air, vH), 1.0);
      }`}),e);o.setColorAt(0,new Ee(0,0,0));let a=new Ut(jn(r),db(s,Ns,t*.75),e);a.instanceMatrix=o.instanceMatrix;for(let d of[a,o])d.frustumCulled=!1,d.count=0;let c=new Ee,l=new Ee(0,0,0),u=0,h=new $e().add(o);return{object:h,draw(){t&&(o.material=hb(s,Ns),h.add(a))},dim:s.dim,roof:s.roof.value,air:s.air.value,light:s.light.value,start(){u=0},put(d,f=0,m=0,y=0){u!==e&&(o.setMatrixAt(u,d),o.setColorAt(u++,f||m?c.setRGB(f,m,0):l))},done(){a.count=o.count=u,a.visible=o.visible=u>0,o.instanceMatrix.needsUpdate=o.instanceColor.needsUpdate=!0}}}var Pt,Pi,rf,Ns,Ds,ct,B3,bn=lt(()=>{"use strict";ut();j_();Zr();fb();ln();Pt=n=>new Ee().setHex(n,rn),Pi=Pt(12181234),rf=Pt(13759485),Ns="float haze(float d) { return clamp((d - 330.0) / 1500.0, 0.0, 1.0); }",Ds=(n,e=0,t=0,i=0,r=0,s=0,o=0)=>n.applyMatrix4(new Ue().makeRotationFromEuler(new nr(r,s,o)).setPosition(e,t,i)),ct=(n,e,t,i=0,r=0,s=0,o=0)=>Ds(new Jd(n,e,t,2,Math.min(1.2,Math.min(n,e,t)*.24)),i,r,s,0,0,o),B3=n=>new Ce({uniforms:{...n,...pt()},vertexShader:`${Ns} attribute vec3 tint; attribute vec4 made; varying vec3 vN, vC, vState, vW, vO, vOn; varying vec4 vMade; varying float vH;
    void main() {
      mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position, 1.0), p = viewMatrix * w;
      vN = mat3(m) * normal; vC = tint; vState = instanceColor; vW = w.xyz; vO = position; vOn = normal; vMade = made; vH = haze(-p.z); gl_Position = projectionMatrix * p;
    }`,fragmentShader:`uniform vec3 air, light, roof; uniform float clock, dim; varying vec3 vN, vC, vState, vW, vO, vOn; varying vec4 vMade; varying float vH; ${tf}
    void main() {
      if (vMade.w > 2.5 && vMade.w < 3.5) { 
        vec3 d = vO - vMade.xyz; vec2 q = abs(vOn.y) > 0.5 ? d.xz : d.xy; float r = length(q), a = abs(fract(atan(q.y, q.x) / 1.5708 + clock * 7.0) - 0.5) * 1.5708 * r;
        if (a > 0.9 + r * 0.03 && r > 1.6) discard;
      }
      vec3 c = metal(vC, normalize(vN), vW, vO, vOn, light, vMade.w, 1.0), far = mix(vec3(dot(air, vec3(0.34))), air, ${Math.min(1,an.sky.sat).toFixed(2)});
      
      float side = smoothstep(0.1, 0.9, normalize(vN).x * sign(vW.x - roof.x)), back = smoothstep(roof.y + 40.0, roof.y - 760.0, vW.z);
      c *= mix(vec3(1.0), mix(vec3(0.94, 0.95, 0.97), vec3(0.54, 0.58, 0.68), back), roof.z * (1.0 - 0.45 * side));
      c = mix(c, vec3(1.0, 0.25, 0.15), vState.g * 0.6);
      gl_FragColor = vec4(mix(mix(c, vec3(1.0), vState.r * 0.85), far, max(vH * (1.0 - roof.z), dim)), 1.0);
    }`})});function $c(n,e,t,i,r,s){let o=new bt,a=(c,l)=>new Ge(c,l);return o.setAttribute("position",a(n.flat(),3)).setAttribute("normal",a(e.flat(),3)).setAttribute("lift",a(t,1)).setAttribute("cell",a(i,2)).setAttribute("skin",a(n.map(()=>r),1)),s?o.setIndex(s).toNonIndexed():o}function Jr(n,e,t=0,i=0){let r=n.index?n.toNonIndexed():n,s=r.attributes.position.count,o=r.attributes.uv;return r.setAttribute("lift",new Ge(new Array(s).fill(t),1)).setAttribute("skin",new Ge(new Array(s).fill(e),1)),r.setAttribute("cell",new Ge(Array.from({length:s},(a,c)=>i?[o.getX(c)*i,o.getY(c)]:[0,0]).flat(),2)),r.deleteAttribute("uv"),r}function Yc(n,e,t,i=1){let r=n.map(([s,o,a])=>new me(s,o+a*_b));return $c(n.map(([s,o])=>[s,o,e]),n.map(()=>[0,0,Math.sign(e)]),n.map(s=>s[2]),n.flatMap(([s])=>[s/i,0]),t,Br.triangulateShape(r,[]).flat())}function D0(n,e,t){let i=[Yc(n,e/2,Er),Yc(n,-e/2,Er)];return n.forEach((r,s)=>{let o=n[(s+1)%n.length],a=o[1]-r[1]+(o[2]-r[2])*_b,c=o[0]-r[0],l=Math.hypot(c,a)||1,u=[a/l,-c/l,0],h=Math.abs(c)<.01&&Math.abs(o[2]-r[2])===1,d=Math.round(e/t);i.push($c([[r[0],r[1],e/2],[o[0],o[1],e/2],[o[0],o[1],-e/2],[r[0],r[1],-e/2]],[u,u,u,u],[r[2],o[2],o[2],r[2]],[0,0,0,0,d,0,d,0],h?sf:Er,[0,1,2,0,2,3]))}),i}function gb(n,e){let t=Math.round(n/12);return[...D0(mb(n),e,12),Yc(mb(n).map(([i,r,s])=>[i*.97,r,s]),e/2+.4,sf,n*.97/t),Jr(new Kt(5,1,9).translate(n/2+1,.5,0),Er,0),...bb(n/2+1.5),...Kc(-n/5,0),Ao(7,4,5,n/5,2,4)]}function Eb(n,e){let i=Array.from({length:33},(s,o)=>{let a=o/32*Math.PI*2;return[Math.sin(a),Math.cos(a)]});return i.slice(0,32).map(([s,o],a)=>{let[c,l]=i[a+1],u=[[s,0,o],[c,0,l],[c,0,l],[s,0,o]];return $c([[s*n,0,o*n],[c*n,0,l*n],[c*n,0,l*n],[s*n,0,o*n]],u,[0,0,1,1],new Array(8).fill(0),e,[0,1,2,0,2,3])})}function xb(n){return[...Eb(n,k3),Jr(new rr(n+.8,n+.8,7,32).translate(0,0,0),Er,1),...Kc(-4,0),Ao(8,4,5,n*.45,5,3),Ao(1.6,9,1.6,-n*.8,6,6),Ao(12,1.6,1.6,-n*.8-6,11,6)]}function vb(n,e){let i=[],r=[],s=[];for(let o=0;o<=10;o++){let a=o/10,c=2+40*(1-a)**2.1,l=n+3+16*(1-a)**2;i.push([-c,0,l],[c,0,l]),r.push(a*1.08,a*1.08),o&&s.push(2*o-2,2*o-1,2*o+1,2*o-2,2*o+1,2*o)}return $c(i,i.map(()=>[0,.25,.97]),r,i.flatMap(()=>[0,0]),H3,s).rotateY(e)}function N0(n,e,t=0){let i=r=>new fc(r.map(([s,o])=>new me(s*n,e+o*n)),32);return[Jr(i([[.45,.02],[.8,.12],[1,.24]]),Er,t),Jr(i([[1,.24],[.97,.42]]),pb,t,18),Jr(i([[.97,.42],[.94,.45]]),Er,t),Jr(i([[.94,.45],[.6,.6]]),pb,t,18),Jr(i([[.6,.6],[.55,.62],[0,.63]]),Er,t)]}function z3(){let t=(r,s)=>Sb(12,o=>{let a=o*2-1;return[-37+26*(1-Math.sqrt(1-a*a*.98))+s,0,1-o*r-(1-r)/2]}),i=(r,s=1)=>[[37-r,0,(1-s)/2],[37-r,0,1-(1-s)/2],...t(s,r)];return[...D0(i(0),46,12),Yc(i(3,.96),46/2+.4,sf,12),...bb(74/2+1.5),...Kc(6,0)]}function G3(){let i=s=>Sb(8,o=>[8+Math.cos(o*Math.PI/2)*(34-s),-34+Math.sin(o*Math.PI/2)*(34-s),1]),r=s=>[[-42+s,0,0],[42-s,0,0],...i(s),[-42+s,-s,1]];return[...D0(r(0),44,12),Yc(r(3),44/2+.4,sf,13),...N0(30,-62,1).map(s=>s.translate(84/2+4,0,14)),...Kc(-24,0),Ao(7,4,5,0,2,4)]}async function Mb(n){let[e,t,i]=await Promise.all([n("tex-facade-blue.webp"),n("tex-facade-orange.webp"),n("tex-concrete.webp")]);for(let r of[e,t,i])r.colorSpace=kt,r.wrapS=r.wrapT=zi,r.anisotropy=4;return{blueWall:{value:e},orangeWall:{value:t},bareWall:{value:i}}}function Ro(n,e){return Object.keys(Hc).map(t=>{let i=n.filter(a=>a.kind===t),r=new ii().copy(jn(V3[t]())),s=(a,c)=>new sn(new Float32Array(i.flatMap(c)),a);r.setAttribute("place",s(4,(a,c)=>[a.x,.06+.8*(c*.618%1),a.z,a.turn])).setAttribute("size",s(3,a=>[a.high,a.scale,a.orange?1:0])).setAttribute("tint",s(3,a=>{let c=Pt(B_[a.tint]);return[c.r,c.g,c.b]})),r.instanceCount=i.length;let o=new Fe(r,e);return o.frustumCulled=!1,o})}var Er,sf,k3,yb,pb,H3,_b,Ao,mb,Kc,bb,Sb,V3,O0,Zc,qa=lt(()=>{"use strict";ut();Zr();bn();Mo();Er=0,sf=1,k3=2,yb=3,pb=4,H3=5,_b=140;Ao=(n,e,t,i,r,s,o=yb,a=1)=>Jr(new Kt(n,e,t).translate(i,r,s),o,a);mb=n=>[[-n/2,0,0],[n/2,0,0],[n/2,0,1],[-n/2,0,1]],Kc=(n,e)=>[Ao(1.6,22,1.6,n,11,e),Ao(1.6,18,1.6,n+5,9,e)];bb=n=>[-5,5].map(e=>$c([[n,0,e],[n,0,-e],[n,0,-e],[n,0,e]],[0,1,2,3].map(()=>[.6,0,.8*Math.sign(e)]),[0,0,1,1],new Array(8).fill(0),yb,[0,1,2,0,2,3])).slice(0,1);Sb=(n,e)=>Array.from({length:n+1},(t,i)=>e(i/n));V3={round:()=>xb(34),sail:()=>[...xb(34),vb(34,0),vb(34,Math.PI/2)],curved:z3,slab:()=>gb(66,44),tall:()=>gb(44,38),saucer:()=>[Jr(new rr(24,34,9,32).translate(0,4.5,0),Er),...N0(50,4)],arch:G3,stalk:()=>[...Eb(7,Er),...N0(56,0,1),...Kc(-3,0).map(n=>n.translate(0,34,0))]},O0=`vec3 sunlit(vec3 c, vec3 n) {
    float lit = max(smoothstep(-0.5, 0.7, n.x), smoothstep(0.5, 0.9, n.y)); return c * mix(vec3(0.60, 0.70, 0.92), vec3(1.20, 1.11, 0.94), lit) * mix(1.0, 0.86, smoothstep(0.1, 0.9, -n.x));
  }`,Zc=`uniform float grey, worn; uniform sampler2D grain, blueWall, orangeWall, bareWall; varying vec3 vT; varying vec2 vC; varying vec3 vY; varying float vS; flat varying float vB, vO; ${O0}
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
      }`});function af(n,e=-1985,t=rf,i){let r=k_(),s={...pt(),...i,moved:{value:0},air:{value:n},foot:{value:t},shore:{value:-1e5},turned:{value:0},nearer:{value:0},worn:{value:0}},o=`uniform float moved, shore, turned, nearer; const float slant = 0.15, SHORE = -1255.0; 
     float grown(float x) { return smoothstep(200.0, 1500.0, x - shore); }
     float tip(float z) { return shore + 520.0 * smoothstep(-2555.0, -1255.0, z) + 46.0 * sin(z * 0.017) + 24.0 * sin(z * 0.047 + 2.0); }
    float haze(float z) { return 0.24 + 0.32 * smoothstep(-1300.0, -1900.0, z) + 0.26 * smoothstep(-1900.0, -2900.0, z); }`,a=new Ce({uniforms:s,transparent:!0,depthWrite:!0,side:Dt,vertexShader:`${o} attribute float lift, skin; attribute vec2 cell; attribute vec4 place; attribute vec3 tint; attribute vec3 size;
      varying vec3 vN, vT; varying vec2 vC; varying vec3 vY; varying float vS, vH; flat varying float vB, vO;
      void main() {
        vO = size.z; vB = fract(place.y * 7.31 + place.x * 0.0137); float c = cos(place.w), s = sin(place.w), at = mod(place.x - moved + turned * (place.z + nearer) / (${e.toFixed(1)} + nearer) + ${(3600/2).toFixed(1)}, ${3600 .toFixed(1)}) - ${(3600/2).toFixed(1)}, up = grown(at), high = size.x * mix(0.5, 1.0, up); vec3 p = position; p.y += lift * high / size.y;
        vY = vec3(p.y * size.y, high - p.y * size.y, 0.0);
        p = vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x) * size.y;
        vN = vec3(c * normal.x + s * normal.z, normal.y, c * normal.z - s * normal.x); vT = tint; vC = cell; vS = skin;
        vec3 w = p + vec3(at, mix(-60.0, -52.0, up), place.z);
        vH = haze(place.z + 0.6 * nearer); w.y += slant * (SHORE - w.z) * up;
        gl_Position = at < tip(place.z) + 60.0 || up < place.y ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * modelViewMatrix * vec4(w, 1.0); 
      }`,fragmentShader:`uniform vec3 air; varying vec3 vN; varying float vH; ${Zc}
      void main() { gl_FragColor = vec4(mix(facade(normalize(vN)), air, vH * (1.0 - 0.45 * home)), 1.0);
      }`}),c=new $e;for(let u of Ro(r,a))u.renderOrder=-7,c.add(u);let l=new Fe(new Qe(6e3,1300,120,12).rotateX(-Math.PI/2).translate(0,0,-1905),new Ce({uniforms:s,transparent:!0,depthWrite:!0,vertexShader:`${o} varying float vH, vX, vZ, vUp; void main() { vec3 w = position; vX = w.x; vZ = w.z; vUp = grown(w.x); w.y = mix(-60.0, -52.0, vUp) + slant * (SHORE - w.z) * vUp; vH = haze(w.z); gl_Position = projectionMatrix * modelViewMatrix * vec4(w, 1.0); }`,fragmentShader:`${o} uniform vec3 air, foot; varying float vH, vX, vZ, vUp; void main() { float in1 = vX - tip(vZ); if (in1 < 0.0) discard;
      vec3 c = mix(mix(vec3(0.86, 0.80, 0.66), vec3(0.44, 0.58, 0.47), smoothstep(8.0, 60.0, in1)), vec3(0.60, 0.60, 0.68), smoothstep(0.25, 0.8, vUp)); 
      gl_FragColor = vec4(mix(mix(c, air, min(vH, mix(0.6, 1.0, vUp))), foot, smoothstep(0.8, 0.99, vH) * vUp), 1.0); }`}));return l.frustumCulled=!1,l.renderOrder=-7.1,c.add(l),{object:c,render(u,h=-1e5,d=0,f=0,m=0){s.worn.value=m,s.moved.value=u%3600,s.shore.value=h,s.turned.value=d,s.nearer.value=f,c.position.z=f}}}var U0=lt(()=>{"use strict";ut();Mo();qa();ln();bn()});function uf(n,e){n.colorSpace=kt;let t=n.image,i=490,r=new Fe(new Qe(i*t.width/t.height,i).translate(0,i/2+40,0),new Ce({transparent:!0,uniforms:{map:{value:n},air:{value:e}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D map; uniform vec3 air; varying vec2 vUv; void main() { vec4 c = texture2D(map, vUv); if (c.a < 0.5) discard; gl_FragColor = vec4(mix(c.rgb, air, 0.32), c.a); }"}));return r.renderOrder=-8,r}function hf(n){let e={air:{value:n},now:{value:0},hit:{value:new Rt(0,0,1e4,0)}},t=new Fe(new Qe(F0*2.1,lf*1.05).translate(0,wb+lf*.525,0),new Ce({transparent:!0,depthWrite:!1,uniforms:e,blending:ri,blendSrc:fi,blendDst:Ri,vertexShader:"varying vec2 at; void main() { at = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 air; uniform float now; uniform vec4 hit; varying vec2 at;
      
      float comb(vec2 p) { vec2 s = vec2(1.0, 1.7320508), a = mod(p, s) - s * 0.5, b = mod(p + s * 0.5, s) - s * 0.5; a = abs(dot(a, a) < dot(b, b) ? a : b); return 2.0 * max(a.x, dot(a, s * 0.5)); }
      void main() {
        vec2 q = vec2(at.x / ${F0.toFixed(1)}, (at.y - ${wb.toFixed(1)}) / ${lf.toFixed(1)});
        float d = pow(abs(q.x), 2.6) + pow(max(q.y, 0.0), 2.6), soft = fwidth(d);
        if (d > 1.0 + soft) discard;
        float inside = 1.0 - smoothstep(1.0 - soft, 1.0 + soft, d), depth = sqrt(max(0.0, 1.0 - d)), edge = pow(1.0 - depth, 3.0);
        vec2 round = vec2(q.x / (0.35 + 0.65 * depth), q.y) * vec2(${F0.toFixed(1)}, ${lf.toFixed(1)}) / 34.0; 
        float cell = smoothstep(0.80, 0.97, comb(round));
        
        float band = q.y + 0.22 * q.x - (mod(now, 420.0) / 170.0 * 1.5 - 0.2), sheen = smoothstep(0.17, 0.0, abs(band));
        
        float far = length(at - hit.xy), age = max(hit.z, 0.0), front = far - age * 8.5, fade = 1.0 - smoothstep(0.35, 1.0, age / ${W3.toFixed(1)});
        float wave = hit.w * step(0.0, hit.z) * fade * (exp(-front * front / 900.0) + 0.55 * exp(-pow(front + 95.0, 2.0) / 900.0) + 0.28 * step(front, 0.0));
        float open = 34.0 * hit.w * smoothstep(-22.0, -2.0, hit.z) * (1.0 - smoothstep(6.0, 46.0, hit.z)), hole = open > 0.5 ? 1.0 - smoothstep(open - 5.0, open, far) : 0.0, lip = open > 0.5 ? exp(-pow((far - open) / 7.0, 2.0)) : 0.0;
        float a = 0.05 + 0.5 * edge + sheen * (0.10 + 0.34 * cell) + wave * (0.42 + 0.5 * cell);
        a = clamp(max(a * (1.0 - hole), lip), 0.0, 0.95) * inside;
        vec3 c = mix(vec3(0.50, 0.10, 0.62), vec3(0.72, 0.05, 0.26), clamp(q.y * 1.1 + 0.3 * sheen, 0.0, 1.0));
        c = mix(c, vec3(1.0, 0.40, 0.56), clamp(wave * (0.25 + 0.6 * cell) + lip * 0.8 + sheen * cell * 0.3, 0.0, 1.0));
        gl_FragColor = vec4(mix(c, air, 0.22) * a, a);
      }`}));return t.renderOrder=-6.95,{object:t,render(i,r){e.now.value=i,r?e.hit.value.set(r.x,r.y,r.ago,r.force):e.hit.value.w=0}}}var cf,F0,lf,wb,W3,B0=lt(()=>{"use strict";ut();cf=90;F0=215,lf=585,wb=10,W3=90});function $a(){let n=[];for(let e of[-10,10])n.push(Ya([-15,0],[-11,54],4.6,e,Qr),Ya([15,0],[11,54],4.6,e,Qr),gi(30,4,4,0,25,e,Qr),Ya([10,58],[-4,86],3.4,e*.5,Qr),Ya([-12,58],[-4,86],3.4,e*.5,Qr)),n.push(Ya([-4,85],[-58,60],1.5,e*.4,ff),Ya([-4,85],[36,60],1.5,e*.4,ff));return n.push(gi(104,6,9,-12,58),gi(27,4,25,0,53,0,Qr),gi(20,11,15,26,66.5),gi(20.5,2.5,15.5,26,66,0,Qr),gi(7,5,14,-4,87,0,df)),n.push(gi(12,6,11,-22,50.5,0,Rb),gi(14,2.4,13,-22,54.4),gi(13,2,12,-22,47,0,Qr),gi(1.6,7,11.6,-21,50.5)),n}function Os(n,e,t){let i=e*.42,r=(n*n/4+i*i)/(2*i),s=Math.asin(n/2/r),o=a=>{let c=new Ma;return c.absarc(0,e-r,r+a,Math.PI/2-s,Math.PI/2+s,!1),c.closePath(),c};return[gi(n,e-i,t,0,(e-i)/2),[new mo(o(0),{depth:t,bevelEnabled:!1,curveSegments:14}).translate(0,0,-t/2),Qr],...[-1,1].map(a=>{let c=o(2.2);return c.holes.push(new fo(o(-1.4).getPoints(14))),[new mo(c,{depth:3,bevelEnabled:!1,curveSegments:14}).translate(0,0,a*t/2-1.5),df]}),[new mo(o(2),{depth:t-2,bevelEnabled:!1,curveSegments:14}).translate(0,0,-t/2+1),df],gi(n*.3,(e-i)*.8,1,-n*.12,(e-i)*.4,t/2+.3,ff),gi(n*.2,3,1,n*.3,(e-i)*.62,t/2+.3,ff)]}function Y3(){let n=X3.flatMap(({x:e,z:t,turn:i,size:r=1,parts:s})=>{let o=s.map(([c,l])=>{let u=c.index?c.toNonIndexed():c,h=Pt(l),d=u.attributes.position.count;return u.deleteAttribute("uv"),u.scale(r,r,r).rotateY(i).translate(0,0,z0-t),u.setAttribute("tint",new Ge(Array.from({length:d},()=>[h.r,h.g,h.b,l===Rb?1:0]).flat(),4))}),a=Math.max(...o.map(c=>(c.computeBoundingBox(),Math.max(-c.boundingBox.min.x,c.boundingBox.max.x))));for(let c of o)c.setAttribute("place",new Ge(Array.from({length:c.attributes.position.count},()=>[e,a]).flat(),2));return o});return jn(n)}function pf(n,e){let t={air:{value:n},moved:{value:0},shore:{value:0},end:{value:1e5},bridges:{value:new me}},i=`uniform vec3 air; ${O0} vec3 painted(vec3 c, vec3 n) { return mix(sunlit(c * (0.80 + 0.18 * max(n.y, max(n.x, 0.0))), n), air, 0.2); }`,r=new Fe(Y3(),new Ce({uniforms:t,side:Dt,transparent:!0,depthWrite:!0,vertexShader:`uniform float moved, shore, end; uniform vec2 bridges; attribute vec4 tint; attribute vec2 place; varying vec4 vT; varying vec3 vN, vP;
      void main() {
        float at = mod(place.x - moved + ${(Us/2).toFixed(1)}, ${Us.toFixed(1)}) - ${(Us/2).toFixed(1)}, room = place.y + ${e.toFixed(1)};
        vT = tint; vN = normal; vP = position;
        
        gl_Position = at - place.y < shore || at + place.y > end || abs(at - bridges.x) < room || abs(at - bridges.y) < room ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * modelViewMatrix * vec4(position + vec3(at, ${k0.toFixed(1)}, 0.0), 1.0);
      }`,fragmentShader:`${i} varying vec4 vT; varying vec3 vN, vP;
      void main() {
        vec3 n = normalize(vN), c = painted(vT.rgb, n);
        if (vT.a > 0.5) c = mix(vT.rgb * (0.85 + 0.3 * smoothstep(-0.4, 0.6, n.x)), vec3(0.95, 0.93, 0.96), 0.45 * smoothstep(0.25, 0.0, abs(n.x - 0.45)));
        gl_FragColor = vec4(c * mix(0.74, 1.0, smoothstep(0.0, 13.0, vP.y)), 1.0); 
      }`})),s=new Fe(new Kt(3e3,14,44).translate(0,k0-7,z0-22),new Ce({uniforms:t,transparent:!0,depthWrite:!0,vertexShader:"uniform float moved, shore, end; varying vec3 vN, vP; void main() { vec3 p = position; p.x = min(max(p.x, shore), end); vN = normal; vP = p; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); vP.x += moved; }",fragmentShader:`${i} varying vec3 vN, vP;
      void main() {
        vec3 c = painted(vec3(0.66, 0.70, 0.82), normalize(vN)); float down = ${k0.toFixed(1)} - vP.y, x = fract(vP.x / 34.0) * 34.0, e = fwidth(vP.x);
        if (vN.z > 0.5) {
          c *= 1.0 - 0.22 * (1.0 - smoothstep(0.5, 0.5 + e, x));
          c = mix(c, vec3(0.90, 0.93, 0.98), 1.0 - smoothstep(1.6, 2.2, down)); 
          c *= mix(1.0, 0.5, smoothstep(6.0, 10.5, down)); 
        }
        gl_FragColor = vec4(c, 1.0);
      }`}));for(let o of[r,s])o.frustumCulled=!1;return s.renderOrder=-6.1,r.renderOrder=-6,{object:new $e().add(s,r),berths:()=>q3.flatMap(o=>{let a=Ab(o.x-t.moved.value+Us/2)-Us/2,{x:c,y:l}=t.bridges.value;return a-H0<t.shore.value||a+H0>t.end.value||[c,l].some(u=>Math.abs(a-u)<H0+e)?[]:[{...o,x:a}]}),render(o,a,c,l=1e5){t.end.value=l,t.moved.value=Ab(o),t.shore.value=a,t.bridges.value.set(...c)}}}var Us,k0,z0,df,Qr,ff,Rb,Tb,gi,Ya,Ka,X3,q3,H0,Ab,mf,gf=lt(()=>{"use strict";Mo();ut();Zr();bn();qa();Us=2750,k0=-49,z0=-1242,df=15988219,Qr=4153268,ff=3426175,Rb=16742940,Tb=[14169388,15759930,4163279,15330804],gi=(n,e,t,i,r,s=0,o=df)=>[new Kt(n,e,t).translate(i,r,s),o],Ya=(n,e,t,i,r)=>[new Kt(Math.hypot(e[0]-n[0],e[1]-n[1]),t,t).rotateZ(Math.atan2(e[1]-n[1],e[0]-n[0])).translate((n[0]+e[0])/2,(n[1]+e[1])/2,i),r];Ka=(n,e)=>n.flatMap((t,i)=>Array.from({length:t},(r,s)=>gi(22,8.6,10,(i-(n.length-1)/2)*23.4,s*9+4.3,s%2?.5:0,Tb[(e+i*3+s*5+i*s%2)%Tb.length]))),X3=[{x:70,z:24,turn:-.3,parts:Os(104,30,30)},{x:190,z:26,turn:-.3,parts:Os(70,24,26)},{x:310,z:30,turn:.55,size:.9,parts:$a()},{x:292,z:10,turn:0,parts:Ka([3,2],0)},{x:560,z:28,turn:.45,size:1.15,parts:$a()},{x:730,z:26,turn:.3,parts:Os(70,24,26)},{x:830,z:10,turn:0,parts:Ka([2,3,1],2)},{x:1010,z:34,turn:-.5,size:.72,parts:$a()},{x:985,z:20,turn:-.3,parts:Os(104,30,22)},{x:1130,z:12,turn:0,parts:Ka([1,3,3],1)},{x:1370,z:28,turn:-.5,size:1.15,parts:$a()},{x:1440,z:10,turn:0,parts:Ka([2,2],3)},{x:1550,z:26,turn:.3,parts:Os(70,24,26)},{x:1840,z:30,turn:-.4,size:.9,parts:$a()},{x:2040,z:24,turn:.3,parts:Os(104,30,30)},{x:2160,z:26,turn:.3,parts:Os(56,20,24)},{x:2300,z:30,turn:.55,size:.72,parts:$a()},{x:2310,z:10,turn:0,parts:Ka([3,3,2],2)},{x:2500,z:26,turn:-.3,parts:Os(70,24,26)},{x:2610,z:10,turn:0,parts:Ka([1,2],1)}],q3=[{x:480,red:!1,right:!1},{x:1790,red:!0,right:!0}],H0=150,Ab=n=>(n%Us+Us)%Us;mf=z0+22});function Pb(n,e){let t=new Nn(jc*2,jc),i=new Nn(1,1,{depthBuffer:!1}),r=new dn(5,1,10,6e3),s=new Ai(-1,1,1,-1,0,1),o=new Ce({depthTest:!1,depthWrite:!1,transparent:!0,uniforms:{seen:{value:t.texture},fresh:{value:1}},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D seen; uniform float fresh;
      void main() {
        vec2 sum = vec2(0.0); float n = 0.0;
        for (int i = 0; i < ${G0}; i++) for (int j = 0; j < ${G0}; j++) {
          vec2 p = (vec2(float(i), float(j)) + 0.5) / ${G0}.0, d = p * 2.0 - 1.0; if (dot(d, d) > 1.0) continue;
          sum += vec2(texture2D(seen, p * vec2(0.5, 1.0)).a, texture2D(seen, p * vec2(0.5, 1.0) + vec2(0.5, 0.0)).a); n += 1.0;
        }
        sum /= n; gl_FragColor = vec4(vec3((1.0 - smoothstep(0.0, ${$3}, sum.x)) * (1.0 - 0.5 * smoothstep(0.0, 0.8, sum.y))), fresh);
      }`}),a=new Fe(new Qe(2,2),o),c=new ir().add(a);a.frustumCulled=!1;let l=[[1,.62,0],[-1.2,.34,1],[-.8,.14,2],[-.6,.042,3]],u=[[-1,-1],[1,-1],[1,1],[-1,1]],h=new bt,d=p=>new Ge(l.flatMap(v=>u.flatMap(x=>p(v,x))),3);h.setAttribute("position",d((p,[v,x])=>[v,x,0])).setAttribute("spot",d(p=>[...p])).setIndex(l.flatMap((p,v)=>[0,1,2,0,2,3].map(x=>v*4+x)));let f={left:{value:i.texture},at:{value:new me},wide:{value:16/9},colour:{value:new Ee},strength:{value:0}},m=new Fe(h,new Ce({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:f,blending:ri,blendSrc:zh,blendDst:fi,vertexShader:`attribute vec3 spot; uniform vec2 at; uniform float wide; varying vec2 p; varying float kind;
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
      }`}));m.frustumCulled=!1,m.renderOrder=100;let y=new D,g=-1;return{object:m,render(p,v,x){v.updateMatrixWorld(),p&&y.copy(p.at).applyMatrix4(v.matrixWorldInverse);let _=!!p&&y.z<0,E=Math.tan(v.fov*Math.PI/360);if(_&&f.at.value.set(y.x/-y.z/E/v.aspect,y.y/-y.z/E),f.strength.value=_?p.strength*(1-kn.smoothstep(Math.max(Math.abs(f.at.value.x),Math.abs(f.at.value.y)),1,1.6)):0,m.visible=f.strength.value>.002,!p||!m.visible){g=-1;return}f.wide.value=v.aspect,f.colour.value.copy(p.colour);let M=y.length(),b=x-g;r.position.copy(v.position),r.up.copy(v.up),r.lookAt(p.at),r.fov=Math.atan(p.radius/M)*360/Math.PI,r.far=M,r.updateProjectionMatrix(),o.uniforms.fresh.value=g<0||b<0||b>30?1:1-Math.exp(-b/K3),g=x;let{autoClear:S}=n,R=n.getClearAlpha();n.autoClear=!1,n.setClearAlpha(0),n.setRenderTarget(t),n.clear();for(let[A,P]of[Cb,V0].entries())t.viewport.set(A*jc,0,jc,jc),n.setRenderTarget(t),r.layers.set(P),n.render(e,r);n.setRenderTarget(i),n.render(c,s),n.setRenderTarget(null),n.autoClear=S,n.setClearAlpha(R)}}}var Cb,V0,$3,K3,jc,G0,Ib,W0=lt(()=>{"use strict";ut();Cb=1,V0=2,$3=.34,K3=3,jc=24,G0=12,Ib=n=>n.traverse(e=>{e instanceof Fe&&e.material.depthWrite&&!e.userData.thin&&e.layers.enable(Cb)})});function Lb(n,e,t,i,r=1,s=0){let o=((n-X0(t,r,s)+e/2)%e+e)%e-e/2,a=e/2-o;return i.came&&a>xf(t,i.came,r,s)||i.left&&a<=xf(t,i.left,r,s)?null:o}var X0,xf,q0=lt(()=>{"use strict";X0=(n,e,t)=>n.moved*e+n.now*t,xf=(n,e,t=1,i=0)=>X0(n,t,i)-X0(e,t,i)});function bf(n){n.colorSpace=kt,n.anisotropy=4;let e=Array.from({length:_f},(c,l)=>{let u=l>=yf,h=u?_f-yf:yf,d=u?l-yf:l,f=.26+.7*((d*.618+.15+.12*Jc(l,2))%1),m=-4900+1900*f*Jc(l,3),y=336-m,[g,p,v,x]=Nb[(l*3+(u?1:0))%Nb.length],_=y*(.035+.19*f*Jc(l,5)**1.6)*(u?1.4:1)*j3;return{x:(d+1.7*Jc(l,1))/h*Db,y:f*y*.268,z:m,wide:_,high:_*x*J3/v,cut:[g/vf[0],1-(p+x)/vf[1],v/vf[0],x/vf[1]],from:u?.05+.42*Jc(l,7):-1}}).sort((c,l)=>c.z-l.z),t=new ii().copy(new Qe(1,1)),i=new sn(new Float32Array(_f*3),3).setUsage(Kr),r=(c,l)=>new sn(new Float32Array(e.flatMap(l)),c);t.setAttribute("place",i).setAttribute("cut",r(4,c=>c.cut)).setAttribute("size",r(3,c=>[c.wide,c.high,c.from])),t.instanceCount=_f;let s=Pi.clone(),o=Pt(16777215),a=new Fe(t,new Ce({transparent:!0,depthWrite:!1,uniforms:{...pt(),map:{value:n},air:{value:s},light:{value:o}},vertexShader:`attribute vec3 place, size; attribute vec4 cut; uniform float drama, grey; uniform vec3 sun; varying vec2 vUv, vQ, vSun; varying float vShow, vLow;
      void main() {
        vec4 p = viewMatrix * vec4(place, 1.0); vec3 s = mat3(viewMatrix) * sun; p.xy += position.xy * size.xy;
        vUv = cut.xy + uv * cut.zw; vQ = position.xy; vSun = s.xy / max(-s.z, 0.2) + p.xy / p.z; 
        vShow = size.z < 0.0 ? 1.0 : smoothstep(size.z, size.z + 0.22, max(drama, grey * 0.8)); vLow = 1.0 - smoothstep(0.08, 0.2, place.y / (336.0 - place.z)); gl_Position = projectionMatrix * p;
      }`,fragmentShader:`uniform sampler2D map; uniform vec3 air, light, sun; uniform float drama, glow, noon, grey; varying vec2 vUv, vQ, vSun; varying float vShow, vLow;
      void main() {
        vec4 t = texture2D(map, vUv, 1.0); t.a = mix(t.a, texture2D(map, vUv, 3.0).a, 0.6); float a = smoothstep(0.02, 1.0, t.a) * vShow * ${Q3}; 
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
      }`}));return a.frustumCulled=!1,a.renderOrder=-8.8,a.layers.enable(V0),{object:a,air:s,light:o,render(c,l){e.forEach((u,h)=>{let d=Lb(u.x,Db,c,l,1,Z3);i.setXYZ(h,d??1e6,u.y,u.z)}),i.needsUpdate=!0}}}var vf,Nb,Db,yf,_f,Z3,j3,J3,Q3,Jc,Y0=lt(()=>{"use strict";ut();W0();q0();ln();bn();vf=[2048,230],Nb=[[36,10,262,146],[734,20,278,148],[1040,102,212,122],[1778,76,246,142]],Db=6800,yf=6,_f=15,Z3=.35,j3=1.5,J3=.6,Q3=.8,Jc=(n,e)=>{let t=Math.sin(n*127.1+e*311.7+9.4)*43758.5453;return t-Math.floor(t)}});function Ef(n){let e={moved:{value:0},flown:{value:0},around:{value:n.around?1:0},time:{value:0},far:{value:Pt(n.far)},glint:{value:new Ee(.93,.98,1)}},t=new Fe(new Qe(n.wide,n.deep).rotateX(-Math.PI/2),new Ce({uniforms:{...pt(),...e},vertexShader:"varying vec2 p; void main() { vec4 w = modelMatrix * vec4(position, 1.0); p = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`
      uniform float moved, flown, around, time; uniform vec3 far, glint; varying vec2 p;
      ${nb}
      ${n.shadow??"float shadow(float x, float z, float moved) { return 0.0; }"}
      void main() {
        float away = mix(-p.y, max(0.0, length(p - cameraPosition.xz) - 336.0), around);
        gl_FragColor = vec4(water(far, glint, p, flown, time, away, shadow(p.x, p.y, moved)), 1.0);
      }`}));return t.renderOrder=-5,{object:t,far:e.far.value,glint:e.glint.value,around:e.around,render(i,r,s=i){e.moved.value=i,e.flown.value=s,e.time.value=r/60}}}var $0=lt(()=>{"use strict";ut();ln();bn()});function Sf(n,e,t,i){let r={foot:{value:Pt(0)},top:{value:Pt(0)},sun:{value:new D},glow:{value:0},stars:{value:1}},s=new Fe(new hi(5e3,32,16),new Ce({side:pn,depthWrite:!1,uniforms:{...pt(),...r},vertexShader:"varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0); }",fragmentShader:`uniform vec3 foot, top, sun; uniform float glow, stars; varying vec3 d; ${Q_}
      float rnd(vec3 i) { return fract(sin(dot(i, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
      void main() {
        vec3 n = normalize(d); float s = dot(n, sun);
        vec3 c = heaven(n, foot, top, sun, glow);
        vec3 q = n * 90.0, i = floor(q); float r = rnd(i);
        c += 0.6 * stars * step(0.965, r) * (1.0 - smoothstep(0.14, 0.22, length(fract(q) - 0.5))) * smoothstep(0.02, 0.2, n.y) * (0.4 + 0.6 * rnd(i + 7.0));
        c = mix(c, mix(vec3(1.0, 0.95, 0.72), vec3(1.0), smoothstep(0.9993, 1.0, s)), smoothstep(0.9990, 0.9992, s) * (1.0 - deck(n))); 
        gl_FragColor = vec4(c, 1.0);
      }`}));s.frustumCulled=!1,s.renderOrder=-9;let o=Pt(0),a=Pt(0),c=Pt(0),l=(u,h)=>{for(let d of t)d.light.copy(u),d.air.copy(h);for(let d of i)d.light.copy(u).lerp(eC,.55)};return{object:s,light:o,foot:r.foot.value,follow(u){s.visible=e.object.visible=!1,l(u.light,u.foot)},at(u){s.visible=e.object.visible=!0;let h=n.findIndex(p=>p.from>u),d=n[h<0?n.length-1:h],f=n[h<0?n.length-1:Math.max(0,h-1)],m=d===f?0:(u-f.from)/(d.from-f.from),y=p=>(f[p]??0)+((d[p]??0)-(f[p]??0))*m,g=(p,v)=>v.lerpColors(a.setHex(f[p],rn),c.setHex(d[p],rn),m);g("top",r.top.value),g("foot",r.foot.value),g("light",o),r.stars.value=y("stars"),r.glow.value=y("glow"),r.sun.value.set(.33,y("sun"),-1).normalize(),cb(r.sun.value,r.glow.value,y("drama"),o,y("grey")),e.far.copy(r.foot.value),e.glint.copy(tC).multiply(o).lerp(r.foot.value,.35),l(o,r.foot.value)}}}var Fs,eC,tC,K0=lt(()=>{"use strict";ut();ln();bn();Fs={from:95,top:9228795,foot:16772816,light:16777215,stars:0,sun:.34,glow:0},eC=Pt(16777215),tC=Pt(15596287)});function Ob(n){let{tower:e}=n,t=new $e,i=new $e,r=pf(Mf,Zn+14),s=bf(n.clouds),o=af(Mf);i.add(r.object,o.object),t.add(s.object,i);let a=uf(e,Mf);a.position.z=wf.z;let c=hf(Mf);c.object.position.z=-1890,i.add(a,c.object);let l=Ef({far:Fs.foot,wide:12e3,deep:12e3,shadow:q_});l.object.position.set(0,-60,0);let u=[l.far,l.glint].map(d=>d.clone()),h=Sf([Fs],l,[],[]);return t.add(h.object),i.add(l.object),{object:t,sky:h,field:c,horizon:l.far,berths:r.berths,leave(d,f,m){i.visible=h.object.visible=!1,s.render({moved:d,now:f},m)},render(d,f,m=0,y={flown:d}){let g={moved:d,now:f},p=y.came;i.visible=!0,i.position.y=-m;let v=p?iC-xf(g,p):-1e5;o.render(d,v),r.render(d,p?v+nC:-1e5,[br-d+Ga,br-d]),s.render(g,y);let x=p?Math.min(1,(f-p.now)/1500):1,_=x*x*(3-2*x);h.at(Fs.from),[l.far,l.glint].forEach((E,M)=>E.lerp(u[M],_)),l.around.value=1-_,l.render(d,f,y.flown),a.position.x=wf.x-d,c.object.position.x=Qc(d)}}}var Mf,nC,wf,Za,Qc,iC,Ub=lt(()=>{"use strict";ut();Zd();P0();U0();B0();gf();Y0();$0();q0();K0();bn();Mf=Pt(10276340),nC=1050,wf={x:4730,z:-1985},Za=336,Qc=n=>(wf.x+cf-n)*(Za- -1890)/(Za-wf.z),iC=1450});function sC(){let e=[],t=[],i=[],r=(l,u,h,d,f)=>{e.push(Math.sin(l)*h,u,Math.cos(l)*h),t.push(d),i.push(f)},s=(l,u,h,d)=>{for(let[f,m,y]of[[.05,9.12,1],[0,9.17,0]])l.slice(1).forEach((g,p)=>{let v=l[p],x=l.length-1,_=h+(d-h)*p/x,E=h+(d-h)*(p+1)/x,M=(u*(1-p/x)+.25)/9.12/2,b=(u*(1-(p+1)/x)+.25)/9.12/2;for(let[S,R,A]of[[v,-M,_],[v,M,_],[g,b,E],[v,-M,_],[g,b,E],[g,-b,E]])r(S[0]+R+f,S[1],m,A,y)})};for(let l of[0,2.1,4.2]){s([[l,0],[l+.35,9],[l+.1,17],[l+.55,28],[l+.3,38],[l+.7,52]],2.6,0,1),s([[l,0],[l-.3,-8],[l-.05,-17],[l-.45,-27],[l-.2,-40]],2.4,0,.9),s([[l+.1,17],[l-.3,24],[l-.25,33],[l-.6,41]],1.5,.35,.95),s([[l-.05,-17],[l+.35,-23],[l+.3,-33]],1.4,.4,1),s([[l,0],[l+.5,-4],[l+.8,2]],1.6,.1,.6);for(let[u,h,d]of[[l,0,5],[l+.5,27,3.4]])for(let f=0;f<7;f++){let m=p=>{let v=p%7/7*6.283,x=d*(p%2?.75:1.1);return[u+Math.cos(v)*x/9.12,h+Math.sin(v)*x]},[y,g]=[m(f),m(f+1)];r(u,h,9.12+.08,.55,2),r(y[0],y[1],9.12+.08,.55,2),r(g[0],g[1],9.12+.08,.55,2)}}let o=new bt,a=(l,u)=>new Ge(l,u);o.setAttribute("position",a(e,3)).setAttribute("grow",a(t,1)).setAttribute("tone",a(i,1));let c=new Ut(o,new Ce({uniforms:{air:{value:Pi}},side:Dt,vertexShader:`attribute float grow, tone; varying float vGrow, vTone, vHow;
      void main() { vGrow = grow; vTone = tone; vHow = instanceColor.r; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 air; varying float vGrow, vTone, vHow;
      void main() { if (vGrow >= vHow) discard; vec3 c = vTone < 0.5 ? vec3(0.13, 0.12, 0.12) : vTone < 1.5 ? vec3(0.93, 0.91, 0.86) : vec3(0.42, 0.39, 0.36); gl_FragColor = vec4(mix(c, air, 0.05), 1.0); }`}),Fb);return c.setColorAt(0,new Ee(0,0,0)),c.frustumCulled=!1,c}function oC(){let n=[],e=t=>{let i=Math.sin(t*127.1+3.7)*43758.5453;return i-Math.floor(i)};for(let t=0,i=-Zn;i<Zn-6;t++){let r=Math.min(Zn-i,14+30*e(t)),s=8+44*e(t+50)**1.5,o=(e(t+90)-.5)*.5;e(t+20)>.3&&n.push([Ds(ct(r-2,s,5),i+r/2,5-s/2,3+8*e(t+70),-.35*e(t+30),0,o),t%3?Ja:eu]);for(let a of[.2,.55,.85])n.push([Ds(ct(1.3,12+26*e(t*3+a*10),1.3),i+r*a,-4-10*e(t+a*40),4,0,0,(e(t+a*70)-.5)*1.1),j0]);i+=r}for(let t of[-1,1])for(let i of[-Zn/2+4,-Zn/4,0,Zn/4,Zn/2-4]){let r=22+34*e(i+t*9),s=.5+.7*e(i*3+t);n.push([Ds(ct(5,8,r).translate(0,0,r/2),t*Zn/2+i,-1,0,s,0),eu])}return ai(n,1,.7)}function Bb(){let n=Zn,e=Ps,t=[[ct(n,7,e-.5,0,6),Ja]];for(let u of[-n/2+4,-n/4,0,n/4,n/2-4])t.push([ct(5,9,e-.5,u,-1.5),eu]);for(let u of[-e/4,e/4])t.push([ct(n,5,4,0,-.5,u),eu]);for(let u of[-1,1])t.push([ct(3,9,e-.5,u*(n/2+1),12),eu]);for(let u of[-n*.375,-n/8,n/8,n*.375])t.push([ct(3.4,1.2,e-.5,u,2.1),Z0]);for(let u of[-1,1])t.push([ct(3.4,1.8,e-.5,u*(n/2+1),13),Z0]);let i=ai(t,wo,.7),r=ai([[new rr(9,9,150,Tf),Co],[new rr(13,9,14,Tf).translate(0,70,0),Co],[new rr(12,13,9,Tf).translate(0,-66,0),rC],...[50,42,34,-50].map(u=>[new rr(9.07,9.07,4.8,Tf).translate(0,u,0),Z0])],R0,.7),s=ai([[new Kt(n*2+10,18,8),Ja]],1,.7),o=oC();s.light.setRGB(.62,.65,.7),i.light.setRGB(.8,.83,.88);let a=new Ue,c=sC(),l=new Ee;return{object:new $e().add(i.object,r.object,c,s.object,o.object),render(u,h=Y_){let{right:d,left:f,lean:m}=h;i.start(),r.start();let y=br-Vc(u),g=1-kn.smoothstep(Math.abs(y),n,900),p=Ls*kn.smoothstep(u,60,260);for(let v of[i,r,s,o])v.roof.set(y,p,g);c.count=0;for(let v=0;v<C0;v++){let x=Wc(v,u);if(x.gone)continue;let _=!x.deck&&v-wo<Fb,E=v%2?1:-1;x.pitch?a.makeRotationX(x.pitch):a.makeRotationZ(x.turn-(_?E*m*.035:0)),(x.deck?i:r).put(a.setPosition(x.x,x.y,x.z)),!(!_||!(E>0?d:f))&&(c.setMatrixAt(c.count,a),c.setColorAt(c.count++,l.setScalar(E>0?d:f)))}s.start(),Vc(u)<1200&&s.put(a.makeTranslation(y,-52,-1245)),s.done(),o.start(),Wc(wo-1,u).gone===!1&&u>0&&o.put(a.makeTranslation(br-u,za,Ls)),o.done(),c.visible=c.count>0,c.instanceMatrix.needsUpdate=c.instanceColor.needsUpdate=c.visible,i.done(),r.done()},happened(u,h){let d=[];if(u===h||u>=700)return d;for(let f=0;f<C0;f++){let m=Wc(f,u),y=Wc(f,h),g=y.deck?-60:-130;!m.drop&&y.drop&&d.push({what:"crack",x:y.x,y:78,z:y.z}),m.y>g&&y.y<=g&&d.push({what:"splash",x:y.x,y:-60,z:y.z})}return d}}}var Co,Ja,rC,j0,tu,eu,Z0,Tf,Fb,J0=lt(()=>{"use strict";ut();Mo();Zd();bn();Co=13225686,Ja=9081765,rC=11384e3,j0=9067076,tu=7037788,eu=12173515,Z0=9147084,Tf=40,Fb=4});function aC(n,e){return Array.from({length:n.blades},(t,i)=>{let r=new Kt(n.radius,.35,n.wide,6,1,1).translate(n.radius/2,0,0),s=r.attributes.position;for(let o=0;o<s.count;o++){let a=s.getX(o)/n.radius;r.attributes.uv.setXY(o,n.from[0]+(n.to[0]-n.from[0])*a,n.from[1]+(n.to[1]-n.from[1])*a),s.setZ(o,s.getZ(o)*(a<.1?.5:1)),s.setY(o,s.getY(o)+a*a*n.radius*.06)}return r.computeVertexNormals(),Af(r.rotateY(i/n.blades*Math.PI*2).translate(e.x,e.y,e.z),e,1)})}function Li(n,e,t,...i){n.updateMatrixWorld(!0);let r=[],s={body:0,tail:2,gun:3};n.traverse(l=>{if(!(l instanceof Fe))return;let u=l.geometry.clone().applyMatrix4(l.matrixWorld).scale(e,e,e);r.push(Af(u,l.getWorldPosition(new D).multiplyScalar(e),s[l.name]))});let[o,a]=t.middle,c=({at:l,z:u=0})=>new D((l[0]-o)*t.width/100*e,(a-l[1])*t.height/100*e,u);return jn([...r,...i.flatMap(l=>aC(l,c(l)))])}function Ni(n,e,t,i=1,r=[0,0,0],s=[],o,a=0){for(let p of[...e,...o??[]])p.colorSpace=kt,p.flipY=!1,p.anisotropy=8,p.needsUpdate=!0;let c={air:{value:Pi.clone()},light:{value:Pt(16777215)},dim:{value:0},before:{value:e[0]},after:{value:e[1]},before2:{value:o?.[0]??null},after2:{value:o?.[1]??null},changed:{value:0},eye:{value:new D(...r)},rim:{value:0},warm:{value:0}},l=n.clone();if(t){l.rotateY(Math.PI);let p=l.attributes.hinge;for(let v=0;v<p.count;v++)p.setXYZW(v,-p.getX(v),p.getY(v),-p.getZ(v),p.getW(v))}let u=new Ut(l,new Ce({uniforms:{...pt(),...c},defines:{...o&&{BENT:1},...a&&{AFLOAT:a.toFixed(2)}},vertexShader:`${Ns} attribute vec4 hinge;
      #ifdef BENT
      attribute vec4 other; varying vec4 vOther;
      #endif
      #ifdef AFLOAT
      uniform vec3 air, light; varying vec3 vSea, vShade; ${Xa}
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
        float away = atan(to.x, to.z) - atan(m[2].x, m[2].z), over = away - clamp(away, -${Hb.toFixed(2)}, ${Hb.toFixed(2)});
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
      varying vec3 vN, vW, vState; varying vec2 vUv; varying float vH, vBlade; ${Q0}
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
      }`}),i);u.setColorAt(0,new Ee(0,0,0)),u.frustumCulled=!1,u.count=0;let h=new Ut(new Qe(2,2),new Ce({transparent:!0,depthWrite:!1,blending:ri,blendSrc:fi,blendDst:Ri,vertexShader:"varying vec2 q; varying float on; void main() { q = position.xy; on = instanceColor.g; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); gl_Position.z -= 0.03 * gl_Position.w; }",fragmentShader:"varying vec2 q; varying float on; void main() { float r = length(q), heart = smoothstep(0.24, 0.12, r) + smoothstep(0.075, 0.03, min(abs(q.x), abs(q.y)) / max(0.05, 1.0 - r)) * smoothstep(1.0, 0.6, r), a = max(0.0, 1.0 - r); a *= a; heart = min(heart, 1.0); gl_FragColor = vec4(mix(vec3(1.0, 0.72, 0.16) * a * 1.5, vec3(1.0, 0.97, 0.78), heart), max(heart, a * 0.8)) * on; }"}),Math.max(1,i*s.length)),d=new D,f=new Ue;h.setColorAt(0,new Ee(0,0,0)),h.frustumCulled=!1,h.count=0,h.renderOrder=8;let m=new Ee,y=0,g=0;return{object:new $e().add(u,...s.length?[h]:[]),draw(){},dim:c.dim,air:c.air.value,light:c.light.value,changed:c.changed,rim:c.rim,warm:c.warm,start(){y=g=0},put(p,v=0,x=0,_=0){if(y!==i&&(u.setMatrixAt(y,p),u.setColorAt(y++,m.setRGB(v,x,_)),x))for(let{at:[E,M],size:b,to:S,hinge:R}of s){let A=S?E+(S[0]-E)*_:E,P=S?M+(S[1]-M)*_:M,[B,V]=R??[A,P],L=Math.cos(_),q=Math.sin(_),U=b*(.7+.3*x);d.set(B+(A-B)*L-(P-V)*q,V+(A-B)*q+(P-V)*L,0).applyMatrix4(p),h.setMatrixAt(g,f.makeScale(U,U,1).setPosition(d.x,d.y,d.z)),h.setColorAt(g++,m.setRGB(0,x,0))}},done(){u.count=y,u.visible=y>0,u.instanceMatrix.needsUpdate=u.instanceColor.needsUpdate=!0,h.count=g,h.visible=g>0,h.instanceMatrix.needsUpdate=h.instanceColor.needsUpdate=!0}}}var kb,Q0,Hb,Af,Io=lt(()=>{"use strict";ut();Zr();ln();bn();kb=n=>`vec3(${n.map(e=>e.toFixed(3)).join(",")})`,Q0=`uniform sampler2D grain; uniform float glow, rim, warm; uniform vec3 signs; uniform vec4 lamps[${Hn}]; uniform vec3 hues[${Hn}];
  vec3 lit(vec3 c, vec3 n, vec3 w, vec3 light) {
    float edge = 1.0 - max(dot(n, normalize(cameraPosition - w)), 0.0), up = dot(n, normalize(vec3(-0.35, 0.8, 0.5)));
    vec3 d = c * light * mix(0.66, 1.3, smoothstep(-0.7, 0.95, up)), sun = ${kb(an.metal.rim)} * clamp(glow * 1.6, 0.0, 1.0);
    d += (c * 0.8 + 0.16) * sun * smoothstep(0.3, 0.85, edge) * smoothstep(-0.1, 0.7, dot(n, normalize(${kb(an.metal.from)})));
    d += rim * vec3(1.0, 0.62, 0.32) * clamp(glow * 1.6 + warm, 0.0, 1.0) * smoothstep(0.5, 0.8, edge) * smoothstep(-0.25, 0.35, dot(n, normalize(vec3(0.55, 0.75, 0.0)))); 
    d += rim * signs * smoothstep(0.55, 0.85, edge);
    d += light * vec3(0.3, 0.36, 0.46) * smoothstep(0.35, 0.95, edge) * smoothstep(-0.2, 0.7, n.y); 
    for (int i = 0; i < ${Hn}; i++) { vec3 to = lamps[i].xyz - w; d += hues[i] * lamps[i].w / (1.0 + dot(to, to) * 0.0011) * (c * 0.9 + 0.08) * smoothstep(-0.25, 0.9, dot(n, normalize(to))); }
    return d;
  }`,Hb=.5,Af=(n,e,t)=>n.setAttribute("hinge",new Ge(Array.from({length:n.attributes.position.count},()=>[e.x,e.y,e.z,t]).flat(),4))});function lC(n,e,t){let i;n.updateMatrixWorld(!0),n.traverse(u=>{u instanceof Fe&&(i=u)});let r=i.geometry.clone().applyMatrix4(i.matrixWorld);r.computeBoundingBox();let s=e/(r.boundingBox.max.x-r.boundingBox.min.x);r.scale(s,s,s);let o=i.material.map;o.colorSpace=kt,o.anisotropy=8,o.needsUpdate=!0;let a={skin:{value:o},damage:{value:0},hit:{value:0},far:{value:0},air:{value:t},rim:{value:.65},warm:{value:.4},eye:{value:1},mouth:{value:1},time:{value:0}},c=new Fe(r,new Ce({uniforms:{...pt(),...a},vertexShader:"varying vec2 vUv; varying vec3 vN, vW; void main() { vUv = uv; vN = mat3(modelMatrix) * normal; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * (modelViewMatrix * vec4(position, 1.0)); }",fragmentShader:`
      uniform sampler2D skin; uniform float damage, hit, far, eye, mouth, time; uniform vec3 air; varying vec2 vUv; varying vec3 vN, vW; ${Q0}
      float rnd(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(rnd(i), rnd(i + vec2(1, 0)), f.x), mix(rnd(i + vec2(0, 1)), rnd(i + vec2(1, 1)), f.x), f.y); }
      void main() {
        vec3 c = texture2D(skin, vUv).rgb;
        float red = smoothstep(0.55, 0.38, max(c.g, c.b) / max(c.r, 0.01)) * smoothstep(0.15, 0.3, c.r); 
        vec3 n = normalize(vN);
        c = lit(c * mix(vec3(0.50, 0.50, 0.64), vec3(1.08), smoothstep(-0.75, 0.35, n.y + 0.25 * n.z)), n, vW, vec3(0.90)); 
        
        vec2 p = vUv * vec2(8.5, 6.5);
        float spot = noise(p + 3.1) * 0.65 + noise(p * 2.7) * 0.25 + noise(p * 7.0) * 0.1, edge = 0.92 - damage * 0.34;
        float burnt = smoothstep(edge, edge + 0.06, spot), rim = smoothstep(edge - 0.05, edge, spot) * (1.0 - burnt);
        c = mix(c, c * 0.62 + vec3(0.03, 0.02, 0.01), rim);
        c = mix(c, vec3(0.13, 0.11, 0.12) * (0.7 + 0.6 * noise(p * 9.0)), burnt * 0.9);
        c += vec3(1.0, 0.36, 0.08) * smoothstep(edge + 0.1, edge + 0.2, spot) * (0.3 + 0.3 * sin(time * 0.15 + spot * 40.0)) * smoothstep(0.4, 0.8, damage);
        float lit = vUv.y < 0.6 ? eye : mouth;
        vec3 lamp = texture2D(skin, vUv).rgb; lamp *= clamp(0.88 / max(lamp.r, 0.01), 1.0, 1.7); 
        c = mix(c, lamp * vec3(1.12, 0.95, 0.9) * lit + vec3(0.5, 0.4, 0.3) * max(0.0, lit - 1.0), red);
        c = mix(c, vec3(1.0), hit * 0.85);
        gl_FragColor = vec4(mix(c, air, far), 1.0);
      }`}));return{object:new $e().add(c),set(u){a.damage.value=u.damage,a.hit.value=u.hit,a.far.value=u.far,a.eye.value=u.eye,a.mouth.value=u.mouth,a.time.value=u.time}}}function Rf(n,e,t=1){let i=zb.get(e)??new Map,r=i.get(t)??uC(n,e,t);return zb.set(e,i.set(t,r)),r}function uC(n,e,t){let i=lC(n,48,Pi);i.object.children.forEach(a=>a.position.set(6.5,2.2,0));let r={turn:0,lean:0},s=r,o=0;return{object:i.object,reset(){r=s={turn:0,lean:0},o=0},tick(a,c,l){s=r;let u=0,h=0;if(l>=0&&a[l+0]){let d=f=>(c[l+f]-a[l+f])/65536;u=d(6)>.8?-2.1:d(6)<-.8?.6:d(4)>1.9?-Math.PI:0,h=c[l+23]>0?-.3:Math.max(-.35,Math.min(.35,-d(4)*.07+d(5)*.1*Math.cos(u)))}r={turn:r.turn+(u-r.turn)*.11,lean:r.lean+(h-r.lean)*.15},ji(c,e,"laughs")&&(o=c[0]+cC)},render({x:a,y:c,z:l,tick:u,alpha:h,health:d,flash:f,charge:m}){let y=p=>s[p]+(r[p]-s[p])*h,g=u<o?1+.9*Math.abs(Math.sin(u*.33)):.9;i.object.position.set(a,c+.8*Math.sin(u*.07),l),i.object.rotation.set(0,y("turn"),y("lean"),"ZYX"),i.set({damage:Math.max(0,Math.min(1,(.95-d*t)/.8)),hit:f*f*.35,far:Math.max(0,Math.min(.62,-l/3200)),eye:m>0?1.4+.4*Math.sin(u*.6):1.1,mouth:g,time:u})}}}var cC,zb,eg=lt(()=>{"use strict";ut();Xt();Qs();Io();ln();bn();cC=100,zb=new WeakMap});var nu,Gb=lt(()=>{"use strict";nu=n=>({vx:e,vy:t,dx:i,dy:r})=>Math.hypot(e,t)>n?Math.atan2(t,-e):Math.atan2(r,-i)});function dC(){let n=new Map;return({vx:e,vy:t,dx:i,dy:r,tick:s,e:o})=>{Math.hypot(e,t)>.1&&n.set(o,{way:Math.atan2(t,-e),tick:s});let a=n.get(o);return a&&s>=a.tick&&s-a.tick<60?a.way:Math.atan2(r,-i)}}async function fC({model:n,picture:e}){let t=async(v,x,_,E=1)=>({body:Li(await n(`${v}.glb`),x,{width:1024,height:576,middle:[_[0]/1024,_[1]/576]}).scale(1,E,E),skin:await e(`${v}-plain.webp`)}),r=[512,396],s=5.3,o=[513,32],[a,c,l,u,h,d]=await Promise.all([t("missile",2.39,[541,285],1.35),t("torpedo",2.42,[597,294],1.2),t("mine",2.78,[514,286]),t("parachute",5.47,r),t("hook",s,o),t("shell",2.4,[505,288],1.15)]),f=(v,x,_=[])=>Ni(_.length?jn([v.body,..._]):v.body,[v.skin,v.skin],!1,x),m=[[[345,203],[395,206],[432,212],[471,218]],[[681,203],[631,206],[594,212],[555,218]]].flatMap((v,x)=>v.map(_=>Vb(5.47,r,_,[x?543:484,368],.3,[512,200]))),y=[456,570].map(v=>Vb(s,o,[v,122],[v,-3400],1,[452,462]).translate(0,4.5,0).rotateX(.3).translate(0,-4.5,0)),g=f(l,64);g.rim.value=.9,g.warm.value=.75;let p=f(d,8);return p.rim.value=.9,p.warm.value=.75,{shell:{shape:p,roll:dC()},rocket:{shape:f(a,32)},aimed_rocket:{shape:f(a,32),roll:nu(hC)},missile:{shape:f(a,8),roll:nu(2)},swift_missile:{shape:f(a,16),roll:nu(.5)},torpedo:{shape:f(c,4),roll:nu(1)},mine:{shape:g,roll:({tick:v,e:x})=>(x%2?1:-1)*v*.012+x},parachute:{shape:f(u,4,m),roll:({tick:v,e:x,vy:_})=>_>.45?2.6:Math.sin(v*.045+x*2)*.32},crane:{shape:f(h,6,y),roll:({tick:v,e:x})=>Math.sin(v*.05+x)*.04}}}var hC,Vb,pC,Cf,tg=lt(()=>{"use strict";ut();Zr();Io();Gb();hC=2.2,Vb=(n,[e,t],i,r,s,o)=>{let[a,c,l,u]=[(i[0]-e)*n,(t-i[1])*n,(r[0]-e)*n,(t-r[1])*n].map(f=>f/100),h=new Kt(Math.hypot(l-a,u-c),s,s).rotateZ(Math.atan2(u-c,l-a)).translate((a+l)/2,(c+u)/2,0),d=h.attributes.uv;for(let f=0;f<d.count;f++)d.setXY(f,o[0]/1024,o[1]/576);return Af(h,new D,0)};Cf=n=>pC??=fC(n)});function mC(n,e){let t=n.length,i=(o,a)=>{let c=(o[0]-a[0])**2+(o[1]-a[1])**2;return c?c*Math.log(c):0},r=Array.from({length:t+3},(o,a)=>a<t?[...n.map(c=>i(n[a],c)),1,...n[a],...e[a]]:[...n.map(c=>[1,...c][a-t]),0,0,0,0,0]);for(let o=0;o<t+3;o++){let a=r.reduce((c,l,u)=>u>=o&&Math.abs(l[o])>Math.abs(r[c][o])?u:c,o);[r[o],r[a]]=[r[a],r[o]],r.forEach((c,l)=>{if(l===o)return;let u=c[o]/r[o][o];if(u)for(let h=o;h<t+5;h++)c[h]-=u*r[o][h]})}let s=r.map((o,a)=>[o[t+3]/o[a],o[t+4]/o[a]]);return o=>{let a=[...n.map(c=>i(o,c)),1,...o];return[0,1].map(c=>a.reduce((l,u,h)=>l+u*s[h][c],0))}}function iu({middle:n,turn:e,scale:t}){let i=Math.cos(e)*t/100,r=Math.sin(e)*t/100;return([s,o])=>{let a=s-n[0],c=n[1]-o;return[a*i-c*r,a*r+c*i]}}function ru(n,e,t,i){let r=n.clone(),{uv:s}=r.attributes,o=iu(i),a=mC(t.from,t.to),c=[];for(let l=0;l<s.count;l++){let u=a([s.getX(l)*e.width,s.getY(l)*e.height]);c.push(...o(u),u[0]/e.width,u[1]/e.height)}return r.setAttribute("other",new Ge(c,4))}var Wb=lt(()=>{"use strict";ut()});function vC(){let n=new Qe(9,3.6,6,1).translate(4.5,0,0).scale(If,If,If),e=new Ut(n,new Ce({transparent:!0,depthWrite:!1,side:Dt,uniforms:pt(),vertexShader:"varying vec2 q; varying float own; void main() { q = uv; own = instanceMatrix[3].x * 0.7 + instanceMatrix[3].y; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float clock; varying vec2 q; varying float own;
      void main() { float long1 = 0.8 + 0.2 * sin(clock * 47.0 + own), x = q.x / long1, y = abs(q.y - 0.5) * 2.0, a = smoothstep(1.0, 0.25, y / max(0.02, 1.0 - x)) * smoothstep(1.0, 0.5, x);
        gl_FragColor = vec4(mix(vec3(1.0, 0.93, 0.72), vec3(1.0, 0.45, 0.10), smoothstep(0.0, 0.55, x + y * 0.4)), a * 0.95); }`}),ng);return e.frustumCulled=!1,e.count=0,e}async function _C({model:n,picture:e}){let[t,i,r,...s]=await Promise.all([n("fighter.glb"),n("fighter-top.glb"),n("fighter-belly.glb"),...["friendly","taken","top-friendly","top-taken","belly-taken"].map(R=>e(`fighter-${R}.webp`))]),[o,a,c,l,u]=s,h=(R,A)=>Li(R,A.scale,{...Sr,middle:[A.middle[0]/Sr.width,A.middle[1]/Sr.height]}).rotateZ(A.turn),d=h(t,xi),f=R=>({from:R.to,to:R.from}),m=[o,a],y=[c,l],g=[u,u],p=[[ru(d,Sr,qb,Bs),xi,Bs,m,y],[ru(h(i,Bs),Sr,f(qb),xi),Bs,xi,y,m],[ru(d,Sr,gC,ks),xi,ks,m,g],[ru(h(r,ks),Sr,xC,xi),ks,xi,g,m]],v=R=>{let[A,P]=R.flame.map(iu(R));return{x:A[0],y:A[1],turn:Math.atan2(A[1]-P[1],A[0]-P[0])}},[x,_,E]=[xi,Bs,ks].map(v),M=R=>{let A=p.map(([Z,C,N,k,Y])=>{let $=iu(C),z=iu(N),K=[C.eye,...C.guns].map((F,Q)=>({at:$(F),to:z([N.eye,...N.guns][Q]),size:Q?5:7}));return Ni(Z,k,!1,ng,[C.eye[0]/Sr.width,C.eye[1]/Sr.height,42/Sr.width],K,Y)}),P=vC(),B=new Ue,{dim:V,air:L,light:q,changed:U}=A[0];U.value=R;let O=0;return{object:new $e().add(...A.map(Z=>Z.object),P),draw(){},dim:V,air:L,light:q,changed:U,start(){for(let Z of A)Z.start();O=0},put(Z,C,N,k=0){let Y=Math.abs(k),$=(k<0?2:0)+(Y<.5?0:1),z=k<0?E:_;A[$].put(Z,C,N,Y<.5?Y:1-Y);let K=(F,Q)=>F+(Q-F)*Y;O<ng&&P.setMatrixAt(O++,B.makeRotationZ(K(x.turn,z.turn)).setPosition(K(x.x,z.x),K(x.y,z.y),-1.5*If).premultiply(Z))},done(){for(let Z of A)Z.dim.value=V.value,Z.air.copy(L),Z.light.copy(q),Z.changed.value=U.value,Z.rim.value=.9,Z.done();P.count=O,P.visible=O>0,P.instanceMatrix.needsUpdate=!0}}},b=M(0),S={shape:M(1),...Zb};return{shapes:{friendly:{shape:M(0),...Yb},turning:{shape:b,...Yb},hostile:S,scout:S},changed:b.changed}}var Pf,ng,If,Xb,Sr,xi,Bs,ks,ig,qb,$b,gC,xC,Kb,Zb,Yb,yC,Lf,rg=lt(()=>{"use strict";ut();Wb();Io();ln();Pf=3.3,ng=24,If=Pf/4.3,Xb=(n,e)=>Math.max(-e,Math.min(e,n)),Sr={width:1024,height:576},xi={middle:[520,300],turn:0,scale:Pf,eye:[413,316],guns:[[212,370],[482,500]],flame:[[757,267],[560,307]]},Bs={middle:[540,300],turn:-.2,scale:Pf,eye:[452,385],guns:[[297,420],[563,530]],flame:[[722,200],[600,440]]},ks={middle:[560,290],turn:.55,scale:Pf*.88,eye:[405,165],guns:[[218,226],[588,309]],flame:[[822,400],[600,312]]},ig=n=>({from:n.map(e=>e[0]),to:n.map(e=>e[1])}),qb=ig([[xi.eye,Bs.eye],[xi.guns[0],Bs.guns[0]],[xi.guns[1],Bs.guns[1]],[[330,320],[365,300]],[[600,440],[632,405]],[[385,228],[410,308]],[[497,272],[543,375]],[[428,416],[470,445]],[[365,382],[405,405]],[[503,360],[532,422]],[[545,150],[548,102]],[[688,188],[682,165]],[[575,177],[585,188]],[[555,385],[575,395]],[[610,280],[630,290]],[[318,167],[275,123]],[[248,197],[222,180]],[[378,235],[390,243]],[[740,485],[790,482]],[[797,455],[827,422]],[[720,315],[745,262]],[[625,345],[690,360]],[[440,174],[428,137]],[[578,52],[498,12]],[[565,140],[490,118]],[[816,160],[816,190]],[[680,268],[690,242]],[[768,275],[750,232]]]),$b=[[xi.eye,ks.eye],[xi.guns[0],ks.guns[0]],[xi.guns[1],ks.guns[1]],[[330,320],[320,290]],[[600,440],[675,345]],[[385,228],[372,128]],[[497,272],[467,83]],[[505,350],[500,160]],[[428,416],[400,222]],[[365,382],[350,215]],[[545,150],[535,95]],[[688,188],[620,165]],[[560,330],[560,300]],[[600,400],[610,420]],[[740,485],[835,95]],[[797,455],[887,148]],[[720,315],[735,300]],[[625,345],[655,170]],[[578,52],[575,80]],[[816,160],[828,235]],[[768,275],[835,408]]],gC=ig([...$b,[[318,167],[534,118]],[[248,197],[563,136]],[[378,235],[385,118]]]),xC=ig([...$b.map(([n,e])=>[e,n]),[[345,515],[458,425]],[[300,490],[440,430]],[[260,415],[418,415]],[[410,390],[475,400]]]),Kb=n=>Math.sign(n)*kn.smoothstep(Math.abs(n),.12,.9),Zb={roll:({vx:n,dive:e,tick:t,e:i})=>Xb(e*.1,.12)-Xb(Math.max(0,n)*.1,.2)+.03*Math.sin(t*.07+i*2),turn:({tick:n,e})=>.06*Math.sin(n*.03+e),aim:({dive:n})=>Kb(n)},Yb={...Zb,aim:({dive:n})=>Math.max(0,Kb(n))};Lf=n=>yC??=_C(n)});async function og({model:n,picture:e},t){let[i,r]=await Promise.all([n("turret.glb"),e("turret-taken.webp")]),s=e1(322,303,Df),o=sg(Ni(Li(i,Df,Of(322,303)),[r,r],!1,t,[279/1024,262/576,15/1024],[{at:s(173,255),size:8,hinge:s(264,261)},{at:s(279,262),size:5.5}]));o.object.children[0].material.side=Dt;let a=new Ue,c=new D;return{...o,put(l,u=0,h=0,d=0){let f=Nf(Math.cos(d)*2.2,-1,1);o.put(a.copy(l).scale(c.set(Math.abs(f)<.3?f<0?-.3:.3:f,1,1)),u,h,-Nf(Math.asin(Math.sin(d)),-.05,1.2))}}}async function EC(n){let{model:e,picture:t}=n,[i,r,s]=await Promise.all([e("gunboat.glb"),t("gunboat-taken.webp"),og(n,jb)]),o=sg(Ni(Li(i,Df,Of(510,303)),[r,r],!1,jb)),a=new Ue;return{shape:{...o,object:new $e().add(o.object,s.object),start(){o.start(),s.start()},put(l,u=0,h=0,d=0){o.put(l,u),s.put(a.makeTranslation(Jb,0,5).premultiply(l),u,h,d)},done(){s.light.copy(o.light),o.done(),s.done()}},roll:({tick:l,e:u,y:h})=>Math.sin(l*.05+u)*.02-.35*Nf((-46-h)/34,0,1),aim:({dx:l,dy:u})=>Math.atan2(-u,-l-Jb)}}async function wC({model:n,picture:e}){let[t,i]=await Promise.all([n("submarine.glb"),e("submarine-taken.webp")]),r=e1(499,326,Qb),s=sg(Ni(Li(t,Qb,Of(499,326)),[i,i],!1,SC,[511/1024,254/576,13/1024],[{at:r(511,254),size:7}])),o=new Ue;return{shape:{...s,put(c,l,u){s.put(o.makeTranslation(0,0,-26).multiply(c),l,u)}},roll:({y:c,vy:l})=>Nf((-46-c)/MC,0,1)*(l>0?.14:-.14)}}function AC(n,e,{count:t,long:i,dots:r,right:s,moored:o=!1}){let a=Ni(Li(n,i/r*100,Of(512,0)),[e,e],s,t,void 0,void 0,void 0,o?.4:.54),c=i/280,l=new Ut(new Qe(620,320).rotateX(-Math.PI/2).translate(170,.5,115),new Ce({transparent:!0,depthWrite:!1,side:Dt,uniforms:{...pt(),air:{value:a.air},light:{value:a.light}},vertexShader:`uniform vec3 air, light; varying vec3 vP, vSea; ${Xa} void main() { vP = position; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position * vec3(${(s?-c:c).toFixed(3)}, 1.0, ${c.toFixed(3)}), 1.0);
      vSea = seaAt(air, light, gl_Position.w - 336.0); }`,fragmentShader:`uniform sampler2D grain; uniform float clock; varying vec3 vP, vSea;
      void main() {
        float back = smoothstep(100.0, 460.0, vP.x), n = texture2D(grain, vec2(vP.x * 0.009 - clock * 0.05, vP.z * 0.004 + 0.3)).r * 0.6 + texture2D(grain, vec2(vP.x * 0.031 - clock * 0.11, vP.z * 0.01)).r * 0.4;
        float a = smoothstep(0.36 + 0.24 * back, 0.62 + 0.2 * back, n) * smoothstep(-140.0, -110.0, vP.x) * (1.0 - back) * (1.0 - smoothstep(12.0, 45.0, abs(vP.z) - 14.0 * back)) * ${o?"0.0":"0.75"};
        a = max(a, smoothstep(-140.0, -128.0, vP.x) * (1.0 - smoothstep(128.0, 142.0, vP.x)) * (1.0 - smoothstep(14.0, 44.0, vP.z)) * smoothstep(0.3, 0.6, n) * ${o?"0.35":"0.8"}); 
        
        float along = smoothstep(-142.0, -118.0, vP.x) * (1.0 - smoothstep(120.0, 146.0, vP.x)), down = smoothstep(0.0, 8.0, vP.z) * (1.0 - smoothstep(20.0, 230.0, vP.z)), waves = texture2D(grain, vec2(vP.x * 0.004, vP.z * 0.021 - clock * 0.06)).r;
        float mirror = along * down * smoothstep(0.24, 0.56, waves + 0.16 * down) * 0.62;
        gl_FragColor = vec4(mix(vSea * 0.5, mix(vSea, vec3(1.0), 0.42), a / max(a + mirror * (1.0 - a), 0.001)), a + mirror * (1.0 - a));
      }`}),t),u=a.object.children[0];return l.instanceMatrix=u.instanceMatrix,l.frustumCulled=!1,l.renderOrder=-4,l.count=0,a.object.add(l),{...a,done(){a.done(),l.count=u.count,l.visible=u.count>0}}}async function su({model:n,picture:e},t,i=!1){let[r,s,o]=await Promise.all([n("freighter.glb"),e("freighter-blue.webp"),e("freighter-red.webp")]),a=[!1,!0].flatMap(c=>[s,o].map(l=>AC(r,l,{count:t,long:280,dots:868,right:c,moored:i})));return{all:a,object:new $e().add(...a.map(c=>c.object)),start(){for(let c of a)c.start()},put(c,l,u){a[(u?2:0)+(l?1:0)].put(c)},done(){for(let c of a)c.done()}}}var Nf,Of,e1,sg,Df,jb,Jb,Qb,SC,MC,TC,t1,n1,ag=lt(()=>{"use strict";ut();Io();ln();Lp();Nf=(n,e,t)=>Math.max(e,Math.min(t,n)),Of=(n,e)=>({width:1024,height:576,middle:[n/1024,e/576]}),e1=(n,e,t)=>(i,r)=>[(i-n)/100*t,(e-r)/100*t],sg=n=>(n.changed.value=1,n.rim.value=.9,n),Df=13.6;jb=6,Jb=-202/100*Df;Qb=11.9,SC=4,MC=51;t1=n=>TC??=Promise.all([EC(n),wC(n)]).then(([e,t])=>({gunboat:e,submarine:t,adrift:{shape:e.shape,roll:({tick:i,e:r})=>.07+Math.sin(i*.04+r)*.02}})),n1=(n,e)=>{let t=(336-n.z)*.48+300,i=t-(e-n.from*60)*n.rate;return Math.abs(i)<=t?i:void 0}});async function Uf(n,e){let[t,i]=await Promise.all([n("quadcopter.glb"),e("quadcopter-taken.webp")]),r=(a,c)=>[a/1024,c/576],s=(a,c,l,u)=>({at:r(a,c),z:l,radius:u,wide:1.2,blades:2,from:r(265,182),to:r(176,182)}),o=Ni(Li(t,RC,{width:1024,height:576,middle:r(513,302)},s(294,180,3.9,6.9),s(431,183,-6.9,6.2),s(655,163,6.9,7.7),s(724,185,-4.6,6.5)),[i,i],!1,8,void 0,[{at:[-8.2,1.4],size:8.5}]);return o.changed.value=1,{shape:o,roll:({tick:a,e:c,vx:l})=>Math.sin(a*.06+c)*.04-CC(l*.14,.5),turn:({tick:a,e:c})=>.1*Math.sin(a*.023+c)}}var RC,CC,lg=lt(()=>{"use strict";Io();RC=5.8,CC=(n,e)=>Math.max(-e,Math.min(e,n))});function IC(){let n=[[-10,4,0,!1],[-7.5,7,0,!1],[3,6,0,!0],[4,3,5,!0],[6.5,1.5,3,!0],[4.5,-1.5,5.4,!0],[1.5,-1.5,5,!0],[0,-4,3.2,!0],[-4,-2.5,4.6,!0],[-7,-3.5,2.4,!0],[-9.5,0,0,!1]],e={[Co]:[],[Ja]:[],[tu]:[]},t=n.length,i=(l,u)=>n.map(([h,d,f])=>{let m=1+f*u/Math.hypot(h,d);return[h*m,d*m,l+f*u*.2]}),r=i(6,0),s=i(0,1),o=i(-6,.3),a=(l,...u)=>e[l].push(...u.flat());for(let l=0;l<t;l++){let u=(l+1)%t,h=n[l][3];a(Co,[0,0,6],r[u],r[l]),a(tu,[0,0,-6],o[l],o[u]);for(let[d,f]of[[r,s],[s,o]])a(h?l%3?tu:Ja:Co,d[l],d[u],f[l]),a(h?tu:Co,d[u],f[u],f[l])}let c=Object.entries(e).map(([l,u])=>{let h=new bt().setAttribute("position",new Ge(u,3));return h.computeVertexNormals(),[h,Number(l)]});for(let l of[[[5,2,1],[11,4,2],[14.5,3,3]],[[5,-1.5,-2],[12,-4,-1],[14,-7,0]],[[-3,-3,1],[-4,-9,2],[-2.5,-12,3]]]){let u=new Ta(new Ea(l.map(h=>new D(...h))),6,.55,6).toNonIndexed();c.push([u,j0])}for(let[l]of c)Ds(l,0,0,0,-.3,-.45);return c}function i1(){return{debris:{shape:{...ai(IC(),24),draw(){}},roll:({y:n,e})=>e*2.4+(n<60?(60-n)*.012*(e%2?1:-1):0)}}}var r1=lt(()=>{"use strict";ut();bn();J0()});var a1={};gu(a1,{createScene:()=>OC});var PC,LC,NC,s1,o1,DC,OC,l1=lt(()=>{"use strict";ut();Xt();Qs();Ha();Zd();P0();Ub();J0();eg();tg();rg();ag();gf();lg();r1();PC=158,LC=330,NC=520,s1=28.5,o1=n=>{let e=Math.max(0,Math.min(1,n/NC));return LC*e*e*(3-2*e)},DC=[{from:5,z:-600,rate:2.9},{from:35,z:-850,rate:1.9}],OC=async({ir:n,picture:e,model:t})=>{let[i,r,s]=await Promise.all([t("commander.glb"),e("dark-tower.webp"),e("clouds-high.webp")]),o=Ob({tower:r,clouds:s}),a=Bb(),c=await su({model:t,picture:e},1),l=await su({model:t,picture:e},1,!0),u=new Ue,h=await Cf({model:t,picture:e}),d=null,f=m=>$_(Si(m,n,"bridge_cracks"),Si(m,n,"bridge_groans"));return{object:new $e().add(o.object,a.object,c.object,l.object),shapes:{...i1(),...(await Lf({model:t,picture:e})).shapes,quadcopter:await Uf(t,e),...await t1({model:t,picture:e}),rocket:h.rocket,aimed_rocket:h.aimed_rocket,torpedo:h.torpedo,mine:h.mine,shell:h.shell,crane:h.crane},sky:o.sky,characters:{commander:Rf(i,n)},tick({prev:m,cur:y,from:g,moved:p}){let v=[],x=[],_=y[0],E=f(m),M=f(y),b=0;for(let[R,A,P]of[[1,E.right,M.right],[-1,E.left,M.left]])if(!A&&P&&P<1){let B=160+br+R*PC-p;v.push({type:"sound",kind:"bridge-groan",x:B,y:60,z:66}),x.push(...$d("crack",B,8,66,_,p),...$d("crack",B,78,56,_,p))}for(let R of a.happened(g,p))x.push(...$d(R.what,R.x+160,90-R.y,-R.z,_,p)),b+=R.what==="crack"?.4:.8;let S=Si(y,n,"to_the_tower");return d=S?Qc(p):null,S===390&&x.push(...Kd(160+Qc(p),90-s1,1886,_,p)),{events:v,births:x,shake:b}},aside(m,y){if(d===null||y>=0)return m;let g=Math.min(1,y/-1890),p=g*g*(3-2*g),v=m/(Za-y),x=d/(Za- -1890);return(Za-y)*(v+(x-v)*p)},render(m,y,g,p){for(let M of[a.object,c.object,l.object])M.visible=!p?.left;if(p?.left)return o.leave(g,y,p),{rise:0};let v=Si(m,n,"to_the_tower"),x=v+y-m[0],_=v?o1(x):0;d=v?Qc(g):null,o.field.render(y,v?{x:0,y:s1+o1(390),ago:x-390,force:1}:void 0),o.render(g,y,_,p);let E=Si(m,n,"harbour");c.start(),DC.forEach((M,b)=>{let S=E?n1(M,E+y-m[0]):void 0;S!==void 0&&c.put(u.makeTranslation(S,-60+Math.sin(y*.012+b)*.6,M.z),b===0,M.rate<2.5)}),l.start();for(let M of o.berths())l.put(u.makeTranslation(M.x,-60-_+Math.sin(y*.01)*.3,mf),M.red,M.right);l.done();for(let M of[...c.all,...l.all])M.air.copy(o.horizon);return c.done(),a.object.position.y=-_,a.render(g,f(m)),{rise:_}}}}});async function kC({model:n,picture:e}){let[t,i,r]=await Promise.all([n("chopper.glb"),e("chopper-friendly.webp"),e("chopper-taken.webp")]),s=(f,m)=>[f/1024,m/576],o=Li(t,UC,{width:1024,height:576,middle:s(440,322)},{at:s(491,184),radius:27,wide:2,blades:4,from:s(405,185),to:s(36,152)}),a=o.clone().translate(-6.5,0,0),c=a.attributes.hinge;for(let f=0;f<c.count;f++)c.setX(f,c.getX(f)-6.5);let l=(f,m,y=o,g=1)=>{let p=Ni(y,[i,r],f,g,void 0,f?[]:[FC]);return p.changed.value=m,p},u=l(!0,0),h=f=>.12*Math.sin(f*.021);return{shapes:{chopper:{shape:u,roll:({tick:f})=>-.05+Math.sin(f*.03)*.03,turn:({tick:f})=>h(f)},stolen:{shape:l(!0,1),roll:({vx:f})=>-.1-Math.min(.2,Math.max(0,f)*.08)},gunship:{shape:l(!1,1,a,2),roll:({tick:f,vx:m})=>.06+Math.sin(f*.05)*.03-m*.12,turn:({tick:f,vx:m})=>c1(m*.3,.3)+h(f),aim:({dx:f,dy:m})=>c1(Math.atan2(m,-f)-.06,.4)},falling:{shape:l(!1,1,a,2),roll:({y:f,tick:m})=>.2-(f<40?m*.07:0)}},changed:u.changed}}var UC,FC,c1,BC,u1,h1=lt(()=>{"use strict";Io();UC=6.2,FC={at:[-6.5-24.4,-3.4],size:8,hinge:[-6.5-15.5,-3.4]},c1=(n,e)=>Math.max(-e,Math.min(e,n)),u1=n=>BC??=kC(n)});function f1(){let n=new ii().copy(new Qe(1,1).translate(0,.5,0)),e=(r,s)=>{let o=Math.sin(r*127.1+s*311.7)*43758.5453;return o-Math.floor(o)};n.setAttribute("drop",new sn(new Float32Array(Array.from({length:d1},(r,s)=>[e(s,1),e(s,2),e(s,3),e(s,4)]).flat()),4));let t={...pt(),now:{value:0},moved:{value:0},roof:{value:new D(1e6,1e6,0)}},i=new Fe(n,new Ce({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:`attribute vec4 drop; uniform float now, moved; uniform vec3 roof; varying float vA, vY;
      void main() {
        float z = mix(-230.0, 70.0, drop.z), away = (336.0 - z) / 336.0, wide = 420.0 * away, high = 230.0 * away, speed = 6.5 + 2.5 * drop.w, y = high * 0.5 - mod(drop.y * high + now * speed, high), x = mod(drop.x * wide - moved * 0.9 - now * 1.1, wide) - wide * 0.5;
        if (z > roof.z && x > roof.x && x < roof.y) z = 1e5; 
        float len = 13.0 + 11.0 * drop.w; vec2 way = normalize(vec2(-3.4, -speed)); 
        vA = mix(0.24, 0.44, drop.z); vY = position.y;
        gl_Position = projectionMatrix * viewMatrix * vec4(vec3(x, y, z) + vec3(-way * position.y * len + vec2(-way.y, way.x) * position.x * 0.36, 0.0), 1.0);
      }`,fragmentShader:"varying float vA, vY; void main() { gl_FragColor = vec4(0.82, 0.87, 0.93, vA * smoothstep(0.0, 0.25, vY) * smoothstep(1.0, 0.4, vY)); }"}));return i.frustumCulled=!1,i.renderOrder=6,{object:i,roof:t.roof.value,render(r,s,o){n.instanceCount=Math.round(d1*Math.min(1,r)),i.visible=n.instanceCount>0,t.now.value=s%1e5,t.moved.value=o}}}var d1,p1=lt(()=>{"use strict";ut();ln();d1=700});function x1(n,e={glsl:"",main:"",uniforms:{}},t={value:0}){let i={value:new Rt(0,0,0,0)},r={value:0},s={value:0},o=new Fe(new Qe(4200,1500).rotateX(-Math.PI/2).translate(-450,ug,-640),new Ce({transparent:!0,uniforms:{...pt(),...e.uniforms,him:i,at:r,veil:s,dusk:t,air:{value:n}},vertexShader:"varying vec3 vW; varying float vD; void main() { vW = position; vec4 p = modelViewMatrix * vec4(position, 1.0); vD = -p.z; gl_Position = projectionMatrix * p; }",fragmentShader:`uniform sampler2D grain; uniform float clock; uniform vec3 air; uniform vec4 him; uniform float at, veil, dusk; varying vec3 vW; varying float vD; ${e.glsl}
      float dice(vec2 i) { return fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453); }
      float rings(vec2 q) { vec2 i = floor(q), f = fract(q) - 0.5; float age = fract(clock * 1.7 + dice(i)), r = length(f - 0.25 * (vec2(dice(i + 3.0), dice(i + 7.0)) - 0.5)); return smoothstep(0.05, 0.0, abs(r - age * 0.34)) * (1.0 - age); }
      void main() {
        vec2 q = vec2(vW.x + at, vW.z); float edge = 0.0, falls = 1.0, rough = texture2D(grain, q * 0.031).r, patches = 0.47 + 0.10 * sin(q.x * 0.031 + 1.7 * sin(q.y * 0.043 + 0.6)) * sin(q.y * 0.071 + 1.3 * sin(q.x * 0.0173)) + 0.07 * sin(q.x * 0.0117 + q.y * 0.052) + 0.16 * (texture2D(grain, q * vec2(0.0021, 0.0047) + 0.3).r - 0.5);
        float walk = smoothstep(${(ou+.6).toFixed(1)}, ${(ou-.6).toFixed(1)}, q.y), top = walk * step(${(ou-18).toFixed(1)}, q.y), face = step(${ou.toFixed(1)}, q.y) * step(q.y, ${(ou+7).toFixed(1)}); 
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
      }`})),a=new Fe(o.geometry,new qn({colorWrite:!1}));return a.position.y=-.2,a.renderOrder=-4,{object:new $e().add(a,o),him:i.value,at:r,veil:s}}function v1(){let n={value:1},e=new Fe(new Qe(6e3,1500).translate(0,750,-2700),new Ce({transparent:!0,depthWrite:!1,uniforms:{...pt(),much:n},vertexShader:"varying vec2 q; void main() { q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D grain; uniform float clock, much; varying vec2 q; void main() { float h = texture2D(grain, q * vec2(0.00022, 0.0005) + vec2(clock * 0.001, 0.0)).r; gl_FragColor = vec4(0.13, 0.15, 0.18, much * 0.72 * smoothstep(120.0, 620.0, q.y + (h - 0.5) * 700.0)); }"}));return e.renderOrder=-8.5,{object:e,much:n}}var ug,ou,Dn,m1,g1,V5,hg=lt(()=>{"use strict";ut();ln();bn();qa();ug=-80,ou=-58,Dn=(n,e,t,i,r,s=0,o=!1)=>({kind:n,x:e,z:t,high:i,scale:r,turn:s,tint:0,orange:o}),m1=906.831,g1=8401.667,V5=[Dn("slab",-212,-150,330,1.45,.1),Dn("round",-118,-200,330,1.1),Dn("slab",216,-160,330,1.45,-.12,!0),Dn("round",330,-190,330,1.2),Dn("slab",-330,-170,330,1.45),Dn("stalk",-34,-330,132,.8,0,!0),Dn("sail",150,-400,250,1),Dn("tall",420,-260,300,1.2,-.1),Dn("curved",-170,-440,210,1.1,.15),Dn("round",270,-480,260,1.1),Dn("slab",-300,-480,260,1.2),Dn("slab",520,-470,230,1.1,.1),Dn("slab",46,-700,104,.9,.1),Dn("round",150,-740,130,.9),Dn("tall",-60,-760,122,.9),Dn("curved",-210,-720,170,1),Dn("slab",260,-740,200,1.1,0,!0),...Array.from({length:30},(n,e)=>Dn(["slab","round","tall","curved"][e%4],-763+e*88+e*37%24,-1300-e*53%160,150+e*61%90,.9))]});var Hs,Qa,HC,el,Ff,_1,dg,zC,GC,VC,au,fg,Bf,y1,b1,pg,E1,mg,S1,gg,M1=lt(()=>{"use strict";hg();Hs=n=>{let e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)},Qa=5601,HC=330,el={x:4730,z:-1985},Ff=-1890,_1=10500,dg=300,zC=1200,GC=900,VC=100,au=840,fg=(n,e=Qa)=>(n<dg?n*n/(2*dg):n-dg/2)+(zC+e-Qa)*Hs(n/_1),Bf=n=>GC*Hs(n/_1),y1=20,b1=(n,e)=>y1+(HC-y1+VC*Hs(n/6500))*(1-Hs(e/au)),pg=(n,e=Qa)=>el.x-e-n+fg(n,e),E1=(n,e)=>.72*Hs((n-300)/6e3)+.28*Hs(e/au),mg={x:-g1-m1,ticks:897},S1=(n,e)=>.22*Hs((n-9500)/3e3)+.78*Hs(e/au),gg=315});function qC(){let n=1981,e=()=>(n=Math.imul(n^n>>>15,739982445)+2654435769|0,(n>>>0)/2**32),t=[];return XC.forEach((i,r)=>{for(let s=r*130,o=0,a=-9;;o++){let c=i.kinds[o%i.kinds.length],l=.92+e()*.2,u=Hc[c]*l;if(s+2*u+i.gap>tl+r*130)break;let h=(o+r)%i.tall===i.tall-1,d=c==="stalk"||r>0&&!h&&o-a>3&&e()<.5;d&&(a=o),t.push({kind:c,scale:l,row:r,x:s+u,z:i.z,high:WC+i.top+(c==="stalk"?-14:h?i.more:0)+(e()-.5)*22,turn:(e()<.7?-1:1)*(.16+e()*.2),tint:e()<.7?0:e()<.5?1:2,orange:d}),s+=2*u+i.gap*(.6+e()*.8)}}),t}function A1(n,e,t){let i={...pt(),...t,air:{value:n},moved:{value:0},turned:{value:0},round:{value:-1},rise:{value:0},shut:{value:-1},left:{value:-1},face:{value:e},worn:{value:1}},r=qC(),s=new $e,o=new Ce({uniforms:i,side:Dt,vertexShader:`${xg} ${yg} void main() { gl_Position = wall(along(place.x, place.z), -60.0 - rise); }`,fragmentShader:_g}),a=r.filter(d=>d.row===1&&d.kind==="slab").filter((d,f)=>f%2===0),c=new ii().copy(new Qe(52,66));for(let d of a)d.orange=!1;for(let d of Ro(r,o))s.add(d);let l=new $e,u=new Ce({uniforms:i,side:Dt,vertexShader:`${xg} ${yg} void main() { gl_Position = wall(along(place.x, place.z), -60.0 - rise); vec3 p = position; float c = cos(place.w), s = sin(place.w); p.y += lift * size.x / size.y; gl_Position = projectionMatrix * viewMatrix * vec4(vec3(c * p.x + s * p.z, -p.y, c * p.z - s * p.x) * size.y + vec3(along(place.x, place.z), -60.0 - rise, place.z), 1.0); }`,fragmentShader:_g});for(let d of Ro(r.filter(f=>f.row===1||f.row===2),u))l.add(d);for(let d of l.children)d.renderOrder=-5;s.add(l),c.setAttribute("place",new sn(new Float32Array(a.flatMap(d=>[d.x,0,d.z,d.turn])),4)).setAttribute("size",new sn(new Float32Array(a.flatMap(d=>[d.high,d.scale])),2)),c.instanceCount=a.length,e.colorSpace=kt;let h=new Fe(c,new Ce({uniforms:i,vertexShader:`${xg} attribute vec4 place; attribute vec2 size; varying vec2 vUv; varying float vX; void main() { vUv = uv; vX = place.x; float c = cos(place.w), s = sin(place.w); vec3 p = position + vec3(0.0, 0.0, 24.5); p = vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x) * size.y;
      gl_Position = projectionMatrix * viewMatrix * vec4(p + vec3(along(place.x, place.z), size.x - 62.0 - rise - 46.0, place.z), 1.0); }`,fragmentShader:`uniform sampler2D face, grain; uniform vec3 air; uniform float clock; varying vec2 vUv; varying float vX;
      void main() {
        vec2 e = abs(vUv - 0.5) * vec2(52.0, 66.0); if (max(e.x - 24.0, e.y - 31.0) > 0.0) { gl_FragColor = vec4(mix(vec3(0.14, 0.17, 0.22), air, 0.2), 1.0); return; } 
        float t = clock * 0.25 + vX * 0.013, tear = step(0.93, sin(t * 5.0)) * (texture2D(grain, vec2(vUv.y * 0.6, clock * 0.7)).r - 0.5) * 0.35, big = 1.10 - 0.07 * sin(t * 2.0);
        vec3 c = texture2D(face, (vec2(vUv.x + tear, vUv.y) - 0.5) / big + 0.5).rgb; c = mix(c, c * (1.05 + 0.25 * sin(clock * 3.0)), smoothstep(0.25, 0.5, c.r - max(c.g, c.b)));
        c *= 0.86 + 0.08 * sin(vUv.y * 190.0) + 0.10 * smoothstep(0.08, 0.0, abs(fract(vUv.y + t * 0.6) - 0.5)); 
        gl_FragColor = vec4(mix(c, air, 0.14), 1.0);
      }`}));return h.frustumCulled=!1,s.add(h),{object:s,render(d,f,m,y,g,p){i.left.value=p,l.visible=g>=0&&y<90,i.moved.value=d,i.turned.value=f,i.round.value=m,i.rise.value=y,i.shut.value=g}}}function R1(n,e){let t={...pt(),...e,air:{value:n},rise:{value:1e3},worn:{value:1}},i=Array.from({length:vg},()=>({kind:"slab",x:0,z:0,high:400,scale:1,turn:0,tint:0,orange:!1})),r=Ro(i,new Ce({uniforms:t,side:Dt,vertexShader:`${yg} void main() { gl_Position = wall(place.x, place.y - size.x); }`,fragmentShader:_g})).find(h=>h.geometry.instanceCount>0),s=r.geometry,o=s.attributes.place;o.setUsage(Kr);let a=9,c=w1*2/a,l=ai(Array.from({length:a},(h,d)=>[ct(c+.2,6,48,-w1+c*(d+.5),T1-1,0),d%2?2764344:15909424]),vg,0),u=0;return{shape:{object:new $e().add(r,l.object),draw(){},dim:l.dim,air:l.air,light:l.light,start(){u=0,l.start()},put(h){if(u<vg){let d=h.elements;o.setXYZW(u++,d[12],d[13]+T1,0,0),l.put(h)}},done(){s.instanceCount=u,r.visible=u>0,o.needsUpdate=!0,l.done()}}}}var tl,WC,XC,xg,yg,_g,vg,w1,T1,C1=lt(()=>{"use strict";ut();ln();bn();qa();Mo();tl=3200,WC=480,XC=[{z:92,gap:520,top:-62,tall:99,more:0,kinds:["slab","round","tall"]},{z:-165,gap:74,top:-66,tall:5,more:74,kinds:["slab","round","stalk","tall","slab","round","curved"]},{z:-265,gap:46,top:-62,tall:4,more:88,kinds:["tall","curved","slab","round","stalk","slab","sail"]},{z:-365,gap:30,top:-52,tall:4,more:80,kinds:["round","tall","slab","sail"]}];xg=`uniform float moved, turned, round, rise, shut, left;
  float gone(float z) { return moved - turned * z / round; }
  
  float along(float x, float z) { float at = mod(x - gone(z) + ${tl/2}.0, ${tl}.0) - ${tl/2}.0, edge = 230.0 - z * 0.5; return ${tl/2}.0 - at > gone(z) + ${tl/2}.0 - edge - 230.0 || (left >= 0.0 && at > edge - left * (1.0 - z / round)) || (z > 0.0 && (gone(z) - edge + at < 5200.0 || (shut >= 0.0 && at > edge - shut))) ? 1e5 : at; }`,yg=`attribute float lift, skin; attribute vec2 cell; attribute vec4 place; attribute vec3 tint; attribute vec3 size;
  varying vec3 vN, vT, vY; varying vec2 vC; varying float vS, vZ; flat varying float vB, vO;
  vec4 wall(float x, float foot) {
    vO = size.z; vB = fract(place.y * 7.31 + place.x * 0.0137); float c = cos(place.w), s = sin(place.w); vec3 p = position; p.y += lift * size.x / size.y;
    vY = vec3(p.y * size.y, size.x - p.y * size.y, 0.0); p = vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x) * size.y;
    vN = vec3(c * normal.x + s * normal.z, normal.y, c * normal.z - s * normal.x); vT = tint; vC = cell; vS = skin; vZ = place.z;
    return projectionMatrix * viewMatrix * vec4(p + vec3(x, foot, place.z), 1.0);
  }`,_g=`uniform vec3 air; uniform float rise; varying vec3 vN; varying float vZ; ${Zc}
  void main() { vec3 c = facade(normalize(vN)); float far = vZ < -1.0 ? 0.20 + 0.26 * smoothstep(-160.0, -365.0, vZ) : 0.0;
    c *= vZ > 1.0 ? vec3(0.40, 0.44, 0.54) : vec3(1.0); 
    float mist = smoothstep(420.0, 120.0, vY.x) * smoothstep(60.0, 330.0, rise); 
    gl_FragColor = vec4(mix(c, air, max(far * (1.0 - 0.6 * home), mist * 0.9)), 1.0); }`;vg=8,w1=34,T1=60});async function P1({model:n,picture:e}){let t=await Uf(n,e),i=t.shape,r={...pt(),tint:{value:Pt(16777215)}},s=(p,v)=>new Ce({transparent:!0,depthWrite:!1,side:Dt,uniforms:r,vertexShader:p,fragmentShader:`uniform float clock; varying vec2 q; varying vec3 vN, vW, vState; void main() { ${v} }`}),o=(Hf*Hf+zf*zf)/(2*zf),a=new hi(o,24,10,0,Math.PI*2,0,Math.asin(Hf/o)).rotateZ(Math.PI/2).translate(o-zf/2-1,0,0),c=new Ut(a,s("varying vec2 q; varying vec3 vN, vW, vState; void main() { vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); q = position.yz; vN = normal; vW = w.xyz; vState = instanceColor; gl_Position = projectionMatrix * viewMatrix * w; }",`float rim = 1.0 - abs(dot(normalize(vN), normalize(cameraPosition - vW))), line = smoothstep(0.75, 1.0, sin(q.x * 2.1 - clock * 9.0)), edge = smoothstep(0.55, 0.95, rim);
     vec3 c = mix(vec3(0.0, 0.50, 0.56), vec3(0.62, 1.0, 0.95), edge * 0.9 + line * 0.3);
     gl_FragColor = vec4(mix(c, vec3(1.0), vState.r * 0.9), min(1.0, 0.68 + 0.5 * edge + 0.12 * line + 0.4 * vState.r));`),kf),l=new Ut(new Qe(1,2,12,2).translate(.5,0,0),s(`varying vec2 q; varying vec3 vN, vW, vState; void main() { q = position.xy; vN = normal; vState = instanceColor; vec3 half1 = instanceMatrix[2].xyz;
      vW = mix(instanceMatrix[0].xyz, instanceMatrix[1].xyz, q.x) + half1 * q.y * mix(0.22, 1.0, q.x); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,`float side = 1.0 - q.y * q.y, moving = 0.75 + 0.25 * sin(q.x * 16.0 - clock * 22.0), on = vState.r;
     gl_FragColor = vec4(mix(vec3(0.0, 0.70, 0.76), vec3(0.7, 1.0, 0.96), (1.0 - smoothstep(0.0, 0.25, q.x)) * (0.4 + 0.6 * on)), side * mix(0.6 * (1.0 - q.x) * (1.0 - q.x), (0.85 - 0.3 * q.x) * moving, on));`),kf);for(let p of[c,l])p.setColorAt(0,new Ee(0,0,0)),p.frustumCulled=!1,p.renderOrder=7,p.count=0;l.renderOrder=6;let u=[],h=[],d=new Ue,f=new Ee,m=(p,v)=>{p.count=v,p.visible=v>0,p.instanceMatrix.needsUpdate=p.instanceColor.needsUpdate=!0},y=0,g=()=>{++y%2||(u.forEach((p,v)=>{let x=h.filter(R=>Math.abs(R.y-p.y)<I1&&R.x<p.x&&p.x-R.x<I1).sort((R,A)=>R.distanceToSquared(p)-A.distanceToSquared(p))[0],[_,E,M]=x?[x.x+1,x.y,x.z]:[p.x,p.y-8.5,p.z],[b,S]=x?[0,Hf*.8]:[4,0];l.setMatrixAt(v,d.set(p.x,_,b,0,p.y,E,S,0,p.z,M,0,0,0,0,0,1)),l.setColorAt(v,f.setScalar(x?1:0))}),m(l,u.length))};return{shield_drone:{...t,shape:{...i,object:new $e().add(i.object,l),start(){i.start(),u.length=0},put(p,v,x,_){u.length<kf&&(i.put(p,v,x,_),u.push(YC.clone().applyMatrix4(p)))},done(){i.done(),g()}}},drone_shield:{shape:{object:new $e().add(c),draw(){},dim:{value:0},air:Pi.clone(),light:r.tint.value,start(){h.length=0},put(p,v=0){let x=h.length;x<kf&&(c.setMatrixAt(x,p),c.setColorAt(x,f.setRGB(v,0,0)),h.push(new D().setFromMatrixPosition(p)))},done(){m(c,h.length),g()}}}}}var kf,YC,Hf,zf,I1,L1=lt(()=>{"use strict";ut();ln();bn();lg();kf=8,YC=new D(.3,-5,7),Hf=7,zf=4,I1=40});function D1(n,e,t,i,r,s){let o=Math.hypot(t-n,i-e),a=Math.round(o/(r*1.3)),c=-(i-e)/o*r/2,l=(t-n)/o*r/2,u=(d,f)=>[n+(t-n)*d/a+c*f,e+(i-e)*d/a+l*f],h=[];for(let d of[-1,1])h.push(rl(...u(0,d),...u(a,d),s,1.6));for(let d=0;d<a;d++)h.push(rl(...u(d,d%2?1:-1),...u(d+1,d%2?-1:1),s,.9));return h}function KC(){let n=[[ct(lu,8,zs-il,Lo,yi-4,nl),li],[ct(lu,7,zs-il,Lo,Wi+3.5,nl),li],[ct(62,9,36,Lo+6,Wi+11,nl),li],[ct(lu,Wi-yi,3,Lo,(Wi+yi)/2,il),O1],[ct(5,Wi-yi,zs-il,Gf+2.5,(Wi+yi)/2,nl),li],[ct(3,Wi-yi,zs-il,Mr-1.5,(Wi+yi)/2,nl),li],[ct(92,420,50,Lo,yi-218,nl),li],[ct(cu-Mr,6,30,(cu+Mr)/2,On-3,0),No],rl(Mr,yi-6,Mr+52,On-46,-20,3),rl(Mr+52,On-46,vi,On-46,-24,3),[ct(9,14,9,vi,On+60,-26),li],[ct(12,9,8,vi-34,On+63,-26),li],[ct(.8,34,.8,vi+50,On+51,-26),No],[ct(5,6,4,vi+50,On+33,-26),bg],[ct(3,4,2,vi+50,On+28,-26),No],rl(vi,On+88,vi-38,On+70,-26),rl(vi,On+88,vi+40,On+70,-26),...D1(vi,On-330,vi,On+88,8,-26),...D1(vi-40,On+68,vi+54,On+68,5,-26)];for(let e of[0,.324,.617,.811,1])n.push([ct(4,Wi-yi,3,Gf+2+(lu-4)*e,(Wi+yi)/2,zs-1),li]);for(let e=0;e<24;e++)n.push([ct(80,7,1.5,Lo,yi-20-e*16,zs-3.6),$C]);for(let e=0;e<9;e++){let t=(cu-Mr)/9;n.push([new bt().copy(ZC(t*.55)).translate(Mr+t*(e+.5),On-3,15.2),bg])}return n}function U1(){let n=ai([[ct(12,11.6,12),bg],[ct(12.4,2,12.4,0,4.4),No],[ct(12.4,2,12.4,0,-4.4),No]],12,0),e=ai([[ct(27,14,3),O1],[ct(29,2,3.6,0,7),li],[ct(29,2,3.6,0,-7),li],[ct(13,2.6,1,0,0,1.8,.5),li],[ct(5,5,1,5.6,3,1.8,.5),li],[ct(5,5,1,-5.6,-3,1.8,.5),li],[ct(2,6,2,-9,-10),N1],[ct(2,6,2,9,-10),N1]],4,0);return{loose_crate:{shape:n},roof_sign:{shape:e}}}function jC(){let n=(e,t,i,r=0)=>[new hi(1,24,14).scale(t,e,e).translate(r,0,0),i];return[n(17,62,5858428),n(17.6,22,No,-4),[ct(26,7,9,-6,-19,0),No],[ct(18,24,2,54,0,0),12071482],[ct(18,2,24,54,0,0),12071482],[ct(12,2,9.4,-8,-18,0),16726832]]}function F1(n){n.colorSpace=kt;let e=new Fe(new Qe(lu-4,Wi-yi).translate(Lo,(Wi+yi)/2,zs-1.5),new Ce({uniforms:{map:{value:n}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 vUv; void main() { gl_FragColor = vec4(texture2D(map, vUv).rgb, 1.0); }"})),t=[ai(KC(),1,0),ai(jC(),1,0)],[i,r]=t,s=new Ue;return{object:new $e().add(i.object,e,r.object),all:t,render(a,c,l){let u=JC*Math.max(0,1-a/150)-a;e.visible=a<cu+260,e.position.x=u,i.start(),a<cu+260&&i.put(s.makeTranslation(u,0,0)),i.done();let h=Po.wide/2-(Po.wide/2-Po.x+c*Po.speed)%Po.wide;r.start(),r.put(s.makeTranslation(h,Po.y-l+Math.sin(c*.006)*5,Po.z)),r.done()}}}var li,$C,O1,No,bg,N1,Gf,Mr,cu,On,vi,Lo,lu,yi,Wi,il,zs,nl,rl,ZC,JC,Po,B1=lt(()=>{"use strict";ut();bn();li=15988219,$C=4153268,O1=16742940,No=2764344,bg=15909424,N1=9411246,Gf=190,Mr=302,cu=407,On=-26,vi=356,Lo=(Gf+Mr)/2,lu=Mr-Gf,yi=-36,Wi=21,il=-74,zs=-16,nl=(il+zs)/2,rl=(n,e,t,i,r,s=1.2)=>[new Kt(Math.hypot(t-n,i-e),s,s).rotateZ(Math.atan2(i-e,t-n)).translate((n+t)/2,(e+i)/2,r),li];ZC=n=>{let e=new Kt(n,6,.6),t=e.attributes.position;for(let i=0;i<t.count;i++)t.setX(i,t.getX(i)+t.getY(i)*.6);return e};JC=14,Po={x:950,y:330,z:-1500,wide:2600,speed:.55}});var G1={};gu(G1,{createScene:()=>rI});var uu,k1,H1,QC,eI,z1,tI,nI,iI,rI,V1=lt(()=>{"use strict";ut();Xt();Qs();Ha();Y0();$0();K0();bn();h1();eg();rg();tg();gf();ag();U0();p1();qa();hg();B0();M1();C1();L1();B1();uu=336,k1=28,H1=2.5,QC=1450,eI=.5,z1=Pt(10276340),tI=Pt(11845838),nI=Pt(12765904),iI=[{...Fs,from:0,grey:0},{...Fs,from:1,foot:13883870,light:14870768,grey:1}],rI=async({ir:n,picture:e,model:t})=>{let i={model:t,picture:e},[r,s,o,a,c,l,u,h,d,f,m]=await Promise.all([t("commander.glb"),e("dark-tower.webp"),e("clouds-high.webp"),e("screen-commander.webp"),e("shop-room.webp"),Lf(i),u1(i),Cf(i),P1(i),og(i,4),Mb(e)]),y=z1.clone(),g=new $e,p=af(y,el.z,void 0,m),v=uf(s,y),x=hf(y),_=A1(y,a,m),E=bf(o),M=F1(c),b=R1(y,m),S=f1(),R=x1(y),A=v1(),P=Ef({far:Fs.foot,wide:12e3,deep:12e3}),B=Sf(iI,P,M.all,[]);P.object.position.y=-60;let V=pf(y,100),L=await su(i,1,!0),q=new Ue;for(let N of L.all)N.air=y;g.add(V.object,L.object,P.object,p.object,v,x.object);let U=N=>{let k=Bf(N);return(pg(N,O)+cf)*(uu-Ff-k)/(uu-el.z-k)},O=Qa,Z=null,C=(N,k)=>{Z=Si(N,n,"into_the_tower")?{x:U(k),z:Ff+Bf(k)}:null};return{object:new $e().add(B.object,E.object,g,_.object,M.object,S.object,R.object,A.object),sky:B,shapes:{scout:l.shapes.scout,gunship:u.shapes.gunship,falling:u.shapes.falling,rocket:h.rocket,aimed_rocket:h.aimed_rocket,missile:h.missile,...d,...U1(),roof:b,roof_gun:{shape:f,aim:({dx:N,dy:k})=>Math.atan2(-k,-N)}},characters:{hunted:Rf(r,n,eI)},tick({cur:N,moved:k}){let Y=[];return C(N,k),Z&&Si(N,n,"into_the_tower")===gg&&Y.push(...Kd(160+Z.x,90-k1,-Z.z-4,N[0],k)),{events:[],births:Y,shake:0}},aside(N,k){if(!Z||k>=0)return N;let Y=Math.min(1,k/Z.z),$=Y*Y*(3-2*Y),z=N/(uu-k),K=Z.x/(uu-Z.z);return(uu-k)*(z+(K-z)*$)},render(N,k,Y,$){O=$?.before??Qa;let z=se=>se?se+k-N[0]:0,K=z(Si(N,n,"to_the_street")),F=z(Si(N,n,"into_the_tower")),Q=b1(Y,K),J=E1(Y,K),X=Bf(Y),_e=fg(Y,O);C(N,Y),$?.left||B.at(J);let ie=Math.min(1,K/au),fe=$?.left?Y-$.left.moved:-1;if(y.lerpColors(z1,tI,J).lerp(nI,ie),g.position.y=-Q,p.object.position.y=-320*ie,p.render(O+Y,-1e5,_e,X,Math.min(1,J*1.4)),v.position.set(pg(Y,O),0,el.z+X),x.object.position.set(U(Y),0,Ff+X),x.render(k,F?{x:0,y:k1+Q,ago:F-gg,force:1}:void 0),E.render({moved:Y,now:k},$??{flown:Y}),P.object.visible&&=Y<4500,P.object.visible&&P.render(O+Y,k,$?.flown??O+Y),V.object.visible=Y<4500,V.render(O+Y,-1e5,[1e6,1e6],QC-Y),L.start(),V.object.visible)for(let se of V.berths())L.put(q.makeTranslation(se.x,-60+Math.sin(k*.01)*.3,mf),se.red,se.right);L.done(),_.render(Y,_e,el.z+X,Q,K?K*H1:-1,fe),R.object.position.y=-60-Q-ug,R.veil.value=Math.min(1,.95*Math.max(0,(Q-80)/270)),R.at.value=mg.x+(K-mg.ticks)*H1,A.much.value=ie*ie;for(let se of[B.object,g,S.object,R.object,A.object,M.object])se.visible=fe<0;return R.object.visible&&=K>0&&Q<350,A.object.visible&&=ie>0,S.render(fe<0?S1(Y,K):0,k,Y),M.render(Y,k-N[30],Q),{rise:Q,dry:!0}}}}});var pe={END:0,WAIT:1,JMP:2,REP_INIT:3,REP_NEXT:4,PAR:5,RACE:6,MOVE:7,FIRE_AIMED:8,FIRE_ANGLE:9,SPAWN:10,WAIT_CLEAR:11,SCORE:12,SWING:13,WAIT_UNTIL:14,SPAWN_SELF:15,MOVE_PLAYER:16,WAIT_HP:17,PART:18,WAIT_PARTS:19,ARMOR:20,SCROLL:21,GROUND:22,TRACK:23,CHARGE:24,BEAM:25,MOVE_PLAYER_X:26,BLAST:27,WAIT_BLAST:28,LEAVE:29,FLOOR:32,WEAPONS:33,BLAST_RESET:30,MOVE_TO:31,MOVE_THROUGH:34,MOVE_PLAYER_Y:35,CHOOSE:36,SIGNAL:37,LEG:38,MOVE_PLAYER_Y_WITHIN:39,DOCK:40,WAIT_BEHIND:41},sp=["side","behind","top","front"];function xu(...n){let e=2166136261;for(let t of n)for(let i=0;i<t.length;i++){let r=t[i];for(let s=0;s<32;s+=8)e^=r>>>s&255,e=Math.imul(e,16777619)}return(e>>>0).toString(16).padStart(8,"0")}function op(n,e){let t=n[e];return t^=t<<13,t^=t>>>17,t^=t<<5,n[e]=t,t>>>0}Xt();var Mu=1e4,nS=0,hp=1,dp=-1,yu=400*65536,Ho=0;function Mx(n,e){for(let t=0;t<1024;t++){if(n[19]===2)return;let i=Cn(t);n[i+0]===1&&n[i+2]<=n[0]&&(Ho=Mu,_p(n,e,t))}}function vp(n,e,t,i,r,s=0,o=0,a=0){let c=0;for(;c<1024&&n[Cn(c)+0]!==0;)c++;if(c===1024)return n[22]++,-1;let l=Cn(c);return n.fill(0,l,l+16),n[l+0]=1,n[l+12]=s,n[l+13]=o,n[l+14]=a,n[l+1]=t,n[l+2]=n[0],n[l+3]=i,n[l+4]=i>=0?n[Ye(i)+1]:0,n[l+5]=r,_p(n,e,c),c}function wu(n,e){n[Cn(e)+0]=0,e===0&&n[19]===0&&(n[19]=1)}function wx(n,e){for(let t=0;t<1024;t++)n[Cn(t)+0]!==0&&n[Cn(t)+5]===e&&wx(n,t);wu(n,e)}function Tx(n,e,t){for(let i=0;i<1024;i++)i!==t&&n[Cn(i)+0]!==0&&n[Cn(i)+5]===e&&wx(n,i)}function iS(n,e,t,i){let r=Cn(t);n[r+7]===hp?(Tx(n,t,i),n[r+6]=dp):n[r+6]--,n[r+0]===2&&n[r+6]<=0&&(n[r+0]=1,_p(n,e,t))}function rS(n,e,t){let i=n[Cn(t)+5];wu(n,t),i>=0&&iS(n,e,i,t)}function sS(n,e){n[19]=2,n[20]=e}function Ax(n,e){return`${n.file}:${n.sourceMap[e[20]]}: script ran ${Mu} instructions in one tick without waiting (loop without wait?)`}function oS(n){let e=0;for(let t=0;t<512;t++)e+=n[Ye(t)+0];return e}function aS(n,e){let t=0,i=n[Ye(e)+1];for(let r=0;r<512;r++){let s=Ye(r);n[s+0]&&n[s+15]===e&&n[s+16]===i&&t++}return t}function lS(n,e,t,i,r,s,o=-1){let a=0;for(;a<512&&n[Ye(a)+0];)a++;if(a===512)return n[22]++,-1;let c=Ye(a);if(n.fill(0,c,c+24),n[c+0]=1,n[c+15]=o,o>=0){let u=Ye(o);n[c+16]=n[u+1],n[c+17]=i-n[u+4],n[c+18]=r-n[u+5],n[c+19]=s-n[u+6]}n[c+1]=++n[21],n[c+2]=t,n[c+3]=e.enemies[t*4],n[c+4]=i,n[c+5]=r,n[c+6]=s;let l=e.enemies[t*4+2];return l>=0&&vp(n,e,l,a,-1),a}function yp(n,e,t){fl(n,t);let i=e.enemies[n[Ye(t)+2]*4+3];if(i>=0){Ho=Mu;let r=Ye(t);vp(n,e,i,-1,-1,n[r+4],n[r+5],n[r+6])}}function fl(n,e){let t=Ye(e);n[t+0]=0;for(let i=0;i<512;i++){let r=Ye(i);n[r+0]&&n[r+15]===e&&n[r+16]===n[t+1]&&fl(n,i)}for(let i=0;i<1024;i++){let r=Cn(i);n[r+0]!==0&&n[r+3]===e&&n[r+4]===n[t+1]&&wu(n,i)}}var Di={fireAimed:(n,e,t)=>{},blast:(n,e,t,i)=>{},track:(n,e,t,i)=>{},fireAngle:(n,e,t,i)=>{},swing:(n,e,t)=>{n[11]=e}};function ap(n,e,t,i){i?n[Ye(e)+20]|=t:n[Ye(e)+20]&=~t}function _p(n,e,t){let i=Cn(t),r=e.code,s=n[i+3];if(s>=0&&(!n[Ye(s)+0]||n[Ye(s)+1]!==n[i+4]))return wu(n,t);let o=n[i+1];for(;;){if(n[19]===2)return;if(--Ho<0)return sS(n,o);switch(r[o]){case pe.END:return rS(n,e,t);case pe.WAIT:n[i+2]=n[0]+r[o+1],n[i+1]=o+2;return;case pe.WAIT_UNTIL:if(n[0]<n[30]+r[o+1]){n[i+2]=n[30]+r[o+1],n[i+1]=o;return}o+=2;break;case pe.WAIT_CLEAR:if(oS(n)>0){n[i+2]=n[0]+1,n[i+1]=o;return}o+=1;break;case pe.JMP:o=r[o+1];break;case pe.REP_INIT:n[i+8+r[o+1]]=r[o+2],o+=3;break;case pe.REP_NEXT:o=--n[i+8+r[o+1]]>0?r[o+2]:o+3;break;case pe.PAR:case pe.RACE:{let a=r[o+1];n[i+0]=3,n[i+7]=r[o]===pe.RACE?hp:nS,n[i+6]=a,n[i+1]=o+2+a;let c=!1;for(let l=0;l<a&&n[i+6]!==dp;l++)if(vp(n,e,r[o+2+l],s,t,n[i+12],n[i+13],n[i+14])<0&&(c=!0,n[i+7]===hp?(Tx(n,t,-1),n[i+6]=dp):n[i+6]--),n[19]===2)return;if(n[i+6]>0){n[i+0]=2;return}if(n[i+0]=1,o+=2+a,c){n[i+2]=n[0]+1,n[i+1]=o;return}break}case pe.MOVE:case pe.MOVE_TO:case pe.MOVE_PLAYER_X:case pe.MOVE_PLAYER_Y:case pe.MOVE_PLAYER_Y_WITHIN:case pe.MOVE_PLAYER:{let a=Ye(s),c=n[a+15]>=0,l=r[o]===pe.MOVE_PLAYER_Y_WITHIN,u=l||r[o]===pe.MOVE_PLAYER_Y,h=u||r[o]===pe.MOVE_PLAYER||r[o]===pe.MOVE_PLAYER_X,d=r[o+(h?1:4)];if(n[a+7]=c?n[a+17]:n[a+4],n[a+8]=c?n[a+18]:n[a+5],n[a+9]=c?n[a+19]:n[a+6],n[a+10]=u?0:h?n[3]-n[a+4]:r[o+1],n[a+11]=r[o]===pe.MOVE_PLAYER_X?0:h?n[4]-n[a+5]:r[o+2],n[a+12]=h?0:r[o+3],l){let f=r[o+2],m=c?n[a+18]:0;n[a+11]=Math.max(-f-m,Math.min(f-m,n[a+11]))}r[o]===pe.MOVE_TO&&(n[a+10]-=n[a+7],n[a+11]-=n[a+8],n[a+12]-=n[a+9]),d<0&&(d=Math.max(1,Math.ceil(Math.sqrt(n[a+10]**2+n[a+11]**2+n[a+12]**2)/-d))),n[a+13]=0,n[a+14]=d,n[i+2]=n[0]+d,n[i+1]=o+(l?3:h?2:5);return}case pe.MOVE_THROUGH:{let a=Ye(s),c=n[3]-n[a+4],l=n[4]-n[a+5],u=Math.sqrt(c*c+l*l),h=n[a+15]>=0?17:4;n[a+7]=n[a+h],n[a+8]=n[a+h+1],n[a+9]=n[a+h+2],n[a+10]=u?Math.trunc(c*yu/u):-yu,n[a+11]=u?Math.trunc(l*yu/u):0,n[a+12]=0,n[a+13]=0,n[a+14]=Math.ceil(yu/r[o+1]),n[i+2]=n[0]+n[a+14],n[i+1]=o+2;return}case pe.CHOOSE:o=r[o+2+op(n,1)%r[o+1]];break;case pe.WAIT_HP:if(n[Ye(s)+3]>=r[o+1]){n[i+2]=n[0]+1,n[i+1]=o;return}o+=2;break;case pe.WAIT_BEHIND:if(n[i+12]=n[3]<r[o+1]?n[i+12]||n[0]+1:0,!n[i+12]||n[0]+1-n[i+12]<r[o+2]){n[i+2]=n[0]+1,n[i+1]=o;return}n[i+12]=0,o+=3;break;case pe.WAIT_PARTS:if(aS(n,s)>0){n[i+2]=n[0]+1,n[i+1]=o;return}o+=1;break;case pe.ARMOR:ap(n,s,1,r[o+1]),o+=2;break;case pe.TRACK:Di.track(n,s,r[o+1],r[o+2]),o+=3;break;case pe.CHARGE:case pe.BEAM:n[Ye(s)+23]=r[o]===pe.CHARGE?r[o+1]:-r[o+1],n[i+2]=n[0]+r[o+1],n[i+1]=o+2;return;case pe.BLAST:Di.blast(n,e,s,r[o+1]),o+=2;break;case pe.BLAST_RESET:ap(n,s,4,0),o+=1;break;case pe.WAIT_BLAST:if(!(n[Ye(s)+20]&4)){n[i+2]=n[0]+1,n[i+1]=o;return}o+=1;break;case pe.LEAVE:return fl(n,s);case pe.GROUND:ap(n,s,2,r[o+1]),o+=2;break;case pe.WEAPONS:if(n[28]=1-r[o+1],n[28]&&n[0]===0)for(let a=0;a<2048;a++)n[cn(a)+0]=0;o+=2;break;case pe.LEG:n[29]++,n[30]=n[0],o++;break;case pe.DOCK:n[31]=r[o+1],o+=2;break;case pe.FLOOR:n[27]=r[o+1],o+=2;break;case pe.SCROLL:n[24]=r[o+1],n[26]=1,o+=2;break;case pe.FIRE_AIMED:Di.fireAimed(n,s,r[o+1]),o+=2;break;case pe.FIRE_ANGLE:Di.fireAngle(n,s,r[o+1],r[o+2]),o+=3;break;case pe.SPAWN:case pe.SPAWN_SELF:case pe.PART:{n[i+1]=o+5;let a=r[o],c=s>=0?Ye(s):-1,l=a===pe.SPAWN?0:c>=0?n[c+4]:n[i+12],u=a===pe.SPAWN?0:c>=0?n[c+5]:n[i+13],h=a===pe.SPAWN?0:c>=0?n[c+6]:n[i+14],d=Ho;if(Ho=Mu,lS(n,e,r[o+1],l+r[o+2],u+r[o+3],h+r[o+4],a===pe.PART?s:-1),Ho=d,n[i+0]!==1)return;o+=5;break}case pe.SIGNAL:{let a=rs(r[o+1]);n[a+1]=n[0]+1,n[a]||=n[a+1],o+=2;break}case pe.SCORE:n[2]+=r[o+1],o+=2;break;case pe.SWING:if(Di.swing(n,r[o+1],r[o+2]),r[o+2]>0){n[i+2]=n[0]+r[o+2],n[i+1]=o+3;return}o+=3;break;default:throw new Error(`bad opcode ${r[o]} at ${o}`)}}}var pl=[0,402,804,1206,1608,2010,2412,2814,3216,3617,4019,4420,4821,5222,5623,6023,6424,6824,7224,7623,8022,8421,8820,9218,9616,10014,10411,10808,11204,11600,11996,12391,12785,13180,13573,13966,14359,14751,15143,15534,15924,16314,16703,17091,17479,17867,18253,18639,19024,19409,19792,20175,20557,20939,21320,21699,22078,22457,22834,23210,23586,23961,24335,24708,25080,25451,25821,26190,26558,26925,27291,27656,28020,28383,28745,29106,29466,29824,30182,30538,30893,31248,31600,31952,32303,32652,33e3,33347,33692,34037,34380,34721,35062,35401,35738,36075,36410,36744,37076,37407,37736,38064,38391,38716,39040,39362,39683,40002,40320,40636,40951,41264,41576,41886,42194,42501,42806,43110,43412,43713,44011,44308,44604,44898,45190,45480,45769,46056,46341,46624,46906,47186,47464,47741,48015,48288,48559,48828,49095,49361,49624,49886,50146,50404,50660,50914,51166,51417,51665,51911,52156,52398,52639,52878,53114,53349,53581,53812,54040,54267,54491,54714,54934,55152,55368,55582,55794,56004,56212,56418,56621,56823,57022,57219,57414,57607,57798,57986,58172,58356,58538,58718,58896,59071,59244,59415,59583,59750,59914,60075,60235,60392,60547,60700,60851,60999,61145,61288,61429,61568,61705,61839,61971,62101,62228,62353,62476,62596,62714,62830,62943,63054,63162,63268,63372,63473,63572,63668,63763,63854,63944,64031,64115,64197,64277,64354,64429,64501,64571,64639,64704,64766,64827,64884,64940,64993,65043,65091,65137,65180,65220,65259,65294,65328,65358,65387,65413,65436,65457,65476,65492,65505,65516,65525,65531,65535,65536];function $s(n,e){let t=n>>16,i=n&65535;return Math.imul(t,e)+Math.floor(i*e/65536)|0}function ds(n){let e=n&1023,t=e&255;switch(e>>8){case 0:return pl[t];case 1:return pl[256-t];case 2:return-pl[t]|0;default:return-pl[256-t]|0}}Xt();var cS=[[1,0,0,-1],[1,0,0,-1],[0,1,1,0],[-1,0,0,-1]],uS=120;function Rx(n,e,t){n[12]=n[11],n[11]=e,n[13]=n[0],n[14]=t,bp(n)}var hS=n=>n[0]-n[13]<n[14];function yl(n){return n[0]-n[13]>=n[14]>>1?n[11]:n[12]}function bp(n){let e=cS[yl(n)];n[15]=e[0],n[16]=e[1],n[17]=e[2],n[18]=e[3]}function Cx(n,e){let t=e>>vu&7;t>0&&t<=4&&!hS(n)&&Rx(n,t-1,uS)}Di.swing=Rx;Xt();var Ei=65536,Cu=163840,js=4,pS=6,Px=8*Ei,mS=12,Ep=6*Ei,gS=43,xS=20,Iu=4*Ei,Lx=16,vS=60,yS=10,_S=32,fs=0,kx=1,bS=4,ES=8*1200*Ei;function SS(n){if(n<2)return n;let e=n,t=Math.floor((e+1)/2);for(;t<e;)e=t,t=Math.floor((e+Math.floor(n/e))/2);return e}function Zi(n,e,t,i,r,s,o,a,c,l){let u=0;for(;u<2048&&n[cn(u)+0];)u++;if(u===2048){n[22]++;return}let h=cn(u);n[h+0]=1,n[h+1]=e,n[h+2]=t,n[h+3]=i,n[h+4]=r,n[h+5]=s,n[h+6]=o,n[h+7]=a,n[h+8]=c,n[h+9]=l}var qo=n=>ds(n+256),Tp=(n,e)=>{let t=yl(n);return t!==1&&t!==3&&Math.abs(n[e+6]>>16)>al};function MS(n,e,t){let i=Ye(e);if(Tp(n,i))return;let r=(n[3]>>16)-(n[i+4]>>16),s=(n[4]>>16)-(n[i+5]>>16),o=-(n[i+6]>>16),a=SS(r*r+s*s+o*o);if(a===0)return Zi(n,2,n[i+4],n[i+5],n[i+6],t,0,0,fs,0);Zi(n,2,n[i+4],n[i+5],n[i+6],Math.trunc(t*r/a),Math.trunc(t*s/a),Math.trunc(t*o/a),fs,0)}function wS(n,e,t,i){let r=Ye(e);Tp(n,r)||Zi(n,2,n[r+4],n[r+5],n[r+6],$s(i,qo(t)),$s(i,ds(t)),0,fs,t)}Di.fireAimed=MS;Di.fireAngle=wS;var TS=4,AS=3,bl=(n,e,t)=>qo(t)*((n[4]>>16)-(n[e+5]>>16))-ds(t)*((n[3]>>16)-(n[e+4]>>16));function RS(n,e,t,i){let r=Ye(e),s=Pu(n[r+22],t,i);for(let o=0;o<TS;o++)if(s<i&&bl(n,r,s)>0&&bl(n,r,s+1)>=0)s++;else if(s>t&&bl(n,r,s)<0&&bl(n,r,s-1)<=0)s--;else break;n[r+22]=s}Di.track=RS;function CS(n,e,t,i){let r=Ye(t);if(Tp(n,r))return;let s=n[r+4]>>16,o=n[r+5]>>16,a=n[r+6]>>16;n[6]===0&&Ap((n[3]>>16)-s,(n[4]>>16)-o,a,i+js)&&Ru(n);for(let c=0;c<512;c++){let l=Ye(c);c===t||!n[l+0]||wl((n[l+4]>>16)-s,(n[l+5]>>16)-o,(n[l+6]>>16)-a,e.enemies[n[l+2]*4+1],i)&&(n[l+20]|=4)}}Di.blast=CS;var IS=(n,e)=>{let t=n[e+22];return qo(t)*((n[3]>>16)-(n[e+4]>>16))+ds(t)*((n[4]>>16)-(n[e+5]>>16))>0&&Math.abs(bl(n,e,t))<=(AS+js)*Ei&&Math.abs(n[e+6]>>16)<=al},Pu=(n,e,t)=>n<e?e:n>t?t:n,Nx=(n,e,t)=>(e&t)!==0&&(n[10]&t)===0;function PS(n,e){if(n[7]>0&&n[7]--,n[23]>0&&n[23]--,!(e&Je.FIRE)||n[28])return;let t=n[3],i=n[4],r=yl(n),s=r===1||r===3,o=r===3?-1:1;if(n[7]===0&&(n[7]=pS,s?Zi(n,1,t,i,0,0,0,o*Px,fs,0):Zi(n,1,t,i,0,Px,0,0,fs,0)),n[23]===0)if(n[8]===0){n[23]=mS;for(let a=-1;a<=1;a++)if(s)Zi(n,1,t,i,0,a*Ei,0,o*Ep,fs,0);else{let c=a*gS&1023;Zi(n,1,t,i,0,$s(Ep,qo(c)),$s(Ep,ds(c)),0,fs,c)}}else n[23]=xS,s?Zi(n,1,t,i,0,0,0,o*Iu,fs,0):Zi(n,1,t,i,0,Iu,0,0,kx,0)}function LS(n,e){if(!(n[9]<=0)){n[9]--;for(let t=0;t<2048;t++)n[cn(t)+1]===2&&(n[cn(t)+0]=0);for(let t=0;t<512;t++){let i=Ye(t);!n[i+0]||Math.abs(n[i+6]>>16)>_S||(n[i+3]-=yS,n[i+3]<=0&&yp(n,e,t))}}}var Dx=(n,e)=>{let t=e-n,i=Pu(Math.trunc(t/14),-Ox,Ox);return Math.abs(t)<=Ei/8?e:n+(Math.abs(i)<Ei/8?Math.sign(t)*(Ei/8):i)};function Hx(n,e,t){Cx(n,t);let i=(t&Je.RIGHT?1:0)-(t&Je.LEFT?1:0),r=(t&Je.UP?1:0)-(t&Je.DOWN?1:0),s=n[15]*i+n[17]*r,o=n[16]*i+n[18]*r;n[31]?(n[3]=Dx(n[3],(n[31]>>16)*Ei),n[4]=Dx(n[4],(n[31]&65535)*Ei)):(n[3]=Pu(n[3]+s*Cu,0,320*Ei),n[4]=Pu(n[4]+o*Cu,0,n[27]||180*Ei)),n[6]>0&&n[6]--,Nx(n,t,Je.SWITCH)&&(n[8]^=1),Nx(n,t,Je.BOMB)&&LS(n,e),PS(n,t),n[10]=t}var Ox=1.4*65536|0,NS=4,DS=(n,e)=>{let t=0;for(let i=n[e+15];i>=0&&t<NS;i=n[Ye(i)+15])t++;return t};function zx(n){n[25]=(n[25]+n[24])%ES;let e=0;for(let t=0;t<=e;t++)for(let i=0;i<512;i++){let r=Ye(i);if(!n[r+0])continue;let s=DS(n,r),o=s>0;if(s>e&&(e=s),s===t){if(n[r+23]&&(n[r+23]-=Math.sign(n[r+23])),t===0&&n[r+21]>0&&n[r+21]--,t===0&&n[r+20]&2&&(n[r+4]-=n[24],n[r+7]-=n[24]),n[r+13]<n[r+14]){let a=++n[r+13],c=n[r+14],l=o?17:4;n[r+l]=n[r+7]+Math.trunc(n[r+10]*a/c),n[r+l+1]=n[r+8]+Math.trunc(n[r+11]*a/c),n[r+l+2]=n[r+9]+Math.trunc(n[r+12]*a/c)}if(o){n[r+21]>0&&n[r+21]--;let a=Ye(n[r+15]);n[r+4]=n[a+4]+n[r+17],n[r+5]=n[a+5]+n[r+18],n[r+6]=n[a+6]+n[r+19]}}}}function OS(n,e,t){let i=-1,r=1/0;for(let s=0;s<512;s++){let o=Ye(s);if(!n[o+0])continue;let a=(n[o+4]>>16)-e,c=(n[o+5]>>16)-t,l=n[o+6]>>16,u=a*a+c*c+l*l;u<r&&(i=s,r=u)}return i}function Gx(n){for(let e=0;e<2048;e++){let t=cn(e);if(n[t+0]){if(n[t+8]===kx){let i=n[t+2]>>16,r=n[t+3]>>16,s=OS(n,i,r),o=n[t+9];if(s>=0){let a=(n[Ye(s)+4]>>16)-i,c=(n[Ye(s)+5]>>16)-r,l=qo(o)*c-ds(o)*a;l>0?o=o+Lx&1023:l<0&&(o=o-Lx&1023)}n[t+9]=o,n[t+5]=$s(Iu,qo(o)),n[t+6]=$s(Iu,ds(o))}n[t+2]+=n[t+5],n[t+3]+=n[t+6],n[t+4]+=n[t+7]}}}function Ap(n,e,t,i){return n*n+e*e<=i*i&&Math.abs(t)<=i}function wl(n,e,t,i,r){let s=(i&65535)+r,o=i>>16;return o===0?Ap(n,e,t,s):Math.abs(n)<=s&&Math.abs(e)<=o+r&&Math.abs(t)<=o+r}function Ru(n){n[5]++,n[6]=vS}var US=(n,e)=>n<0||n>320||e<0||e>180;function Vx(n,e){let t=yl(n)===0,i=n[3]>>16,r=n[4]>>16;for(let s=0;s<2048;s++){let o=cn(s);if(!n[o+0])continue;let a=n[o+2]>>16,c=n[o+3]>>16,l=n[o+4]>>16;if(n[o+1]===2){n[6]===0&&Ap(a-i,c-r,l,js)&&(n[o+0]=0,Ru(n));continue}if(!(t&&US(a,c)))for(let u=0;u<512;u++){let h=Ye(u);if(!n[h+0])continue;let d=e.enemies[n[h+2]*4+1];if(wl(a-(n[h+4]>>16),c-(n[h+5]>>16),l-(n[h+6]>>16),d,0)){if(n[o+0]=0,n[h+20]&1)break;n[h+21]=bS,--n[h+3]<=0&&yp(n,e,u);break}}}if(!(n[6]>0))for(let s=0;s<512;s++){let o=Ye(s);if(!n[o+0]||e.harmless[n[o+2]])continue;if(n[o+23]<0&&IS(n,o))return Ru(n);let a=e.enemies[n[o+2]*4+1];if(wl((n[o+4]>>16)-i,(n[o+5]>>16)-r,n[o+6]>>16,a,js))return Ru(n)}}var Ux=(n,e,t)=>n<-40||n>360||e<-40||e>220||t<-400||t>1200;function Wx(n,e){for(let i=0;i<512;i++){let r=Ye(i);if(n[r+15]>=0||e.boss[n[r+2]])continue;let s=e.enemies[n[r+2]*4+1],o=s>>16?s&65535:0,a=n[r+4]>>16;n[r+0]&&Ux(a<160?a+o:a-o,n[r+5]>>16,n[r+6]>>16)&&fl(n,i)}let t=n[11]!==n[12]&&n[0]-n[13]===n[14]>>1;for(let i=0;i<2048;i++){let r=cn(i);n[r+0]&&(Ux(n[r+2]>>16,n[r+3]>>16,n[r+4]>>16)||t&&n[r+1]===1)&&(n[r+0]=0)}}Xt();function FS(n,e){let t=new Int32Array(49312);t[1]=e>>>0||1,t[3]=40<<16,t[4]=90<<16,t[9]=3,t[15]=1,t[18]=-1;let i=Cn(0);return t[i+0]=1,t[i+1]=n.stagePc,t[i+3]=-1,t[i+5]=-1,t}function BS(n,e,t){return n[19]===2?n[19]:(Hx(n,e,t),Mx(n,e),n[19]===2?n[19]:(zx(n),Gx(n),Vx(n,e),Wx(n,e),bp(n),n[0]++,n[19]))}function Yo(n,e){let t=FS(n,e),i=t.subarray(0,rs(n.signals.length));return{state:t,step:r=>BS(t,n,r),hash:()=>xu(i)}}Xt();Qs();var Pp={gun:["Wapen bij de start",1,1,5,1],lives:["Levens",3,1,9,1],shield:["Schild: treffers",1,0,5,1],shieldSeconds:["Schild: seconden tot weer vol",12,1,20,.5],safeSeconds:["Onkwetsbaar na leven kwijt (s)",2,.5,5,.5],extraLife:["Extra leven bij score",5e4,1e3,5e5,1e3],bombs:["Bommen",1,0,9,1],fullGun:["Vol wapen: extra schoten per s",12,0,40,1],powerUpGap:["Power-up uit zwerm: minste tijd ertussen (s)",20,0,120,5],powerUpPoints:["Power-up bij vol wapen: punten",500,0,5e3,100],maxMultiplier:["Multiplier: hoogste",8,1,20,1],hitsPerStep:["Multiplier: treffers per stap (\xD7 stand)",24,1,60,1],multiplierSeconds:["Multiplier: seconden tot stap terug",1.5,.5,10,.5],hitPoints:["Punten per treffer",10,0,100,1],phaseBonus:["Fasebonus",1e3,0,1e4,100],credits:["Credits per hele formatie",100,0,1e3,10],phaseSeconds:["Baasfase: langste duur (s)",35,5,180,5],chaseSeconds:["Achtervolging: langste duur (s)",45,5,180,5],fierce:["Baas feller bij hoogste multiplier (% sneller, 0 = uit)",0,0,100,10]},kS=Object.keys(Pp),Yx=Object.fromEntries(kS.map(n=>[n,Pp[n][1]])),Du=({gun:n=Yx.gun})=>({...Yx,gun:n});var Nu=5,HS=30,zS=5,$x=60,Kx=5,Zx=3/8,GS=45,VS=12,WS=.6,jx=3,$o=n=>structuredClone(n),vn=n=>n>>16,XS=(n,{fierce:e,maxMultiplier:t})=>e/100*Math.max(0,Math.min(1,(n/t-Zx)/(1-Zx)));function qS(n,e){for(let t=0;t<512;t++){let i=Ye(t);if(!(!n[i+0]||!e.boss[n[i+2]]||n[i+23]||n[i+20]&1)){n[i+14]-n[i+13]>1&&n[i+13]++;for(let r=0;r<1024;r++){let s=Cn(r);n[s+0]===1&&n[s+3]===t&&n[s+4]===n[i+1]&&n[s+2]-n[0]>1&&n[s+2]--}}}}function Jx(n,e,t){let i=Yo(n,e),r=i.state,s=r.slice();r[9]=t.bombs;let o={score:0,credits:0,lives:t.lives,shield:t.shield,shieldWait:0,level:t.gun,multiplier:1,fill:0,timer:0,extra:!1,pickups:[],phase:0,phaseTicks:0,timedOut:!1,gunTicks:0,haste:0,over:!1,overTicks:0,continues:0,distance:0,ended:!1},a={stage:n.hash,seed:e,settings:{...t},inputs:[]},c=[],l={swarms:[],clock:0,dropped:-1/0},u=new Set,h=0,d=0,f={state:r.slice(),rules:$o(o),memory:$o(l)},m=C=>{c.push(C)},y=()=>{o.fill=0,o.timer=Math.round(t.multiplierSeconds*60),o.multiplier>1&&(o.multiplier--,m({type:"step down"}))},g=()=>{o.shield=t.shield,o.shieldWait=0},p=[];function v(){for(let C=0;C<2048;C++){let N=cn(C);!r[N+0]||r[N+1]!==2||s[N+0]&&s[N+2]+s[N+5]===r[N+2]&&s[N+3]+s[N+6]===r[N+3]||(p[C]=x(vn(r[N+2]),vn(r[N+3])))}}function x(C,N,k=!1){let Y=1/0,$="";for(let z=0;z<512;z++){let K=Ye(z);if(!s[K+0]||k&&n.boss[s[K+2]])continue;let F=Math.hypot(vn(s[K+4])-C,vn(s[K+5])-N);F<Y&&(Y=F,$=n.enemyNames[s[K+2]])}return $}function _(){let C=vn(r[3]),N=vn(r[4]);for(let k=0;k<2048;k++){let Y=cn(k);if(r[Y+1]===2&&s[Y+0]&&!r[Y+0]&&Math.hypot(vn(r[Y+2])-C,vn(r[Y+3])-N)<=js+1)return{cause:"kogel",by:p[k]??""}}for(let k=0;k<512;k++){let Y=Ye(k),$=n.enemyNames[r[Y+2]];if(!(!r[Y+0]||n.harmless[r[Y+2]])){if(r[Y+23]<0)return{cause:"straal",by:$};if(wl(vn(r[Y+4])-C,vn(r[Y+5])-N,vn(r[Y+6]),n.enemies[r[Y+2]*4+1],js))return{cause:"botsing",by:$}}}return{cause:"ontploffing",by:x(C,N,!0)}}let E={x:0,y:0};function M(){let C=0,N=!1,k=r[9]<s[9];l.clock++;for(let Y=0;Y<512;Y++){let $=Ye(Y),z=s[$+0]===1,K=r[$+0]===1,F=z&&s[$+1]===r[$+1],Q=vn(r[$+4]),J=vn(r[$+5]);if(z&&(!K||!F)){let X=F?r[$+3]<=0:k,_e=s[$+1];X&&(E={x:vn(s[$+4]),y:vn(s[$+5])}),X&&!k&&!n.spare[s[$+2]]&&(C+=s[$+3]);for(let ie of l.swarms)if(ie.left.delete(_e)){if(X||(ie.broken=!0),ie.left.size||ie.broken||ie.size<zS)continue;n.credits[ie.kind]?(b(vn(s[$+4]),vn(s[$+5]),{credits:t.credits}),ie.broken=!0):l.clock-l.dropped>=t.powerUpGap*60&&(b(vn(s[$+4]),vn(s[$+5])),ie.broken=!0,l.dropped=l.clock)}}else F&&!k&&!n.spare[r[$+2]]&&r[$+3]<s[$+3]&&(C+=s[$+3]-r[$+3]);if(K){if(!F&&!n.boss[r[$+2]]&&!n.harmless[r[$+2]]){let X=l.swarms.find(_e=>_e.kind===r[$+2]&&l.clock-_e.last<=$x);X?(X.left.add(r[$+1]),X.size++,X.last=l.clock):l.swarms.push({kind:r[$+2],left:new Set([r[$+1]]),size:1,last:l.clock,broken:!1})}!n.spare[r[$+2]]&&!(r[$+20]&1)&&Q>=0&&Q<=320&&J>=0&&J<=150&&Math.abs(vn(r[$+6]))<=al&&(N=!0)}}return l.swarms=l.swarms.filter(Y=>Y.left.size||l.clock-Y.last<=$x),ji(r,n,qx)&&b(E.x,E.y,{bomb:!0}),{landed:C,target:N}}function b(C,N,k={}){let Y={id:++h,x:Math.max(60,Math.min(300,C)),y:Math.max(20,Math.min(130,N)),age:0,...k};o.pickups.push(Y),m({type:"drop",x:Y.x,y:Y.y})}function S(){let C=r[3]/65536,N=r[4]/65536;o.pickups=o.pickups.filter(k=>{let Y=C-k.x,$=N-k.y,z=Math.sqrt(Y*Y+$*$);return k.age++,z<=VS?k.credits?(o.credits+=k.credits,m({type:"credits",x:k.x,y:k.y}),!1):k.bomb?(r[9]=Math.min(Pp.bombs[3],r[9]+1),m({type:"bomb",x:k.x,y:k.y}),!1):(o.level<Nu?o.level++:o.score+=t.powerUpPoints*o.multiplier,u.add(k.id),m({type:"power-up",x:k.x,y:k.y}),!1):(z<=GS?(k.x+=Y/z*jx,k.y+=$/z*jx):k.x-=WS,k.x>-10)})}function R(C){let N=t.fullGun*(o.level-1)/(Nu-1);if(!(!(C&Je.FIRE)||r[28]||!N)&&(o.gunTicks+=N,!(o.gunTicks<120))){o.gunTicks-=120;for(let k of[-Kx,Kx])Zi(r,1,r[3],r[4]+k*65536,0,8*65536,0,0,0,0)}}function A(){for(let C=0;C<1024;C++){let N=Cn(C),k=r[N+3],Y=Ye(k);if(r[N+0]!==1||k<0||n.code[r[N+1]]!==pe.WAIT_HP||!n.boss[r[Y+2]]||r[Y+1]!==r[N+4])continue;let $=n.code[r[N+1]+1];if(!(!r[Y+0]||r[Y+20]&1||r[Y+3]<$)){if(++o.phaseTicks<P())return;r[Y+3]=$-1,o.timedOut=!0}}}let P=()=>(s[24]?t.chaseSeconds:t.phaseSeconds)*60;function B(C){if(o.score+=(r[2]-s[2]+C*t.hitPoints)*o.multiplier,!ji(r,n,Xx))return!1;let N=o.timedOut?0:Math.round(t.phaseBonus*(1+Math.max(0,1-o.phaseTicks/P())))*o.multiplier;return o.score+=N,m({type:"phase",n:o.phase+1,bonus:N,ticks:o.phaseTicks}),o.phase++,o.phaseTicks=0,o.timedOut=!1,b(200,60),!0}function V(){let C=_();if(o.shield>0)return o.shield--,o.shieldWait=Math.round(t.shieldSeconds*60),y(),m({type:"shield lost",...C});if(o.lives--,o.multiplier=1,o.fill=0,o.timer=0,o.lives<=0)return o.over=!0,o.overTicks=0,m({type:"over",...C});q(),m({type:"life lost",...C})}function L(){for(let C=0;C<2048;C++)r[cn(C)+1]===2&&(r[cn(C)+0]=0)}function q(){g(),L(),r[6]=Math.round(t.safeSeconds*60)}function U(){let{level:C}=o,N=o.continues+1,k=!1,Y=r[8];r.set(f.state),Object.assign(o,$o(f.rules),{level:C,continues:N,extra:k,score:0,lives:t.lives,multiplier:1,fill:0,timer:0,over:!1,overTicks:0}),l=$o(f.memory),o.pickups=o.pickups.filter($=>$.credits||!u.has($.id)),r[9]=t.bombs,r[8]=Y,q(),m({type:"continue"})}function O(C){c.length=0,o.ended||a.inputs.push(C);let N=(C&~d&Je.FIRE)!==0;if(d=C,o.over)return++o.overTicks>HS&&N&&U(),r[19];(o.haste+=XS(o.multiplier,t))>=1&&(o.haste--,qS(r,n)),s.set(r);let k=Ip(r,n);k&&(r[6]=2);let Y=i.step(C);k&&(r[6]=0),ji(r,n,Cp)&&L(),Y&&!o.ended&&(o.ended=!0,m({type:"end"})),o.distance+=r[24]/65536,o.shieldWait>0&&--o.shieldWait===0&&o.shield<t.shield&&(g(),m({type:"shield back"})),r[9]<s[9]&&y(),v();let{landed:$,target:z}=M(),K=B($);return $?(o.timer=Math.round(t.multiplierSeconds*60),o.fill+=$,o.multiplier>=t.maxMultiplier?o.fill=0:o.fill>=t.hitsPerStep*o.multiplier&&(o.multiplier++,o.fill=0,m({type:"step up"}))):z&&o.multiplier+o.fill>1&&--o.timer<=0&&y(),S(),R(C),A(),!o.extra&&o.score>=t.extraLife&&(o.extra=!0,o.lives++,m({type:"extra life"})),(K||ji(r,n,Rp))&&(f={state:r.slice(),rules:$o(o),memory:$o(l)},m({type:"checkpoint"})),r[5]>s[5]&&!o.ended&&!Ip(r,n)&&V(),Y}function Z(){let C=2166136261;for(let N of i.hash()+JSON.stringify([o,l.swarms.map(k=>[k.kind,[...k.left],k.size,k.broken])]))C=Math.imul(C^N.charCodeAt(0),16777619)>>>0;return C.toString(16).padStart(8,"0")}return{state:r,rules:o,happened:c,run:a,step:O,hash:Z}}var Op={};gu(Op,{BAY:()=>$S});var Ou={laugh:{level:.9,tell:!0,middle:!0,own:!0}};Lp();var Pr=n=>({model:"mine",explosion:"small",blast:n,dives:!0,sound:{charge:"mine-blink",blast:"boom-mine",died:"boom-drone",splash:"splash"}}),tv={model:"rocket",explosion:"small",trail:"flame",whoosh:!0,sound:{launched:"rocket-launch",died:"boom-drone"}},Np={model:"mine",explosion:"small",dives:!0,sound:{splash:"splash",died:"boom-drone"}},Dp=n=>({model:n,explosion:"none",sound:{hit:"hit-metal",splash:"splash"}}),Al={who:"DROID COMMANDER",portrait:"radio-commander.webp",breaksIn:!0},nv={song:"s1-3-bay-a",section:"calm",quantize:"pattern",ring:1,via:{section:"to_calm"}},$S={name:"bay",title:"Baai",content:["stages/bay/harbour.sl","stages/bay/approach.sl","../p1/content/boss-commander.sl"],shared:[Qx],replay:"replays/bay-approach.json",origin:"under_bridge",parts:["haven","haven: tweede helft","aanvliegen","fase 1","fase 2","fase 3","achtervolging","ontsnapping"],skips:2,looks:{...ev,quadcopter:{model:"quadcopter",explosion:"big",trail:"smoke",struck:[10,5],sound:{hit:"hit-metal",charge:"mine-blink",died:"boom-machine"}},boss_commander:{model:"commander",explosion:"big",trail:"smoke",splash:46,struck:[15,7],sound:{hit:"hit-metal",charge:"dash-warning",splash:"splash"}},rocket:tv,aimed_rocket:{...tv,model:"aimed_rocket"},search_mine:Pr(18),field_mine:{...Pr(16),narrow:!0},stomp_mine:Pr(12),air_mine:Pr(18),corridor_mine:{...Pr(14),narrow:!0},cross_mine:Pr(8),turned_mine:Pr(8),jump_mine:Pr(8),dropped_mine:Pr(16),falling_mine:Np,field_column:Np,stomp_column:Np,debris:{...Dp("debris"),trail:"dust",splash:26},boat:{...Dp("adrift"),wake:[58,13.6],trail:"fire"},crane:Dp("crane")},music:{harbour:{song:"s1-2-ocean-to-bay",section:"bay",quantize:"pattern",ring:1},bridge_in_sight:nv,under_bridge:{song:"commander-bridge-a",section:"boss",quantize:"pattern",ring:1,via:{song:"s1-3-bay-a",section:"transition"}},bridge_falls:{song:"s1-3-bay-a",section:"combat2",quantize:"pattern",ring:1},to_the_tower:nv},radio:{hello:{text:"We control your army now. Give up.",seconds:3.5,...Al},no_more_games:{text:"Fine. No more games.",seconds:3,...Al},bridge_groans:{text:"Mind the bridge.",seconds:3,...Al},bridge_falls:{text:"You cannot stop all of us!",seconds:3,...Al},to_the_tower:{text:"The tower is mine. Come and get me.",seconds:4,...Al}},sounds:{laughs:["laugh"],bridge_groans:["bridge-groan"],bridge_falls:["bridge-crash"]},noises:{...Ou,"bridge-groan":{level:.7,tell:!0},"bridge-crash":{level:1,tell:!0}},moments:[["harbour",60,1400],["harbour, full",1440,3e3],["mine swarms",3120,3720],["to the bridge",3720,4220],["rockets",4500,4800],["mine field",5520,5840],["collapse",7740,8040],["chase",8160,9400],["corridor",9400,9540],["dive",9540,10220]]};var Up={};gu(Up,{CITY:()=>ZS});var iv={who:"???",portrait:""};var Rl="s1-4-city-a",KS={who:"DROID COMMANDER",portrait:"radio-commander.webp",breaksIn:!0},rv={model:"scout",explosion:"small",sound:{died:"boom-drone",hit:"hit-metal",charge:"mine-blink"}},sv={model:"rocket",explosion:"small",trail:"flame",whoosh:!0,sound:{launched:"rocket-launch",died:"boom-drone"}},ov={model:"roof",explosion:"none",sound:{hit:"hit-metal"}},ZS={name:"city",title:"Stad",content:["stages/city/skyline.sl"],replay:"replays/city.json",origin:"over_the_roofs",parts:["schilden","helikopters","alles door elkaar","Commander","Commander in het nauw","naar de toren","naar de straat"],gun:5,looks:{sky_scout:rv,rising_scout:rv,shield_drone:{model:"shield_drone",explosion:"big",trail:"smoke",struck:[10,5],sound:{hit:"hit-metal",charge:"mine-blink",died:"boom-machine"}},drone_shield:{model:"drone_shield",explosion:"small",struck:[3,5],sound:{hit:"hit-metal",died:"boom-drone"}},loose_crate:{model:"loose_crate",explosion:"small",struck:[5,5],sound:{hit:"hit-metal",died:"boom-drone"}},crate_stack:{model:"loose_crate",explosion:"big",struck:[5,5],sound:{hit:"hit-metal",died:"boom-drone"}},roof_sign:{model:"roof_sign",explosion:"small",struck:[11,5],sound:{hit:"hit-metal",died:"boom-drone"}},stray_drone:{model:"shield_drone",explosion:"big",trail:"smoke",struck:[10,5],sound:{hit:"hit-metal",died:"boom-machine"}},roof:{...ov,struck:[34,40]},armed_roof:{...ov,struck:[34,40]},roof_gun:{model:"roof_gun",explosion:"big",trail:"smoke",struck:[8,4],sound:{hit:"hit-metal",charge:"mine-blink",died:"boom-machine"}},sky_chopper:{model:"gunship",explosion:"big",trail:"smoke",struck:[16,6],sound:{hit:"hit-metal",charge:"mine-blink",died:"boom-machine"}},sky_muzzle:{model:null,explosion:"none"},sky_wreck:{model:"falling",explosion:"none",trail:"fire"},sky_missile:{model:"missile",explosion:"small",trail:"flame",whoosh:!0,sound:{launched:"rocket-launch",died:"boom-drone"}},hunted_rocket:sv,hunted_aimed_rocket:{...sv,model:"aimed_rocket"},boss_hunted:{model:"hunted",explosion:"big",trail:"smoke",struck:[15,7],sound:{hit:"hit-metal",charge:"dash-warning"}}},music:{over_the_roofs:{song:Rl,section:"calm",quantize:"pattern",ring:1,via:{section:"from_bay"}},climb:{song:Rl,section:"combat",quantize:"pattern",ring:1},choppers:{song:Rl,section:"combat2",quantize:"pattern",ring:1},he_returns:{song:Rl,section:"boss",quantize:"pattern",ring:1,via:{section:"transition"}},into_the_tower:{song:Rl,section:"calm",quantize:"pattern",ring:1}},radio:{he_returns:{...KS,text:"My city now. My tower.",seconds:3},no_way_in:{...iv,text:"You can't get in there through the air. Look below.",seconds:4}},sounds:{laughs:["laugh"],he_returns:["dash-warning"],clamp:["dock-clamp"]},noises:{...Ou,"dock-clamp":{level:.7,middle:!0}},moments:[["workshop",60,440],["shields",480,1560],["choppers",1600,2600],["everything",2640,3980]]};function Ko(n,e){let t={};for(let i of e)for(let[r,s]of Object.entries(i)){if(r in t&&JSON.stringify(t[r])!==JSON.stringify(s))throw new Error(`two stages use the ${n} "${r}" for something else`);t[r]=s}return t}var av=(n,e,t)=>({name:n,title:e,legs:t,content:t.flatMap(i=>i.content),shared:[...new Set(t.flatMap(i=>i.shared??[]))],replay:`replays/${n}.json`,origin:t[0].origin,parts:t.flatMap(i=>i.parts),looks:Ko("look",t.map(i=>i.looks)),music:Ko("music",t.map(i=>i.music)),radio:Ko("line",t.map(i=>i.radio)),hints:Ko("hint",t.map(i=>i.hints??{})),sounds:Ko("sounds",t.map(i=>i.sounds)),noises:Ko("noise",t.map(i=>i.noises)),moments:[]});ut();Xt();var As=class extends Error{diagnostics;constructor(e){super(e.map(t=>`${t.file}:${t.line}:${t.col}: ${t.message}`).join(`
`)),this.diagnostics=e}},h3=n=>/[A-Za-z_]/.test(n),v_=n=>/[A-Za-z0-9_]/.test(n),Dc=n=>n>="0"&&n<="9";function y_(n,e){let t=[],i=0,r=1,s=0,o=a=>{for(;i<a;i++)n[i]===`
`&&(r++,s=i+1)};for(;;){let a=i;for(;i<n.length;){let m=n[i];if(m===" "||m==="	"||m==="\r"||m===`
`)o(i+1);else if(m==="#"){let y=n.indexOf(`
`,i);o(y<0?n.length:y)}else break}let c=n.slice(a,i),l=r,u=i-s+1;if(i>=n.length)return t.push({kind:"eof",text:"",leading:c,line:l,col:u}),t;let h=n[i],d=i+1,f;if(h3(h)){for(;d<n.length&&v_(n[d]);)d++;f="ident"}else if(Dc(h)||h==="-"&&Dc(n[i+1]??"")){for(;d<n.length&&Dc(n[d]);)d++;if(n[d]==="."&&Dc(n[d+1]??""))for(d++;d<n.length&&Dc(n[d]);)d++;f="number",(n[d]==="s"||n[d]==="t")&&!v_(n[d+1]??"")&&(d++,f="duration")}else if("{}(),".includes(h))f="punct";else throw new As([{file:e,line:l,col:u,message:`unexpected character "${h}"`}]);t.push({kind:f,text:n.slice(i,d),leading:c,line:l,col:u}),o(d)}}function Ba(n,e){let t="",i=3;for(let r of e){let s=d3(n,r);s<i&&(t=r,i=s)}return t?`, did you mean "${t}"?`:""}function d3(n,e){let t=Array.from({length:e.length+1},(i,r)=>r);for(let i=1;i<=n.length;i++){let r=[i];for(let s=1;s<=e.length;s++)r[s]=Math.min(t[s]+1,r[s-1]+1,t[s-1]+(n[i-1]===e[s-1]?0:1));t=r}return t[e.length]}var __=["wait","loop","repeat","parallel","race","move","fire","spawn","score","swing","view","at","part","armor","scroll","ground","track","charge","beam","leave","blast","floor","weapons","fly","choose","signal","leg","dock"],x0=["boss","harmless","credits","spare"],f3=["hp","hitbox",...x0,"behaviour","on"];function ka(n){return"text"in n}function b_(n,e){let t=y_(n,e),i=0,r=()=>t[i],s=(v,x)=>{throw new As([{file:e,line:v.line,col:v.col,message:x}])},o=v=>v.kind==="eof"?"reached end of file":`found "${v.text}"`,a=v=>v.children.push(t[i++]),c=(v,x)=>{let _=r();(_.text!==x||_.kind==="eof")&&s(_,`expected "${x}" but ${o(_)}`),a(v)},l=[],u=(v,x,_)=>{let E=r();(x==="number"||x==="duration")&&E.kind==="ident"&&l.includes(E.text)?E.param=x:E.kind!==x&&s(E,`expected ${_} but ${o(E)}`),a(v)};function h(){let v={kind:"block",children:[]};for(c(v,"{");r().text!=="}"||r().kind==="eof";)r().kind==="eof"&&s(r(),'expected "}" but reached end of file'),v.children.push(y());return a(v),v}function d(){let v={kind:"vec",children:[]};return c(v,"("),u(v,"number","a number"),c(v,","),u(v,"number","a number"),r().text===","&&(a(v),u(v,"number","a number")),c(v,")"),v}function f(v,x){let _={kind:"args",children:[]};for(c(_,"(");r().kind==="ident"&&l.includes(r().text)?r().param="any":v.includes(r().kind)||s(r(),`expected ${x} but ${o(r())}`),a(_),r().text===",";)a(_);return c(_,")"),_}function m(v){for(c(v,"{"),v.children.push(h());r().text==="{";)v.children.push(h());c(v,"}")}function y(){let v=r();(v.kind!=="ident"||!__.includes(v.text))&&s(v,`unknown statement "${v.text}"${Ba(v.text,__)}`);let x={kind:v.text,children:[]};switch(a(x),v.text){case"wait":r().text==="clear"||r().text==="blasted"?a(x):r().text==="hp"?(a(x),c(x,"below"),u(x,"number","a number")):r().text==="player"?(a(x),c(x,"behind"),u(x,"number","an x"),c(x,"for"),u(x,"duration","a duration like 2s")):r().text==="parts"?(a(x),c(x,"clear")):u(x,"duration",'a duration like 1.2s or 30t, "clear", "hp below <n>", "blasted", "player behind <x> for <duration>" or "parts clear"');break;case"loop":x.children.push(h());break;case"repeat":u(x,"number","a count"),x.children.push(h());break;case"parallel":case"race":case"choose":m(x);break;case"fly":do x.children.push(d());while(r().text==="(");c(x,"speed"),u(x,"number","a speed");break;case"move":if(r().text==="through"){a(x),c(x,"player"),c(x,"speed"),u(x,"number","a speed");break}if(r().text==="to"?(a(x),r().text==="("?x.children.push(d()):(c(x,"player"),r().text==="x"?a(x):r().text==="y"&&(a(x),r().text==="within"&&(a(x),u(x,"number","a distance"))))):(c(x,"by"),x.children.push(d())),r().text==="speed"){a(x),u(x,"number","a speed");break}c(x,"over"),u(x,"duration","a duration");break;case"fire":r().text==="aimed"?a(x):(c(x,"at"),u(x,"number","an angle in degrees")),c(x,"speed"),u(x,"number","a speed");break;case"spawn":case"part":u(x,"ident","an enemy name"),r().text==="("&&x.children.push(f(["number","duration"],"a number or a duration")),c(x,"at"),v.text==="spawn"&&r().text==="self"&&a(x),x.children.push(d());break;case"armor":case"weapons":case"ground":r().text==="on"||r().text==="off"?a(x):c(x,"on");break;case"track":c(x,"player"),c(x,"from"),u(x,"number","an angle in degrees"),c(x,"to"),u(x,"number","an angle in degrees"),c(x,"over"),u(x,"duration","a duration");break;case"charge":case"beam":u(x,"duration","a duration");break;case"dock":r().text==="off"?a(x):x.children.push(d());break;case"floor":u(x,"number","a height");break;case"blast":u(x,"number","a radius");break;case"scroll":u(x,"number","a speed");break;case"score":u(x,"number","a number");break;case"swing":u(x,"ident","a view"),c(x,"over"),u(x,"duration","a duration");break;case"view":u(x,"ident","a view");break;case"signal":u(x,"ident","a name for this moment");break;case"at":u(x,"duration","a duration"),x.children.push(r().text==="{"?h():y());break}return x}function g(v){for(c(v,"{");r().text!=="}";){let x=r();x.kind==="eof"&&s(x,'expected "}" but reached end of file'),f3.includes(x.text)||s(x,`unknown field "${x.text}"${Ba(x.text,["hp","hitbox",...x0,"behaviour","on death"])}`);let _={kind:x.text==="on"?"death":x.text,children:[]};a(_),x.text==="hp"||x.text==="hitbox"?(u(_,"number","a number"),x.text==="hitbox"&&(r().kind==="number"||l.includes(r().text))&&u(_,"number","a number")):x0.includes(x.text)||(x.text==="on"&&c(_,"death"),_.children.push(h())),v.children.push(_)}a(v)}let p={kind:"file",children:[]};for(;r().kind!=="eof";){let v=r();v.text!=="enemy"&&v.text!=="stage"&&s(v,`unexpected "${v.text}"`);let x={kind:v.text,children:[]};if(a(x),u(x,"ident","a name"),v.text==="enemy")l=[],r().text==="("&&x.children.push(f(["ident"],"a name")),l=x.children.filter(_=>!ka(_)).flatMap(_=>_.children.filter(ka).filter(E=>E.kind==="ident").map(E=>E.text)),g(x),l=[];else{let _=h();x.children.push(_)}p.children.push(x)}return a(p),p}Xt();var p3=["view","at","floor","weapons","leg","dock"],m3=["move","fire","fly"],g3=["score","spawn","wait","signal"],x3=["part","armor","ground","track","charge","beam","leave","blast"],Fd=4,S_=6,M_=1e3,si=n=>n.children.filter(ka),on=n=>n.children.filter(e=>!ka(e)),v3=n=>Math.round(n*65536);function v0(n,e){let t=b_(n,e),i=[],r=(F,Q)=>i.push({file:e,line:F.line,col:F.col,message:Q}),s=[],o=[],a=(F,...Q)=>{for(let J of Q)s.push(J),o.push(F)},c=on(t),l=c.filter(F=>F.kind==="enemy"),u=F=>on(F).filter(Q=>Q.kind==="args").flatMap(si).filter(Q=>Q.kind==="ident").map(Q=>Q.text),h=[],d=(F,Q)=>({kind:F.kind,children:F.children.map(J=>{if(!ka(J))return d(J,Q);let X=J.param&&Q.get(J.text);return X?(J.param!=="any"&&X.kind!==J.param&&r(X,`${J.text} must be a ${J.param}, got ${X.text}`),{...J,kind:X.kind,text:X.text,param:void 0,line:J.param==="any"?X.line:J.line,col:J.param==="any"?X.col:J.col}):J})}),f=l.map(F=>si(F)[1].text);l.forEach((F,Q)=>{f.indexOf(f[Q])!==Q&&r(si(F)[1],`enemy "${f[Q]}" defined twice`)});function m(F,Q=1){let J=parseFloat(F.text),X=F.text.endsWith("s")?J*60:J,_e=Math.round(X);return Math.abs(X-_e)>1e-9?(r(F,`duration ${F.text} is not a whole number of ticks (${+X.toFixed(3)}t)`),1):(_e<Q&&r(F,Q===1?"duration must be at least 1 tick":"duration must not be negative"),_e)}function y(F,Q,J){let X=Number(F.text);return(!Number.isInteger(X)||X<Q)&&r(F,`${J} must be a whole number \u2265 ${Q}`),X}function g(F){let Q=sp.indexOf(F.text);return Q<0&&r(F,`unknown view "${F.text}"${Ba(F.text,sp)}`),Math.max(Q,0)}let p=l.filter(F=>!u(F).length);function v(F){let Q=si(F)[1],J=on(F).filter(se=>se.kind==="args").flatMap(si).filter(se=>se.kind==="number"||se.kind==="duration"),X=f.indexOf(Q.text);if(X<0)return r(Q,`unknown enemy "${Q.text}"${Ba(Q.text,f)}`),0;let _e=u(l[X]);if(_e.length!==J.length)return r(Q,`${Q.text} needs ${_e.length} arguments, got ${J.length}`),0;if(!_e.length)return p.indexOf(l[X]);let ie=`${Q.text}(${J.map(se=>se.text)})`,fe=h.findIndex(se=>se.key===ie);return fe<0&&(fe=h.push({key:ie,decl:d(l[X],new Map(_e.map((se,j)=>[se,J[j]])))})-1),p.length+fe}let x=F=>F[F.length-2].text==="speed"?-_(F[F.length-1]):m(F[F.length-1]);function _(F){let Q=Math.round(Number(F.text)*65536/60);return Q>0?Q:(r(F,"speed must be more than 0"),1)}let E=F=>{let Q=si(F).filter(J=>J.kind==="number").map(J=>v3(Number(J.text)));return[Q[0],Q[1],Q[2]??0]},M=[];function b(F){let Q=M.indexOf(F.text);return Q>=0?Q:M.length===64?(r(F,`more than ${64} different signals`),0):M.push(F.text)-1}let S=-1,R="";function A(F,Q,J){for(let X of on(F))P(X,Q,J)}function P(F,Q,J){let X=si(F),_e=X[0],ie=_e.line;if(Q!=="stage"&&p3.includes(F.kind))return r(_e,`"${F.kind}" is only allowed in a stage`);if(Q!=="behaviour"&&x3.includes(F.kind))return r(_e,`"${F.kind}" is only allowed in behaviour`);if(Q==="death"&&!g3.includes(F.kind))return r(_e,`"${F.kind}" is not allowed in "on death"`);if(Q==="stage"&&m3.includes(F.kind))return r(_e,`"${F.kind}" is only allowed in an enemy`);switch(F.kind){case"wait":if(X[1].text==="clear")a(ie,pe.WAIT_CLEAR);else if(X[1].text==="blasted"){if(Q!=="behaviour")return r(_e,'"wait blasted" is only allowed in behaviour');a(ie,pe.BLAST_RESET),a(ie,pe.WAIT_BLAST)}else if(X[1].text==="player"){if(Q==="death")return r(_e,'"wait player" is not allowed in "on death"');a(ie,pe.WAIT_BEHIND,y(X[3],1,"x")*65536,m(X[5]))}else if(X[1].text==="hp"||X[1].text==="parts"){if(Q!=="behaviour")return r(_e,`"wait ${X[1].text}" is only allowed in behaviour`);X[1].text==="hp"?a(ie,pe.WAIT_HP,y(X[3],1,"hp")):a(ie,pe.WAIT_PARTS)}else a(ie,pe.WAIT,m(X[1]));return;case"loop":{let fe=s.length;A(on(F)[0],Q,J),a(ie,pe.JMP,fe);return}case"repeat":{if(J>=Fd)return r(_e,`repeat nested deeper than ${Fd}`);a(ie,pe.REP_INIT,J,y(X[1],1,"repeat count"));let fe=s.length;A(on(F)[0],Q,J+1),a(ie,pe.REP_NEXT,J,fe);return}case"parallel":case"race":{let fe=on(F);a(ie,F.kind==="race"?pe.RACE:pe.PAR,fe.length);let se=s.length;a(ie,...fe.map(()=>0)),a(ie,pe.JMP,0);let j=s.length-1;fe.forEach((ue,he)=>{s[se+he]=s.length,A(ue,Q,J),a(ie,pe.END)}),s[j]=s.length;return}case"move":X[1].text==="through"?a(ie,pe.MOVE_THROUGH,_(X[4])):X[1].text==="to"&&on(F).length?a(ie,pe.MOVE_TO,...E(on(F)[0]),x(X)):X[4]?.text==="within"?a(ie,pe.MOVE_PLAYER_Y_WITHIN,x(X),y(X[5],1,"within")*65536):X[1].text==="to"?a(ie,X[3].text==="x"?pe.MOVE_PLAYER_X:X[3].text==="y"?pe.MOVE_PLAYER_Y:pe.MOVE_PLAYER,x(X)):a(ie,pe.MOVE,...E(on(F)[0]),x(X));return;case"fly":{let fe=_(X[X.length-1]),se=on(F).map(E);a(ie,pe.MOVE_TO,...se[0],-fe);for(let j=0;j+1<se.length;j++){let ue=se[Math.max(0,j-1)],he=se[j],ve=se[j+1],xe=se[Math.min(se.length-1,j+2)],We=Math.max(1,Math.round(Math.hypot(ve[0]-he[0],ve[1]-he[1],ve[2]-he[2])/fe));for(let Le=0;Le<We;Le+=S_){let et=Math.min(We,Le+S_),it=et/We,St=[0,1,2].map(G=>Math.round(.5*(2*he[G]+(ve[G]-ue[G])*it+(2*ue[G]-5*he[G]+4*ve[G]-xe[G])*it*it+(3*he[G]-ue[G]-3*ve[G]+xe[G])*it**3)));a(ie,pe.MOVE_TO,...St,et-Le)}}return}case"choose":{let fe=on(F);a(ie,pe.CHOOSE,fe.length);let se=s.length;a(ie,...fe.map(()=>0));let j=fe.map((ue,he)=>(s[se+he]=s.length,A(ue,Q,J),a(ie,pe.JMP,0),s.length-1));for(let ue of j)s[ue]=s.length;return}case"fire":{let fe=Math.round(Number(X[X.length-1].text)*65536/60);X[1].text==="aimed"?a(ie,pe.FIRE_AIMED,fe):a(ie,pe.FIRE_ANGLE,(Math.round(Number(X[2].text)*1024/360)%1024+1024)%1024,fe);return}case"spawn":if(X[3]?.text==="self"){if(Q==="stage")return r(X[3],'"spawn at self" is only allowed in an enemy');a(ie,pe.SPAWN_SELF,v(F),...E(on(F).at(-1)))}else a(ie,pe.SPAWN,v(F),...E(on(F).at(-1)));return;case"part":a(ie,pe.PART,v(F),...E(on(F).at(-1)));return;case"armor":a(ie,pe.ARMOR,X[1].text==="on"?1:0);return;case"track":{if(J>=Fd)return r(_e,`track nested deeper than ${Fd} repeats`);let fe=Number(X[3].text),se=Number(X[5].text);if(fe<0||se>360||fe>=se)return r(X[3],"track needs 0 \u2264 from < to \u2264 360");a(ie,pe.REP_INIT,J,m(X[7]));let j=s.length;a(ie,pe.TRACK,Math.round(fe*1024/360),Math.round(se*1024/360)),a(ie,pe.WAIT,1),a(ie,pe.REP_NEXT,J,j);return}case"blast":a(ie,pe.BLAST,y(X[1],1,"blast radius"));return;case"leave":a(ie,pe.LEAVE);return;case"charge":a(ie,pe.CHARGE,m(X[1]));return;case"beam":a(ie,pe.BEAM,m(X[1]));return;case"ground":a(ie,pe.GROUND,X[1].text==="on"?1:0);return;case"weapons":a(ie,pe.WEAPONS,X[1].text==="on"?1:0);return;case"leg":a(ie,pe.LEG),S=-1;return;case"dock":{let[fe,se]=on(F).length?E(on(F)[0]).map(j=>Math.round(j/65536)):[0,0];if(on(F).length&&!(fe>0&&fe<=320&&se>0&&se<=180))return r(X[0],"dock at a place on the screen");a(ie,pe.DOCK,fe*65536+se);return}case"floor":a(ie,pe.FLOOR,y(X[1],1,"floor")*65536);return;case"scroll":if(Number(X[1].text)<0)return r(X[1],"scroll must not be negative");a(ie,pe.SCROLL,Math.round(Number(X[1].text)*65536/60));return;case"signal":a(ie,pe.SIGNAL,b(X[1]));return;case"score":a(ie,pe.SCORE,y(X[1],0,"score"));return;case"swing":a(ie,pe.SWING,g(X[1]),m(X[3]));return;case"view":a(ie,pe.SWING,g(X[1]),0);return;case"at":{let fe=m(X[1],0);fe<S?r(X[1],`"at ${X[1].text}" is earlier than the previous "at ${R}"`):(S=fe,R=X[1].text),a(ie,pe.WAIT_UNTIL,fe);let se=on(F)[0];se.kind==="block"?A(se,Q,J):P(se,Q,J);return}}}let B=[],V=[],L=[],q=[],U=[],O=[],Z=F=>{V.push(si(F)[1].text);let Q=si(F)[1],J=on(F),X=ue=>J.find(he=>he.kind===ue);L.push(!!X("boss")),q.push(!!X("harmless")),U.push(!!X("credits")),O.push(!!X("spare"));let _e=ue=>{let he=X(ue);return he?y(si(he)[1],1,ue):(r(Q,`enemy "${Q.text}" needs ${ue}`),1)},ie=(ue,he)=>{let ve=X(ue);if(!ve)return-1;let xe=s.length;return A(on(ve)[0],he,0),a(si(ve)[0].line,pe.END),xe},fe=_e("hp"),se=_e("hitbox"),j=X("hitbox")&&si(X("hitbox"))[2];j&&(se|=y(j,1,"hitbox")<<16),B.push(fe,se,ie("behaviour","behaviour"),ie("death","death"))},C=0,N=()=>{for(;C<h.length;C++){if(C>M_)return r(si(h[C].decl)[1],`more than ${M_} different argument sets: does an enemy spawn itself with new values?`);Z(h[C].decl)}};p.forEach(Z),N();let k=c.filter(F=>F.kind==="stage"),Y=0;if(k.length===0?i.push({file:e,line:1,col:1,message:"file needs a stage"}):k.length>1?r(si(k[1])[0],"only one stage per file"):(Y=s.length,A(on(k[0])[0],"stage",0),a(si(k[0])[0].line,pe.END)),N(),i.length)throw new As(i);let $=F=>F.flatMap((Q,J)=>Q?[J]:[]),z=Int32Array.from(s),K=Int32Array.from(B);return{file:e,code:z,enemies:K,enemyNames:V,boss:L,harmless:q,credits:U,spare:O,signals:M,stagePc:Y,sourceMap:Int32Array.from(o),hash:xu(z,K,[Y],$(L),$(q),...U.includes(!0)?[[-1],$(U)]:[],...O.includes(!0)?[[-2],$(O)]:[],[...M.join(" ")].map(F=>F.charCodeAt(0)))}}Xt();Qs();var Oc=n=>[...new Set([n.via?.song??n.song,n.song])];function _0(n,e){let t=Object.values(n.music).filter(i=>(i.ring||i.via)&&Oc(i).includes(e));return Math.max(0,...t.map(i=>1+ +(i.song===e)+ +(!!i.via&&(i.via.song??i.song)===e)))}var b0=(n,e)=>Object.values(n.music).flatMap(t=>[...t.via?[{song:t.song,...t.via}]:[],t]).filter(t=>t.song===e).map(t=>t.section);function y0(n){return n.reduceRight((e,t)=>{let i=o=>{let a=o.search(/^stage /m);return{enemies:o.slice(0,a),stage:o.slice(a).trimEnd()}},r=i(t),s=i(e);return`${s.enemies}${r.enemies}${r.stage.slice(0,-1)}${s.stage.slice(s.stage.indexOf("{")+1)}
`})}async function y3(n,e){let t=await Promise.all(n.map(async i=>y0(await Promise.all(i.content.map(e)))));return y0(t.map((i,r)=>r?i.replace(/^(stage [^{]*\{)/m,`$1
  leg
  signal checkpoint
`):i))}async function Bd(n,e,t=!1){let i=t?[]:await Promise.all((n.shared??[]).map(e)),r=o=>[o,...i].join(`
`);if(n.legs)return v0(r(await y3(n.legs,e)),`${n.name}.sl`);let s=t?n.content.slice(-1):n.content;return v0(r(y0(await Promise.all(s.map(e)))),s[0].split("/").pop())}function kd(n,e){let t=Yo(n,1),i=0;for(let r=0;r<7200;r++){if(t.step(0),Si(t.state,n,e))return{ticks:r,distance:i};i+=t.state[24]/65536}throw new Error(`${n.file}: "signal ${e}" does not come`)}function Rs(n,e,t){return e.signals.reduce((i,r)=>t[r]&&ji(n,e,r)?t[r]:i,null)}function w_(n){let e=i=>[...new Set(Object.values(i.music).flatMap(Oc))],t=e(n.legs?.[0]??n);return{first:t,later:e(n).filter(i=>!t.includes(i))}}var Uc=class extends Error{};async function Cs(n,e=[300,1e3,3e3]){for(let t of e)try{return await n()}catch{await new Promise(i=>setTimeout(i,t))}try{return await n()}catch(t){throw new Uc(t instanceof Error?t.message:"a picture did not come",{cause:t})}}var T_=(n,e,t)=>Cs(async()=>{let i=await fetch(n,t);if(!i.ok)throw new Error(`${n}: ${i.status}`);return e(i)}),Hd=n=>T_(n,e=>e.arrayBuffer()),Fc=n=>T_(`../${n}`,e=>e.text(),{cache:"no-store"});var _3=3e3,A_=n=>async e=>{let[t,i]=await Promise.all([Promise.all(n.map(async l=>(await l.scene()).createScene(e))),Promise.all(n.map(async l=>kd(await Bd(l.stage,Fc),l.stage.origin).distance))]),r=new Map;for(let l of t)for(let[u,h]of[...Object.entries(l.shapes),...Object.entries(l.characters)]){if(r.has(u)&&r.get(u)!==h)throw new Error(`two stages have a shape with the same name: ${u}`);r.set(u,h)}let s=n.map(()=>({moved:0,now:0})),o=0,a=(l,u)=>u-s[l].moved-(l?i[l]:0),c=(l,u)=>({moved:a(l,s[u].moved),now:s[u].now});return{object:new $e().add(...t.map(l=>l.object)),shapes:Object.assign({},...t.map(l=>l.shapes)),characters:Object.assign({},...t.map(l=>l.characters)),tick(l){l.cur[29]!==o&&(s[o=l.cur[29]]={moved:l.from,now:l.cur[30]});let u=a(o,l.moved),h=t[o].tick({...l,from:a(o,l.from),moved:u});return{...h,births:h.births.map(d=>({...d,moved:d.moved-u+l.moved}))}},edge:()=>t[o].edge?.()??!1,aside:(l,u)=>t[o].aside?.(l,u)??l,render(l,u,h){let d=o-1,f=g=>g?c(g,g):void 0,m=g=>g?a(g-1,s[g].moved):void 0;t.forEach((g,p)=>{g.object.visible=p===o||p===d&&u-s[o].now<_3});let y=t[o].render(l,u,a(o,h),{flown:h,came:f(o),before:m(o)});return t[d]?.object.visible&&t[d].render(l,u,a(d,h),{flown:h,came:f(d),before:m(d),left:c(d,o),sky:t[o].sky}),y}}};var W1=n=>Object.values(n).find(e=>e.content),X1=[{stage:W1(Op),scene:()=>Promise.resolve().then(()=>(l1(),a1))},{stage:W1(Up),scene:()=>Promise.resolve().then(()=>(V1(),G1))}],sI=X1.map(n=>n.stage),q1={joint:{stage:{...av("joint","",sI),ahead:"replays/joint-ahead.json"},scene:async()=>({createScene:A_(X1)})}};Xt();var Vf="p1-3",Y1=600,es=class extends Error{};function Eg(n){let e=n;if(typeof e!="object"||e===null)throw new es("Replay must be a JSON object.");if(typeof e.engine!="string"||typeof e.contentHash!="string")throw new es("Replay needs engine and contentHash strings.");if(!Number.isInteger(e.seed))throw new es("Replay field seed must be an integer.");if(!Array.isArray(e.inputs)||!Array.isArray(e.hashes))throw new es("Replay needs inputs and hashes arrays.");let t=e.inputs.findIndex(i=>!Number.isInteger(i)||i<0||i>1023);if(t!==-1)throw new es(`Replay input at tick ${t} must be an integer from 0 to 1023.`);return e}async function $1(n,e,t,i){if(n.engine!==Vf||n.contentHash!==e.hash)throw new es(`Replay was made with engine ${n.engine} / content ${n.contentHash}; this build is engine ${Vf} / content ${e.hash}. Re-record the replay.`);let r=await t(e,n.seed),s=new Map(n.hashes);for(let o=0;o<n.inputs.length;o++){r.step(n.inputs[o]),i?.(o+1,r);let a=s.get(o+1);if(a!==void 0&&a!==r.hash())throw new es(`diverged at tick ${o+1}`)}return{hash:r.hash(),ticks:n.inputs.length}}Xt();var Wf=1e3/60,oI=3,aI=["side","behind","top","front"];async function K1(n){let{ir:e,view:t,canvas:i,hud:r,params:s,create:o=Yo}=n,a=new Int32Array(49312);s.has("replay")?await c():await l();async function c(){let u=Eg(await(await fetch(s.get("replay"))).json()),h=new Set((s.get("shots")??"").split(",").filter(Boolean).map(Number)),d=[],f=!0,m=await $1(u,e,o,(y,g)=>{f&&a.set(g.state),f=!1,t.tick?.(a,g.state),h.has(y)&&(t.render(a,g.state,1),d.push({tick:y,png:i.toDataURL("image/png")})),a.set(g.state)});window.__result={...m,shots:d}}async function l(){let u=s.has("live")?Eg(await(await fetch(s.get("live"))).json()):null,h=u?.seed??oI,d=o(e,h),f=await n.startAudio?.()??null,m=Number(s.get("bench")??0),y=[],g=[],p=[],v=0;try{new PerformanceObserver(K=>v+=K.getEntries().length).observe({type:"longtask"})}catch{}let x=0,_=0,E=!1,M=m?` \xB7 bench running ${m} s\u2026`:"",b=[],S=[],R=new Set,A=0,P=[],B=0,V=0,L=performance.now(),q=0,U=0;addEventListener("keydown",K=>{n.debugViews&&K.key>="1"&&K.key<="4"&&(A=Number(K.key)),K.key==="Enter"&&O(),K.key==="F9"&&Z(),R.add(K.code),(K.code.startsWith("Arrow")||K.code==="Space")&&K.preventDefault()}),addEventListener("keyup",K=>R.delete(K.code)),addEventListener("blur",()=>R.clear());function O(){u||(h=(Date.now()&16777215)+1),d=o(e,h),t.reset?.(),b=[],S=[],q=U=0}function Z(){let K={engine:Vf,contentHash:e.hash,file:e.file,seed:h,inputs:b,hashes:[...S,[b.length,d.hash()]]},F=document.createElement("a");F.href=URL.createObjectURL(new Blob([JSON.stringify(K)],{type:"application/json"})),F.download=`greybox-${Date.now()}.json`,F.click()}function C(){let K=(...J)=>J.some(X=>R.has(X)),F=n.device?.bits(d.state)??0;K("ArrowUp","KeyW")&&(F|=Je.UP),K("ArrowDown","KeyS")&&(F|=Je.DOWN),K("ArrowLeft","KeyA")&&(F|=Je.LEFT),K("ArrowRight","KeyD")&&(F|=Je.RIGHT),K("KeyZ","Space")&&(F|=Je.FIRE),K("KeyX")&&(F|=Je.SWITCH),K("KeyC")&&(F|=Je.BOMB);let Q=navigator.getGamepads?.().find(J=>J);if(Q){let[J=0,X=0]=Q.axes,_e=ie=>Q.buttons[ie]?.pressed;(X<-.3||_e(12))&&(F|=Je.UP),(X>.3||_e(13))&&(F|=Je.DOWN),(J<-.3||_e(14))&&(F|=Je.LEFT),(J>.3||_e(15))&&(F|=Je.RIGHT),_e(0)&&(F|=Je.FIRE),_e(2)&&(F|=Je.SWITCH),_e(1)&&(F|=Je.BOMB)}return A&&(F|=A<<vu),A=0,F}function N(){a.set(d.state);let K=u?u.inputs[b.length]??0:C();b.push(K);let F=performance.now();d.step(K),P.push(performance.now()-F),P.length>60&&P.shift(),b.length%Y1===0&&S.push([b.length,d.hash()]),t.tick?.(a,d.state),f?.tick(d.state,a)}let k=0,Y=performance.now();function $(K){if(n.device?.paused()){Y=K,requestAnimationFrame($);return}let F=K-Y;F>25&&F<1e3&&b.length>60&&(q++,U=Math.max(U,F));let Q=performance.now(),J=f?.music?.mainThreadMs??0;k+=Math.min(K-Y,250),Y=K;let X=0;for(;k>=Wf&&X<2;)N(),k-=Wf,X++;k>=Wf&&(k=0),t.render(a,d.state,k/Wf),m&&!E&&z(K,performance.now()-Q,(f?.music?.mainThreadMs??0)-J),B++,K-L>=1e3&&(V=B,B=0,L=K);let _e=d.state,ie=P.reduce((se,j)=>se+j,0)/(P.length||1),fe=_e[19]===2?` \xB7 ERROR ${Ax(e,_e)}`:_e[19]===1?" \xB7 STAGE END (Enter)":"";r.textContent=[`score ${_e[2]}`,`hits ${_e[5]}`,`bombs ${_e[9]}`,`secondary ${_e[8]?"homing":"spread"}`,`view ${aI[_e[11]]}`,`t ${(_e[0]/60).toFixed(1)} s`,`${V} fps`,`hitches ${q}${q?` (worst ${U.toFixed(0)} ms)`:""}`,`sim ${ie.toFixed(3)} / ${Math.max(0,...P).toFixed(3)} ms`].join(" \xB7 ")+fe+M+(f&&f.ctx.state!=="running"?" \xB7 press a key for sound":""),requestAnimationFrame($)}requestAnimationFrame($);function z(K,F,Q){if(_?y.push(K-x):_=K,x=K,g.push(F),p.push(Q),K-_<m*1e3)return;E=!0;let J=(_e,ie)=>[..._e].sort((fe,se)=>fe-se)[Math.min(_e.length-1,Math.floor(_e.length*ie))],X={music:!!f,frames:y.length,frameP50:J(y,.5),frameP99:J(y,.99),over17_5:y.filter(_e=>_e>17.5).length,workP99:J(g,.99),musicP99:J(p,.99),musicMax:Math.max(...p),longTasks:v,audioState:f?.ctx.state??"off",ticks:d.state[0],cues:f?.cues??[],landed:f?.music?.debug.landed??[]};window.__bench=X,r.dataset.bench=JSON.stringify(X),M=` \xB7 BENCH ${X.music?"music on":"music off"}: frame p99 ${X.frameP99.toFixed(1)} ms, >17.5 ms ${X.over17_5}/${X.frames}, work p99 ${X.workP99.toFixed(2)} ms, music p99 ${X.musicP99.toFixed(2)} ms, long tasks ${X.longTasks}`,document.title="bench done"}}}Xt();Ha();function Z1(){let n=new Map;return{add(e,t){n.set(e,t),e.onended=()=>n.delete(e)},get busy(){return[...n.values()].filter(Boolean).length},stop(){for(let e of[...n.keys()])e.stop();n.clear()}}}function j1(n,e,t){let i,r=new Promise((s,o)=>{i=setTimeout(()=>o(new Error(`no answer in ${e} ms`)),e)});return Promise.race([Promise.resolve().then(n),r]).catch(s=>(t(s),null)).finally(()=>clearTimeout(i))}ut();ut();ln();bn();var hu=.41;function Sg(n,e){n.colorSpace=kt,n.anisotropy=8;let t={map:{value:n},air:{value:Pi.clone()},clock:pt().clock},i=new rc(hu/2,1-hu,8,24).rotateZ(Math.PI/2),r=i.attributes.position;for(let u=0;u<r.count;u++)i.attributes.uv.setXY(u,r.getX(u)+.5,r.getY(u)/hu+.5);let s={uniforms:t,depthTest:!1,transparent:!0},o=`${Ns} varying vec2 at; varying vec3 vN; varying float vH;
    void main() { at = PLACE; vN = mat3(modelMatrix * instanceMatrix) * normal; vec4 p = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vH = haze(-p.z); gl_Position = projectionMatrix * p; }`,a=new Ut(i,new Ce({...s,defines:{PLACE:"uv"},vertexShader:o,fragmentShader:`uniform sampler2D map; uniform vec3 air; varying vec2 at; varying vec3 vN; varying float vH;
      void main() {
        vec3 c = texture2D(map, at).rgb, n = normalize(vN); float glass = smoothstep(0.05, 0.3, c.g - max(c.r, c.b));
        c *= mix(0.85 + 0.35 * smoothstep(-0.5, 0.9, n.y), 1.12, glass);
        gl_FragColor = vec4(mix(c, air, vH), 1.0);
      }`}),e),c=new Ut(new Qe(2.7,2.15),new Ce({...s,depthWrite:!1,defines:{PLACE:"position.xy"},vertexShader:o,blending:ri,blendSrc:fi,blendDst:Ri,fragmentShader:`uniform float clock; varying vec2 at; varying float vH;
      void main() {
        float d = length(vec2(max(abs(at.x) - ${((1-hu)/2).toFixed(3)}, 0.0), at.y)) - ${(hu/2).toFixed(3)}, a = max(0.0, 1.0 - max(d, 0.0) / 0.84);
        a = a * a * (0.72 + 0.28 * sin(clock * 6.0)) * (1.0 - vH);
        gl_FragColor = vec4(mix(vec3(0.16, 1.0, 0.36), vec3(0.8, 1.0, 0.84), a * a * 0.8) * a, a * 0.75);
      }`}),e);for(let u of[a,c])u.frustumCulled=!1,u.count=0;c.renderOrder=8,a.renderOrder=9;let l=0;return{object:new $e().add(c,a),start(){l=0},put(u){l!==e&&(a.setMatrixAt(l,u),c.setMatrixAt(l++,u))},done(){for(let u of[a,c])u.count=l,u.instanceMatrix.needsUpdate=!0}}}ln();Xt();function Xf(n,e){let t=document.createElement("canvas");return t.width=t.height=n,e(t.getContext("2d"),n),new tc(t)}var Mg=(n,e,t,i=ws)=>new Fe(new Qe(e,t),new qn({map:n,transparent:!0,depthWrite:!1,depthTest:!1,blending:i}));async function J1(n){let e=Xf(256,(v,x)=>{let _=v.createRadialGradient(x/2,x/2,x*.2,x/2,x/2,x*.49);_.addColorStop(0,"#ffffff00"),_.addColorStop(.7,"#7fe7ff30"),_.addColorStop(.9,"#7fe7ffb0"),_.addColorStop(.95,"#ffffffff"),_.addColorStop(1,"#7fe7ff00"),v.fillStyle=_,v.fillRect(0,0,x,x)}),t=new Fe(new hi(1,48,32),new Ce({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{map:{value:e},opacity:{value:1}},vertexShader:"varying vec3 p, eye; void main() { p = position; eye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D map; uniform float opacity; varying vec3 p, eye; void main() {
      float d = dot(normalize(p), normalize(eye - p)); vec4 c = texture2D(map, vec2(0.5 + 0.49 * sqrt(max(0.0, 1.0 - d * d)), 0.5)); gl_FragColor = vec4(c.rgb, c.a * opacity); }`})),i=Xf(128,(v,x)=>{v.lineWidth=9,v.strokeStyle="#0c3420",v.fillStyle="#c9f7d6",v.beginPath(),v.arc(x/2,x/2,x/2-10,0,7),v.fill(),v.stroke(),v.strokeStyle="#2fbf62",v.lineWidth=7,v.beginPath(),v.arc(x/2,x/2,x/2-24,0,7),v.stroke(),v.fillStyle="#0c3420",v.font="bold 62px ui-monospace, Menlo, monospace",v.textAlign="center",v.textBaseline="middle",v.fillText("C",x/2,x/2+4)}),r=Xf(128,(v,x)=>{let _=v.createRadialGradient(x/2,x/2,0,x/2,x/2,x/2);_.addColorStop(0,"#d8ffe4ff"),_.addColorStop(1,"#d8ffe400"),v.fillStyle=_,v.fillRect(0,0,x,x)}),s=Xf(128,(v,x)=>{let _=v.createRadialGradient(x/2,x/2,0,x/2,x/2,x/2);_.addColorStop(0,"#081018e0"),_.addColorStop(.5,"#081018b0"),_.addColorStop(1,"#08101800"),v.fillStyle=_,v.fillRect(0,0,x,x)}),o=Mg(s,48,48).material,a=Array.from({length:8},()=>{let v=new $e,x=new Fe(new Qe(48,48),o),_=Mg(r,34,34),E=Mg(i,13,13);return x.renderOrder=5,x.position.z=-50,x.material.depthTest=!0,_.renderOrder=8,E.renderOrder=9,v.add(_,E,x),v.visible=!1,n.add(v),v}),c=v=>Cs(()=>new qr().loadAsync(`../art/${v}`)),l=Sg(await c("capsule.webp"),8),u=Sg(await c("capsule-bomb.webp"),8),h=new Ue,d=new D().setScalar(17),f=new D,m=new Xn,y=new D(0,0,1);t.renderOrder=10,n.add(t,l.object,u.object);let g=v=>v/65536,p=0;return{flash(){p=1},tick(){p*=.9},render(v,x,_,E){let M=S=>g(v[S])+(g(x[S])-g(v[S]))*_,b=x[0]+_;t.visible=!E.over&&(E.shield>0||p>.05),t.position.set(M(3)-160,90-M(4)+.8,0),t.scale.set(20,13.5,20).multiplyScalar(1+p*.35),t.material.uniforms.opacity.value=Math.min(1,(E.shield>0?.5+.08*Math.sin(b*.1):0)+p),l.start(),u.start(),o.opacity=Math.min(1,pt().signs.value.r*3),a.forEach((S,R)=>{let A=E.pickups[R];S.visible=!!A,A&&(S.position.set(A.x-160,90-A.y+1.5*Math.sin(A.age*.08),12),S.children[0].visible=S.children[1].visible=!!A.credits,A.credits?S.children[0].scale.setScalar(1+.2*Math.sin(A.age*.15)):(A.bomb?u:l).put(h.compose(f.copy(S.position),m.setFromAxisAngle(y,.14*Math.sin(A.age*.05)),d)))}),l.done(),u.done()}}}Xt();var Yt=96,lI=3,cI=20,uI=14,hI=210,Q1=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),wg=(()=>{let n=[[4,20,11],[24,104,58],[72,214,130],[168,255,200],[226,255,236]],e=new Uint8ClampedArray(256*3);for(let t=0;t<256;t++){let i=t/255*(n.length-1),r=Math.min(n.length-2,Math.floor(i));for(let s=0;s<3;s++)e[t*3+s]=n[r][s]+(n[r+1][s]-n[r][s])*(i-r)}return e})();function dI(n){let e=document.createElement("canvas"),t=document.createElement("canvas"),i=h=>{let d=t.getContext("2d",{willReadFrequently:!0});return h&&(e.width=e.height=12,e.getContext("2d").drawImage(n,0,0,12,12)),d.drawImage(h?e:n,0,0,Yt,Yt),d.getImageData(0,0,Yt,Yt).data};t.width=t.height=Yt;let r=i(!1).slice(),s=i(!0),o=new Float32Array(Yt*Yt),a=new Float32Array(Yt*Yt),c=(h,d)=>(h[d*4]*.35+h[d*4+1]*.5+h[d*4+2]*.15)/255,l=1,u=0;for(let h=0;h<Yt*Yt;h++)o[h]=c(r,h),l=Math.min(l,o[h]),u=Math.max(u,o[h]);for(let h=0;h<Yt*Yt;h++)o[h]=((o[h]-l)/(u-l||1))**1.5*.8+c(s,h)*.2,a[h]=Math.max(0,Math.min(1,(r[h*4]-1.2*Math.max(r[h*4+1],r[h*4+2]))/60));return{light:o,red:a}}function eE(n){n.width=n.height=Yt;let e=n.getContext("2d"),t=e.createImageData(Yt,Yt),i=new Map,r=null,s=!1,o=!1,a=1,c=()=>(a=a*1103515245+12345&2147483647)/2147483647;function l(u,h){let d=r?i.get(r):void 0,f=!!Q1?.matches,m=f?0:Math.max(0,1-u/cI),y=f?0:Math.max(0,1-h/uI),g=s&&!f&&u%74<9?.4:0,p=d?Math.min(.9,.05+(s?.17:0)+g+m*.85):1,v=f?-99:u%hI/60*(Yt+24)-12,x=1+(m&&u%6<3?.35:0)+y*.8,_=Math.max(.012,(1-y)**2);for(let E=0;E<Yt;E++){let M=(E-Yt/2)/_+Yt/2,b=Math.floor(M),S=Math.max(0,1-Math.abs(E-v)/7),R=Math.round(S*5+((g||m>.3)&&c()<.25?(c()-.5)*22:0));for(let A=0;A<Yt;A++){let P=(E*Yt+A)*4,B=b*Yt+Math.max(0,Math.min(Yt-1,A+R)),V=b>=0&&b<Yt,L=c(),q=d&&V?d.light[B]:0,U=V?(q*(1-p)+L*p*(d?.75:.62)+S*.16)*x:0,O=Math.max(0,Math.min(255,Math.round(U*255)))*3,Z=d&&s&&V?d.red[B]*(1-p*.6):0;t.data[P]=wg[O]*(1-Z)+255*Z,t.data[P+1]=wg[O+1]*(1-Z)+46*Z,t.data[P+2]=wg[O+2]*(1-Z)+38*Z,t.data[P+3]=255}}e.putImageData(t,0,0)}return{prepare(u){Cs(async()=>{let h=new Image;return h.src=`../art/${u}`,await h.decode(),h}).then(h=>{i.set(u,dI(h)),o=!1},()=>{})},show(u,h=!1){r=u||null,s=h,o=!1},tick(u,h){(Q1?.matches?o:u%lI)||(o=!0,l(u,h))}}}Xt();Xt();var Do=Cu/65536,qf=24*Do,fI=2;function tE(){let n=new Map,e={x:0,y:0},t=new Map,i=0,r=[0,0],s=!1,o=()=>{e.x=e.y=0,i&=~(Je.LEFT|Je.RIGHT|Je.UP|Je.DOWN)};return{down(a,c,l){n.size||(s=!0,o()),n.set(a,{x:c,y:l})},move(a,c,l,u){let h=n.get(a);h&&(n.keys().next().value===a&&(e.x=Math.max(-qf,Math.min(qf,e.x+(c-h.x)*u)),e.y=Math.max(-qf,Math.min(qf,e.y+(l-h.y)*u))),Object.assign(h,{x:c,y:l}))},up(a){n.keys().next().value===a&&o(),n.delete(a)},tap(a){t.set(a,Math.min(fI,(t.get(a)??0)+1))},release(){n.clear(),t.clear(),o(),s=!1},bits(a){let c=a[3]-r[0],l=a[4]-r[1],u=Math.sign(c*a[15]+l*a[16]),h=Math.sign(c*a[17]+l*a[18]);r=[a[3],a[4]];let d={x:i&Je.RIGHT?1:i&Je.LEFT?-1:0,y:i&Je.DOWN?1:i&Je.UP?-1:0};d.x&&(e.x=u===d.x?e.x-d.x*Do:0),d.y&&(e.y=-h===d.y?e.y-d.y*Do:0);let f=0;e.x>=Do?f|=Je.RIGHT:e.x<=-Do&&(f|=Je.LEFT),e.y>=Do?f|=Je.DOWN:e.y<=-Do&&(f|=Je.UP),s&&i&Je.FIRE||(n.size||s)&&(f|=Je.FIRE,s=!1);for(let[m,y]of t)y&&!(i&m)&&(f|=m,t.set(m,y-1));return i=f}}}var pI=1.2,ts=()=>document.body.classList.contains("touch"),Yf=(n,e="")=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${n}"/>${e}</svg>`;function nE(n){let e=tE(),t=matchMedia("(orientation: portrait)"),{classList:i}=document.body,r=!1,s=!1,o;i.toggle("touch",matchMedia("(pointer: coarse)").matches),document.body.insertAdjacentHTML("beforeend",`
    <div id="pads">
      <button id="t-pause" aria-label="Pause">${Yf("M8 5v14M16 5v14")}</button>
      <button id="t-sound" aria-label="Sound on or off">${Yf("M4 9.5v5h3.5l5 4v-13l-5 4z",'<path class="on" d="M16 9q2 3 0 6M18.5 6.5q4 5.5 0 11"/><path class="off" d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>')}</button>
      <button id="t-weapon">${Yf("M4 12h9M4 12l9-6M4 12l9 6M16 12h4M16 4.2l3-2M16 19.8l3 2")}<span>WEAPON</span></button>
      <button id="t-bomb">${Yf("M12 8a6.5 6.5 0 1 0 .01 0zM12 8V4.5q0-2 3-2")}<span>BOMB</span></button>
    </div>
    <button id="halt" hidden><b class="flat">PAUSED</b><span class="flat">Tap to go on</span><b class="up">Turn your phone sideways</b></button>`);let a=document.getElementById("halt"),c={"t-pause":l,"t-sound":()=>{i.contains("no-sound")?o?.again():o?.mute()},"t-weapon":()=>e.tap(Je.SWITCH),"t-bomb":()=>e.tap(Je.BOMB)};function l(){!r||s||!ts()||(s=!0,a.hidden=!1,e.release(),o?.hold(!0))}function u(){!ts()||document.fullscreenElement||document.documentElement.requestFullscreen?.({navigationUI:"hide"}).then(()=>screen.orientation.lock?.("landscape")).catch(()=>{})}a.onclick=()=>{u(),!t.matches&&(s=!1,a.hidden=!0,o?.hold(!1))},t.addEventListener("change",()=>{t.matches&&l()}),document.addEventListener("visibilitychange",()=>{document.hidden&&l()}),addEventListener("pointerdown",h=>{if(h.pointerType!=="touch"||(i.add("touch"),!r||s))return;let d=h.target.closest?.("#pads button");d?(c[d.id](),d.animate([{filter:"brightness(2)"},{}],250)):e.down(h.pointerId,h.clientX,h.clientY)},!0),addEventListener("pointermove",h=>e.move(h.pointerId,h.clientX,h.clientY,320/n.clientWidth*pI));for(let h of["pointerup","pointercancel"])addEventListener(h,d=>e.up(d.pointerId));addEventListener("blur",()=>e.release()),addEventListener("keydown",h=>{h.isTrusted&&!s&&i.remove("touch")}),document.addEventListener("touchstart",h=>{r&&h.cancelable&&!a.contains(h.target)&&h.preventDefault()},{passive:!1});for(let h of["gesturestart","contextmenu"])document.addEventListener(h,d=>{r&&ts()&&d.preventDefault()});return{bits:e.bits,paused:()=>s,sound(h){o=h,s&&h.hold(!0)},play(){r=!0,(document.hidden||t.matches)&&l()},sideways(){return u(),new Promise(h=>{let d=()=>{ts()&&t.matches||(t.removeEventListener("change",d),h())};t.addEventListener("change",d),d()})}}}var iE={move:["\u25C0 \u25B2 \u25BC \u25B6","DRAG",Je.UP|Je.DOWN|Je.LEFT|Je.RIGHT],fire:["Z","HOLD TO FIRE",Je.FIRE]};function rE(n,e,{radio:t,hints:i={}}){n.innerHTML=`
    <div class="top"><span>SCORE <b id="score">0</b></span><span>GERAAKT <b id="hits">0</b></span></div>
    <div id="radio" hidden><i class="tube" hidden><canvas></canvas></i><div><b></b><p></p></div></div>
    <div id="hint" hidden></div>`;let r=_=>n.querySelector(_),s=r("#score"),o=r("#hits"),a=r("#radio"),c=r("#radio p"),l=r("#radio b"),u=r("#radio .tube"),h=eE(n.querySelector("#radio canvas")),d=r("#hint");for(let _ of new Set(Object.values(t).map(E=>E.portrait)))_&&h.prepare(_);let f=null,m=0,y=-1/0,g="",p=0,v="",x=(_,E)=>{_.textContent!==E&&(_.textContent=E)};return{tick(_){let E=_[0],M=Rs(_,e,t);M&&(g=M.text,p=E,y=E+60*M.seconds+30,u.hidden=M.portrait===void 0,l.hidden=!M.who,a.classList.toggle("high",!!M.high),h.show(M.portrait??"",M.breaksIn),x(l,M.who??""));let b=Rs(_,e,i);if(b&&(f=b,m=E,x(d,iE[b][ts()?1:0])),f&&E-m>50&&_[10]&iE[f][2]&&(f=null),d.hidden!==!f&&(d.hidden=!f),f&&(d.style.left=`${_[3]/65536/3.2}%`,d.style.top=`${_[4]/65536/1.8}%`),a.hidden!==E>=y&&(a.hidden=E>=y),E<y){u.hidden||h.tick(E-p,y-E);let S=g.slice(0,Math.max(0,Math.floor((E-p-12)*.8)));S!==v&&(c.textContent=v=S)}return x(s,String(_[2])),x(o,String(_[5])),!!M},reset(){y=-1/0,f=null,d.hidden=!0,a.hidden=!0,c.textContent=v=""}}}Xt();function sE(n){n.innerHTML=`
    <div class="left"><div>SCORE <b id="r-score">0</b></div><div id="r-multi"><b>\xD71</b><i><u></u></i></div></div>
    <div class="right"><span id="r-credits"></span><span id="r-lives"></span><span id="r-bombs"></span><span id="r-gun"></span></div>
    <div id="r-middle" hidden><h1></h1><p></p></div>`;let e=g=>n.querySelector(g),t=e("#r-score"),i=e("#r-multi"),r=e("#r-multi b"),s=e("#r-multi u"),o=e("#r-credits"),a=e("#r-lives"),c=e("#r-bombs"),l=e("#r-gun"),u=e("#r-middle"),h=e("#r-middle h1"),d=e("#r-middle p"),f=(g,p)=>{g.textContent!==p&&(g.textContent=p)},m=(g,p)=>{g.classList.remove("up","down"),g.offsetWidth,g.classList.add(p)},y=0;return{tick(g){let{rules:p,happened:v,run:x}=g;p.over||(y=0);for(let _ of v)_.type==="step up"&&m(i,"up"),_.type==="step down"&&m(i,"down"),_.type==="life lost"&&(m(a,"down"),m(i,"down")),_.type==="extra life"&&m(a,"up"),_.type==="power-up"&&m(l,"up"),_.type==="credits"&&m(o,"up"),_.type==="bomb"&&m(c,"up"),_.type==="over"&&(y=p.score);f(t,p.score.toLocaleString("en-US")),f(r,`\xD7${p.multiplier}`),i.style.opacity=p.multiplier>1?"1":"0.55",s.style.width=`${p.multiplier+p.fill>1?Math.max(0,Math.min(100,p.timer/(x.settings.multiplierSeconds*60)*100)):0}%`,f(o,p.credits?`CREDITS ${p.credits}`:""),f(a,`LIVES ${p.lives}`),f(c,`BOMB ${"\u25CF".repeat(g.state[9])||"\u2013"}`),f(l,`WEAPON ${"\u25AE".repeat(p.level)}${"\u25AF".repeat(Nu-p.level)}`),u.hidden=!p.over&&!p.ended,p.over?(f(h,"CONTINUE?"),f(d,`${ts()?"Tap to go on":"Press fire"}. You go back a little and keep your guns. Your score (${y.toLocaleString("en-US")}) starts at 0.`)):p.ended&&(f(h,p.continues?"ALL CLEAR":"ALL CLEAR, NO CONTINUES!"),f(d,`Score ${p.score.toLocaleString("en-US")} \xB7 ${ts()?"Tap":"Press Enter"} to fly again`))}}}Xt();var $f=class extends Error{},mI="Extended Module: ";var gI=263,xI=40,vI=n=>n?[xI,0,0,0,...new Array(gI-33).fill(0)]:[],Kf=class{pos=0;b;constructor(e){this.b=e}need(e){if(this.pos+e>this.b.length)throw new $f(`byte ${this.pos}: unexpected end of file`)}u8(){return this.need(1),this.b[this.pos++]}i8(){return this.u8()<<24>>24}u16(){this.need(2);let e=this.b[this.pos]|this.b[this.pos+1]<<8;return this.pos+=2,e}u32(){this.need(4);let e=(this.b[this.pos]|this.b[this.pos+1]<<8|this.b[this.pos+2]<<16)+this.b[this.pos+3]*16777216;return this.pos+=4,e}bytes(e){this.need(e);let t=this.b.subarray(this.pos,this.pos+e);return this.pos+=e,t}str(e){return String.fromCharCode(...this.bytes(e)).replace(/[\0 ]+$/,"")}get left(){return this.b.length-this.pos}};function oE(n){let e=new Kf(n);if(e.str(17)!==mI.trimEnd())throw new $f("byte 0: not an XM file");let t=e.str(20);e.u8(),e.str(20),e.u16();let i=e.pos,r=e.u32(),s=e.u16(),o=e.u16(),a=e.u16(),c=e.u16(),l=e.u16(),u=e.u16(),h=e.u16(),d=e.u16(),f=[...e.bytes(256)].slice(0,s);e.pos=i+r;let m=[];for(let v=0;v<c;v++){let x=e.pos,_=e.u32();e.u8();let E=e.u16(),M=e.u16();e.pos=x+_;let b=new Array(E*a*5).fill(0),S=new Kf(e.bytes(M));for(let R=0;M&&R<E*a;R++){let A=S.u8(),P=R*5;if(A&128)for(let B=0;B<5;B++)b[P+B]=A&1<<B?S.u8():0;else{b[P]=A;for(let B=1;B<5;B++)b[P+B]=S.u8()}}m.push({rows:E,data:b})}let y=[];for(let v=0;v<l;v++){let x=e.pos,_=e.u32(),E=e.str(22),M=e.u8(),b=e.u16(),S=[...e.bytes(Math.max(0,_-29))],R=b?S[0]|S[1]<<8|S[2]<<16|S[3]<<24:0;e.pos=x+Math.max(_,29);let A=[],P=[];for(let V=0;V<b;V++){let L=e.pos,q=e.u32(),U=e.u32(),O=e.u32(),Z=e.u8(),C=e.i8(),N=e.u8(),k=e.u8(),Y=e.i8();e.u8();let $=e.str(22);e.pos=L+R;let z=N&16?16:8,K=z/8;P.push(q),A.push({name:$,data:new Int16Array(0),bits:z,loop:N&3,loopStart:U/K,loopLen:O/K,volume:Z,finetune:C,pan:k,relNote:Y})}A.forEach((V,L)=>{let q=e.bytes(P[L]),U=q.length/(V.bits/8);V.data=new Int16Array(U);let O=0;for(let Z=0;Z<U;Z++)V.bits===8?V.data[Z]=O=O+q[Z]<<24>>24:V.data[Z]=O=O+(q[2*Z]|q[2*Z+1]<<8)<<16>>16});let B=vI(b);y.push({name:E,type:M,samples:A,extra:S.length===B.length&&S.every((V,L)=>V===B[L])?null:S})}let g=4,p=[];if(e.left>=8&&e.str(4)==="XMT1"){let v=JSON.parse(new TextDecoder().decode(e.bytes(e.u32())));g=v.beat,p=v.sections;for(let[x,_,E,M]of v.samples){let b=y[x].samples[_];E!=null&&(b.file=E),M!=null&&(b.base=M)}}return{title:t,tempo:h,bpm:d,channels:a,beat:g,restart:o,linear:(u&1)===1,instruments:y,sections:p,order:f,patterns:m}}async function aE(n,e){await n.audioWorklet.addModule(new URL("music.player.js",e).href);let t=new Worker(new URL("music.worker.js",e),{type:"module"}),i=new MessageChannel,r=new AudioWorkletNode(n,"speedlazer-music",{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2]});t.postMessage({cmd:"start",rate:n.sampleRate,port:i.port1},[i.port1]),r.port.postMessage({port:i.port2},[i.port2]),t.onerror=g=>console.error("music worker:",g.message);let s=n.createGain();r.connect(s).connect(n.destination);let o=0,a=g=>{let p=performance.now();try{return g()}finally{o+=performance.now()-p}},c={order:0,row:0,time:0},l=[],u=new Map,h=new Map,d=new Map,f={lastForward:null,lastReversed:null,landed:[],faded:[],rang:[],errors:0},m=0;r.port.onmessage=t.onmessage=g=>a(()=>{let p=g.data;if(p.cmd==="pos"){c={order:p.order,row:p.row,time:p.time};for(let v of l)v({...c,song:p.song})}else p.cmd==="landed"?f.landed.push({order:p.order,at:p.at}):p.cmd==="faded"?f.faded.push(p.at):p.cmd==="rang"?f.rang.push(p.at):p.cmd==="loaded"?u.get(`load:${p.name}`)?.(p):p.cmd==="rendered"?u.get(`render:${p.id}`)?.(p):p.cmd==="error"&&(f.errors++,console.error("music:",p.message))});let y=(g,p,v=[])=>new Promise(x=>{u.set(g,_=>{u.delete(g),x(_)}),t.postMessage(p,v)});return{context:n,output:s,debug:f,get mainThreadMs(){return o},load:(g,p,v=0,x=[])=>a(()=>{let _=oE(new Uint8Array(p));h.set(g,new Map(_.sections.map(M=>[M.name,M.from]))),d.set(g,new Map(_.sections.map(M=>[M.name,{from:M.from,to:M.to}])));let E=p.slice(0);return y(`load:${g}`,{cmd:"load",name:g,bytes:E,beat:_.beat,ready:v,plan:x.map(M=>h.get(g).get(M))},[E]).then(()=>{})}),play:(g,p=0)=>a(()=>t.postMessage({cmd:"play",name:g,order:p})),jump:(g,p,v,{ring:x,then:_}={})=>a(()=>t.postMessage({cmd:"jump",order:g,quantize:p,name:v,ring:x,then:_&&{name:_.song,order:_.order,after:_.after}})),stop:()=>a(()=>t.postMessage({cmd:"stop"})),crossfade:(g,p,v)=>a(()=>t.postMessage({cmd:"crossfade",name:g,order:p,seconds:v})),playReversed:async(g,p,v)=>{let x=String(++m),_=await a(()=>y(`render:${x}`,{cmd:"render",id:x,name:g,from:p,to:v}));a(()=>{let E=n.createBuffer(2,Math.max(1,_.left.length),n.sampleRate);E.copyToChannel(_.left.slice().reverse(),0),E.copyToChannel(_.right.slice().reverse(),1),f.lastForward=_.left,f.lastReversed=E;let M=n.createBufferSource();M.buffer=E,M.connect(s),M.start()})},position:()=>c,onPosition:g=>{l.push(g)},sections:g=>h.get(g)??new Map,ranges:g=>d.get(g)??new Map}}Xt();var yI=12,_I={"player-shot":{level:.22},"hit-metal":{level:.16},"enemy-shot":{level:.5},splash:{level:.4},"boom-drone":{level:.21,own:!0,takes:4,small:!0},"boom-machine":{level:.28,own:!0,takes:4},"boom-mine":{level:.23,own:!0,takes:4},"boom-water":{level:.29,own:!0,takes:3},"boom-part":{level:.26,own:!0,takes:3,big:!0},"rocket-launch":{level:.18,own:!0,takes:4},catapult:{level:.29,own:!0,middle:!0,tell:!0},"mine-blink":{level:.5,tell:!0},"dash-warning":{level:.6,tell:!0},"player-hit":{level:.9,tell:!0},"radio-on":{level:.45},powerup:{level:.9,own:!0}},uE=["../sound/rocket-near-1.wav","../sound/rocket-near-2.wav"],du=n=>({..._I,...n.noises}),hE=(n,e)=>(e.takes?Array.from({length:e.takes},(t,i)=>`${n}-${i+1}`):[n]).map(t=>e.own?`../sound/${t}.wav`:`../../p2/content/sfx/${t}.wav`);function bI(n,{looks:e,sounds:t}){if(n.type==="signal")return t[n.kind]??[];if(n.type==="sound")return[n.kind];if(n.type==="playerHit")return["player-hit"];if(n.type==="shot")return[n.kind==="player"?"player-shot":"enemy-shot"];let i=e[n.kind]?.sound?.[n.type];return i?[i]:[]}function EI(n,e,t){let i=new Map,r=du(e),s=a=>!!r[a].tell;for(let a of n)for(let c of bI(a,e)){if(!r[c])throw new Error(`no sound "${c}"`);let l=i.get(c)??{n:0,x:0};i.set(c,{n:l.n+1,x:l.x+a.x})}let o=Math.max(0,yI-t);return[...i].sort(([a],[c])=>Number(s(c))-Number(s(a))||r[c].level-r[a].level).filter(([a])=>o-- >0||s(a)).map(([a,{n:c,x:l}])=>({sound:a,gain:r[a].level*Math.min(1.6,1+Math.log2(c)*.25),pan:r[a].middle?0:Math.max(-.7,Math.min(.7,(l/c/160-1)*.7))}))}var SI=15,MI=3,lE=15;function Tg(n,e){let t=du(n),i=new Map,r=0,s=[],o=-1/0;return{tick(a,c){return r++,s=s.filter(l=>r-l<SI),EI(a,n,c).flatMap(l=>{let u=t[l.sound],{gain:h}=l,d=0,f=0;if(u.small){if(s.length>=MI)return[];h*=.75**s.length,s.push(r)}if(u.big&&(r<o+lE&&(d=(o+lE-r)/60,h*=.63),o=r+d*60),u.takes){let m=i.get(l.sound)??u.takes;f=Math.floor(e()*(i.has(l.sound)?u.takes-1:u.takes)),f>=m&&f++,i.set(l.sound,f),h*=10**((e()*2-1)/20)}return[{...l,gain:h,wait:d,take:f,rate:u.takes?2**((e()*2-1)/12):1}]})}}}var wI=3,cE=.47;function dE(n,e,t){let i=[];for(let r=0;r<512;r++){let s=Ye(r);if(!n[s+0]||!t[e.enemyNames[n[s+2]]]?.whoosh||Math.abs(n[s+6]>>16)>=12)continue;let o=n[s+4]/65536,a=o-n[3]/65536,c=1/(1+(Math.hypot(a,(n[s+5]-n[4])/65536*.6)/85)**2);i.push({id:`${r}-${n[s+1]}`,near:c*cE,far:.35*Math.sqrt(c)*cE,pitch:a>0?.8+.55*c:1.35-.7*Math.min(1,-a/40),pan:Math.max(-.9,Math.min(.9,(o/160-1)*.9))})}return i.sort((r,s)=>s.near-r.near).slice(0,wI)}function fE(n,e){let t=!1,i=!1,r=!1,s=0,o=()=>t&&!i&&!e(),a=()=>{o()&&n.state!=="running"&&n.resume().catch(()=>{})};return{wake(){t=!0,a()},run:a,hold(c){i=c,c?n.suspend().catch(()=>{}):a()},hide(){n.suspend().catch(()=>{})},ready(){r=!0},missing(){return s=o()&&!(r&&n.state==="running")?s+1:0,s>=3}}}var Ag=.6,pE=.8;function Rg(n){let e=new URL("../dist/music/",document.baseURI).href,t=d=>Hd(`${e}${d}.xm`),{first:i,later:r}=w_(n),s=[...Object.entries(du(n)).map(([d,f])=>[d,hE(d,f)]),["flying",uE]].flatMap(([d,f])=>f.map((m,y)=>[d,y,Hd(m)])),o=i.map(d=>[d,t(d)]),a=["music.player.js","music.worker.js","libopenmpt.worklet.js"].map(d=>Hd(e+d)),c=Promise.allSettled([...a,...s.map(d=>d[2]),...o.map(d=>d[1])]),l=new Map,u=new Map,h=c;for(let d of r){let f=h.then(()=>t(d));f.then(m=>u.set(d,m),()=>{}),l.set(d,f),h=f.catch(()=>{})}return{base:e,song:t,noises:s,songs:o,later:r,ready:c,early:l,here:u}}function Cg(){let n=new AudioContext,e=fE(n,()=>document.hidden);addEventListener("keydown",e.wake);for(let t of["pointerdown","pointerup","touchend","click"])addEventListener(t,e.wake);return document.addEventListener("visibilitychange",()=>{document.hidden?e.hide():e.run()}),n.addEventListener("statechange",e.run),setInterval(()=>document.body.classList.toggle("no-sound",e.missing()),500),{ctx:n,...e}}async function mE(n,e,t=Rg(n),i=Cg()){let{ctx:r}=i,s=new Map,o=du(n),[a]=await Promise.all([aE(r,t.base),...t.noises.map(async([U,O,Z])=>{let C=s.get(U)??[];s.set(U,C);try{C[O]=await r.decodeAudioData((await Z).slice(0))}catch(N){console.warn(`no sound "${U}":`,N)}})]);for(let[U,O]of[...t.songs,...t.here])try{await a.load(U,await O,_0(n,U),b0(n,U))}catch(Z){console.warn(`no song "${U}" yet:`,Z),t.later.unshift(U)}let c=null;async function l(){for(let U of t.later)for(let O=1,Z=t.early.get(U)??t.song(U);!a.sections(U).size;O*=2,Z=t.song(U))try{await a.load(U,await Z,_0(n,U),b0(n,U)),c&&Oc(c).includes(U)&&L(c);break}catch(C){if(console.warn(`no song "${U}" yet:`,C),O>32)break;await new Promise(N=>setTimeout(N,O*1e3))}}function u(U,O){let Z=r.createConstantSource(),C=r.createBiquadFilter();return U.value=0,Z.offset.value=O,C.frequency.value=30,C.Q.value=-3,Z.connect(C).connect(U),Z.start(),Z}let h=u(a.output.gain,Ag).offset,d=r.createGain(),f=r.createDynamicsCompressor();d.gain.value=pE,d.connect(f).connect(r.destination),f.channelCountMode="explicit";let m=r.createConstantSource();m.offset.value=1e-5,m.connect(f),m.start();let y=r.createGain();y.connect(d);let g=u(y.gain,1).offset,p=!1,v=Z1(),x=()=>{p=document.body.classList.toggle("muted",!p),h.cancelScheduledValues(0),h.value=p?0:Ag,d.gain.value=p?0:pE};addEventListener("keydown",U=>{U.code==="KeyM"&&!U.repeat&&x()});function _(U){for(let[O,Z]of[[g,1],...p?[]:[[h,Ag]]])O.cancelScheduledValues(U),O.setTargetAtTime(Z*.45,U,.012),O.setTargetAtTime(Z,U+.35,.25)}function E(U,O,Z=0,{take:C,rate:N=1,wait:k=0}={}){let Y=s.get(U)??[],$=Y[C??Math.floor(Math.random()*Y.length)];if(!$||r.state!=="running")return;let z=r.createBufferSource(),K=r.createGain(),F=r.createStereoPanner(),{big:Q,tell:J}=o[U],X=r.currentTime+k;z.buffer=$,z.playbackRate.value=N,K.gain.value=O,F.pan.value=Z,z.connect(K).connect(F).connect(Q||J?d:y),v.add(z,U!=="player-shot"&&U!=="hit-metal"),z.start(X),Q&&_(X+.02)}let M=.1,b=new Map;function S(U){let O=r.currentTime+M,Z=s.get("flying");if(!(r.state!=="running"||!Z[0]||!Z[1])){for(let C of U){let N=b.get(C.id),k=(Y,$)=>{Y.cancelScheduledValues(O),Y.setTargetAtTime($,O,.02)};if(!N){let Y=r.createStereoPanner(),$=u(Y.pan,C.pan),z=Math.random()*2;Y.connect(d),N={p:$,loops:Z.map(K=>{let F=r.createBufferSource(),Q=r.createGain(),J=u(Q.gain,0);return F.buffer=K,F.loop=!0,F.playbackRate.value=C.pitch,F.connect(Q).connect(Y),F.start(O,z),{src:F,g:J}})},b.set(C.id,N)}k(N.p.offset,C.pan),N.loops.forEach(({src:Y,g:$},z)=>{k(Y.playbackRate,C.pitch),k($.offset,z?C.far:C.near),$.offset.setTargetAtTime(0,O+.2,.03)})}for(let[C,N]of b)if(!U.some(k=>k.id===C)){b.delete(C);for(let{src:k,g:Y}of N.loops)Y.offset.cancelScheduledValues(O),Y.offset.setTargetAtTime(0,O,.02),k.stop(O+.5),Y.stop(O+.6);N.p.stop(O+.6)}}}let R=Tg(n,Math.random),A=[],P=!1,B,V=null,L=U=>{if(V=U,c=Oc(U).some(k=>t.later.includes(k)&&!a.sections(k).size)?U:null,B||=l(),c)return;let O=(k,Y)=>{let $=a.ranges(k).get(Y);if(!$)throw new Error(`no section ${Y} in ${k}`);return $},{from:Z}=O(U.song,U.section),C=U.via?.song??U.song,N=U.via&&O(C,U.via.section);P?a.jump(N?.from??Z,U.quantize,C,{ring:U.ring,then:N&&{song:U.song,order:Z,after:N.to}}):a.play(U.song,Z),P=!0,A.push({section:U.section,at:r.currentTime})},q={music:a,ctx:r,cues:A,tick(U,O){navigator.getGamepads?.().some(C=>C?.buttons.some(N=>N.pressed))&&i.wake(),S(U[0]===O[0]?[]:dE(U,e,n.looks));let Z=U[0]===O[0]?null:Rs(U,e,n.music);Z&&(Z.song!==V?.song||Z.section!==V.section)&&L(Z)}};return i.ready(),{audio:q,go:L,play:E,mute:x,reset(){V=null,v.stop(),S([]),R=Tg(n,Math.random)},radio:()=>E("radio-on",.45),events(U){for(let O of R.tick(U,v.busy))E(O.sound,O.gain,O.pan,O)}}}ut();ut();Zr();function gE(n){let e=new Map,t=new Map,i=n.clone();return xE(n,i,function(r,s){e.set(s,r),t.set(r,s)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,o=e.get(r),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),i}function xE(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)xE(n.children[i],e.children[i],t)}var Zf=class extends gr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ug(t)}),this.register(function(t){return new Fg(t)}),this.register(function(t){return new Bg(t)}),this.register(function(t){return new Yg(t)}),this.register(function(t){return new $g(t)}),this.register(function(t){return new Kg(t)}),this.register(function(t){return new Hg(t)}),this.register(function(t){return new zg(t)}),this.register(function(t){return new Gg(t)}),this.register(function(t){return new Vg(t)}),this.register(function(t){return new Og(t)}),this.register(function(t){return new Wg(t)}),this.register(function(t){return new kg(t)}),this.register(function(t){return new qg(t)}),this.register(function(t){return new Xg(t)}),this.register(function(t){return new Ng(t)}),this.register(function(t){return new jf(t,_t.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new jf(t,_t.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Zg(t)})}load(e,t,i,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Yr.extractUrlBase(e);o=Yr.resolveURL(l,this.path)}else o=Yr.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Aa(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===EE){try{o[_t.KHR_BINARY_GLTF]=new jg(e)}catch(h){r&&r(h);return}s=JSON.parse(o[_t.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new rx(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(h){case _t.KHR_MATERIALS_UNLIT:o[h]=new Dg;break;case _t.KHR_DRACO_MESH_COMPRESSION:o[h]=new Jg(s,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:o[h]=new Qg;break;case _t.KHR_MESH_QUANTIZATION:o[h]=new ex;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}};function TI(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function tn(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ng=class{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,u=new Ee(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],rn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new yc(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new vc(u),l.distance=h;break;case"spot":l=new xc(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),wr(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},Dg=class{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return qn}extendParams(e,t,i){let r=[];e.color=new Ee(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],rn),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,Mn))}return Promise.all(r)}},Og=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Ug=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return tn(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new me(s,s)}return Promise.all(r)}},Fg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return tn(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(r)}},Bg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},kg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return tn(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}},Hg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){return tn(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],rn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Mn)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}},zg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(r)}},Gg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){return tn(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let s=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(s[0],s[1],s[2],rn),Promise.all(r)}},Vg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Wg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let s=i.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(s[0],s[1],s[2],rn),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Mn)),Promise.all(r)}},Xg=class{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){return tn(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(r)}},qg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return tn(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}},Yg=class{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},$g=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},Kg=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},jf=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=r.byteOffset||0,l=r.byteLength||0,u=r.count,h=r.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,r.mode,r.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,r.mode,r.filter),f})})}else return null}},Zg=class{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let l of r.primitives)if(l.mode!==Xi.TRIANGLES&&l.mode!==Xi.TRIANGLE_STRIP&&l.mode!==Xi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let m of h){let y=new Ue,g=new D,p=new Xn,v=new D(1,1,1),x=new Ut(m.geometry,m.material,d);for(let E=0;E<d;E++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,E),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,E),c.SCALE&&v.fromBufferAttribute(c.SCALE,E),x.setMatrixAt(E,y.compose(g,p,v));let _=null;for(let E in c)if(E==="_COLOR_0"){let M=c[E];x.instanceColor=new sn(M.array,M.itemSize,M.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(_===null){let b=x.geometry;_=new bt,_.name=b.name;for(let S in b.attributes)_.setAttribute(S,b.attributes[S]);for(let S in b.morphAttributes)_.morphAttributes[S]=b.morphAttributes[S];b.index!==null&&_.setIndex(b.index),_.morphTargetsRelative=b.morphTargetsRelative;for(let S of b.groups)_.addGroup(S.start,S.count,S.materialIndex);b.boundingBox!==null&&(_.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(_.boundingSphere=b.boundingSphere.clone()),_.drawRange.start=b.drawRange.start,_.drawRange.count=b.drawRange.count,_.userData=Object.assign({},b.userData),x.geometry=_}let M=c[E];_.setAttribute(E,new sn(M.array,M.itemSize,M.normalized))}en.prototype.copy.call(x,m),this.parser.assignFinalMaterial(x),f.push(x)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},EE="glTF",fu=12,vE={JSON:1313821514,BIN:5130562},jg=class{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,fu),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==EE)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-fu,s=new DataView(e,fu),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===vE.JSON){let l=new Uint8Array(e,fu+o,a);this.content=i.decode(l)}else if(c===vE.BIN){let l=fu+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Jg=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=nx[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=nx[u]||u.toLowerCase();if(o[u]!==void 0){let d=i.accessors[e.attributes[u]],f=sl[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,d){r.decodeDracoFile(u,function(f){for(let m in f.attributes){let y=f.attributes[m],g=c[m];g!==void 0&&(y.normalized=g)}h(f)},a,l,rn,d)})})}},Qg=class{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ex=class{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}},Jf=class extends mr{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=i[s+o];return t}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=r-t,h=(i-t)/u,d=h*h,f=d*h,m=e*l,y=m-l,g=-2*f+3*d,p=f-d,v=1-g,x=p-d+h;for(let _=0;_!==a;_++){let E=o[y+_+a],M=o[y+_+c]*u,b=o[m+_+a],S=o[m+_]*u;s[_]=v*E+x*M+g*b+p*S}return s}},AI=new Xn,tx=class extends Jf{interpolate_(e,t,i,r){let s=super.interpolate_(e,t,i,r);return AI.fromArray(s).normalize().toArray(s),s}},Xi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},sl={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yE={9728:Jt,9729:Qt,9984:Wh,9985:Na,9986:_o,9987:Yn},_E={33071:ki,33648:da,10497:zi},Ig={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},nx={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},RI={CUBICSPLINE:void 0,LINEAR:oo,STEP:so},Pg={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function CI(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new go({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:xr})),n.DefaultMaterial}function Oo(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function wr(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function II(n,e,t){let i=!1,r=!1,s=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(i){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(d)}if(r){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(d)}if(s){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return i&&(n.morphAttributes.position=u),r&&(n.morphAttributes.normal=h),s&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function PI(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function LI(n){let e,t=n.extensions&&n.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Lg(t.attributes):e=n.indices+":"+Lg(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+Lg(n.targets[i]);return e}function Lg(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function ix(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function NI(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var DI=new Ue,rx=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new TI,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);r=i&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&o<98?(this.textureLoader=new qr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new _c(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Aa(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return Oo(s,a,r),wr(a,r),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())s(u,a.children[l])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){i.load(Yr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Ig[r.type],a=sl[r.componentType],c=r.normalized===!0,l=new a(r.count*o);return Promise.resolve(new fn(l,o,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=Ig[r.type],l=sl[r.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=r.byteOffset||0,f=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,m=r.normalized===!0,y,g;if(f&&f!==h){let p=Math.floor(d/f),v="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,x=t.cache.get(v);x||(y=new l(a,p*f,r.count*f/u),x=new co(y,f/u),t.cache.add(v,x)),g=new bs(x,c,d%f/u,m)}else a===null?y=new l(r.count*c):y=new l(a,d,r.count*c),g=new fn(y,c,m);if(r.sparse!==void 0){let p=Ig.SCALAR,v=sl[r.sparse.indices.componentType],x=r.sparse.indices.byteOffset||0,_=r.sparse.values.byteOffset||0,E=new v(o[1],x,r.sparse.count*p),M=new l(o[2],_,r.sparse.count*c);a!==null&&(g=new fn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,S=E.length;b<S;b++){let R=E[b];if(g.setX(R,M[b*c]),c>=2&&g.setY(R,M[b*c+1]),c>=3&&g.setZ(R,M[b*c+2]),c>=4&&g.setW(R,M[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,i){let r=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return u.magFilter=yE[d.magFilter]||Qt,u.minFilter=yE[d.minFilter]||Yn,u.wrapS=_E[d.wrapS]||zi,u.wrapT=_E[d.wrapT]||zi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Jt&&u.minFilter!==Qt,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=r.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=i.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,m){t.parse(d,f,m)})});else{if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(d){return new Promise(function(f,m){let y=f;t.isImageBitmapLoader===!0&&(y=function(g){let p=new _n(g);p.needsUpdate=!0,f(p)}),t.load(Yr.resolveURL(d,s.path),y,void 0,m)})})}let h=u.then(function(d){return l===!0&&a.revokeObjectURL(c),wr(d,o),d.userData.mimeType=o.mimeType||NI(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,i,r){let s=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),s.extensions[_t.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new ya,ui.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new va,ui.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(r||s||o){let a="ClonedMaterial:"+i.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return go}loadMaterial(e){let t=this,i=this.json,r=this.extensions,s=i.materials[e],o,a={},c=s.extensions||{},l=[];if(c[_t.KHR_MATERIALS_UNLIT]){let h=r[_t.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new Ee(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],rn),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Mn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Dt);let u=s.alphaMode||Pg.OPAQUE;if(u===Pg.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Pg.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==qn&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new me(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==qn&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==qn){let h=s.emissiveFactor;a.emissive=new Ee().setRGB(h[0],h[1],h[2],rn)}return s.emissiveTexture!==void 0&&o!==qn&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Mn)),Promise.all(l).then(function(){let h=new o(a);return s.name&&(h.name=s.name),wr(h,s),t.associations.set(h,{materials:e}),s.extensions&&Oo(r,h,s),h})}createUniqueName(e){let t=Gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function s(a){return i[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return bE(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=LI(l),h=r[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=bE(new bt,l,t),l.mode===Xi.TRIANGLE_STRIP?d=d.then(f=>L0(f,Cc)):l.mode===Xi.TRIANGLE_FAN&&(d=d.then(f=>L0(f,Oa))),r[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,r=this.extensions,s=i.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?CI(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,m=u.length;f<m;f++){let y=u[f],g=o[f],p,v=l[f];if(g.mode===Xi.TRIANGLES||g.mode===Xi.TRIANGLE_STRIP||g.mode===Xi.TRIANGLE_FAN||g.mode===void 0){let x=s.isSkinnedMesh===!0,_=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");x&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=x&&_?new Kl(y,v):new Fe(y,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===Xi.LINES)p=new jl(y,v);else if(g.mode===Xi.LINE_STRIP)p=new ho(y,v);else if(g.mode===Xi.LINE_LOOP)p=new Jl(y,v);else if(g.mode===Xi.POINTS)p=new Ql(y,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&PI(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),wr(p,s),g.extensions&&Oo(r,p,g),t.assignFinalMaterial(p),h.push(p)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return s.extensions&&Oo(r,h[0],s),h[0];let d=new $e;s.extensions&&Oo(r,d,s),t.associations.set(d,{meshes:e});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new dn(kn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Ai(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),wr(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let s=r.pop(),o=r,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let d=new Ue;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Zl(a,c)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=r.channels.length;h<d;h++){let f=r.channels[h],m=r.samplers[f.sampler],y=f.target,g=y.node,p=r.parameters!==void 0?r.parameters[m.input]:m.input,v=r.parameters!==void 0?r.parameters[m.output]:m.output;y.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(m),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],m=h[2],y=h[3],g=h[4],p=[];for(let x=0,_=d.length;x<_;x++){let E=d[x],M=f[x],b=m[x],S=y[x],R=g[x];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let A=i._createAnimationTracks(E,M,b,S,R);if(A)for(let P=0;P<A.length;P++)p.push(A[P])}let v=new mc(s,void 0,p);return wr(v,r),v})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){let o=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),o=[],a=r.children||[];for(let l=0,u=a.length;l<u;l++)o.push(i.getDependency("node",a[l]));let c=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,DI)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,m=h[0];u.pivot=new D().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(s.isBone===!0?u=new xa:l.length>1?u=new $e:l.length===1?u=l[0]:u=new en,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(s.name&&(u.userData.name=s.name,u.name=o),wr(u,s),s.extensions&&Oo(i,u,s),s.matrix!==void 0){let h=new Ue;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,s=new $e;i.name&&(s.name=r.createUniqueName(i.name)),wr(s,i),i.extensions&&Oo(t,s,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(r.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++){let d=c[u];d.parent!==null?s.add(gE(d)):s.add(d)}let l=u=>{let h=new Map;for(let[d,f]of r.associations)(d instanceof ui||d instanceof _n)&&h.set(d,f);return u.traverse(d=>{let f=r.associations.get(d);f!=null&&h.set(d,f)}),h};return r.associations=l(s),s})}_createAnimationTracks(e,t,i,r,s){let o=[],a=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Gs[s.path]===Gs.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(Gs[s.path]){case Gs.weights:u=Vr;break;case Gs.rotation:u=Wr;break;case Gs.translation:case Gs.scale:u=Ms;break;default:i.itemSize===1?u=Vr:u=Ms;break}let h=r.interpolation!==void 0?RI[r.interpolation]:oo,d=this._getArrayFromAccessor(i);for(let f=0,m=c.length;f<m;f++){let y=new u(c[f]+"."+Gs[s.path],t.array,d,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=ix(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof Wr?tx:Jf;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function OI(n,e,t){let i=e.attributes,r=new ti;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),a.normalized){let u=ix(sl[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new D,c=new D;for(let l=0,u=s.length;l<u;l++){let h=s[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let y=ix(sl[d.componentType]);c.multiplyScalar(y)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}n.boundingBox=r;let o=new ci;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=o}function bE(n,e,t){let i=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(let o in i){let a=nx[o]||o.toLowerCase();a in n.attributes||r.push(s(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});r.push(o)}return yt.workingColorSpace!==rn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${yt.workingColorSpace}" not supported.`),wr(n,e),OI(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?II(n,e.targets,t):n})}Xt();ut();ut();var Qf={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new me(1/1024,1/512)}},vertexShader:`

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

		}`};function SE(n){let e=new me,t=new _a(1,1),i=new Ce({uniforms:Id.clone(Qf.uniforms),vertexShader:Qf.vertexShader,fragmentShader:Qf.fragmentShader,depthTest:!1,depthWrite:!1}),r=new ir().add(new Fe(new Qe(2,2),i)),s=new Ai(-1,1,1,-1,0,1);return r.children[0].frustumCulled=!1,()=>{n.getDrawingBufferSize(e),(t.image.width!==e.x||t.image.height!==e.y)&&(t.dispose(),t=new _a(e.x,e.y),t.minFilter=t.magFilter=Qt,i.uniforms.tDiffuse.value=t,i.uniforms.resolution.value.set(1/e.x,1/e.y)),n.copyFramebufferToTexture(t),n.render(r,s)}}Ha();Gd();var ME=4;function wE(n,e,t,i,r=0){if(t.some(o=>i[o]?.narrow))return 0;let s=n*.88+r;for(let o of e)o.type==="blast"&&o.value>=16&&(s+=1.2),(o.type==="playerHit"||o.type==="splash"&&(i[o.kind]?.splash??0)>=40)&&(s=ME);return Math.min(ME,s)}ut();Xt();ut();Zr();var TE="uniform vec3 hazeColor; uniform float haze; uniform float opacity;";var FI=n=>new Ce({transparent:!0,side:pn,uniforms:{opacity:{value:1},haze:{value:0},hazeColor:{value:new Ee(15981784)}},vertexShader:`void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position + normal * ${n.toFixed(3)}, 1.0); }`,fragmentShader:`${TE} void main() { gl_FragColor = vec4(mix(vec3(0.02, 0.01, 0.03), hazeColor, haze), opacity); }`});function AE(n,e){let t=[],i=[],r=null;n.updateMatrixWorld(!0),n.traverse(u=>{if(!(u instanceof Fe))return;let h=u.material,d=u.geometry.clone().applyMatrix4(u.matrixWorld),f=d.attributes.position.count,m=h.color.clone().convertLinearToSRGB();h.map&&(r=h.map);let y=h.map?1:h.name.startsWith("glow")?2:0,g=new bt().setIndex(d.index);if(g.setAttribute("position",d.attributes.position),g.setAttribute("normal",d.attributes.normal),g.setAttribute("uv",d.attributes.uv??new fn(new Float32Array(f*2),2)),g.setAttribute("paint",new fn(new Float32Array(f*4).map((x,_)=>[m.r,m.g,m.b,y][_%4]),4)),t.push(g),y===2)return;let p=new bt().setIndex(d.index);p.setAttribute("position",d.attributes.position);let v=jd(p,.001);v.computeVertexNormals(),i.push(v)});let s=jn(t),o=jn(i);s.computeBoundingBox();let a=e/(s.boundingBox.max.x-s.boundingBox.min.x);s.scale(a,a,a),o.scale(a,a,a);let c=r;c.colorSpace=kt,c.anisotropy=8,c.needsUpdate=!0;let l=new Ce({transparent:!0,uniforms:{map:{value:c},opacity:{value:1},haze:{value:0},hazeColor:{value:new Ee(15981784)}},vertexShader:"attribute vec4 paint; varying vec4 vC; varying vec2 vUv; varying vec3 vN; void main() { vC = paint; vUv = uv; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`${TE} uniform sampler2D map; varying vec4 vC; varying vec2 vUv; varying vec3 vN;
      void main() {
        float l = dot(normalize(vN), normalize(vec3(0.25, 0.85, 0.45)));
        float tone = 0.62 + 0.3 * smoothstep(-0.25, 0.05, l) + 0.16 * smoothstep(0.45, 0.6, l) + 0.2 * smoothstep(0.93, 0.97, l);
        vec3 drawn = texture2D(map, vUv).rgb * (0.86 + 0.16 * smoothstep(-0.3, 0.2, l));
        vec3 c = vC.a > 1.5 ? vC.rgb : vC.a > 0.5 ? drawn : vC.rgb * tone;
        gl_FragColor = vec4(mix(c, hazeColor, haze), opacity);
      }`});return{body:new Fe(s,l),line:new Fe(o,FI(e*.0065))}}Gd();ln();ut();Zr();ln();var RE=12;function CE(){let n=(o,a)=>o.setAttribute("up",new Ge(new Array(o.attributes.position.count).fill(a),1)),e=jn([n(new Qe(3.4,3.2).rotateX(-Math.PI/2).translate(.5,.3,0),0),n(new Qe(2.5,4.4).translate(.12,1.6,1.02),1)]),t={value:0},i=new Ut(e,new Ce({transparent:!0,depthWrite:!1,uniforms:{...pt(),moved:t},vertexShader:`attribute float up; uniform float moved; varying vec3 vP, vC; varying float vUp, vX, vThere; void main() { vP = position; vec4 mid = instanceMatrix[3]; vThere = instanceMatrix[1].y * smoothstep(-164.0, -121.0, mid.x + instanceMatrix[0].x) * smoothstep(166.0, 156.0, mid.x - instanceMatrix[0].x); 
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
      }`}),RE);i.setColorAt(0,new Ee(1,1,1)),i.frustumCulled=!1,i.renderOrder=1,i.count=0;let r=new Ue,s=0;return{object:i,start(){s=0},put(o,a,c,l,u,h,d){s<RE&&h>0&&(i.setMatrixAt(s,r.makeScale(l,h,u).setPosition(o,a,c)),i.setColorAt(s++,d))},done(o){t.value=o,i.count=s,i.visible=s>0,i.instanceMatrix.needsUpdate=i.instanceColor.needsUpdate=!0}}}bn();ut();var Uo=40,IE=30,sx=[[.75,4.6,1,.33,[1,.8,.45],[.9,.2,.16]],[-.1,2.9,.8,.8,[1,.97,.62],[1,.84,.36]]],BI=17,kI=2.5,HI=n=>{let e=Math.max(-1,Math.min(1,n/kI));return BI*(1+(e>0?.5:.45)*e)};function PE(){let n=Uo*sx.length,e=new ii().copy(new Qe(1,1)),t=new sn(new Float32Array(n*4),4).setUsage(Kr),i=new Float32Array(n*4);for(let c=0;c<n;c++){let l=c%Uo/Uo,u=l**.8,[,,,h,d,f]=sx[Math.floor(c/Uo)];i.set([...d.map((m,y)=>m+(f[y]-m)*u),h*(1-l)**1.2],c*4)}e.setAttribute("place",t).setAttribute("hue",new sn(i,4)),e.instanceCount=n;let r=new Fe(e,new Ce({transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 place, hue; varying vec2 p; varying vec4 c; void main() { p = position.xy * 2.0; c = hue; vec4 v = viewMatrix * vec4(place.xyz, 1.0); v.xy += position.xy * place.w; gl_Position = projectionMatrix * v; }",fragmentShader:"varying vec2 p; varying vec4 c; void main() { float a = max(0.0, 1.0 - dot(p, p)); gl_FragColor = vec4(c.rgb, c.a * a); }"}));r.frustumCulled=!1,r.renderOrder=8;let s=[],o=0,a=0;return{object:r,reset(){s.length=o=a=0},tick(c,l){a=o,o+=(c-o)*.14,s.unshift(l),s.length=Math.min(s.length,IE+3)},render(c,l,u,h,d=1){let f=HI(a+(o-a)*u)*d*(1+.05*Math.sin(h*1.7)+.04*Math.sin(h*2.9));sx.forEach(([m,y,g],p)=>{for(let v=0;v<Uo;v++){let x=v/Uo,_=x*IE*g+1-u,E=Math.floor(_),M=s[Math.min(E,s.length-1)]??l,b=s[Math.min(E+1,s.length-1)]??l;t.setXYZW(p*Uo+v,c.x-x*f*g,c.y+m*(1-.5*x)+(M+(b-M)*(_-E)-l)*.22*x,c.z,y*(1-x)+.5)}}),t.needsUpdate=!0}}}var qi=n=>n/65536,zI=new D(26,9,1).multiplyScalar(1+.6*an.fire.halo**2),GI=new D(17,17,1),VI=n=>new Ce({uniforms:{map:n,...pt()},vertexShader:"attribute vec4 paint; varying vec4 vC; varying vec2 vUv; varying vec3 vN, vW, vO, vOn; void main() { vC = paint; vUv = uv; vO = position; vOn = normal; vN = mat3(modelMatrix) * normal; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform sampler2D map; varying vec4 vC; varying vec2 vUv; varying vec3 vN, vW, vO, vOn; ${tf}
    void main() { vec3 c = vC.a > 1.5 ? vC.rgb : metal(vC.a > 0.5 ? texture2D(map, vUv).rgb : vC.rgb, normalize(vN), vW, vO, vOn, vec3(1.08), 0.0, 0.0); gl_FragColor = vec4(c, 1.0); }`});function LE(n,e,t,{shapes:i,characters:r,aside:s=a=>a,edge:o=()=>!1}){let a=new $e,c=Object.values(i).map(C=>C.shape),l=Object.values(r);for(let C of c)C.draw();for(let C of[...c,...l])a.add(C.object);let u=new $e,h=AE(t,24);u.add(new Fe(h.body.geometry,VI(h.body.material.uniforms.map))),a.add(u);let d=PE(),f=new D,m=new D,{position:y,paint:g}=h.body.geometry.attributes,p=new ti;for(let C=0;C<y.count;C++)g.getW(C)===2&&p.expandByPoint(m.fromBufferAttribute(y,C));p.getCenter(f),a.add(d.object);let v=[{ours:!0,size:[5.4,1.25,1.25],hex:2071784,z:0},{ours:!0,size:[4.6,.75,.75],hex:16056319,z:1.5},{ours:!1,size:[3.4,3.4,3.4],hex:16734751,z:-2},{ours:!1,size:[2.5,2.5,2.5],hex:16765503,z:3},{ours:!1,size:[1.2,1.2,1.2],hex:16777215,z:6}].map(C=>{let N=new Ut(new hi(1,12,8).scale(C.size[0],C.size[1],C.size[2]),new qn({color:Pt(C.hex)}),2048);return N.frustumCulled=!1,N.userData.thin=!0,a.add(N),{...C,mesh:N,n:0}}),x=new Ut(new Qe(1,1),new Ce({transparent:!0,depthWrite:!1,blending:ri,blendSrc:fi,blendDst:Ri,vertexShader:"varying vec2 p; varying vec3 c; void main() { p = position.xy * 2.0; c = instanceColor; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 p; varying vec3 c; void main() { float a = max(0.0, 1.0 - length(p)); a *= a * ${an.fire.halo.toFixed(2)}; gl_FragColor = vec4(c * a, step(c.r, c.b) * min(1.0, a * 0.9)); }`}),2056),_=new Ee,E=new Ee(1.5,.6,.16),M=new Ee(3,2.5,1.7),b=new Ee(.2,.68,1.05),S=new Ee(1,.42,.1),R=new Ut(new Qe(19,19),new Ce({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p; void main() { p = position.xy / 9.5; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 p; void main() { gl_FragColor = vec4(0.05, 0.03, 0.035, 0.85 * smoothstep(1.0, 0.35, length(p))); }"}),2048);R.frustumCulled=!1,R.count=0,R.renderOrder=8,a.add(R),x.setColorAt(0,b),x.frustumCulled=!1,x.count=0,x.renderOrder=9,a.add(x);let A=new Ut(new sc(1,24).rotateX(-Math.PI/2).scale(8,1,15),new Ce({transparent:!0,depthWrite:!1,blending:ri,blendEquation:Hh,vertexShader:"varying vec2 q; void main() { q = position.xz / vec2(8.0, 15.0); gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position * vec3(1.25, 1.0, 1.25), 1.0); }",fragmentShader:"varying vec2 q; void main() { gl_FragColor = vec4(mix(vec3(0.6, 0.75, 1.0), vec3(0.06, 0.18, 0.34), smoothstep(1.0, 0.25, length(q))), 1.0); }"}),64);A.frustumCulled=!1,A.renderOrder=8,a.add(A);let P=CE();a.add(P.object);let B=n.enemyNames.map(C=>e[C]),V=new Ue,L=new Ue,q=0,U=0,O=new Float32Array(512),Z=new Float32Array(512);return{object:a,reset(){q=U=0,O.fill(0),Z.fill(0),d.reset();for(let C of l)C.reset()},prepare(){for(let C of c)C.start(),C.put(V.makeTranslation(0,0,0)),C.done();for(let C of v)C.mesh.count=1,C.mesh.visible=!0;A.count=x.count=R.count=1,P.object.count=1;for(let C of l)C.object.visible=!0},tick(C,N){U=q,Z.set(O);for(let Y=0;Y<512;Y++){let $=Ye(Y);C[$+0]&&N[$+0]&&C[$+1]===N[$+1]?O[Y]+=(qi(N[$+5]-C[$+5])-O[Y])*.14:O[Y]=Z[Y]=0}for(let[Y,$]of Object.entries(r)){let z=-1;for(let K=0;K<512;K++)N[Ye(K)+0]&&B[N[Ye(K)+2]]?.model===Y&&(z=Ye(K));$.tick(C,N,z)}let k=qi(N[4]-C[4]);d.tick(qi(N[3]-C[3]),90-qi(N[4])),q+=(Math.max(-1,Math.min(1,k/2))-q)*.16},render(C,N,k,Y,$=1){let z=N[0]+k,K=U+(q-U)*k,F=(se,j,ue)=>ue?qi(C[se+j])+(qi(N[se+j])-qi(C[se+j]))*k:qi(N[se+j]);for(let se of c)se.start();for(let se of l)se.object.visible=!1;let Q=0;P.start();for(let se=0;se<512;se++){let j=Ye(se);if(!N[j+0])continue;let ue=!!C[j+0]&&C[j+1]===N[j+1],he=N[j+2],{model:ve,dives:xe,wake:We}=B[he],Le=-F(j,6,ue),et=s(F(j,4,ue)-160,Le),it=90-F(j,5,ue),St=Math.min(1,N[j+21]/4),G=N[j+23];if(ve===null)continue;let $t=r[ve];if($t){$t.object.visible=!0,$t.render({x:et,y:it,z:Le,tick:z,alpha:k,health:N[j+3]/n.enemies[he*4],flash:St,charge:G});continue}let st=i[ve];if(!st)throw new Error(`the scene has no "${ve}"`);let Ft=ue?qi(N[j+4]-C[j+4]):0,we=ue?qi(N[j+5]-C[j+5]):0;if(xe&&90-it>mn&&Q<64){let je=zd(et+160,90-it);A.setMatrixAt(Q++,V.makeTranslation(je.x-160,90-je.y+.4,-je.z))}let Vt={vx:Ft,vy:we,dive:Z[se]+(O[se]-Z[se])*k,dx:qi(N[3]-N[j+4]),dy:qi(N[4]-N[j+5]),y:it,tick:z,e:se,barrel:N[j+22]/512*Math.PI,health:N[j+3]/n.enemies[he*4]};V.makeRotationZ(st.roll?.(Vt)??0),st.turn&&V.multiply(L.makeRotationY(st.turn(Vt)));let Ke=G>0?Math.sin(z*(G<24?1.3:.6))>0?1:.25:0;st.shape.put(V.setPosition(et,it,Le),St,Ke,st.aim?.(Vt)),We&&P.put(et,90-mn,Le-(We[2]??0),We[0],We[1],Math.min(1,(mn+4-(90-it))/6),st.shape.light)}for(let se of c)se.done();P.done(Y),A.count=Q,A.visible=Q>0,A.instanceMatrix.needsUpdate=!0;let J={x:F(0,3,!0)-160,y:90-F(0,4,!0)},X=0,_e=0,ie=!1;for(let se of v)se.n=0;for(let se=0;se<2048;se++){let j=cn(se);if(!N[j+0])continue;let ue=!!C[j+0],he=N[j+1]===1,ve=F(j,2,ue)-160,xe=90-F(j,3,ue),We=-F(j,4,ue),Le=he&&ue?Math.atan2(C[j+3]-N[j+3],N[j+2]-C[j+2]):0;x.setMatrixAt(X,V.makeRotationZ(Le).scale(he?zI:GI).setPosition(ve-(he?3:0),xe,We-3)),x.setColorAt(X++,he?b:S),!he&&o()&&R.setMatrixAt(_e++,V.makeTranslation(ve,xe,We-5)),ie||=he&&ve-J.x<30;for(let et of v)et.ours===he&&et.mesh.setMatrixAt(et.n++,V.makeRotationZ(Le).setPosition(ve,xe,We+et.z))}for(let se of v)se.mesh.count=se.n,se.mesh.visible=se.n>0,se.mesh.instanceMatrix.needsUpdate=!0;for(let se of ob(z-1,Y))for(let[j,ue]of[[74,E],[30,M]])X<x.instanceMatrix.count&&(x.setMatrixAt(X,V.makeScale(j*se.force*(1.3-.5*se.left),j*se.force*(1.3-.5*se.left),1).setPosition(se.x,se.y,se.z)),x.setColorAt(X++,_.copy(ue).multiplyScalar(se.left)));R.count=_e,R.visible=_e>0,R.instanceMatrix.needsUpdate=!0,x.count=X,x.visible=X>0,x.instanceMatrix.needsUpdate=x.instanceColor.needsUpdate=!0,sb(z-1,Y,{on:ie,...J}),u.position.set(J.x,J.y,0),u.rotation.set(K*.55,0,-K*.1);let fe=N[6]===0||Math.floor(N[0]/4)%2===0;for(let se of u.children)se.layers[fe?"enable":"disable"](0);u.updateMatrixWorld(),d.render(m.copy(f).applyMatrix4(u.matrixWorld),J.y,k,z,$)}}}function NE(n){let e=n.getExtension("EXT_disjoint_timer_query_webgl2"),t=[],i=[],r=s=>{let o=[...i].sort((a,c)=>a-c);return o.length?o[Math.min(o.length-1,Math.floor(o.length*s))].toFixed(1):"-"};return{time(s){if(!e)return s();for(;t.length&&n.getQueryParameter(t[0],n.QUERY_RESULT_AVAILABLE);)i.push(n.getQueryParameter(t[0],n.QUERY_RESULT)/1e6),n.deleteQuery(t.shift());let o=n.createQuery();n.beginQuery(e.TIME_ELAPSED_EXT,o),s(),n.endQuery(e.TIME_ELAPSED_EXT),t.push(o)},clear(){i=[]},median:()=>r(.5),p99:()=>r(.99),name(){let s=n.getExtension("WEBGL_debug_renderer_info");return s?String(n.getParameter(s.UNMASKED_RENDERER_WEBGL)):"?"}}}W0();ut();Ha();ln();ln();var DE=`
  uniform vec3 day; ${Xa}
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
  }`;function ox(n,e=2e4){let t=N_(e),i=t.FIELDS,r=new bc(t.data,i).setUsage(Kr),s=new ii;s.setAttribute("position",new Ge([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),s.setIndex([0,1,2,0,2,3]),["a","b","c","d","e","f"].forEach((l,u)=>s.setAttribute(l,new bs(r,4,u*4))),s.instanceCount=0,n.colorSpace=kt,n.generateMipmaps=!0,n.minFilter=Yn;let o=new Ce({transparent:!0,depthWrite:!1,depthTest:!0,blending:ri,blendSrc:fi,blendDst:Ri,uniforms:{...pt(),sheet:{value:n},now:{value:0},moved:{value:0}},vertexShader:`
      attribute vec4 a, b, c, d, e, f; uniform float now, moved; varying vec2 vUv; varying vec4 vC; varying float vGlow, vRag, vOwn; varying vec2 vSoft; varying vec4 vWater; varying float vOwnW;
      void main() {
        float age = now - a.w, k = age / max(c.x, 1.0);
        if (c.x < 0.5 || k < 0.0 || k >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; } 
        float dist = b.z > 0.0 ? (1.0 - exp(-b.z * age)) / b.z : age, size = mix(c.y, c.z, 1.0 - (1.0 - k) * (1.0 - k)) * mix(1.0, ${an.fire.size.toFixed(2)}, step(0.4, d.w));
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
      uniform sampler2D sheet, grain; varying vec2 vUv; varying vec4 vC; varying float vGlow, vRag, vOwn; varying vec2 vSoft; varying vec4 vWater; varying float vOwnW; ${DE}
      void main() {
        if (vWater.w > 0.0) { vec4 s = splash(vWater.xy, vWater.z, vWater.w, vOwnW) * vec4(vC.rgb, 1.0); s.a *= vC.a; gl_FragColor = vec4(s.rgb * s.a, s.a); return; }
        if (vSoft.x < 5.0) { float a = max(0.0, 1.0 - dot(vSoft, vSoft)) * vC.a; gl_FragColor = vec4(vC.rgb * a, a * (1.0 - vGlow)); return; }
        float t = texture2D(sheet, vUv).r * (1.0 + vRag * (texture2D(grain, vUv * 1.3 + vOwn).r * 5.0 - 2.7)), solid = smoothstep(0.05, 0.62, t) * vC.a;
        float hot = step(0.4, vGlow) * vC.a; vec3 c = vC.rgb * mix(0.5, 1.25, t); 
        c = mix(c, vec3(1.25, 1.1, 0.8), smoothstep(0.45, 0.95, t * (0.5 + hot * 0.7)) * ${an.fire.hot.toFixed(2)} * hot);
        gl_FragColor = vec4(c * solid, solid * (1.0 - vGlow));
      }`}),a=new Fe(s,o);a.frustumCulled=!1,a.renderOrder=10;let c=0;return{object:a,add(l){for(let u of l)t.add(u)},prepare(){s.instanceCount=1},update(l,u){let{head:h,count:d}=t;h!==c&&(r.clearUpdateRanges(),h>c?r.addUpdateRange(c*i,(h-c)*i):(r.addUpdateRange(c*i,(e-c)*i),h&&r.addUpdateRange(0,h*i)),r.needsUpdate=!0,c=h),s.instanceCount=d,o.uniforms.now.value=l,o.uniforms.moved.value=u},clear(){t.clear(),c=0,r.clearUpdateRanges(),r.needsUpdate=!0,s.instanceCount=0}}}ut();var WI=540,OE=400,XI=700;function UE(n,e=0){if(e>1&&n/e>=OE&&n/e<=XI)return e;let t=Math.round(n/WI);return t>1&&n/t>=OE?t:1}function FE(n){let e=new Nn(2,2),t=new Ai(-1,1,1,-1,0,1),i=new Fe(new Qe(2,2),new Ce({depthTest:!1,depthWrite:!1,uniforms:{map:{value:e.texture}},vertexShader:"varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 at; void main() { gl_FragColor = vec4(texture2D(map, at).rgb, 1.0); }"})),r=new ir().add(i);return i.frustumCulled=!1,{setSize(s,o){e.setSize(s*2,o*2)},draw(s,o){n.setRenderTarget(e),n.render(s,o),n.setRenderTarget(null),n.render(r,t)}}}ln();bn();var qI=1080,Jn=n=>n/65536;async function BE(n,e,{looks:t},i,r,s){let o=new Dd({canvas:n,antialias:!1,preserveDrawingBuffer:!0});o.outputColorSpace=rn,o.setClearColor(rf);let a=new dn(30,16/9,10,6e3),c=new ir,l=90/Math.tan(Math.PI/12),u=new D,h=kn.lerp;a.position.z=l;function d({behind:$=0,back:z=0,sink:K=0},F,Q){let J=$*1.47,X=h(l,165,$)*(1+.18*z);u.set((F+50)*$,(Q+16+K)*$,0),a.position.set(u.x-Math.sin(J)*X,u.y+14*$,Math.cos(J)*X),$?a.lookAt(u):a.rotation.set(0,0,0)}let f=$=>new URL($,document.baseURI).href,m=async $=>(await Cs(()=>new Zf().loadAsync(f($)))).scene,y=$=>Cs(()=>new qr().loadAsync(f(`../art/${$}`))),[g,p,v]=await Promise.all([m("../../p3/art/ship.glb"),y("effects.webp"),i({ir:e,picture:y,model:$=>m(`../art/${$}`)})]),x=LE(e,t,g,v),_=ox(p),E=ox(p,4096),M=new Map;c.add(v.object,x.object,E.object,_.object);let b=Pb(o,c);Ib(c),c.add(b.object);let S=SE(o),R=NE(o.getContext()),A=-r,P=0,B=0,V=!1,L=n.parentElement,q=new URLSearchParams(location.search).get("pixels")==="0"?null:FE(o),U=0,O=0,Z=()=>{},C=()=>{U>1?q.draw(c,a):(o.render(c,a),S())};function N(){let $=Math.round(L.clientWidth*devicePixelRatio);if(!(!$||$===O)){if(O=$,U=q?UE($*9/16,U):1,U>1){let[z,K]=[$,$*9/16].map(F=>Math.ceil(F/U-.01));o.setPixelRatio(1),o.setSize(z,K,!1),q.setSize(z,K),Object.assign(n.style,{width:`${z*U/devicePixelRatio}px`,height:`${K*U/devicePixelRatio}px`,imageRendering:"pixelated"})}else{let z=$/devicePixelRatio,K=Math.round(z*9/16);o.setPixelRatio(Math.min(devicePixelRatio,2,qI/K)),o.setSize(z,K,!1),Object.assign(n.style,{width:"",height:"",imageRendering:""})}Z()}}N(),new ResizeObserver(N).observe(L),addEventListener("resize",N);function k(){x.prepare(),v.render(new Int32Array(49312),0,0),_.prepare(),E.prepare();let $=[];c.traverse(z=>{let{visible:K,frustumCulled:F}=z;$.push(()=>Object.assign(z,{visible:K,frustumCulled:F})),z.visible=!0,z.frustumCulled=!1}),b.render({at:new D(0,0,-4e3),radius:100,colour:new Ee,strength:1},a,0),C();for(let z of $)z();_.clear(),E.clear()}k();let Y=$=>{_.clear(),E.clear(),M.clear(),x.reset(),rb(),A=$,P=B=0};return{chip:R,scene:c,at:Y,prepare:k,sparks:_.add,memory:()=>`${o.info.memory.geometries} shapes, ${o.info.memory.textures} pictures, ${o.info.programs.length} shaders`,reset:()=>Y(-r),tick($,z){let K=z[0],F=A;A+=Jn(z[24]),x.tick($,z);let Q=v.tick({prev:$,cur:z,from:F,moved:A}),J=[...R_($,z,e,t).filter(ie=>!V||ie.type!=="splash"),...Q.events];s(J,z),_.add(Q.births);for(let ie of J){let fe=kc(ie,t[ie.kind],K,A);_.add(fe),fe.length&&(ie.type==="blast"||ie.type==="died"||ie.type==="playerHit")&&ib(ie.x,ie.y,ie.z,A,K,ie.value??(t[ie.kind]?.explosion==="big"?30:13))}if(!V)for(let ie=0;ie<2048;ie++){let fe=cn(ie),se=Jn(z[fe+3]),j=Jn($[fe+3]);z[fe+0]&&$[fe+0]&&j<=mn&&se>mn&&se-j<9&&_.add(kc({type:"splash",kind:"",x:Jn(z[fe+2]),y:se,z:Jn(z[fe+4])},{model:null,explosion:"none",splash:9},K,A))}let X=[],_e=new Set;M.size&&E.clear();for(let ie=0;ie<512;ie++){let fe=Ye(ie);if(!z[fe+0])continue;let se=z[fe+2],j=e.enemyNames[se],ue=Jn(z[fe+4]),he=Jn(z[fe+5]);if(X.push(j),!$[fe+0]||$[fe+1]!==z[fe+1])continue;let ve={kind:j,x:v.aside?v.aside(ue-160,-Jn(z[fe+6]))+160:ue,y:he,z:Jn(z[fe+6]),vx:ue-Jn($[fe+4]),vy:he-Jn($[fe+5]),health:z[fe+3]/e.enemies[se*4]};if(_.add(F_(ve,t[j],K,A)),t[j].trail!=="flame")continue;let xe=M.get(ie),We=xe?xe.age+1:0,Le=U_(ve,K,We);Le.length&&(E.add(Le),M.set(ie,{age:We,now:Le}),_e.add(ie))}for(let[ie,{now:fe}]of M)_e.has(ie)||(_.add(fe),M.delete(ie));B<5&&!V&&_.add(O_(Jn(z[3]),Jn(z[4]),K,A)),P=wE(P,J,X,t,Q.shake)},render($,z,K){let F=z[0]+K-1,Q=A+Jn(z[24])*(K-1),J=v.render(z,F,Q),X=_e=>Jn($[_e])+Jn(z[_e]-$[_e])*K;B=J.rise,V=!!J.dry,d(J,X(3)-160,90-X(4)),a.position.x+=P*Math.sin(F*1.9),a.position.y+=P*Math.sin(F*2.7+1),x.render($,z,K,Q,J.heat),_.update(F,Q),E.update(F,Q),R.time(()=>{b.render(lb(a.position),a,F),C()}),Z=C}}}var Yi=n=>document.getElementById(n),ax=1e3/60;async function kE({stage:n,scene:e},t){let{params:i,fight:r=!1}=t,s=i.has("silent")||i.has("replay")?null:Rg(n),{createScene:o}=await e(),a=await Bd(n,Fc,r),c=kd(a,n.origin),l=Yi("view"),u=rE(Yi("over"),a,n),h=sE(Yi("rules")),d,f=null,m=null,y=!1;async function g(){y=!1;try{m??=Cg(),f=await mE(n,a,s,m),x&&f.go(x)}catch(R){throw y=!0,R}}let p=await BE(l,a,n,o,c.distance,(R,A)=>{u.tick(A)&&f?.radio(),f?.events(R)}),v=await J1(p.scene);p.prepare();let x=null,_=null,E=n.ahead&&!["live","replay"].some(R=>i.has(R))?JSON.parse(await Fc(n.ahead)):null,M=!1,b=!1;function S(){let R=d.state.slice(),A=1e5,P=-A,B=performance.now(),V=!0,L=requestAnimationFrame(function q(U){for(let O=0;O<2&&U-B>=ax;O++,B+=ax)R[0]=++P||(P=-A),p.tick?.(R,R),v.tick();U-B>=ax&&(B=U),v.render(R,R,1,d.rules),p.render(R,R,1),V&&t.waiting?.(),V=!1,L=requestAnimationFrame(q)});return()=>{cancelAnimationFrame(L),t.leaving?.(l),p.reset?.(),u.reset(),h.tick(d)}}await K1({ir:a,canvas:l,hud:t.hud,params:i,device:t.touch,create(R,A){if(d=Jx(R,E?.seed??A,E?Du(n):t.settings()),x=_=null,E){for(let P of E.inputs)d.step(P),x=Rs(d.state,R,n.music)??x;M=!0,_=x}return t.begin?.(d),d},view:{reset(){t.reset?.(),p.reset?.(),u.reset(),f?.reset(),h.tick(d)},tick(R,A){let{rules:P,happened:B}=d,V=P.over&&!B.length;t.tick?.(A),b=M||B.some(O=>O.type==="continue"),M=!1,b?(p.at(P.distance-c.distance),u.reset(),f?.reset(),(x=_)&&f?.go(x)):V||(x=Rs(A,a,n.music)??x,p.tick?.(R,A),v.tick());let L=A[3]/65536,q=A[4]/65536,U=P.distance-c.distance;for(let O of B)O.type==="checkpoint"&&(_=x),(O.type==="shield lost"||O.type==="shield back"||O.type==="life lost"||O.type==="continue")&&v.flash(),(O.type==="life lost"||O.type==="over")&&(p.sparks(kc({type:"blast",kind:"player",x:L,y:q,z:0,value:26},void 0,A[0],U)),f?.play("boom-machine",.45)),(O.type==="power-up"||O.type==="bomb"||O.type==="extra life")&&f?.play("powerup",.9),O.type==="credits"&&f?.play("powerup",.45);h.tick(d)},render(R,A,P){let B=b||d.rules.over?A:R,V=B===A?1:P;v.render(B,A,V,d.rules),p.render(B,A,V)}},startAudio:async()=>{let R=t.ready&&S();if(s&&(await s.ready,await j1(g,8e3,B=>{console.warn("no sound:",B),t.silent?.()})),await t.ready?.(),R?.(),!m)return null;let{ctx:A,hold:P}=m;return t.touch?.sound({hold:P,mute:()=>f?.mute(),again(){y&&g().catch(B=>console.warn("no sound:",B))}}),{ctx:A,get music(){return f?.audio.music},get cues(){return f?.audio.cues??[]},tick(B,V){!b&&!d.rules.over&&f?.audio.tick(B,V)}}}})}var Fo=Yi("go"),tp=nE(Yi("screen"));/iPhone|iPod/.test(navigator.userAgent)&&document.body.classList.add("iphone");var YI=()=>new Promise(n=>{Fo.disabled=!1,Fo.textContent="Start",Fo.onclick=async()=>{let e=tp.sideways();Fo.textContent="Turn your phone",await e,Fo.textContent="Start",n()},addEventListener("keydown",e=>{(e.code==="Enter"||e.code==="Space")&&n()})}),np=Yi("shade"),zE=document.querySelector("#front svg"),ep=new Image;function GE(){let[n,e]=[320,Math.round(320*innerHeight/innerWidth)],t=parseFloat(getComputedStyle(Yi("front")).fontSize)*n/innerWidth;Object.assign(np,{width:n,height:e});let i=np.getContext("2d"),r=i.createLinearGradient(0,0,0,e),s=i.createRadialGradient(0,0,0,0,0,1);for(let[o,a]of[[0,"#0b1016b0"],[.45,"#0b101670"],[.7,"#0b101640"],[.9,"#0b1016e0"],[1,"#0b1016e0"]])r.addColorStop(o,a);s.addColorStop(.45,"#080d18b8"),s.addColorStop(1,"#080d1800"),i.fillStyle=r,i.fillRect(0,0,n,e),i.translate(n/2,e*.275),i.scale(40*t,6.5*t),i.fillStyle=s,i.fillRect(-1,-1,2,2)}GE();addEventListener("resize",GE);ep.src=`data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(zE).replace("<svg",'<svg width="1950" height="240"'))}`;var lx,VE=!1,cx=0;addEventListener("pointerdown",n=>{n.pointerType==="touch"&&cx>60&&!tp.paused()&&!n.target.closest("#pads")&&dispatchEvent(new KeyboardEvent("keydown",{key:"Enter"}))});addEventListener("keydown",n=>{(n.code==="F9"||n.key==="Enter"&&VE&&!lx?.rules.ended)&&n.stopImmediatePropagation()},!0);var HE=Object.values(q1).find(n=>n.stage.legs);try{await kE(HE,{params:new URLSearchParams,hud:document.createElement("div"),settings:()=>Du(HE.stage),begin(n){lx=n,cx=0},tick(){lx?.rules.ended&&cx++},touch:tp,ready:YI,waiting(){Yi("front").classList.add("seen")},leaving(n){let e=Yi("old"),t=e.getContext("2d"),i=e.getBoundingClientRect(),r=devicePixelRatio,s=(o,{left:a,top:c,width:l,height:u})=>t.drawImage(o,(a-i.left)*r,(c-i.top)*r,l*r,u*r);Object.assign(e,{width:Math.round(i.width*r),height:Math.round(i.height*r)}),t.imageSmoothingEnabled=n.style.imageRendering!=="pixelated",s(n,n.getBoundingClientRect()),t.imageSmoothingEnabled=!0,s(np,np.getBoundingClientRect()),ep.complete&&ep.naturalWidth&&s(ep,zE.getBoundingClientRect()),Yi("front").hidden=VE=!0,document.body.classList.add("playing"),tp.play(),setTimeout(()=>{e.hidden=!0,e.width=0},700)}})}catch(n){console.error(n),document.body.classList.remove("playing"),Yi("front").hidden=!1,n instanceof Uc?window.lost():(Fo.disabled=!0,Fo.textContent="This browser cannot run the game")}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
