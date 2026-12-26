var GE=Object.defineProperty;var Ye=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Tu=(n,e)=>{for(var t in e)GE(n,t,{get:e[t],enumerable:!0})};function wu(...n){let e=2166136261;for(let t of n)for(let i=0;i<t.length;i++){let r=t[i];for(let s=0;s<32;s+=8)e^=r>>>s&255,e=Math.imul(e,16777619)}return(e>>>0).toString(16).padStart(8,"0")}var fe,bp,yl=Ye(()=>{"use strict";fe={END:0,WAIT:1,JMP:2,REP_INIT:3,REP_NEXT:4,PAR:5,RACE:6,MOVE:7,FIRE_AIMED:8,FIRE_ANGLE:9,SPAWN:10,WAIT_CLEAR:11,SCORE:12,SWING:13,WAIT_UNTIL:14,SPAWN_SELF:15,MOVE_PLAYER:16,WAIT_HP:17,PART:18,WAIT_PARTS:19,ARMOR:20,SCROLL:21,GROUND:22,TRACK:23,CHARGE:24,BEAM:25,MOVE_PLAYER_X:26,BLAST:27,WAIT_BLAST:28,LEAVE:29,FLOOR:32,WEAPONS:33,BLAST_RESET:30,MOVE_TO:31,MOVE_THROUGH:34,MOVE_PLAYER_Y:35,CHOOSE:36,SIGNAL:37,LEG:38,MOVE_PLAYER_Y_WITHIN:39},bp=["side","behind","top","front"]});function Ep(n,e){let t=n[e];return t^=t<<13,t^=t>>>17,t^=t<<5,n[e]=t,t>>>0}var Sp=Ye(()=>{"use strict"});var $s,et,Au,bl,ke,en,Un,Gt=Ye(()=>{"use strict";$s=n=>49184+n*2,et={UP:1,DOWN:2,LEFT:4,RIGHT:8,FIRE:16,SWITCH:32,BOMB:64},Au=7,bl=32,ke=n=>32+n*24,en=n=>12320+n*10,Un=n=>32800+n*16});function mx(n,e){for(let t=0;t<1024;t++){if(n[19]===2)return;let i=Un(t);n[i+0]===1&&n[i+2]<=n[0]&&(Qo=Nu,Bp(n,e,t))}}function Up(n,e,t,i,r,s=0,o=0,a=0){let l=0;for(;l<1024&&n[Un(l)+0]!==0;)l++;if(l===1024)return n[22]++,-1;let c=Un(l);return n.fill(0,c,c+16),n[c+0]=1,n[c+12]=s,n[c+13]=o,n[c+14]=a,n[c+1]=t,n[c+2]=n[0],n[c+3]=i,n[c+4]=i>=0?n[ke(i)+1]:0,n[c+5]=r,Bp(n,e,l),l}function Du(n,e){n[Un(e)+0]=0,e===0&&n[19]===0&&(n[19]=1)}function gx(n,e){for(let t=0;t<1024;t++)n[Un(t)+0]!==0&&n[Un(t)+5]===e&&gx(n,t);Du(n,e)}function xx(n,e,t){for(let i=0;i<1024;i++)i!==t&&n[Un(i)+0]!==0&&n[Un(i)+5]===e&&gx(n,i)}function ZE(n,e,t,i){let r=Un(t);n[r+7]===Cp?(xx(n,t,i),n[r+6]=Ip):n[r+6]--,n[r+0]===2&&n[r+6]<=0&&(n[r+0]=1,Bp(n,e,t))}function jE(n,e,t){let i=n[Un(t)+5];Du(n,t),i>=0&&ZE(n,e,i,t)}function JE(n,e){n[19]=2,n[20]=e}function vx(n,e){return`${n.file}:${n.sourceMap[e[20]]}: script ran ${Nu} instructions in one tick without waiting (loop without wait?)`}function QE(n){let e=0;for(let t=0;t<512;t++)e+=n[ke(t)+0];return e}function eS(n,e){let t=0,i=n[ke(e)+1];for(let r=0;r<512;r++){let s=ke(r);n[s+0]&&n[s+15]===e&&n[s+16]===i&&t++}return t}function tS(n,e,t,i,r,s,o=-1){let a=0;for(;a<512&&n[ke(a)+0];)a++;if(a===512)return n[22]++,-1;let l=ke(a);if(n.fill(0,l,l+24),n[l+0]=1,n[l+15]=o,o>=0){let u=ke(o);n[l+16]=n[u+1],n[l+17]=i-n[u+4],n[l+18]=r-n[u+5],n[l+19]=s-n[u+6]}n[l+1]=++n[21],n[l+2]=t,n[l+3]=e.enemies[t*4],n[l+4]=i,n[l+5]=r,n[l+6]=s;let c=e.enemies[t*4+2];return c>=0&&Up(n,e,c,a,-1),a}function Fp(n,e,t){Al(n,t);let i=e.enemies[n[ke(t)+2]*4+3];if(i>=0){Qo=Nu;let r=ke(t);Up(n,e,i,-1,-1,n[r+4],n[r+5],n[r+6])}}function Al(n,e){let t=ke(e);n[t+0]=0;for(let i=0;i<512;i++){let r=ke(i);n[r+0]&&n[r+15]===e&&n[r+16]===n[t+1]&&Al(n,i)}for(let i=0;i<1024;i++){let r=Un(i);n[r+0]!==0&&n[r+3]===e&&n[r+4]===n[t+1]&&Du(n,i)}}function Mp(n,e,t,i){i?n[ke(e)+20]|=t:n[ke(e)+20]&=~t}function Bp(n,e,t){let i=Un(t),r=e.code,s=n[i+3];if(s>=0&&(!n[ke(s)+0]||n[ke(s)+1]!==n[i+4]))return Du(n,t);let o=n[i+1];for(;;){if(n[19]===2)return;if(--Qo<0)return JE(n,o);switch(r[o]){case fe.END:return jE(n,e,t);case fe.WAIT:n[i+2]=n[0]+r[o+1],n[i+1]=o+2;return;case fe.WAIT_UNTIL:if(n[0]<n[30]+r[o+1]){n[i+2]=n[30]+r[o+1],n[i+1]=o;return}o+=2;break;case fe.WAIT_CLEAR:if(QE(n)>0){n[i+2]=n[0]+1,n[i+1]=o;return}o+=1;break;case fe.JMP:o=r[o+1];break;case fe.REP_INIT:n[i+8+r[o+1]]=r[o+2],o+=3;break;case fe.REP_NEXT:o=--n[i+8+r[o+1]]>0?r[o+2]:o+3;break;case fe.PAR:case fe.RACE:{let a=r[o+1];n[i+0]=3,n[i+7]=r[o]===fe.RACE?Cp:KE,n[i+6]=a,n[i+1]=o+2+a;let l=!1;for(let c=0;c<a&&n[i+6]!==Ip;c++)if(Up(n,e,r[o+2+c],s,t,n[i+12],n[i+13],n[i+14])<0&&(l=!0,n[i+7]===Cp?(xx(n,t,-1),n[i+6]=Ip):n[i+6]--),n[19]===2)return;if(n[i+6]>0){n[i+0]=2;return}if(n[i+0]=1,o+=2+a,l){n[i+2]=n[0]+1,n[i+1]=o;return}break}case fe.MOVE:case fe.MOVE_TO:case fe.MOVE_PLAYER_X:case fe.MOVE_PLAYER_Y:case fe.MOVE_PLAYER_Y_WITHIN:case fe.MOVE_PLAYER:{let a=ke(s),l=n[a+15]>=0,c=r[o]===fe.MOVE_PLAYER_Y_WITHIN,u=c||r[o]===fe.MOVE_PLAYER_Y,h=u||r[o]===fe.MOVE_PLAYER||r[o]===fe.MOVE_PLAYER_X,d=r[o+(h?1:4)];if(n[a+7]=l?n[a+17]:n[a+4],n[a+8]=l?n[a+18]:n[a+5],n[a+9]=l?n[a+19]:n[a+6],n[a+10]=u?0:h?n[3]-n[a+4]:r[o+1],n[a+11]=r[o]===fe.MOVE_PLAYER_X?0:h?n[4]-n[a+5]:r[o+2],n[a+12]=h?0:r[o+3],c){let f=r[o+2],m=l?n[a+18]:0;n[a+11]=Math.max(-f-m,Math.min(f-m,n[a+11]))}r[o]===fe.MOVE_TO&&(n[a+10]-=n[a+7],n[a+11]-=n[a+8],n[a+12]-=n[a+9]),d<0&&(d=Math.max(1,Math.ceil(Math.sqrt(n[a+10]**2+n[a+11]**2+n[a+12]**2)/-d))),n[a+13]=0,n[a+14]=d,n[i+2]=n[0]+d,n[i+1]=o+(c?3:h?2:5);return}case fe.MOVE_THROUGH:{let a=ke(s),l=n[3]-n[a+4],c=n[4]-n[a+5],u=Math.sqrt(l*l+c*c),h=n[a+15]>=0?17:4;n[a+7]=n[a+h],n[a+8]=n[a+h+1],n[a+9]=n[a+h+2],n[a+10]=u?Math.trunc(l*Ru/u):-Ru,n[a+11]=u?Math.trunc(c*Ru/u):0,n[a+12]=0,n[a+13]=0,n[a+14]=Math.ceil(Ru/r[o+1]),n[i+2]=n[0]+n[a+14],n[i+1]=o+2;return}case fe.CHOOSE:o=r[o+2+Ep(n,1)%r[o+1]];break;case fe.WAIT_HP:if(n[ke(s)+3]>=r[o+1]){n[i+2]=n[0]+1,n[i+1]=o;return}o+=2;break;case fe.WAIT_PARTS:if(eS(n,s)>0){n[i+2]=n[0]+1,n[i+1]=o;return}o+=1;break;case fe.ARMOR:Mp(n,s,1,r[o+1]),o+=2;break;case fe.TRACK:Oi.track(n,s,r[o+1],r[o+2]),o+=3;break;case fe.CHARGE:case fe.BEAM:n[ke(s)+23]=r[o]===fe.CHARGE?r[o+1]:-r[o+1],n[i+2]=n[0]+r[o+1],n[i+1]=o+2;return;case fe.BLAST:Oi.blast(n,e,s,r[o+1]),o+=2;break;case fe.BLAST_RESET:Mp(n,s,4,0),o+=1;break;case fe.WAIT_BLAST:if(!(n[ke(s)+20]&4)){n[i+2]=n[0]+1,n[i+1]=o;return}o+=1;break;case fe.LEAVE:return Al(n,s);case fe.GROUND:Mp(n,s,2,r[o+1]),o+=2;break;case fe.WEAPONS:if(n[28]=1-r[o+1],n[28]&&n[0]===0)for(let a=0;a<2048;a++)n[en(a)+0]=0;o+=2;break;case fe.LEG:n[29]++,n[30]=n[0],o++;break;case fe.FLOOR:n[27]=r[o+1],o+=2;break;case fe.SCROLL:n[24]=r[o+1],n[26]=1,o+=2;break;case fe.FIRE_AIMED:Oi.fireAimed(n,s,r[o+1]),o+=2;break;case fe.FIRE_ANGLE:Oi.fireAngle(n,s,r[o+1],r[o+2]),o+=3;break;case fe.SPAWN:case fe.SPAWN_SELF:case fe.PART:{n[i+1]=o+5;let a=r[o],l=s>=0?ke(s):-1,c=a===fe.SPAWN?0:l>=0?n[l+4]:n[i+12],u=a===fe.SPAWN?0:l>=0?n[l+5]:n[i+13],h=a===fe.SPAWN?0:l>=0?n[l+6]:n[i+14],d=Qo;if(Qo=Nu,tS(n,e,r[o+1],c+r[o+2],u+r[o+3],h+r[o+4],a===fe.PART?s:-1),Qo=d,n[i+0]!==1)return;o+=5;break}case fe.SIGNAL:{let a=$s(r[o+1]);n[a+1]=n[0]+1,n[a]||=n[a+1],o+=2;break}case fe.SCORE:n[2]+=r[o+1],o+=2;break;case fe.SWING:if(Oi.swing(n,r[o+1],r[o+2]),r[o+2]>0){n[i+2]=n[0]+r[o+2],n[i+1]=o+3;return}o+=3;break;default:throw new Error(`bad opcode ${r[o]} at ${o}`)}}}var Nu,KE,Cp,Ip,Ru,Qo,Oi,Rl=Ye(()=>{"use strict";yl();Sp();Gt();Nu=1e4,KE=0,Cp=1,Ip=-1,Ru=400*65536,Qo=0;Oi={fireAimed:(n,e,t)=>{},blast:(n,e,t,i)=>{},track:(n,e,t,i)=>{},fireAngle:(n,e,t,i)=>{},swing:(n,e,t)=>{n[11]=e}}});var Cl,_x=Ye(()=>{"use strict";Cl=[0,402,804,1206,1608,2010,2412,2814,3216,3617,4019,4420,4821,5222,5623,6023,6424,6824,7224,7623,8022,8421,8820,9218,9616,10014,10411,10808,11204,11600,11996,12391,12785,13180,13573,13966,14359,14751,15143,15534,15924,16314,16703,17091,17479,17867,18253,18639,19024,19409,19792,20175,20557,20939,21320,21699,22078,22457,22834,23210,23586,23961,24335,24708,25080,25451,25821,26190,26558,26925,27291,27656,28020,28383,28745,29106,29466,29824,30182,30538,30893,31248,31600,31952,32303,32652,33e3,33347,33692,34037,34380,34721,35062,35401,35738,36075,36410,36744,37076,37407,37736,38064,38391,38716,39040,39362,39683,40002,40320,40636,40951,41264,41576,41886,42194,42501,42806,43110,43412,43713,44011,44308,44604,44898,45190,45480,45769,46056,46341,46624,46906,47186,47464,47741,48015,48288,48559,48828,49095,49361,49624,49886,50146,50404,50660,50914,51166,51417,51665,51911,52156,52398,52639,52878,53114,53349,53581,53812,54040,54267,54491,54714,54934,55152,55368,55582,55794,56004,56212,56418,56621,56823,57022,57219,57414,57607,57798,57986,58172,58356,58538,58718,58896,59071,59244,59415,59583,59750,59914,60075,60235,60392,60547,60700,60851,60999,61145,61288,61429,61568,61705,61839,61971,62101,62228,62353,62476,62596,62714,62830,62943,63054,63162,63268,63372,63473,63572,63668,63763,63854,63944,64031,64115,64197,64277,64354,64429,64501,64571,64639,64704,64766,64827,64884,64940,64993,65043,65091,65137,65180,65220,65259,65294,65328,65358,65387,65413,65436,65457,65476,65492,65505,65516,65525,65531,65535,65536]});function Zs(n,e){let t=n>>16,i=n&65535;return Math.imul(t,e)+Math.floor(i*e/65536)|0}function xs(n){let e=n&1023,t=e&255;switch(e>>8){case 0:return Cl[t];case 1:return Cl[256-t];case 2:return-Cl[t]|0;default:return-Cl[256-t]|0}}var yx=Ye(()=>{"use strict";_x()});function bx(n,e,t){n[12]=n[11],n[11]=e,n[13]=n[0],n[14]=t,kp(n)}function Dl(n){return n[0]-n[13]>=n[14]>>1?n[11]:n[12]}function kp(n){let e=nS[Dl(n)];n[15]=e[0],n[16]=e[1],n[17]=e[2],n[18]=e[3]}function Ex(n,e){let t=e>>Au&7;t>0&&t<=4&&!rS(n)&&bx(n,t-1,iS)}var nS,iS,rS,Hp=Ye(()=>{"use strict";Rl();Gt();nS=[[1,0,0,-1],[1,0,0,-1],[0,1,1,0],[-1,0,0,-1]],iS=120;rS=n=>n[0]-n[13]<n[14];Oi.swing=bx});function gS(n){if(n<2)return n;let e=n,t=Math.floor((e+1)/2);for(;t<e;)e=t,t=Math.floor((e+Math.floor(n/e))/2);return e}function $i(n,e,t,i,r,s,o,a,l,c){let u=0;for(;u<2048&&n[en(u)+0];)u++;if(u===2048){n[22]++;return}let h=en(u);n[h+0]=1,n[h+1]=e,n[h+2]=t,n[h+3]=i,n[h+4]=r,n[h+5]=s,n[h+6]=o,n[h+7]=a,n[h+8]=l,n[h+9]=c}function xS(n,e,t){let i=ke(e);if(qp(n,i))return;let r=(n[3]>>16)-(n[i+4]>>16),s=(n[4]>>16)-(n[i+5]>>16),o=-(n[i+6]>>16),a=gS(r*r+s*s+o*o);if(a===0)return $i(n,2,n[i+4],n[i+5],n[i+6],t,0,0,vs,0);$i(n,2,n[i+4],n[i+5],n[i+6],Math.trunc(t*r/a),Math.trunc(t*s/a),Math.trunc(t*o/a),vs,0)}function vS(n,e,t,i){let r=ke(e);qp(n,r)||$i(n,2,n[r+4],n[r+5],n[r+6],Zs(i,sa(t)),Zs(i,xs(t)),0,vs,t)}function bS(n,e,t,i){let r=ke(e),s=Xp(n[r+22],t,i);for(let o=0;o<_S;o++)if(s<i&&Ul(n,r,s)>0&&Ul(n,r,s+1)>=0)s++;else if(s>t&&Ul(n,r,s)<0&&Ul(n,r,s-1)<=0)s--;else break;n[r+22]=s}function ES(n,e,t,i){let r=ke(t);if(qp(n,r))return;let s=n[r+4]>>16,o=n[r+5]>>16,a=n[r+6]>>16;n[6]===0&&$p((n[3]>>16)-s,(n[4]>>16)-o,a,i+to)&&Fu(n);for(let l=0;l<512;l++){let c=ke(l);l===t||!n[c+0]||Fl((n[c+4]>>16)-s,(n[c+5]>>16)-o,(n[c+6]>>16)-a,e.enemies[n[c+2]*4+1],i)&&(n[c+20]|=4)}}function MS(n,e){if(n[7]>0&&n[7]--,n[23]>0&&n[23]--,!(e&et.FIRE)||n[28])return;let t=n[3],i=n[4],r=Dl(n),s=r===1||r===3,o=r===3?-1:1;if(n[7]===0&&(n[7]=aS,s?$i(n,1,t,i,0,0,0,o*Mx,vs,0):$i(n,1,t,i,0,Mx,0,0,vs,0)),n[23]===0)if(n[8]===0){n[23]=lS;for(let a=-1;a<=1;a++)if(s)$i(n,1,t,i,0,a*_s,0,o*zp,vs,0);else{let l=a*cS&1023;$i(n,1,t,i,0,Zs(zp,sa(l)),Zs(zp,xs(l)),0,vs,l)}}else n[23]=uS,s?$i(n,1,t,i,0,0,0,o*ku,vs,0):$i(n,1,t,i,0,ku,0,0,Ix,0)}function TS(n,e){if(!(n[9]<=0)){n[9]--;for(let t=0;t<2048;t++)n[en(t)+1]===2&&(n[en(t)+0]=0);for(let t=0;t<512;t++){let i=ke(t);!n[i+0]||Math.abs(n[i+6]>>16)>fS||(n[i+3]-=dS,n[i+3]<=0&&Fp(n,e,t))}}}function Px(n,e,t){Ex(n,t);let i=(t&et.RIGHT?1:0)-(t&et.LEFT?1:0),r=(t&et.UP?1:0)-(t&et.DOWN?1:0),s=n[15]*i+n[17]*r,o=n[16]*i+n[18]*r;n[3]=Xp(n[3]+s*Bu,0,320*_s),n[4]=Xp(n[4]+o*Bu,0,n[27]||180*_s),n[6]>0&&n[6]--,wx(n,t,et.SWITCH)&&(n[8]^=1),wx(n,t,et.BOMB)&&TS(n,e),MS(n,t),n[10]=t}function Lx(n){n[25]=(n[25]+n[24])%mS;let e=0;for(let t=0;t<=e;t++)for(let i=0;i<512;i++){let r=ke(i);if(!n[r+0])continue;let s=AS(n,r),o=s>0;if(s>e&&(e=s),s===t){if(n[r+23]&&(n[r+23]-=Math.sign(n[r+23])),t===0&&n[r+21]>0&&n[r+21]--,t===0&&n[r+20]&2&&(n[r+4]-=n[24],n[r+7]-=n[24]),n[r+13]<n[r+14]){let a=++n[r+13],l=n[r+14],c=o?17:4;n[r+c]=n[r+7]+Math.trunc(n[r+10]*a/l),n[r+c+1]=n[r+8]+Math.trunc(n[r+11]*a/l),n[r+c+2]=n[r+9]+Math.trunc(n[r+12]*a/l)}if(o){n[r+21]>0&&n[r+21]--;let a=ke(n[r+15]);n[r+4]=n[a+4]+n[r+17],n[r+5]=n[a+5]+n[r+18],n[r+6]=n[a+6]+n[r+19]}}}}function RS(n,e,t){let i=-1,r=1/0;for(let s=0;s<512;s++){let o=ke(s);if(!n[o+0])continue;let a=(n[o+4]>>16)-e,l=(n[o+5]>>16)-t,c=n[o+6]>>16,u=a*a+l*l+c*c;u<r&&(i=s,r=u)}return i}function Nx(n){for(let e=0;e<2048;e++){let t=en(e);if(n[t+0]){if(n[t+8]===Ix){let i=n[t+2]>>16,r=n[t+3]>>16,s=RS(n,i,r),o=n[t+9];if(s>=0){let a=(n[ke(s)+4]>>16)-i,l=(n[ke(s)+5]>>16)-r,c=sa(o)*l-xs(o)*a;c>0?o=o+Tx&1023:c<0&&(o=o-Tx&1023)}n[t+9]=o,n[t+5]=Zs(ku,sa(o)),n[t+6]=Zs(ku,xs(o))}n[t+2]+=n[t+5],n[t+3]+=n[t+6],n[t+4]+=n[t+7]}}}function $p(n,e,t,i){return n*n+e*e<=i*i&&Math.abs(t)<=i}function Fl(n,e,t,i,r){let s=(i&65535)+r,o=i>>16;return o===0?$p(n,e,t,s):Math.abs(n)<=s&&Math.abs(e)<=o+r&&Math.abs(t)<=o+r}function Fu(n){n[5]++,n[6]=hS}function Dx(n,e){let t=Dl(n)===0,i=n[3]>>16,r=n[4]>>16;for(let s=0;s<2048;s++){let o=en(s);if(!n[o+0])continue;let a=n[o+2]>>16,l=n[o+3]>>16,c=n[o+4]>>16;if(n[o+1]===2){n[6]===0&&$p(a-i,l-r,c,to)&&(n[o+0]=0,Fu(n));continue}if(!(t&&CS(a,l)))for(let u=0;u<512;u++){let h=ke(u);if(!n[h+0])continue;let d=e.enemies[n[h+2]*4+1];if(Fl(a-(n[h+4]>>16),l-(n[h+5]>>16),c-(n[h+6]>>16),d,0)){if(n[o+0]=0,n[h+20]&1)break;n[h+21]=pS,--n[h+3]<=0&&Fp(n,e,u);break}}}if(!(n[6]>0))for(let s=0;s<512;s++){let o=ke(s);if(!n[o+0]||e.harmless[n[o+2]])continue;if(n[o+23]<0&&SS(n,o))return Fu(n);let a=e.enemies[n[o+2]*4+1];if(Fl((n[o+4]>>16)-i,(n[o+5]>>16)-r,n[o+6]>>16,a,to))return Fu(n)}}function Ox(n,e){for(let i=0;i<512;i++){let r=ke(i);if(n[r+15]>=0||e.boss[n[r+2]])continue;let s=e.enemies[n[r+2]*4+1],o=s>>16?s&65535:0,a=n[r+4]>>16;n[r+0]&&Ax(a<160?a+o:a-o,n[r+5]>>16,n[r+6]>>16)&&Al(n,i)}let t=n[11]!==n[12]&&n[0]-n[13]===n[14]>>1;for(let i=0;i<2048;i++){let r=en(i);n[r+0]&&(Ax(n[r+2]>>16,n[r+3]>>16,n[r+4]>>16)||t&&n[r+1]===1)&&(n[r+0]=0)}}var _s,Bu,to,aS,Mx,lS,zp,cS,uS,ku,Tx,hS,dS,fS,vs,Ix,pS,mS,sa,qp,_S,yS,Ul,SS,Xp,wx,wS,AS,CS,Ax,zu=Ye(()=>{"use strict";yx();Rl();Hp();Gt();_s=65536,Bu=163840,to=4,aS=6,Mx=8*_s,lS=12,zp=6*_s,cS=43,uS=20,ku=4*_s,Tx=16,hS=60,dS=10,fS=32,vs=0,Ix=1,pS=4,mS=8*1200*_s;sa=n=>xs(n+256),qp=(n,e)=>{let t=Dl(n);return t!==1&&t!==3&&Math.abs(n[e+6]>>16)>bl};Oi.fireAimed=xS;Oi.fireAngle=vS;_S=4,yS=3,Ul=(n,e,t)=>sa(t)*((n[4]>>16)-(n[e+5]>>16))-xs(t)*((n[3]>>16)-(n[e+4]>>16));Oi.track=bS;Oi.blast=ES;SS=(n,e)=>{let t=n[e+22];return sa(t)*((n[3]>>16)-(n[e+4]>>16))+xs(t)*((n[4]>>16)-(n[e+5]>>16))>0&&Math.abs(Ul(n,e,t))<=(yS+to)*_s&&Math.abs(n[e+6]>>16)<=bl},Xp=(n,e,t)=>n<e?e:n>t?t:n,wx=(n,e,t)=>(e&t)!==0&&(n[10]&t)===0;wS=4,AS=(n,e)=>{let t=0;for(let i=n[e+15];i>=0&&t<wS;i=n[ke(i)+15])t++;return t};CS=(n,e)=>n<0||n>320||e<0||e>180;Ax=(n,e,t)=>n<-40||n>360||e<-40||e>220||t<-400||t>1200});function IS(n,e){let t=new Int32Array(49312);t[1]=e>>>0||1,t[3]=40<<16,t[4]=90<<16,t[9]=3,t[15]=1,t[18]=-1;let i=Un(0);return t[i+0]=1,t[i+1]=n.stagePc,t[i+3]=-1,t[i+5]=-1,t}function PS(n,e,t){return n[19]===2?n[19]:(Px(n,e,t),mx(n,e),n[19]===2?n[19]:(Lx(n),Nx(n),Dx(n,e),Ox(n,e),kp(n),n[0]++,n[19]))}function oa(n,e){let t=IS(n,e),i=t.subarray(0,$s(n.signals.length));return{state:t,step:r=>PS(t,n,r),hash:()=>wu(i)}}var Gu=Ye(()=>{"use strict";yl();Rl();zu();Hp();Gt()});function yi(n,e,t){let i=e.signals.indexOf(t);return i>=0&&n[0]>0&&n[$s(i)+1]===n[0]}function Kt(n,e,t){let i=e.signals.indexOf(t),r=i<0?0:n[$s(i)];return r?n[0]-r+1:0}var Ux,Fx,Or=Ye(()=>{"use strict";Gt();Ux="phase_over",Fx="checkpoint"});var Xu,mr,Yu,qu=Ye(()=>{"use strict";Xu="stages/common/water.sl",mr={model:"scout",explosion:"small",splash:14,sound:{died:"boom-drone",hit:"hit-metal",charge:"mine-blink",splash:"splash"}},Yu={scout_wave:mr,flak:{model:"shell",explosion:"small",trail:"flame",blast:16,sound:{launched:"enemy-shot",charge:"mine-blink",blast:"boom-mine",died:"boom-drone"}},patrol_boat:{model:"gunboat",wake:[58,13.6],explosion:"none",trail:"smoke",struck:[35,9],sound:{hit:"hit-metal",charge:"mine-blink"}},boat_wreck:{model:"gunboat",wake:[58,13.6],explosion:"none",blast:34,splash:46,sound:{blast:"boom-water",splash:"splash"}},sub:{model:"submarine",wake:[54,12,26],explosion:"small",dives:!0,splash:36,struck:[14,9],sound:{hit:"hit-metal",splash:"splash",charge:"mine-blink",died:"boom-water"}},torpedo:{model:"torpedo",explosion:"small",blast:12,dives:!0,splash:26,sound:{charge:"mine-blink",splash:"splash",blast:"rocket-launch",died:"boom-drone"}}}});function zS(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function GS(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function __(){let n=Ra("canvas");return n.style.display="block",n}function tc(...n){let e="THREE."+n.shift();Ca?Ca("log",e,...n):console.log(e,...n)}function y_(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xe(...n){n=y_(n);let e="THREE."+n.shift();if(Ca)Ca("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function tt(...n){n=y_(n);let e="THREE."+n.shift();if(Ca)Ca("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function lo(...n){let e=n.join(" ");e in Jx||(Jx[e]=!0,Xe(...n))}function b_(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function rr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]+"-"+Jn[e&255]+Jn[e>>8&255]+"-"+Jn[e>>16&15|64]+Jn[e>>24&255]+"-"+Jn[t&63|128]+Jn[t>>8&255]+"-"+Jn[t>>16&255]+Jn[t>>24&255]+Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]).toLowerCase()}function vt(n,e,t){return Math.max(e,Math.min(t,n))}function h0(n,e){return(n%e+e)%e}function VS(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function WS(n,e,t){return n!==e?(t-n)/(e-n):0}function jl(n,e,t){return(1-t)*n+t*e}function XS(n,e,t,i){return jl(n,e,1-Math.exp(-t*i))}function YS(n,e=1){return e-Math.abs(h0(n,e*2)-e)}function qS(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function $S(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function KS(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ZS(n,e){return n+Math.random()*(e-n)}function jS(n){return n*(.5-Math.random())}function JS(n){n!==void 0&&(Qx=n);let e=Qx+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function QS(n){return n*Zl}function eM(n){return n*ho}function tM(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function nM(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function d0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function iM(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),d=o((e-i)/2),f=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*h,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*m,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*m,a*c);break;case"ZYZ":n.set(l*m,l*f,a*u,a*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Wd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function f0(n,e){if(e.constructor===Float32Array)return n;let t=Wd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function p0(n,e){if(e.constructor===Float32Array)return n;let t=Wd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function rM(){let n={enabled:!0,workingColorSpace:Zt,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ut&&(r.r=Xr(r.r),r.g=Xr(r.g),r.b=Xr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ut&&(r.r=Ma(r.r),r.g=Ma(r.g),r.b=Ma(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===qt?ec:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zt]:{primaries:e,whitePoint:i,transfer:ec,toXYZ:tv,fromXYZ:nv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:i,transfer:Ut,toXYZ:tv,fromXYZ:nv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),n}function Xr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ma(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function em(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Lh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}function im(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function hm(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){so.fromArray(n,s);let a=r.x*Math.abs(so.x)+r.y*Math.abs(so.y)+r.z*Math.abs(so.z),l=e.dot(so),c=t.dot(so),u=i.dot(so);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function hv(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=rr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function yM(n,e,t,i,r,s,o,a){let l;if(e.side===gn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Er,a),l===null)return null;uh.copy(a),uh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(uh);return c<t.near||c>t.far?null:{distance:c,point:uh.clone(),object:n}}function hh(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,oh),n.getVertexPosition(l,ah),n.getVertexPosition(c,lh);let u=yM(n,e,t,i,oh,ah,lh,pv);if(u){let h=new L;ws.getBarycoord(pv,oh,ah,lh,h),r&&(u.uv=ws.getInterpolatedAttribute(r,a,l,c,h,new pe)),s&&(u.uv1=ws.getInterpolatedAttribute(s,a,l,c,h,new pe)),o&&(u.normal=ws.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};ws.getNormal(oh,ah,lh,d.normal),u.face=d,u.barycoord=h}return u}function gh(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(Uh.fromBufferAttribute(a,r),Fh.fromBufferAttribute(a,s),t.distanceSqToSegment(Uh,Fh,_m,Mv)>i)return;_m.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(_m);if(!(c<e.near||c>e.far))return{distance:c,point:Mv.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}function Rv(n,e,t,i,r,s,o){let a=Im.distanceSqToPoint(n);if(a<t){let l=new L;Im.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function m0(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,r(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}function Pv(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function TM(n,e){let t=1-n;return t*t*e}function wM(n,e){return 2*(1-n)*n*e}function AM(n,e){return n*n*e}function Jl(n,e,t,i){return TM(n,e)+wM(n,t)+AM(n,i)}function RM(n,e){let t=1-n;return t*t*t*e}function CM(n,e){let t=1-n;return 3*t*t*n*e}function IM(n,e){return 3*(1-n)*n*n*e}function PM(n,e){return n*n*n*e}function Ql(n,e,t,i,r){return RM(n,e)+CM(n,t)+IM(n,i)+PM(n,r)}function LM(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=M_(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=FM(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let u=a,h=l;for(let d=t;d<r;d+=t){let f=n[d],m=n[d+1];f<a&&(a=f),m<l&&(l=m),f>u&&(u=f),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return bc(s,o,t,a,l,c,0),o}function M_(n,e,t,i,r){let s;if(r===$M(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Lv(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Lv(o/i|0,n[o],n[o+1],s);return s&&Fa(s,s.next)&&(Sc(s),s=s.next),s}function yo(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Fa(t,t.next)||tn(t.prev,t,t.next)===0)){if(Sc(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function bc(n,e,t,i,r,s,o){if(!n)return;!o&&s&&GM(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?DM(n,i,r,s):NM(n)){e.push(l.i,n.i,c.i),Sc(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=OM(yo(n),e),bc(n,e,t,i,r,s,2)):o===2&&UM(n,e,t,i,r,s):bc(yo(n),e,t,i,r,s,1);break}}}function NM(n){let e=n.prev,t=n,i=n.next;if(tn(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),h=Math.min(a,l,c),d=Math.max(r,s,o),f=Math.max(a,l,c),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&$l(r,a,s,l,o,c,m.x,m.y)&&tn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function DM(n,e,t,i){let r=n.prev,s=n,o=n.next;if(tn(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,d=o.y,f=Math.min(a,l,c),m=Math.min(u,h,d),_=Math.max(a,l,c),g=Math.max(u,h,d),p=Pm(f,m,e,t,i),x=Pm(_,g,e,t,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=p&&y&&y.z<=x;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==r&&v!==o&&$l(a,u,l,h,c,d,v.x,v.y)&&tn(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==r&&y!==o&&$l(a,u,l,h,c,d,y.x,y.y)&&tn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==r&&v!==o&&$l(a,u,l,h,c,d,v.x,v.y)&&tn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==r&&y!==o&&$l(a,u,l,h,c,d,y.x,y.y)&&tn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function OM(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Fa(i,r)&&w_(i,t,t.next,r)&&Ec(i,r)&&Ec(r,i)&&(e.push(i.i,t.i,r.i),Sc(t),Sc(t.next),t=n=r),t=t.next}while(t!==n);return yo(t)}function UM(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&XM(o,a)){let l=A_(o,a);o=yo(o,o.next),l=yo(l,l.next),bc(o,e,t,i,r,s,0),bc(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function FM(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=M_(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(WM(c))}r.sort(BM);for(let s=0;s<r.length;s++)t=kM(r[s],t);return t}function BM(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function kM(n,e){let t=HM(n,e);if(!t)return e;let i=A_(t,n);return yo(i,i.next),yo(t,t.next)}function HM(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Fa(n,t))return t;do{if(Fa(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&T_(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let h=Math.abs(r-t.y)/(i-t.x);Ec(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&zM(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function zM(n,e){return tn(n.prev,n,e.prev)<0&&tn(e.next,n,n.next)<0}function GM(n,e,t,i){let r=n;do r.z===0&&(r.z=Pm(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,VM(r)}function VM(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Pm(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function WM(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function T_(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function $l(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&T_(n,e,t,i,r,s,o,a)}function XM(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!YM(n,e)&&(Ec(n,e)&&Ec(e,n)&&qM(n,e)&&(tn(n.prev,n,e.prev)||tn(n,e.prev,e))||Fa(n,e)&&tn(n.prev,n,n.next)>0&&tn(e.prev,e,e.next)>0)}function tn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Fa(n,e){return n.x===e.x&&n.y===e.y}function w_(n,e,t,i){let r=yh(tn(n,e,t)),s=yh(tn(n,e,i)),o=yh(tn(t,i,n)),a=yh(tn(t,i,e));return!!(r!==s&&o!==a||r===0&&_h(n,t,e)||s===0&&_h(n,i,e)||o===0&&_h(t,n,i)||a===0&&_h(t,e,i))}function _h(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function yh(n){return n>0?1:n<0?-1:0}function YM(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&w_(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ec(n,e){return tn(n.prev,n,n.next)<0?tn(n,e,n.next)>=0&&tn(n,n.prev,e)>=0:tn(n,e,n.prev)<0||tn(n,n.next,e)<0}function qM(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function A_(n,e){let t=Lm(n.i,n.x,n.y),i=Lm(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Lv(n,e,t,i){let r=Lm(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Sc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Lm(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $M(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}function Nv(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Dv(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function ZM(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Io(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Ov(r))r.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Ov(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function ri(n){let e={};for(let t=0;t<n.length;t++){let i=Io(n[t]);for(let r in i)e[r]=i[r]}return e}function Ov(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function jM(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function g0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}function Ts(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Kl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function eT(n){function e(r,s){return n[r]-n[s]}let t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function Uv(n,e,t){let i=n.length,r=new n.constructor(i);for(let s=0,o=0;o!==i;++s){let a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=n[a+l]}return r}function tT(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let o=s[i];if(o!==void 0)if(Array.isArray(o))do o=s[i],o!==void 0&&(e.push(s.time),t.push(...o)),s=n[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[i],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do o=s[i],o!==void 0&&(e.push(s.time),t.push(o)),s=n[r++];while(s!==void 0)}function R_(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function nT(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function iT(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=R_(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let l=nT(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}function Fv(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Bv(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function rT(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Kr;case"vector":case"vector2":case"vector3":case"vector4":return Ps;case"color":return wc;case"quaternion":return Zr;case"bool":case"boolean":return $r;case"string":return jr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function sT(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=rT(n.type);if(n.times===void 0){let i=[],r=[];tT(n.keys,i,r,"value"),n.times=i,n.values=r}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Kl(n.settings)&&(t.settings={inTangents:Ts(n.settings.inTangents,Float32Array),outTangents:Ts(n.settings.outTangents,Float32Array)}),t}function kv(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function _0(n,e,t,i){let r=pT(i);switch(t){case i0:return n*e;case cd:return n*e/r.components*r.byteLength;case ud:return n*e/r.components*r.byteLength;case Ns:return n*e*2/r.components*r.byteLength;case hd:return n*e*2/r.components*r.byteLength;case r0:return n*e*3/r.components*r.byteLength;case Hi:return n*e*4/r.components*r.byteLength;case dd:return n*e*4/r.components*r.byteLength;case Uc:case Fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bc:case kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pd:case gd:return Math.max(n,16)*Math.max(e,8)/4;case fd:case md:return Math.max(n,8)*Math.max(e,8)/2;case xd:case vd:case yd:case bd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _d:case Hc:case Ed:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Md:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Td:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case wd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ad:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Rd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Cd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Id:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Pd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ld:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Nd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Dd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Od:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ud:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Fd:case Bd:case kd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Hd:case zd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case zc:case Gd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pT(n){switch(n){case Mi:case Qm:return{byteLength:1,components:1};case Xa:case e0:case ir:return{byteLength:2,components:1};case ad:case ld:return{byteLength:2,components:4};case nr:case od:case Ni:return{byteLength:4,components:1};case t0:case n0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Wv,Hm,Xv,Dc,Yv,Ga,Er,gn,Nt,To,Ls,Oc,zm,Gm,qn,wo,qv,$v,td,Kv,Zv,ni,jv,Jv,Vm,pi,Qv,e_,t_,nd,n_,i_,r_,s_,o_,Th,wh,Ah,Ta,Rh,Ch,Ih,Ph,Wm,a_,l_,Sr,Xm,Ym,qm,$m,Km,Zm,jm,Tm,c_,Jm,Ao,Va,id,rd,vr,Bi,wa,rn,sd,Ro,sn,Wa,ii,Mi,Qm,e0,Xa,od,nr,Ni,ir,ad,ld,Co,t0,n0,i0,r0,Hi,Yr,es,cd,ud,Ns,hd,dd,Uc,Fc,Bc,kc,fd,pd,md,gd,xd,vd,_d,yd,bd,Hc,Ed,Sd,Md,Td,wd,Ad,Rd,Cd,Id,Pd,Ld,Nd,Dd,Od,Ud,Fd,Bd,kd,Hd,zd,zc,Gd,co,uo,Sh,wm,Am,Rm,Cm,u_,s0,Gc,Ya,h_,Vd,d_,qt,Rn,Zt,ec,Ut,Mh,f_,p_,m_,g_,o0,x_,v_,a0,l0,c0,ts,u0,ki,Aa,Jx,Ca,E_,_r,Jn,Qx,Zl,ho,Cn,pe,ei,L,Jp,ev,it,Qp,tv,nv,bt,ua,Lh,sM,fo,oM,tm,Mn,Rt,Nh,zn,nc,Dh,Le,ha,Ki,aM,lM,ys,Zu,Ci,iv,rv,Qi,ic,cM,sv,da,Br,ju,Hl,uM,hM,ov,av,lv,cv,dM,fa,nm,on,Ke,fM,Ia,S_,bs,Ju,ye,Qn,er,Zi,kr,rm,Hr,pa,ma,uv,sm,om,am,lm,cm,um,ws,di,zr,ji,Qu,ga,xa,va,Es,Ss,ro,zl,eh,th,so,Sn,nh,pM,nn,rc,sc,De,mM,Gl,dm,bi,gM,Fi,fm,_a,Ii,Vl,Hn,pt,po,hi,As,pm,xM,vM,Ji,_M,Ei,Gr,mm,ih,rh,mo,ti,dv,oo,sh,fv,oh,ah,lh,gm,ch,pv,uh,ze,Wl,mv,gv,bM,xv,dh,xm,vv,vm,oc,Pa,Rs,_v,EM,ac,Xn,ya,yv,fh,bv,SM,Xl,Yl,It,ao,MM,ph,Cs,Ev,Oh,Is,Uh,Fh,Sv,ql,mh,_m,Mv,go,Tv,wv,xo,lc,La,Av,Im,xh,vh,cc,Na,uc,hc,qr,dc,fc,an,pc,mc,Gn,vo,Bh,Pi,Da,kh,Cv,Iv,ym,bm,Em,Oa,gc,Hh,xc,zh,vc,_c,yc,Gh,Vh,_o,Ua,Nm,Wr,bo,KM,Eo,Mc,ot,Yn,So,Tc,Xd,JM,QM,Pe,Wh,Mo,fi,Xh,Yh,yr,qh,$h,Kh,Zh,Si,$r,wc,Kr,jh,Zr,jr,Ps,Ac,xr,Jh,C_,br,Vr,Dm,Ba,ba,Qh,Jr,ka,Sm,Hv,zv,Ha,bh,Eh,gr,Rc,Ms,Gv,Vv,mn,Om,Cc,Um,Ic,Li,Fm,Pc,Qr,tr,Mm,Lc,Ea,Sa,za,ed,x0,oT,v0,aT,lT,cT,uT,hT,dT,fT,Bm,Wt,OP,Nc,km,y0=Ye(()=>{Wv=0,Hm=1,Xv=2,Dc=1,Yv=2,Ga=3,Er=0,gn=1,Nt=2,To=0,Ls=1,Oc=2,zm=3,Gm=4,qn=5,wo=100,qv=101,$v=102,td=103,Kv=104,Zv=200,ni=201,jv=202,Jv=203,Vm=204,pi=205,Qv=206,e_=207,t_=208,nd=209,n_=210,i_=211,r_=212,s_=213,o_=214,Th=0,wh=1,Ah=2,Ta=3,Rh=4,Ch=5,Ih=6,Ph=7,Wm=0,a_=1,l_=2,Sr=0,Xm=1,Ym=2,qm=3,$m=4,Km=5,Zm=6,jm=7,Tm="attached",c_="detached",Jm=300,Ao=301,Va=302,id=303,rd=304,vr=1e3,Bi=1001,wa=1002,rn=1003,sd=1004,Ro=1005,sn=1006,Wa=1007,ii=1008,Mi=1009,Qm=1010,e0=1011,Xa=1012,od=1013,nr=1014,Ni=1015,ir=1016,ad=1017,ld=1018,Co=1020,t0=35902,n0=35899,i0=1021,r0=1022,Hi=1023,Yr=1026,es=1027,cd=1028,ud=1029,Ns=1030,hd=1031,dd=1033,Uc=33776,Fc=33777,Bc=33778,kc=33779,fd=35840,pd=35841,md=35842,gd=35843,xd=36196,vd=37492,_d=37496,yd=37488,bd=37489,Hc=37490,Ed=37491,Sd=37808,Md=37809,Td=37810,wd=37811,Ad=37812,Rd=37813,Cd=37814,Id=37815,Pd=37816,Ld=37817,Nd=37818,Dd=37819,Od=37820,Ud=37821,Fd=36492,Bd=36494,kd=36495,Hd=36283,zd=36284,zc=36285,Gd=36286,co=2300,uo=2301,Sh=2302,wm=2303,Am=2400,Rm=2401,Cm=2402,u_=2500,s0=0,Gc=1,Ya=2,h_=3200,Vd=0,d_=1,qt="",Rn="srgb",Zt="srgb-linear",ec="linear",Ut="srgb",Mh=7680,f_=519,p_=512,m_=513,g_=514,o0=515,x_=516,v_=517,a0=518,l0=519,c0=35044,ts=35048,u0="300 es",ki=2e3,Aa=2001;Jx={},Ca=null;E_={[Th]:Th,[Ah]:Ih,[Rh]:Rh,[Ta]:Ch,[wh]:wh,[Ih]:Ah,[Ph]:Ph,[Ch]:Ta},_r=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qx=1234567,Zl=Math.PI/180,ho=180/Math.PI;Cn={DEG2RAD:Zl,RAD2DEG:ho,generateUUID:rr,clamp:vt,euclideanModulo:h0,mapLinear:VS,inverseLerp:WS,lerp:jl,damp:XS,pingpong:YS,smoothstep:qS,smootherstep:$S,randInt:KS,randFloat:ZS,randFloatSpread:jS,seededRandom:JS,degToRad:QS,radToDeg:eM,isPowerOfTwo:tM,ceilPowerOfTwo:nM,floorPowerOfTwo:d0,setQuaternionFromProperEuler:iM,normalize:p0,denormalize:f0},pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ei=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],d=s[o+0],f=s[o+1],m=s[o+2],_=s[o+3];if(h!==_||l!==d||c!==f||u!==m){let g=l*d+c*f+u*m+h*_;g<0&&(d=-d,f=-f,m=-m,_=-_,g=-g);let p=1-a;if(g<.9995){let x=Math.acos(g),v=Math.sin(x);p=Math.sin(p*x)/v,a=Math.sin(a*x)/v,l=l*p+d*a,c=c*p+f*a,u=u*p+m*a,h=h*p+_*a}else{l=l*p+d*a,c=c*p+f*a,u=u*p+m*a,h=h*p+_*a;let x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],d=s[o+1],f=s[o+2],m=s[o+3];return e[t]=a*m+u*h+l*f-c*d,e[t+1]=l*m+u*d+c*h-a*f,e[t+2]=c*m+u*f+a*d-l*h,e[t+3]=u*m-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),d=l(i/2),f=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ev.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ev.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Jp.copy(this).projectOnVector(e),this.sub(Jp)}reflect(e){return this.sub(Jp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jp=new L,ev=new ei,it=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],m=i[8],_=r[0],g=r[3],p=r[6],x=r[1],v=r[4],y=r[7],S=r[2],M=r[5],b=r[8];return s[0]=o*_+a*x+l*S,s[3]=o*g+a*v+l*M,s[6]=o*p+a*y+l*b,s[1]=c*_+u*x+h*S,s[4]=c*g+u*v+h*M,s[7]=c*p+u*y+h*b,s[2]=d*_+f*x+m*S,s[5]=d*g+f*v+m*M,s[8]=d*p+f*y+m*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,f=c*s-o*l,m=t*h+i*d+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=h*_,e[1]=(r*c-u*i)*_,e[2]=(a*i-r*o)*_,e[3]=d*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return lo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qp.makeScale(e,t)),this}rotate(e){return lo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qp.makeRotation(-e)),this}translate(e,t){return lo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qp=new it,tv=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nv=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);bt=rM();Lh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ua===void 0&&(ua=Ra("canvas")),ua.width=e.width,ua.height=e.height;let r=ua.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ua}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ra("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Xr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xr(t[i]/255)*255):t[i]=Xr(t[i]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sM=0,fo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sM++}),this.uuid=rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(em(r[o].image)):s.push(em(r[o]))}else s=em(r);i.url=s}return t||(e.images[this.uuid]=i),i}};oM=0,tm=new L,Mn=class n extends _r{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Bi,r=Bi,s=sn,o=ii,a=Hi,l=Mi,c=n.DEFAULT_ANISOTROPY,u=qt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:oM++}),this.uuid=rr(),this.name="",this.source=new fo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tm).x}get height(){return this.source.getSize(tm).y}get depth(){return this.source.getSize(tm).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vr:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vr:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Jm;Mn.DEFAULT_ANISOTROPY=1;Rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(f+1)/2,S=(p+1)/2,M=(u+d)/4,b=(h+_)/4,E=(m+g)/4;return v>y&&v>S?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=M/i,s=b/i):y>S?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=M/r,s=E/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=b/s,r=E/s),this.set(i,r,s,t),this}let x=Math.sqrt((g-m)*(g-m)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(h-_)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nh=class extends _r{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Mn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new fo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends Nh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},nc=class extends Mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Dh=class extends Mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Le=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,l,c,u,h,d,f,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,d,f,m,_,g)}set(e,t,i,r,s,o,a,l,c,u,h,d,f,m,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/ha.setFromMatrixColumn(e,0).length(),s=1/ha.setFromMatrixColumn(e,1).length(),o=1/ha.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,f=o*h,m=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+m*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,m=c*u,_=c*h;t[0]=d+_*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,m=c*u,_=c*h;t[0]=d-_*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,m=a*u,_=a*h;t[0]=l*u,t[4]=m*c-f,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=_-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+m,t[10]=d-_*h}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(aM,e,lM)}lookAt(e,t,i){let r=this.elements;return Ci.subVectors(e,t),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),ys.crossVectors(i,Ci),ys.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),ys.crossVectors(i,Ci)),ys.normalize(),Zu.crossVectors(Ci,ys),r[0]=ys.x,r[4]=Zu.x,r[8]=Ci.x,r[1]=ys.y,r[5]=Zu.y,r[9]=Ci.y,r[2]=ys.z,r[6]=Zu.z,r[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],x=i[3],v=i[7],y=i[11],S=i[15],M=r[0],b=r[4],E=r[8],R=r[12],w=r[1],I=r[5],B=r[9],V=r[13],D=r[2],W=r[6],k=r[10],C=r[14],N=r[3],O=r[7],U=r[11],F=r[15];return s[0]=o*M+a*w+l*D+c*N,s[4]=o*b+a*I+l*W+c*O,s[8]=o*E+a*B+l*k+c*U,s[12]=o*R+a*V+l*C+c*F,s[1]=u*M+h*w+d*D+f*N,s[5]=u*b+h*I+d*W+f*O,s[9]=u*E+h*B+d*k+f*U,s[13]=u*R+h*V+d*C+f*F,s[2]=m*M+_*w+g*D+p*N,s[6]=m*b+_*I+g*W+p*O,s[10]=m*E+_*B+g*k+p*U,s[14]=m*R+_*V+g*C+p*F,s[3]=x*M+v*w+y*D+S*N,s[7]=x*b+v*I+y*W+S*O,s[11]=x*E+v*B+y*k+S*U,s[15]=x*R+v*V+y*C+S*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15],x=l*f-c*d,v=a*f-c*h,y=a*d-l*h,S=o*f-c*u,M=o*d-l*u,b=o*h-a*u;return t*(_*x-g*v+p*y)-i*(m*x-g*S+p*M)+r*(m*v-_*S+p*b)-s*(m*y-_*M+g*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],x=t*a-i*o,v=t*l-r*o,y=t*c-s*o,S=i*l-r*a,M=i*c-s*a,b=r*c-s*l,E=u*_-h*m,R=u*g-d*m,w=u*p-f*m,I=h*g-d*_,B=h*p-f*_,V=d*p-f*g,D=x*V-v*B+y*I+S*w-M*R+b*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/D;return e[0]=(a*V-l*B+c*I)*W,e[1]=(r*B-i*V-s*I)*W,e[2]=(_*b-g*M+p*S)*W,e[3]=(d*M-h*b-f*S)*W,e[4]=(l*w-o*V-c*R)*W,e[5]=(t*V-r*w+s*R)*W,e[6]=(g*y-m*b-p*v)*W,e[7]=(u*b-d*y+f*v)*W,e[8]=(o*B-a*w+c*E)*W,e[9]=(i*w-t*B-s*E)*W,e[10]=(m*M-_*y+p*x)*W,e[11]=(h*y-u*M-f*x)*W,e[12]=(a*R-o*I-l*E)*W,e[13]=(t*I-i*R+r*E)*W,e[14]=(_*v-m*S-g*x)*W,e[15]=(u*S-h*v+d*x)*W,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,d=s*c,f=s*u,m=s*h,_=o*u,g=o*h,p=a*h,x=l*c,v=l*u,y=l*h,S=i.x,M=i.y,b=i.z;return r[0]=(1-(_+p))*S,r[1]=(f+y)*S,r[2]=(m-v)*S,r[3]=0,r[4]=(f-y)*M,r[5]=(1-(d+p))*M,r[6]=(g+x)*M,r[7]=0,r[8]=(m+v)*b,r[9]=(g-x)*b,r[10]=(1-(d+_))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=ha.set(r[0],r[1],r[2]).length(),a=ha.set(r[4],r[5],r[6]).length(),l=ha.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ki.copy(this);let c=1/o,u=1/a,h=1/l;return Ki.elements[0]*=c,Ki.elements[1]*=c,Ki.elements[2]*=c,Ki.elements[4]*=u,Ki.elements[5]*=u,Ki.elements[6]*=u,Ki.elements[8]*=h,Ki.elements[9]*=h,Ki.elements[10]*=h,t.setFromRotationMatrix(Ki),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=ki,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r),m,_;if(l)m=s/(o-s),_=o*s/(o-s);else if(a===ki)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Aa)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ki,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),f=-(i+r)/(i-r),m,_;if(l)m=1/(o-s),_=o/(o-s);else if(a===ki)m=-2/(o-s),_=-(o+s)/(o-s);else if(a===Aa)m=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ha=new L,Ki=new Le,aM=new L(0,0,0),lM=new L(1,1,1),ys=new L,Zu=new L,Ci=new L,iv=new Le,rv=new ei,Qi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return iv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(iv,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rv.setFromEuler(this),this.setFromQuaternion(rv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qi.DEFAULT_ORDER="XYZ";ic=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cM=0,sv=new L,da=new ei,Br=new Le,ju=new L,Hl=new L,uM=new L,hM=new ei,ov=new L(1,0,0),av=new L(0,1,0),lv=new L(0,0,1),cv={type:"added"},dM={type:"removed"},fa={type:"childadded",child:null},nm={type:"childremoved",child:null},on=class n extends _r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cM++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Qi,i=new ei,r=new L(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Le},normalMatrix:{value:new it}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return da.setFromAxisAngle(e,t),this.quaternion.multiply(da),this}rotateOnWorldAxis(e,t){return da.setFromAxisAngle(e,t),this.quaternion.premultiply(da),this}rotateX(e){return this.rotateOnAxis(ov,e)}rotateY(e){return this.rotateOnAxis(av,e)}rotateZ(e){return this.rotateOnAxis(lv,e)}translateOnAxis(e,t){return sv.copy(e).applyQuaternion(this.quaternion),this.position.add(sv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ov,e)}translateY(e){return this.translateOnAxis(av,e)}translateZ(e){return this.translateOnAxis(lv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Br.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ju.copy(e):ju.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Hl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Br.lookAt(Hl,ju,this.up):Br.lookAt(ju,Hl,this.up),this.quaternion.setFromRotationMatrix(Br),r&&(Br.extractRotation(r.matrixWorld),da.setFromRotationMatrix(Br),this.quaternion.premultiply(da.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cv),fa.child=e,this.dispatchEvent(fa),fa.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dM),nm.child=e,this.dispatchEvent(nm),nm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Br.multiply(e.parent.matrixWorld)),e.applyMatrix4(Br),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cv),fa.child=e,this.dispatchEvent(fa),fa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hl,e,uM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hl,hM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};on.DEFAULT_UP=new L(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Ke=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},fM={type:"move"},Ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fM)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ke;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},S_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Ju={h:0,s:0,l:0};ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,bt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=bt.workingColorSpace){if(e=h0(e,1),t=vt(t,0,1),i=vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=im(o,s,e+1/3),this.g=im(o,s,e),this.b=im(o,s,e-1/3)}return bt.colorSpaceToWorking(this,r),this}setStyle(e,t=Rn){function i(s){s!==void 0&&parseFloat(s)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){let i=S_[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xr(e.r),this.g=Xr(e.g),this.b=Xr(e.b),this}copyLinearToSRGB(e){return this.r=Ma(e.r),this.g=Ma(e.g),this.b=Ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return bt.workingToColorSpace(Qn.copy(this),e),Math.round(vt(Qn.r*255,0,255))*65536+Math.round(vt(Qn.g*255,0,255))*256+Math.round(vt(Qn.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Qn.copy(this),t);let i=Qn.r,r=Qn.g,s=Qn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Qn.copy(this),t),e.r=Qn.r,e.g=Qn.g,e.b=Qn.b,e}getStyle(e=Rn){bt.workingToColorSpace(Qn.copy(this),e);let t=Qn.r,i=Qn.g,r=Qn.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(Ju);let i=jl(bs.h,Ju.h,t),r=jl(bs.s,Ju.s,t),s=jl(bs.l,Ju.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new ye;ye.NAMES=S_;er=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zi=new L,kr=new L,rm=new L,Hr=new L,pa=new L,ma=new L,uv=new L,sm=new L,om=new L,am=new L,lm=new Rt,cm=new Rt,um=new Rt,ws=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Zi.subVectors(e,t),r.cross(Zi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Zi.subVectors(r,t),kr.subVectors(i,t),rm.subVectors(e,t);let o=Zi.dot(Zi),a=Zi.dot(kr),l=Zi.dot(rm),c=kr.dot(kr),u=kr.dot(rm),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,m=(o*u-a*l)*d;return s.set(1-f-m,m,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Hr)===null?!1:Hr.x>=0&&Hr.y>=0&&Hr.x+Hr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Hr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Hr.x),l.addScaledVector(o,Hr.y),l.addScaledVector(a,Hr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return lm.setScalar(0),cm.setScalar(0),um.setScalar(0),lm.fromBufferAttribute(e,t),cm.fromBufferAttribute(e,i),um.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(lm,s.x),o.addScaledVector(cm,s.y),o.addScaledVector(um,s.z),o}static isFrontFacing(e,t,i,r){return Zi.subVectors(i,t),kr.subVectors(e,t),Zi.cross(kr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zi.subVectors(this.c,this.b),kr.subVectors(this.a,this.b),Zi.cross(kr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;pa.subVectors(r,i),ma.subVectors(s,i),sm.subVectors(e,i);let l=pa.dot(sm),c=ma.dot(sm);if(l<=0&&c<=0)return t.copy(i);om.subVectors(e,r);let u=pa.dot(om),h=ma.dot(om);if(u>=0&&h<=u)return t.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(pa,o);am.subVectors(e,s);let f=pa.dot(am),m=ma.dot(am);if(m>=0&&f<=m)return t.copy(s);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(ma,a);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return uv.subVectors(s,r),a=(h-u)/(h-u+(f-m)),t.copy(r).addScaledVector(uv,a);let p=1/(g+_+d);return o=_*p,a=d*p,t.copy(i).addScaledVector(pa,o).addScaledVector(ma,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},di=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ji):ji.fromBufferAttribute(s,o),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qu.copy(i.boundingBox)),Qu.applyMatrix4(e.matrixWorld),this.union(Qu)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zl),eh.subVectors(this.max,zl),ga.subVectors(e.a,zl),xa.subVectors(e.b,zl),va.subVectors(e.c,zl),Es.subVectors(xa,ga),Ss.subVectors(va,xa),ro.subVectors(ga,va);let t=[0,-Es.z,Es.y,0,-Ss.z,Ss.y,0,-ro.z,ro.y,Es.z,0,-Es.x,Ss.z,0,-Ss.x,ro.z,0,-ro.x,-Es.y,Es.x,0,-Ss.y,Ss.x,0,-ro.y,ro.x,0];return!hm(t,ga,xa,va,eh)||(t=[1,0,0,0,1,0,0,0,1],!hm(t,ga,xa,va,eh))?!1:(th.crossVectors(Es,Ss),t=[th.x,th.y,th.z],hm(t,ga,xa,va,eh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zr=[new L,new L,new L,new L,new L,new L,new L,new L],ji=new L,Qu=new di,ga=new L,xa=new L,va=new L,Es=new L,Ss=new L,ro=new L,zl=new L,eh=new L,th=new L,so=new L;Sn=new L,nh=new pe,pM=0,nn=class extends _r{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=c0,this.updateRanges=[],this.gpuType=Ni,this.version=0,this._normalizationScale=e!==void 0?Wd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)nh.fromBufferAttribute(this,t),nh.applyMatrix3(e),this.setXY(t,nh.x,nh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix3(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):f0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):p0(e,this.array)}},rc=class extends nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},sc=class extends nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},De=class extends nn{constructor(e,t,i){super(new Float32Array(e),t,i)}},mM=new di,Gl=new L,dm=new L,bi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):mM.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gl.subVectors(e,this.center);let t=Gl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Gl,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gl.copy(e.center).add(dm)),this.expandByPoint(Gl.copy(e.center).sub(dm))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gM=0,Fi=new Le,fm=new on,_a=new L,Ii=new di,Vl=new di,Hn=new L,pt=class n extends _r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gM++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zS(e)?sc:rc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new it().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fi.makeRotationFromQuaternion(e),this.applyMatrix4(Fi),this}rotateX(e){return Fi.makeRotationX(e),this.applyMatrix4(Fi),this}rotateY(e){return Fi.makeRotationY(e),this.applyMatrix4(Fi),this}rotateZ(e){return Fi.makeRotationZ(e),this.applyMatrix4(Fi),this}translate(e,t,i){return Fi.makeTranslation(e,t,i),this.applyMatrix4(Fi),this}scale(e,t,i){return Fi.makeScale(e,t,i),this.applyMatrix4(Fi),this}lookAt(e){return fm.lookAt(e),fm.updateMatrix(),this.applyMatrix4(fm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_a).negate(),this.translate(_a.x,_a.y,_a.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new De(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Ii.setFromBufferAttribute(s),this.morphTargetsRelative?(Hn.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(Hn),Hn.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(Hn)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Ii.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Vl.setFromBufferAttribute(a),this.morphTargetsRelative?(Hn.addVectors(Ii.min,Vl.min),Ii.expandByPoint(Hn),Hn.addVectors(Ii.max,Vl.max),Ii.expandByPoint(Hn)):(Ii.expandByPoint(Vl.min),Ii.expandByPoint(Vl.max))}Ii.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Hn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Hn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Hn.fromBufferAttribute(a,c),l&&(_a.fromBufferAttribute(e,c),Hn.add(_a)),r=Math.max(r,i.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new L,l[R]=new L;let u=new L,h=new L,d=new L,f=new pe,m=new pe,_=new pe,g=new L,p=new L;function x(R,w,I){c[R]=c[w]=c[I]=1,u.fromBufferAttribute(i,R),h.fromBufferAttribute(i,w),d.fromBufferAttribute(i,I),f.fromBufferAttribute(s,R),m.fromBufferAttribute(s,w),_.fromBufferAttribute(s,I),h.sub(u),d.sub(u),m.sub(f),_.sub(f);let B=1/(m.x*_.y-_.x*m.y);isFinite(B)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(B),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(B),a[R].add(g),a[w].add(g),a[I].add(g),l[R].add(p),l[w].add(p),l[I].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,w=v.length;R<w;++R){let I=v[R],B=I.start,V=I.count;for(let D=B,W=B+V;D<W;D+=3)x(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new L,S=new L,M=new L,b=new L;function E(R){M.fromBufferAttribute(r,R),b.copy(M);let w=a[R];y.copy(w),y.sub(M.multiplyScalar(M.dot(w))).normalize(),S.crossVectors(b,w);let B=S.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,B)}for(let R=0,w=i.count;R<w;++R)c[R]&&E(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new L,s=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Hn.fromBufferAttribute(e,t),Hn.normalize(),e.setXYZ(t,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new nn(d,u,h)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},po=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=c0,this.updateRanges=[],this.version=0,this.uuid=rr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hv(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hv(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};hi=new L,As=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Wd(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)hi.fromBufferAttribute(this,t),hi.applyMatrix4(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)hi.fromBufferAttribute(this,t),hi.applyNormalMatrix(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)hi.fromBufferAttribute(this,t),hi.transformDirection(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){tc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){tc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):f0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):p0(e,this.data.array)}},pm=new L,xM=new L,vM=new it,Ji=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=pm.subVectors(i,t).cross(xM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(pm),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||vM.getNormalMatrix(e),r=this.coplanarPoint(pm).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_M=0,Ei=class extends _r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_M++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=Ls,this.side=Er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vm,this.blendDst=pi,this.blendEquation=wo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=f_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mh,this.stencilZFail=Mh,this.stencilZPass=Mh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ji().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gr=new L,mm=new L,ih=new L,rh=new L,mo=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gr.copy(this.origin).addScaledVector(this.direction,t),Gr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){mm.copy(e).add(t).multiplyScalar(.5),ih.copy(t).sub(e).normalize(),rh.copy(this.origin).sub(mm);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ih),a=rh.dot(this.direction),l=-rh.dot(ih),c=rh.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*l-a,d=o*a-l,m=s*u,h>=0)if(d>=-m)if(d<=m){let _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(mm).addScaledVector(ih,d),f}intersectSphere(e,t){if(e.radius<0)return null;Gr.subVectors(e.center,this.origin);let i=Gr.dot(this.direction),r=Gr.dot(Gr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Gr)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,m=t.x-o.x,_=t.y-o.y,g=t.z-o.z,p=i.x-o.x,x=i.y-o.y,v=i.z-o.z,y=Math.abs(l),S=Math.abs(c),M=Math.abs(u),b,E,R,w,I,B,V,D,W,k,C,N;if(y>=S&&y>=M?(R=l,B=h,W=m,N=p,l>=0?(b=c,E=u,w=d,I=f,V=_,D=g,k=x,C=v):(b=u,E=c,w=f,I=d,V=g,D=_,k=v,C=x)):S>=M?(R=c,B=d,W=_,N=x,c>=0?(b=u,E=l,w=f,I=h,V=g,D=m,k=v,C=p):(b=l,E=u,w=h,I=f,V=m,D=g,k=p,C=v)):(R=u,B=f,W=g,N=v,u>=0?(b=l,E=c,w=h,I=d,V=m,D=_,k=p,C=x):(b=c,E=l,w=d,I=h,V=_,D=m,k=x,C=p)),R===0)return null;let O=b/R,U=E/R,F=1/R,Q=w-O*B,ue=I-U*B,q=V-O*W,ee=D-U*W,z=k-O*N,$=C-U*N,K=z*ee-$*q,Y=Q*$-ue*z,le=q*ue-ee*Q;if(r){if(K<0||Y<0||le<0)return null}else if((K<0||Y<0||le<0)&&(K>0||Y>0||le>0))return null;let te=K+Y+le;if(te===0)return null;let xe=F*(K*B+Y*W+le*N);return(te>0?xe<0:xe>0)?null:this.at(xe/te,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ti=class extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=Wm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},dv=new Le,oo=new mo,sh=new bi,fv=new L,oh=new L,ah=new L,lh=new L,gm=new L,ch=new L,pv=new L,uh=new L,ze=class extends on{constructor(e=new pt,t=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){ch.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(gm.fromBufferAttribute(h,e),o?ch.addScaledVector(gm,u):ch.addScaledVector(gm.sub(t),u))}t.add(ch)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sh.copy(i.boundingSphere),sh.applyMatrix4(s),oo.copy(e.ray).recast(e.near),!(sh.containsPoint(oo.origin)===!1&&(oo.intersectSphere(sh,fv)===null||oo.origin.distanceToSquared(fv)>(e.far-e.near)**2))&&(dv.copy(s).invert(),oo.copy(e.ray).applyMatrix4(dv),!(i.boundingBox!==null&&oo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,oo)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,S=v;y<S;y+=3){let M=a.getX(y),b=a.getX(y+1),E=a.getX(y+2);r=hh(this,p,e,i,c,u,h,M,b,E),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let x=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);r=hh(this,o,e,i,c,u,h,x,v,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,S=v;y<S;y+=3){let M=y,b=y+1,E=y+2;r=hh(this,p,e,i,c,u,h,M,b,E),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let x=g,v=g+1,y=g+2;r=hh(this,o,e,i,c,u,h,x,v,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};Wl=new Rt,mv=new Rt,gv=new Rt,bM=new Rt,xv=new Le,dh=new L,xm=new bi,vv=new Le,vm=new mo,oc=class extends ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tm,this.bindMatrix=new Le,this.bindMatrixInverse=new Le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new di),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,dh),this.boundingBox.expandByPoint(dh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,dh),this.boundingSphere.expandByPoint(dh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xm.copy(this.boundingSphere),xm.applyMatrix4(r),e.ray.intersectsSphere(xm)!==!1&&(vv.copy(r).invert(),vm.copy(e.ray).applyMatrix4(vv),!(this.boundingBox!==null&&vm.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vm)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Rt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Tm?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===c_?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;mv.fromBufferAttribute(r.attributes.skinIndex,e),gv.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Wl.copy(t),t.set(0,0,0,0)):(Wl.set(t.x,t.y,t.z,1),t.set(0,0,0)),Wl.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=gv.getComponent(s);if(o!==0){let a=mv.getComponent(s);xv.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(bM.copy(Wl).applyMatrix4(xv),o)}}return t.isVector4&&(t.w=Wl.w),t.applyMatrix4(this.bindMatrixInverse)}},Pa=class extends on{constructor(){super(),this.isBone=!0,this.type="Bone"}},Rs=class extends Mn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=rn,u=rn,h,d){super(null,o,a,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_v=new Le,EM=new Le,ac=class n{constructor(e=[],t=[]){this.uuid=rr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Le)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Le;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:EM;_v.multiplyMatrices(a,t[s]),_v.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Rs(t,e,e,Hi,Ni);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],o=t[s];o===void 0&&(Xe("Skeleton: No bone found with UUID:",s),o=new Pa),this.bones.push(o),this.boneInverses.push(new Le().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}},Xn=class extends nn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ya=new Le,yv=new Le,fh=[],bv=new di,SM=new Le,Xl=new ze,Yl=new bi,It=class extends ze{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,SM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ya),bv.copy(e.boundingBox).applyMatrix4(ya),this.boundingBox.union(bv)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ya),Yl.copy(e.boundingSphere).applyMatrix4(ya),this.boundingSphere.union(Yl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Xl.geometry=this.geometry,Xl.material=this.material,Xl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yl.copy(this.boundingSphere),Yl.applyMatrix4(i),e.ray.intersectsSphere(Yl)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ya),yv.multiplyMatrices(i,ya),Xl.matrixWorld=yv,Xl.raycast(e,fh);for(let o=0,a=fh.length;o<a;o++){let l=fh[o];l.instanceId=s,l.object=this,t.push(l)}fh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rs(new Float32Array(r*this.count),r,this.count,cd,Ni));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ao=new bi,MM=new pe(.5,.5),ph=new L,Cs=class{constructor(e=new Ji,t=new Ji,i=new Ji,r=new Ji,s=new Ji,o=new Ji){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ki,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],f=s[7],m=s[8],_=s[9],g=s[10],p=s[11],x=s[12],v=s[13],y=s[14],S=s[15];if(r[0].setComponents(c-o,f-u,p-m,S-x).normalize(),r[1].setComponents(c+o,f+u,p+m,S+x).normalize(),r[2].setComponents(c+a,f+h,p+_,S+v).normalize(),r[3].setComponents(c-a,f-h,p-_,S-v).normalize(),i)r[4].setComponents(l,d,g,y).normalize(),r[5].setComponents(c-l,f-d,p-g,S-y).normalize();else if(r[4].setComponents(c-l,f-d,p-g,S-y).normalize(),t===ki)r[5].setComponents(c+l,f+d,p+g,S+y).normalize();else if(t===Aa)r[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ao.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ao.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ao)}intersectsSprite(e){ao.center.set(0,0,0);let t=MM.distanceTo(e.center);return ao.radius=.7071067811865476+t,ao.applyMatrix4(e.matrixWorld),this.intersectsSphere(ao)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ph.x=r.normal.x>0?e.max.x:e.min.x,ph.y=r.normal.y>0?e.max.y:e.min.y,ph.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ph)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ev=new Le,Oh=class n{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Ev.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Cs),i[r].setFromProjectionMatrix(Ev,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Cs),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}},Is=class extends Ei{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Uh=new L,Fh=new L,Sv=new Le,ql=new mo,mh=new bi,_m=new L,Mv=new L,go=class extends on{constructor(e=new pt,t=new Is){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Uh.fromBufferAttribute(t,r-1),Fh.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Uh.distanceTo(Fh);e.setAttribute("lineDistance",new De(i,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),mh.copy(i.boundingSphere),mh.applyMatrix4(r),mh.radius+=s,e.ray.intersectsSphere(mh)===!1)return;Sv.copy(r).invert(),ql.copy(e.ray).applyMatrix4(Sv);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){let p=u.getX(_),x=u.getX(_+1),v=gh(this,e,ql,l,p,x,_);v&&t.push(v)}if(this.isLineLoop){let _=u.getX(m-1),g=u.getX(f),p=gh(this,e,ql,l,_,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){let p=gh(this,e,ql,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=gh(this,e,ql,l,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};Tv=new L,wv=new L,xo=class extends go{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Tv.fromBufferAttribute(t,r),wv.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Tv.distanceTo(wv);e.setAttribute("lineDistance",new De(i,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},lc=class extends go{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},La=class extends Ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Av=new Le,Im=new mo,xh=new bi,vh=new L,cc=class extends on{constructor(e=new pt,t=new La){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xh.copy(i.boundingSphere),xh.applyMatrix4(r),xh.radius+=s,e.ray.intersectsSphere(xh)===!1)return;Av.copy(r).invert(),Im.copy(e.ray).applyMatrix4(Av);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,_=f;m<_;m++){let g=c.getX(m);vh.fromBufferAttribute(h,g),Rv(vh,g,l,r,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,_=f;m<_;m++)vh.fromBufferAttribute(h,m),Rv(vh,m,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};Na=class extends Mn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=rn,this.minFilter=rn,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new fo(Object.assign({},e.image)),this}},uc=class extends Mn{constructor(e=[],t=Ao,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hc=class extends Mn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qr=class extends Mn{constructor(e,t,i=nr,r,s,o,a=rn,l=rn,c,u=Yr,h=1){if(u!==Yr&&u!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},dc=class extends qr{constructor(e,t=nr,i=Ao,r,s,o=rn,a=rn,l,c=Yr){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fc=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},an=class n extends pt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(h,2));function m(_,g,p,x,v,y,S,M,b,E,R){let w=y/b,I=S/E,B=y/2,V=S/2,D=M/2,W=b+1,k=E+1,C=0,N=0,O=new L;for(let U=0;U<k;U++){let F=U*I-V;for(let Q=0;Q<W;Q++){let ue=Q*w-B;O[_]=ue*x,O[g]=F*v,O[p]=D,c.push(O.x,O.y,O.z),O[_]=0,O[g]=0,O[p]=M>0?1:-1,u.push(O.x,O.y,O.z),h.push(Q/b),h.push(1-U/E),C+=1}}for(let U=0;U<E;U++)for(let F=0;F<b;F++){let Q=d+F+W*U,ue=d+F+W*(U+1),q=d+(F+1)+W*(U+1),ee=d+(F+1)+W*U;l.push(Q,ue,ee),l.push(ue,q,ee),N+=6}a.addGroup(f,N,R),f+=N,d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},pc=class n extends pt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,m=i*2+s,_=r+1,g=new L,p=new L;for(let x=0;x<=m;x++){let v=0,y=0,S=0,M=0;if(x<=i){let R=x/i,w=R*Math.PI/2;y=-u-e*Math.cos(w),S=e*Math.sin(w),M=-e*Math.cos(w),v=R*h}else if(x<=i+s){let R=(x-i)/s;y=-u+R*t,S=e,M=0,v=h+R*d}else{let R=(x-i-s)/i,w=R*Math.PI/2;y=u+e*Math.sin(w),S=e*Math.cos(w),M=e*Math.sin(w),v=h+d+R*h}let b=Math.max(0,Math.min(1,v/f)),E=0;x===0?E=.5/r:x===m&&(E=-.5/r);for(let R=0;R<=r;R++){let w=R/r,I=w*Math.PI*2,B=Math.sin(I),V=Math.cos(I);p.x=-S*V,p.y=y,p.z=S*B,a.push(p.x,p.y,p.z),g.set(-S*V,M,S*B),g.normalize(),l.push(g.x,g.y,g.z),c.push(w+E,b)}if(x>0){let R=(x-1)*_;for(let w=0;w<r;w++){let I=R+w,B=R+w+1,V=x*_+w,D=x*_+w+1;o.push(I,B,V),o.push(B,D,V)}}}this.setIndex(o),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},mc=class n extends pt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new L,u=new pe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=i+h/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(a,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Gn=class n extends pt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],f=[],m=0,_=[],g=i/2,p=0;x(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new De(h,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(f,2));function x(){let y=new L,S=new L,M=0,b=(t-e)/i;for(let E=0;E<=s;E++){let R=[],w=E/s,I=w*(t-e)+e;for(let B=0;B<=r;B++){let V=B/r,D=V*l+a,W=Math.sin(D),k=Math.cos(D);S.x=I*W,S.y=-w*i+g,S.z=I*k,h.push(S.x,S.y,S.z),y.set(W,b,k).normalize(),d.push(y.x,y.y,y.z),f.push(V,1-w),R.push(m++)}_.push(R)}for(let E=0;E<r;E++)for(let R=0;R<s;R++){let w=_[R][E],I=_[R+1][E],B=_[R+1][E+1],V=_[R][E+1];(e>0||R!==0)&&(u.push(w,I,V),M+=3),(t>0||R!==s-1)&&(u.push(I,B,V),M+=3)}c.addGroup(p,M,0),p+=M}function v(y){let S=m,M=new pe,b=new L,E=0,R=y===!0?e:t,w=y===!0?1:-1;for(let B=1;B<=r;B++)h.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),m++;let I=m;for(let B=0;B<=r;B++){let D=B/r*l+a,W=Math.cos(D),k=Math.sin(D);b.x=R*k,b.y=g*w,b.z=R*W,h.push(b.x,b.y,b.z),d.push(0,w,0),M.x=W*.5+.5,M.y=k*.5*w+.5,f.push(M.x,M.y),m++}for(let B=0;B<r;B++){let V=S+B,D=I+B;y===!0?u.push(D,D+1,V):u.push(D+1,D,V),E+=3}c.addGroup(p,E,y===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vo=class n extends Gn{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bh=class n extends pt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(s.slice(),3)),this.setAttribute("uv",new De(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let v=new L,y=new L,S=new L;for(let M=0;M<t.length;M+=3)f(t[M+0],v),f(t[M+1],y),f(t[M+2],S),l(v,y,S,x)}function l(x,v,y,S){let M=S+1,b=[];for(let E=0;E<=M;E++){b[E]=[];let R=x.clone().lerp(y,E/M),w=v.clone().lerp(y,E/M),I=M-E;for(let B=0;B<=I;B++)B===0&&E===M?b[E][B]=R:b[E][B]=R.clone().lerp(w,B/I)}for(let E=0;E<M;E++)for(let R=0;R<2*(M-E)-1;R++){let w=Math.floor(R/2);R%2===0?(d(b[E][w+1]),d(b[E+1][w]),d(b[E][w])):(d(b[E][w+1]),d(b[E+1][w+1]),d(b[E+1][w]))}}function c(x){let v=new L;for(let y=0;y<s.length;y+=3)v.x=s[y+0],v.y=s[y+1],v.z=s[y+2],v.normalize().multiplyScalar(x),s[y+0]=v.x,s[y+1]=v.y,s[y+2]=v.z}function u(){let x=new L;for(let v=0;v<s.length;v+=3){x.x=s[v+0],x.y=s[v+1],x.z=s[v+2];let y=g(x)/2/Math.PI+.5,S=p(x)/Math.PI+.5;o.push(y,1-S)}m(),h()}function h(){for(let x=0;x<o.length;x+=6){let v=o[x+0],y=o[x+2],S=o[x+4],M=Math.max(v,y,S),b=Math.min(v,y,S);M>.9&&b<.1&&(v<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),S<.2&&(o[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function f(x,v){let y=x*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function m(){let x=new L,v=new L,y=new L,S=new L,M=new pe,b=new pe,E=new pe;for(let R=0,w=0;R<s.length;R+=9,w+=6){x.set(s[R+0],s[R+1],s[R+2]),v.set(s[R+3],s[R+4],s[R+5]),y.set(s[R+6],s[R+7],s[R+8]),M.set(o[w+0],o[w+1]),b.set(o[w+2],o[w+3]),E.set(o[w+4],o[w+5]),S.copy(x).add(v).add(y).divideScalar(3);let I=g(S);_(M,w+0,x,I),_(b,w+2,v,I),_(E,w+4,y,I)}}function _(x,v,y,S){S<0&&x.x===1&&(o[v]=x.x-1),y.x===0&&y.z===0&&(o[v]=S/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],d=i[r+1]-u,f=(o-u)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new pe:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,r=[],s=[],o=[],a=new L,l=new Le;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new L)}s[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(vt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(vt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],f*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Da=class extends Pi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new pe){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},kh=class extends Da{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};Cv=new L,Iv=new L,ym=new m0,bm=new m0,Em=new m0,Oa=class extends Pi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new L){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Iv.subVectors(r[0],r[1]).add(r[0]),c=Iv);let h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Cv.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Cv),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),ym.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,_,g),bm.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,_,g),Em.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,_,g)}else this.curveType==="catmullrom"&&(ym.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),bm.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Em.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(ym.calc(l),bm.calc(l),Em.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};gc=class extends Pi{constructor(e=new pe,t=new pe,i=new pe,r=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new pe){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ql(e,r.x,s.x,o.x,a.x),Ql(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hh=class extends Pi{constructor(e=new L,t=new L,i=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new L){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ql(e,r.x,s.x,o.x,a.x),Ql(e,r.y,s.y,o.y,a.y),Ql(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xc=class extends Pi{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zh=class extends Pi{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vc=class extends Pi{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Jl(e,r.x,s.x,o.x),Jl(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_c=class extends Pi{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Jl(e,r.x,s.x,o.x),Jl(e,r.y,s.y,o.y),Jl(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yc=class extends Pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(Pv(a,l.x,c.x,u.x,h.x),Pv(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new pe().fromArray(r))}return this}},Gh=Object.freeze({__proto__:null,ArcCurve:kh,CatmullRomCurve3:Oa,CubicBezierCurve:gc,CubicBezierCurve3:Hh,EllipseCurve:Da,LineCurve:xc,LineCurve3:zh,QuadraticBezierCurve:vc,QuadraticBezierCurve3:_c,SplineCurve:yc}),Vh=class extends Pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Gh[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},_o=class extends Vh{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new xc(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new vc(this.currentPoint.clone(),new pe(e,t),new pe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new gc(this.currentPoint.clone(),new pe(e,t),new pe(i,r),new pe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new yc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){let c=new Da(e,t,i,r,s,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ua=class extends _o{constructor(e){super(e),this.uuid=rr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new _o().fromJSON(r))}return this}};Nm=class{static triangulate(e,t,i=2){return LM(e,t,i)}},Wr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Nv(e),Dv(i,e);let o=e.length;t.forEach(Nv);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Dv(i,t[l]);let a=Nm.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};bo=class n extends pt{constructor(e=new Ua([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new De(r,3)),this.setAttribute("uv",new De(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:KM,v,y=!1,S,M,b,E;if(p){v=p.getSpacedPoints(u),y=!0,d=!1;let ie=p.isCatmullRomCurve3?p.closed:!1;S=p.computeFrenetFrames(u,ie),M=new L,b=new L,E=new L}d||(g=0,f=0,m=0,_=0);let R=a.extractPoints(c),w=R.shape,I=R.holes;if(!Wr.isClockWise(w)){w=w.reverse();for(let ie=0,de=I.length;ie<de;ie++){let he=I[ie];Wr.isClockWise(he)&&(I[ie]=he.reverse())}}function V(ie){let he=10000000000000001e-36,be=ie[0];for(let ge=1;ge<=ie.length;ge++){let je=ge%ie.length,Be=ie[je],at=Be.x-be.x,rt=Be.y-be.y,ut=at*at+rt*rt,G=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(be.x),Math.abs(be.y)),cn=he*G*G;if(ut<=cn){ie.splice(je,1),ge--;continue}be=Be}}V(w),I.forEach(V);let D=I.length,W=w;for(let ie=0;ie<D;ie++){let de=I[ie];w=w.concat(de)}function k(ie,de,he){return de||tt("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(de,he)}let C=w.length;function N(ie,de,he){let be,ge,je,Be=ie.x-de.x,at=ie.y-de.y,rt=he.x-ie.x,ut=he.y-ie.y,G=Be*Be+at*at,cn=Be*ut-at*rt;if(Math.abs(cn)>Number.EPSILON){let ht=Math.sqrt(G),Bt=Math.sqrt(rt*rt+ut*ut),Se=de.x-at/ht,un=de.y+Be/ht,Qe=he.x-ut/Bt,nt=he.y+rt/Bt,P=((Qe-Se)*ut-(nt-un)*rt)/(Be*ut-at*rt);be=Se+Be*P-ie.x,ge=un+at*P-ie.y;let T=be*be+ge*ge;if(T<=2)return new pe(be,ge);je=Math.sqrt(T/2)}else{let ht=!1;Be>Number.EPSILON?rt>Number.EPSILON&&(ht=!0):Be<-Number.EPSILON?rt<-Number.EPSILON&&(ht=!0):Math.sign(at)===Math.sign(ut)&&(ht=!0),ht?(be=-at,ge=Be,je=Math.sqrt(G)):(be=Be,ge=at,je=Math.sqrt(G/2))}return new pe(be/je,ge/je)}let O=[];for(let ie=0,de=W.length,he=de-1,be=ie+1;ie<de;ie++,he++,be++)he===de&&(he=0),be===de&&(be=0),O[ie]=N(W[ie],W[he],W[be]);let U=[],F,Q=O.concat();for(let ie=0,de=D;ie<de;ie++){let he=I[ie];F=[];for(let be=0,ge=he.length,je=ge-1,Be=be+1;be<ge;be++,je++,Be++)je===ge&&(je=0),Be===ge&&(Be=0),F[be]=N(he[be],he[je],he[Be]);U.push(F),Q=Q.concat(F)}let ue;if(g===0)ue=Wr.triangulateShape(W,I);else{let ie=[],de=[];for(let he=0;he<g;he++){let be=he/g,ge=f*Math.cos(be*Math.PI/2),je=m*Math.sin(be*Math.PI/2)+_;for(let Be=0,at=W.length;Be<at;Be++){let rt=k(W[Be],O[Be],je);Y(rt.x,rt.y,-ge),be===0&&ie.push(rt)}for(let Be=0,at=D;Be<at;Be++){let rt=I[Be];F=U[Be];let ut=[];for(let G=0,cn=rt.length;G<cn;G++){let ht=k(rt[G],F[G],je);Y(ht.x,ht.y,-ge),be===0&&ut.push(ht)}be===0&&de.push(ut)}}ue=Wr.triangulateShape(ie,de)}let q=ue.length,ee=m+_;for(let ie=0;ie<C;ie++){let de=d?k(w[ie],Q[ie],ee):w[ie];y?(b.copy(S.normals[0]).multiplyScalar(de.x),M.copy(S.binormals[0]).multiplyScalar(de.y),E.copy(v[0]).add(b).add(M),Y(E.x,E.y,E.z)):Y(de.x,de.y,0)}for(let ie=1;ie<=u;ie++)for(let de=0;de<C;de++){let he=d?k(w[de],Q[de],ee):w[de];y?(b.copy(S.normals[ie]).multiplyScalar(he.x),M.copy(S.binormals[ie]).multiplyScalar(he.y),E.copy(v[ie]).add(b).add(M),Y(E.x,E.y,E.z)):Y(he.x,he.y,h/u*ie)}for(let ie=g-1;ie>=0;ie--){let de=ie/g,he=f*Math.cos(de*Math.PI/2),be=m*Math.sin(de*Math.PI/2)+_;for(let ge=0,je=W.length;ge<je;ge++){let Be=k(W[ge],O[ge],be);Y(Be.x,Be.y,h+he)}for(let ge=0,je=I.length;ge<je;ge++){let Be=I[ge];F=U[ge];for(let at=0,rt=Be.length;at<rt;at++){let ut=k(Be[at],F[at],be);y?Y(ut.x,ut.y+v[u-1].y,v[u-1].x+he):Y(ut.x,ut.y,h+he)}}}z(),$();function z(){let ie=r.length/3;if(d){let de=0,he=C*de;for(let be=0;be<q;be++){let ge=ue[be];le(ge[2]+he,ge[1]+he,ge[0]+he)}de=u+g*2,he=C*de;for(let be=0;be<q;be++){let ge=ue[be];le(ge[0]+he,ge[1]+he,ge[2]+he)}}else{for(let de=0;de<q;de++){let he=ue[de];le(he[2],he[1],he[0])}for(let de=0;de<q;de++){let he=ue[de];le(he[0]+C*u,he[1]+C*u,he[2]+C*u)}}i.addGroup(ie,r.length/3-ie,0)}function $(){let ie=r.length/3,de=0;K(W,de),de+=W.length;for(let he=0,be=I.length;he<be;he++){let ge=I[he];K(ge,de),de+=ge.length}i.addGroup(ie,r.length/3-ie,1)}function K(ie,de){let he=ie.length;for(;--he>=0;){let be=he,ge=he-1;ge<0&&(ge=ie.length-1);for(let je=0,Be=u+g*2;je<Be;je++){let at=C*je,rt=C*(je+1),ut=de+be+at,G=de+ge+at,cn=de+ge+rt,ht=de+be+rt;te(ut,G,cn,ht)}}}function Y(ie,de,he){l.push(ie),l.push(de),l.push(he)}function le(ie,de,he){xe(ie),xe(de),xe(he);let be=r.length/3,ge=x.generateTopUV(i,r,be-3,be-2,be-1);Ee(ge[0]),Ee(ge[1]),Ee(ge[2])}function te(ie,de,he,be){xe(ie),xe(de),xe(be),xe(de),xe(he),xe(be);let ge=r.length/3,je=x.generateSideWallUV(i,r,ge-6,ge-3,ge-2,ge-1);Ee(je[0]),Ee(je[1]),Ee(je[3]),Ee(je[1]),Ee(je[2]),Ee(je[3])}function xe(ie){r.push(l[ie*3+0]),r.push(l[ie*3+1]),r.push(l[ie*3+2])}function Ee(ie){s.push(ie.x),s.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return ZM(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Gh[r.type]().fromJSON(r)),new n(i,e.options)}},KM={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new pe(s,o),new pe(a,l),new pe(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[r*3],f=e[r*3+1],m=e[r*3+2],_=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new pe(o,1-l),new pe(c,1-h),new pe(d,1-m),new pe(_,1-p)]:[new pe(a,1-l),new pe(u,1-h),new pe(f,1-m),new pe(g,1-p)]}};Eo=class n extends pt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=vt(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,h=new L,d=new pe,f=new L,m=new L,_=new L,g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let x=0;x<=t;x++){let v=i+x*u*r,y=Math.sin(v),S=Math.cos(v);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*y,h.y=e[M].y,h.z=e[M].x*S,o.push(h.x,h.y,h.z),d.x=x/t,d.y=M/(e.length-1),a.push(d.x,d.y);let b=l[3*M+0]*y,E=l[3*M+1],R=l[3*M+0]*S;c.push(b,E,R)}}for(let x=0;x<t;x++)for(let v=0;v<e.length-1;v++){let y=v+x*e.length,S=y,M=y+e.length,b=y+e.length+1,E=y+1;s.push(S,M,E),s.push(b,E,M)}this.setIndex(s),this.setAttribute("position",new De(o,3)),this.setAttribute("uv",new De(a,2)),this.setAttribute("normal",new De(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Mc=class n extends Bh{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ot=class n extends pt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,d=t/l,f=[],m=[],_=[],g=[];for(let p=0;p<u;p++){let x=p*d-o;for(let v=0;v<c;v++){let y=v*h-s;m.push(y,-x,0),_.push(0,0,1),g.push(v/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let v=x+c*p,y=x+c*(p+1),S=x+1+c*(p+1),M=x+1+c*p;f.push(v,y,M),f.push(y,S,M)}this.setIndex(f),this.setAttribute("position",new De(m,3)),this.setAttribute("normal",new De(_,3)),this.setAttribute("uv",new De(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Yn=class n extends pt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new L,d=new L,f=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){let x=[],v=p/i,y=o+v*a,S=e*Math.cos(y),M=Math.sqrt(e*e-S*S),b=0;p===0&&o===0?b=.5/t:p===i&&l===Math.PI&&(b=-.5/t);for(let E=0;E<=t;E++){let R=E/t,w=r+R*s;h.x=-M*Math.cos(w),h.y=S,h.z=M*Math.sin(w),m.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),g.push(R+b,1-v),x.push(c++)}u.push(x)}for(let p=0;p<i;p++)for(let x=0;x<t;x++){let v=u[p][x+1],y=u[p][x],S=u[p+1][x],M=u[p+1][x+1];(p!==0||o>0)&&f.push(v,y,M),(p!==i-1||l<Math.PI)&&f.push(y,S,M)}this.setIndex(f),this.setAttribute("position",new De(m,3)),this.setAttribute("normal",new De(_,3)),this.setAttribute("uv",new De(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},So=class n extends pt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],u=[],h=[],d=new L,f=new L,m=new L;for(let _=0;_<=i;_++){let g=o+_/i*a;for(let p=0;p<=r;p++){let x=p/r*s;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),m.subVectors(f,d).normalize(),u.push(m.x,m.y,m.z),h.push(p/r),h.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=r;g++){let p=(r+1)*_+g-1,x=(r+1)*(_-1)+g-1,v=(r+1)*(_-1)+g,y=(r+1)*_+g;l.push(p,x,y),l.push(x,v,y)}this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Tc=class n extends pt{constructor(e=new _c(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new pe,u=new L,h=[],d=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new De(h,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(f,2));function _(){for(let v=0;v<t;v++)g(v);g(s===!1?t:0),x(),p()}function g(v){u=e.getPointAt(v/t,u);let y=o.normals[v],S=o.binormals[v];for(let M=0;M<=r;M++){let b=M/r*Math.PI*2,E=Math.sin(b),R=-Math.cos(b);l.x=R*y.x+E*S.x,l.y=R*y.y+E*S.y,l.z=R*y.z+E*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let y=1;y<=r;y++){let S=(r+1)*(v-1)+(y-1),M=(r+1)*v+(y-1),b=(r+1)*v+y,E=(r+1)*(v-1)+y;m.push(S,M,E),m.push(M,b,E)}}function x(){for(let v=0;v<=t;v++)for(let y=0;y<=r;y++)c.x=v/t,c.y=y/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Gh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};Xd={clone:Io,merge:ri},JM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,QM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pe=class extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=JM,this.fragmentShader=QM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Io(e.uniforms),this.uniformsGroups=jM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new ye().setHex(r.value);break;case"v2":this.uniforms[i].value=new pe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new L().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Rt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new it().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Le().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Wh=class extends Pe{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Mo=class extends Ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vd,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fi=class extends Mo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return lo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){lo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Xh=class extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=h_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yh=class extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};yr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qh=class extends yr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Am,endingEnd:Am}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rm:s=e,a=2*t-i;break;case Cm:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Rm:o=e,l=2*i-t;break;case Cm:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(r-t),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,x=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,v=(-1-f)*g+(1.5+f)*_+.5*m,y=f*g-f*_;for(let S=0;S!==a;++S)s[S]=p*o[u+S]+x*o[c+S]+v*o[l+S]+y*o[h+S];return s}},$h=class extends yr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*h+o[l+d]*u;return s}},Kh=class extends yr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Zh=class extends yr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(i-t)/(r-t),_=1-m;for(let g=0;g!==a;++g)s[g]=o[c+g]*_+o[l+g]*m;return s}let d=a*2,f=e-1;for(let m=0;m!==a;++m){let _=o[c+m],g=o[l+m],p=f*d+m*2,x=h[p],v=h[p+1],y=e*d+m*2,S=u[y],M=u[y+1],b=iT(i,t,x,S,r);s[m]=R_(b,_,v,M,g)}return s}};Si=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ts(t,this.TimeBufferType),this.values=Ts(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ts(e.times,Array),values:Ts(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Kl(e.settings)&&(i.settings={inTangents:Ts(e.settings.inTangents,Array),outTangents:Ts(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Kh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Zh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case co:t=this.InterpolantFactoryMethodDiscrete;break;case uo:t=this.InterpolantFactoryMethodLinear;break;case Sh:t=this.InterpolantFactoryMethodSmooth;break;case wm:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return co;case this.InterpolantFactoryMethodLinear:return uo;case this.InterpolantFactoryMethodSmooth:return Sh;case this.InterpolantFactoryMethodBezier:return wm}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Kl(this.settings)&&(Fv(this.settings.inTangents,e),Fv(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Kl(this.settings)&&(Bv(this.settings.inTangents,e),Bv(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){tt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&GS(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Sh,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let m=0;m!==i;++m){let _=t[h+m];if(_!==t[d+m]||_!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Kl(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};Si.prototype.ValueTypeName="";Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=uo;$r=class extends Si{constructor(e,t,i){super(e,t,i)}};$r.prototype.ValueTypeName="bool";$r.prototype.ValueBufferType=Array;$r.prototype.DefaultInterpolation=co;$r.prototype.InterpolantFactoryMethodLinear=void 0;$r.prototype.InterpolantFactoryMethodSmooth=void 0;wc=class extends Si{constructor(e,t,i,r){super(e,t,i,r)}};wc.prototype.ValueTypeName="color";Kr=class extends Si{constructor(e,t,i,r){super(e,t,i,r)}};Kr.prototype.ValueTypeName="number";jh=class extends yr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)ei.slerpFlat(s,0,o,c-a,o,c,l);return s}},Zr=class extends Si{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new jh(this.times,this.values,this.getValueSize(),e)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;jr=class extends Si{constructor(e,t,i){super(e,t,i)}};jr.prototype.ValueTypeName="string";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=co;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;Ps=class extends Si{constructor(e,t,i,r){super(e,t,i,r)}};Ps.prototype.ValueTypeName="vector";Ac=class{constructor(e="",t=-1,i=[],r=u_){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=rr(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(sT(i[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=i.length;s!==o;++s)t.push(Si.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let u=eT(l);l=Uv(l,1,u),c=Uv(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Kr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(s);if(u&&u.length>1){let h=u[1],d=r[h];d||(r[h]=d=[]),d.push(c)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};xr={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(kv(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!kv(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};Jh=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},C_=new Jh,br=class{constructor(e){this.manager=e!==void 0?e:C_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};br.DEFAULT_MATERIAL_NAME="__DEFAULT";Vr={},Dm=class extends Error{constructor(e,t){super(e),this.response=t}},Ba=class extends br{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=xr.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Vr[e]!==void 0){Vr[e].push({onLoad:t,onProgress:i,onError:r});return}Vr[e]=[],Vr[e].push({onLoad:t,onProgress:i,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Xe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Vr[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,_=0,g=new ReadableStream({start(p){x();function x(){h.read().then(({done:v,value:y})=>{if(v)p.close();else{_+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let M=0,b=u.length;M<b;M++){let E=u[M];E.onProgress&&E.onProgress(S)}p.enqueue(y),x()}},v=>{p.error(v)})}}});return new Response(g)}else throw new Dm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{xr.add(`file:${e}`,c);let u=Vr[e];delete Vr[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Vr[e];if(u===void 0)throw this.manager.itemError(e),c;delete Vr[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ba=new WeakMap,Qh=class extends br{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=xr.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=ba.get(o);h===void 0&&(h=[],ba.set(o,h)),h.push({onLoad:t,onError:r})}return o}let a=Ra("img");function l(){u(),t&&t(this);let h=ba.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}ba.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),xr.remove(`image:${e}`);let d=ba.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(h)}ba.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),xr.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}},Jr=class extends br{constructor(e){super(e)}load(e,t,i,r){let s=new Mn,o=new Qh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},ka=class extends on{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Sm=new Le,Hv=new L,zv=new L,Ha=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hv.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hv),zv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Sm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Sm,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Aa||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Sm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bh=new L,Eh=new ei,gr=new L,Rc=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bh,Eh,gr),gr.x===1&&gr.y===1&&gr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bh,Eh,gr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(bh,Eh,gr),gr.x===1&&gr.y===1&&gr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bh,Eh,gr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ms=new L,Gv=new pe,Vv=new pe,mn=class extends Rc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(Zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z)}getViewSize(e,t){return this.getViewBounds(e,Gv,Vv),t.subVectors(Vv,Gv)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zl*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Om=class extends Ha{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=ho*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Cc=class extends ka{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Om}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Um=class extends Ha{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},Ic=class extends ka{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Um}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Li=class extends Rc{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fm=class extends Ha{constructor(){super(new Li(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pc=class extends ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new Fm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Qr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},tr=class extends pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Mm=new WeakMap,Lc=class extends br{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Xe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Xe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=xr.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{Mm.has(o)===!0?(r&&r(Mm.get(o)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return xr.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Mm.set(l,c),xr.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});xr.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ea=-90,Sa=1,za=class extends on{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mn(Ea,Sa,e,t);r.layers=this.layers,this.add(r);let s=new mn(Ea,Sa,e,t);s.layers=this.layers,this.add(s);let o=new mn(Ea,Sa,e,t);o.layers=this.layers,this.add(o);let a=new mn(Ea,Sa,e,t);a.layers=this.layers,this.add(a);let l=new mn(Ea,Sa,e,t);l.layers=this.layers,this.add(l);let c=new mn(Ea,Sa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===ki)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Aa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ed=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},x0="\\[\\]\\.:\\/",oT=new RegExp("["+x0+"]","g"),v0="[^"+x0+"]",aT="[^"+x0.replace("\\.","")+"]",lT=/((?:WC+[\/:])*)/.source.replace("WC",v0),cT=/(WCOD+)?/.source.replace("WCOD",aT),uT=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",v0),hT=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",v0),dT=new RegExp("^"+lT+cT+uT+hT+"$"),fT=["material","materials","bones","map"],Bm=class{constructor(e,t,i){let r=i||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(oT,"")}static parseTrackName(e){let t=dT.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);fT.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Bm;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];OP=new Float32Array(1),Nc=class extends po{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},km=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function j_(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function gT(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],_=h[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let _=h[f];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}function jA(n,e,t,i,r,s){let o=new ye(0),a=r===!0?0:1,l,c,u=null,h=0,d=null;function f(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let y=x.backgroundBlurriness>0;v=e.get(v,y)}return v}function m(x){let v=!1,y=f(x);y===null?g(o,a):y&&y.isColor&&(g(y,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(x,v){let y=f(v);y&&y.isCubeTexture?(c===void 0&&(c=new ze(new an(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:Io(Tr.backgroundCube.uniforms),vertexShader:Tr.backgroundCube.vertexShader,fragmentShader:Tr.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ZA.makeRotationFromEuler(v.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(J_),c.material.toneMapped=bt.getTransfer(y.colorSpace)!==Ut,(u!==y||h!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ze(new ot(2,2),new Pe({name:"BackgroundMaterial",uniforms:Io(Tr.background.uniforms),vertexShader:Tr.background.vertexShader,fragmentShader:Tr.background.fragmentShader,side:Er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=bt.getTransfer(y.colorSpace)!==Ut,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,d=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,v){x.getRGB(Yd,g0(n)),t.buffers.color.setClear(Yd.r,Yd.g,Yd.b,v,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),a=v,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(o,a)},render:m,addToRenderList:_,dispose:p}}function JA(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(I,B,V,D,W){let k=!1,C=h(I,D,V,B);s!==C&&(s=C,c(s.object)),k=f(I,D,V,W),k&&m(I,D,V,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(I,B,V,D),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function h(I,B,V,D){let W=D.wireframe===!0,k=i[B.id];k===void 0&&(k={},i[B.id]=k);let C=I.isInstancedMesh===!0?I.id:0,N=k[C];N===void 0&&(N={},k[C]=N);let O=N[V.id];O===void 0&&(O={},N[V.id]=O);let U=O[W];return U===void 0&&(U=d(l()),O[W]=U),U}function d(I){let B=[],V=[],D=[];for(let W=0;W<t;W++)B[W]=0,V[W]=0,D[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:V,attributeDivisors:D,object:I,attributes:{},index:null}}function f(I,B,V,D){let W=s.attributes,k=B.attributes,C=0,N=V.getAttributes();for(let O in N)if(N[O].location>=0){let F=W[O],Q=k[O];if(Q===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),F===void 0||F.attribute!==Q||Q&&F.data!==Q.data)return!0;C++}return s.attributesNum!==C||s.index!==D}function m(I,B,V,D){let W={},k=B.attributes,C=0,N=V.getAttributes();for(let O in N)if(N[O].location>=0){let F=k[O];F===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(F=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(F=I.instanceColor));let Q={};Q.attribute=F,F&&F.data&&(Q.data=F.data),W[O]=Q,C++}s.attributes=W,s.attributesNum=C,s.index=D}function _(){let I=s.newAttributes;for(let B=0,V=I.length;B<V;B++)I[B]=0}function g(I){p(I,0)}function p(I,B){let V=s.newAttributes,D=s.enabledAttributes,W=s.attributeDivisors;V[I]=1,D[I]===0&&(n.enableVertexAttribArray(I),D[I]=1),W[I]!==B&&(n.vertexAttribDivisor(I,B),W[I]=B)}function x(){let I=s.newAttributes,B=s.enabledAttributes;for(let V=0,D=B.length;V<D;V++)B[V]!==I[V]&&(n.disableVertexAttribArray(V),B[V]=0)}function v(I,B,V,D,W,k,C){C===!0?n.vertexAttribIPointer(I,B,V,W,k):n.vertexAttribPointer(I,B,V,D,W,k)}function y(I,B,V,D){_();let W=D.attributes,k=V.getAttributes(),C=B.defaultAttributeValues;for(let N in k){let O=k[N];if(O.location>=0){let U=W[N];if(U===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(U=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(U=I.instanceColor)),U!==void 0){let F=U.normalized,Q=U.itemSize,ue=e.get(U);if(ue===void 0)continue;let q=ue.buffer,ee=ue.type,z=ue.bytesPerElement,$=ee===n.INT||ee===n.UNSIGNED_INT||U.gpuType===od;if(U.isInterleavedBufferAttribute){let K=U.data,Y=K.isInterleavedBuffer===!0?K.stride:K.itemSize,le=U.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let te=0;te<O.locationSize;te++)p(O.location+te,K.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let te=0;te<O.locationSize;te++)g(O.location+te);n.bindBuffer(n.ARRAY_BUFFER,q);for(let te=0;te<O.locationSize;te++)v(O.location+te,Q/O.locationSize,ee,F,Y*z,(le+Q/O.locationSize*te)*z,$)}else{if(U.isInstancedBufferAttribute){for(let K=0;K<O.locationSize;K++)p(O.location+K,U.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let K=0;K<O.locationSize;K++)g(O.location+K);n.bindBuffer(n.ARRAY_BUFFER,q);for(let K=0;K<O.locationSize;K++)v(O.location+K,Q/O.locationSize,ee,F,Q*z,Q/O.locationSize*K*z,$)}}else if(C!==void 0){let F=C[N];if(F!==void 0)switch(F.length){case 2:n.vertexAttrib2fv(O.location,F);break;case 3:n.vertexAttrib3fv(O.location,F);break;case 4:n.vertexAttrib4fv(O.location,F);break;default:n.vertexAttrib1fv(O.location,F)}}}}x()}function S(){R();for(let I in i){let B=i[I];for(let V in B){let D=B[V];for(let W in D){let k=D[W];for(let C in k)u(k[C].object),delete k[C];delete D[W]}}delete i[I]}}function M(I){if(i[I.id]===void 0)return;let B=i[I.id];for(let V in B){let D=B[V];for(let W in D){let k=D[W];for(let C in k)u(k[C].object),delete k[C];delete D[W]}}delete i[I.id]}function b(I){for(let B in i){let V=i[B];for(let D in V){let W=V[D];if(W[I.id]===void 0)continue;let k=W[I.id];for(let C in k)u(k[C].object),delete k[C];delete W[I.id]}}}function E(I){for(let B in i){let V=i[B],D=I.isInstancedMesh===!0?I.id:0,W=V[D];if(W!==void 0){for(let k in W){let C=W[k];for(let N in C)u(C[N].object),delete C[N];delete W[k]}delete V[D],Object.keys(V).length===0&&delete i[B]}}}function R(){w(),o=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function QA(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function eR(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(b){return!(b!==Hi&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let E=b===ir&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Mi&&b!==Ni&&!E&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Xe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:y,maxSamples:S,samples:M}}function tR(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Ji,a=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||r;return r=d,i=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!r||m===null||m.length===0||s&&!g)s?u(null):c();else{let x=s?0:i,v=x*4,y=p.clippingState||null;l.value=y,y=u(m,d,v,f);for(let S=0;S!==v;++S)y[S]=t[S];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,m){let _=h!==null?h.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=f+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=f;v!==_;++v,y+=4)o.copy(h[v]).applyMatrix4(x,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function P_(n,e,t){return new Xc(n,{minFilter:ii,generateMipmaps:e,type:ir,colorSpace:Zt,depthBuffer:t})}function Yc(n,e,t){return new Pe({name:n,uniforms:e,vertexShader:_t.cube_vert,fragmentShader:t,side:gn,blending:To,depthTest:!1,depthWrite:!1})}function aR(){return Yc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Q_}u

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
	`)}function lR(){return Yc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ey}},`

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
	`)}function cR(){return Yc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${iR}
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
	`)}function L_(){return Yc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function N_(){return Yc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function uR(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,f=!1){return d==null?null:f?o(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===id||f===rd)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new Xc(m.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===id||f===rd,_=f===Ao||f===Va;if(m||_){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new $d(n)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return m&&x&&x.height>0||_&&x&&l(x)?(i===null&&(i=new $d(n)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function a(d,f){return f===id?d.mapping=Ao:f===rd&&(d.mapping=Va),d}function l(d){let f=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function hR(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&lo("WebGLRenderer: "+i+" extension not supported."),r}}}function dR(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);let _=s.get(m);_&&(e.remove(_),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return r[_.id]!==void 0||(_.addEventListener("dispose",a),r[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(m){let _=m.attributes;for(let g in _)e.update(_[g],n.ARRAY_BUFFER)}function h(m){let _=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let x=_!==null?_.array.length:g.array.length/3-1,v=g.count>=65535?sc:rc,y=new v(Math.ceil(x/3)*6,1),S=y.array;if(_!==null){let b=_.array;p=_.version;for(let E=0,R=0;E<x;E+=3){let w=b[E+0],I=b[E+1],B=b[E+2];S[R++]=w,S[R++]=I,S[R++]=I,S[R++]=B,S[R++]=B,S[R++]=w}}else{p=g.version;for(let b=0,E=0;b<x;b+=3){let R=b+0,w=b+1,I=b+2;S[E++]=R,S[E++]=w,S[E++]=w,S[E++]=I,S[E++]=I,S[E++]=R}}y.version=p;let M=s.get(m);M&&e.remove(M),s.set(m,y)}function d(m){let _=s.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&h(m)}else h(m);return s.get(m)}function f(){for(let m in r){let _=r[m].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function fR(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,s,h*o),t.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,s,h*o,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];t.update(_,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function pR(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:tt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function mR(n,e,t){let i=new WeakMap,r=new Rt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let R=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),_===!0&&(v=3);let y=a.attributes.position.count*v,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*S*4*h),b=new nc(M,y,S,h);b.type=Ni,b.needsUpdate=!0;let E=v*4;for(let w=0;w<h;w++){let I=g[w],B=p[w],V=x[w],D=y*S*4*w;for(let W=0;W<I.count;W++){let k=W*E;f===!0&&(r.fromBufferAttribute(I,W),M[D+k+0]=r.x,M[D+k+1]=r.y,M[D+k+2]=r.z,M[D+k+3]=0),m===!0&&(r.fromBufferAttribute(B,W),M[D+k+4]=r.x,M[D+k+5]=r.y,M[D+k+6]=r.z,M[D+k+7]=0),_===!0&&(r.fromBufferAttribute(V,W),M[D+k+8]=r.x,M[D+k+9]=r.y,M[D+k+10]=r.z,M[D+k+11]=V.itemSize===4?r.w:1)}}d={count:h,texture:b,size:new pe(y,S)},i.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function gR(n,e,t,i,r){let s=new WeakMap;function o(c){let u=r.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return d}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}function vR(n,e,t,i,r,s){let o=new zn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new pt;u.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new De([0,2,0,0,2,0],2));let h=new Wh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ze(u,h),f=new Li(-1,1,1,-1,0,1),m=null,_=null,g=!1,p,x=null,v=[],y=!1;this.setSize=function(S,M){o.setSize(S,M),a!==null&&a.setSize(S,M),l!==null&&l.setSize(S,M);for(let b=0;b<v.length;b++){let E=v[b];E.setSize&&E.setSize(S,M)}},this.setEffects=function(S){v=S,y=v.length>0&&v[0].isRenderPass===!0;let M=o.width,b=o.height;v.length>0&&a===null&&(a=new zn(M,b,{type:ir,depthBuffer:!1,stencilBuffer:!1}),l=new zn(M,b,{type:ir,depthBuffer:!1,stencilBuffer:!1}));let E=r===!0&&v.some(R=>R.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new qr(M,b),s===!0&&(c.format=es,c.type=Co)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let R=0;R<v.length;R++){let w=v[R];w.setSize&&w.setSize(M,b),E&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(S,M){if(g||S.toneMapping===Sr&&v.length===0)return!1;if(x=M,M!==null){let b=M.width,E=M.height;(o.width!==b||o.height!==E)&&this.setSize(b,E)}return y===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=Sr,!0},this.hasRenderPass=function(){return y},this.end=function(S,M){S.toneMapping=p,g=!0;let b=o,E=a;for(let R=0;R<v.length;R++){let w=v[R];w.enabled!==!1&&(w.render(S,E,b,M),w.needsSwap!==!1&&(b=E,E=E===a?l:a))}if(m!==S.outputColorSpace||_!==S.toneMapping){m=S.outputColorSpace,_=S.toneMapping,h.defines={},bt.getTransfer(m)===Ut&&(h.defines.SRGB_TRANSFER="");let R=xR[_];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,S.setRenderTarget(x),S.render(d,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}function $a(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=D_[r];if(s===void 0&&(s=new Float32Array(r),D_[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function In(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Pn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Zd(n,e){let t=O_[e];t===void 0&&(t=new Int32Array(e),O_[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function _R(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function yR(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2fv(this.addr,e),Pn(t,e)}}function bR(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(In(t,e))return;n.uniform3fv(this.addr,e),Pn(t,e)}}function ER(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4fv(this.addr,e),Pn(t,e)}}function SR(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Pn(t,e)}else{if(In(t,i))return;B_.set(i),n.uniformMatrix2fv(this.addr,!1,B_),Pn(t,i)}}function MR(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Pn(t,e)}else{if(In(t,i))return;F_.set(i),n.uniformMatrix3fv(this.addr,!1,F_),Pn(t,i)}}function TR(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Pn(t,e)}else{if(In(t,i))return;U_.set(i),n.uniformMatrix4fv(this.addr,!1,U_),Pn(t,i)}}function wR(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function AR(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2iv(this.addr,e),Pn(t,e)}}function RR(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;n.uniform3iv(this.addr,e),Pn(t,e)}}function CR(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4iv(this.addr,e),Pn(t,e)}}function IR(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function PR(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2uiv(this.addr,e),Pn(t,e)}}function LR(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;n.uniform3uiv(this.addr,e),Pn(t,e)}}function NR(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4uiv(this.addr,e),Pn(t,e)}}function jd(n){return n.version===0&&(n.compareFunction=l0,n.needsUpdate=!0),n}function DR(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=jd(ny):s=ty,t.setTexture2D(e||s,r)}function OR(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||sy,r)}function UR(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=jd(iy):s=oy,t.setTextureCube(e||s,r)}function FR(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ry,r)}function BR(n){switch(n){case 5126:return _R;case 35664:return yR;case 35665:return bR;case 35666:return ER;case 35674:return SR;case 35675:return MR;case 35676:return TR;case 5124:case 35670:return wR;case 35667:case 35671:return AR;case 35668:case 35672:return RR;case 35669:case 35673:return CR;case 5125:return IR;case 36294:return PR;case 36295:return LR;case 36296:return NR;case 35678:case 36198:case 36298:case 36306:case 35682:return DR;case 35679:case 36299:case 36307:return OR;case 35680:case 36300:case 36308:case 36293:return UR;case 36289:case 36303:case 36311:case 36292:return FR}}function kR(n,e){n.uniform1fv(this.addr,e)}function HR(n,e){let t=$a(e,this.size,2);n.uniform2fv(this.addr,t)}function zR(n,e){let t=$a(e,this.size,3);n.uniform3fv(this.addr,t)}function GR(n,e){let t=$a(e,this.size,4);n.uniform4fv(this.addr,t)}function VR(n,e){let t=$a(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function WR(n,e){let t=$a(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function XR(n,e){let t=$a(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function YR(n,e){n.uniform1iv(this.addr,e)}function qR(n,e){n.uniform2iv(this.addr,e)}function $R(n,e){n.uniform3iv(this.addr,e)}function KR(n,e){n.uniform4iv(this.addr,e)}function ZR(n,e){n.uniform1uiv(this.addr,e)}function jR(n,e){n.uniform2uiv(this.addr,e)}function JR(n,e){n.uniform3uiv(this.addr,e)}function QR(n,e){n.uniform4uiv(this.addr,e)}function e2(n,e,t){let i=this.cache,r=e.length,s=Zd(t,r);In(i,s)||(n.uniform1iv(this.addr,s),Pn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=jd(ny):o=ty;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function t2(n,e,t){let i=this.cache,r=e.length,s=Zd(t,r);In(i,s)||(n.uniform1iv(this.addr,s),Pn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||sy,s[o])}function n2(n,e,t){let i=this.cache,r=e.length,s=Zd(t,r);In(i,s)||(n.uniform1iv(this.addr,s),Pn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=jd(iy):o=oy;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function i2(n,e,t){let i=this.cache,r=e.length,s=Zd(t,r);In(i,s)||(n.uniform1iv(this.addr,s),Pn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||ry,s[o])}function r2(n){switch(n){case 5126:return kR;case 35664:return HR;case 35665:return zR;case 35666:return GR;case 35674:return VR;case 35675:return WR;case 35676:return XR;case 5124:case 35670:return YR;case 35667:case 35671:return qR;case 35668:case 35672:return $R;case 35669:case 35673:return KR;case 5125:return ZR;case 36294:return jR;case 36295:return JR;case 36296:return QR;case 35678:case 36198:case 36298:case 36306:case 35682:return e2;case 35679:case 36299:case 36307:return t2;case 35680:case 36300:case 36308:case 36293:return n2;case 36289:case 36303:case 36311:case 36292:return i2}}function k_(n,e){n.seq.push(e),n.map[e.id]=e}function s2(n,e,t){let i=n.name,r=i.length;for(b0.lastIndex=0;;){let s=b0.exec(i),o=b0.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){k_(t,c===void 0?new S0(a,n,e):new M0(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new T0(a),k_(t,h)),t=h}}}function H_(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function l2(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function c2(n){bt._getMatrix(z_,bt.workingColorSpace,n);let e=`mat3( ${z_.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(n)){case ec:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function G_(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+l2(n.getShaderSource(e),a)}else return s}function u2(n,e){let t=c2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function d2(n,e){let t=h2[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function f2(){bt.getLuminanceCoefficients(qd);let n=qd.x.toFixed(4),e=qd.y.toFixed(4),t=qd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wc).join(`
`)}function m2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function g2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Wc(n){return n!==""}function V_(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function W_(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function w0(n){return n.replace(x2,v2)}function v2(n,e){let t=_t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return w0(t)}function X_(n){return n.replace(_2,y2)}function y2(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Y_(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function E2(n){return b2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function M2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":S2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function w2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":T2[n.combine]||"ENVMAP_BLENDING_NONE"}function A2(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=E2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=M2(t),h=w2(t),d=p2(t),f=m2(s),m=r.createProgram(),_,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Wc).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Wc).join(`
`),g.length>0&&(g+=`
`)):(_=[Y_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wc).join(`
`),g=[Y_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Sr?"#define TONE_MAPPING":"",t.toneMapping!==Sr?_t.tonemapping_pars_fragment:"",t.toneMapping!==Sr?d2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,u2("linearToOutputTexel",t.outputColorSpace),f2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wc).join(`
`)),o=w0(o),o=V_(o,t),o=W_(o,t),a=w0(a),a=V_(a,t),a=W_(a,t),o=X_(o),a=X_(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===u0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===u0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=p+_+o,v=p+g+a,y=H_(r,r.VERTEX_SHADER,x),S=H_(r,r.FRAGMENT_SHADER,v);r.attachShader(m,y),r.attachShader(m,S),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function M(w){if(n.debug.checkShaderErrors){let I=r.getProgramInfoLog(m)||"",B=r.getShaderInfoLog(y)||"",V=r.getShaderInfoLog(S)||"",D=I.trim(),W=B.trim(),k=V.trim(),C=!0,N=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(C=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,y,S);else{let O=G_(r,y,"vertex"),U=G_(r,S,"fragment");tt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+O+`
`+U)}else D!==""?Xe("WebGLProgram: Program Info Log:",D):(W===""||k==="")&&(N=!1);N&&(w.diagnostics={runnable:C,programLog:D,vertexShader:{log:W,prefix:_},fragmentShader:{log:k,prefix:g}})}r.deleteShader(y),r.deleteShader(S),b=new qa(r,m),E=g2(r,m)}let b;this.getUniforms=function(){return b===void 0&&M(this),b};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(m,o2)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=a2++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=S,this}function C2(n){return n===Ns||n===Hc||n===zc}function I2(n,e,t,i,r,s){let o=new ic,a=new A0,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,E,R,w,I,B){let V=w.fog,D=I.geometry,W=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?w.environment:null,k=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,C=e.get(b.envMap||W,k),N=d[b.type],O=i.precision;b.precision!==null&&(O=i.getMaxPrecision(b.precision),O!==b.precision&&Xe("WebGLProgram.getParameters:",b.precision,"not supported, using",O,"instead."));let U=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,F=U!==void 0?U.length:0,Q=0;D.morphAttributes.position!==void 0&&(Q=1),D.morphAttributes.normal!==void 0&&(Q=2),D.morphAttributes.color!==void 0&&(Q=3);let ue,q,ee,z;if(N){let Ne=Tr[N];ue=Ne.vertexShader,q=Ne.fragmentShader}else{ue=b.vertexShader,q=b.fragmentShader;let Ne=a.getVertexShaderStage(b),kt=a.getFragmentShaderStage(b);a.update(b,Ne,kt),ee=Ne.id,z=kt.id}let $=n.getRenderTarget(),K=n.state.buffers.depth.getReversed(),Y=I.isInstancedMesh===!0,le=I.isBatchedMesh===!0,te=!!b.map,xe=!!b.matcap,Ee=!!C,ie=Ee&&C.isPMREMTexture===!0,de=!!b.aoMap,he=!!b.lightMap,be=!!b.bumpMap&&b.wireframe===!1,ge=!!b.normalMap,je=!!b.displacementMap,Be=!!b.emissiveMap,at=!!b.metalnessMap,rt=!!b.roughnessMap,ut=b.anisotropy>0,G=b.clearcoat>0,cn=b.diffuseRoughness>0,ht=b.dispersion>0,Bt=b.retroreflectivity>0,Se=b.iridescence>0,un=b.sheen>0,Qe=b.transmission>0,nt=ut&&!!b.anisotropyMap,P=G&&!!b.clearcoatMap,T=G&&!!b.clearcoatNormalMap,j=G&&!!b.clearcoatRoughnessMap,me=cn&&!!b.diffuseRoughnessMap,ce=Se&&!!b.iridescenceMap,Me=Se&&!!b.iridescenceThicknessMap,Ce=un&&!!b.sheenColorMap,se=un&&!!b.sheenRoughnessMap,oe=!!b.specularMap,we=!!b.specularColorMap,H=!!b.specularIntensityMap,ae=Qe&&!!b.transmissionMap,re=Qe&&!!b.thicknessMap,Ae=!!b.gradientMap,_e=!!b.alphaMap,Te=b.alphaTest>0,$e=!!b.alphaHash,xt=!!b.extensions,ve=Sr;b.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ve=n.toneMapping);let Je=ie?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,mt={shaderID:N,shaderType:b.type,shaderName:b.name,vertexShader:ue,fragmentShader:q,defines:b.defines,customVertexShaderID:ee,customFragmentShaderID:z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:O,batching:le,batchingColor:le&&I._colorsTexture!==null,instancing:Y,instancingColor:Y&&I.instanceColor!==null,instancingMorph:Y&&I.morphTexture!==null,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:te,matcap:xe,envMap:Ee,envMapMode:Ee&&C.mapping,envMapPMREM:ie,envMapMaxLod:ie?Je.length-1:null,envMapSize:ie?Je[0].width:null,aoMap:de,lightMap:he,bumpMap:be,normalMap:ge,displacementMap:je,emissiveMap:Be,normalMapObjectSpace:ge&&b.normalMapType===d_,normalMapTangentSpace:ge&&b.normalMapType===Vd,packedNormalMap:ge&&b.normalMapType===Vd&&C2(b.normalMap.format),metalnessMap:at,roughnessMap:rt,anisotropy:ut,anisotropyMap:nt,clearcoat:G,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:j,diffuseRoughness:cn,diffuseRoughnessMap:me,dispersion:ht,retroreflection:Bt,iridescence:Se,iridescenceMap:ce,iridescenceThicknessMap:Me,sheen:un,sheenColorMap:Ce,sheenRoughnessMap:se,specularMap:oe,specularColorMap:we,specularIntensityMap:H,transmission:Qe,transmissionMap:ae,thicknessMap:re,gradientMap:Ae,opaque:b.transparent===!1&&b.blending===Ls&&b.alphaToCoverage===!1,alphaMap:_e,alphaTest:Te,alphaHash:$e,combine:b.combine,mapUv:te&&f(b.map.channel),aoMapUv:de&&f(b.aoMap.channel),lightMapUv:he&&f(b.lightMap.channel),bumpMapUv:be&&f(b.bumpMap.channel),normalMapUv:ge&&f(b.normalMap.channel),displacementMapUv:je&&f(b.displacementMap.channel),emissiveMapUv:Be&&f(b.emissiveMap.channel),metalnessMapUv:at&&f(b.metalnessMap.channel),roughnessMapUv:rt&&f(b.roughnessMap.channel),anisotropyMapUv:nt&&f(b.anisotropyMap.channel),clearcoatMapUv:P&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:se&&f(b.sheenRoughnessMap.channel),specularMapUv:oe&&f(b.specularMap.channel),specularColorMapUv:we&&f(b.specularColorMap.channel),specularIntensityMapUv:H&&f(b.specularIntensityMap.channel),transmissionMapUv:ae&&f(b.transmissionMap.channel),thicknessMapUv:re&&f(b.thicknessMap.channel),alphaMapUv:_e&&f(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ge||ut),vertexNormals:!!D.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(te||_e),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||D.attributes.normal===void 0&&ge===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:K,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:Q,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:B.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ve,decodeVideoTexture:te&&b.map.isVideoTexture===!0&&bt.getTransfer(b.map.colorSpace)===Ut,decodeVideoTextureEmissive:Be&&b.emissiveMap.isVideoTexture===!0&&bt.getTransfer(b.emissiveMap.colorSpace)===Ut,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Nt,flipSided:b.side===gn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:xt&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&b.extensions.multiDraw===!0||le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return mt.vertexUv1s=l.has(1),mt.vertexUv2s=l.has(2),mt.vertexUv3s=l.has(3),l.clear(),mt}function _(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)E.push(R),E.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(g(E,b),p(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function g(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapPMREM),b.push(E.envMapMaxLod),b.push(E.envMapSize),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.diffuseRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.numSunLights),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numSunLightShadows),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.numLightProbeGrids),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function p(b,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function x(b){let E=d[b.type],R;if(E){let w=Tr[E];R=Xd.clone(w.uniforms)}else R=b.uniforms;return R}function v(b,E){let R=u.get(E);return R!==void 0?++R.usedTimes:(R=new A2(n,E,b,r),c.push(R),u.set(E,R)),R}function y(b){if(--b.usedTimes===0){let E=c.indexOf(b);c[E]=c[c.length-1],c.pop(),u.delete(b.cacheKey),b.destroy()}}function S(b){a.remove(b)}function M(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:v,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:M}}function P2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function L2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function q_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $_(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,_,g,p){let x=n[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:p},n[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=m,x.materialVariant=o(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=g,x.group=p),e++,x}function l(d,f,m,_,g,p,x){x.reversedDepth===!0&&(g=-g);let v=a(d,f,m,_,g,p);m.transmission>0?i.push(v):m.transparent===!0?r.push(v):t.push(v)}function c(d,f,m,_,g,p){let x=a(d,f,m,_,g,p);m.transmission>0?i.unshift(x):m.transparent===!0?r.unshift(x):t.unshift(x)}function u(d,f){t.length>1&&t.sort(d||L2),i.length>1&&i.sort(f||q_),r.length>1&&r.sort(f||q_)}function h(){for(let d=e,f=n.length;d<f;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function N2(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new $_,n.set(i,[o])):r>=s.length?(o=new $_,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function D2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new ye};break;case"SpotLight":t={position:new L,direction:new L,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function O2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function F2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function B2(n){let e=new D2,t=O2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let r=new L,s=new Le,o=new Le;function a(c){let u=0,h=0,d=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,x=0,v=0,y=0,S=0,M=0,b=0,E=0,R=0,w=0;c.sort(F2);for(let B=0,V=c.length;B<V;B++){let D=c[B],W=D.color,k=D.intensity,C=D.distance,N=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ns?N=D.shadow.map.texture:N=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=W.r*k,h+=W.g*k,d+=W.b*k;else if(D.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(D.sh.coefficients[O],k);w++}else if(D.isSunLight){let O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let U=D.shadow,F=t.get(D);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[m]=F,i.sunShadowMap[m]=N;let Q=U.getViewportCount();for(let ue=0;ue<Q;ue++)i.sunShadowMatrix[_+ue]=U.getMatrix(ue),i.sunShadowCascade[_+ue]=U._cascadeData[ue];_+=Q,m++}i.sun[f]=O,f++}else if(D.isDirectionalLight){let O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let U=D.shadow,F=t.get(D);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,i.directionalShadow[g]=F,i.directionalShadowMap[g]=N,i.directionalShadowMatrix[g]=D.shadow.matrix,S++}i.directional[g]=O,g++}else if(D.isSpotLight){let O=e.get(D);O.position.setFromMatrixPosition(D.matrixWorld),O.color.copy(W).multiplyScalar(k),O.distance=C,O.coneCos=Math.cos(D.angle),O.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),O.decay=D.decay,i.spot[x]=O;let U=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,U.updateMatrices(D),D.castShadow&&R++),i.spotLightMatrix[x]=U.matrix,D.castShadow){let F=t.get(D);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,i.spotShadow[x]=F,i.spotShadowMap[x]=N,b++}x++}else if(D.isRectAreaLight){let O=e.get(D);O.color.copy(W).multiplyScalar(k),O.halfWidth.set(D.width*.5,0,0),O.halfHeight.set(0,D.height*.5,0),i.rectArea[v]=O,v++}else if(D.isPointLight){let O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),O.distance=D.distance,O.decay=D.decay,D.castShadow){let U=D.shadow,F=t.get(D);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,F.shadowCameraNear=U.camera.near,F.shadowCameraFar=U.camera.far,i.pointShadow[p]=F,i.pointShadowMap[p]=N,i.pointShadowMatrix[p]=D.shadow.matrix,M++}i.point[p]=O,p++}else if(D.isHemisphereLight){let O=e.get(D);O.skyColor.copy(D.color).multiplyScalar(k),O.groundColor.copy(D.groundColor).multiplyScalar(k),i.hemi[y]=O,y++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let I=i.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==p||I.spotLength!==x||I.rectAreaLength!==v||I.hemiLength!==y||I.numSunShadows!==m||I.numDirectionalShadows!==S||I.numPointShadows!==M||I.numSpotShadows!==b||I.numSpotMaps!==E||I.numLightProbes!==w)&&(i.sun.length=f,i.directional.length=g,i.spot.length=x,i.rectArea.length=v,i.point.length=p,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+E-R,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=w,I.sunLength=f,I.directionalLength=g,I.pointLength=p,I.spotLength=x,I.rectAreaLength=v,I.hemiLength=y,I.numSunShadows=m,I.numDirectionalShadows=S,I.numPointShadows=M,I.numSpotShadows=b,I.numSpotMaps=E,I.numLightProbes=w,i.version=U2++)}function l(c,u){let h=0,d=0,f=0,m=0,_=0,g=0,p=u.matrixWorldInverse;for(let x=0,v=c.length;x<v;x++){let y=c[x];if(y.isSunLight){let S=i.sun[h];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),h++}else if(y.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),d++}else if(y.isSpotLight){let S=i.spot[m];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),o.identity(),s.copy(y.matrixWorld),s.premultiply(p),o.extractRotation(s),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:i}}function K_(n){let e=new B2(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function k2(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new K_(n),e.set(r,[a])):s>=o.length?(a=new K_(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function W2(n,e,t){let i=new Cs,r=new pe,s=new pe,o=new Rt,a=new Xh,l=new Yh,c={},u=t.maxTextureSize,h={[Er]:gn,[gn]:Er,[Nt]:Nt},d=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:H2,fragmentShader:z2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new pt;m.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ze(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dc;let p=this.type;this.render=function(M,b,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Yv&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dc);let R=n.getRenderTarget(),w=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),B=n.state;B.setBlending(To),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let V=p!==this.type;V&&b.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(W=>W.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,W=M.length;D<W;D++){let k=M[D],C=k.shadow;if(C===void 0){Xe("WebGLShadowMap:",k,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;r.copy(C.mapSize);let N=C.getFrameExtents();r.multiply(N),s.copy(C.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/N.x),r.x=s.x*N.x,C.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/N.y),r.y=s.y*N.y,C.mapSize.y=s.y));let O=n.state.buffers.depth.getReversed();if(C.camera._reversedDepth=O,C.map===null||V===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===Ga){if(k.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new zn(r.x,r.y,{format:Ns,type:ir,minFilter:sn,magFilter:sn,generateMipmaps:!1}),C.map.texture.name=k.name+".shadowMap",C.map.depthTexture=new qr(r.x,r.y,Ni),C.map.depthTexture.name=k.name+".shadowMapDepth",C.map.depthTexture.format=Yr,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=rn,C.map.depthTexture.magFilter=rn}else k.isPointLight?(C.map=new Xc(r.x),C.map.depthTexture=new dc(r.x,nr)):(C.map=new zn(r.x,r.y),C.map.depthTexture=new qr(r.x,r.y,nr)),C.map.depthTexture.name=k.name+".shadowMap",C.map.depthTexture.format=Yr,this.type===Dc?(C.map.depthTexture.compareFunction=O?a0:o0,C.map.depthTexture.minFilter=sn,C.map.depthTexture.magFilter=sn):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=rn,C.map.depthTexture.magFilter=rn);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==r.x||C.map.height!==r.y)&&C.map.setSize(r.x,r.y);let U=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();k.isPointLight!==!0&&C.updateMatrices(k,E);let F=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:E.layers;for(let Q=0;Q<U;Q++){let ue=C.getCamera(Q);if(k.isPointLight){let q=C.camera,ee=C.matrix,z=k.distance||q.far;z!==q.far&&(q.far=z,q.updateProjectionMatrix()),Vc.setFromMatrixPosition(k.matrixWorld),q.position.copy(Vc),E0.copy(q.position),E0.add(G2[Q]),q.up.copy(V2[Q]),q.lookAt(E0),q.updateMatrixWorld(),ee.makeTranslation(-Vc.x,-Vc.y,-Vc.z),Z_.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),C._frustum.setFromProjectionMatrix(Z_,q.coordinateSystem,q.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)n.setRenderTarget(C.map,Q),n.clear();else{Q===0&&(n.setRenderTarget(C.map),n.clear());let q=C.getViewport(Q);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),B.viewport(o)}i=C.getFrustum(Q),y(b,E,ue,k,F,this.type)}C.isPointLightShadow!==!0&&this.type===Ga&&x(C,E),C.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(R,w,I)};function x(M,b){let E=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new zn(r.x,r.y,{format:Ns,type:ir}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(b,null,E,d,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(b,null,E,f,_,null)}function v(M,b,E,R){let w=null,I=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)w=I;else if(w=E.isPointLight===!0?l:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let B=w.uuid,V=b.uuid,D=c[B];D===void 0&&(D={},c[B]=D);let W=D[V];W===void 0&&(W=w.clone(),D[V]=W,b.addEventListener("dispose",S)),w=W}if(w.visible=b.visible,w.wireframe=b.wireframe,R===Ga?w.side=b.shadowSide!==null?b.shadowSide:b.side:w.side=b.shadowSide!==null?b.shadowSide:h[b.side],w.alphaMap=b.alphaMap,w.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,w.map=b.map,w.clipShadows=b.clipShadows,w.clippingPlanes=b.clippingPlanes,w.clipIntersection=b.clipIntersection,w.displacementMap=b.displacementMap,w.displacementScale=b.displacementScale,w.displacementBias=b.displacementBias,w.wireframeLinewidth=b.wireframeLinewidth,w.linewidth=b.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let B=n.properties.get(w);B.light=E}return w}function y(M,b,E,R,w,I){if(M.visible===!1)return;if(M.layers.test(w)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===Ga)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let D=e.update(M),W=M.material;if(Array.isArray(W)){let k=D.groups;for(let C=0,N=k.length;C<N;C++){let O=k[C],U=W[O.materialIndex];if(U&&U.visible){let F=v(M,U,R,I);M.onBeforeShadow(n,M,b,E,D,F,O),n.renderBufferDirect(E,null,D,F,M,O),M.onAfterShadow(n,M,b,E,D,F,O)}}}else if(W.visible){let k=v(M,W,R,I);M.onBeforeShadow(n,M,b,E,D,k,null),n.renderBufferDirect(E,null,D,k,M,null),M.onAfterShadow(n,M,b,E,D,k,null)}}let V=M.children;for(let D=0,W=V.length;D<W;D++)y(V[D],b,E,R,w,I)}function S(M){M.target.removeEventListener("dispose",S);for(let E in c){let R=c[E],w=M.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function X2(n,e){function t(){let H=!1,ae=new Rt,re=null,Ae=new Rt(0,0,0,0);return{setMask:function(_e){re!==_e&&!H&&(n.colorMask(_e,_e,_e,_e),re=_e)},setLocked:function(_e){H=_e},setClear:function(_e,Te,$e,xt,ve){ve===!0&&(_e*=xt,Te*=xt,$e*=xt),ae.set(_e,Te,$e,xt),Ae.equals(ae)===!1&&(n.clearColor(_e,Te,$e,xt),Ae.copy(ae))},reset:function(){H=!1,re=null,Ae.set(-1,0,0,0)}}}function i(){let H=!1,ae=!1,re=null,Ae=null,_e=null;return{setReversed:function(Te){if(ae!==Te){let $e=e.get("EXT_clip_control");Te?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),ae=Te;let xt=_e;_e=null,this.setClear(xt)}},getReversed:function(){return ae},setTest:function(Te){Te?K(n.DEPTH_TEST):Y(n.DEPTH_TEST)},setMask:function(Te){re!==Te&&!H&&(n.depthMask(Te),re=Te)},setFunc:function(Te){if(ae&&(Te=E_[Te]),Ae!==Te){switch(Te){case Th:n.depthFunc(n.NEVER);break;case wh:n.depthFunc(n.ALWAYS);break;case Ah:n.depthFunc(n.LESS);break;case Ta:n.depthFunc(n.LEQUAL);break;case Rh:n.depthFunc(n.EQUAL);break;case Ch:n.depthFunc(n.GEQUAL);break;case Ih:n.depthFunc(n.GREATER);break;case Ph:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=Te}},setLocked:function(Te){H=Te},setClear:function(Te){_e!==Te&&(_e=Te,ae&&(Te=1-Te),n.clearDepth(Te))},reset:function(){H=!1,re=null,Ae=null,_e=null,ae=!1}}}function r(){let H=!1,ae=null,re=null,Ae=null,_e=null,Te=null,$e=null,xt=null,ve=null;return{setTest:function(Je){H||(Je?K(n.STENCIL_TEST):Y(n.STENCIL_TEST))},setMask:function(Je){ae!==Je&&!H&&(n.stencilMask(Je),ae=Je)},setFunc:function(Je,mt,Ne){(re!==Je||Ae!==mt||_e!==Ne)&&(n.stencilFunc(Je,mt,Ne),re=Je,Ae=mt,_e=Ne)},setOp:function(Je,mt,Ne){(Te!==Je||$e!==mt||xt!==Ne)&&(n.stencilOp(Je,mt,Ne),Te=Je,$e=mt,xt=Ne)},setLocked:function(Je){H=Je},setClear:function(Je){ve!==Je&&(n.clearStencil(Je),ve=Je)},reset:function(){H=!1,ae=null,re=null,Ae=null,_e=null,Te=null,$e=null,xt=null,ve=null}}}let s=new t,o=new i,a=new r,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,m=[],_=null,g=!1,p=null,x=null,v=null,y=null,S=null,M=null,b=null,E=new ye(0,0,0),R=0,w=!1,I=null,B=null,V=null,D=null,W=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,N=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(O)[1]),C=N>=1):O.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),C=N>=2);let U=null,F={},Q=n.getParameter(n.SCISSOR_BOX),ue=n.getParameter(n.VIEWPORT),q=new Rt().fromArray(Q),ee=new Rt().fromArray(ue);function z(H,ae,re,Ae){let _e=new Uint8Array(4),Te=n.createTexture();n.bindTexture(H,Te),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<re;$e++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(ae+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return Te}let $={};$[n.TEXTURE_2D]=z(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(Ta),be(!1),ge(Hm),K(n.CULL_FACE),de(To);function K(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function Y(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function le(H,ae){return d[H]!==ae?(n.bindFramebuffer(H,ae),d[H]=ae,H===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ae),H===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function te(H,ae){let re=m,Ae=!1;if(H){re=f.get(ae),re===void 0&&(re=[],f.set(ae,re));let _e=H.textures;if(re.length!==_e.length||re[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,$e=_e.length;Te<$e;Te++)re[Te]=n.COLOR_ATTACHMENT0+Te;re.length=_e.length,Ae=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(re)}function xe(H){return _!==H?(n.useProgram(H),_=H,!0):!1}let Ee={[wo]:n.FUNC_ADD,[qv]:n.FUNC_SUBTRACT,[$v]:n.FUNC_REVERSE_SUBTRACT};Ee[td]=n.MIN,Ee[Kv]=n.MAX;let ie={[Zv]:n.ZERO,[ni]:n.ONE,[jv]:n.SRC_COLOR,[Vm]:n.SRC_ALPHA,[n_]:n.SRC_ALPHA_SATURATE,[t_]:n.DST_COLOR,[Qv]:n.DST_ALPHA,[Jv]:n.ONE_MINUS_SRC_COLOR,[pi]:n.ONE_MINUS_SRC_ALPHA,[nd]:n.ONE_MINUS_DST_COLOR,[e_]:n.ONE_MINUS_DST_ALPHA,[i_]:n.CONSTANT_COLOR,[r_]:n.ONE_MINUS_CONSTANT_COLOR,[s_]:n.CONSTANT_ALPHA,[o_]:n.ONE_MINUS_CONSTANT_ALPHA};function de(H,ae,re,Ae,_e,Te,$e,xt,ve,Je){if(H===To){g===!0&&(Y(n.BLEND),g=!1);return}if(g===!1&&(K(n.BLEND),g=!0),H!==qn){if(H!==p||Je!==w){if((x!==wo||S!==wo)&&(n.blendEquation(n.FUNC_ADD),x=wo,S=wo),Je)switch(H){case Ls:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oc:n.blendFunc(n.ONE,n.ONE);break;case zm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:tt("WebGLState: Invalid blending: ",H);break}else switch(H){case Ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zm:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gm:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",H);break}v=null,y=null,M=null,b=null,E.set(0,0,0),R=0,p=H,w=Je}return}_e=_e||ae,Te=Te||re,$e=$e||Ae,(ae!==x||_e!==S)&&(n.blendEquationSeparate(Ee[ae],Ee[_e]),x=ae,S=_e),(re!==v||Ae!==y||Te!==M||$e!==b)&&(n.blendFuncSeparate(ie[re],ie[Ae],ie[Te],ie[$e]),v=re,y=Ae,M=Te,b=$e),(xt.equals(E)===!1||ve!==R)&&(n.blendColor(xt.r,xt.g,xt.b,ve),E.copy(xt),R=ve),p=H,w=!1}function he(H,ae){H.side===Nt?Y(n.CULL_FACE):K(n.CULL_FACE);let re=H.side===gn;ae&&(re=!re),be(re),H.blending===Ls&&H.transparent===!1?de(To):de(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);let Ae=H.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Be(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):Y(n.SAMPLE_ALPHA_TO_COVERAGE)}function be(H){I!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),I=H)}function ge(H){H!==Wv?(K(n.CULL_FACE),H!==B&&(H===Hm?n.cullFace(n.BACK):H===Xv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Y(n.CULL_FACE),B=H}function je(H){H!==V&&(C&&n.lineWidth(H),V=H)}function Be(H,ae,re){H?(K(n.POLYGON_OFFSET_FILL),(D!==ae||W!==re)&&(D=ae,W=re,o.getReversed()&&(ae=-ae,re=-re),n.polygonOffset(ae,re))):Y(n.POLYGON_OFFSET_FILL)}function at(H){H?K(n.SCISSOR_TEST):Y(n.SCISSOR_TEST)}function rt(H){H===void 0&&(H=n.TEXTURE0+k-1),U!==H&&(n.activeTexture(H),U=H)}function ut(H,ae,re){re===void 0&&(U===null?re=n.TEXTURE0+k-1:re=U);let Ae=F[re];Ae===void 0&&(Ae={type:void 0,texture:void 0},F[re]=Ae),(Ae.type!==H||Ae.texture!==ae)&&(U!==re&&(n.activeTexture(re),U=re),n.bindTexture(H,ae||$[H]),Ae.type=H,Ae.texture=ae)}function G(){let H=F[U];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function cn(){try{n.compressedTexImage2D(...arguments)}catch(H){tt("WebGLState:",H)}}function ht(){try{n.compressedTexImage3D(...arguments)}catch(H){tt("WebGLState:",H)}}function Bt(){try{n.texSubImage2D(...arguments)}catch(H){tt("WebGLState:",H)}}function Se(){try{n.texSubImage3D(...arguments)}catch(H){tt("WebGLState:",H)}}function un(){try{n.compressedTexSubImage2D(...arguments)}catch(H){tt("WebGLState:",H)}}function Qe(){try{n.compressedTexSubImage3D(...arguments)}catch(H){tt("WebGLState:",H)}}function nt(){try{n.texStorage2D(...arguments)}catch(H){tt("WebGLState:",H)}}function P(){try{n.texStorage3D(...arguments)}catch(H){tt("WebGLState:",H)}}function T(){try{n.texImage2D(...arguments)}catch(H){tt("WebGLState:",H)}}function j(){try{n.texImage3D(...arguments)}catch(H){tt("WebGLState:",H)}}function me(H){return h[H]!==void 0?h[H]:n.getParameter(H)}function ce(H,ae){h[H]!==ae&&(n.pixelStorei(H,ae),h[H]=ae)}function Me(H){q.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),q.copy(H))}function Ce(H){ee.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),ee.copy(H))}function se(H,ae){let re=c.get(ae);re===void 0&&(re=new WeakMap,c.set(ae,re));let Ae=re.get(H);Ae===void 0&&(Ae=n.getUniformBlockIndex(ae,H.name),n.uniformBlockBinding(ae,Ae,Ae),re.set(H,Ae))}function oe(H,ae,re){let _e=c.get(ae).get(H);l[_e]!==re&&(n.bindBufferBase(n.UNIFORM_BUFFER,_e,re),l[_e]=re)}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},U=null,F={},d={},l={},f=new WeakMap,m=[],_=null,g=!1,p=null,x=null,v=null,y=null,S=null,M=null,b=null,E=new ye(0,0,0),R=0,w=!1,I=null,B=null,V=null,D=null,W=null,q.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:Y,bindFramebuffer:le,drawBuffers:te,useProgram:xe,setBlending:de,setMaterial:he,setFlipSided:be,setCullFace:ge,setLineWidth:je,setPolygonOffset:Be,setScissorTest:at,activeTexture:rt,bindTexture:ut,unbindTexture:G,compressedTexImage2D:cn,compressedTexImage3D:ht,texImage2D:T,texImage3D:j,pixelStorei:ce,getParameter:me,updateUBOMapping:se,uniformBlockBinding:oe,texStorage2D:nt,texStorage3D:P,texSubImage2D:Bt,texSubImage3D:Se,compressedTexSubImage2D:un,compressedTexSubImage3D:Qe,scissor:Me,viewport:Ce,reset:we}}function Y2(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,u=new WeakMap,h=new Set,d,f=new WeakMap,m=new Set,_=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,T){return g?new OffscreenCanvas(P,T):Ra("canvas")}function x(P,T,j){let me=1,ce=nt(P);if((ce.width>j||ce.height>j)&&(me=j/Math.max(ce.width,ce.height)),me<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Me=Math.floor(me*ce.width),Ce=Math.floor(me*ce.height);d===void 0&&(d=p(Me,Ce));let se=T?p(Me,Ce):d;return se.width=Me,se.height=Ce,se.getContext("2d").drawImage(P,0,0,Me,Ce),Xe("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Me+"x"+Ce+")."),se}else return"data"in P&&Xe("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),P;return P}function v(P){return P.generateMipmaps}function y(P){n.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,T,j,me,ce,Me=!1){if(P!==null){if(n[P]!==void 0)return n[P];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ce;me&&(Ce=e.get("EXT_texture_norm16"),Ce||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=T;if(T===n.RED&&(j===n.FLOAT&&(se=n.R32F),j===n.HALF_FLOAT&&(se=n.R16F),j===n.UNSIGNED_BYTE&&(se=n.R8),j===n.UNSIGNED_SHORT&&Ce&&(se=Ce.R16_EXT),j===n.SHORT&&Ce&&(se=Ce.R16_SNORM_EXT)),T===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(se=n.R8UI),j===n.UNSIGNED_SHORT&&(se=n.R16UI),j===n.UNSIGNED_INT&&(se=n.R32UI),j===n.BYTE&&(se=n.R8I),j===n.SHORT&&(se=n.R16I),j===n.INT&&(se=n.R32I)),T===n.RG&&(j===n.FLOAT&&(se=n.RG32F),j===n.HALF_FLOAT&&(se=n.RG16F),j===n.UNSIGNED_BYTE&&(se=n.RG8),j===n.UNSIGNED_SHORT&&Ce&&(se=Ce.RG16_EXT),j===n.SHORT&&Ce&&(se=Ce.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(se=n.RG8UI),j===n.UNSIGNED_SHORT&&(se=n.RG16UI),j===n.UNSIGNED_INT&&(se=n.RG32UI),j===n.BYTE&&(se=n.RG8I),j===n.SHORT&&(se=n.RG16I),j===n.INT&&(se=n.RG32I)),T===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(se=n.RGB8UI),j===n.UNSIGNED_SHORT&&(se=n.RGB16UI),j===n.UNSIGNED_INT&&(se=n.RGB32UI),j===n.BYTE&&(se=n.RGB8I),j===n.SHORT&&(se=n.RGB16I),j===n.INT&&(se=n.RGB32I)),T===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),j===n.UNSIGNED_INT&&(se=n.RGBA32UI),j===n.BYTE&&(se=n.RGBA8I),j===n.SHORT&&(se=n.RGBA16I),j===n.INT&&(se=n.RGBA32I)),T===n.RGB&&(j===n.UNSIGNED_SHORT&&Ce&&(se=Ce.RGB16_EXT),j===n.SHORT&&Ce&&(se=Ce.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),T===n.RGBA){let oe=Me?ec:bt.getTransfer(ce);j===n.FLOAT&&(se=n.RGBA32F),j===n.HALF_FLOAT&&(se=n.RGBA16F),j===n.UNSIGNED_BYTE&&(se=oe===Ut?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&Ce&&(se=Ce.RGBA16_EXT),j===n.SHORT&&Ce&&(se=Ce.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function b(P,T){let j;return P?T===null||T===nr||T===Co?j=n.DEPTH24_STENCIL8:T===Ni?j=n.DEPTH32F_STENCIL8:T===Xa&&(j=n.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===nr||T===Co?j=n.DEPTH_COMPONENT24:T===Ni?j=n.DEPTH_COMPONENT32F:T===Xa&&(j=n.DEPTH_COMPONENT16),j}function E(P,T){return v(P)===!0||P.isFramebufferTexture&&P.minFilter!==rn&&P.minFilter!==sn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function R(P){let T=new WeakRef(P);i.get(P).__ref=T,m.add(T),_.register(P,T,T)}function w(P){let T=i.get(P).__ref;T!==void 0&&(m.delete(T),_.unregister(T))}function I(P){V(P.target)}function B(P){D(P.target)}function V(P){P.removeEventListener("dispose",I),w(P),k(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function D(P){P.removeEventListener("dispose",B),w(P),N(P)}function W(){for(let P of m){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):V(T))}m.clear(),h.clear()}function k(P){let T=i.get(P);if(T.__webglInit===void 0)return;let j=P.source,me=f.get(j);if(me){let ce=me[T.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&C(P),Object.keys(me).length===0&&f.delete(j)}i.remove(P)}function C(P){let T=i.get(P);n.deleteTexture(T.__webglTexture);let j=P.source,me=f.get(j);delete me[T.__cacheKey],o.memory.textures--}function N(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let j=P.depthTexture;if(j&&j.renderTarget===P&&V(j),P.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(T.__webglFramebuffer[ce]))for(let Me=0;Me<T.__webglFramebuffer[ce].length;Me++)n.deleteFramebuffer(T.__webglFramebuffer[ce][Me]);else n.deleteFramebuffer(T.__webglFramebuffer[ce]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ce])}else{if(Array.isArray(T.__webglFramebuffer))for(let ce=0;ce<T.__webglFramebuffer.length;ce++)n.deleteFramebuffer(T.__webglFramebuffer[ce]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ce=0;ce<T.__webglColorRenderbuffer.length;ce++)T.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ce]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let me=P.textures;for(let ce=0,Me=me.length;ce<Me;ce++){let Ce=i.get(me[ce]);Ce.__webglTexture&&(n.deleteTexture(Ce.__webglTexture),o.memory.textures--),i.remove(me[ce])}i.remove(P)}let O=0;function U(){O=0}function F(){return O}function Q(P){O=P}function ue(){let P=O;return P>=r.maxTextures&&Xe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),O+=1,P}function q(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ee(P,T){let j=i.get(P);if(P.isVideoTexture&&un(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&j.__version!==P.version){let me=P.image;if(me===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{he(j,P,T);return}}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+T)}function z(P,T){let j=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){he(j,P,T);return}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+T)}function $(P,T){let j=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){he(j,P,T);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+T)}function K(P,T){let j=i.get(P);if(P.version>0&&j.__version!==P.version){be(j,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+T)}let Y={[vr]:n.REPEAT,[Bi]:n.CLAMP_TO_EDGE,[wa]:n.MIRRORED_REPEAT},le={[rn]:n.NEAREST,[sd]:n.NEAREST_MIPMAP_NEAREST,[Ro]:n.NEAREST_MIPMAP_LINEAR,[sn]:n.LINEAR,[Wa]:n.LINEAR_MIPMAP_NEAREST,[ii]:n.LINEAR_MIPMAP_LINEAR},te={[p_]:n.NEVER,[l0]:n.ALWAYS,[m_]:n.LESS,[o0]:n.LEQUAL,[g_]:n.EQUAL,[a0]:n.GEQUAL,[x_]:n.GREATER,[v_]:n.NOTEQUAL};function xe(P,T){if(T.type===Ni&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===sn||T.magFilter===Wa||T.magFilter===Ro||T.magFilter===ii||T.minFilter===sn||T.minFilter===Wa||T.minFilter===Ro||T.minFilter===ii)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Y[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Y[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Y[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,le[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,le[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,te[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===rn||T.minFilter!==Ro&&T.minFilter!==ii||T.type===Ni&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ee(P,T){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),R(T));let me=T.source,ce=f.get(me);ce===void 0&&(ce={},f.set(me,ce));let Me=q(T);if(Me!==P.__cacheKey){ce[Me]===void 0&&(ce[Me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),ce[Me].usedTimes++;let Ce=ce[P.__cacheKey];Ce!==void 0&&(ce[P.__cacheKey].usedTimes--,Ce.usedTimes===0&&C(T)),P.__cacheKey=Me,P.__webglTexture=ce[Me].texture}return j}function ie(P,T,j){return Math.floor(Math.floor(P/j)/T)}function de(P,T,j,me){let Me=P.updateRanges;if(Me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,j,me,T.data);else{Me.sort((H,ae)=>H.start-ae.start);let Ce=0;for(let H=1;H<Me.length;H++){let ae=Me[Ce],re=Me[H],Ae=ae.start+ae.count,_e=ie(re.start,T.width,4),Te=ie(ae.start,T.width,4);re.start<=Ae+1&&_e===Te&&ie(re.start+re.count-1,T.width,4)===_e?ae.count=Math.max(ae.count,re.start+re.count-ae.start):(++Ce,Me[Ce]=re)}Me.length=Ce+1;let se=t.getParameter(n.UNPACK_ROW_LENGTH),oe=t.getParameter(n.UNPACK_SKIP_PIXELS),we=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let H=0,ae=Me.length;H<ae;H++){let re=Me[H],Ae=Math.floor(re.start/4),_e=Math.ceil(re.count/4),Te=Ae%T.width,$e=Math.floor(Ae/T.width),xt=_e,ve=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(n.UNPACK_SKIP_ROWS,$e),t.texSubImage2D(n.TEXTURE_2D,0,Te,$e,xt,ve,j,me,T.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function he(P,T,j){let me=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(me=n.TEXTURE_3D);let ce=Ee(P,T),Me=T.source;t.bindTexture(me,P.__webglTexture,n.TEXTURE0+j);let Ce=i.get(Me);if(Me.version!==Ce.__version||ce===!0){if(t.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ve=bt.getPrimaries(bt.workingColorSpace),Je=T.colorSpace===qt?null:bt.getPrimaries(T.colorSpace),mt=T.colorSpace===qt||ve===Je?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let oe=x(T.image,!1,r.maxTextureSize);oe=Qe(T,oe);let we=s.convert(T.format,T.colorSpace),H=s.convert(T.type),ae=M(T.internalFormat,we,H,T.normalized,T.colorSpace,T.isVideoTexture);xe(me,T);let re,Ae=T.mipmaps,_e=T.isVideoTexture!==!0,Te=Ce.__version===void 0||ce===!0,$e=Me.dataReady,xt=E(T,oe);if(T.isDepthTexture)ae=b(T.format===es,T.type),Te&&(_e?t.texStorage2D(n.TEXTURE_2D,1,ae,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,ae,oe.width,oe.height,0,we,H,null));else if(T.isDataTexture)if(Ae.length>0){_e&&Te&&t.texStorage2D(n.TEXTURE_2D,xt,ae,Ae[0].width,Ae[0].height);for(let ve=0,Je=Ae.length;ve<Je;ve++)re=Ae[ve],_e?$e&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,re.width,re.height,we,H,re.data):t.texImage2D(n.TEXTURE_2D,ve,ae,re.width,re.height,0,we,H,re.data);T.generateMipmaps=!1}else _e?(Te&&t.texStorage2D(n.TEXTURE_2D,xt,ae,oe.width,oe.height),$e&&de(T,oe,we,H)):t.texImage2D(n.TEXTURE_2D,0,ae,oe.width,oe.height,0,we,H,oe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){_e&&Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xt,ae,Ae[0].width,Ae[0].height,oe.depth);for(let ve=0,Je=Ae.length;ve<Je;ve++)if(re=Ae[ve],T.format!==Hi)if(we!==null)if(_e){if($e)if(T.layerUpdates.size>0){let mt=_0(re.width,re.height,T.format,T.type);for(let Ne of T.layerUpdates){let kt=re.data.subarray(Ne*mt/re.data.BYTES_PER_ELEMENT,(Ne+1)*mt/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,Ne,re.width,re.height,1,we,kt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,re.width,re.height,oe.depth,we,re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ve,ae,re.width,re.height,oe.depth,0,re.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?$e&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,re.width,re.height,oe.depth,we,H,re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ve,ae,re.width,re.height,oe.depth,0,we,H,re.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{_e&&Te&&t.texStorage2D(n.TEXTURE_2D,xt,ae,Ae[0].width,Ae[0].height);for(let ve=0,Je=Ae.length;ve<Je;ve++)re=Ae[ve],T.format!==Hi?we!==null?_e?$e&&t.compressedTexSubImage2D(n.TEXTURE_2D,ve,0,0,re.width,re.height,we,re.data):t.compressedTexImage2D(n.TEXTURE_2D,ve,ae,re.width,re.height,0,re.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?$e&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,re.width,re.height,we,H,re.data):t.texImage2D(n.TEXTURE_2D,ve,ae,re.width,re.height,0,we,H,re.data)}else if(T.isDataArrayTexture)if(_e){if(Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xt,ae,oe.width,oe.height,oe.depth),$e)if(T.layerUpdates.size>0){let ve=_0(oe.width,oe.height,T.format,T.type);for(let Je of T.layerUpdates){let mt=oe.data.subarray(Je*ve/oe.data.BYTES_PER_ELEMENT,(Je+1)*ve/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Je,oe.width,oe.height,1,we,H,mt)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,we,H,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ae,oe.width,oe.height,oe.depth,0,we,H,oe.data);else if(T.isData3DTexture)_e?(Te&&t.texStorage3D(n.TEXTURE_3D,xt,ae,oe.width,oe.height,oe.depth),$e&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,we,H,oe.data)):t.texImage3D(n.TEXTURE_3D,0,ae,oe.width,oe.height,oe.depth,0,we,H,oe.data);else if(T.isFramebufferTexture){if(Te)if(_e)t.texStorage2D(n.TEXTURE_2D,xt,ae,oe.width,oe.height);else{let ve=oe.width,Je=oe.height;for(let mt=0;mt<xt;mt++)t.texImage2D(n.TEXTURE_2D,mt,ae,ve,Je,0,we,H,null),ve>>=1,Je>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){let ve=n.canvas;if(ve.hasAttribute("layoutsubtree")||ve.setAttribute("layoutsubtree","true"),oe.parentNode!==ve){ve.appendChild(oe),h.add(T),ve.onpaint=Je=>{let mt=Je.changedElements;for(let Ne of h)mt.includes(Ne.image)&&(Ne.needsUpdate=!0)},ve.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,oe);else{let mt=n.RGBA,Ne=n.RGBA,kt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,mt,Ne,kt,oe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(_e&&Te){let ve=nt(Ae[0]);t.texStorage2D(n.TEXTURE_2D,xt,ae,ve.width,ve.height)}for(let ve=0,Je=Ae.length;ve<Je;ve++)re=Ae[ve],_e?$e&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,we,H,re):t.texImage2D(n.TEXTURE_2D,ve,ae,we,H,re);T.generateMipmaps=!1}else if(_e){if(Te){let ve=nt(oe);t.texStorage2D(n.TEXTURE_2D,xt,ae,ve.width,ve.height)}$e&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,H,oe)}else t.texImage2D(n.TEXTURE_2D,0,ae,we,H,oe);v(T)&&T.mipmapsAutoUpdate===!0&&y(me),Ce.__version=Me.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function be(P,T,j){if(T.image.length!==6)return;let me=Ee(P,T),ce=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+j);let Me=i.get(ce);if(ce.version!==Me.__version||me===!0){t.activeTexture(n.TEXTURE0+j);let Ce=bt.getPrimaries(bt.workingColorSpace),se=T.colorSpace===qt?null:bt.getPrimaries(T.colorSpace),oe=T.colorSpace===qt||Ce===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let we=T.isCompressedTexture||T.image[0].isCompressedTexture,H=T.image[0]&&T.image[0].isDataTexture,ae=[];for(let Ne=0;Ne<6;Ne++)!we&&!H?ae[Ne]=x(T.image[Ne],!0,r.maxCubemapSize):ae[Ne]=H?T.image[Ne].image:T.image[Ne],ae[Ne]=Qe(T,ae[Ne]);let re=ae[0],Ae=s.convert(T.format,T.colorSpace),_e=s.convert(T.type),Te=M(T.internalFormat,Ae,_e,T.normalized,T.colorSpace),$e=T.isVideoTexture!==!0,xt=Me.__version===void 0||me===!0,ve=ce.dataReady,Je=E(T,re);xe(n.TEXTURE_CUBE_MAP,T);let mt;if(T.isDepthTexture){if(Te=b(T.format===es,T.type),xt)if($e)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Te,re.width,re.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Te,re.width,re.height,0,Ae,_e,null)}else if(we){$e&&xt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,Te,re.width,re.height);for(let Ne=0;Ne<6;Ne++){mt=ae[Ne].mipmaps;for(let kt=0;kt<mt.length;kt++){let Dn=mt[kt];T.format!==Hi?Ae!==null?$e?ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,kt,0,0,Dn.width,Dn.height,Ae,Dn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,kt,Te,Dn.width,Dn.height,0,Dn.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,kt,0,0,Dn.width,Dn.height,Ae,_e,Dn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,kt,Te,Dn.width,Dn.height,0,Ae,_e,Dn.data)}}}else{if(mt=T.mipmaps,$e&&xt){mt.length>0&&Je++;let Ne=nt(ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,Te,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(H){$e?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,ae[Ne].width,ae[Ne].height,Ae,_e,ae[Ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Te,ae[Ne].width,ae[Ne].height,0,Ae,_e,ae[Ne].data);for(let kt=0;kt<mt.length;kt++){let cs=mt[kt].image[Ne].image;$e?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,kt+1,0,0,cs.width,cs.height,Ae,_e,cs.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,kt+1,Te,cs.width,cs.height,0,Ae,_e,cs.data)}}else{$e?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Ae,_e,ae[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Te,Ae,_e,ae[Ne]);for(let kt=0;kt<mt.length;kt++){let Dn=mt[kt];$e?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,kt+1,0,0,Ae,_e,Dn.image[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,kt+1,Te,Ae,_e,Dn.image[Ne])}}}v(T)&&T.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),Me.__version=ce.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ge(P,T,j,me,ce,Me){let Ce=s.convert(j.format,j.colorSpace),se=s.convert(j.type),oe=M(j.internalFormat,Ce,se,j.normalized,j.colorSpace),we=i.get(T),H=i.get(j);if(H.__renderTarget=T,!we.__hasExternalTextures){let ae=Math.max(1,T.width>>Me),re=Math.max(1,T.height>>Me);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,Me,oe,ae,re,T.depth,0,Ce,se,null):t.texImage2D(ce,Me,oe,ae,re,0,Ce,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Se(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ce,H.__webglTexture,0,Bt(T)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,ce,H.__webglTexture,Me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function je(P,T,j){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){let me=T.depthTexture,ce=me&&me.isDepthTexture?me.type:null,Me=b(T.stencilBuffer,ce),Ce=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Se(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Bt(T),Me,T.width,T.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt(T),Me,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Me,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,P)}else{let me=T.textures;for(let ce=0;ce<me.length;ce++){let Me=me[ce],Ce=s.convert(Me.format,Me.colorSpace),se=s.convert(Me.type),oe=M(Me.internalFormat,Ce,se,Me.normalized,Me.colorSpace);Se(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Bt(T),oe,T.width,T.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt(T),oe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,oe,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Be(P,T,j){let me=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=i.get(T.depthTexture);ce.__renderTarget=T;let Me=me?T.depthTexture.image[0]:T.depthTexture.image;(!ce.__webglTexture||Me.width!==T.width||Me.height!==T.height)&&(Me.width=T.width,Me.height=T.height,T.depthTexture.needsUpdate=!0),me?K(T.depthTexture,0):ee(T.depthTexture,0);let Ce=ce.__webglTexture,se=Bt(T),oe=me?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,we=T.depthTexture.format===es?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Yr)Se(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,oe,Ce,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,we,oe,Ce,0);else if(T.depthTexture.format===es)Se(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,oe,Ce,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,we,oe,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function at(P){let T=i.get(P),j=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let me=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),me){let ce=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,me.removeEventListener("dispose",ce)};me.addEventListener("dispose",ce),T.__depthDisposeCallback=ce}T.__boundDepthTexture=me}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let me=0;me<6;me++)Be(T.__webglFramebuffer[me],P,me);else P.texture.mipmaps.length>0?Be(T.__webglFramebuffer[0],P,0):Be(T.__webglFramebuffer,P,0);else if(j){T.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[me]),T.__webglDepthbuffer[me]===void 0)T.__webglDepthbuffer[me]=n.createRenderbuffer(),je(T.__webglDepthbuffer[me],P,!1);else{let ce=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer[me];n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,Me)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),je(T.__webglDepthbuffer,P,!1);else{let ce=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,Me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(P,T,j){let me=i.get(P);T!==void 0&&ge(me.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&at(P)}function ut(P){let T=P.texture,j=i.get(P),me=i.get(T);P.addEventListener("dispose",B),R(P);let ce=P.textures,Me=P.isWebGLCubeRenderTarget===!0,Ce=ce.length>1;if(Ce||(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=T.version,o.memory.textures++),Me){j.__webglFramebuffer=[];for(let se=0;se<6;se++)if(T.mipmaps.length>0){j.__webglFramebuffer[se]=[];for(let oe=0;oe<T.mipmaps.length;oe++)j.__webglFramebuffer[se][oe]=n.createFramebuffer()}else j.__webglFramebuffer[se]=n.createFramebuffer()}else{if(T.mipmaps.length>0){j.__webglFramebuffer=[];for(let se=0;se<T.mipmaps.length;se++)j.__webglFramebuffer[se]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let se=0,oe=ce.length;se<oe;se++){let we=i.get(ce[se]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Se(P)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let se=0;se<ce.length;se++){let oe=ce[se];j.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[se]);let we=s.convert(oe.format,oe.colorSpace),H=s.convert(oe.type),ae=M(oe.internalFormat,we,H,oe.normalized,oe.colorSpace,P.isXRRenderTarget===!0),re=Bt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,ae,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,j.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),je(j.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Me){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),xe(n.TEXTURE_CUBE_MAP,T);for(let se=0;se<6;se++)if(T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)ge(j.__webglFramebuffer[se][oe],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,oe);else ge(j.__webglFramebuffer[se],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);v(T)?y(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let se=0,oe=ce.length;se<oe;se++){let we=ce[se],H=i.get(we),ae=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ae=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,H.__webglTexture),xe(ae,we),ge(j.__webglFramebuffer,P,we,n.COLOR_ATTACHMENT0+se,ae,0),v(we)&&y(ae)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(se=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,me.__webglTexture),xe(se,T),T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)ge(j.__webglFramebuffer[oe],P,T,n.COLOR_ATTACHMENT0,se,oe);else ge(j.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,se,0);v(T)?y(se):T.mipmaps.length>0&&n.texParameteri(se,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&at(P)}function G(P){let T=P.textures;for(let j=0,me=T.length;j<me;j++){let ce=T[j];if(v(ce)&&ce.mipmapsAutoUpdate===!0){let Me=S(P),Ce=i.get(ce).__webglTexture;t.bindTexture(Me,Ce),y(Me),t.unbindTexture()}}}let cn=[];function ht(P){if(P.samples>0){if(Se(P)===!1){let T=P.textures,j=P.width,me=P.height,ce=n.COLOR_BUFFER_BIT,Me=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(P),se=T.length>1;if(se)for(let we=0;we<T.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let we=0;we<T.length;we++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[we]);let H=i.get(T[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,H,0)}n.blitFramebuffer(0,0,j,me,0,0,j,me,ce,n.NEAREST),l===!0&&(cn.length=0,cn.push(n.COLOR_ATTACHMENT0+we),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&cn.push(Me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,cn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let we=0;we<T.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[we]);let H=i.get(T[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,H,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Bt(P){return Math.min(r.maxSamples,P.samples)}function Se(P){let T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function un(P){let T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function Qe(P,T){let j=P.colorSpace,me=P.format,ce=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||j!==Zt&&j!==qt&&(bt.getTransfer(j)===Ut?(me!==Hi||ce!==Mi)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",j)),T}function nt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ue,this.resetTextureUnits=U,this.getTextureUnits=F,this.setTextureUnits=Q,this.setTexture2D=ee,this.setTexture2DArray=z,this.setTexture3D=$,this.setTextureCube=K,this.rebindTextures=rt,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=W}function q2(n,e){function t(i,r=qt){let s,o=bt.getTransfer(r);if(i===Mi)return n.UNSIGNED_BYTE;if(i===ad)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ld)return n.UNSIGNED_SHORT_5_5_5_1;if(i===t0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===n0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qm)return n.BYTE;if(i===e0)return n.SHORT;if(i===Xa)return n.UNSIGNED_SHORT;if(i===od)return n.INT;if(i===nr)return n.UNSIGNED_INT;if(i===Ni)return n.FLOAT;if(i===ir)return n.HALF_FLOAT;if(i===i0)return n.ALPHA;if(i===r0)return n.RGB;if(i===Hi)return n.RGBA;if(i===Yr)return n.DEPTH_COMPONENT;if(i===es)return n.DEPTH_STENCIL;if(i===cd)return n.RED;if(i===ud)return n.RED_INTEGER;if(i===Ns)return n.RG;if(i===hd)return n.RG_INTEGER;if(i===dd)return n.RGBA_INTEGER;if(i===Uc||i===Fc||i===Bc||i===kc)if(o===Ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Uc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Uc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fd||i===pd||i===md||i===gd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===fd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===md)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xd||i===vd||i===_d||i===yd||i===bd||i===Hc||i===Ed)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===xd||i===vd)return o===Ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===_d)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===yd)return s.COMPRESSED_R11_EAC;if(i===bd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Hc)return s.COMPRESSED_RG11_EAC;if(i===Ed)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Sd||i===Md||i===Td||i===wd||i===Ad||i===Rd||i===Cd||i===Id||i===Pd||i===Ld||i===Nd||i===Dd||i===Od||i===Ud)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Sd)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Md)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Td)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wd)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ad)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rd)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cd)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Id)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pd)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ld)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nd)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Dd)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Od)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ud)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fd||i===Bd||i===kd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Fd)return o===Ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hd||i===zd||i===zc||i===Gd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Hd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===zd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Co?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function j2(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,g0(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,x,v,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(g,p):p.isMeshLambertMaterial?(s(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),_(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,x,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===gn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===gn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),v=x.envMap,y=x.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(Z2.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ay),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function J2(n,e,t,i){let r={},s={};function o(x,v){let y=v.program;i.uniformBlockBinding(x,y,r[x.id])}function a(x,v){let y=r[x.id];y===void 0&&(m(x),y=l(x),r[x.id]=y,x.addEventListener("dispose",g));let S=v.program;i.updateUBOMapping(x,S);let M=e.render.frame;s[x.id]!==M&&(c(x),s[x.id]=M)}function l(x){let v=n.createBuffer(),y=x.__size,S=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,y,S),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function c(x){let v=r[x.id],y=x.uniforms,S=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let M=0,b=y.length;M<b;M++){let E=y[M];if(Array.isArray(E))for(let R=0,w=E.length;R<w;R++)u(E[R],M,R,S);else u(E,M,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,v,y,S){if(d(x,v,y,S)===!0){let M=x.__offset,b=x.value;if(Array.isArray(b)){let E=0;for(let R=0;R<b.length;R++){let w=b[R],I=_(w,!0);h(w,x.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(b,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,x.__data)}}function h(x,v,y){typeof x=="number"||typeof x=="boolean"?v[y]=x:x.isMatrix3?(v[y]=x.elements[0],v[y+1]=x.elements[1],v[y+2]=x.elements[2],v[y+3]=0,v[y+4]=x.elements[3],v[y+5]=x.elements[4],v[y+6]=x.elements[5],v[y+7]=0,v[y+8]=x.elements[6],v[y+9]=x.elements[7],v[y+10]=x.elements[8],v[y+11]=0):ArrayBuffer.isView(x)?v.set(x.subarray(0,v.length-y),y):x.toArray(v,y)}function d(x,v,y,S){let M=x.value,b=v+"_"+y;if(Array.isArray(M)){S[b]===void 0&&(S[b]=[]);let E=S[b],R=!1;for(let w=0;w<M.length;w++)f(M[w],E,w)===!0&&(R=!0);return R}return f(M,S,b)}function f(x,v,y){if(v[y]===void 0)return typeof x=="number"||typeof x=="boolean"?v[y]=x:ArrayBuffer.isView(x)?v[y]=x.slice():v[y]=x.clone(),!0;{let S=v[y];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return v[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function m(x){let v=x.uniforms,y=0,S=16;for(let b=0,E=v.length;b<E;b++){let R=Array.isArray(v[b])?v[b]:[v[b]];for(let w=0,I=R.length;w<I;w++){let B=R[w],V=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(v[b])||Array.isArray(B.value),W=y;for(let C=0,N=V.length;C<N;C++){let O=V[C],U=_(O,D),F=y%S,Q=F%U.boundary,ue=F+Q;y+=Q,ue!==0&&S-ue<U.storage&&(y+=S-ue),C===0&&(W=y),y+=U.storage}let k=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new k((y-W)/Float32Array.BYTES_PER_ELEMENT),B.__offset=W}}let M=y%S;return M>0&&(y+=S-M),x.__size=y,x.__cache={},this}function _(x,v){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",x),v===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(x){let v=x.target;v.removeEventListener("dispose",g),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function p(){for(let x in r)n.deleteBuffer(r[x]);r={},s={}}return{bind:o,update:a,dispose:p}}function e3(){return Mr===null&&(Mr=new Rs(Q2,16,16,Ns,ir),Mr.name="DFG_LUT",Mr.minFilter=sn,Mr.magFilter=sn,Mr.wrapS=Bi,Mr.wrapT=Bi,Mr.generateMipmaps=!1,Mr.needsUpdate=!0),Mr}var xT,vT,_T,yT,bT,ET,ST,MT,TT,wT,AT,RT,CT,IT,PT,LT,NT,DT,OT,UT,FT,BT,kT,HT,zT,GT,VT,WT,XT,YT,qT,$T,KT,ZT,jT,JT,QT,ew,tw,nw,iw,rw,sw,ow,aw,lw,cw,uw,hw,dw,fw,pw,mw,gw,xw,vw,_w,yw,bw,Ew,Sw,Mw,Tw,ww,Aw,Rw,Cw,Iw,Pw,Lw,Nw,Dw,Ow,Uw,Fw,Bw,kw,Hw,zw,Gw,Vw,Ww,Xw,Yw,qw,$w,Kw,Zw,jw,Jw,Qw,eA,tA,nA,iA,rA,sA,oA,aA,lA,cA,uA,hA,dA,fA,pA,mA,gA,xA,vA,_A,yA,bA,EA,SA,MA,TA,wA,AA,RA,CA,IA,PA,LA,NA,DA,OA,UA,FA,BA,kA,HA,zA,GA,VA,WA,XA,YA,qA,$A,KA,_t,Oe,Tr,Yd,ZA,J_,Xc,I_,nR,iR,Q_,ey,rR,sR,oR,$d,xR,ty,ny,iy,ry,sy,oy,D_,O_,U_,F_,B_,S0,M0,T0,b0,qa,o2,a2,z_,h2,qd,x2,_2,b2,S2,T2,R2,A0,R0,U2,H2,z2,G2,V2,Z_,Vc,E0,$2,K2,C0,I0,Z2,ay,Q2,Mr,Kd,ct=Ye(()=>{y0();y0();xT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vT=`#ifdef USE_ALPHAHASH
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
#endif`,_T=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ET=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ST=`#ifdef USE_AOMAP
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
#endif`,MT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,TT=`#ifdef USE_BATCHING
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
#endif`,wT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,AT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,RT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,CT=`float G_BlinnPhong_Implicit( ) {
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
} `,IT=`#ifdef USE_IRIDESCENCE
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
#endif`,PT=`#ifdef USE_BUMPMAP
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
#endif`,LT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,NT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,DT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,OT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,UT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,FT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,BT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,HT=`#define PI 3.141592653589793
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
} `,zT=`vec3 transformedNormal = objectNormal;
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
#endif`,GT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,VT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,WT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,XT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,YT="gl_FragColor = linearToOutputTexel( gl_FragColor );",qT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$T=`#ifdef USE_ENVMAP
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
#endif`,KT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ZT=`#ifdef USE_ENVMAP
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
#endif`,jT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,JT=`#ifdef USE_ENVMAP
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
#endif`,QT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ew=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iw=`#ifdef USE_GRADIENTMAP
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
}`,rw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ow=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lw=`#ifdef USE_ENVMAP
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
#endif`,cw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fw=`PhysicalMaterial material;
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
#endif`,pw=`uniform sampler2D dfgLUT;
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
}`,mw=`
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
#endif`,gw=`#if defined( RE_IndirectDiffuse )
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
#endif`,xw=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_w=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ew=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ww=`#if defined( USE_POINTS_UV )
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
#endif`,Aw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Iw=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lw=`#ifdef USE_MORPHTARGETS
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
#endif`,Nw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ow=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Uw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kw=`#ifdef USE_NORMALMAP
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
#endif`,Hw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ww=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$w=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tA=`float getShadowMask() {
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
}`,nA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iA=`#ifdef USE_SKINNING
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
#endif`,rA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sA=`#ifdef USE_SKINNING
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
#endif`,oA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,aA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uA=`#ifdef USE_TRANSMISSION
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
#endif`,hA=`#ifdef USE_TRANSMISSION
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
#endif`,dA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xA=`uniform sampler2D t2D;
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
}`,vA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_A=`uniform float backgroundBlurriness;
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
}`,yA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EA=`#include <common>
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
}`,SA=`#if DEPTH_PACKING == 3200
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
}`,MA=`#define DISTANCE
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
}`,TA=`#define DISTANCE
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
}`,wA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,AA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RA=`uniform float scale;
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
}`,CA=`uniform vec3 diffuse;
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
}`,IA=`#include <common>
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
}`,PA=`uniform vec3 diffuse;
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
}`,LA=`#define LAMBERT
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
}`,NA=`#define LAMBERT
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
}`,DA=`#define MATCAP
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
}`,OA=`#define MATCAP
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
}`,UA=`#define NORMAL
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
}`,FA=`#define NORMAL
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
}`,BA=`#define PHONG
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
}`,kA=`#define PHONG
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
}`,HA=`#define STANDARD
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
}`,zA=`#define STANDARD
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
}`,GA=`#define TOON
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
}`,VA=`#define TOON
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
}`,WA=`uniform float size;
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
}`,XA=`uniform vec3 diffuse;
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
}`,YA=`#include <common>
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
}`,qA=`uniform vec3 color;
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
}`,$A=`uniform float rotation;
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
}`,KA=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:xT,alphahash_pars_fragment:vT,alphamap_fragment:_T,alphamap_pars_fragment:yT,alphatest_fragment:bT,alphatest_pars_fragment:ET,aomap_fragment:ST,aomap_pars_fragment:MT,batching_pars_vertex:TT,batching_vertex:wT,begin_vertex:AT,beginnormal_vertex:RT,bsdfs:CT,iridescence_fragment:IT,bumpmap_pars_fragment:PT,clipping_planes_fragment:LT,clipping_planes_pars_fragment:NT,clipping_planes_pars_vertex:DT,clipping_planes_vertex:OT,color_fragment:UT,color_pars_fragment:FT,color_pars_vertex:BT,color_vertex:kT,common:HT,defaultnormal_vertex:zT,displacementmap_pars_vertex:GT,displacementmap_vertex:VT,emissivemap_fragment:WT,emissivemap_pars_fragment:XT,colorspace_fragment:YT,colorspace_pars_fragment:qT,envmap_fragment:$T,envmap_common_pars_fragment:KT,envmap_pars_fragment:ZT,envmap_pars_vertex:jT,envmap_physical_pars_fragment:lw,envmap_vertex:JT,fog_vertex:QT,fog_pars_vertex:ew,fog_fragment:tw,fog_pars_fragment:nw,gradientmap_pars_fragment:iw,lightmap_pars_fragment:rw,lights_lambert_fragment:sw,lights_lambert_pars_fragment:ow,lights_pars_begin:aw,lights_toon_fragment:cw,lights_toon_pars_fragment:uw,lights_phong_fragment:hw,lights_phong_pars_fragment:dw,lights_physical_fragment:fw,lights_physical_pars_fragment:pw,lights_fragment_begin:mw,lights_fragment_maps:gw,lights_fragment_end:xw,lightprobes_pars_fragment:vw,logdepthbuf_fragment:_w,logdepthbuf_pars_fragment:yw,logdepthbuf_pars_vertex:bw,logdepthbuf_vertex:Ew,map_fragment:Sw,map_pars_fragment:Mw,map_particle_fragment:Tw,map_particle_pars_fragment:ww,metalnessmap_fragment:Aw,metalnessmap_pars_fragment:Rw,morphinstance_vertex:Cw,morphcolor_vertex:Iw,morphnormal_vertex:Pw,morphtarget_pars_vertex:Lw,morphtarget_vertex:Nw,normal_fragment_begin:Dw,normal_fragment_maps:Ow,normal_pars_fragment:Uw,normal_pars_vertex:Fw,normal_vertex:Bw,normalmap_pars_fragment:kw,clearcoat_normal_fragment_begin:Hw,clearcoat_normal_fragment_maps:zw,clearcoat_pars_fragment:Gw,iridescence_pars_fragment:Vw,opaque_fragment:Ww,packing:Xw,premultiplied_alpha_fragment:Yw,project_vertex:qw,dithering_fragment:$w,dithering_pars_fragment:Kw,roughnessmap_fragment:Zw,roughnessmap_pars_fragment:jw,shadowmap_pars_fragment:Jw,shadowmap_pars_vertex:Qw,shadowmap_vertex:eA,shadowmask_pars_fragment:tA,skinbase_vertex:nA,skinning_pars_vertex:iA,skinning_vertex:rA,skinnormal_vertex:sA,specularmap_fragment:oA,specularmap_pars_fragment:aA,tonemapping_fragment:lA,tonemapping_pars_fragment:cA,transmission_fragment:uA,transmission_pars_fragment:hA,uv_pars_fragment:dA,uv_pars_vertex:fA,uv_vertex:pA,worldpos_vertex:mA,background_vert:gA,background_frag:xA,backgroundCube_vert:vA,backgroundCube_frag:_A,cube_vert:yA,cube_frag:bA,depth_vert:EA,depth_frag:SA,distance_vert:MA,distance_frag:TA,equirect_vert:wA,equirect_frag:AA,linedashed_vert:RA,linedashed_frag:CA,meshbasic_vert:IA,meshbasic_frag:PA,meshlambert_vert:LA,meshlambert_frag:NA,meshmatcap_vert:DA,meshmatcap_frag:OA,meshnormal_vert:UA,meshnormal_frag:FA,meshphong_vert:BA,meshphong_frag:kA,meshphysical_vert:HA,meshphysical_frag:zA,meshtoon_vert:GA,meshtoon_frag:VA,points_vert:WA,points_frag:XA,shadow_vert:YA,shadow_frag:qA,sprite_vert:$A,sprite_frag:KA},Oe={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Tr={basic:{uniforms:ri([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:ri([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:ri([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:ri([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:ri([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new ye(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:ri([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:ri([Oe.points,Oe.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:ri([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:ri([Oe.common,Oe.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:ri([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:ri([Oe.sprite,Oe.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:ri([Oe.common,Oe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:ri([Oe.lights,Oe.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Tr.physical={uniforms:ri([Tr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};Yd={r:0,b:0,g:0},ZA=new Le,J_=new it;J_.set(-1,0,0,0,1,0,0,0,1);Xc=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new uc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new an(5,5,5),s=new Pe({name:"CubemapFromEquirect",uniforms:Io(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:To});s.uniforms.tEquirect.value=t;let o=new ze(r,s),a=t.minFilter;return t.minFilter===ii&&(t.minFilter=sn),new za(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},I_=256,nR=3,iR=20,Q_=256,ey=16,rR=3,sR=new L,oR=new ye,$d=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new za(1,10,null),this._boxMesh=new ze(new an(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=sR}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(oR));let g=new za(i,r,u);return g.position.copy(a),g.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=N_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=L_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(I_,d0(e))}_fromTexture(e,t){e.mapping===Ao||e.mapping===Va?this._setSize(e.image.length===0?I_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=P_(e,!1,!1),i=Math.log2(e)-nR;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=P_(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ao||e.mapping===Va?(this._cubemapMaterial===null&&(this._cubemapMaterial=N_()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=L_()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=aR(),this._integrationMaterial=lR());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ey);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-rR)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Q_*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cR());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};xR={[Xm]:"LINEAR_TONE_MAPPING",[Ym]:"REINHARD_TONE_MAPPING",[qm]:"CINEON_TONE_MAPPING",[$m]:"ACES_FILMIC_TONE_MAPPING",[Zm]:"AGX_TONE_MAPPING",[jm]:"NEUTRAL_TONE_MAPPING",[Km]:"CUSTOM_TONE_MAPPING"};ty=new Mn,ny=new qr(1,1),iy=new dc(1),ry=new nc,sy=new Dh,oy=new uc,D_=[],O_=[],U_=new Float32Array(16),F_=new Float32Array(9),B_=new Float32Array(4);S0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=BR(t.type)}},M0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r2(t.type)}},T0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},b0=/(\w+)(\])?(\[|\.)?/g;qa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);s2(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};o2=37297,a2=0;z_=new it;h2={[Xm]:"Linear",[Ym]:"Reinhard",[qm]:"Cineon",[$m]:"ACESFilmic",[Zm]:"AgX",[jm]:"Neutral",[Km]:"Custom"};qd=new L;x2=/^[ \t]*#include +<([\w\d./]+)>/gm;_2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;b2={[Dc]:"SHADOWMAP_TYPE_PCF",[Ga]:"SHADOWMAP_TYPE_VSM"};S2={[Va]:"ENVMAP_MODE_REFRACTION"};T2={[Wm]:"ENVMAP_BLENDING_MULTIPLY",[a_]:"ENVMAP_BLENDING_MIX",[l_]:"ENVMAP_BLENDING_ADD"};R2=0,A0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new R0(e),t.set(e,i)),i}},R0=class{constructor(e){this.id=R2++,this.code=e,this.usedTimes=0}};U2=0;H2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z2=`uniform sampler2D shadow_pass;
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
}`,G2=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],V2=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Z_=new Le,Vc=new L,E0=new L;$2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K2=`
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

}`,C0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new fc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Pe({vertexShader:$2,fragmentShader:K2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new ot(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},I0=class extends _r{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new C0,p={},x=t.getContextAttributes(),v=null,y=null,S=[],M=[],b=new pe,E=null,R=null,w=new mn;w.viewport=new Rt;let I=new mn;I.viewport=new Rt;let B=[w,I],V=new ed,D=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ee=S[q];return ee===void 0&&(ee=new Ia,S[q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(q){let ee=S[q];return ee===void 0&&(ee=new Ia,S[q]=ee),ee.getGripSpace()},this.getHand=function(q){let ee=S[q];return ee===void 0&&(ee=new Ia,S[q]=ee),ee.getHandSpace()};function k(q){let ee=M.indexOf(q.inputSource);if(ee===-1)return;let z=S[ee];z!==void 0&&(z.update(q.inputSource,q.frame,c||o),z.dispatchEvent({type:q.type,data:q.inputSource}))}function C(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",C),r.removeEventListener("inputsourceschange",N);for(let q=0;q<S.length;q++){let ee=M[q];ee!==null&&(M[q]=null,S[q].disconnect(ee))}D=null,W=null,g.reset();for(let q in p)delete p[q];if(e.setRenderTarget(v),f=null,d=null,h=null,r=null,y=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(b.width,b.height,!1),R!==null){let q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",C),r.addEventListener("inputsourceschange",N),x.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,$=null,K=null;x.depth&&(K=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,z=x.stencil?es:Yr,$=x.stencil?Co:nr);let Y={colorFormat:t.RGBA8,depthFormat:K,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Y),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new zn(d.textureWidth,d.textureHeight,{format:Hi,type:Mi,depthTexture:new qr(d.textureWidth,d.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let z={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,z),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new zn(f.framebufferWidth,f.framebufferHeight,{format:Hi,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ue.setContext(r),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(q){for(let ee=0;ee<q.removed.length;ee++){let z=q.removed[ee],$=M.indexOf(z);$>=0&&(M[$]=null,S[$].disconnect(z))}for(let ee=0;ee<q.added.length;ee++){let z=q.added[ee],$=M.indexOf(z);if($===-1){for(let Y=0;Y<S.length;Y++)if(Y>=M.length){M.push(z),$=Y;break}else if(M[Y]===null){M[Y]=z,$=Y;break}if($===-1)break}let K=S[$];K&&K.connect(z)}}function O(q,ee){ee===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ee.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ee=q.near,z=q.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(z=g.depthFar)),V.near=I.near=w.near=ee,V.far=I.far=w.far=z,(D!==V.near||W!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),D=V.near,W=V.far),V.layers.mask=q.layers.mask|6,w.layers.mask=V.layers.mask&-5,I.layers.mask=V.layers.mask&-3;let $=q.parent,K=V.cameras;O(V,$);for(let Y=0;Y<K.length;Y++)O(K[Y],$);V.projectionMatrix.copy(w.projectionMatrix),V.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),U(q,V,$)};function U(q,ee,z){z===null?q.matrix.copy(ee.matrixWorld):(q.matrix.copy(z.matrixWorld),q.matrix.invert(),q.matrix.multiply(ee.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ho*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(V)},this.getCameraTexture=function(q){return p[q]};let F=null;function Q(q,ee){if(u=ee.getViewerPose(c||o),m=ee,u!==null){let z=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let $=!1;z.length!==V.cameras.length&&(V.cameras.length=0,$=!0);for(let te=0;te<z.length;te++){let xe=z[te],Ee=null;if(f!==null)Ee=f.getViewport(xe);else{let de=h.getViewSubImage(d,xe);Ee=de.viewport,te===0&&(e.setRenderTargetTextures(y,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(y))}let ie=B[te];ie===void 0&&(ie=new mn,ie.layers.enable(te),ie.viewport=new Rt,B[te]=ie),ie.matrix.fromArray(xe.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(xe.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),te===0&&(V.matrix.copy(ie.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),$===!0&&V.cameras.push(ie)}let K=r.enabledFeatures;if(K&&K.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=i.getBinding();let te=h.getDepthInformation(z[0]);te&&te.isValid&&te.texture&&g.init(te,r.renderState)}if(K&&K.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let te=0;te<z.length;te++){let xe=z[te].camera;if(xe){let Ee=p[xe];Ee||(Ee=new fc,p[xe]=Ee);let ie=h.getCameraImage(xe);Ee.sourceTexture=ie}}}}for(let z=0;z<S.length;z++){let $=M[z],K=S[z];$!==null&&K!==void 0&&K.update($,ee,c||o)}F&&F(q,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),m=null}let ue=new j_;ue.setAnimationLoop(Q),this.setAnimationLoop=function(q){F=q},this.dispose=function(){}}},Z2=new Le,ay=new it;ay.set(-1,0,0,0,1,0,0,0,1);Q2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mr=null;Kd=class{constructor(e={}){let{canvas:t=__(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Mi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let _=f,g=new Set([dd,hd,ud]),p=new Set([Mi,nr,Xa,Co,ad,ld]),x=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,M=null,b=[],E=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,I=!1,B=null,V=null,D=null,W=null;this._outputColorSpace=Rn;let k=0,C=0,N=null,O=-1,U=null,F=new Rt,Q=new Rt,ue=null,q=new ye(0),ee=0,z=t.width,$=t.height,K=1,Y=null,le=null,te=new Rt(0,0,z,$),xe=new Rt(0,0,z,$),Ee=!1,ie=new Cs,de=new Oh,he=!1,be=!1,ge=new Le,je=new L,Be=new Rt,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function ut(){return N===null?K:1}let G=i;function cn(A,X){return t.getContext(A,X)}let ht,Bt,Se,un,Qe,nt,P,T,j,me,ce,Me,Ce,se,oe,we,H,ae,re,Ae,_e,Te,$e;try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",mt,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),G===null){let X="webgl2";if(G=cn(X,A),G===null)throw cn(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xt()}catch(A){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),tt("WebGLRenderer: "+A.message),A}function xt(){ht=new hR(G),ht.init(),_e=new q2(G,ht),Bt=new eR(G,ht,e,_e),Se=new X2(G,ht),Bt.reversedDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),V=G.createFramebuffer(),D=G.createFramebuffer(),W=G.createFramebuffer(),un=new pR(G),Qe=new P2,nt=new Y2(G,ht,Se,Qe,Bt,_e,un),P=new uR(w),T=new gT(G),Te=new JA(G,T),j=new dR(G,T,un,Te),me=new gR(G,j,T,Te,un),ae=new mR(G,Bt,nt),oe=new tR(Qe),ce=new I2(w,P,ht,Bt,Te,oe),Me=new j2(w,Qe),Ce=new N2,se=new k2(ht),H=new jA(w,P,Se,me,m,l),we=new W2(w,me,Bt),$e=new J2(G,un,Bt,Se),re=new QA(G,ht,un),Ae=new fR(G,ht,un),un.programs=ce.programs,w.capabilities=Bt,w.extensions=ht,w.properties=Qe,w.renderLists=Ce,w.shadowMap=we,w.state=Se,w.info=un}_!==Mi&&(R=new vR(_,t.width,t.height,a,r,s));let ve=new I0(w,G);this.xr=ve,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=ht.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ht.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(A){A!==void 0&&(K=A,this.setSize(z,$,!1))},this.getSize=function(A){return A.set(z,$)},this.setSize=function(A,X,ne=!0){if(ve.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}z=A,$=X,t.width=Math.floor(A*K),t.height=Math.floor(X*K),ne===!0&&(t.style.width=A+"px",t.style.height=X+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(z*K,$*K).floor()},this.setDrawingBufferSize=function(A,X,ne){z=A,$=X,K=ne,t.width=Math.floor(A*ne),t.height=Math.floor(X*ne),this.setViewport(0,0,A,X)},this.setEffects=function(A){if(_===Mi){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let X=0;X<A.length;X++)if(A[X].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(F)},this.getViewport=function(A){return A.copy(te)},this.setViewport=function(A,X,ne,Z){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,X,ne,Z),Se.viewport(F.copy(te).multiplyScalar(ut()).round())},this.getScissor=function(A){return A.copy(xe)},this.setScissor=function(A,X,ne,Z){A.isVector4?xe.set(A.x,A.y,A.z,A.w):xe.set(A,X,ne,Z),Se.scissor(Q.copy(xe).multiplyScalar(ut()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(A){Se.setScissorTest(Ee=A)},this.setOpaqueSort=function(A){Y=A},this.setTransparentSort=function(A){le=A},this.getClearColor=function(A){return A.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,ne=!0){let Z=0;if(A){let J=!1;if(N!==null){let Ie=N.texture.format;J=g.has(Ie)}if(J){let Ie=N.texture.type,He=p.has(Ie),Re=H.getClearColor(),Ue=H.getClearAlpha(),We=Re.r,lt=Re.g,Tt=Re.b;He?(x[0]=We,x[1]=lt,x[2]=Tt,x[3]=Ue,G.clearBufferuiv(G.COLOR,0,x)):(v[0]=We,v[1]=lt,v[2]=Tt,v[3]=Ue,G.clearBufferiv(G.COLOR,0,v))}else Z|=G.COLOR_BUFFER_BIT}X&&(Z|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Z|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&G.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),H.dispose(),Ce.dispose(),se.dispose(),nt.dispose(),Qe.dispose(),P.dispose(),me.dispose(),j.dispose(),Te.dispose(),$e.dispose(),ce.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",nx),ve.removeEventListener("sessionend",ix),Xs.stop()};function Je(A){A.preventDefault(),tc("WebGLRenderer: Context Lost."),I=!0}function mt(){tc("WebGLRenderer: Context Restored."),I=!1;let A=un.autoReset,X=we.enabled,ne=we.autoUpdate,Z=we.needsUpdate,J=we.type;xt(),un.autoReset=A,we.enabled=X,we.autoUpdate=ne,we.needsUpdate=Z,we.type=J}function Ne(A){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function kt(A){let X=A.target;X.removeEventListener("dispose",kt),Dn(X)}function Dn(A){cs(A),Qe.remove(A)}function cs(A){let X=Qe.get(A).programs;X!==void 0&&(X.forEach(function(ne){ce.releaseProgram(ne)}),A.isShaderMaterial&&ce.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,ne,Z,J,Ie){X===null&&(X=at);let He=J.isMesh&&J.matrixWorld.determinantAffine()<0,Re=kE(A,X,ne,Z,J);Se.setMaterial(Z,He);let Ue=ne.index,We=1;if(Z.wireframe===!0){if(Ue=j.getWireframeAttribute(ne),Ue===void 0)return;We=2}let lt=ne.drawRange,Tt=ne.attributes.position,Ge=lt.start*We,wt=(lt.start+lt.count)*We;Ie!==null&&(Ge=Math.max(Ge,Ie.start*We),wt=Math.min(wt,(Ie.start+Ie.count)*We)),Ue!==null?(Ge=Math.max(Ge,0),wt=Math.min(wt,Ue.count)):Tt!=null&&(Ge=Math.max(Ge,0),wt=Math.min(wt,Tt.count));let yn=wt-Ge;if(yn<0||yn===1/0)return;Te.setup(J,Z,Re,ne,Ue);let Xt,Vt=re;if(Ue!==null&&(Xt=T.get(Ue),Vt=Ae,Vt.setIndex(Xt)),J.isMesh)Z.wireframe===!0?(Se.setLineWidth(Z.wireframeLinewidth*ut()),Vt.setMode(G.LINES)):Vt.setMode(G.TRIANGLES);else if(J.isLine){let Kn=Z.linewidth;Kn===void 0&&(Kn=1),Se.setLineWidth(Kn*ut()),J.isLineSegments?Vt.setMode(G.LINES):J.isLineLoop?Vt.setMode(G.LINE_LOOP):Vt.setMode(G.LINE_STRIP)}else J.isPoints?Vt.setMode(G.POINTS):J.isSprite&&Vt.setMode(G.TRIANGLES);if(J.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))Vt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Kn=J._multiDrawStarts,Ve=J._multiDrawCounts,ci=J._multiDrawCount,Dt=Ue?T.get(Ue).bytesPerElement:1,Ys=Qe.get(Z).currentProgram.getUniforms();for(let Zn=0;Zn<ci;Zn++)Ys.setValue(G,"_gl_DrawID",Zn),Vt.render(Kn[Zn]/Dt,Ve[Zn])}else if(J.isInstancedMesh)Vt.renderInstances(Ge,yn,J.count);else if(ne.isInstancedBufferGeometry){let Kn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ve=Math.min(ne.instanceCount,Kn);Vt.renderInstances(Ge,yn,Ve)}else Vt.render(Ge,yn)};function tx(A,X,ne,Z){B!==null&&A.isNodeMaterial&&B.setObject(Z,A),he===!0&&oe.setState(A,ne,!1),A.transparent===!0&&A.side===Nt&&A.forceSinglePass===!1?(A.side=gn,A.needsUpdate=!0,_l(A,X,Z),A.side=Er,A.needsUpdate=!0,_l(A,X,Z),A.side=Nt):_l(A,X,Z)}this.compile=function(A,X,ne=null){ne===null&&(ne=A),B!==null&&B.renderStart(A,X,ne),M=se.get(ne),M.init(X),E.push(M),ne.traverseVisible(function(J){J.isLight&&J.layers.test(X.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),A!==ne&&A.traverseVisible(function(J){J.isLight&&J.layers.test(X.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),M.setupLights(),B!==null&&B.updateLights(M.state.lightsArray),be=this.localClippingEnabled,he=oe.init(this.clippingPlanes,be),he===!0&&oe.setGlobalState(this.clippingPlanes,X),B!==null&&we.render(M.state.shadowsArray,ne,X);let Z=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ie=J.material;if(Ie)if(Array.isArray(Ie))for(let He=0;He<Ie.length;He++){let Re=Ie[He];tx(Re,ne,X,J),Z.add(Re)}else tx(Ie,ne,X,J),Z.add(Ie)}),M=E.pop(),B!==null&&B.renderEnd(),Z},this.compileAsync=function(A,X,ne=null){let Z=this.compile(A,X,ne);return new Promise(J=>{function Ie(){if(Z.forEach(function(He){let Ue=Qe.get(He).currentProgram;(Ue===void 0||Ue.isReady())&&Z.delete(He)}),Z.size===0){J(A);return}setTimeout(Ie,10)}ht.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let _p=null;function FE(A){_p&&_p(A)}function nx(){Xs.stop()}function ix(){Xs.start()}let Xs=new j_;Xs.setAnimationLoop(FE),typeof self<"u"&&Xs.setContext(self),this.setAnimationLoop=function(A){_p=A,ve.setAnimationLoop(A),A===null?Xs.stop():Xs.start()},ve.addEventListener("sessionstart",nx),ve.addEventListener("sessionend",ix),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;B!==null&&B.renderStart(A,X);let ne=ve.enabled===!0&&ve.isPresenting===!0,Z=R!==null&&(N===null||ne)&&R.begin(w,N);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(X),X=ve.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,X,N),M=se.get(A,E.length),M.init(X),M.state.textureUnits=nt.getTextureUnits(),E.push(M),ge.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?de.setFromArrayCamera(X):ie.setFromProjectionMatrix(ge,ki,X.reversedDepth),be=this.localClippingEnabled,he=oe.init(this.clippingPlanes,be),S=Ce.get(A,b.length),S.init(),b.push(S),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let He=w.xr.getDepthSensingMesh();He!==null&&yp(He,X,-1/0,w.sortObjects)}yp(A,X,0,w.sortObjects),S.finish(),B!==null&&B.updateLights(M.state.lightsArray),w.sortObjects===!0&&S.sort(Y,le),rt=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,rt&&H.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),he===!0&&oe.beginShadows();let J=M.state.shadowsArray;if(we.render(J,A,X),he===!0&&oe.endShadows(),(Z&&R.hasRenderPass())===!1){let He=S.opaque,Re=S.transmissive;if(M.setupLights(),X.isArrayCamera){let Ue=X.cameras;if(Re.length>0)for(let We=0,lt=Ue.length;We<lt;We++){let Tt=Ue[We];sx(He,Re,A,Tt)}rt&&H.render(A);for(let We=0,lt=Ue.length;We<lt;We++){let Tt=Ue[We];rx(S,A,Tt,Tt.viewport)}}else Re.length>0&&sx(He,Re,A,X),rt&&H.render(A),rx(S,A,X)}N!==null&&C===0&&(nt.updateMultisampleRenderTarget(N),nt.updateRenderTargetMipmap(N)),Z&&R.end(w),A.isScene===!0&&A.onAfterRender(w,A,X),Te.resetDefaultState(),O=-1,U=null,E.pop(),E.length>0?(M=E[E.length-1],nt.setTextureUnits(M.state.textureUnits),he===!0&&oe.setGlobalState(w.clippingPlanes,M.state.camera)):M=null,b.pop(),b.length>0?S=b[b.length-1]:S=null,B!==null&&B.renderEnd()};function yp(A,X,ne,Z){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)ne=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let He=X.isArrayCamera?de:ie;if(!A.frustumCulled||A.intersectsFrustum(He)){Z&&Be.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ge);let Re=me.update(A),Ue=A.material;Ue.visible&&S.push(A,Re,Ue,ne,Be.z,null,X)}}else if(A.isMesh||A.isLine||A.isPoints){let He=X.isArrayCamera?de:ie;if(!A.frustumCulled||A.intersectsFrustum(He)){let Re=me.update(A),Ue=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Be.copy(A.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Be.copy(Re.boundingSphere.center)),Be.applyMatrix4(A.matrixWorld).applyMatrix4(ge)),Array.isArray(Ue)){let We=Re.groups;for(let lt=0,Tt=We.length;lt<Tt;lt++){let Ge=We[lt],wt=Ue[Ge.materialIndex];wt&&wt.visible&&S.push(A,Re,wt,ne,Be.z,Ge,X)}}else Ue.visible&&S.push(A,Re,Ue,ne,Be.z,null,X)}}}let Ie=A.children;for(let He=0,Re=Ie.length;He<Re;He++)yp(Ie[He],X,ne,Z)}function rx(A,X,ne,Z){let{opaque:J,transmissive:Ie,transparent:He}=A;M.setupLightsView(ne),he===!0&&oe.setGlobalState(w.clippingPlanes,ne),Z&&Se.viewport(F.copy(Z)),J.length>0&&Su(J,X,ne),Ie.length>0&&Su(Ie,X,ne),He.length>0&&Su(He,X,ne),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function sx(A,X,ne,Z){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Z.id]===void 0){let Ge=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Z.id]=new zn(1,1,{generateMipmaps:!0,type:Ge?ir:Mi,minFilter:ii,samples:Math.max(4,Bt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Ie=M.state.transmissionRenderTarget[Z.id],He=Z.viewport||F;Ie.setSize(He.z*w.transmissionResolutionScale,He.w*w.transmissionResolutionScale);let Re=w.getRenderTarget(),Ue=w.getActiveCubeFace(),We=w.getActiveMipmapLevel();w.setRenderTarget(Ie),w.getClearColor(q),ee=w.getClearAlpha(),ee<1&&w.setClearColor(16777215,.5),w.clear(),rt&&H.render(ne);let lt=w.toneMapping;w.toneMapping=Sr;let Tt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),M.setupLightsView(Z),he===!0&&oe.setGlobalState(w.clippingPlanes,Z),Su(A,ne,Z),nt.updateMultisampleRenderTarget(Ie),nt.updateRenderTargetMipmap(Ie),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let wt=0,yn=X.length;wt<yn;wt++){let Xt=X[wt],{object:Vt,geometry:Kn,material:Ve,group:ci}=Xt;if(Ve.side===Nt&&Vt.layers.test(Z.layers)){let Dt=Ve.side;Ve.side=gn,Ve.needsUpdate=!0,ox(Vt,ne,Z,Kn,Ve,ci),Ve.side=Dt,Ve.needsUpdate=!0,Ge=!0}}Ge===!0&&(nt.updateMultisampleRenderTarget(Ie),nt.updateRenderTargetMipmap(Ie))}w.setRenderTarget(Re,Ue,We),w.setClearColor(q,ee),Tt!==void 0&&(Z.viewport=Tt),w.toneMapping=lt}function Su(A,X,ne){let Z=X.isScene===!0?X.overrideMaterial:null;for(let J=0,Ie=A.length;J<Ie;J++){let He=A[J],{object:Re,geometry:Ue,group:We}=He,lt=He.material;lt.allowOverride===!0&&Z!==null&&(lt=Z),Re.layers.test(ne.layers)&&ox(Re,X,ne,Ue,lt,We)}}function ox(A,X,ne,Z,J,Ie){B!==null&&J.isNodeMaterial&&B.setObject(A,J),A.onBeforeRender(w,X,ne,Z,J,Ie),A.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(w,X,ne,Z,A,Ie),J.transparent===!0&&J.side===Nt&&J.forceSinglePass===!1?(J.side=gn,J.needsUpdate=!0,w.renderBufferDirect(ne,X,Z,J,A,Ie),J.side=Er,J.needsUpdate=!0,w.renderBufferDirect(ne,X,Z,J,A,Ie),J.side=Nt):w.renderBufferDirect(ne,X,Z,J,A,Ie),A.onAfterRender(w,X,ne,Z,J,Ie)}function ax(A){let X=0;for(let ne of A)ne.texture!==null&&X++;return X}function _l(A,X,ne){X.isScene!==!0&&(X=at);let Z=Qe.get(A),J=M.state.lights,Ie=M.state.shadowsArray,He=J.state.version,Re=ce.getParameters(A,J.state,Ie,X,ne,M.state.lightProbeGridArray),Ue=ce.getProgramCacheKey(Re),We=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?X.environment:null,Z.fog=X.fog;let lt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=P.get(A.envMap||Z.environment,lt),Z.envMapRotation=Z.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",kt),We=new Map,Z.programs=We,Z.programVariants=new Map);let Tt=We.get(Ue);if(Tt!==void 0){if(Z.currentProgram===Tt&&Z.lightsStateVersion===He)return cx(A,Re),Tt}else Re.uniforms=ce.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,ne,Re),A.onBeforeCompile(Re,w),Tt=ce.acquireProgram(Re,Ue),We.set(Ue,Tt),Z.uniforms=Re.uniforms;let Ge=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ge.clippingPlanes=oe.uniform),cx(A,Re),Z.needsLights=zE(A),Z.lightsStateVersion=He,Z.needsLights&&(Ge.ambientLightColor.value=J.state.ambient,Ge.lightProbe.value=J.state.probe,Ge.sunLights.value=J.state.sun,Ge.sunLightShadows.value=J.state.sunShadow,Ge.directionalLights.value=J.state.directional,Ge.directionalLightShadows.value=J.state.directionalShadow,Ge.spotLights.value=J.state.spot,Ge.spotLightShadows.value=J.state.spotShadow,Ge.rectAreaLights.value=J.state.rectArea,Ge.ltc_1.value=J.state.rectAreaLTC1,Ge.ltc_2.value=J.state.rectAreaLTC2,Ge.pointLights.value=J.state.point,Ge.pointLightShadows.value=J.state.pointShadow,Ge.hemisphereLights.value=J.state.hemi,Ge.sunShadowMatrix.value=J.state.sunShadowMatrix,Ge.sunShadowCascade.value=J.state.sunShadowCascade,Ge.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ge.spotLightMatrix.value=J.state.spotLightMatrix,Ge.spotLightMap.value=J.state.spotLightMap,Ge.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=ax(M.state.lightProbeGridArray),Z.currentProgram=Tt,Z.uniformsList=null,Tt}function BE(A,X,ne,Z,J){let Ie=Qe.get(A),He=Ie.currentProgram.id+","+Z+","+J,Re=Ie.programVariants.get(He);return Re===void 0?(Re=_l(A,X,ne),Ie.programVariants.set(He,Re)):(Ie.currentProgram=Re,Ie.uniformsList=null,Ie.outputColorSpace=Z,Ie.toneMapping=J),Re}function lx(A){if(A.uniformsList===null){let X=A.currentProgram.getUniforms();A.uniformsList=qa.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function cx(A,X){let ne=Qe.get(A);ne.outputColorSpace=X.outputColorSpace,ne.batching=X.batching,ne.batchingColor=X.batchingColor,ne.instancing=X.instancing,ne.instancingColor=X.instancingColor,ne.instancingMorph=X.instancingMorph,ne.skinning=X.skinning,ne.morphTargets=X.morphTargets,ne.morphNormals=X.morphNormals,ne.morphColors=X.morphColors,ne.morphTargetsCount=X.morphTargetsCount,ne.numClippingPlanes=X.numClippingPlanes,ne.numIntersection=X.numClipIntersection,ne.vertexAlphas=X.vertexAlphas,ne.vertexTangents=X.vertexTangents,ne.toneMapping=X.toneMapping}function kE(A,X,ne,Z,J){X.isScene!==!0&&(X=at),nt.resetTextureUnits();let Ie=X.fog,He=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?X.environment:null,Re=N===null?w.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:bt.workingColorSpace,Ue=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,We=P.get(Z.envMap||He,Ue),lt=Z.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Tt=!!ne.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ge=!!ne.morphAttributes.position,wt=!!ne.morphAttributes.normal,yn=!!ne.morphAttributes.color,Xt=Sr;Z.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Xt=w.toneMapping);let Vt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Kn=Vt!==void 0?Vt.length:0,Ve=Qe.get(Z),ci=M.state.lights;if(he===!0&&(be===!0||A!==U)){let Qt=A===U&&Z.id===O;oe.setState(Z,A,Qt)}let Dt=!1,Ys=!1;Z.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==ci.state.version||J.isBatchedMesh&&Ve.batching===!1||!J.isBatchedMesh&&Ve.batching===!0||J.isBatchedMesh&&Ve.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ve.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ve.instancing===!1||!J.isInstancedMesh&&Ve.instancing===!0||J.isSkinnedMesh&&Ve.skinning===!1||!J.isSkinnedMesh&&Ve.skinning===!0||J.isInstancedMesh&&Ve.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ve.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ve.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ve.instancingMorph===!1&&J.morphTexture!==null||Ve.envMap!==We||Z.fog===!0&&Ve.fog!==Ie||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==oe.numPlanes||Ve.numIntersection!==oe.numIntersection)||Ve.vertexAlphas!==lt||Ve.vertexTangents!==Tt||Ve.morphTargets!==Ge||Ve.morphNormals!==wt||Ve.morphColors!==yn||Ve.morphTargetsCount!==Kn||Ve.numLightProbeGrids!==ax(M.state.lightProbeGridArray)?Dt=!0:(Ve.outputColorSpace!==Re||Ve.toneMapping!==Xt)&&(Ys=!0):(Dt=!0,Ve.__version=Z.version);let Zn=Ve.currentProgram;(Dt===!0||Ys===!0)&&(Zn=Ys===!0?BE(Z,X,J,Re,Xt):_l(Z,X,J),B&&Z.isNodeMaterial&&B.onUpdateProgram(Z,Zn,Ve));let Mu=!1,us=!1,qs=!1,Lt=Zn.getUniforms(),Vn=Ve.uniforms;if(Se.useProgram(Zn.program)&&(Mu=!0,us=!0,qs=!0),Z.id!==O&&(O=Z.id,us=!0),Mu||U!==A){Se.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Lt.setValue(G,"projectionMatrix",A.projectionMatrix),Lt.setValue(G,"viewMatrix",A.matrixWorldInverse);let On=Lt.map.cameraPosition;On!==void 0&&On.setValue(G,je.setFromMatrixPosition(A.matrixWorld)),Bt.logarithmicDepthBuffer&&Lt.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Lt.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),U!==A&&(U=A,us=!0,qs=!0)}if(Ve.needsLights&&(ci.state.sunShadowMap.length>0&&Lt.setValue(G,"sunShadowMap",ci.state.sunShadowMap,nt),ci.state.directionalShadowMap.length>0&&Lt.setValue(G,"directionalShadowMap",ci.state.directionalShadowMap,nt),ci.state.spotShadowMap.length>0&&Lt.setValue(G,"spotShadowMap",ci.state.spotShadowMap,nt),ci.state.pointShadowMap.length>0&&Lt.setValue(G,"pointShadowMap",ci.state.pointShadowMap,nt)),J.isSkinnedMesh){Lt.setOptional(G,J,"bindMatrix"),Lt.setOptional(G,J,"bindMatrixInverse");let Qt=J.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Lt.setValue(G,"boneTexture",Qt.boneTexture,nt))}J.isBatchedMesh&&(Lt.setOptional(G,J,"batchingTexture"),Lt.setValue(G,"batchingTexture",J._matricesTexture,nt),Lt.setOptional(G,J,"batchingIdTexture"),Lt.setValue(G,"batchingIdTexture",J._indirectTexture,nt),Lt.setOptional(G,J,"batchingColorTexture"),J._colorsTexture!==null&&Lt.setValue(G,"batchingColorTexture",J._colorsTexture,nt));let Yi=ne.morphAttributes;if((Yi.position!==void 0||Yi.normal!==void 0||Yi.color!==void 0)&&ae.update(J,ne,Zn),(us||Ve.receiveShadow!==J.receiveShadow)&&(Ve.receiveShadow=J.receiveShadow,Lt.setValue(G,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&X.environment!==null&&(Vn.envMapIntensity.value=X.environmentIntensity),Vn.dfgLUT!==void 0&&(Vn.dfgLUT.value=e3()),us){if(Lt.setValue(G,"toneMappingExposure",w.toneMappingExposure),Ve.needsLights&&HE(Vn,qs),Ie&&Z.fog===!0&&Me.refreshFogUniforms(Vn,Ie),Me.refreshMaterialUniforms(Vn,Z,K,$,M.state.transmissionRenderTarget[A.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let Qt=y,On=0;for(let Ir of M.state.lightProbeGridArray)Ir.texture!==null&&(Qt.textures[On]=Ir.texture,Qt.min[On]=Ir.boundingBox.min,Qt.max[On]=Ir.boundingBox.max,Qt.resolution[On]=Ir.resolution,On++);for(let Ir in Qt)Qt[Ir].length=On;Vn.probesSH.value=Qt.textures,Vn.probesMin.value=Qt.min,Vn.probesMax.value=Qt.max,Vn.probesResolution.value=Qt.resolution}qa.upload(G,lx(Ve),Vn,nt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(qa.upload(G,lx(Ve),Vn,nt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Lt.setValue(G,"center",J.center),Lt.setValue(G,"modelViewMatrix",J.modelViewMatrix),Lt.setValue(G,"normalMatrix",J.normalMatrix),Lt.setValue(G,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Qt=Z.uniformsGroups;for(let On=0,Ir=Qt.length;On<Ir;On++){let hx=Qt[On];$e.update(hx,Zn),$e.bind(hx,Zn)}}return Zn}function HE(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.sunLights.needsUpdate=X,A.sunLightShadows.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function zE(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(A,X,ne){let Z=Qe.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Qe.get(A.texture).__webglTexture=X,Qe.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ne,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){let ne=Qe.get(A);ne.__webglFramebuffer=X,ne.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,ne=0){N=A,k=X,C=ne;let Z=null,J=!1,Ie=!1;if(A){let Re=Qe.get(A);if(Re.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(G.FRAMEBUFFER,Re.__webglFramebuffer),F.copy(A.viewport),Q.copy(A.scissor),ue=A.scissorTest,Se.viewport(F),Se.scissor(Q),Se.setScissorTest(ue),O=-1;return}else if(Re.__webglFramebuffer===void 0)nt.setupRenderTarget(A);else if(Re.__hasExternalTextures)nt.rebindTextures(A,Qe.get(A.texture).__webglTexture,Qe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let lt=A.depthTexture;if(Re.__boundDepthTexture!==lt){if(lt!==null&&Qe.has(lt)&&(A.width!==lt.image.width||A.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(A)}}let Ue=A.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ie=!0);let We=Qe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[X])?Z=We[X][ne]:Z=We[X],J=!0):A.samples>0&&nt.useMultisampledRTT(A)===!1?Z=Qe.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?Z=We[ne]:Z=We,F.copy(A.viewport),Q.copy(A.scissor),ue=A.scissorTest}else F.copy(te).multiplyScalar(K).floor(),Q.copy(xe).multiplyScalar(K).floor(),ue=Ee;if(ne!==0&&(Z=V),Se.bindFramebuffer(G.FRAMEBUFFER,Z)&&Se.drawBuffers(A,Z),Se.viewport(F),Se.scissor(Q),Se.setScissorTest(ue),J){let Re=Qe.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+X,Re.__webglTexture,ne)}else if(Ie){let Re=X;for(let Ue=0;Ue<A.textures.length;Ue++){let We=Qe.get(A.textures[Ue]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ue,We.__webglTexture,ne,Re)}}else if(A!==null&&ne!==0){let Re=Qe.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Re.__webglTexture,ne)}O=-1};function ux(A){let X=Qe.get(A);return(X.__readFormat!==A.format||X.__readType!==A.type)&&(X.__readFormat=A.format,X.__readType=A.type,X.__formatReadable=Bt.textureFormatReadable(A.format),X.__typeReadable=Bt.textureTypeReadable(A.type)),X}this.readRenderTargetPixels=function(A,X,ne,Z,J,Ie,He,Re=0){if(!(A&&A.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){Se.bindFramebuffer(G.FRAMEBUFFER,Ue);try{let We=A.textures[Re],lt=We.format,Tt=We.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Re);let Ge=ux(We);if(Ge.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-Z&&ne>=0&&ne<=A.height-J&&G.readPixels(X,ne,Z,J,_e.convert(lt),_e.convert(Tt),Ie)}finally{let We=N!==null?Qe.get(N).__webglFramebuffer:null;Se.bindFramebuffer(G.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,X,ne,Z,J,Ie,He,Re=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(X>=0&&X<=A.width-Z&&ne>=0&&ne<=A.height-J){Se.bindFramebuffer(G.FRAMEBUFFER,Ue);let We=A.textures[Re],lt=We.format,Tt=We.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Re);let Ge=ux(We);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,wt),G.bufferData(G.PIXEL_PACK_BUFFER,Ie.byteLength,G.STREAM_READ),G.readPixels(X,ne,Z,J,_e.convert(lt),_e.convert(Tt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let yn=N!==null?Qe.get(N).__webglFramebuffer:null;Se.bindFramebuffer(G.FRAMEBUFFER,yn);let Xt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await b_(G,Xt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,wt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ie),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(wt),G.deleteSync(Xt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,ne=0){let Z=Math.pow(2,-ne),J=Math.floor(A.image.width*Z),Ie=Math.floor(A.image.height*Z),He=X!==null?X.x:0,Re=X!==null?X.y:0;nt.setTexture2D(A,0),G.copyTexSubImage2D(G.TEXTURE_2D,ne,0,0,He,Re,J,Ie),Se.unbindTexture()},this.copyTextureToTexture=function(A,X,ne=null,Z=null,J=0,Ie=0){let He,Re,Ue,We,lt,Tt,Ge,wt,yn,Xt=A.isCompressedTexture?A.mipmaps[Ie]:A.image;if(ne!==null)He=ne.max.x-ne.min.x,Re=ne.max.y-ne.min.y,Ue=ne.isBox3?ne.max.z-ne.min.z:1,We=ne.min.x,lt=ne.min.y,Tt=ne.isBox3?ne.min.z:0;else{let Lt=Math.pow(2,-J);He=Math.floor(Xt.width*Lt),Re=Math.floor(Xt.height*Lt),A.isDataArrayTexture?Ue=Xt.depth:A.isData3DTexture?Ue=Math.floor(Xt.depth*Lt):Ue=1,We=0,lt=0,Tt=0}Z!==null?(Ge=Z.x,wt=Z.y,yn=Z.z):(Ge=0,wt=0,yn=0);let Vt=_e.convert(X.format),Kn=_e.convert(X.type),Ve;X.isData3DTexture?(nt.setTexture3D(X,0),Ve=G.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(nt.setTexture2DArray(X,0),Ve=G.TEXTURE_2D_ARRAY):(nt.setTexture2D(X,0),Ve=G.TEXTURE_2D),Se.activeTexture(G.TEXTURE0),Se.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,X.flipY),Se.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Se.pixelStorei(G.UNPACK_ALIGNMENT,X.unpackAlignment);let ci=Se.getParameter(G.UNPACK_ROW_LENGTH),Dt=Se.getParameter(G.UNPACK_IMAGE_HEIGHT),Ys=Se.getParameter(G.UNPACK_SKIP_PIXELS),Zn=Se.getParameter(G.UNPACK_SKIP_ROWS),Mu=Se.getParameter(G.UNPACK_SKIP_IMAGES);Se.pixelStorei(G.UNPACK_ROW_LENGTH,Xt.width),Se.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Xt.height),Se.pixelStorei(G.UNPACK_SKIP_PIXELS,We),Se.pixelStorei(G.UNPACK_SKIP_ROWS,lt),Se.pixelStorei(G.UNPACK_SKIP_IMAGES,Tt);let us=A.isDataArrayTexture||A.isData3DTexture,qs=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){let Lt=Qe.get(A),Vn=Qe.get(X),Yi=Qe.get(Lt.__renderTarget),Qt=Qe.get(Vn.__renderTarget);Se.bindFramebuffer(G.READ_FRAMEBUFFER,Yi.__webglFramebuffer),Se.bindFramebuffer(G.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let On=0;On<Ue;On++)us&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Qe.get(A).__webglTexture,J,Tt+On),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Qe.get(X).__webglTexture,Ie,yn+On)),G.blitFramebuffer(We,lt,We+He,lt+Re,Ge,wt,Ge+He,wt+Re,G.DEPTH_BUFFER_BIT,G.NEAREST);Se.bindFramebuffer(G.READ_FRAMEBUFFER,null),Se.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||Qe.has(A)){let Lt=Qe.get(A),Vn=Qe.get(X);Se.bindFramebuffer(G.READ_FRAMEBUFFER,D),Se.bindFramebuffer(G.DRAW_FRAMEBUFFER,W);for(let Yi=0;Yi<Ue;Yi++)us?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Lt.__webglTexture,J,Tt+Yi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Lt.__webglTexture,J),qs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Vn.__webglTexture,Ie,yn+Yi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Vn.__webglTexture,Ie),J!==0?G.blitFramebuffer(We,lt,We+He,lt+Re,Ge,wt,Ge+He,wt+Re,G.COLOR_BUFFER_BIT,G.NEAREST):qs?G.copyTexSubImage3D(Ve,Ie,Ge,wt,yn+Yi,We,lt,He,Re):G.copyTexSubImage2D(Ve,Ie,Ge,wt,We,lt,He,Re);Se.bindFramebuffer(G.READ_FRAMEBUFFER,null),Se.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else qs?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(Ve,Ie,Ge,wt,yn,He,Re,Ue,Vt,Kn,Xt.data):X.isCompressedArrayTexture?G.compressedTexSubImage3D(Ve,Ie,Ge,wt,yn,He,Re,Ue,Vt,Xt.data):G.texSubImage3D(Ve,Ie,Ge,wt,yn,He,Re,Ue,Vt,Kn,Xt):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ie,Ge,wt,He,Re,Vt,Kn,Xt.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ie,Ge,wt,Xt.width,Xt.height,Vt,Xt.data):G.texSubImage2D(G.TEXTURE_2D,Ie,Ge,wt,He,Re,Vt,Kn,Xt);Se.pixelStorei(G.UNPACK_ROW_LENGTH,ci),Se.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Dt),Se.pixelStorei(G.UNPACK_SKIP_PIXELS,Ys),Se.pixelStorei(G.UNPACK_SKIP_ROWS,Zn),Se.pixelStorei(G.UNPACK_SKIP_IMAGES,Mu),Ie===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&G.generateMipmap(Ve),Se.unbindTexture()},this.initRenderTarget=function(A){Qe.get(A).__webglFramebuffer===void 0&&nt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?nt.setTextureCube(A,0):A.isData3DTexture?nt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?nt.setTexture2DArray(A,0):nt.setTexture2D(A,0),Se.unbindTexture()},this.resetState=function(){k=0,C=0,N=null,Se.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}}});function Jd(n,e){let t=(e-90)/(jt-90);return{x:160+(n-160)/t,y:jt,z:90/Math.tan(Math.PI/12)*(1/t-1)}}function ly(n,e,t,i){let r=[],s=e[9]<n[9];for(let l=0;l<512;l++){let c=ke(l),u=!!n[c+0],h=!!e[c+0];if(!u&&!h)continue;let d=u&&n[c+1]===e[c+1],f=(g,p,x)=>r.push({type:p,kind:t.enemyNames[g[c+2]],x:g[c+4]>>16,y:g[c+5]>>16,z:g[c+6]>>16,value:x}),m=g=>{let p=t.enemyNames[g[c+2]],x=i[p];if(!x)throw new Error(`no look for "${p}" in its stage`);return x};if(u){let g=m(n);(d?!h&&e[c+3]<=0:s)?f(d?e:n,"died"):g.blast&&n[c+23]===1&&(!h||!d||e[c+23]===0)&&f(n,"blast",g.blast)}if(!h)continue;let _=m(e);if(e[c+23]>(d?Math.max(0,n[c+23]):0)&&f(e,"charge",e[c+23]),!d){_.trail==="flame"&&f(e,"launched");continue}e[c+21]===t3&&f(e,"hit"),n[c+5]>>16<jt!=e[c+5]>>16<jt&&f(e,"splash")}for(let l=0;l<2048;l++){let c=en(l);e[c+0]&&!n[c+0]&&r.push({type:"shot",kind:e[c+1]===1?"player":"enemy",x:e[c+2]>>16,y:e[c+3]>>16,z:e[c+4]>>16})}let o=e[3]>>16,a=e[4]>>16;e[5]>n[5]&&r.push({type:"playerHit",kind:"player",x:o,y:a,z:0});for(let l of t.signals)yi(e,t,l)&&r.push({type:"signal",kind:l,x:o,y:a,z:0});return r}var jt,t3,qc=Ye(()=>{"use strict";Gt();Or();jt=150;t3=4});function dy(n){let e=new Float32Array(n*P0),t=0,i=0;return{data:e,FIELDS:P0,get head(){return t},get count(){return i},add(r){e.set([r.x,r.y,r.z,r.born,r.vx,r.vy,r.drag,r.gravity,r.life,r.from,r.to,r.cell,r.angle,r.spin,r.alpha,r.glow,...r.start,r.moved,...r.end,0],t*P0),t=(t+1)%n,i=Math.min(n,i+1)},clear(){e.fill(0),t=i=0}}}function Lo(...n){let e=2166136261;for(let t of n)e=Math.imul(e^(t|0),16777619)>>>0;return(t=0,i=1)=>{e=e+1831565813>>>0;let r=Math.imul(e^e>>>15,1|e);return r=r+Math.imul(r^r>>>7,61|r)^r,t+((r^r>>>14)>>>0)/4294967296*(i-t)}}function L0(n,e,t,i,r,s,o){let a=()=>Ln(n,e,t,i,s,o),l=[],c=Math.round(6+r*.45);l.push({...a(),cell:D0+Math.floor(n(0,3)),from:r*1.3,to:r*2.4,life:9,start:ef,end:Ds,glow:.7});for(let u=0;u<c;u++){let h=(u+n(0,.8))/c*6.283,d=r*n(.13,.19),f=Math.cos(h),m=Math.sin(h),_=u%3>0;l.push({...a(),x:e+f*r*.25,y:t+m*r*.25,vx:f*d,vy:m*d,drag:.2,gravity:-.004,cell:Po+Math.floor(n(0,3)),from:r*.45,to:r*n(.6,.85),life:_?n(14,24):n(26,26+r*.7),start:_?Ds:tf,end:_?tf:N0,alpha:_?.95:.7,glow:_?.45:0})}for(let u=0;u<c;u++){let h=n(0,6.283),d=r*n(.12,.3);l.push({...a(),vx:Math.cos(h)*d,vy:Math.sin(h)*d,drag:.08,gravity:.04,cell:sf+Math.floor(n(0,4)),from:3.2,to:1,life:n(14,30),start:ef,end:Ds,glow:1})}return l}function fy(n,e,t,i,r,s){let o=i*(i>40?1.25:1.5),a=[{...Ln(n,e,jt-o*.38,t,r,s),angle:0,spin:0,cell:i>40?i3:i>20?s3:r3,from:o,to:o,life:i>40?78:i>20?48:34,start:mi,end:mi}],l=Math.round(8+i*.6),c=Math.sqrt(i);for(let u=0;u<l;u++){let h=n(-1,1);a.push({...Ln(n,e+h*i*.4,jt,t,r,s),vx:h*i*.035,vy:-n(.6,1)*c*.62*(1-Math.abs(h)*.5),gravity:.13,cell:rf,from:2+c*.4,to:2+c*n(.5,1.1),life:n(24,30+c*2),start:mi,end:mi,alpha:.9})}if(i>20)for(let u=0;u<i/9;u++)a.push({...Ln(n,e+n(-.35,.35)*i,jt-2,t-1,r+n(0,12),s),vx:n(-.25,.25),vy:-n(.1,.35),drag:.03,cell:uy,from:i*.2,to:i*n(.45,.7),life:n(46,80),alpha:.4});return a}function $c(n,e,t,i){let r=Lo(t,n.x,n.y,n.type.length*31+n.type.charCodeAt(0)),s=Ln(r,n.x,n.y,n.z,t,i);switch(n.type){case"blast":return L0(r,n.x,n.y,n.z,n.value,t,i);case"died":return!e||e.explosion==="none"?[]:L0(r,n.x,n.y,n.z,e.explosion==="big"?a3/2:11,t,i);case"splash":return fy(r,n.x,n.z,e?.splash??12,t,i);case"playerHit":return L0(r,n.x,n.y,n.z,13,t,i);case"hit":{let[o,a]=e?.struck??[6,3],l=n.x-o,c=n.y+r(-a,a);return[{...s,x:l,y:c,z:n.z-24,cell:n3,from:9,to:15,life:5,start:mi,end:l3,glow:.9},...[0,1].map(()=>({...Ln(r,l,c,n.z-24,t,i),vx:-r(.8,2.4),vy:r(-1.4,1.4),gravity:.05,cell:sf+Math.floor(r(0,4)),from:2.6,to:.8,life:r(9,16),start:mi,end:Ds,glow:1}))]}case"shot":return n.kind==="enemy"?[{...s,cell:D0,from:4,to:10,life:6,start:ef,end:Ds,glow:1}]:[];default:return[]}}function of(n,e,t,i,r,s){let o=Lo(r,e,i,n.length);return n==="splash"?fy(o,e,i,60,r,s):Array.from({length:9},()=>({...Ln(o,e+o(-70,70),t+o(-4,8),i,r,s),vx:o(-.4,.4),vy:o(.3,1.1),drag:.03,cell:Po+Math.floor(o(0,3)),from:9,to:o(24,38),life:o(40,65),start:nf,end:nf,alpha:.75}))}function O0(n,e,t,i,r,s){if(i<=0||t>jt)return[];let o=Lo(r,Math.round(n),Math.round(t*8),57),a=Math.floor((e-n)/26*i+o());return Array.from({length:a},()=>({...Ln(o,o(n,e),t+o(-2,4),-o(6,10),r,s),vx:o(-.15,.15),vy:o(.1,.5),gravity:.05,cell:rf,from:o(4,7),to:o(7,12),life:o(18,30),start:mi,end:hy,alpha:.85}))}function py(n,e,t,i,r){let s=Lo(i,n,e,53),o=()=>Ln(s,n,e,t,i,r),a=[1,.45,.55],l=[.62,.12,.7];return[{...o(),cell:D0,from:18,to:50,life:9,start:mi,end:a,glow:.8},...Array.from({length:30},(c,u)=>{let h=u/30*6.283+s(0,.2),d=s(2,7);return{...o(),vx:Math.cos(h)*d,vy:Math.sin(h)*d,drag:.05,gravity:.05,cell:sf+Math.floor(s(0,4)),from:s(7,14),to:3,life:s(24,60),start:mi,end:u%2?a:l,glow:.8}})]}function my(n,e,t,i){let r=Lo(e,7,19),s=[1.7,1.35,1.1];return Array.from({length:i?2:e&1},(o,a)=>({...Ln(r,i?n+r(-20,14):n+r(50,200),97,i?(a?1:-1)*r(24,40):r(-4,4),e,t),vx:r(-.1,.25),vy:-r(.08,i?.25:.35),drag:.02,cell:uy,from:r(3,6),to:r(i?14:12,24),life:r(40,65),start:s,end:s,alpha:i?.5:.55}))}function gy(n,e,t,i){let r=Math.min(1,(e-(jt-cy))/(cy-12)),s=Lo(t,Math.round(n*8),Math.round(e*8),41);return r<=0?[]:Array.from({length:Math.floor(r*3+s())},()=>({...Ln(s,n+s(-14,8),jt,s(-8,8),t,i),vx:-s(.5,1.9),vy:-s(.5,.8+r*1.3),gravity:.09,cell:rf,from:s(2,4),to:s(5,6+r*5),life:s(14,28),start:mi,end:mi,alpha:.55+.4*r}))}function Ka(n,e,t,i){let r=Lo(t,Math.round(n.x*8),Math.round(n.y*8),77);if(e.trail==="flame"){let s=Math.hypot(n.vx,n.vy);if(s<.5)return[];let o=n.x-n.vx/s*7,a=n.y-n.vy/s*7,l={...Ln(r,o,a,n.z,t,i),vx:n.vx*(1-1.4/s),vy:n.vy*(1-1.4/s),cell:o3},c=[{...l,from:6,to:1.2,life:19,start:Ds,end:tf,alpha:.9,glow:.3},{...l,z:n.z-.5,from:4.2,to:1,life:14,start:[1,1,.86],end:[1,.86,.36],alpha:1,glow:.3}];return t%2===0&&c.push({...Ln(r,o,a,n.z+2,t,i),vy:-.05,cell:Po+Math.floor(r(0,3)),from:3.5,to:9,life:26,start:mi,end:Qd,alpha:.4}),c}if(e.trail==="fire"&&n.y<=jt)return[...t%2?[]:[{...Ln(r,n.x+r(-18,26),n.y-r(4,14),n.z-r(4,14),t,i),vy:-r(.4,.9),cell:Po+Math.floor(r(0,3)),from:r(9,15),to:4,life:22,start:Ds,end:tf,alpha:.95,glow:.4}],...t%4?[]:[{...Ln(r,n.x+r(-10,24),n.y-18,n.z-6,t,i),vx:r(.1,.4),vy:-r(.4,.8),drag:.01,cell:Po+Math.floor(r(0,3)),from:9,to:r(24,34),life:70,start:N0,end:Qd,alpha:.8}]];if(e.trail==="smoke"){let s=n.health<.36?3:n.health<.52?6:n.health<.76?12:0;if(!s||t%s||n.y>jt)return[];let o=[{...Ln(r,n.x+r(6,16),n.y-10,n.z+6,t,i),vx:r(.2,.6),vy:-r(.35,.6),drag:.02,cell:Po+Math.floor(r(0,3)),from:8,to:r(20,30),life:56,start:n.health<.36?N0:Qd,end:Qd,alpha:.85}];return n.health<.36&&t%9===0&&o.push({...Ln(r,n.x+r(-8,14),n.y+r(-10,6),n.z-24,t,i),vx:r(-1,1),vy:-r(.4,1.4),gravity:.08,cell:sf+Math.floor(r(0,4)),from:3,to:1,life:20,start:ef,end:Ds,glow:1}),o}if(e.trail==="dust"&&n.y<0&&t%3===0)return[{...Ln(r,n.x+r(-10,10),1,n.z,t,i),vx:r(-.2,.2),vy:r(.3,.8),drag:.03,cell:Po+Math.floor(r(0,3)),from:4,to:12,life:34,start:nf,end:nf,alpha:.6}];if(e.dives&&n.y>jt&&t%3===0){let s=Jd(n.x,n.y);return[{...Ln(r,s.x+r(-4,4),jt-1,s.z,t,i),vy:-r(.1,.3),cell:rf,from:3,to:7,life:20,start:mi,end:hy,alpha:.95}]}return[]}var Po,uy,D0,n3,i3,r3,s3,rf,sf,o3,a3,ef,Ds,tf,Qd,N0,nf,mi,hy,l3,P0,Ln,cy,No=Ye(()=>{"use strict";qc();Po=0,uy=3,D0=4,n3=7,i3=8,r3=9,s3=10,rf=11,sf=12,o3=-1,a3=60,ef=[1,.95,.78],Ds=[1,.52,.16],tf=[.62,.2,.1],Qd=[.46,.45,.46],N0=[.22,.21,.23],nf=[.72,.69,.64],mi=[1,1,1],hy=[.75,.9,1],l3=[.5,.91,1],P0=24;Ln=(n,e,t,i,r,s)=>({x:e,y:t,z:i,vx:0,vy:0,drag:0,gravity:0,born:r,life:20,from:4,to:8,angle:n(0,6.28),spin:n(-.02,.02),start:mi,end:mi,alpha:1,glow:0,cell:0,moved:s});cy=34});function lf(n,e,t,i,r=1,s=0){let o=((n-U0(t,r,s)+e/2)%e+e)%e-e/2,a=e/2-o;return i.came&&a>af(t,i.came,r,s)||i.left&&a<=af(t,i.left,r,s)?null:o}var U0,af,cf=Ye(()=>{"use strict";U0=(n,e,t)=>n.moved*e+n.now*t,af=(n,e,t=1,i=0)=>U0(n,t,i)-U0(e,t,i)});function _y(n,e){let t=new zn(Kc*2,Kc),i=new zn(1,1,{depthBuffer:!1}),r=new mn(5,1,10,6e3),s=new Li(-1,1,1,-1,0,1),o=new Pe({depthTest:!1,depthWrite:!1,transparent:!0,uniforms:{seen:{value:t.texture},fresh:{value:1}},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D seen; uniform float fresh;
      void main() {
        vec2 sum = vec2(0.0); float n = 0.0;
        for (int i = 0; i < ${F0}; i++) for (int j = 0; j < ${F0}; j++) {
          vec2 p = (vec2(float(i), float(j)) + 0.5) / ${F0}.0, d = p * 2.0 - 1.0; if (dot(d, d) > 1.0) continue;
          sum += vec2(texture2D(seen, p * vec2(0.5, 1.0)).a, texture2D(seen, p * vec2(0.5, 1.0) + vec2(0.5, 0.0)).a); n += 1.0;
        }
        sum /= n; gl_FragColor = vec4(vec3((1.0 - smoothstep(0.0, ${c3}, sum.x)) * (1.0 - 0.5 * smoothstep(0.0, 0.8, sum.y))), fresh);
      }`}),a=new ze(new ot(2,2),o),l=new er().add(a);a.frustumCulled=!1;let c=[[1,.62,0],[-1.2,.34,1],[-.8,.14,2],[-.6,.042,3]],u=[[-1,-1],[1,-1],[1,1],[-1,1]],h=new pt,d=p=>new De(c.flatMap(x=>u.flatMap(v=>p(x,v))),3);h.setAttribute("position",d((p,[x,v])=>[x,v,0])).setAttribute("spot",d(p=>[...p])).setIndex(c.flatMap((p,x)=>[0,1,2,0,2,3].map(v=>x*4+v)));let f={left:{value:i.texture},at:{value:new pe},wide:{value:16/9},colour:{value:new ye},strength:{value:0}},m=new ze(h,new Pe({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:f,blending:qn,blendSrc:nd,blendDst:ni,vertexShader:`attribute vec3 spot; uniform vec2 at; uniform float wide; varying vec2 p; varying float kind;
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
      }`}));m.frustumCulled=!1,m.renderOrder=100;let _=new L,g=-1;return{object:m,render(p,x,v){x.updateMatrixWorld(),p&&_.copy(p.at).applyMatrix4(x.matrixWorldInverse);let y=!!p&&_.z<0,S=Math.tan(x.fov*Math.PI/360);if(y&&f.at.value.set(_.x/-_.z/S/x.aspect,_.y/-_.z/S),f.strength.value=y?p.strength*(1-Cn.smoothstep(Math.max(Math.abs(f.at.value.x),Math.abs(f.at.value.y)),1,1.6)):0,m.visible=f.strength.value>.002,!p||!m.visible){g=-1;return}f.wide.value=x.aspect,f.colour.value.copy(p.colour);let M=_.length(),b=v-g;r.position.copy(x.position),r.up.copy(x.up),r.lookAt(p.at),r.fov=Math.atan(p.radius/M)*360/Math.PI,r.far=M,r.updateProjectionMatrix(),o.uniforms.fresh.value=g<0||b<0||b>30?1:1-Math.exp(-b/u3),g=v;let{autoClear:E}=n,R=n.getClearAlpha();n.autoClear=!1,n.setClearAlpha(0),n.setRenderTarget(t),n.clear();for(let[w,I]of[xy,B0].entries())t.viewport.set(w*Kc,0,Kc,Kc),n.setRenderTarget(t),r.layers.set(I),n.render(e,r);n.setRenderTarget(i),n.render(l,s),n.setRenderTarget(null),n.autoClear=E,n.setClearAlpha(R)}}}var xy,B0,c3,u3,Kc,F0,vy,k0=Ye(()=>{"use strict";ct();xy=1,B0=2,c3=.34,u3=3,Kc=24,F0=12,vy=n=>n.traverse(e=>{e instanceof ze&&e.material.depthWrite&&!e.userData.thin&&e.layers.enable(xy)})});function d3(n=256){let e=(l,c)=>(l%c+c)%c,t=(l,c,u)=>{let h=Math.sin(l*127.1+c*311.7+u*74.7)*43758.5453;return h-Math.floor(h)},i=(l,c,u,h)=>{let d=l/n*u,f=c/n*u,m=Math.floor(d),_=Math.floor(f),g=d-m,p=f-_,x=g*g*(3-2*g),v=p*p*(3-2*p),y=(S,M)=>t(e(m+S,u),e(_+M,u),h);return(y(0,0)*(1-x)+y(1,0)*x)*(1-v)+(y(0,1)*(1-x)+y(1,1)*x)*v},r=new Float32Array(n*n),s=new Float32Array(n*n),o=new Uint8Array(n*n*4);for(let l=0;l<n;l++)for(let c=0;c<n;c++)for(let u=0,h=.5,d=5;u<5;u++,h/=2,d*=2)r[l*n+c]+=h*i(c,l,d,u),s[l*n+c]+=h*(1-Math.abs(2*i(c,l,d,u+9)-1));for(let l=0;l<n;l++)for(let c=0;c<n;c++){let u=l*n+c,h=d=>128+(d-r[u])*1500;o.set([r[u]*255,s[u]*255,h(r[l*n+e(c+1,n)]),h(r[e(l+1,n)*n+c])].map(d=>Math.max(0,Math.min(255,d))),u*4)}let a=new Rs(o,n,n);return a.wrapS=a.wrapT=vr,a.magFilter=sn,a.minFilter=ii,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}function wy(n,e,t,i,r,s){Zc=[...Zc,{x:n,y:e,z:t,moved:i,tick:r,force:Math.min(1.6,s/13)}].slice(1-xn)}function Ay(){Zc=[]}function Ry(n,e,t){sr.clock.value=n/60,sr.lamps.value.forEach((i,r)=>{let s=Zc[r],o=s?n-s.tick:0;r===xn-1?i.set(t.x+16,t.y,6,t.on?.35*fn.fire.light*(.8+.2*Math.sin(n*2.1)):0):s&&o<45?i.set(s.x-160+s.moved-e,90-s.y,14-s.z,s.force*fn.fire.light*Math.exp(-o/11)):i.w=0})}function Py(n){let{sun:e,glow:t}=sr,{smoothstep:i}=Cn;return hf.at.copy(e.value).multiplyScalar(Iy).add(n),hf.colour.setRGB(1,.95-.13*t.value,.82-.26*t.value),hf.strength=i(e.value.y,-.03,.03),hf}function Ly(n,e,t,i){sr.day.value.copy(i),sr.sun.value.copy(n),sr.glow.value=e,sr.drama.value=t,sr.noon.value=Cn.smoothstep(n.y,.125,.3)}var fn,uf,h3,yy,xn,sr,by,Pt,Za,Ct,ns,df,Ey,Sy,My,ja,Ty,Zc,Cy,Iy,hf,Tn=Ye(()=>{"use strict";ct();fn={metal:{value:.95,sat:1.05,shadow:.12,mid:.36,high:.4,soft:.5,streak:.5,core:.25,glint:1,edge:.45,plates:.6,wear:.6,sky:[1,.72,.5],ground:[.16,.07,.1],rim:[2.1,.95,.3],from:[.75,.4,-.35],wide:.34},fire:{light:2,size:1.7,hot:1,halo:1},sky:{value:.95,sat:1.25},sea:{near:2366008,mid:6040640,swell:1.2,path:1.2,mirror:.34}},uf={near:3164336,mid:6255316,dayNear:1860270,dayMid:4888268},h3={16722456:1,4837631:1,16723888:1,16748502:1,16765166:1,14221284:1,15222330:1,6160288:1,3104126:2,4026260:2,12174541:3,16052196:4,14702138:4,14721084:4,15924223:4,15920610:4,13225686:5,12173515:5,9081765:5,11384e3:5,9147084:5,7037788:5,9410815:1},yy=n=>h3[n]??0;xn=4,sr={grain:{value:d3()},lamps:{value:Array.from({length:xn},()=>new Rt)},hues:{value:Array.from({length:xn},()=>new L(1,.62,.28))},sun:{value:new L(.33,0,-1)},glow:{value:0},clock:{value:0},drama:{value:0},noon:{value:0},day:{value:new ye(1,1,1)}};sr.hues.value[xn-1].set(.45,.85,1);by=()=>sr.noon.value,Pt=()=>sr,Za=n=>ns([n>>16,n>>8&255,n&255].map(e=>e/255)),Ct=n=>n.toFixed(4),ns=n=>`vec3(${n.map(Ct).join(",")})`,df=(n=>`
  uniform sampler2D grain; uniform float glow; uniform vec4 lamps[${xn}]; uniform vec3 hues[${xn}];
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
    if (cloth) return c * light * (0.5 + 0.35 * smoothstep(-0.4, 0.5, l) + 0.25 * smoothstep(0.3, 0.9, l)) + ${ns(n.rim)} * 0.35 * smoothstep(0.5, 0.95, f) * max(0.0, dot(n, ${ns(n.from)}));
    
    vec2 z = q / vec2(34.0, 26.0) + 0.37;
    vec2 k = abs(fract(z) - 0.5), wide = fwidth(z) * 0.8 + 0.004;
    float seam = max(smoothstep(0.5 - wide.x, 0.5, k.x), smoothstep(0.5 - wide.y, 0.5, k.y)) * plates * (glass ? 0.0 : 1.0) * ${Ct(n.plates)} * (1.0 - smoothstep(0.12, 0.4, max(wide.x, wide.y)));
    c *= 1.0 + (dice(floor(z)) - 0.5) * 0.12 * ${Ct(n.plates)} * plates;
    if (smoothed) {
      vec3 d = c * light * mix(vec3(0.40, 0.45, 0.58), vec3(1.08), smoothstep(-0.75, 0.75, l)) * (1.0 - 0.4 * seam);
      for (int i = 0; i < ${xn}; i++) { vec3 to = lamps[i].xyz - w; d += hues[i] * lamps[i].w / (1.0 + dot(to, to) * 0.0011) * c * 0.8 * smoothstep(-0.25, 0.9, dot(n, normalize(to))); }
      return d;
    }
    c *= 1.0 - ${Ct(n.wear)} * smoothstep(0.42, 0.62, g.r) * 0.4;
    vec3 back = light * clamp(0.12 + glow * 2.0, 0.0, 1.0) * 1.3; 
    
    float tone = ${Ct(n.shadow)} + ${Ct(n.mid)} * smoothstep(-0.1 - ${Ct(n.soft)}, 0.1 + ${Ct(n.soft)}, l) + ${Ct(n.high)} * smoothstep(0.62 - ${Ct(n.soft)} * 0.5, 0.64 + ${Ct(n.soft)} * 0.5, l);
    float h = r.y + (g.r - 0.45) * ${Ct(n.wear)} * 0.4, streak = smoothstep(0.04, 0.06 + ${Ct(n.soft)} * 0.3, h) * (1.0 - smoothstep(0.26, 0.3 + ${Ct(n.soft)}, h));
    float core = smoothstep(-0.5, -0.3 + ${Ct(n.soft)} * 0.2, h) * (1.0 - smoothstep(-0.02, 0.05, h));
    vec3 d = c * tone * 1.25 + c * ${ns(n.ground)} * 1.6 * smoothstep(0.1, -0.7, n.y);
    d *= 1.0 - ${Ct(n.core)} * core;
    d += (c * 0.75 + 0.12) * ${ns(n.sky)} * streak * (glass ? 1.1 : ${Ct(n.streak)});
    d *= 1.0 - 0.62 * seam;
    d *= 1.0 - ${Ct(n.edge)} * smoothstep(0.5, 0.96, f);
    d *= light;
    d += c * back * ${ns(n.rim)} * 0.7 * smoothstep(-0.1, 0.8, dot(n, normalize(${ns(n.from)})));
    d += back * ${ns(n.rim)} * smoothstep(${Ct(n.wide)}, ${Ct(n.wide+.3)}, f) * smoothstep(0.05, 0.6, dot(n, normalize(${ns(n.from)}))) * (0.45 + c * 0.6);
    d += vec3(1.0, 0.98, 0.94) * ${Ct(n.glint)} * smoothstep(0.955, 0.985, dot(r, normalize(vec3(-0.35, 0.8, 0.5)))) * (glass ? 1.0 : 0.75);
    for (int i = 0; i < ${xn}; i++) { vec3 to = lamps[i].xyz - w; float a = lamps[i].w / (1.0 + dot(to, to) * 0.0011); d += hues[i] * a * (c * 0.8 + 0.1) * smoothstep(-0.25, 0.9, dot(n, normalize(to))); }
    return d;
  }`)(fn.metal),Ey=(n=>`
  uniform sampler2D grain; uniform float clock; uniform float drama, noon;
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
    
    return c;
  }`)(fn.sky),Sy=(n=>`float dim = 0.3 + 0.75 * dot(light, vec3(0.34)); vec3 near = mix(mix(${Za(uf.near)}, ${Za(uf.dayNear)}, (1.0 - glow) * smoothstep(0.8, 1.0, light.g)), ${Za(n.near)}, drama) * dim, mid = mix(mix(${Za(uf.mid)}, ${Za(uf.dayMid)}, (1.0 - glow) * smoothstep(0.8, 1.0, light.g)), ${Za(n.mid)}, drama) * dim;`)(fn.sea),My=`float out1 = smoothstep(0.0, 1.0, log2(1.0 + away / 260.0) / 3.6);
    vec3 low1 = mix(vec3(0.02, 0.15, 0.42), vec3(0.04, 0.40, 0.62), out1), high1 = mix(vec3(0.05, 0.44, 0.64), vec3(0.18, 0.71, 0.75), pow(out1, 0.75)); `,ja=((n,e)=>`
  uniform float glow, drama, noon;
  vec3 seaAt(vec3 far, vec3 light, float away) {
    ${Sy}
    far = mix(vec3(dot(far, vec3(0.34))), far, ${Ct(Math.min(1,e.sat))}) * ${Ct(e.value)};
    vec3 c = mix(mix(near, mid, 0.5), mix(near, mid, 0.35), 0.75 * smoothstep(350.0, 2400.0, away));
    ${My}
    c = mix(c, mix(low1, high1, 0.55) * dim, noon);
    far = mix(far, vec3(0.42, 0.80, 0.90), noon * 0.75);
    c = mix(c, far, ${Ct(n.mirror)} * pow(1.0 - 60.0 / length(vec2(away + 336.0, 60.0)), 3.0));
    return mix(c, far, ${Ct(n.mirror)} * 0.9 * smoothstep(700.0, 5000.0, away));
  }`)(fn.sea,fn.sky),Ty=((n,e)=>`
  uniform sampler2D grain; uniform vec3 sun; uniform float glow; uniform float drama, noon;
  vec3 water(vec3 far, vec3 light, vec2 p, float flown, float time, float away, float shade) {
    vec2 q = vec2(p.x + flown, p.y); ${Sy}
    far = mix(vec3(dot(far, vec3(0.34))), far, ${Ct(Math.min(1,e.sat))}) * ${Ct(e.value)};
    vec4 a = texture2D(grain, q * vec2(0.0031, 0.0046) + time * vec2(0.006, 0.009)), b = texture2D(grain, (q + q.yx * vec2(0.21, -0.33)) * vec2(0.0083, 0.0127) - time * vec2(0.013, 0.012)), d = texture2D(grain, q * vec2(0.027, 0.049) + time * vec2(0.02, -0.03));
    float soft = 1.0 - smoothstep(150.0, 2200.0, away), calm = (1.0 - glow) * smoothstep(0.8, 1.0, light.g), hill = dot(vec3(a.r, b.r, d.r), mix(vec3(0.5, 0.32, 0.18), vec3(0.3, 0.4, 0.3), calm)); 
    vec2 slope = ((a.ba - 0.5) * 0.9 + (b.ba - 0.5) * 0.8 + (d.ba - 0.5) * 0.6) * ${Ct(n.swell)};
    vec3 n = normalize(vec3(-slope.x, 1.6, -slope.y)), e = normalize(vec3(cameraPosition.x - p.x, cameraPosition.y + 60.0, cameraPosition.z - p.y)), r = reflect(-e, n);
    float mirror = pow(1.0 - max(dot(n, e), 0.0), 3.0);
    vec3 c = mix(near * mix(0.8, 0.55, drama), mid * mix(1.05, 1.2, drama), smoothstep(0.34 - 0.16 * calm, 0.62 + 0.14 * calm, hill + slope.y * mix(0.25, 0.4, calm)));
    
    
    c = mix(c, mix(near, mid, 0.35), 0.75 * smoothstep(350.0, 2400.0, away)); 
    
    ${My}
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
  }`)(fn.sea,fn.sky),Zc=[];Cy=(n,e)=>Zc.map(t=>({x:t.x-160+t.moved-e,y:90-t.y,z:10-t.z,force:t.force,left:Math.exp(-(n-t.tick)/7)})).filter(t=>t.left>.02),Iy=5e3,hf={at:new L,radius:Iy*.0424,colour:new ye,strength:0}});function zi(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;jc.copy(e),jc[i]=0,jc.normalize();let c=.5*o/(o+a),u=1-jc.angleTo(n)/l;return Math.sign(jc[t])===1?u*c:a/(o+a)+c+c*(1-u)}var jc,ff,Ny=Ye(()=>{ct();jc=new L;ff=class n extends an{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,u=new L(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,_=new L,g=.5/o;for(let p=0,x=0;p<h.length;p+=3,x+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*s,h[p+1]=u.y*Math.sign(l.y)+c.y*s,h[p+2]=u.z*Math.sign(l.z)+c.z*s,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:_.set(1,0,0),f[x+0]=zi(_,c,"z","y",s,i),f[x+1]=1-zi(_,c,"y","z",s,t);break;case 1:_.set(-1,0,0),f[x+0]=1-zi(_,c,"z","y",s,i),f[x+1]=1-zi(_,c,"y","z",s,t);break;case 2:_.set(0,1,0),f[x+0]=1-zi(_,c,"x","z",s,e),f[x+1]=zi(_,c,"z","x",s,i);break;case 3:_.set(0,-1,0),f[x+0]=1-zi(_,c,"x","z",s,e),f[x+1]=1-zi(_,c,"z","x",s,i);break;case 4:_.set(0,0,1),f[x+0]=1-zi(_,c,"x","y",s,e),f[x+1]=1-zi(_,c,"y","x",s,t);break;case 5:_.set(0,0,-1),f[x+0]=zi(_,c,"x","y",s,e),f[x+1]=1-zi(_,c,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}}});function zt(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new pt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){let h=n[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,h=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=n[d].attributes.position.count}l.setIndex(h)}for(let u in s){let h=Dy(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let _=0;_<o[u].length;++_)f.push(o[u][_][d]);let m=Dy(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function Dy(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new nn(o,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let m=0;m<t;m++){let _=u.getComponent(d,m);a.setComponent(d+h,m,_)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function pf(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count,o=0,a=Object.keys(n.attributes),l=[],c=new Map,u=[],h=["getX","getY","getZ","getW"],d=e*.5,f=Math.log10(1/e),m=Math.pow(10,f),_=d*m;for(let p=0;p<s;p++){let x=i?i.getX(p):p,v="";for(let y=0,S=a.length;y<S;y++){let M=a[y],b=n.getAttribute(M),E=b.itemSize;for(let R=0;R<E;R++)v+=`${Math.trunc(b[h[R]](x)*m+_)},`}v in t?u.push(t[v]):(l.push(x),t[v]=o,u.push(o),o++)}let g=n.clone();for(let p in n.attributes)g.setAttribute(p,Oy(n.attributes[p],l,c));for(let p in n.morphAttributes)g.morphAttributes[p]=n.morphAttributes[p].map(x=>Oy(x,l,c));return g.setIndex(u),g}function H0(n,e){if(e===s0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ya||e===Gc){let t=n.getIndex();if(t===null){let s=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)s.push(a);n.setIndex(s),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===Ya)for(let s=1;s<=i;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(r),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function Oy(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,r=i?n.data:n,s=i?r.stride:n.itemSize,o=i?t.get(r):void 0;if(o===void 0){let l=new r.array.constructor(e.length*s);for(let c=0;c<e.length;c++)for(let u=0;u<s;u++)l[c*s+u]=r.array[e[c]*s+u];o=i?new r.constructor(l,s,r.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(r.usage),i&&t.set(r,o)}let a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}var Di=Ye(()=>{ct()});var f3,mf,Do,Uy,Fy,By,ky=Ye(()=>{"use strict";ct();Tn();f3={steps:[[[.16,.08,.22],[.02,.01,.06]],[[.4,.22,.5],[.02,.01,.08]],[[.78,.62,.8],[0,0,.04]],[[1.16,1.12,1.04],[.06,.03,.01]],[[1.42,1.32,1.14],[.3,.27,.18]]],cuts:[-.45,-.14,.2,.5],engine:.5,lift:.022,edge:.78,glint:1},mf=n=>`vec3(${n.map(e=>e.toFixed(4)).join(",")})`,Do=n=>n.toFixed(4),Uy=(n=>`
  uniform vec4 lamps[${xn}]; uniform vec3 hues[${xn}];
  float cut(float at, float v) { float w = fwidth(v) * 0.7 + 0.0005; return smoothstep(at - w, at + w, v); }
  vec3 deep(vec3 c) { return c * ${mf(n.steps[0][0])} + ${mf(n.steps[0][1])}; }
  vec3 drawn(vec3 c, vec3 n, vec3 w, vec3 middle, float kind, vec3 light) {
    vec3 v = normalize(mat3(viewMatrix) * n);
    float l = dot(v, normalize(vec3(-0.5, 0.76, 0.42))), turned = 1.0 - v.z;
    if (kind > 0.5 && kind < 1.5) { 
      vec3 e = mix(c * vec3(0.5, 0.3, 0.42), c, cut(0.45, v.z));
      e = mix(e, mix(c, vec3(1.0, 0.72, 0.36), 0.6), cut(0.8, v.z)); e = mix(e, vec3(1.0, 0.95, 0.8), cut(0.93, v.z));
      return mix(e, vec3(1.0, 0.98, 0.92), cut(0.975, dot(v, normalize(vec3(-0.5, 0.6, 0.62)))));
    }
    vec3 to = w - middle;
    l = l * ${Do(n.engine)} + clamp((to.y - to.x * 0.5) * ${Do(n.lift)}, -0.35, 0.35);
    vec3 s = deep(c);
    ${n.steps.slice(1).map(([e,t],i)=>`s = mix(s, c * ${mf(e)} + ${mf(t)}, cut(${Do(n.cuts[i])}, l));`).join(`
    `)}
    if (kind > 1.5 && kind < 2.5) s = mix(s, vec3(0.86, 0.95, 1.0), 0.75 * cut(0.0, 0.09 - abs(v.x * 0.8 - v.y * 0.6 + 0.62))); 
    s = mix(s, deep(c), cut(${Do(n.edge)}, turned) * (1.0 - cut(0.35, l))); 
    s = mix(s, max(s, mix(c, vec3(1.0, 0.98, 0.92), 0.86)), ${Do(n.glint)} * cut(0.972, dot(v, normalize(vec3(-0.42, 0.62, 0.66)))));
    s *= light;
    for (int i = 0; i < ${xn}; i++) { 
      vec3 f = lamps[i].xyz - w; float a = lamps[i].w / (1.0 + dot(f, f) * 0.0011) * smoothstep(-0.2, 0.8, dot(n, normalize(f)));
      s += hues[i] * (c * 0.7 + 0.12) * (cut(0.16, a) * 0.28 + cut(0.45, a) * 0.42 + cut(0.95, a) * 0.6);
    }
    return s;
  }`)(f3),Fy=(n,e)=>new Pe({uniforms:{...n,...Pt()},vertexShader:`${e} attribute vec3 tint; attribute vec4 made; varying vec3 vN, vC, vState, vW, vO, vOn, vMid; varying vec4 vMade; varying float vH;
    void main() {
      mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position, 1.0), p = viewMatrix * w, mid = m * vec4(0.0, 0.0, 0.0, 1.0);
      vN = mat3(m) * normal; vC = tint; vState = instanceColor; vW = w.xyz; vO = position; vOn = normal; vMade = made; vMid = mid.xyz; vH = haze(-p.z); gl_Position = projectionMatrix * p;
    }`,fragmentShader:`uniform vec3 air, light; uniform float clock; varying vec3 vN, vC, vState, vW, vO, vOn, vMid; varying vec4 vMade; varying float vH; ${Uy}
    void main() {
      if (vMade.w > 2.5 && vMade.w < 3.5) { 
        vec3 d = vO - vMade.xyz; vec2 q = abs(vOn.y) > 0.5 ? d.xz : d.xy; float t = clock * 7.0, r = length(q), a = abs(fract(atan(q.y, q.x) / 1.5708 + t) - 0.5) * 1.5708 * r;
        if (a > 0.9 + r * 0.03 && r > 1.6) discard;
      }
      vec3 c = drawn(vC, normalize(vN), vW, vMid, vMade.w, light), far = mix(vec3(dot(air, vec3(0.34))), air, ${Do(Math.min(1,fn.sky.sat))});
      c = mix(c, vec3(1.0, 0.25, 0.15), vState.g * 0.6);
      gl_FragColor = vec4(mix(mix(c, vec3(1.0), vState.r * 0.85), far, vH), 1.0);
    }`}),By=(n,e,t)=>new Pe({uniforms:{...n,...Pt()},side:gn,vertexShader:`${e} attribute vec3 tint; varying vec3 vC; varying float vH;
    void main() { mat4 m = viewMatrix * modelMatrix * instanceMatrix; vec4 p = m * vec4(position + normal * ${Do(t)}, 1.0); vC = tint; vH = haze(-p.z); gl_Position = projectionMatrix * p; }`,fragmentShader:`uniform vec3 air, light; varying vec3 vC; varying float vH; ${Uy} void main() { gl_FragColor = vec4(mix(deep(vC) * light, air, vH), 1.0); }`})});function or(n,e,t=.6){let i=n.map(([d,f])=>{let m=d.index?d.toNonIndexed():d,_=Mt(f),g=m.attributes.position.count;m.deleteAttribute("uv"),m.computeBoundingBox();let p=m.boundingBox.getCenter(new L),x=yy(f);return m.setAttribute("made",new De(Array.from({length:g},()=>[p.x,p.y,p.z,x]).flat(),4)),m.setAttribute("tint",new De(Array.from({length:g},()=>[_.r,_.g,_.b]).flat(),3)),m}),r=i.filter(d=>d.attributes.made.getW(0)!==3).map(d=>{let f=new pt().setAttribute("position",d.attributes.position),m=pf(f,.001);return m.computeVertexNormals(),m.setAttribute("tint",new De(Array.from({length:m.attributes.position.count},()=>[...d.attributes.tint.array.slice(0,3)]).flat(),3)),m}),s={air:{value:$n.clone()},light:{value:Mt(16777215)},dim:{value:0},roof:{value:new L}},o=new It(zt(i),t?p3(s):new Pe({uniforms:s,vertexShader:`${wr} attribute vec3 tint; varying vec3 vN, vC, vState; varying float vH;
      void main() {
        mat4 w = modelMatrix * instanceMatrix; vec4 p = viewMatrix * w * vec4(position, 1.0);
        vN = mat3(w) * normal; vC = tint; vState = instanceColor; vH = haze(-p.z); gl_Position = projectionMatrix * p;
      }`,fragmentShader:`uniform vec3 air, light; varying vec3 vN, vC, vState; varying float vH;
      void main() {
        float l = dot(normalize(vN), normalize(vec3(-0.4, 0.8, 0.45)));
        vec3 c = vC * (0.62 + 0.26 * smoothstep(-0.05, 0.05, l) + 0.18 * smoothstep(0.6, 0.66, l)) * light;
        c = mix(c, vec3(1.0, 0.25, 0.15), vState.g * 0.6);
        gl_FragColor = vec4(mix(mix(c, vec3(1.0), vState.r * 0.85), air, vH), 1.0);
      }`}),e);o.setColorAt(0,new ye(0,0,0));let a=new It(zt(r),By(s,wr,t*.75),e);a.instanceMatrix=o.instanceMatrix;for(let d of[a,o])d.frustumCulled=!1,d.count=0;let l=new ye,c=new ye(0,0,0),u=0,h=new Ke().add(o);return{object:h,draw(){t&&(o.material=Fy(s,wr),h.add(a))},dim:s.dim,roof:s.roof.value,air:s.air.value,light:s.light.value,start(){u=0},put(d,f=0,m=0,_=0){u!==e&&(o.setMatrixAt(u,d),o.setColorAt(u++,f||m?l.setRGB(f,m,0):c))},done(){a.count=o.count=u,a.visible=o.visible=u>0,o.instanceMatrix.needsUpdate=o.instanceColor.needsUpdate=!0}}}var Mt,$n,gf,wr,is,Ft,p3,vn=Ye(()=>{"use strict";ct();Ny();Di();ky();Tn();Mt=n=>new ye().setHex(n,Zt),$n=Mt(12181234),gf=Mt(13759485),wr="float haze(float d) { return clamp((d - 330.0) / 1500.0, 0.0, 1.0); }",is=(n,e=0,t=0,i=0,r=0,s=0,o=0)=>n.applyMatrix4(new Le().makeRotationFromEuler(new Qi(r,s,o)).setPosition(e,t,i)),Ft=(n,e,t,i=0,r=0,s=0,o=0)=>is(new ff(n,e,t,2,Math.min(1.2,Math.min(n,e,t)*.24)),i,r,s,0,0,o),p3=n=>new Pe({uniforms:{...n,...Pt()},vertexShader:`${wr} attribute vec3 tint; attribute vec4 made; varying vec3 vN, vC, vState, vW, vO, vOn; varying vec4 vMade; varying float vH;
    void main() {
      mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position, 1.0), p = viewMatrix * w;
      vN = mat3(m) * normal; vC = tint; vState = instanceColor; vW = w.xyz; vO = position; vOn = normal; vMade = made; vH = haze(-p.z); gl_Position = projectionMatrix * p;
    }`,fragmentShader:`uniform vec3 air, light, roof; uniform float clock, dim; varying vec3 vN, vC, vState, vW, vO, vOn; varying vec4 vMade; varying float vH; ${df}
    void main() {
      if (vMade.w > 2.5 && vMade.w < 3.5) { 
        vec3 d = vO - vMade.xyz; vec2 q = abs(vOn.y) > 0.5 ? d.xz : d.xy; float r = length(q), a = abs(fract(atan(q.y, q.x) / 1.5708 + clock * 7.0) - 0.5) * 1.5708 * r;
        if (a > 0.9 + r * 0.03 && r > 1.6) discard;
      }
      vec3 c = metal(vC, normalize(vN), vW, vO, vOn, light, vMade.w, 1.0), far = mix(vec3(dot(air, vec3(0.34))), air, ${Math.min(1,fn.sky.sat).toFixed(2)});
      
      float side = smoothstep(0.1, 0.9, normalize(vN).x * sign(vW.x - roof.x)), back = smoothstep(roof.y + 40.0, roof.y - 760.0, vW.z);
      c *= mix(vec3(1.0), mix(vec3(0.94, 0.95, 0.97), vec3(0.54, 0.58, 0.68), back), roof.z * (1.0 - 0.45 * side));
      c = mix(c, vec3(1.0, 0.25, 0.15), vState.g * 0.6);
      gl_FragColor = vec4(mix(mix(c, vec3(1.0), vState.r * 0.85), far, max(vH * (1.0 - roof.z), dim)), 1.0);
    }`})});function Ja(n){n.colorSpace=qt,n.anisotropy=4;let e=Array.from({length:_f},(l,c)=>{let u=c>=vf,h=u?_f-vf:vf,d=u?c-vf:c,f=.26+.7*((d*.618+.15+.12*Jc(c,2))%1),m=-4900+1900*f*Jc(c,3),_=336-m,[g,p,x,v]=Hy[(c*3+(u?1:0))%Hy.length],y=_*(.035+.19*f*Jc(c,5)**1.6)*(u?1.4:1)*g3;return{x:(d+1.7*Jc(c,1))/h*zy,y:f*_*.268,z:m,wide:y,high:y*v*x3/x,cut:[g/xf[0],1-(p+v)/xf[1],x/xf[0],v/xf[1]],from:u?.05+.42*Jc(c,7):-1}}).sort((l,c)=>l.z-c.z),t=new tr().copy(new ot(1,1)),i=new Xn(new Float32Array(_f*3),3).setUsage(ts),r=(l,c)=>new Xn(new Float32Array(e.flatMap(c)),l);t.setAttribute("place",i).setAttribute("cut",r(4,l=>l.cut)).setAttribute("size",r(3,l=>[l.wide,l.high,l.from])),t.instanceCount=_f;let s=$n.clone(),o=Mt(16777215),a=new ze(t,new Pe({transparent:!0,depthWrite:!1,uniforms:{...Pt(),map:{value:n},air:{value:s},light:{value:o}},vertexShader:`attribute vec3 place, size; attribute vec4 cut; uniform float drama; uniform vec3 sun; varying vec2 vUv, vQ, vSun; varying float vShow, vLow;
      void main() {
        vec4 p = viewMatrix * vec4(place, 1.0); vec3 s = mat3(viewMatrix) * sun; p.xy += position.xy * size.xy;
        vUv = cut.xy + uv * cut.zw; vQ = position.xy; vSun = s.xy / max(-s.z, 0.2) + p.xy / p.z; 
        vShow = size.z < 0.0 ? 1.0 : smoothstep(size.z, size.z + 0.22, drama); vLow = 1.0 - smoothstep(0.08, 0.2, place.y / (336.0 - place.z)); gl_Position = projectionMatrix * p;
      }`,fragmentShader:`uniform sampler2D map; uniform vec3 air, light, sun; uniform float drama, glow, noon; varying vec2 vUv, vQ, vSun; varying float vShow, vLow;
      void main() {
        vec4 t = texture2D(map, vUv, 1.0); t.a = mix(t.a, texture2D(map, vUv, 3.0).a, 0.6); float a = smoothstep(0.02, 1.0, t.a) * vShow * ${v3}; 
        if (a < 0.004) discard;
        float day = smoothstep(0.07, 0.24, sun.y), dawn = smoothstep(0.0, 0.7, glow), bright = clamp(smoothstep(0.66, 0.94, t.r) * 0.6 + 0.4 * (vQ.y + 0.45), 0.0, 1.0);
        vec3 lit = mix(mix(air * 1.05 + vec3(0.10, 0.08, 0.16), vec3(1.0, 0.74, 0.74) * (0.35 + 0.65 * light), dawn), vec3(1.0, 1.0, 0.995), day);
        vec3 shade = mix(mix(air * 0.95 + vec3(0.05, 0.03, 0.10), vec3(0.72, 0.47, 0.68) * (0.35 + 0.65 * light), dawn), vec3(0.76, 0.84, 0.94), day);
        shade = mix(shade, vec3(0.56, 0.68, 0.88), noon); bright = mix(bright, smoothstep(-0.35, 0.35, vQ.y + 0.5 * (bright - 0.5)), noon);
        lit = mix(lit, vec3(0.40, 0.23, 0.38), drama * 0.95); shade = mix(shade, vec3(0.15, 0.09, 0.21), drama * 0.95);
        vec3 c = mix(shade, lit, bright);
        float near = exp(-dot(vSun, vSun) * 5.0), rim = (1.0 - smoothstep(0.5, 1.0, t.a)) * smoothstep(0.1, 0.8, dot(normalize(vQ + 1e-4), normalize(vSun + 1e-4)));
        c += mix(vec3(1.0, 0.62, 0.25), vec3(1.0, 0.36, 0.14), drama) * rim * glow * (0.08 + 0.75 * near) + mix(vec3(0.30, 0.15, 0.04), vec3(0.42, 0.10, 0.03), drama) * smoothstep(0.1, -0.5, vQ.y) * glow * near; 
        c += vec3(0.46, 0.38, 0.20) * noon * (1.0 - smoothstep(0.7, 1.0, t.a)) * smoothstep(0.0, 0.8, dot(normalize(vQ + 1e-4), normalize(vSun + 1e-4))); 
        gl_FragColor = vec4(mix(c, air, 0.3 * vLow), a);
      }`}));return a.frustumCulled=!1,a.renderOrder=-8.8,a.layers.enable(B0),{object:a,air:s,light:o,render(l,c){e.forEach((u,h)=>{let d=lf(u.x,zy,l,c,1,m3);i.setXYZ(h,d??1e6,u.y,u.z)}),i.needsUpdate=!0}}}var xf,Hy,zy,vf,_f,m3,g3,x3,v3,Jc,yf=Ye(()=>{"use strict";ct();k0();cf();Tn();vn();xf=[2048,230],Hy=[[36,10,262,146],[734,20,278,148],[1040,102,212,122],[1778,76,246,142]],zy=6800,vf=6,_f=15,m3=.35,g3=1.5,x3=.6,v3=.8,Jc=(n,e)=>{let t=Math.sin(n*127.1+e*311.7+9.4)*43758.5453;return t-Math.floor(t)}});function Qa(n){let e={moved:{value:0},flown:{value:0},around:{value:n.around?1:0},time:{value:0},far:{value:Mt(n.far)},glint:{value:new ye(.93,.98,1)}},t=new ze(new ot(n.wide,n.deep).rotateX(-Math.PI/2),new Pe({uniforms:{...Pt(),...e},vertexShader:"varying vec2 p; void main() { vec4 w = modelMatrix * vec4(position, 1.0); p = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`
      uniform float moved, flown, around, time; uniform vec3 far, glint; varying vec2 p;
      ${Ty}
      ${n.shadow??"float shadow(float x, float z, float moved) { return 0.0; }"}
      void main() {
        float away = mix(-p.y, max(0.0, length(p - cameraPosition.xz) - 336.0), around);
        gl_FragColor = vec4(water(far, glint, p, flown, time, away, shadow(p.x, p.y, moved)), 1.0);
      }`}));return t.renderOrder=-5,{object:t,far:e.far.value,glint:e.glint.value,around:e.around,render(i,r,s=i){e.moved.value=i,e.flown.value=s,e.time.value=r/60}}}var bf=Ye(()=>{"use strict";ct();Tn();vn()});function tl(n,e,t,i){let r={foot:{value:Mt(0)},top:{value:Mt(0)},sun:{value:new L},glow:{value:0},stars:{value:1}},s=new ze(new Yn(5e3,32,16),new Pe({side:gn,depthWrite:!1,uniforms:{...Pt(),...r},vertexShader:"varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0); }",fragmentShader:`uniform vec3 foot, top, sun; uniform float glow, stars; varying vec3 d; ${Ey}
      float rnd(vec3 i) { return fract(sin(dot(i, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
      void main() {
        vec3 n = normalize(d); float s = dot(n, sun);
        vec3 c = heaven(n, foot, top, sun, glow);
        vec3 q = n * 90.0, i = floor(q); float r = rnd(i);
        c += 0.6 * stars * step(0.965, r) * (1.0 - smoothstep(0.14, 0.22, length(fract(q) - 0.5))) * smoothstep(0.02, 0.2, n.y) * (0.4 + 0.6 * rnd(i + 7.0));
        c = mix(c, mix(vec3(1.0, 0.95, 0.72), vec3(1.0), smoothstep(0.9993, 1.0, s)), smoothstep(0.9990, 0.9992, s)); 
        gl_FragColor = vec4(c, 1.0);
      }`}));s.frustumCulled=!1,s.renderOrder=-9;let o=Mt(0),a=Mt(0),l=Mt(0),c=(u,h)=>{for(let d of t)d.light.copy(u),d.air.copy(h);for(let d of i)d.light.copy(u).lerp(_3,.55)};return{object:s,light:o,foot:r.foot.value,follow(u){s.visible=e.object.visible=!1,c(u.light,u.foot)},at(u){s.visible=e.object.visible=!0;let h=n.findIndex(p=>p.from>u),d=n[h<0?n.length-1:h],f=n[h<0?n.length-1:Math.max(0,h-1)],m=d===f?0:(u-f.from)/(d.from-f.from),_=p=>(f[p]??0)+((d[p]??0)-(f[p]??0))*m,g=(p,x)=>x.lerpColors(a.setHex(f[p],Zt),l.setHex(d[p],Zt),m);g("top",r.top.value),g("foot",r.foot.value),g("light",o),r.stars.value=_("stars"),r.glow.value=_("glow"),r.sun.value.set(.33,_("sun"),-1).normalize(),Ly(r.sun.value,r.glow.value,_("drama"),o),e.far.copy(r.foot.value),e.glint.copy(y3).multiply(o).lerp(r.foot.value,.35),c(o,r.foot.value)}}}var Ef,el,_3,y3,Sf=Ye(()=>{"use strict";ct();Tn();vn();Ef={from:0,top:3824286,foot:16232586,light:15123628,stars:.1,sun:0,glow:1,drama:.55},el={from:95,top:9228795,foot:16772816,light:16777215,stars:0,sun:.34,glow:0},_3=Mt(16777215),y3=Mt(15596287)});function b3(n,e){return Array.from({length:n.blades},(t,i)=>{let r=new an(n.radius,.35,n.wide,6,1,1).translate(n.radius/2,0,0),s=r.attributes.position;for(let o=0;o<s.count;o++){let a=s.getX(o)/n.radius;r.attributes.uv.setXY(o,n.from[0]+(n.to[0]-n.from[0])*a,n.from[1]+(n.to[1]-n.from[1])*a),s.setZ(o,s.getZ(o)*(a<.1?.5:1)),s.setY(o,s.getY(o)+a*a*n.radius*.06)}return r.computeVertexNormals(),nl(r.rotateY(i/n.blades*Math.PI*2).translate(e.x,e.y,e.z),e,1)})}function gi(n,e,t,...i){n.updateMatrixWorld(!0);let r=[],s={body:0,tail:2,gun:3};n.traverse(c=>{if(!(c instanceof ze))return;let u=c.geometry.clone().applyMatrix4(c.matrixWorld).scale(e,e,e);r.push(nl(u,c.getWorldPosition(new L).multiplyScalar(e),s[c.name]))});let[o,a]=t.middle,l=({at:c,z:u=0})=>new L((c[0]-o)*t.width/100*e,(a-c[1])*t.height/100*e,u);return zt([...r,...i.flatMap(c=>b3(c,l(c)))])}function si(n,e,t,i=1,r=[0,0,0],s=[],o,a=0){for(let p of[...e,...o??[]])p.colorSpace=qt,p.flipY=!1,p.anisotropy=8,p.needsUpdate=!0;let l={air:{value:$n.clone()},light:{value:Mt(16777215)},dim:{value:0},before:{value:e[0]},after:{value:e[1]},before2:{value:o?.[0]??null},after2:{value:o?.[1]??null},changed:{value:0},eye:{value:new L(...r)},rim:{value:0},warm:{value:0}},c=n.clone();if(t){c.rotateY(Math.PI);let p=c.attributes.hinge;for(let x=0;x<p.count;x++)p.setXYZW(x,-p.getX(x),p.getY(x),-p.getZ(x),p.getW(x))}let u=new It(c,new Pe({uniforms:{...Pt(),...l},defines:{...o&&{BENT:1},...a&&{AFLOAT:a.toFixed(2)}},vertexShader:`${wr} attribute vec4 hinge;
      #ifdef BENT
      attribute vec4 other; varying vec4 vOther;
      #endif
      #ifdef AFLOAT
      uniform vec3 air, light; varying vec3 vSea, vShade; ${ja}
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
        float away = atan(to.x, to.z) - atan(m[2].x, m[2].z), over = away - clamp(away, -${Vy.toFixed(2)}, ${Vy.toFixed(2)});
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
      varying vec3 vN, vW, vState; varying vec2 vUv; varying float vH, vBlade; ${Oo}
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
      }`}),i);u.setColorAt(0,new ye(0,0,0)),u.frustumCulled=!1,u.count=0;let h=new It(new ot(2,2),new Pe({transparent:!0,depthWrite:!1,blending:qn,blendSrc:ni,blendDst:pi,vertexShader:"varying vec2 q; varying float on; void main() { q = position.xy; on = instanceColor.g; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); gl_Position.z -= 0.03 * gl_Position.w; }",fragmentShader:"varying vec2 q; varying float on; void main() { float r = length(q), heart = smoothstep(0.24, 0.12, r) + smoothstep(0.075, 0.03, min(abs(q.x), abs(q.y)) / max(0.05, 1.0 - r)) * smoothstep(1.0, 0.6, r), a = max(0.0, 1.0 - r); a *= a; heart = min(heart, 1.0); gl_FragColor = vec4(mix(vec3(1.0, 0.72, 0.16) * a * 1.5, vec3(1.0, 0.97, 0.78), heart), max(heart, a * 0.8)) * on; }"}),Math.max(1,i*s.length)),d=new L,f=new Le;h.setColorAt(0,new ye(0,0,0)),h.frustumCulled=!1,h.count=0,h.renderOrder=8;let m=new ye,_=0,g=0;return{object:new Ke().add(u,...s.length?[h]:[]),draw(){},dim:l.dim,air:l.air.value,light:l.light.value,changed:l.changed,rim:l.rim,warm:l.warm,start(){_=g=0},put(p,x=0,v=0,y=0){if(_!==i&&(u.setMatrixAt(_,p),u.setColorAt(_++,m.setRGB(x,v,y)),v))for(let{at:[S,M],size:b,to:E,hinge:R}of s){let w=E?S+(E[0]-S)*y:S,I=E?M+(E[1]-M)*y:M,[B,V]=R??[w,I],D=Math.cos(y),W=Math.sin(y),k=b*(.7+.3*v);d.set(B+(w-B)*D-(I-V)*W,V+(w-B)*W+(I-V)*D,0).applyMatrix4(p),h.setMatrixAt(g,f.makeScale(k,k,1).setPosition(d.x,d.y,d.z)),h.setColorAt(g++,m.setRGB(0,v,0))}},done(){u.count=_,u.visible=_>0,u.instanceMatrix.needsUpdate=u.instanceColor.needsUpdate=!0,h.count=g,h.visible=g>0,h.instanceMatrix.needsUpdate=h.instanceColor.needsUpdate=!0}}}var Gy,Oo,Vy,nl,Ar=Ye(()=>{"use strict";ct();Di();Tn();vn();Gy=n=>`vec3(${n.map(e=>e.toFixed(3)).join(",")})`,Oo=`uniform sampler2D grain; uniform float glow, rim, warm; uniform vec4 lamps[${xn}]; uniform vec3 hues[${xn}];
  vec3 lit(vec3 c, vec3 n, vec3 w, vec3 light) {
    float edge = 1.0 - max(dot(n, normalize(cameraPosition - w)), 0.0), up = dot(n, normalize(vec3(-0.35, 0.8, 0.5)));
    vec3 d = c * light * mix(0.66, 1.3, smoothstep(-0.7, 0.95, up)), sun = ${Gy(fn.metal.rim)} * clamp(glow * 1.6, 0.0, 1.0);
    d += (c * 0.8 + 0.16) * sun * smoothstep(0.3, 0.85, edge) * smoothstep(-0.1, 0.7, dot(n, normalize(${Gy(fn.metal.from)})));
    d += rim * vec3(1.0, 0.62, 0.32) * clamp(glow * 1.6 + warm, 0.0, 1.0) * smoothstep(0.5, 0.8, edge) * smoothstep(-0.25, 0.35, dot(n, normalize(vec3(0.55, 0.75, 0.0)))); 
    d += light * vec3(0.3, 0.36, 0.46) * smoothstep(0.35, 0.95, edge) * smoothstep(-0.2, 0.7, n.y); 
    for (int i = 0; i < ${xn}; i++) { vec3 to = lamps[i].xyz - w; d += hues[i] * lamps[i].w / (1.0 + dot(to, to) * 0.0011) * (c * 0.9 + 0.08) * smoothstep(-0.25, 0.9, dot(n, normalize(to))); }
    return d;
  }`,Vy=.5,nl=(n,e,t)=>n.setAttribute("hinge",new De(Array.from({length:n.attributes.position.count},()=>[e.x,e.y,e.z,t]).flat(),4))});function E3(n,e,t){let i;n.updateMatrixWorld(!0),n.traverse(u=>{u instanceof ze&&(i=u)});let r=i.geometry.clone().applyMatrix4(i.matrixWorld);r.computeBoundingBox();let s=e/(r.boundingBox.max.x-r.boundingBox.min.x);r.scale(s,s,s);let o=i.material.map;o.colorSpace=qt,o.anisotropy=8,o.needsUpdate=!0;let a={skin:{value:o},damage:{value:0},hit:{value:0},far:{value:0},air:{value:t},rim:{value:.65},warm:{value:.4},eye:{value:1},mouth:{value:1},time:{value:0}},l=new ze(r,new Pe({uniforms:{...Pt(),...a},vertexShader:"varying vec2 vUv; varying vec3 vN, vW; void main() { vUv = uv; vN = mat3(modelMatrix) * normal; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * (modelViewMatrix * vec4(position, 1.0)); }",fragmentShader:`
      uniform sampler2D skin; uniform float damage, hit, far, eye, mouth, time; uniform vec3 air; varying vec2 vUv; varying vec3 vN, vW; ${Oo}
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
      }`}));return{object:new Ke().add(l),set(u){a.damage.value=u.damage,a.hit.value=u.hit,a.far.value=u.far,a.eye.value=u.eye,a.mouth.value=u.mouth,a.time.value=u.time}}}function Mf(n,e){let t=Wy.get(e)??M3(n,e);return Wy.set(e,t),t}function M3(n,e){let t=E3(n,48,$n);t.object.children.forEach(o=>o.position.set(6.5,2.2,0));let i={turn:0,lean:0},r=i,s=0;return{object:t.object,reset(){i=r={turn:0,lean:0},s=0},tick(o,a,l){r=i;let c=0,u=0;if(l>=0&&o[l+0]){let h=d=>(a[l+d]-o[l+d])/65536;c=h(6)>.8?-2.1:h(6)<-.8?.6:h(4)>1.9?-Math.PI:0,u=a[l+23]>0?-.3:Math.max(-.35,Math.min(.35,-h(4)*.07+h(5)*.1*Math.cos(c)))}i={turn:i.turn+(c-i.turn)*.11,lean:i.lean+(u-i.lean)*.15},yi(a,e,"laughs")&&(s=a[0]+S3)},render({x:o,y:a,z:l,tick:c,alpha:u,health:h,flash:d,charge:f}){let m=g=>r[g]+(i[g]-r[g])*u,_=c<s?1+.9*Math.abs(Math.sin(c*.33)):.9;t.object.position.set(o,a+.8*Math.sin(c*.07),l),t.object.rotation.set(0,m("turn"),m("lean"),"ZYX"),t.set({damage:Math.max(0,Math.min(1,(.95-h)/.8)),hit:d*d*.35,far:Math.max(0,Math.min(.62,-l/3200)),eye:f>0?1.4+.4*Math.sin(c*.6):1.1,mouth:_,time:c})}}}var S3,Wy,z0=Ye(()=>{"use strict";ct();Gt();Or();Ar();Tn();vn();S3=100,Wy=new WeakMap});var Tf,Xy=Ye(()=>{"use strict";Tf=n=>({vx:e,vy:t,dx:i,dy:r})=>Math.hypot(e,t)>n?Math.atan2(t,-e):Math.atan2(r,-i)});function w3(){let n=new Map;return({vx:e,vy:t,dx:i,dy:r,tick:s,e:o})=>{Math.hypot(e,t)>.1&&n.set(o,{way:Math.atan2(t,-e),tick:s});let a=n.get(o);return a&&s>=a.tick&&s-a.tick<60?a.way:Math.atan2(r,-i)}}async function A3({model:n,picture:e}){let t=async(x,v,y,S=1)=>({body:gi(await n(`${x}.glb`),v,{width:1024,height:576,middle:[y[0]/1024,y[1]/576]}).scale(1,S,S),skin:await e(`${x}-plain.webp`)}),r=[512,396],s=5.3,o=[513,32],[a,l,c,u,h,d]=await Promise.all([t("missile",2.39,[541,285],1.35),t("torpedo",2.42,[597,294],1.2),t("mine",2.78,[514,286]),t("parachute",5.47,r),t("hook",s,o),t("shell",2.4,[505,288],1.15)]),f=(x,v,y=[])=>si(y.length?zt([x.body,...y]):x.body,[x.skin,x.skin],!1,v),m=[[[345,203],[395,206],[432,212],[471,218]],[[681,203],[631,206],[594,212],[555,218]]].flatMap((x,v)=>x.map(y=>Yy(5.47,r,y,[v?543:484,368],.3,[512,200]))),_=[456,570].map(x=>Yy(s,o,[x,122],[x,-3400],1,[452,462]).translate(0,4.5,0).rotateX(.3).translate(0,-4.5,0)),g=f(c,64);g.rim.value=.9,g.warm.value=.75;let p=f(d,8);return p.rim.value=.9,p.warm.value=.75,{shell:{shape:p,roll:w3()},rocket:{shape:f(a,32)},aimed_rocket:{shape:f(a,32),roll:Tf(T3)},missile:{shape:f(a,8),roll:Tf(2)},torpedo:{shape:f(l,4),roll:Tf(1)},mine:{shape:g,roll:({tick:x,e:v})=>(v%2?1:-1)*x*.012+v},parachute:{shape:f(u,4,m),roll:({tick:x,e:v,vy:y})=>y>.45?2.6:Math.sin(x*.045+v*2)*.32},crane:{shape:f(h,6,_),roll:({tick:x,e:v})=>Math.sin(x*.05+v)*.04}}}var T3,Yy,R3,il,wf=Ye(()=>{"use strict";ct();Di();Ar();Xy();T3=2.2,Yy=(n,[e,t],i,r,s,o)=>{let[a,l,c,u]=[(i[0]-e)*n,(t-i[1])*n,(r[0]-e)*n,(t-r[1])*n].map(f=>f/100),h=new an(Math.hypot(c-a,u-l),s,s).rotateZ(Math.atan2(u-l,c-a)).translate((a+c)/2,(l+u)/2,0),d=h.attributes.uv;for(let f=0;f<d.count;f++)d.setXY(f,o[0]/1024,o[1]/576);return nl(h,new L,0)};il=n=>R3??=A3(n)});function C3(n,e){let t=n.length,i=(o,a)=>{let l=(o[0]-a[0])**2+(o[1]-a[1])**2;return l?l*Math.log(l):0},r=Array.from({length:t+3},(o,a)=>a<t?[...n.map(l=>i(n[a],l)),1,...n[a],...e[a]]:[...n.map(l=>[1,...l][a-t]),0,0,0,0,0]);for(let o=0;o<t+3;o++){let a=r.reduce((l,c,u)=>u>=o&&Math.abs(c[o])>Math.abs(r[l][o])?u:l,o);[r[o],r[a]]=[r[a],r[o]],r.forEach((l,c)=>{if(c===o)return;let u=l[o]/r[o][o];if(u)for(let h=o;h<t+5;h++)l[h]-=u*r[o][h]})}let s=r.map((o,a)=>[o[t+3]/o[a],o[t+4]/o[a]]);return o=>{let a=[...n.map(l=>i(o,l)),1,...o];return[0,1].map(l=>a.reduce((c,u,h)=>c+u*s[h][l],0))}}function Qc({middle:n,turn:e,scale:t}){let i=Math.cos(e)*t/100,r=Math.sin(e)*t/100;return([s,o])=>{let a=s-n[0],l=n[1]-o;return[a*i-l*r,a*r+l*i]}}function eu(n,e,t,i){let r=n.clone(),{uv:s}=r.attributes,o=Qc(i),a=C3(t.from,t.to),l=[];for(let c=0;c<s.count;c++){let u=a([s.getX(c)*e.width,s.getY(c)*e.height]);l.push(...o(u),u[0]/e.width,u[1]/e.height)}return r.setAttribute("other",new De(l,4))}var qy=Ye(()=>{"use strict";ct()});function L3(){let n=new ot(9,3.6,6,1).translate(4.5,0,0).scale(Af,Af,Af),e=new It(n,new Pe({transparent:!0,depthWrite:!1,side:Nt,uniforms:Pt(),vertexShader:"varying vec2 q; varying float own; void main() { q = uv; own = instanceMatrix[3].x * 0.7 + instanceMatrix[3].y; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float clock; varying vec2 q; varying float own;
      void main() { float long1 = 0.8 + 0.2 * sin(clock * 47.0 + own), x = q.x / long1, y = abs(q.y - 0.5) * 2.0, a = smoothstep(1.0, 0.25, y / max(0.02, 1.0 - x)) * smoothstep(1.0, 0.5, x);
        gl_FragColor = vec4(mix(vec3(1.0, 0.93, 0.72), vec3(1.0, 0.45, 0.10), smoothstep(0.0, 0.55, x + y * 0.4)), a * 0.95); }`}),G0);return e.frustumCulled=!1,e.count=0,e}async function D3({model:n,picture:e}){let[t,i,r,...s]=await Promise.all([n("fighter.glb"),n("fighter-top.glb"),n("fighter-belly.glb"),...["friendly","taken","top-friendly","top-taken","belly-taken"].map(R=>e(`fighter-${R}.webp`))]),[o,a,l,c,u]=s,h=(R,w)=>gi(R,w.scale,{...Rr,middle:[w.middle[0]/Rr.width,w.middle[1]/Rr.height]}).rotateZ(w.turn),d=h(t,Ti),f=R=>({from:R.to,to:R.from}),m=[o,a],_=[l,c],g=[u,u],p=[[eu(d,Rr,Ky,Os),Ti,Os,m,_],[eu(h(i,Os),Rr,f(Ky),Ti),Os,Ti,_,m],[eu(d,Rr,I3,Us),Ti,Us,m,g],[eu(h(r,Us),Rr,P3,Ti),Us,Ti,g,m]],x=R=>{let[w,I]=R.flame.map(Qc(R));return{x:w[0],y:w[1],turn:Math.atan2(w[1]-I[1],w[0]-I[0])}},[v,y,S]=[Ti,Os,Us].map(x),M=R=>{let w=p.map(([N,O,U,F,Q])=>{let ue=Qc(O),q=Qc(U),ee=[O.eye,...O.guns].map((z,$)=>({at:ue(z),to:q([U.eye,...U.guns][$]),size:$?5:7}));return si(N,F,!1,G0,[O.eye[0]/Rr.width,O.eye[1]/Rr.height,42/Rr.width],ee,Q)}),I=L3(),B=new Le,{dim:V,air:D,light:W,changed:k}=w[0];k.value=R;let C=0;return{object:new Ke().add(...w.map(N=>N.object),I),draw(){},dim:V,air:D,light:W,changed:k,start(){for(let N of w)N.start();C=0},put(N,O,U,F=0){let Q=Math.abs(F),ue=(F<0?2:0)+(Q<.5?0:1),q=F<0?S:y;w[ue].put(N,O,U,Q<.5?Q:1-Q);let ee=(z,$)=>z+($-z)*Q;C<G0&&I.setMatrixAt(C++,B.makeRotationZ(ee(v.turn,q.turn)).setPosition(ee(v.x,q.x),ee(v.y,q.y),-1.5*Af).premultiply(N))},done(){for(let N of w)N.dim.value=V.value,N.air.copy(D),N.light.copy(W),N.changed.value=k.value,N.rim.value=.9,N.done();I.count=C,I.visible=C>0,I.instanceMatrix.needsUpdate=!0}}},b=M(0),E={shape:M(1),...Qy};return{shapes:{friendly:{shape:M(0),...Zy},turning:{shape:b,...Zy},hostile:E,scout:E},changed:b.changed}}var Rf,G0,Af,$y,Rr,Ti,Os,Us,V0,Ky,jy,I3,P3,Jy,Qy,Zy,N3,rl,Cf=Ye(()=>{"use strict";ct();qy();Ar();Tn();Rf=3.3,G0=24,Af=Rf/4.3,$y=(n,e)=>Math.max(-e,Math.min(e,n)),Rr={width:1024,height:576},Ti={middle:[520,300],turn:0,scale:Rf,eye:[413,316],guns:[[212,370],[482,500]],flame:[[757,267],[560,307]]},Os={middle:[540,300],turn:-.2,scale:Rf,eye:[452,385],guns:[[297,420],[563,530]],flame:[[722,200],[600,440]]},Us={middle:[560,290],turn:.55,scale:Rf*.88,eye:[405,165],guns:[[218,226],[588,309]],flame:[[822,400],[600,312]]},V0=n=>({from:n.map(e=>e[0]),to:n.map(e=>e[1])}),Ky=V0([[Ti.eye,Os.eye],[Ti.guns[0],Os.guns[0]],[Ti.guns[1],Os.guns[1]],[[330,320],[365,300]],[[600,440],[632,405]],[[385,228],[410,308]],[[497,272],[543,375]],[[428,416],[470,445]],[[365,382],[405,405]],[[503,360],[532,422]],[[545,150],[548,102]],[[688,188],[682,165]],[[575,177],[585,188]],[[555,385],[575,395]],[[610,280],[630,290]],[[318,167],[275,123]],[[248,197],[222,180]],[[378,235],[390,243]],[[740,485],[790,482]],[[797,455],[827,422]],[[720,315],[745,262]],[[625,345],[690,360]],[[440,174],[428,137]],[[578,52],[498,12]],[[565,140],[490,118]],[[816,160],[816,190]],[[680,268],[690,242]],[[768,275],[750,232]]]),jy=[[Ti.eye,Us.eye],[Ti.guns[0],Us.guns[0]],[Ti.guns[1],Us.guns[1]],[[330,320],[320,290]],[[600,440],[675,345]],[[385,228],[372,128]],[[497,272],[467,83]],[[505,350],[500,160]],[[428,416],[400,222]],[[365,382],[350,215]],[[545,150],[535,95]],[[688,188],[620,165]],[[560,330],[560,300]],[[600,400],[610,420]],[[740,485],[835,95]],[[797,455],[887,148]],[[720,315],[735,300]],[[625,345],[655,170]],[[578,52],[575,80]],[[816,160],[828,235]],[[768,275],[835,408]]],I3=V0([...jy,[[318,167],[534,118]],[[248,197],[563,136]],[[378,235],[385,118]]]),P3=V0([...jy.map(([n,e])=>[e,n]),[[345,515],[458,425]],[[300,490],[440,430]],[[260,415],[418,415]],[[410,390],[475,400]]]),Jy=n=>Math.sign(n)*Cn.smoothstep(Math.abs(n),.12,.9),Qy={roll:({vx:n,dive:e,tick:t,e:i})=>$y(e*.1,.12)-$y(Math.max(0,n)*.1,.2)+.03*Math.sin(t*.07+i*2),turn:({tick:n,e})=>.06*Math.sin(n*.03+e),aim:({dive:n})=>Jy(n)},Zy={...Qy,aim:({dive:n})=>Math.max(0,Jy(n))};rl=n=>N3??=D3(n)});async function tb(n,e){let[t,i,r]=await Promise.all([n("chopper.glb"),e("chopper-friendly.webp"),e("chopper-taken.webp")]),s=(f,m)=>[f/1024,m/576],o=gi(t,O3,{width:1024,height:576,middle:s(440,322)},{at:s(491,184),radius:27,wide:2,blades:4,from:s(405,185),to:s(36,152)}),a=o.clone().translate(-6.5,0,0),l=a.attributes.hinge;for(let f=0;f<l.count;f++)l.setX(f,l.getX(f)-6.5);let c=(f,m,_=o)=>{let g=si(_,[i,r],f,1,void 0,f?[]:[U3]);return g.changed.value=m,g},u=c(!0,0),h=f=>.12*Math.sin(f*.021);return{shapes:{chopper:{shape:u,roll:({tick:f})=>-.05+Math.sin(f*.03)*.03,turn:({tick:f})=>h(f)},stolen:{shape:c(!0,1),roll:({vx:f})=>-.1-Math.min(.2,Math.max(0,f)*.08)},gunship:{shape:c(!1,1,a),roll:({tick:f,vx:m})=>.06+Math.sin(f*.05)*.03-m*.12,turn:({tick:f,vx:m})=>eb(m*.3,.3)+h(f),aim:({dx:f,dy:m})=>eb(Math.atan2(m,-f)-.06,.4)},falling:{shape:c(!1,1,a),roll:({y:f,tick:m})=>.2-(f<40?m*.07:0)}},changed:u.changed}}var O3,U3,eb,nb=Ye(()=>{"use strict";Ar();O3=6.2,U3={at:[-6.5-24.4,-3.4],size:8,hinge:[-6.5-15.5,-3.4]},eb=(n,e)=>Math.max(-e,Math.min(e,n))});async function B3({model:n,picture:e}){let[t,i,r,s]=await Promise.all([n("gunboat.glb"),n("turret.glb"),e("gunboat-taken.webp"),e("turret-taken.webp")]),o=ob(322,303,Pf),a=W0(si(gi(t,Pf,Lf(510,303)),[r,r],!1,ib)),l=W0(si(gi(i,Pf,Lf(322,303)),[s,s],!1,ib,[279/1024,262/576,15/1024],[{at:o(173,255),size:8,hinge:o(264,261)},{at:o(279,262),size:5.5}]));l.object.children[0].material.side=Nt;let c=new Le,u=new L;return{shape:{...a,object:new Ke().add(a.object,l.object),start(){a.start(),l.start()},put(d,f=0,m=0,_=0){a.put(d,f);let g=If(Math.cos(_)*2.2,-1,1);l.put(c.makeTranslation(rb,0,5).premultiply(d).scale(u.set(Math.abs(g)<.3?g<0?-.3:.3:g,1,1)),f,m,-If(Math.asin(Math.sin(_)),-.05,1.2))},done(){l.light.copy(a.light),a.done(),l.done()}},roll:({tick:d,e:f,y:m})=>Math.sin(d*.05+f)*.02-.35*If((-46-m)/34,0,1),aim:({dx:d,dy:f})=>Math.atan2(-f,-d-rb)}}async function z3({model:n,picture:e}){let[t,i]=await Promise.all([n("submarine.glb"),e("submarine-taken.webp")]),r=ob(499,326,sb),s=W0(si(gi(t,sb,Lf(499,326)),[i,i],!1,k3,[511/1024,254/576,13/1024],[{at:r(511,254),size:7}])),o=new Le;return{shape:{...s,put(l,c,u){s.put(o.makeTranslation(0,0,-26).multiply(l),c,u)}},roll:({y:l,vy:c})=>If((-46-l)/H3,0,1)*(c>0?.14:-.14)}}function X0(n,e,{count:t,long:i,dots:r,right:s,moored:o=!1}){let a=si(gi(n,i/r*100,Lf(512,0)),[e,e],s,t,void 0,void 0,void 0,o?.4:.54),l=i/280,c=new It(new ot(620,320).rotateX(-Math.PI/2).translate(170,.5,115),new Pe({transparent:!0,depthWrite:!1,side:Nt,uniforms:{...Pt(),air:{value:a.air},light:{value:a.light}},vertexShader:`uniform vec3 air, light; varying vec3 vP, vSea; ${ja} void main() { vP = position; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position * vec3(${(s?-l:l).toFixed(3)}, 1.0, ${l.toFixed(3)}), 1.0);
      vSea = seaAt(air, light, gl_Position.w - 336.0); }`,fragmentShader:`uniform sampler2D grain; uniform float clock; varying vec3 vP, vSea;
      void main() {
        float back = smoothstep(100.0, 460.0, vP.x), n = texture2D(grain, vec2(vP.x * 0.009 - clock * 0.05, vP.z * 0.004 + 0.3)).r * 0.6 + texture2D(grain, vec2(vP.x * 0.031 - clock * 0.11, vP.z * 0.01)).r * 0.4;
        float a = smoothstep(0.36 + 0.24 * back, 0.62 + 0.2 * back, n) * smoothstep(-140.0, -110.0, vP.x) * (1.0 - back) * (1.0 - smoothstep(12.0, 45.0, abs(vP.z) - 14.0 * back)) * ${o?"0.0":"0.75"};
        a = max(a, smoothstep(-140.0, -128.0, vP.x) * (1.0 - smoothstep(128.0, 142.0, vP.x)) * (1.0 - smoothstep(14.0, 44.0, vP.z)) * smoothstep(0.3, 0.6, n) * ${o?"0.35":"0.8"}); 
        
        float along = smoothstep(-142.0, -118.0, vP.x) * (1.0 - smoothstep(120.0, 146.0, vP.x)), down = smoothstep(0.0, 8.0, vP.z) * (1.0 - smoothstep(20.0, 230.0, vP.z)), waves = texture2D(grain, vec2(vP.x * 0.004, vP.z * 0.021 - clock * 0.06)).r;
        float mirror = along * down * smoothstep(0.24, 0.56, waves + 0.16 * down) * 0.62;
        gl_FragColor = vec4(mix(vSea * 0.5, mix(vSea, vec3(1.0), 0.42), a / max(a + mirror * (1.0 - a), 0.001)), a + mirror * (1.0 - a));
      }`}),t),u=a.object.children[0];return c.instanceMatrix=u.instanceMatrix,c.frustumCulled=!1,c.renderOrder=-4,c.count=0,a.object.add(c),{...a,done(){a.done(),c.count=u.count,c.visible=u.count>0}}}async function nu({model:n,picture:e},t,i=!1){let[r,s,o]=await Promise.all([n("freighter.glb"),e("freighter-blue.webp"),e("freighter-red.webp")]),a=[!1,!0].flatMap(l=>[s,o].map(c=>X0(r,c,{count:t,long:280,dots:868,right:l,moored:i})));return{all:a,object:new Ke().add(...a.map(l=>l.object)),start(){for(let l of a)l.start()},put(l,c,u){a[(u?2:0)+(c?1:0)].put(l)},done(){for(let l of a)l.done()}}}var If,Lf,ob,W0,Pf,ib,rb,sb,k3,H3,G3,Nf,tu,Df=Ye(()=>{"use strict";ct();Ar();Tn();qu();If=(n,e,t)=>Math.max(e,Math.min(t,n)),Lf=(n,e)=>({width:1024,height:576,middle:[n/1024,e/576]}),ob=(n,e,t)=>(i,r)=>[(i-n)/100*t,(e-r)/100*t],W0=n=>(n.changed.value=1,n.rim.value=.9,n),Pf=13.6,ib=6,rb=-202/100*Pf;sb=11.9,k3=4,H3=51;Nf=n=>G3??=Promise.all([B3(n),z3(n)]).then(([e,t])=>({gunboat:e,submarine:t,adrift:{shape:e.shape,roll:({tick:i,e:r})=>.07+Math.sin(i*.04+r)*.02}})),tu=(n,e)=>{let t=(336-n.z)*.48+300,i=t-(e-n.from*60)*n.rate;return Math.abs(i)<=t?i:void 0}});function ab(n){let e=new Eo([[0,-.8],[Of,-.8],[Of,1.1],[7.7,1.6],[7.3,1.5],[7.1,.9],[5,.6],[1.2,1],[1.15,1.5],[1,1.9],[0,1.9]].map(([a,l])=>new pe(a,l)),40).rotateX(Math.PI/2),t=new So(1.1,.4,8,16).translate(0,Of+.9,0),i={air:{value:$n.clone()},light:{value:Mt(16777215)},dim:{value:0},rim:{value:.5},warm:{value:.35}},r=new It(zt([e,t]),new Pe({uniforms:{...Pt(),...i},vertexShader:"varying vec3 vN, vW, vO, vState, vX, vY; void main() { mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position, 1.0); vX = m[0].xyz; vY = m[1].xyz; vN = mat3(m) * normal; vW = w.xyz; vO = position; vState = instanceColor; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 light; varying vec3 vN, vW, vO, vState, vX, vY; ${Oo}
      void main() {
        vec2 q = vO.xy / ${Of.toFixed(1)}; float r = length(q), front = step(0.0, vO.z) * step(r, 0.9);
        float worn = texture2D(grain, q * 0.23 + 0.31).r, chip = texture2D(grain, q * 0.9 + 0.13).r, scratch = texture2D(grain, vec2(q.x * 0.35 + q.y * 0.3, q.y * 2.6 - q.x * 1.9)).r;
        vec3 steel = vec3(0.40, 0.42, 0.46) * (0.7 + 0.6 * chip), white = vec3(0.90, 0.86, 0.78), red = vec3(0.80, 0.17, 0.10);
        float ring = smoothstep(0.625, 0.61, r) * smoothstep(0.315, 0.33, r), seam = min(abs(r - 0.62), abs(r - 0.32)); 
        vec3 c = mix(white, red, ring) * (0.72 + 0.5 * worn);
        c *= 1.0 - 0.35 * smoothstep(0.02, 0.0, seam) - 0.3 * smoothstep(0.75, 0.9, r); 
        c = mix(c, vec3(0.42, 0.22, 0.13), 0.55 * smoothstep(0.52, 0.66, worn * 0.6 + chip * 0.4 + 0.1 * r)); 
        c = mix(c, steel * 1.25, smoothstep(0.60, 0.64, chip * 0.75 + scratch * 0.25 + 0.05 * r));
        vec2 bump = vec2(0.0); float hole = 0.0;
        ${V3.map(([a,l],c)=>`{ vec2 d = q - vec2(${a.toFixed(2)}, ${l.toFixed(2)}); float a = length(d) / 0.17, on = step(${((c+.5)/6).toFixed(3)}, vState.b); bump += on * d * 11.0 * smoothstep(1.3, 0.6, a); c = mix(c, steel * 1.5, on * smoothstep(1.15, 0.8, a + chip * 0.4)); hole = max(hole, on * smoothstep(0.5, 0.2, a)); }`).join(`
        `)}
        c = mix(steel, c, front); bump *= front; hole *= front;
        c = mix(c, steel * 1.3, step(r, 0.15)); 
        c *= 1.0 - 0.75 * hole; c *= 1.0 - 0.5 * smoothstep(0.03, 0.0, abs(r - 0.165));
        vec3 n = normalize(vN + vX * bump.x + vY * bump.y);
        c = lit(c, n, vW, light);
        c += light * vec3(0.9, 0.92, 1.0) * 0.35 * smoothstep(0.93, 0.99, dot(reflect(normalize(vW - cameraPosition), n), normalize(vec3(-0.35, 0.7, 0.6)))); 
        gl_FragColor = vec4(mix(c, vec3(1.0), vState.r * 0.7), 1.0);
      }`}),n),s=new ye;r.setColorAt(0,s),r.frustumCulled=!1,r.count=0;let o=0;return{shape:{object:new Ke().add(r),draw(){},dim:i.dim,air:i.air.value,light:i.light.value,start(){o=0},put(a,l=0,c=0,u=0){o<n&&(r.setMatrixAt(o,a),r.setColorAt(o++,s.setRGB(l,0,u)))},done(){r.count=o,r.visible=o>0,r.instanceMatrix.needsUpdate=r.instanceColor.needsUpdate=!0}},roll:({tick:a,e:l})=>Math.sin(a*.05+l)*.12,turn:({tick:a,e:l})=>Math.sin(a*.037+l*2)*.35,aim:({health:a})=>1-a}}var Of,V3,lb=Ye(()=>{"use strict";ct();Di();Ar();Tn();vn();Of=8,V3=[[-.42,.2],[.3,.44],[.12,-.5],[-.3,-.34],[.56,-.08]]});function Fs([n,e,t,i],[r,s,o],a,l){let c=new pt,u=new L(...a),h=u.cross(new L(...l)).normalize(),d=[[0,0],[1,0],[1,1],[0,1]].flatMap(([f,m])=>[r+a[0]*f+l[0]*m,s+a[1]*f+l[1]*m,o+a[2]*f+l[2]*m]);return c.setAttribute("position",new De(d,3)).setAttribute("normal",new De([h,h,h,h].flatMap(f=>[f.x,f.y,f.z]),3)),c.setAttribute("uv",new De([n,e,t,e,t,i,n,i],2)).setIndex([0,1,2,0,2,3])}function X3(n,e,t,i,r){n.colorSpace=qt,n.anisotropy=8,n.needsUpdate=!0;let s=new ze(e,new Pe({uniforms:{...Pt(),map:{value:n},air:{value:t},light:{value:i},engine:{value:r}},vertexShader:`${wr} varying vec3 vN, vW, vO; varying vec2 vUv; varying float vH;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0), p = viewMatrix * w; vN = mat3(modelMatrix) * normal; vW = w.xyz; vO = position; vUv = uv; vH = haze(-p.z); gl_Position = projectionMatrix * p; }`,fragmentShader:`uniform sampler2D map; uniform vec3 air, light, hues[${xn}]; uniform vec4 engine, lamps[${xn}]; varying vec3 vN, vW, vO; varying vec2 vUv; varying float vH;
      vec3 n;
      float falls(vec3 to, float near) { float d = dot(to, to); return smoothstep(-0.25, 0.7, dot(n, to) / sqrt(d + 1.0)) / (1.0 + d * near); }
      void main() {
        vec4 t = texture2D(map, vUv); if (t.a < 0.4) discard;
        n = normalize(vN); if (!gl_FrontFacing) n = -n;
        float window = clamp((1.0 - t.a) / 0.45, 0.0, 1.0), warm = 0.0, first = floor((vO.x - ${_n.from.toFixed(3)}) / ${_n.apart.toFixed(3)});
        for (int i = 0; i < 2; i++) {
          float x = ${_n.from.toFixed(3)} + (first + float(i)) * ${_n.apart.toFixed(3)};
          warm += falls(vec3(x, ${_n.y.toFixed(1)}, ${_n.right.toFixed(1)}) - vO, 0.008) + falls(vec3(x, ${_n.y.toFixed(1)}, x < ${_n.until.toFixed(1)} ? ${_n.foot.toFixed(1)} : ${_n.left.toFixed(1)}) - vO, 0.008);
        }
        vec3 l = light * vec3(0.78, 0.88, 1.1) * mix(0.6, 1.2, smoothstep(-0.4, 0.9, dot(n, normalize(vec3(-0.35, 0.8, 0.5))))) + vec3(1.0, 0.63, 0.27) * warm * 3.2 + vec3(1.0, 0.6, 0.26) * engine.w * falls(engine.xyz - vW, 0.006);
        for (int i = 0; i < ${xn}; i++) l += hues[i] * lamps[i].w * falls(lamps[i].xyz - vW, 0.0011);
        vec3 c = mix(t.rgb * (l + vec3(1.0, 0.68, 0.32) * window * 1.5), t.rgb * 1.08, smoothstep(0.75, 0.95, window));
        gl_FragColor = vec4(mix(c, air, vH), 1.0);
      }`,side:Nt}));return s.frustumCulled=!1,s}function Y3(){let n=_n.apart,e=[],t=-1,i=7;for(let r of[-1,1])for(let s=0;s<Bo/n-.5;s++){let o;do i=(i*73+41)%1009,o=i%4;while(o===t);t=o;let a=i%8>3,l=[o/4,(o+1)/4],c=iu+s*n,u=a?[l[1],0,l[0],1]:[l[0],0,l[1],1];e.push(r<0?Fs(u,[c,Yt,0],[n,0,0],[0,0,-ko/2]):Fs([u[0],1,u[2],0],[c,Yt,ko/2],[n,0,0],[0,0,-ko/2]))}return zt(e)}function q3(){let n=[],e=(...o)=>n.push(Fs(...o)),t=133.33333333333334;for(let o=iu;o<Bs-1;o+=t)for(let a of[-1,1]){let l=a>0?o:o+t,c=[a*t,0,0];e(lr(ar.edge),[l,Yt-5,a*(ko/2+.8)],c,[0,5,0]),e(lr(ar.hull),[l,Yt-51,a*48.3],c,[0,46,0])}e(lr(ar.edge),[Bs+.3,Yt-5,ko/2],[0,0,-ko],[0,5,0]);let i=Jt-60;for(let o=i;o>i-Ff;o-=t){let a=Math.min(t,o-i+Ff);e(lr(ar.gallery,1-a/t,1),[o-a,Yt,-59.7],[a,0,0],[0,22,0])}let r=(o,a,l)=>e(lr(ar.side,0,1,o/76,a/76),[Jt-60,Yt+o,l],[120,0,0],[0,a-o,0]);r(0,47.5,wn+15.2),r(47.5,62,wn+16.2),r(62,76,wn+18.2);let s=(o,a,l)=>e(lr(ar.back,0,1,o/76,a/76),[l,Yt+o,wn-18],[0,0,36],[0,a-o,0]);s(0,46,Jt-60.2),s(46,62,Jt-50.2),s(62,76,Jt-46.7);for(let[o,a,l]of ub){let c=new Le().makeRotationY(l).setPosition(o,Yt,a);for(let u of[Fs(lr(ar.truck),[15,0,-4.7],[-30,0,0],[0,11.9,0]),Fs(lr(ar.truck),[-15,0,4.7],[30,0,0],[0,11.9,0]),Fs(lr(ar.tail,0,1,0,.55),[-14.4,0,-5],[0,0,10],[0,6.6,0]),Fs(lr(ar.tail,0,1,.55,1),[-.6,6.6,-5],[0,0,10],[0,5.4,0])])n.push(u.applyMatrix4(c))}return zt(n)}function $3(){let n=[],e=[],t=(h,d)=>{let f=Mt(d),m=h.attributes.position.count;h.setAttribute("color",new De(Array.from({length:m},()=>[f.r,f.g,f.b]).flat(),3)),n.push(h)},i=(h,d,f,m,_,g,p)=>t(new an(h,d,f).translate(m,_,g),p);for(let h=_n.from;h<Bs;h+=_n.apart)for(let d of[-1,1]){let f=cb(h,d);i(1.6,1.6,1.6,h,_n.y,f,16773312),e.push({x:h,y:_n.y,z:f,size:13,hue:16761962})}for(let h=iu+25/3+400;h<Bs;h+=50/3)for(let d of[-1.7,1.7])i(1.4,.5,.9,h,Yt+.2,d,16747050),e.push({x:h,y:Yt+.5,z:d,size:8,hue:16747050,flat:!0});for(let h of[Yt+53,Yt+69])e.push({x:Jt-62,y:h,z:wn,size:44,hue:4993296});for(let[h,d,f]of[[Jt-45,Gi+2,wn+17],[Jt+45,Gi+2,wn+17],[Jt-45,Gi+2,wn-17],[Jt+14,Gi+58,wn]])i(1.8,1.8,1.8,h,d,f,16738896),e.push({x:h,y:d,z:f,size:17,hue:16726562});let a=new ze(zt(n),new ti({vertexColors:!0})),l=new It(new ot(1,1),new Pe({transparent:!0,depthWrite:!1,blending:Oc,vertexShader:"varying vec2 q; varying vec3 c; void main() { q = position.xy * 2.0; c = instanceColor; mat4 m = modelViewMatrix * instanceMatrix; bool flat_ = instanceMatrix[1].y == 0.0; vec4 p = flat_ ? m * vec4(position, 1.0) : m[3] + vec4(position.xy * instanceMatrix[0].x, 0.0, 0.0); gl_Position = projectionMatrix * p; if (!flat_) gl_Position.z -= 0.004 * gl_Position.w; }",fragmentShader:"varying vec2 q; varying vec3 c; void main() { float a = max(0.0, 1.0 - length(q)); gl_FragColor = vec4(c * a * a * 0.85, 1.0); }"}),e.length),c=new Le,u=new ye;return e.forEach((h,d)=>{h.flat?c.set(h.size,0,0,h.x,0,0,1,h.y,0,-h.size,0,h.z,0,0,0,1):c.makeScale(h.size,h.size,1).setPosition(h.x,h.y,h.z),l.setMatrixAt(d,c),l.setColorAt(d,u.setHex(h.hue,Zt).multiplyScalar(h.flat?.55:1))}),a.frustumCulled=l.frustumCulled=!1,l.renderOrder=1,[a,l]}function hb(n,e){let t=[[Ft(Bo,4.6,ko,Y0,Yt-2.8,0),Fo],[Ft(Bo-.6,46,96,Y0,Yt-28,0),Fo],[Ft(119.6,41,30,Jt,Yt+20.5,wn),Uo],[Ft(99.6,8,29,Jt,Yt+44,wn),Uo],[Ft(99.6,15,32,Jt,Yt+54.5,wn),Uo],[Ft(92,14,36,Jt,Yt+69,wn),Uo],[Ft(96,1.5,38,Jt,Gi+.4,wn),Fo],[new Yn(9,24,16).translate(Jt-28,Gi+8,wn+2),Uf],[Ft(22,16,18,Jt+34,Gi+8,wn-4),Fo],[Ft(5,58,5,Jt+14,Gi+29,wn),Uf],[Ft(3,2,30,Jt+14,Gi+34,wn),Uf],[Ft(3,2,20,Jt+14,Gi+46,wn),Uf],[Ft(4,10,4,q0[0],Gi+5,q0[2]),Uo],[Ft(Ff,18.4,14,Jt-60-Ff/2,Yt+9.2,-67),Uo]];for(let h of[-1,1])t.push([Ft(Bo,2.2,1.6,Y0,Yt+.9,h*74.2),Fo]);for(let h=-70;h<=70;h+=14)t.push([Ft(6,.5,7,Bs-5,Yt+.1,h),h%28?W3:Fo]);for(let h=_n.from;h<Bs;h+=_n.apart)for(let d of[-1,1])t.push([Ft(1.4,4,1.4,h,Yt+1.6,cb(h,d)),Uo]);for(let[h,d,f]of ub)for(let[m,_,g,p,x]of[[28.4,5,9,0,4.4],[7,4,8.4,3.2,8.4]])t.push([is(Ft(m,_,g,p,x,0),h,Yt,d,0,f,0),Fo]);let i=or(t,1,.8),r=new Le,s=Mt(16777215),o=$n.clone(),a=new Rt,l=(h,d)=>X3(h,d,o,s,a),c=l(e,Fs(lr(ar.radar),[-13,-4.9,0],[26,0,0],[0,9.8,0])),u=new Ke().add(i.object,l(n,Y3()),l(e,q3()),c,...$3());return c.position.set(...q0),i.start(),i.put(r.identity()),i.done(),{object:u,all:[i,{light:s,air:o}],render(h,d,f,m,_){u.visible=h<Bo+300,u.position.x=-h,c.rotation.y=d*.035,a.set(f-18,m,0,_)}}}var Bs,Bo,ko,Yt,iu,Y0,Uo,Uf,Fo,W3,Gi,Jt,wn,Ff,q0,_n,cb,ub,ar,lr,db=Ye(()=>{"use strict";ct();Di();Tn();vn();Bs=260,Bo=800,ko=150,Yt=-8,iu=Bs-Bo,Y0=Bs-Bo/2,Uo=3950164,Uf=8161432,Fo=2502200,W3=11569700,Gi=Yt+76,Jt=90,wn=-59,Ff=Jt-80-iu,q0=[Jt+6,Gi+14,wn+10],_n={from:iu+50/3,apart:100/3,y:Yt+4,right:71,left:-71,foot:-42,until:Jt+60},cb=(n,e)=>e>0?_n.right:n<_n.until?_n.foot:_n.left,ub=[[-26,57,.05],[58,53,-.07],[191,56,.12]],ar={gallery:[0,6,1024,169],edge:[0,188,1024,38],side:[6,240,756,479],back:[780,240,227,479],hull:[6,734,512,176],radar:[536,734,240,90],truck:[536,840,240,95],tail:[800,734,100,121]},lr=(n,e=0,t=1,i=0,r=1)=>[(n[0]+n[2]*e)/1024,1-(n[1]+n[3]*(1-i))/1024,(n[0]+n[2]*t)/1024,1-(n[1]+n[3]*(1-r))/1024]});function pb(n){let e=(E,R)=>{let w=E.index?E.toNonIndexed():E;return w.deleteAttribute("uv"),w.setAttribute("lamp",new De(new Array(w.attributes.position.count).fill(R),1))},t=(E,R)=>[e(new Yn(E,20,12).scale(1,1,.45).translate(0,0,R),1),e(new So(E*1.12,E*.22,8,24).translate(0,0,R),0)],i=zt([...[1,-1].map(E=>e(new Yn(4.6,28,9,0,Math.PI*2,0,Math.PI/2-.09).scale(1,E,1).rotateZ(.35),0)),e(new Yn(4.3,28,14),1),...t(2,3.9),...[0,1,2].map(E=>e(new vo(.9,3.4,4).translate(0,5.6,0).rotateZ(E*2.094+.5),0))].map(E=>(E.attributes.normal&&E.boundingBox===null&&E.computeBoundingBox(),E))),r=zt([e(new Mc(1.9,1),0),...t(.95,1.5)]),s={air:{value:$n.clone()},light:{value:Mt(16777215)},dim:{value:0},rim:{value:1},warm:{value:.6}},o=new Pe({uniforms:{...Pt(),...s},side:Nt,vertexShader:"attribute float lamp; varying vec3 vN, vW, vO; varying float vLamp; void main() { mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position, 1.0); vN = mat3(m) * normal; vW = w.xyz; vO = position; vLamp = lamp; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 light; uniform float clock; varying vec3 vN, vW, vO; varying float vLamp; ${Oo}
      void main() {
        vec3 n = normalize(vN), e = normalize(cameraPosition - vW); if (dot(n, e) < 0.0) n = -n;
        vec3 metal = lit(vec3(0.13, 0.12, 0.17) * (0.7 + 0.8 * texture2D(grain, vO.xy * 0.05 + vO.z * 0.03).r), n, vW, light);
        metal += vec3(0.75, 0.10, 0.45) * 0.55 * pow(1.0 - max(dot(n, e), 0.0), 2.0); 
        vec3 heart = mix(vec3(0.82, 0.03, 0.26), vec3(1.0, 0.50, 0.62), smoothstep(0.75, 1.0, dot(n, e))) * (0.9 + 0.2 * sin(clock * 17.0));
        gl_FragColor = vec4(mix(metal, heart, vLamp), 1.0);
      }`}),a=new It(i,o,n),l=new It(r,o,n*3),c=new It(new ot(1,1),new Pe({transparent:!0,depthWrite:!1,blending:qn,blendSrc:ni,blendDst:pi,uniforms:{clock:Pt().clock},vertexShader:"varying vec2 q; varying vec3 s; void main() { q = uv; s = instanceColor; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); gl_Position.z -= 0.03 * s.b * gl_Position.w; }",fragmentShader:`uniform float clock; varying vec2 q; varying vec3 s;
      void main() {
        if (s.b < 0.5) { float a = max(0.0, 1.0 - 2.0 * length(q - 0.5)); a *= a; gl_FragColor = vec4(vec3(0.70, 0.05, 0.40) * a * s.r, a * 0.35 * s.r); return; }
        float way = q.x, mid = 0.5 + 0.16 * sin(way * 19.0 - clock * 30.0 + s.g * 9.0) * way * (1.0 - way) * 4.0, d = abs(q.y - mid), core = smoothstep(0.07, 0.02, d), glow = max(0.0, 1.0 - d * 2.6);
        float run = 0.6 + 0.4 * sin(way * 26.0 - clock * 45.0 + s.g * 5.0); 
        gl_FragColor = vec4((vec3(1.0, 0.48, 0.66) * core + vec3(0.78, 0.04, 0.36) * glow * glow * 0.8) * run, max(core, glow * glow * 0.4) * run) * s.r;
      }`}),n*(4+Z3));for(let E of[a,l,c])E.frustumCulled=!1,E.count=0;c.setColorAt(0,K3),c.renderOrder=8;let u=new L,h=new L,d=new L,f=new L,m=new Le,_=new ye,g=new L,p=new L,x=0,v=0,y=0,S=!1,M=(E,R,w)=>{c.setMatrixAt(v,m.makeScale(R,R,1).setPosition(E.x,E.y,E.z-3)),c.setColorAt(v++,_.setRGB(w,0,0))};return{shape:{shape:{object:new Ke().add(a,l,c),draw(){},dim:s.dim,air:s.air.value,light:s.light.value,start(){x=v=0},put(E){if(x!==n){a.setMatrixAt(x,E),u.setFromMatrixPosition(E),M(u,34,1);for(let R=0;R<3;R++){j3(R,y+x*9,h).add(u),l.setMatrixAt(x*3+R,m.makeTranslation(h.x,h.y,h.z)),M(h,11,.8);let w=h.distanceTo(p);!S||w>fb||(f.subVectors(p,h).add(d.set((R-1)*13,R%2*5-2,0)),d.copy(h).addScaledVector(f,.5),c.setMatrixAt(v,m.makeBasis(f,g.set(-f.y,f.x,0).normalize().multiplyScalar(5),u.set(0,0,1)).setPosition(d)),c.setColorAt(v++,_.setRGB(Math.min(1,(fb-w)/40),R+x*3,1)),u.setFromMatrixPosition(E))}x++}},done(){a.count=x,l.count=x*3,c.count=v;for(let E of[a,l,c])E.visible=x>0,E.instanceMatrix.needsUpdate=!0;c.instanceColor.needsUpdate=!0}},roll:E=>(y=E.tick,Math.sin(E.tick*.06+E.e)*.25)},aim(E){S=!!E,E&&p.set(E.x,E.y,E.z)}}}var K3,Z3,fb,j3,mb=Ye(()=>{"use strict";ct();Di();Ar();Tn();vn();K3=new ye(1,.12,.32),Z3=3,fb=150,j3=(n,e,t)=>{let i=e*.11+n*2.094;return t.set(Math.cos(i)*9.5,Math.sin(i)*7,Math.sin(i+.9)*5)}});var xb={};Tu(xb,{createScene:()=>iC});var Bf,ru,J3,gb,Q3,eC,tC,sl,nC,xi,iC,vb=Ye(()=>{"use strict";ct();Gt();Or();No();cf();yf();bf();Sf();vn();z0();wf();Cf();nb();Df();lb();db();mb();Bf=114,ru=252,J3=2.15,gb=[246,183],Q3=120,eC=18,tC=50,sl=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)},nC=[{from:0,top:329752,foot:858684,light:5858188,stars:1,sun:-.06,glow:0},{from:10,top:659504,foot:2372718,light:6647712,stars:1,sun:-.06,glow:0,drama:0},{from:19,top:1317962,foot:5918607,light:8750005,stars:.8,sun:-.06,glow:.05,drama:.05},{from:27,top:1911394,foot:11035791,light:11048116,stars:.5,sun:-.06,glow:.4,drama:.9},{from:40,top:2767996,foot:14715520,light:13150380,stars:.3,sun:-.05,glow:.8,drama:1},{...Ef,from:54}],xi=n=>n/65536,iC=async({ir:n,model:e,picture:t})=>{let i=Qa({far:858684,wide:12e3,deep:12e3,around:!0});i.object.position.set(0,-60,0);let r=hb(await t("carrier-deck.webp"),await t("carrier-parts.webp")),s=X0(await e("escort.glb"),await t("escort-far.webp"),{count:6,long:150,dots:927,right:!0}),o=Ja(await t("clouds-high.webp")),a=new Le,l=[[-300,0,-520],[240,0,-900],[900,0,-640],[1500,0,-1200],[2100,0,-760],[2700,0,-1e3]],c=8,u=new pt().setAttribute("position",new nn(new Float32Array(c*6),3).setUsage(ts)),h=new xo(u,new Is({color:Mt(3752526)}));h.frustumCulled=!1;let d=(S,M)=>n.enemyNames[S[M+2]],f=(S,M)=>{for(let b=0;b<512;b++)if(S[ke(b)+0]&&d(S,ke(b))===M)return ke(b);return-1},m=Mf(await e("commander.glb"),n),_=await tb(e,t),g=await rl({model:e,picture:t}),p=await il({model:e,picture:t}),x=pb(4),v={target:ab(12),takeover_ball:x.shape,..._.shapes,...g.shapes,missile:p.missile,parachute:p.parachute},y=tl(nC,i,[...r.all,s,o],[...new Set(Object.values(v).map(S=>S.shape))]);return{object:new Ke().add(y.object,i.object,r.object,s.object,h,o.object),shapes:v,characters:{commander:m},tick({cur:S,moved:M}){let b=[],E=[],R=f(S,"falling_chopper"),w=Kt(S,n,"chopper_hit"),I=w?Math.max(f(S,"chopper"),f(S,"stolen_chopper")):-1;I>=0&&w%5===1&&b.push({type:"hit",kind:"chopper",x:xi(S[I+4])+w*7%23-14,y:xi(S[I+5]),z:xi(S[I+6])}),R>=0&&E.push(...Ka({kind:"",x:xi(S[R+4]),y:xi(S[R+5]),z:xi(S[R+6]),vx:0,vy:0,health:.2},{model:null,explosion:"none",trail:"smoke"},S[0],M));let B=S[0],V=Math.min(1,Math.max(0,(B-Bf)/(ru-Bf)));return B<ru&&E.push(...my(xi(S[3]),B,M,V>0)),{events:b,births:E,shake:B<ru?.012+.05*V:0}},render(S,M,b,E={flown:b}){let R={moved:b,now:M};E.sky?y.follow(E.sky):y.at(M/60-J3),i.render(b,M,E.flown);let w=Math.max(0,M-ru),I=(M-Bf)/(ru-Bf),B=I<0?.35+.3*sl(M/100)+.05*Math.sin(M*.9):1+sl(I*4)*.8*(1-sl((w-40)/90));r.render(b,M,xi(S[3])-160,90-xi(S[4]),B),s.start();for(let[O,U,F]of l){let Q=lf(O,3600,R,E);Q!==null&&s.put(a.makeTranslation(Q,U-60,F))}s.done(),o.render(R,E);let V=f(S,"chopper"),D=O=>({x:xi(S[O+4])-160,y:90-xi(S[O+5]),z:-xi(S[O+6])});x.aim(V>=0?D(V):void 0);let W=0;if(V>=0)for(let O=0;O<512&&W<c;O++){let U=ke(O);!S[U+0]||d(S,U)!=="target"||([V,U].forEach((F,Q)=>u.attributes.position.setXYZ(W*2+Q,xi(S[F+4])-160,90-xi(S[F+5])+(Q?9:-9),-xi(S[F+6]))),W++)}u.setDrawRange(0,W*2),u.attributes.position.needsUpdate=!0;let k=Kt(S,n,"chopper_hit"),C=k?k+M-S[0]:0,N=Kt(S,n,"betrayal");return g.changed.value=N?Math.min(1,Math.max(.001,(N+M-S[0]-eC)/tC)):0,_.changed.value=Math.min(1,C/Q3),{rise:0,sink:9*Math.sin(Math.min(1,w/80)*Math.PI)*Math.exp(-w/60),heat:B,behind:1-sl((M-gb[0])/gb[1]),back:sl(C/30)*(1-sl((C-130)/50))}}}}});function Sb(n=!1){let e=new L(...Ho(ou,527,142),0),t=oi(59),i=-.153,r=new Gn(t,t*.97,oi(9),32,1),s=new vo(t*.8,oi(10),24,1).rotateX(Math.PI).translate(0,-oi(9),0),o=new Yn(oi(12),12,6).scale(1,.45,1).translate(0,oi(5),0);for(let l of[r,s,o]){let{position:c,uv:u,normal:h}=l.attributes;for(let d=0;d<c.count;d++){let f=l!==s&&h.getY(d)>.3,m=c.getX(d)/t*56,_=c.getZ(d)/t*16,[g,p]=f?[529+m*Math.cos(i)-_*Math.sin(i),122+m*Math.sin(i)+_*Math.cos(i)]:[500+m/56*14,148];u.setXY(d,g/1024,p/576)}}let a=zt([r,s,o]);return nl(n?a.translate(-oi(46),0,0).rotateX(.35).rotateZ(.95).translate(e.x+oi(2),e.y+oi(8),oi(8)):a.rotateX(.2).rotateZ(.24).translate(e.x,e.y+oi(17),0),e,4)}async function Tb({ir:n,model:e,picture:t}){let i=async(p,x,v,y=[],S=[],...M)=>{let[b,E]=await Promise.all([e(`${p}.glb`),t(`${p}-taken.webp`)]),R=gi(b,Mb,{width:1024,height:576,middle:[x[0]/1024,x[1]/576]}),w=si(zt([R,...y]),[E,E],!1,v,...M),I=si(zt([R,...S]),[E,E],!1);return w.changed.value=1,w.rim.value=.9,{one:w,wreck:I}},[{one:r},{one:s},o,a]=await Promise.all([i("droneship",al,1),i("droneship-lid",[660,300],4),i("droneship-gun",su,1,[],[],[.2900390625,.4305555555555556,.0126953125],[{at:Ho(su,66,241),size:11,hinge:[-yb,0]},{at:Ho(su,297,248),size:6}]),i("droneship-mast",ou,1,[Sb()],[Sb(!0)],void 0,[{at:Ho(ou,527,112),size:11}])]);o.one.object.children[0].material.side=Nt;let l=new Le,c=new L,u=[r,s,o.wreck,a.wreck],h=[0,0,0,0],d={gun:!1,radar:!1},f={...r,object:new Ke().add(...u.map(p=>p.object)),start(){for(let p of u)p.start()},put(p,x=0){r.put(p,x),_b.forEach(([v,y],S)=>{h[S]>.04&&s.put(l.makeTranslation(v,y,0).multiply(new Le().makeScale(1,h[S],1)).premultiply(p),x)}),d.gun&&o.wreck.put(l.makeTranslation(...Ho(al,su[0],su[1]),2).premultiply(p),0,0,.26),d.radar&&a.wreck.put(l.makeTranslation(...Ho(al,ou[0],ou[1]),0).premultiply(p))},done(){s.light.copy(r.light);for(let p of[o.wreck,a.wreck])p.light.copy(r.light).multiplyScalar(.42);for(let p of u)p.done()}},m=Object.fromEntries(["drone_ship","ship_tower"].map(p=>[p,n.enemyNames.indexOf(p)])),_=(p,x)=>{for(let v=0;v<512;v++)if(p[ke(v)+0]&&p[ke(v)+2]===m[x])return ke(v);return-1},g=[0,0,0,0];return{shapes:{drone_ship:{shape:f,roll:({y:p})=>.16*ol((-54-p)/60,0,1)*(d.gun&&d.radar?-1:0)},ship_gun:{shape:{...o.one,put(p,x=0,v=0,y=0){let S=ol(Math.cos(y)*2.2,-1,1),M=Math.asin(Math.sin(y));o.one.put(l.makeTranslation(0,0,2).premultiply(p).scale(c.set(Math.abs(S)<.3?S<0?-.3:.3:S,1,1)),x*Eb,v,-ol(Math.atan2(bb*Math.sin(M),Math.max(4,bb*Math.cos(M)-yb)),-.3,1.4))}},aim:({dx:p,dy:x})=>Math.atan2(-x,-p)},ship_radar:{shape:{...a.one,put:(p,x=0,v=0,y=0)=>a.one.put(p,x*Eb,v,y)},aim:({tick:p})=>p*.07}},render(p,x){let v=Kt(p,n,"ship_sinks"),y=x-p[0];d.gun=Kt(p,n,"gun_out")>0,d.radar=Kt(p,n,"radar_out")>0;for(let S=0;S<4;S++){let M=g[S]&&g[S]<=p[0]?p[0]-g[S]+y:999,b=v?v+y-S*$0:0;h[S]=Math.max(ol(M/14,0,1)*ol((74-M)/20,0,1),ol(b/5,0,1))}},tick({prev:p,cur:x,moved:v}){let y=[],S=[],M=x[0],b=_(x,"drone_ship");if([yi(x,n,"hatch_1"),yi(x,n,"hatch_2"),yi(x,n,"hatch_3"),yi(x,n,"hatch_4")].forEach((C,N)=>{C&&(g[N]=M)}),b<0)return{events:y,births:S};let E=x[b+4]/65536,R=x[b+5]/65536,w=(x[b+5]-p[b+5])/65536,I=p[b+0]&&p[b+1]===x[b+1],B=(C,N,O)=>S.push(...Ka({kind:"drone_ship",x:C,y:N,z:0,vx:0,vy:0,health:.2},{model:null,explosion:"none",trail:O},M,v)),V=Kt(x,n,"ship_up");V<110&&S.push(...O0(E+oi(33-al[0]),E+oi(1e3-al[0]),R-9,V?1-V/110:w<0?1:0,M,v),...O0(E-17,E+17,R-36,V?.5-V/220:w<0?.5:0,M,v));let D=_(x,"ship_tower");if(I)for(let C=0;C<2048;C++){let N=en(C);if(!p[N+0]||x[N+0]||p[N+1]!==1)continue;let O=(p[N+2]+p[N+5])/65536,U=(p[N+3]+p[N+6])/65536;(Math.abs(O-E)<106&&Math.abs(U-R)<11||D>=0&&Math.abs(O-x[D+4]/65536)<21&&Math.abs(U-x[D+5]/65536)<16)&&y.push({type:"hit",kind:"drone_ship",x:O,y:U,z:0})}let W=Kt(x,n,"ship_sinks");return Kt(x,n,"radar_out")&&(B(E+2-11,R-50+8,"smoke"),M%40<3&&R<150&&y.push({type:"hit",kind:"",x:E+5,y:R-47,z:0})),Kt(x,n,"gun_out")&&B(E-55-11,R-20,"smoke"),W&&_b.forEach(([C,N],O)=>{W===1+O*$0&&y.push({type:"blast",kind:"drone_ship",x:E+C,y:R-N-6,z:0,value:13}),W>O*$0&&R-N<jt+4&&B(E+C,R-N,"fire")}),{events:y,births:S}}}}var Mb,al,su,ou,oi,Ho,ol,_b,yb,bb,Eb,$0,wb=Ye(()=>{"use strict";ct();Di();Gt();Or();No();qc();Ar();Mb=22.6,al=[520,357],su=[275,245],ou=[529,135],oi=n=>n/100*Mb,Ho=([n,e],t,i)=>[oi(t-n),oi(e-i)],ol=(n,e,t)=>Math.max(e,Math.min(t,n)),_b=[660,728,800,878].map(n=>Ho(al,n,301)),yb=oi(40),bb=47,Eb=.45,$0=18});function kf(){let n=20151210,e=()=>(n=Math.imul(n^n>>>15,739982445)+2654435769|0,(n>>>0)/2**32),t=[];for(let[i,r]of rC.entries()){let s=t.length,o=0,a;for(;;){let u=r.kinds.filter(_=>_!==a),h=u[Math.floor(e()*u.length)],d=.9+e()*.25,f=K0[h]*d;if(o+2*f+r.gap>3600)break;let m=e();t.push({kind:h,scale:d,x:o+f,z:r.z+(e()-.5)*30,high:oC[h]*r.high*(.8+e()*.4),turn:(e()<.75?-1:1)*(.25+e()*.3),tint:m<.66?0:m<.83?1:2,orange:h==="saucer"}),o+=2*f+r.gap*(.6+e()*1.4),a=h}let l=t.slice(s).filter(u=>u.kind!=="saucer"),c=t.slice(0,s).filter(u=>u.orange&&u.kind!=="saucer"&&u.z<r.z+330);for(let u=i%3,h=-9;u<l.length-2;u++){let d=c.every(f=>{let m=Math.abs(f.x-l[u].x);return Math.min(m,3600-m)>sC});u-h>2&&d&&(l[u].orange=!0,h=u)}}return t}var K0,Ab,rC,sC,oC,Hf=Ye(()=>{"use strict";K0={round:38,sail:50,curved:46,slab:40,tall:30,saucer:56,arch:62},Ab=[15987958,15327161,11855082],rC=[{z:-1350,gap:46,high:.85,kinds:["round","sail","curved","saucer","slab","round","arch"]},{z:-1480,gap:26,high:.9,kinds:["slab","tall","round","curved","arch","sail"]},{z:-1610,gap:14,high:.85,kinds:["tall","slab","round","slab","curved"]},{z:-1750,gap:8,high:.75,kinds:["slab","round","tall","slab"]},{z:-1890,gap:4,high:.65,kinds:["slab","tall","slab","round"]},{z:-2080,gap:6,high:.55,kinds:["round","slab","tall","arch"]},{z:-2270,gap:8,high:.55,kinds:["slab","round","slab","tall"]},{z:-2480,gap:8,high:.55,kinds:["tall","slab","round","slab"]}],sC=100,oC={round:120,sail:165,curved:150,slab:135,tall:215,saucer:26,arch:135}});function lu(n,e,t,i,r,s){let o=new pt,a=(l,c)=>new De(l,c);return o.setAttribute("position",a(n.flat(),3)).setAttribute("normal",a(e.flat(),3)).setAttribute("lift",a(t,1)).setAttribute("cell",a(i,2)).setAttribute("skin",a(n.map(()=>r),1)),s?o.setIndex(s).toNonIndexed():o}function rs(n,e,t=0,i=0){let r=n.index?n.toNonIndexed():n,s=r.attributes.position.count,o=r.attributes.uv;return r.setAttribute("lift",new De(new Array(s).fill(t),1)).setAttribute("skin",new De(new Array(s).fill(e),1)),r.setAttribute("cell",new De(Array.from({length:s},(a,l)=>i?[o.getX(l)*i,o.getY(l)]:[0,0]).flat(),2)),r.deleteAttribute("uv"),r}function au(n,e,t,i=1){let r=n.map(([s,o,a])=>new pe(s,o+a*Db));return lu(n.map(([s,o])=>[s,o,e]),n.map(()=>[0,0,Math.sign(e)]),n.map(s=>s[2]),n.flatMap(([s])=>[s/i,0]),t,Wr.triangulateShape(r,[]).flat())}function Z0(n,e,t){let i=[au(n,e/2,ss),au(n,-e/2,ss)];return n.forEach((r,s)=>{let o=n[(s+1)%n.length],a=o[1]-r[1]+(o[2]-r[2])*Db,l=o[0]-r[0],c=Math.hypot(l,a)||1,u=[a/c,-l/c,0],h=Math.abs(l)<.01&&Math.abs(o[2]-r[2])===1,d=Math.round(e/t);i.push(lu([[r[0],r[1],e/2],[o[0],o[1],e/2],[o[0],o[1],-e/2],[r[0],r[1],-e/2]],[u,u,u,u],[r[2],o[2],o[2],r[2]],[0,0,0,0,d,0,d,0],h?zf:ss,[0,1,2,0,2,3]))}),i}function Ib(n,e){let t=Math.round(n/12);return[...Z0(Cb(n),e,12),au(Cb(n).map(([i,r,s])=>[i*.97,r,s]),e/2+.4,zf,n*.97/t),rs(new an(5,1,9).translate(n/2+1,.5,0),ss,0),...Ob(n/2+1.5),...Gf(-n/5,0),zo(7,4,5,n/5,2,4)]}function Pb(n){let t=Array.from({length:33},(r,s)=>{let o=s/32*Math.PI*2;return[Math.sin(o),Math.cos(o)]});return[...t.slice(0,32).map(([r,s],o)=>{let[a,l]=t[o+1],c=[[r,0,s],[a,0,l],[a,0,l],[r,0,s]];return lu([[r*n,0,s*n],[a*n,0,l*n],[a*n,0,l*n],[r*n,0,s*n]],c,[0,0,1,1],new Array(8).fill(0),aC,[0,1,2,0,2,3])}),rs(new Gn(n+.8,n+.8,7,32).translate(0,0,0),ss,1),...Gf(-4,0),zo(8,4,5,n*.45,5,3),zo(1.6,9,1.6,-n*.8,6,6),zo(12,1.6,1.6,-n*.8-6,11,6)]}function Lb(n,e){let i=[],r=[],s=[];for(let o=0;o<=10;o++){let a=o/10,l=2+40*(1-a)**2.1,c=n+3+16*(1-a)**2;i.push([-l,0,c],[l,0,c]),r.push(a*1.08,a*1.08),o&&s.push(2*o-2,2*o-1,2*o+1,2*o-2,2*o+1,2*o)}return lu(i,i.map(()=>[0,.25,.97]),r,i.flatMap(()=>[0,0]),lC,s).rotateY(e)}function Ub(n,e,t=0){let i=r=>new Eo(r.map(([s,o])=>new pe(s*n,e+o*n)),32);return[rs(i([[.45,.02],[.8,.12],[1,.24]]),ss,t),rs(i([[1,.24],[.97,.42]]),Rb,t,18),rs(i([[.97,.42],[.94,.45]]),ss,t),rs(i([[.94,.45],[.6,.6]]),Rb,t,18),rs(i([[.6,.6],[.55,.62],[0,.63]]),ss,t)]}function cC(){let t=(r,s)=>Fb(12,o=>{let a=o*2-1;return[-37+26*(1-Math.sqrt(1-a*a*.98))+s,0,1-o*r-(1-r)/2]}),i=(r,s=1)=>[[37-r,0,(1-s)/2],[37-r,0,1-(1-s)/2],...t(s,r)];return[...Z0(i(0),46,12),au(i(3,.96),46/2+.4,zf,12),...Ob(74/2+1.5),...Gf(6,0)]}function uC(){let i=s=>Fb(8,o=>[8+Math.cos(o*Math.PI/2)*(34-s),-34+Math.sin(o*Math.PI/2)*(34-s),1]),r=s=>[[-42+s,0,0],[42-s,0,0],...i(s),[-42+s,-s,1]];return[...Z0(r(0),44,12),au(r(3),44/2+.4,zf,13),...Ub(30,-62,1).map(s=>s.translate(84/2+4,0,14)),...Gf(-24,0),zo(7,4,5,0,2,4)]}function Vf(n,e){return Object.keys(K0).map(t=>{let i=n.filter(a=>a.kind===t),r=new tr().copy(zt(hC[t]())),s=(a,l)=>new Xn(new Float32Array(i.flatMap(l)),a);r.setAttribute("place",s(4,(a,l)=>[a.x,.06+.8*(l*.618%1),a.z,a.turn])).setAttribute("size",s(3,a=>[a.high,a.scale,a.orange?1:0])).setAttribute("tint",s(3,a=>{let l=Mt(Ab[a.tint]);return[l.r,l.g,l.b]})),r.instanceCount=i.length;let o=new ze(r,e);return o.frustumCulled=!1,o})}var ss,zf,aC,Nb,Rb,lC,Db,zo,Cb,Gf,Ob,Fb,hC,Go,Wf=Ye(()=>{"use strict";ct();Di();vn();Hf();ss=0,zf=1,aC=2,Nb=3,Rb=4,lC=5,Db=140;zo=(n,e,t,i,r,s,o=Nb,a=1)=>rs(new an(n,e,t).translate(i,r,s),o,a);Cb=n=>[[-n/2,0,0],[n/2,0,0],[n/2,0,1],[-n/2,0,1]],Gf=(n,e)=>[zo(1.6,22,1.6,n,11,e),zo(1.6,18,1.6,n+5,9,e)];Ob=n=>[-5,5].map(e=>lu([[n,0,e],[n,0,-e],[n,0,-e],[n,0,e]],[0,1,2,3].map(()=>[.6,0,.8*Math.sign(e)]),[0,0,1,1],new Array(8).fill(0),Nb,[0,1,2,0,2,3])).slice(0,1);Fb=(n,e)=>Array.from({length:n+1},(t,i)=>e(i/n));hC={round:()=>Pb(34),sail:()=>[...Pb(34),Lb(34,0),Lb(34,Math.PI/2)],curved:cC,slab:()=>Ib(66,44),tall:()=>Ib(44,38),saucer:()=>[rs(new Gn(24,34,9,32).translate(0,4.5,0),ss),...Ub(50,4)],arch:uC},Go=`vec3 sunlit(vec3 c, vec3 n) {
    float lit = max(smoothstep(-0.5, 0.7, n.x), smoothstep(0.5, 0.9, n.y)); return c * mix(vec3(0.60, 0.70, 0.92), vec3(1.20, 1.11, 0.94), lit) * mix(1.0, 0.86, smoothstep(0.1, 0.9, -n.x));
  }`});function kb(n,e,t,i,r){let s=new ot(1,1,Math.round((e-n)/t),i.length-1),o=s.attributes.position,a=Math.round((e-n)/t)+1;for(let l=0;l<o.count;l++){let c=n+l%a*t,u=Math.floor(l/a);o.setXYZ(l,c,r(c,u),i[u])}return s.computeVertexNormals(),s}function Hb(){let n=[],s=v=>207.2*(1-Vo(Math.abs(v-Yf),480,1150))+14;for(let v=Yf-1130;v<Yf+1130;v+=42){let y=s(v),S=s(v+42),M=Math.hypot(42,S-y)+1.5,b=Math.atan2(S-y,42),E=(R,w,I,B)=>n.push([Ft(M,R,w,v+42/2,(y+S)/2+I,90,b),B]);E(12,190,0,10134453),E(9,194,11,13225686),E(2.6,197,12,9147084)}for(let v=-5;v<=5;v++)for(let y of[10,170]){let S=Yf+v*120*1.4,M=s(S);M<40||n.push([new Gn(9*1.4,9*1.4,M,12).translate(S,M/2,y),13225686],[new Gn(15*1.4,9*1.4,14,12).translate(S,M-12,y),13225686],[new Gn(9.3*1.4,9.3*1.4,7,12).translate(S,M-34,y),9147084])}let a=or(n,1,0),l=a.air,c=a.light,u={value:0},h={air:{value:l},light:{value:c},clear:u};a.object.children[0].material=new Pe({uniforms:h,vertexShader:"attribute vec3 tint; varying vec3 vN, vC; void main() { vN = normal; vC = tint; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 air, light; uniform float clear; varying vec3 vN, vC; ${Go} void main() { gl_FragColor = vec4(mix(sunlit(vC, normalize(vN)) * light, air, 0.68 - 0.16 * clear), 1.0); }`});let d=[0,1,2].flatMap(v=>kf().filter(y=>y.z>-1950).map((y,S)=>({...y,x:1100+v*3600+y.x,z:y.z+1350,i:S}))).map(v=>({...v,high:v.high*(.45+.55*Vo(v.x,1100,2600))*(.86+.2*Math.sin(v.x*.0031+1))})).filter(v=>v.x<Bb-200&&qf(v.x-70)>.95&&qf(v.x+70)>.95&&v.i*.618%1<.35+.65*Vo(v.x,1100,2300)),f=new Pe({uniforms:h,side:Nt,vertexShader:`attribute float lift, skin; attribute vec2 cell; attribute vec4 place; attribute vec3 tint, size; varying vec3 vN, vT; varying vec2 vC; varying float vS, vO, vD, vUp;
      void main() {
        float c = cos(place.w), s = sin(place.w); vec3 p = position; p.y += lift * size.x / size.y; vUp = p.y * size.y; vD = size.x - vUp;
        p = vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x) * size.y; vN = vec3(c * normal.x + s * normal.z, normal.y, c * normal.z - s * normal.x);
        vT = tint; vC = cell; vS = skin; vO = size.z;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p + vec3(place.x, 8.0 - place.z * ${j0}, place.z), 1.0);
        vT = mix(tint, vec3(0.95, 0.96, 1.0), 0.4);
      }`,fragmentShader:`uniform vec3 air, light; uniform float clear; varying vec3 vN, vT; varying vec2 vC; varying float vS, vO, vD, vUp; ${Go}
      float inside(float v, float lo, float hi) { float f = fract(v), e = fwidth(v) * 0.7; return mix(smoothstep(lo - e, lo + e, f) * (1.0 - smoothstep(hi - e, hi + e, f)), hi - lo, smoothstep(0.35, 0.8, fwidth(v))); } 
      void main() {
        float glass = vS > 0.5 && vS < 1.5 ? inside(vC.x, 0.13, 0.87) * inside(vD / 13.0, 0.28, 0.92) : vS > 1.5 && vS < 2.5 ? inside(vD / 13.0, 0.36, 1.0) : vS > 3.5 && vS < 4.5 ? 0.8 : 0.0;
        glass *= step(4.0, vD + step(3.5, vS) * 1000.0);
        vec3 c = mix(vT, vO > 0.5 ? vec3(1.0, 0.56, 0.24) : vec3(0.46, 0.50, 0.78), glass * (vO > 0.5 ? 0.75 : 0.7));
        gl_FragColor = vec4(mix(sunlit(c, normalize(vN)) * light, air, 0.70 - 0.18 * clear + 0.14 * smoothstep(60.0, 0.0, vUp)), 1.0); 
      }`}),m=(v,y,S)=>new Pe({uniforms:h,side:Nt,vertexShader:"varying vec3 vN; varying float vY; void main() { vN = normal; vY = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 air, light; uniform float clear; varying vec3 vN; varying float vY; void main() { vec3 n = normalize(vN); n *= sign(n.y);
      vec3 c = vec3(${S.map(M=>M.toFixed(3)).join(",")}) * light * (1.0 + 0.55 * n.x);
      gl_FragColor = vec4(mix(c, air, ${v.toFixed(2)} + (0.97 - ${v.toFixed(2)}) * smoothstep(${y.toFixed(1)}, 0.0, vY) - 0.10 * clear * step(${v.toFixed(2)}, 0.8)), 1.0); }`}),_=(v,y,S)=>.5+.27*Math.sin(v/y*6.283+S)+.15*Math.sin(v/y*15.1+S*2.3)+.08*Math.sin(v/y*33.7+S*4.1),g=[[-800,60,170,900,.7,1],[-1350,120,210,1500,.8,2.6],[-2100,190,260,2300,.88,4.4]].map(([v,y,S,M,b,E],R)=>new ze(kb(-200*R,13e3,50,[v,v],(w,I)=>I?-14:-14+(14+y+S*_(w,M,E))*Vo(w,-200*R,1500-200*R)),m(b,90+60*R,[.46,.62,.54]))),p=new ze(kb(0,Bb,40,[Xf,Xf/2,-20,40,60],(v,y)=>[8-Xf*j0,8-Xf/2*j0,9,7,-4][y]*qf(v)-5*(1-qf(v))),m(.76,14,[.62,.68,.62])),x=new Ke().add(a.object,p,...g,...Vf(d,f));for(let v of x.children)v.frustumCulled=!1;return a.start(),a.put(new Le),a.done(),x.visible=!1,{object:x,air:l,light:c,clear:u}}var Vo,j0,Xf,Bb,ll,Yf,qf,zb=Ye(()=>{"use strict";ct();vn();Hf();Wf();Vo=Cn.smoothstep,j0=.15,Xf=-560,Bb=9600,ll=[2820,3780],Yf=(ll[0]+ll[1])/2,qf=n=>Vo(n,60,900)*(1-Vo(n,ll[0]-160,ll[0])*(1-Vo(n,ll[1],ll[1]+160)))});var Wb={};Tu(Wb,{createScene:()=>_C});function gC(n,e){let t=ai.from-ai.speed*ai.slows*(1-Math.exp(-(n-e)/ai.slows)),i=ai.speed*Math.exp(-(n-e)/ai.slows),r=Math.min(e,180),s=Math.min(1,e/ai.comes),o=Math.max(0,e-ai.comes),a=Math.min(o,180);return[t-ai.leaves*(o-a+a*a/360)-i*e-(ai.passing-i)*(e-r+r*r/360),1/(1/ai.z+(1/ai.near-1/ai.z)*s)]}var dC,fC,Vb,pC,mC,ai,xC,vC,Gb,_C,Xb=Ye(()=>{"use strict";ct();Gt();Or();yf();bf();Sf();Tn();vn();wf();Cf();Df();wb();zb();dC=[Ef,{from:18,top:5211848,foot:16765860,light:16770760,stars:0,sun:.04,glow:1},{from:42,top:5609688,foot:16769208,light:16772824,stars:0,sun:.1,glow:.8},{from:62,top:5609688,foot:16769984,light:16773856,stars:0,sun:.16,glow:.55},{from:90,top:5744358,foot:16183260,light:16775920,stars:0,sun:.25,glow:.22},{...el,from:112}],fC=78,Vb=56,pC=(n,e)=>{let t=Math.min(fC,n-e);return e?t+(112-t)*Math.min(1,e/Vb):t},mC=Mt(9288156),ai={from:2700,z:-4300,speed:3.4,slows:1200,near:-2e3,passing:1.05,leaves:1.6,comes:Vb*60};xC=[{from:13,z:-850,rate:2.1},{from:32,z:-600,rate:1.8},{from:34.5,z:-1150,rate:4.4},{from:49,z:-1150,rate:1.9},{from:70,z:-1150,rate:1.35},{from:95,z:-850,rate:1.45}],vC=[{from:5,z:-420,rate:1.25},{from:17,z:-1500,rate:.9},{from:33,z:-700,rate:3.6}],Gb=3.2,_C=async({ir:n,model:e,picture:t})=>{let i=Qa({far:16765860,wide:12e3,deep:12e3,around:!0});i.object.position.set(0,-60,0);let r=await il({model:e,picture:t}),s=Ja(await t("clouds-high.webp")),o=Hb(),a=new Le,l={...(await rl({model:e,picture:t})).shapes,...await Nf({model:e,picture:t}),torpedo:r.torpedo,shell:r.shell},c=await nu({model:e,picture:t},5),u=await Tb({ir:n,model:e,picture:t});Object.assign(l,u.shapes);let h=tl(dC,i,[o,...c.all,s],Object.values(l).map(d=>d.shape));return{object:new Ke().add(h.object,i.object,o.object,c.object,s.object),shapes:l,sky:h,characters:{},tick:d=>({...u.tick(d),shake:0}),render(d,f,m,_={flown:m}){u.render(d,f);let g=Kt(d,n,"open_water"),p=f-d[0],x=g?g+p:f,v=Kt(d,n,"bay_ahead");_.sky?h.follow(_.sky):h.at(pC(x/60,v?(v+p)/60:0)),o.air.multiplyScalar(.88).lerp(mC,.8*by()),i.render(m,f,_.flown),s.render({moved:m,now:f},_),c.start(),g&&xC.forEach((S,M)=>{let b=tu(S,x);b!==void 0&&c.put(a.makeTranslation(b,-60+Math.sin(f*.012+M)*.6,S.z),M%3===1,S.rate<Gb)});let y=Kt(d,n,"big_one");if(v&&vC.forEach((S,M)=>{let b=tu(S,v+p);b!==void 0&&c.put(a.makeTranslation(b,-60+Math.sin(f*.012+M)*.6,S.z),M!==1,S.rate<Gb)}),c.done(),o.object.visible=y>0,y){let[S,M]=gC(y+p,v?v+p:0);o.clear.value=(M-ai.z)/(ai.near-ai.z),o.object.position.set(S,-60,M)}return{rise:0}}}}});function hu(n,e){let t=n<46,i=t?(n>>1)-2:n-46>>1,r=n%2?1:-1,s=i>=(t?12:12/2),o=s?0:Math.max(0,e-(t?qb(i):20+(12/2-1-i)*16)-(r>0?6:0)),a=t?-30-i*60:-66-i*60*2,l=60/2,c=o*o*(t?.02:.009);return{deck:t,stays:s,drop:c,x:20+r*(t?190/2:158)-uu(e),y:(t?(cu(a-l)+cu(a+l))/2:-80+cu(a))-c,z:a,pitch:t?Math.atan2(cu(a-l)-cu(a+l),60):0,turn:r*Math.min(.9,o*(t?.005:.007)),gone:uu(e)>=1200||!s&&(e>=700||c>320)}}var cu,uu,qb,yC,wi,$b,Kb,bC,Yb,J0,Zb,du=Ye(()=>{"use strict";cu=n=>{let e=Math.min(1,Math.max(0,(-720-n)/530));return 88+-134*e*e*(3-2*e)},uu=n=>n<-4800?n- -6e3:n,qb=n=>4+(11-n)*8,yC=126,wi=n=>n.toFixed(4),$b=`
  float shadow(float x, float z, float moved) {
    float high = mix(${wi(148)}, ${wi(14)}, smoothstep(0.0, 1.0, (${wi(-720)} - z) / ${wi(530)}));
    float dark = z <= ${wi(-720)} ? 1.0 : 1.0 - clamp((moved - (${wi(qb(-.5))} + z * ${wi(8/60)})) / ${wi(yC)}, 0.0, 1.0);
    float past = moved < ${wi(-4800)} ? moved - ${wi(-6e3)} : moved;
    float soft = 2.0 + high * 0.05;
    return dark * smoothstep(${wi(190)} + soft, ${wi(190)} - soft, abs(x + past - ${wi(20)} - ${wi(.25)} * high));
  }`,Kb={right:0,left:0,lean:0},bC=80,Yb=45,J0=(n,e)=>Math.min(1,Math.max(0,n/e)),Zb=(n,e)=>({right:J0(n,Yb),left:J0(n-bC,Yb),lean:J0(e,90)})});var Q0=Ye(()=>{"use strict"});function jb(n){let e=kf(),t={moved:{value:0},air:{value:n},foot:{value:gf},shore:{value:-1e5}},i=`uniform float moved, shore; const float slant = 0.15, SHORE = -1255.0; 
     float grown(float x) { return smoothstep(200.0, 1500.0, x - shore); }
     float tip(float z) { return shore + 520.0 * smoothstep(-2555.0, -1255.0, z) + 46.0 * sin(z * 0.017) + 24.0 * sin(z * 0.047 + 2.0); }
    float haze(float z) { return 0.24 + 0.32 * smoothstep(-1300.0, -1900.0, z) + 0.26 * smoothstep(-1900.0, -2900.0, z); }`,r=new Pe({uniforms:t,transparent:!0,depthWrite:!0,side:Nt,vertexShader:`${i} attribute float lift, skin; attribute vec2 cell; attribute vec4 place; attribute vec3 tint; attribute vec3 size;
      varying vec3 vN, vT; varying vec2 vC; varying vec3 vY; varying float vS, vH; flat varying float vB, vO;
      void main() {
        vO = size.z; vB = fract(place.y * 7.31 + place.x * 0.0137); float c = cos(place.w), s = sin(place.w), at = mod(place.x - moved + ${(3600/2).toFixed(1)}, ${3600 .toFixed(1)}) - ${(3600/2).toFixed(1)}, up = grown(at), high = size.x * mix(0.5, 1.0, up); vec3 p = position; p.y += lift * high / size.y;
        vY = vec3(p.y * size.y, high - p.y * size.y, 0.0);
        p = vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x) * size.y;
        vN = vec3(c * normal.x + s * normal.z, normal.y, c * normal.z - s * normal.x); vT = tint; vC = cell; vS = skin;
        vec3 w = p + vec3(at, mix(-60.0, -52.0, up), place.z);
        vH = haze(place.z); w.y += slant * (SHORE - w.z) * up;
        gl_Position = at < tip(place.z) + 60.0 || up < place.y ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * modelViewMatrix * vec4(w, 1.0); 
      }`,fragmentShader:`uniform vec3 air; varying vec3 vN, vT; varying vec2 vC; varying vec3 vY; varying float vS, vH; flat varying float vB, vO; ${Go}
      float inside(float v, float lo, float hi) { float f = fract(v), e = fwidth(v) * 0.7; return smoothstep(lo - e, lo + e, f) * (1.0 - smoothstep(hi - e, hi + e, f)); }
      void main() {
        vec3 n = normalize(vN);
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
        c = sunlit(c, n);
        gl_FragColor = vec4(mix(c, air, vH), 1.0);
      }`}),s=new Ke;for(let a of Vf(e,r))a.renderOrder=-7,s.add(a);let o=new ze(new ot(6e3,1300,120,12).rotateX(-Math.PI/2).translate(0,0,-1905),new Pe({uniforms:t,transparent:!0,depthWrite:!0,vertexShader:`${i} varying float vH, vX, vZ, vUp; void main() { vec3 w = position; vX = w.x; vZ = w.z; vUp = grown(w.x); w.y = mix(-60.0, -52.0, vUp) + slant * (SHORE - w.z) * vUp; vH = haze(w.z); gl_Position = projectionMatrix * modelViewMatrix * vec4(w, 1.0); }`,fragmentShader:`${i.replace("uniform float moved, shore;","uniform float shore;")} uniform vec3 air, foot; varying float vH, vX, vZ, vUp; void main() { float in1 = vX - tip(vZ); if (in1 < 0.0) discard;
      vec3 c = mix(mix(vec3(0.86, 0.80, 0.66), vec3(0.44, 0.58, 0.47), smoothstep(8.0, 60.0, in1)), vec3(0.60, 0.60, 0.68), smoothstep(0.25, 0.8, vUp)); 
      gl_FragColor = vec4(mix(mix(c, air, min(vH, mix(0.6, 1.0, vUp))), foot, smoothstep(0.8, 0.99, vH) * vUp), 1.0); }`}));return o.frustumCulled=!1,o.renderOrder=-7.1,s.add(o),{object:s,render(a,l=-1e5){t.moved.value=a%3600,t.shore.value=l}}}var Jb=Ye(()=>{"use strict";ct();Hf();Wf();vn()});function e1(n){let e={air:{value:n},now:{value:0},hit:{value:new Rt(0,0,1e4,0)}},t=new ze(new ot(eg*2.1,$f*1.05).translate(0,Qb+$f*.525,0),new Pe({transparent:!0,depthWrite:!1,uniforms:e,blending:qn,blendSrc:ni,blendDst:pi,vertexShader:"varying vec2 at; void main() { at = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 air; uniform float now; uniform vec4 hit; varying vec2 at;
      
      float comb(vec2 p) { vec2 s = vec2(1.0, 1.7320508), a = mod(p, s) - s * 0.5, b = mod(p + s * 0.5, s) - s * 0.5; a = abs(dot(a, a) < dot(b, b) ? a : b); return 2.0 * max(a.x, dot(a, s * 0.5)); }
      void main() {
        vec2 q = vec2(at.x / ${eg.toFixed(1)}, (at.y - ${Qb.toFixed(1)}) / ${$f.toFixed(1)});
        float d = pow(abs(q.x), 2.6) + pow(max(q.y, 0.0), 2.6), soft = fwidth(d);
        if (d > 1.0 + soft) discard;
        float inside = 1.0 - smoothstep(1.0 - soft, 1.0 + soft, d), depth = sqrt(max(0.0, 1.0 - d)), edge = pow(1.0 - depth, 3.0);
        vec2 round = vec2(q.x / (0.35 + 0.65 * depth), q.y) * vec2(${eg.toFixed(1)}, ${$f.toFixed(1)}) / 34.0; 
        float cell = smoothstep(0.80, 0.97, comb(round));
        
        float band = q.y + 0.22 * q.x - (mod(now, 420.0) / 170.0 * 1.5 - 0.2), sheen = smoothstep(0.17, 0.0, abs(band));
        
        float far = length(at - hit.xy), age = max(hit.z, 0.0), front = far - age * 8.5, fade = 1.0 - smoothstep(0.35, 1.0, age / ${EC.toFixed(1)});
        float wave = hit.w * step(0.0, hit.z) * fade * (exp(-front * front / 900.0) + 0.55 * exp(-pow(front + 95.0, 2.0) / 900.0) + 0.28 * step(front, 0.0));
        float open = 34.0 * hit.w * smoothstep(-22.0, -2.0, hit.z) * (1.0 - smoothstep(6.0, 46.0, hit.z)), hole = open > 0.5 ? 1.0 - smoothstep(open - 5.0, open, far) : 0.0, lip = open > 0.5 ? exp(-pow((far - open) / 7.0, 2.0)) : 0.0;
        float a = 0.05 + 0.5 * edge + sheen * (0.10 + 0.34 * cell) + wave * (0.42 + 0.5 * cell);
        a = clamp(max(a * (1.0 - hole), lip), 0.0, 0.95) * inside;
        vec3 c = mix(vec3(0.50, 0.10, 0.62), vec3(0.72, 0.05, 0.26), clamp(q.y * 1.1 + 0.3 * sheen, 0.0, 1.0));
        c = mix(c, vec3(1.0, 0.40, 0.56), clamp(wave * (0.25 + 0.6 * cell) + lip * 0.8 + sheen * cell * 0.3, 0.0, 1.0));
        gl_FragColor = vec4(mix(c, air, 0.22) * a, a);
      }`}));return t.renderOrder=-6.95,{object:t,render(i,r){e.now.value=i,r?e.hit.value.set(r.x,r.y,r.ago,r.force):e.hit.value.w=0}}}var eg,$f,Qb,EC,t1=Ye(()=>{"use strict";ct();eg=215,$f=585,Qb=10,EC=90});function hl(){let n=[];for(let e of[-10,10])n.push(ul([-15,0],[-11,54],4.6,e,os),ul([15,0],[11,54],4.6,e,os),Ai(30,4,4,0,25,e,os),ul([10,58],[-4,86],3.4,e*.5,os),ul([-12,58],[-4,86],3.4,e*.5,os)),n.push(ul([-4,85],[-58,60],1.5,e*.4,Zf),ul([-4,85],[36,60],1.5,e*.4,Zf));return n.push(Ai(104,6,9,-12,58),Ai(27,4,25,0,53,0,os),Ai(20,11,15,26,66.5),Ai(20.5,2.5,15.5,26,66,0,os),Ai(7,5,14,-4,87,0,Kf)),n.push(Ai(12,6,11,-22,50.5,0,s1),Ai(14,2.4,13,-22,54.4),Ai(13,2,12,-22,47,0,os),Ai(1.6,7,11.6,-21,50.5)),n}function ks(n,e,t){let i=e*.42,r=(n*n/4+i*i)/(2*i),s=Math.asin(n/2/r),o=a=>{let l=new Ua;return l.absarc(0,e-r,r+a,Math.PI/2-s,Math.PI/2+s,!1),l.closePath(),l};return[Ai(n,e-i,t,0,(e-i)/2),[new bo(o(0),{depth:t,bevelEnabled:!1,curveSegments:14}).translate(0,0,-t/2),os],...[-1,1].map(a=>{let l=o(2.2);return l.holes.push(new _o(o(-1.4).getPoints(14))),[new bo(l,{depth:3,bevelEnabled:!1,curveSegments:14}).translate(0,0,a*t/2-1.5),Kf]}),[new bo(o(2),{depth:t-2,bevelEnabled:!1,curveSegments:14}).translate(0,0,-t/2+1),Kf],Ai(n*.3,(e-i)*.8,1,-n*.12,(e-i)*.4,t/2+.3,Zf),Ai(n*.2,3,1,n*.3,(e-i)*.62,t/2+.3,Zf)]}function TC(){let n=SC.flatMap(({x:e,z:t,turn:i,size:r=1,parts:s})=>{let o=s.map(([l,c])=>{let u=l.index?l.toNonIndexed():l,h=Mt(c),d=u.attributes.position.count;return u.deleteAttribute("uv"),u.scale(r,r,r).rotateY(i).translate(0,0,ig-t),u.setAttribute("tint",new De(Array.from({length:d},()=>[h.r,h.g,h.b,c===s1?1:0]).flat(),4))}),a=Math.max(...o.map(l=>(l.computeBoundingBox(),Math.max(-l.boundingBox.min.x,l.boundingBox.max.x))));for(let l of o)l.setAttribute("place",new De(Array.from({length:l.attributes.position.count},()=>[e,a]).flat(),2));return o});return zt(n)}function o1(n,e){let t={air:{value:n},moved:{value:0},shore:{value:0},bridges:{value:new pe}},i=`uniform vec3 air; ${Go} vec3 painted(vec3 c, vec3 n) { return mix(sunlit(c * (0.80 + 0.18 * max(n.y, max(n.x, 0.0))), n), air, 0.2); }`,r=new ze(TC(),new Pe({uniforms:t,side:Nt,transparent:!0,depthWrite:!0,vertexShader:`uniform float moved, shore; uniform vec2 bridges; attribute vec4 tint; attribute vec2 place; varying vec4 vT; varying vec3 vN, vP;
      void main() {
        float at = mod(place.x - moved + ${(Hs/2).toFixed(1)}, ${Hs.toFixed(1)}) - ${(Hs/2).toFixed(1)}, room = place.y + ${e.toFixed(1)};
        vT = tint; vN = normal; vP = position;
        
        gl_Position = at - place.y < shore || abs(at - bridges.x) < room || abs(at - bridges.y) < room ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * modelViewMatrix * vec4(position + vec3(at, ${tg.toFixed(1)}, 0.0), 1.0);
      }`,fragmentShader:`${i} varying vec4 vT; varying vec3 vN, vP;
      void main() {
        vec3 n = normalize(vN), c = painted(vT.rgb, n);
        if (vT.a > 0.5) c = mix(vT.rgb * (0.85 + 0.3 * smoothstep(-0.4, 0.6, n.x)), vec3(0.95, 0.93, 0.96), 0.45 * smoothstep(0.25, 0.0, abs(n.x - 0.45)));
        gl_FragColor = vec4(c * mix(0.74, 1.0, smoothstep(0.0, 13.0, vP.y)), 1.0); 
      }`})),s=new ze(new an(3e3,14,44).translate(0,tg-7,ig-22),new Pe({uniforms:t,transparent:!0,depthWrite:!0,vertexShader:"uniform float moved, shore; varying vec3 vN, vP; void main() { vec3 p = position; p.x = max(p.x, shore); vN = normal; vP = p; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); vP.x += moved; }",fragmentShader:`${i} varying vec3 vN, vP;
      void main() {
        vec3 c = painted(vec3(0.66, 0.70, 0.82), normalize(vN)); float down = ${tg.toFixed(1)} - vP.y, x = fract(vP.x / 34.0) * 34.0, e = fwidth(vP.x);
        if (vN.z > 0.5) {
          c *= 1.0 - 0.22 * (1.0 - smoothstep(0.5, 0.5 + e, x));
          c = mix(c, vec3(0.90, 0.93, 0.98), 1.0 - smoothstep(1.6, 2.2, down)); 
          c *= mix(1.0, 0.5, smoothstep(6.0, 10.5, down)); 
        }
        gl_FragColor = vec4(c, 1.0);
      }`}));for(let o of[r,s])o.frustumCulled=!1;return s.renderOrder=-6.1,r.renderOrder=-6,{object:new Ke().add(s,r),berths:()=>MC.flatMap(o=>{let a=r1(o.x-t.moved.value+Hs/2)-Hs/2,{x:l,y:c}=t.bridges.value;return a-i1<t.shore.value||[l,c].some(u=>Math.abs(a-u)<i1+e)?[]:[{...o,x:a}]}),render(o,a,l){t.moved.value=r1(o),t.shore.value=a,t.bridges.value.set(...l)}}}var Hs,tg,ig,Kf,os,Zf,s1,n1,Ai,ul,dl,SC,MC,i1,r1,a1,rg=Ye(()=>{"use strict";ct();Di();du();vn();Wf();Hs=2750,tg=-49,ig=-1242,Kf=15988219,os=4153268,Zf=3426175,s1=16742940,n1=[14169388,15759930,4163279,15330804],Ai=(n,e,t,i,r,s=0,o=Kf)=>[new an(n,e,t).translate(i,r,s),o],ul=(n,e,t,i,r)=>[new an(Math.hypot(e[0]-n[0],e[1]-n[1]),t,t).rotateZ(Math.atan2(e[1]-n[1],e[0]-n[0])).translate((n[0]+e[0])/2,(n[1]+e[1])/2,i),r];dl=(n,e)=>n.flatMap((t,i)=>Array.from({length:t},(r,s)=>Ai(22,8.6,10,(i-(n.length-1)/2)*23.4,s*9+4.3,s%2?.5:0,n1[(e+i*3+s*5+i*s%2)%n1.length]))),SC=[{x:70,z:24,turn:-.3,parts:ks(104,30,30)},{x:190,z:26,turn:-.3,parts:ks(70,24,26)},{x:310,z:30,turn:.55,size:.9,parts:hl()},{x:292,z:10,turn:0,parts:dl([3,2],0)},{x:560,z:28,turn:.45,size:1.15,parts:hl()},{x:730,z:26,turn:.3,parts:ks(70,24,26)},{x:830,z:10,turn:0,parts:dl([2,3,1],2)},{x:1010,z:34,turn:-.5,size:.72,parts:hl()},{x:985,z:20,turn:-.3,parts:ks(104,30,22)},{x:1130,z:12,turn:0,parts:dl([1,3,3],1)},{x:1370,z:28,turn:-.5,size:1.15,parts:hl()},{x:1440,z:10,turn:0,parts:dl([2,2],3)},{x:1550,z:26,turn:.3,parts:ks(70,24,26)},{x:1840,z:30,turn:-.4,size:.9,parts:hl()},{x:2040,z:24,turn:.3,parts:ks(104,30,30)},{x:2160,z:26,turn:.3,parts:ks(56,20,24)},{x:2300,z:30,turn:.55,size:.72,parts:hl()},{x:2310,z:10,turn:0,parts:dl([3,3,2],2)},{x:2500,z:26,turn:-.3,parts:ks(70,24,26)},{x:2610,z:10,turn:0,parts:dl([1,2],1)}],MC=[{x:480,red:!1,right:!1},{x:1790,red:!0,right:!0}],i1=150,r1=n=>(n%Hs+Hs)%Hs;a1=ig+22});function l1(n){let{tower:e}=n,t=new Ke,i=new Ke,r=o1(jf,204),s=Ja(n.clouds),o=jb(jf);i.add(r.object,o.object),t.add(s.object,i),e.colorSpace=qt;let a=e.image,l=490,c=new ze(new ot(l*a.width/a.height,l),new Pe({transparent:!0,uniforms:{map:{value:e},air:{value:jf}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D map; uniform vec3 air; varying vec2 vUv; void main() { vec4 c = texture2D(map, vUv); if (c.a < 0.5) discard; gl_FragColor = vec4(mix(c.rgb, air, 0.32), c.a); }"}));c.position.set(0,l/2+40,Jf.z),c.renderOrder=-8;let u=e1(jf);u.object.position.z=-1890,i.add(c,u.object);let h=Qa({far:el.foot,wide:12e3,deep:12e3,shadow:$b});h.object.position.set(0,-60,0);let d=[h.far,h.glint].map(m=>m.clone()),f=tl([el],h,[],[]);return t.add(f.object),i.add(h.object),{object:t,sky:f,field:u,horizon:h.far,berths:r.berths,render(m,_,g=0,p={flown:m}){let x={moved:m,now:_},v=p.came;i.position.y=-g;let y=v?CC-af(x,v):-1e5;o.render(m,y),r.render(m,v?y+AC:-1e5,[20-m+-6e3,20-m]),s.render(x,p);let S=v?Math.min(1,(_-v.now)/1500):1,M=S*S*(3-2*S);f.at(el.from),[h.far,h.glint].forEach((b,E)=>b.lerp(d[E],M)),h.around.value=1-M,h.render(m,_,p.flown),c.position.x=Jf.x-m,u.object.position.x=fu(m)}}}var jf,AC,Jf,RC,fl,fu,CC,c1=Ye(()=>{"use strict";ct();du();Q0();Jb();t1();rg();yf();bf();cf();Sf();vn();jf=Mt(10276340),AC=1050,Jf={x:4730,z:-1985},RC=90,fl=336,fu=n=>(Jf.x+RC-n)*(fl- -1890)/(fl-Jf.z),CC=1450});function DC(){let e=[],t=[],i=[],r=(c,u,h,d,f)=>{e.push(Math.sin(c)*h,u,Math.cos(c)*h),t.push(d),i.push(f)},s=(c,u,h,d)=>{for(let[f,m,_]of[[.05,9.12,1],[0,9.17,0]])c.slice(1).forEach((g,p)=>{let x=c[p],v=c.length-1,y=h+(d-h)*p/v,S=h+(d-h)*(p+1)/v,M=(u*(1-p/v)+.25)/9.12/2,b=(u*(1-(p+1)/v)+.25)/9.12/2;for(let[E,R,w]of[[x,-M,y],[x,M,y],[g,b,S],[x,-M,y],[g,b,S],[g,-b,S]])r(E[0]+R+f,E[1],m,w,_)})};for(let c of[0,2.1,4.2]){s([[c,0],[c+.35,9],[c+.1,17],[c+.55,28],[c+.3,38],[c+.7,52]],2.6,0,1),s([[c,0],[c-.3,-8],[c-.05,-17],[c-.45,-27],[c-.2,-40]],2.4,0,.9),s([[c+.1,17],[c-.3,24],[c-.25,33],[c-.6,41]],1.5,.35,.95),s([[c-.05,-17],[c+.35,-23],[c+.3,-33]],1.4,.4,1),s([[c,0],[c+.5,-4],[c+.8,2]],1.6,.1,.6);for(let[u,h,d]of[[c,0,5],[c+.5,27,3.4]])for(let f=0;f<7;f++){let m=p=>{let x=p%7/7*6.283,v=d*(p%2?.75:1.1);return[u+Math.cos(x)*v/9.12,h+Math.sin(x)*v]},[_,g]=[m(f),m(f+1)];r(u,h,9.12+.08,.55,2),r(_[0],_[1],9.12+.08,.55,2),r(g[0],g[1],9.12+.08,.55,2)}}let o=new pt,a=(c,u)=>new De(c,u);o.setAttribute("position",a(e,3)).setAttribute("grow",a(t,1)).setAttribute("tone",a(i,1));let l=new It(o,new Pe({uniforms:{air:{value:$n}},side:Nt,vertexShader:`attribute float grow, tone; varying float vGrow, vTone, vHow;
      void main() { vGrow = grow; vTone = tone; vHow = instanceColor.r; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 air; varying float vGrow, vTone, vHow;
      void main() { if (vGrow >= vHow) discard; vec3 c = vTone < 0.5 ? vec3(0.13, 0.12, 0.12) : vTone < 1.5 ? vec3(0.93, 0.91, 0.86) : vec3(0.42, 0.39, 0.36); gl_FragColor = vec4(mix(c, air, 0.05), 1.0); }`}),d1);return l.setColorAt(0,new ye(0,0,0)),l.frustumCulled=!1,l}function OC(){let n=[],e=t=>{let i=Math.sin(t*127.1+3.7)*43758.5453;return i-Math.floor(i)};for(let t=0,i=-190;i<184;t++){let r=Math.min(190-i,14+30*e(t)),s=8+44*e(t+50)**1.5,o=(e(t+90)-.5)*.5;e(t+20)>.3&&n.push([is(Ft(r-2,s,5),i+r/2,5-s/2,3+8*e(t+70),-.35*e(t+30),0,o),t%3?ml:pu]);for(let a of[.2,.55,.85])n.push([is(Ft(1.3,12+26*e(t*3+a*10),1.3),i+r*a,-4-10*e(t+a*40),4,0,0,(e(t+a*70)-.5)*1.1),ag]);i+=r}for(let t of[-1,1])for(let i of[-190/2+4,-190/4,0,190/4,190/2-4]){let r=22+34*e(i+t*9),s=.5+.7*e(i*3+t);n.push([is(Ft(5,8,r).translate(0,0,r/2),t*190/2+i,-1,0,s,0),pu])}return or(n,1,.7)}function f1(){let n=190,e=60,t=[[Ft(n,7,e-.5,0,6),ml]];for(let u of[-n/2+4,-n/4,0,n/4,n/2-4])t.push([Ft(5,9,e-.5,u,-1.5),pu]);for(let u of[-e/4,e/4])t.push([Ft(n,5,4,0,-.5,u),pu]);for(let u of[-1,1])t.push([Ft(3,9,e-.5,u*(n/2+1),12),pu]);for(let u of[-n*.375,-n/8,n/8,n*.375])t.push([Ft(3.4,1.2,e-.5,u,2.1),og]);for(let u of[-1,1])t.push([Ft(3.4,1.8,e-.5,u*(n/2+1),13),og]);let i=or(t,46,.7),r=or([[new Gn(9,9,150,Qf),Xo],[new Gn(13,9,14,Qf).translate(0,70,0),Xo],[new Gn(12,13,9,Qf).translate(0,-66,0),NC],...[50,42,34,-50].map(u=>[new Gn(9.07,9.07,4.8,Qf).translate(0,u,0),og])],20,.7),s=or([[new an(n*2+10,18,8),ml]],1,.7),o=OC();s.light.setRGB(.62,.65,.7),i.light.setRGB(.8,.83,.88);let a=new Le,l=DC(),c=new ye;return{object:new Ke().add(i.object,r.object,l,s.object,o.object),render(u,h=Kb){let{right:d,left:f,lean:m}=h;i.start(),r.start();let _=20-uu(u),g=1-Cn.smoothstep(Math.abs(_),n,900),p=-720*Cn.smoothstep(u,60,260);for(let x of[i,r,s,o])x.roof.set(_,p,g);l.count=0;for(let x=0;x<66;x++){let v=hu(x,u);if(v.gone)continue;let y=!v.deck&&x-46<d1,S=x%2?1:-1;v.pitch?a.makeRotationX(v.pitch):a.makeRotationZ(v.turn-(y?S*m*.035:0)),(v.deck?i:r).put(a.setPosition(v.x,v.y,v.z)),!(!y||!(S>0?d:f))&&(l.setMatrixAt(l.count,a),l.setColorAt(l.count++,c.setScalar(S>0?d:f)))}s.start(),uu(u)<1200&&s.put(a.makeTranslation(_,-52,-1245)),s.done(),o.start(),hu(45,u).gone===!1&&u>0&&o.put(a.makeTranslation(20-u,88,-720)),o.done(),l.visible=l.count>0,l.instanceMatrix.needsUpdate=l.instanceColor.needsUpdate=l.visible,i.done(),r.done()},happened(u,h){let d=[];if(u===h||u>=700)return d;for(let f=0;f<66;f++){let m=hu(f,u),_=hu(f,h),g=_.deck?-60:-130;!m.drop&&_.drop&&d.push({what:"crack",x:_.x,y:78,z:_.z}),m.y>g&&_.y<=g&&d.push({what:"splash",x:_.x,y:-60,z:_.z})}return d}}}var Xo,ml,NC,ag,mu,pu,og,Qf,d1,lg=Ye(()=>{"use strict";ct();du();vn();Xo=13225686,ml=9081765,NC=11384e3,ag=9067076,mu=7037788,pu=12173515,og=9147084,Qf=40,d1=4});async function p1(n,e){let[t,i]=await Promise.all([n("quadcopter.glb"),e("quadcopter-taken.webp")]),r=(a,l)=>[a/1024,l/576],s=(a,l,c,u)=>({at:r(a,l),z:c,radius:u,wide:1.2,blades:2,from:r(265,182),to:r(176,182)}),o=si(gi(t,UC,{width:1024,height:576,middle:r(513,302)},s(294,180,3.9,6.9),s(431,183,-6.9,6.2),s(655,163,6.9,7.7),s(724,185,-4.6,6.5)),[i,i],!1,8,void 0,[{at:[-8.2,1.4],size:8.5}]);return o.changed.value=1,{shape:o,roll:({tick:a,e:l,vx:c})=>Math.sin(a*.06+l)*.04-FC(c*.14,.5),turn:({tick:a,e:l})=>.1*Math.sin(a*.023+l)}}var UC,FC,m1=Ye(()=>{"use strict";Ar();UC=5.8,FC=(n,e)=>Math.max(-e,Math.min(e,n))});function BC(){let n=[[-10,4,0,!1],[-7.5,7,0,!1],[3,6,0,!0],[4,3,5,!0],[6.5,1.5,3,!0],[4.5,-1.5,5.4,!0],[1.5,-1.5,5,!0],[0,-4,3.2,!0],[-4,-2.5,4.6,!0],[-7,-3.5,2.4,!0],[-9.5,0,0,!1]],e={[Xo]:[],[ml]:[],[mu]:[]},t=n.length,i=(c,u)=>n.map(([h,d,f])=>{let m=1+f*u/Math.hypot(h,d);return[h*m,d*m,c+f*u*.2]}),r=i(6,0),s=i(0,1),o=i(-6,.3),a=(c,...u)=>e[c].push(...u.flat());for(let c=0;c<t;c++){let u=(c+1)%t,h=n[c][3];a(Xo,[0,0,6],r[u],r[c]),a(mu,[0,0,-6],o[c],o[u]);for(let[d,f]of[[r,s],[s,o]])a(h?c%3?mu:ml:Xo,d[c],d[u],f[c]),a(h?mu:Xo,d[u],f[u],f[c])}let l=Object.entries(e).map(([c,u])=>{let h=new pt().setAttribute("position",new De(u,3));return h.computeVertexNormals(),[h,Number(c)]});for(let c of[[[5,2,1],[11,4,2],[14.5,3,3]],[[5,-1.5,-2],[12,-4,-1],[14,-7,0]],[[-3,-3,1],[-4,-9,2],[-2.5,-12,3]]]){let u=new Tc(new Oa(c.map(h=>new L(...h))),6,.55,6).toNonIndexed();l.push([u,ag])}for(let[c]of l)is(c,0,0,0,-.3,-.45);return l}function g1(){return{debris:{shape:{...or(BC(),24),draw(){}},roll:({y:n,e})=>e*2.4+(n<60?(60-n)*.012*(e%2?1:-1):0)}}}var x1=Ye(()=>{"use strict";ct();vn();lg()});var y1={};Tu(y1,{createScene:()=>VC});var kC,HC,zC,v1,_1,GC,VC,b1=Ye(()=>{"use strict";ct();Gt();Or();No();du();Q0();c1();lg();z0();wf();Cf();Df();rg();m1();x1();kC=158,HC=330,zC=520,v1=28.5,_1=n=>{let e=Math.max(0,Math.min(1,n/zC));return HC*e*e*(3-2*e)},GC=[{from:5,z:-600,rate:2.9},{from:35,z:-850,rate:1.9}],VC=async({ir:n,picture:e,model:t})=>{let[i,r,s]=await Promise.all([t("commander.glb"),e("dark-tower.webp"),e("clouds-high.webp")]),o=l1({tower:r,clouds:s}),a=f1(),l=await nu({model:t,picture:e},1),c=await nu({model:t,picture:e},1,!0),u=new Le,h=await il({model:t,picture:e}),d=null,f=m=>Zb(Kt(m,n,"bridge_cracks"),Kt(m,n,"bridge_groans"));return{object:new Ke().add(o.object,a.object,l.object,c.object),shapes:{...g1(),...(await rl({model:t,picture:e})).shapes,quadcopter:await p1(t,e),...await Nf({model:t,picture:e}),rocket:h.rocket,aimed_rocket:h.aimed_rocket,torpedo:h.torpedo,mine:h.mine,shell:h.shell,crane:h.crane},sky:o.sky,characters:{commander:Mf(i,n)},tick({prev:m,cur:_,from:g,moved:p}){let x=[],v=[],y=_[0],S=f(m),M=f(_),b=0;for(let[R,w,I]of[[1,S.right,M.right],[-1,S.left,M.left]])if(!w&&I&&I<1){let B=180+R*kC-p;x.push({type:"sound",kind:"bridge-groan",x:B,y:60,z:66}),v.push(...of("crack",B,8,66,y,p),...of("crack",B,78,56,y,p))}for(let R of a.happened(g,p))v.push(...of(R.what,R.x+160,90-R.y,-R.z,y,p)),b+=R.what==="crack"?.4:.8;let E=Kt(_,n,"to_the_tower");return d=E?fu(p):null,E===390&&v.push(...py(160+fu(p),90-v1,1886,y,p)),{events:x,births:v,shake:b}},aside(m,_){if(d===null||_>=0)return m;let g=Math.min(1,_/-1890),p=g*g*(3-2*g),x=m/(fl-_),v=d/(fl- -1890);return(fl-_)*(x+(v-x)*p)},render(m,_,g,p){let x=Kt(m,n,"to_the_tower"),v=x+_-m[0],y=x?_1(v):0;d=x?fu(g):null,o.field.render(_,x?{x:0,y:v1+_1(390),ago:v-390,force:1}:void 0),o.render(g,_,y,p);let S=Kt(m,n,"harbour");l.start(),GC.forEach((M,b)=>{let E=S?tu(M,S+_-m[0]):void 0;E!==void 0&&l.put(u.makeTranslation(E,-60+Math.sin(_*.012+b)*.6,M.z),b===0,M.rate<2.5)}),c.start();for(let M of o.berths())c.put(u.makeTranslation(M.x,-60-y+Math.sin(_*.01)*.3,a1),M.red,M.right);c.done();for(let M of[...l.all,...c.all])M.air.copy(o.horizon);return l.done(),a.object.position.y=-y,a.render(g,f(m)),{rise:y}}}}});function S1(n,e){let t=[],i=0,r=1,s=0,o=a=>{for(;i<a;i++)n[i]===`
`&&(r++,s=i+1)};for(;;){let a=i;for(;i<n.length;){let m=n[i];if(m===" "||m==="	"||m==="\r"||m===`
`)o(i+1);else if(m==="#"){let _=n.indexOf(`
`,i);o(_<0?n.length:_)}else break}let l=n.slice(a,i),c=r,u=i-s+1;if(i>=n.length)return t.push({kind:"eof",text:"",leading:l,line:c,col:u}),t;let h=n[i],d=i+1,f;if(WC(h)){for(;d<n.length&&E1(n[d]);)d++;f="ident"}else if(gu(h)||h==="-"&&gu(n[i+1]??"")){for(;d<n.length&&gu(n[d]);)d++;if(n[d]==="."&&gu(n[d+1]??""))for(d++;d<n.length&&gu(n[d]);)d++;f="number",(n[d]==="s"||n[d]==="t")&&!E1(n[d+1]??"")&&(d++,f="duration")}else if("{}(),".includes(h))f="punct";else throw new zs([{file:e,line:c,col:u,message:`unexpected character "${h}"`}]);t.push({kind:f,text:n.slice(i,d),leading:l,line:c,col:u}),o(d)}}function gl(n,e){let t="",i=3;for(let r of e){let s=XC(n,r);s<i&&(t=r,i=s)}return t?`, did you mean "${t}"?`:""}function XC(n,e){let t=Array.from({length:e.length+1},(i,r)=>r);for(let i=1;i<=n.length;i++){let r=[i];for(let s=1;s<=e.length;s++)r[s]=Math.min(t[s]+1,r[s-1]+1,t[s-1]+(n[i-1]===e[s-1]?0:1));t=r}return t[e.length]}var zs,WC,E1,gu,ep=Ye(()=>{"use strict";zs=class extends Error{diagnostics;constructor(e){super(e.map(t=>`${t.file}:${t.line}:${t.col}: ${t.message}`).join(`
`)),this.diagnostics=e}},WC=n=>/[A-Za-z_]/.test(n),E1=n=>/[A-Za-z0-9_]/.test(n),gu=n=>n>="0"&&n<="9"});function xl(n){return"text"in n}function T1(n,e){let t=S1(n,e),i=0,r=()=>t[i],s=(x,v)=>{throw new zs([{file:e,line:x.line,col:x.col,message:v}])},o=x=>x.kind==="eof"?"reached end of file":`found "${x.text}"`,a=x=>x.children.push(t[i++]),l=(x,v)=>{let y=r();(y.text!==v||y.kind==="eof")&&s(y,`expected "${v}" but ${o(y)}`),a(x)},c=[],u=(x,v,y)=>{let S=r();(v==="number"||v==="duration")&&S.kind==="ident"&&c.includes(S.text)?S.param=v:S.kind!==v&&s(S,`expected ${y} but ${o(S)}`),a(x)};function h(){let x={kind:"block",children:[]};for(l(x,"{");r().text!=="}"||r().kind==="eof";)r().kind==="eof"&&s(r(),'expected "}" but reached end of file'),x.children.push(_());return a(x),x}function d(){let x={kind:"vec",children:[]};return l(x,"("),u(x,"number","a number"),l(x,","),u(x,"number","a number"),r().text===","&&(a(x),u(x,"number","a number")),l(x,")"),x}function f(x,v){let y={kind:"args",children:[]};for(l(y,"(");r().kind==="ident"&&c.includes(r().text)?r().param="any":x.includes(r().kind)||s(r(),`expected ${v} but ${o(r())}`),a(y),r().text===",";)a(y);return l(y,")"),y}function m(x){for(l(x,"{"),x.children.push(h());r().text==="{";)x.children.push(h());l(x,"}")}function _(){let x=r();(x.kind!=="ident"||!M1.includes(x.text))&&s(x,`unknown statement "${x.text}"${gl(x.text,M1)}`);let v={kind:x.text,children:[]};switch(a(v),x.text){case"wait":r().text==="clear"||r().text==="blasted"?a(v):r().text==="hp"?(a(v),l(v,"below"),u(v,"number","a number")):r().text==="parts"?(a(v),l(v,"clear")):u(v,"duration",'a duration like 1.2s or 30t, "clear", "hp below <n>", "blasted" or "parts clear"');break;case"loop":v.children.push(h());break;case"repeat":u(v,"number","a count"),v.children.push(h());break;case"parallel":case"race":case"choose":m(v);break;case"fly":do v.children.push(d());while(r().text==="(");l(v,"speed"),u(v,"number","a speed");break;case"move":if(r().text==="through"){a(v),l(v,"player"),l(v,"speed"),u(v,"number","a speed");break}if(r().text==="to"?(a(v),r().text==="("?v.children.push(d()):(l(v,"player"),r().text==="x"?a(v):r().text==="y"&&(a(v),r().text==="within"&&(a(v),u(v,"number","a distance"))))):(l(v,"by"),v.children.push(d())),r().text==="speed"){a(v),u(v,"number","a speed");break}l(v,"over"),u(v,"duration","a duration");break;case"fire":r().text==="aimed"?a(v):(l(v,"at"),u(v,"number","an angle in degrees")),l(v,"speed"),u(v,"number","a speed");break;case"spawn":case"part":u(v,"ident","an enemy name"),r().text==="("&&v.children.push(f(["number","duration"],"a number or a duration")),l(v,"at"),x.text==="spawn"&&r().text==="self"&&a(v),v.children.push(d());break;case"armor":case"weapons":case"ground":r().text==="on"||r().text==="off"?a(v):l(v,"on");break;case"track":l(v,"player"),l(v,"from"),u(v,"number","an angle in degrees"),l(v,"to"),u(v,"number","an angle in degrees"),l(v,"over"),u(v,"duration","a duration");break;case"charge":case"beam":u(v,"duration","a duration");break;case"floor":u(v,"number","a height");break;case"blast":u(v,"number","a radius");break;case"scroll":u(v,"number","a speed");break;case"score":u(v,"number","a number");break;case"swing":u(v,"ident","a view"),l(v,"over"),u(v,"duration","a duration");break;case"view":u(v,"ident","a view");break;case"signal":u(v,"ident","a name for this moment");break;case"at":u(v,"duration","a duration"),v.children.push(r().text==="{"?h():_());break}return v}function g(x){for(l(x,"{");r().text!=="}";){let v=r();v.kind==="eof"&&s(v,'expected "}" but reached end of file'),YC.includes(v.text)||s(v,`unknown field "${v.text}"${gl(v.text,["hp","hitbox",...ug,"behaviour","on death"])}`);let y={kind:v.text==="on"?"death":v.text,children:[]};a(y),v.text==="hp"||v.text==="hitbox"?(u(y,"number","a number"),v.text==="hitbox"&&(r().kind==="number"||c.includes(r().text))&&u(y,"number","a number")):ug.includes(v.text)||(v.text==="on"&&l(y,"death"),y.children.push(h())),x.children.push(y)}a(x)}let p={kind:"file",children:[]};for(;r().kind!=="eof";){let x=r();x.text!=="enemy"&&x.text!=="stage"&&s(x,`unexpected "${x.text}"`);let v={kind:x.text,children:[]};if(a(v),u(v,"ident","a name"),x.text==="enemy")c=[],r().text==="("&&v.children.push(f(["ident"],"a name")),c=v.children.filter(y=>!xl(y)).flatMap(y=>y.children.filter(xl).filter(S=>S.kind==="ident").map(S=>S.text)),g(v),c=[];else{let y=h();v.children.push(y)}p.children.push(v)}return a(p),p}var M1,ug,YC,w1=Ye(()=>{"use strict";ep();ep();M1=["wait","loop","repeat","parallel","race","move","fire","spawn","score","swing","view","at","part","armor","scroll","ground","track","charge","beam","leave","blast","floor","weapons","fly","choose","signal","leg"],ug=["boss","harmless","credits","spare"],YC=["hp","hitbox",...ug,"behaviour","on"]});function hg(n,e){let t=T1(n,e),i=[],r=(z,$)=>i.push({file:e,line:z.line,col:z.col,message:$}),s=[],o=[],a=(z,...$)=>{for(let K of $)s.push(K),o.push(z)},l=Nn(t),c=l.filter(z=>z.kind==="enemy"),u=z=>Nn(z).filter($=>$.kind==="args").flatMap(vi).filter($=>$.kind==="ident").map($=>$.text),h=[],d=(z,$)=>({kind:z.kind,children:z.children.map(K=>{if(!xl(K))return d(K,$);let Y=K.param&&$.get(K.text);return Y?(K.param!=="any"&&Y.kind!==K.param&&r(Y,`${K.text} must be a ${K.param}, got ${Y.text}`),{...K,kind:Y.kind,text:Y.text,param:void 0,line:K.param==="any"?Y.line:K.line,col:K.param==="any"?Y.col:K.col}):K})}),f=c.map(z=>vi(z)[1].text);c.forEach((z,$)=>{f.indexOf(f[$])!==$&&r(vi(z)[1],`enemy "${f[$]}" defined twice`)});function m(z,$=1){let K=parseFloat(z.text),Y=z.text.endsWith("s")?K*60:K,le=Math.round(Y);return Math.abs(Y-le)>1e-9?(r(z,`duration ${z.text} is not a whole number of ticks (${+Y.toFixed(3)}t)`),1):(le<$&&r(z,$===1?"duration must be at least 1 tick":"duration must not be negative"),le)}function _(z,$,K){let Y=Number(z.text);return(!Number.isInteger(Y)||Y<$)&&r(z,`${K} must be a whole number \u2265 ${$}`),Y}function g(z){let $=bp.indexOf(z.text);return $<0&&r(z,`unknown view "${z.text}"${gl(z.text,bp)}`),Math.max($,0)}let p=c.filter(z=>!u(z).length);function x(z){let $=vi(z)[1],K=Nn(z).filter(Ee=>Ee.kind==="args").flatMap(vi).filter(Ee=>Ee.kind==="number"||Ee.kind==="duration"),Y=f.indexOf($.text);if(Y<0)return r($,`unknown enemy "${$.text}"${gl($.text,f)}`),0;let le=u(c[Y]);if(le.length!==K.length)return r($,`${$.text} needs ${le.length} arguments, got ${K.length}`),0;if(!le.length)return p.indexOf(c[Y]);let te=`${$.text}(${K.map(Ee=>Ee.text)})`,xe=h.findIndex(Ee=>Ee.key===te);return xe<0&&(xe=h.push({key:te,decl:d(c[Y],new Map(le.map((Ee,ie)=>[Ee,K[ie]])))})-1),p.length+xe}let v=z=>z[z.length-2].text==="speed"?-y(z[z.length-1]):m(z[z.length-1]);function y(z){let $=Math.round(Number(z.text)*65536/60);return $>0?$:(r(z,"speed must be more than 0"),1)}let S=z=>{let $=vi(z).filter(K=>K.kind==="number").map(K=>jC(Number(K.text)));return[$[0],$[1],$[2]??0]},M=[];function b(z){let $=M.indexOf(z.text);return $>=0?$:M.length===64?(r(z,`more than ${64} different signals`),0):M.push(z.text)-1}let E=-1,R="";function w(z,$,K){for(let Y of Nn(z))I(Y,$,K)}function I(z,$,K){let Y=vi(z),le=Y[0],te=le.line;if($!=="stage"&&qC.includes(z.kind))return r(le,`"${z.kind}" is only allowed in a stage`);if($!=="behaviour"&&ZC.includes(z.kind))return r(le,`"${z.kind}" is only allowed in behaviour`);if($==="death"&&!KC.includes(z.kind))return r(le,`"${z.kind}" is not allowed in "on death"`);if($==="stage"&&$C.includes(z.kind))return r(le,`"${z.kind}" is only allowed in an enemy`);switch(z.kind){case"wait":if(Y[1].text==="clear")a(te,fe.WAIT_CLEAR);else if(Y[1].text==="blasted"){if($!=="behaviour")return r(le,'"wait blasted" is only allowed in behaviour');a(te,fe.BLAST_RESET),a(te,fe.WAIT_BLAST)}else if(Y[1].text==="hp"||Y[1].text==="parts"){if($!=="behaviour")return r(le,`"wait ${Y[1].text}" is only allowed in behaviour`);Y[1].text==="hp"?a(te,fe.WAIT_HP,_(Y[3],1,"hp")):a(te,fe.WAIT_PARTS)}else a(te,fe.WAIT,m(Y[1]));return;case"loop":{let xe=s.length;w(Nn(z)[0],$,K),a(te,fe.JMP,xe);return}case"repeat":{if(K>=tp)return r(le,`repeat nested deeper than ${tp}`);a(te,fe.REP_INIT,K,_(Y[1],1,"repeat count"));let xe=s.length;w(Nn(z)[0],$,K+1),a(te,fe.REP_NEXT,K,xe);return}case"parallel":case"race":{let xe=Nn(z);a(te,z.kind==="race"?fe.RACE:fe.PAR,xe.length);let Ee=s.length;a(te,...xe.map(()=>0)),a(te,fe.JMP,0);let ie=s.length-1;xe.forEach((de,he)=>{s[Ee+he]=s.length,w(de,$,K),a(te,fe.END)}),s[ie]=s.length;return}case"move":Y[1].text==="through"?a(te,fe.MOVE_THROUGH,y(Y[4])):Y[1].text==="to"&&Nn(z).length?a(te,fe.MOVE_TO,...S(Nn(z)[0]),v(Y)):Y[4]?.text==="within"?a(te,fe.MOVE_PLAYER_Y_WITHIN,v(Y),_(Y[5],1,"within")*65536):Y[1].text==="to"?a(te,Y[3].text==="x"?fe.MOVE_PLAYER_X:Y[3].text==="y"?fe.MOVE_PLAYER_Y:fe.MOVE_PLAYER,v(Y)):a(te,fe.MOVE,...S(Nn(z)[0]),v(Y));return;case"fly":{let xe=y(Y[Y.length-1]),Ee=Nn(z).map(S);a(te,fe.MOVE_TO,...Ee[0],-xe);for(let ie=0;ie+1<Ee.length;ie++){let de=Ee[Math.max(0,ie-1)],he=Ee[ie],be=Ee[ie+1],ge=Ee[Math.min(Ee.length-1,ie+2)],je=Math.max(1,Math.round(Math.hypot(be[0]-he[0],be[1]-he[1],be[2]-he[2])/xe));for(let Be=0;Be<je;Be+=R1){let at=Math.min(je,Be+R1),rt=at/je,ut=[0,1,2].map(G=>Math.round(.5*(2*he[G]+(be[G]-de[G])*rt+(2*de[G]-5*he[G]+4*be[G]-ge[G])*rt*rt+(3*he[G]-de[G]-3*be[G]+ge[G])*rt**3)));a(te,fe.MOVE_TO,...ut,at-Be)}}return}case"choose":{let xe=Nn(z);a(te,fe.CHOOSE,xe.length);let Ee=s.length;a(te,...xe.map(()=>0));let ie=xe.map((de,he)=>(s[Ee+he]=s.length,w(de,$,K),a(te,fe.JMP,0),s.length-1));for(let de of ie)s[de]=s.length;return}case"fire":{let xe=Math.round(Number(Y[Y.length-1].text)*65536/60);Y[1].text==="aimed"?a(te,fe.FIRE_AIMED,xe):a(te,fe.FIRE_ANGLE,(Math.round(Number(Y[2].text)*1024/360)%1024+1024)%1024,xe);return}case"spawn":if(Y[3]?.text==="self"){if($==="stage")return r(Y[3],'"spawn at self" is only allowed in an enemy');a(te,fe.SPAWN_SELF,x(z),...S(Nn(z).at(-1)))}else a(te,fe.SPAWN,x(z),...S(Nn(z).at(-1)));return;case"part":a(te,fe.PART,x(z),...S(Nn(z).at(-1)));return;case"armor":a(te,fe.ARMOR,Y[1].text==="on"?1:0);return;case"track":{if(K>=tp)return r(le,`track nested deeper than ${tp} repeats`);let xe=Number(Y[3].text),Ee=Number(Y[5].text);if(xe<0||Ee>360||xe>=Ee)return r(Y[3],"track needs 0 \u2264 from < to \u2264 360");a(te,fe.REP_INIT,K,m(Y[7]));let ie=s.length;a(te,fe.TRACK,Math.round(xe*1024/360),Math.round(Ee*1024/360)),a(te,fe.WAIT,1),a(te,fe.REP_NEXT,K,ie);return}case"blast":a(te,fe.BLAST,_(Y[1],1,"blast radius"));return;case"leave":a(te,fe.LEAVE);return;case"charge":a(te,fe.CHARGE,m(Y[1]));return;case"beam":a(te,fe.BEAM,m(Y[1]));return;case"ground":a(te,fe.GROUND,Y[1].text==="on"?1:0);return;case"weapons":a(te,fe.WEAPONS,Y[1].text==="on"?1:0);return;case"leg":a(te,fe.LEG),E=-1;return;case"floor":a(te,fe.FLOOR,_(Y[1],1,"floor")*65536);return;case"scroll":if(Number(Y[1].text)<0)return r(Y[1],"scroll must not be negative");a(te,fe.SCROLL,Math.round(Number(Y[1].text)*65536/60));return;case"signal":a(te,fe.SIGNAL,b(Y[1]));return;case"score":a(te,fe.SCORE,_(Y[1],0,"score"));return;case"swing":a(te,fe.SWING,g(Y[1]),m(Y[3]));return;case"view":a(te,fe.SWING,g(Y[1]),0);return;case"at":{let xe=m(Y[1],0);xe<E?r(Y[1],`"at ${Y[1].text}" is earlier than the previous "at ${R}"`):(E=xe,R=Y[1].text),a(te,fe.WAIT_UNTIL,xe);let Ee=Nn(z)[0];Ee.kind==="block"?w(Ee,$,K):I(Ee,$,K);return}}}let B=[],V=[],D=[],W=[],k=[],C=[],N=z=>{V.push(vi(z)[1].text);let $=vi(z)[1],K=Nn(z),Y=de=>K.find(he=>he.kind===de);D.push(!!Y("boss")),W.push(!!Y("harmless")),k.push(!!Y("credits")),C.push(!!Y("spare"));let le=de=>{let he=Y(de);return he?_(vi(he)[1],1,de):(r($,`enemy "${$.text}" needs ${de}`),1)},te=(de,he)=>{let be=Y(de);if(!be)return-1;let ge=s.length;return w(Nn(be)[0],he,0),a(vi(be)[0].line,fe.END),ge},xe=le("hp"),Ee=le("hitbox"),ie=Y("hitbox")&&vi(Y("hitbox"))[2];ie&&(Ee|=_(ie,1,"hitbox")<<16),B.push(xe,Ee,te("behaviour","behaviour"),te("death","death"))},O=0,U=()=>{for(;O<h.length;O++){if(O>C1)return r(vi(h[O].decl)[1],`more than ${C1} different argument sets: does an enemy spawn itself with new values?`);N(h[O].decl)}};p.forEach(N),U();let F=l.filter(z=>z.kind==="stage"),Q=0;if(F.length===0?i.push({file:e,line:1,col:1,message:"file needs a stage"}):F.length>1?r(vi(F[1])[0],"only one stage per file"):(Q=s.length,w(Nn(F[0])[0],"stage",0),a(vi(F[0])[0].line,fe.END)),U(),i.length)throw new zs(i);let ue=z=>z.flatMap(($,K)=>$?[K]:[]),q=Int32Array.from(s),ee=Int32Array.from(B);return{file:e,code:q,enemies:ee,enemyNames:V,boss:D,harmless:W,credits:k,spare:C,signals:M,stagePc:Q,sourceMap:Int32Array.from(o),hash:wu(q,ee,[Q],ue(D),ue(W),...k.includes(!0)?[[-1],ue(k)]:[],...C.includes(!0)?[[-2],ue(C)]:[],[...M.join(" ")].map(z=>z.charCodeAt(0)))}}var qC,$C,KC,ZC,tp,R1,C1,vi,Nn,jC,I1=Ye(()=>{"use strict";w1();ep();yl();Gt();qC=["view","at","floor","weapons","leg"],$C=["move","fire","fly"],KC=["score","spawn","wait","signal"],ZC=["part","armor","ground","track","charge","beam","leave","blast"],tp=4,R1=6,C1=1e3,vi=n=>n.children.filter(xl),Nn=n=>n.children.filter(e=>!xl(e)),jC=n=>Math.round(n*65536)});function fg(n,e){let t=Object.values(n.music).filter(i=>(i.ring||i.via)&&xu(i).includes(e));return Math.max(0,...t.map(i=>1+ +(i.song===e)+ +(!!i.via&&(i.via.song??i.song)===e)))}function dg(n){return n.reduceRight((e,t)=>{let i=o=>{let a=o.search(/^stage /m);return{enemies:o.slice(0,a),stage:o.slice(a).trimEnd()}},r=i(t),s=i(e);return`${s.enemies}${r.enemies}${r.stage.slice(0,-1)}${s.stage.slice(s.stage.indexOf("{")+1)}
`})}async function JC(n,e){let t=await Promise.all(n.map(async i=>dg(await Promise.all(i.content.map(e)))));return dg(t.map((i,r)=>r?i.replace(/^(stage [^{]*\{)/m,`$1
  leg
  signal checkpoint
`):i))}async function np(n,e,t=!1){let i=t?[]:await Promise.all((n.shared??[]).map(e)),r=o=>[o,...i].join(`
`);if(n.legs)return hg(r(await JC(n.legs,e)),`${n.name}.sl`);let s=t?n.content.slice(-1):n.content;return hg(r(dg(await Promise.all(s.map(e)))),s[0].split("/").pop())}function ip(n,e){let t=oa(n,1),i=0;for(let r=0;r<7200;r++){if(t.step(0),Kt(t.state,n,e))return{ticks:r,distance:i};i+=t.state[24]/65536}throw new Error(`${n.file}: "signal ${e}" does not come`)}function Yo(n,e,t){return e.signals.reduce((i,r)=>t[r]&&yi(n,e,r)?t[r]:i,null)}function P1(n){let e=i=>[...new Set(Object.values(i.music).flatMap(xu))],t=e(n.legs?.[0]??n);return{first:t,later:e(n).filter(i=>!t.includes(i))}}var xu,pg,vu=Ye(()=>{"use strict";I1();Gt();Or();Gu();xu=n=>[...new Set([n.via?.song??n.song,n.song])];pg=(n,e)=>Object.values(n.music).flatMap(t=>[...t.via?[{song:t.song,...t.via}]:[],t]).filter(t=>t.song===e).map(t=>t.section)});async function Gs(n,e=[300,1e3,3e3]){for(let t of e)try{return await n()}catch{await new Promise(i=>setTimeout(i,t))}try{return await n()}catch(t){throw new _u(t instanceof Error?t.message:"a picture did not come",{cause:t})}}var _u,L1,rp,sp,Vs=Ye(()=>{"use strict";_u=class extends Error{};L1=(n,e,t)=>Gs(async()=>{let i=await fetch(n,t);if(!i.ok)throw new Error(`${n}: ${i.status}`);return e(i)}),rp=n=>L1(n,e=>e.arrayBuffer()),sp=n=>L1(`../${n}`,e=>e.text(),{cache:"no-store"})});var N1={};Tu(N1,{createFlight:()=>eI});var QC,eI,D1=Ye(()=>{"use strict";ct();Gt();vu();Vs();QC=3e3,eI=n=>async e=>{let[t,i]=await Promise.all([Promise.all(n.map(async c=>(await c.scene()).createScene(e))),Promise.all(n.map(async c=>ip(await np(c.stage,sp),c.stage.origin).distance))]),r=new Map;for(let c of t)for(let[u,h]of[...Object.entries(c.shapes),...Object.entries(c.characters)]){if(r.has(u)&&r.get(u)!==h)throw new Error(`two stages have a shape with the same name: ${u}`);r.set(u,h)}let s=n.map(()=>({moved:0,now:0})),o=0,a=(c,u)=>u-s[c].moved-(c?i[c]:0),l=(c,u)=>({moved:a(c,s[u].moved),now:s[u].now});return{object:new Ke().add(...t.map(c=>c.object)),shapes:Object.assign({},...t.map(c=>c.shapes)),characters:Object.assign({},...t.map(c=>c.characters)),tick(c){c.cur[29]!==o&&(s[o=c.cur[29]]={moved:c.from,now:c.cur[30]});let u=a(o,c.moved),h=t[o].tick({...c,from:a(o,c.from),moved:u});return{...h,births:h.births.map(d=>({...d,moved:d.moved-u+c.moved}))}},aside:(c,u)=>t[o].aside?.(c,u)??c,render(c,u,h){let d=o-1,f=_=>_?l(_,_):void 0;t.forEach((_,g)=>{_.object.visible=g===o||g===d&&u-s[o].now<QC});let m=t[o].render(c,u,a(o,h),{flown:h,came:f(o)});return t[d]?.object.visible&&t[d].render(c,u,a(d,h),{flown:h,came:f(d),left:l(d,o),sky:t[o].sky}),m}}}});Gu();Gt();Or();yl();zu();var Gx={lives:["Levens",3,1,9,1],shield:["Schild: treffers",1,0,5,1],shieldSeconds:["Schild: seconden tot weer vol",12,1,20,.5],safeSeconds:["Onkwetsbaar na leven kwijt (s)",2,.5,5,.5],extraLife:["Extra leven bij score",5e4,1e3,5e5,1e3],bombs:["Bommen",1,0,9,1],fullGun:["Vol wapen: extra schoten per s",12,0,40,1],powerUpGap:["Power-up uit zwerm: minste tijd ertussen (s)",20,0,120,5],powerUpPoints:["Power-up bij vol wapen: punten",500,0,5e3,100],maxMultiplier:["Multiplier: hoogste",8,1,20,1],hitsPerStep:["Multiplier: treffers per stap (\xD7 stand)",24,1,60,1],multiplierSeconds:["Multiplier: seconden tot stap terug",1.5,.5,10,.5],hitPoints:["Punten per treffer",10,0,100,1],phaseBonus:["Fasebonus",1e3,0,1e4,100],credits:["Credits per hele formatie",100,0,1e3,10],phaseSeconds:["Baasfase: langste duur (s)",35,5,180,5],chaseSeconds:["Achtervolging: langste duur (s)",45,5,180,5],fierce:["Baas feller bij hoogste multiplier (% sneller, 0 = uit)",0,0,100,10]},LS=Object.keys(Gx),Vx=Object.fromEntries(LS.map(n=>[n,Gx[n][1]]));var Vu=5,NS=30,DS=5,Bx=60,kx=5,Hx=3/8,OS=45,US=12,FS=.6,zx=3,aa=n=>structuredClone(n),kn=n=>n>>16,BS=(n,{fierce:e,maxMultiplier:t})=>e/100*Math.max(0,Math.min(1,(n/t-Hx)/(1-Hx)));function kS(n,e){for(let t=0;t<512;t++){let i=ke(t);if(!(!n[i+0]||!e.boss[n[i+2]]||n[i+23]||n[i+20]&1)){n[i+14]-n[i+13]>1&&n[i+13]++;for(let r=0;r<1024;r++){let s=Un(r);n[s+0]===1&&n[s+3]===t&&n[s+4]===n[i+1]&&n[s+2]-n[0]>1&&n[s+2]--}}}}function Wx(n,e,t){let i=oa(n,e),r=i.state,s=r.slice();r[9]=t.bombs;let o={score:0,credits:0,lives:t.lives,shield:t.shield,shieldWait:0,level:1,multiplier:1,fill:0,timer:0,extra:!1,pickups:[],phase:0,phaseTicks:0,timedOut:!1,gunTicks:0,haste:0,over:!1,overTicks:0,continues:0,distance:0,ended:!1},a={stage:n.hash,seed:e,settings:{...t},inputs:[]},l=[],c={swarms:[],clock:0,dropped:-1/0},u=new Set,h=0,d=0,f={state:r.slice(),rules:aa(o),memory:aa(c)},m=C=>{l.push(C)},_=()=>{o.fill=0,o.timer=Math.round(t.multiplierSeconds*60),o.multiplier>1&&(o.multiplier--,m({type:"step down"}))},g=()=>{o.shield=t.shield,o.shieldWait=0},p=[];function x(){for(let C=0;C<2048;C++){let N=en(C);!r[N+0]||r[N+1]!==2||s[N+0]&&s[N+2]+s[N+5]===r[N+2]&&s[N+3]+s[N+6]===r[N+3]||(p[C]=v(kn(r[N+2]),kn(r[N+3])))}}function v(C,N,O=!1){let U=1/0,F="";for(let Q=0;Q<512;Q++){let ue=ke(Q);if(!s[ue+0]||O&&n.boss[s[ue+2]])continue;let q=Math.hypot(kn(s[ue+4])-C,kn(s[ue+5])-N);q<U&&(U=q,F=n.enemyNames[s[ue+2]])}return F}function y(){let C=kn(r[3]),N=kn(r[4]);for(let O=0;O<2048;O++){let U=en(O);if(r[U+1]===2&&s[U+0]&&!r[U+0]&&Math.hypot(kn(r[U+2])-C,kn(r[U+3])-N)<=to+1)return{cause:"kogel",by:p[O]??""}}for(let O=0;O<512;O++){let U=ke(O),F=n.enemyNames[r[U+2]];if(!(!r[U+0]||n.harmless[r[U+2]])){if(r[U+23]<0)return{cause:"straal",by:F};if(Fl(kn(r[U+4])-C,kn(r[U+5])-N,kn(r[U+6]),n.enemies[r[U+2]*4+1],to))return{cause:"botsing",by:F}}}return{cause:"ontploffing",by:v(C,N,!0)}}function S(){let C=0,N=!1,O=r[9]<s[9];c.clock++;for(let U=0;U<512;U++){let F=ke(U),Q=s[F+0]===1,ue=r[F+0]===1,q=Q&&s[F+1]===r[F+1],ee=kn(r[F+4]),z=kn(r[F+5]);if(Q&&(!ue||!q)){let $=q?r[F+3]<=0:O,K=s[F+1];$&&!O&&!n.spare[s[F+2]]&&(C+=s[F+3]);for(let Y of c.swarms)if(Y.left.delete(K)){if($||(Y.broken=!0),Y.left.size||Y.broken||Y.size<DS)continue;n.credits[Y.kind]?(M(kn(s[F+4]),kn(s[F+5]),t.credits),Y.broken=!0):c.clock-c.dropped>=t.powerUpGap*60&&(M(kn(s[F+4]),kn(s[F+5])),Y.broken=!0,c.dropped=c.clock)}}else q&&!O&&!n.spare[r[F+2]]&&r[F+3]<s[F+3]&&(C+=s[F+3]-r[F+3]);if(ue){if(!q&&!n.boss[r[F+2]]&&!n.harmless[r[F+2]]){let $=c.swarms.find(K=>K.kind===r[F+2]&&c.clock-K.last<=Bx);$?($.left.add(r[F+1]),$.size++,$.last=c.clock):c.swarms.push({kind:r[F+2],left:new Set([r[F+1]]),size:1,last:c.clock,broken:!1})}!n.spare[r[F+2]]&&!(r[F+20]&1)&&ee>=0&&ee<=320&&z>=0&&z<=150&&Math.abs(kn(r[F+6]))<=bl&&(N=!0)}}return c.swarms=c.swarms.filter(U=>U.left.size||c.clock-U.last<=Bx),{landed:C,target:N}}function M(C,N,O=0){let U={id:++h,x:Math.max(60,Math.min(300,C)),y:Math.max(20,Math.min(130,N)),age:0,...O&&{credits:O}};o.pickups.push(U),m({type:"drop",x:U.x,y:U.y})}function b(){let C=r[3]/65536,N=r[4]/65536;o.pickups=o.pickups.filter(O=>{let U=C-O.x,F=N-O.y,Q=Math.sqrt(U*U+F*F);return O.age++,Q<=US?O.credits?(o.credits+=O.credits,m({type:"credits",x:O.x,y:O.y}),!1):(o.level<Vu?o.level++:o.score+=t.powerUpPoints*o.multiplier,u.add(O.id),m({type:"power-up",x:O.x,y:O.y}),!1):(Q<=OS?(O.x+=U/Q*zx,O.y+=F/Q*zx):O.x-=FS,O.x>-10)})}function E(C){let N=t.fullGun*(o.level-1)/(Vu-1);if(!(!(C&et.FIRE)||r[28]||!N)&&(o.gunTicks+=N,!(o.gunTicks<120))){o.gunTicks-=120;for(let O of[-kx,kx])$i(r,1,r[3],r[4]+O*65536,0,8*65536,0,0,0,0)}}function R(){for(let C=0;C<1024;C++){let N=Un(C),O=r[N+3],U=ke(O);if(r[N+0]!==1||O<0||n.code[r[N+1]]!==fe.WAIT_HP||!n.boss[r[U+2]]||r[U+1]!==r[N+4])continue;let F=n.code[r[N+1]+1];if(!(!r[U+0]||r[U+20]&1||r[U+3]<F)){if(++o.phaseTicks<w())return;r[U+3]=F-1,o.timedOut=!0}}}let w=()=>(s[24]?t.chaseSeconds:t.phaseSeconds)*60;function I(C){if(o.score+=(r[2]-s[2]+C*t.hitPoints)*o.multiplier,!yi(r,n,Ux))return!1;let N=o.timedOut?0:Math.round(t.phaseBonus*(1+Math.max(0,1-o.phaseTicks/w())))*o.multiplier;return o.score+=N,m({type:"phase",n:o.phase+1,bonus:N,ticks:o.phaseTicks}),o.phase++,o.phaseTicks=0,o.timedOut=!1,M(200,60),!0}function B(){let C=y();if(o.shield>0)return o.shield--,o.shieldWait=Math.round(t.shieldSeconds*60),_(),m({type:"shield lost",...C});if(o.lives--,o.multiplier=1,o.fill=0,o.timer=0,o.lives<=0)return o.over=!0,o.overTicks=0,m({type:"over",...C});V(),m({type:"life lost",...C})}function V(){g();for(let C=0;C<2048;C++)r[en(C)+1]===2&&(r[en(C)+0]=0);r[6]=Math.round(t.safeSeconds*60)}function D(){let{level:C}=o,N=o.continues+1,O=!1,U=r[8];r.set(f.state),Object.assign(o,aa(f.rules),{level:C,continues:N,extra:O,score:0,lives:t.lives,multiplier:1,fill:0,timer:0,over:!1,overTicks:0}),c=aa(f.memory),o.pickups=o.pickups.filter(F=>F.credits||!u.has(F.id)),r[9]=t.bombs,r[8]=U,V(),m({type:"continue"})}function W(C){l.length=0,o.ended||a.inputs.push(C);let N=(C&~d&et.FIRE)!==0;if(d=C,o.over)return++o.overTicks>NS&&N&&D(),r[19];(o.haste+=BS(o.multiplier,t))>=1&&(o.haste--,kS(r,n)),s.set(r);let O=i.step(C);O&&!o.ended&&(o.ended=!0,m({type:"end"})),o.distance+=r[24]/65536,o.shieldWait>0&&--o.shieldWait===0&&o.shield<t.shield&&(g(),m({type:"shield back"})),r[9]<s[9]&&_(),x();let{landed:U,target:F}=S(),Q=I(U);return U?(o.timer=Math.round(t.multiplierSeconds*60),o.fill+=U,o.multiplier>=t.maxMultiplier?o.fill=0:o.fill>=t.hitsPerStep*o.multiplier&&(o.multiplier++,o.fill=0,m({type:"step up"}))):F&&o.multiplier+o.fill>1&&--o.timer<=0&&_(),b(),E(C),R(),!o.extra&&o.score>=t.extraLife&&(o.extra=!0,o.lives++,m({type:"extra life"})),(Q||yi(r,n,Fx))&&(f={state:r.slice(),rules:aa(o),memory:aa(c)},m({type:"checkpoint"})),r[5]>s[5]&&!o.ended&&B(),O}function k(){let C=2166136261;for(let N of i.hash()+JSON.stringify([o,c.swarms.map(O=>[O.kind,[...O.left],O.size,O.broken])]))C=Math.imul(C^N.charCodeAt(0),16777619)>>>0;return C.toString(16).padStart(8,"0")}return{state:r,rules:o,happened:l,run:a,step:W,hash:k}}function la(n,e){let t={};for(let i of e)for(let[r,s]of Object.entries(i)){if(r in t&&JSON.stringify(t[r])!==JSON.stringify(s))throw new Error(`two stages use the ${n} "${r}" for something else`);t[r]=s}return t}var Xx=(n,e,t)=>({name:n,title:e,legs:t,content:t.flatMap(i=>i.content),shared:[...new Set(t.flatMap(i=>i.shared??[]))],replay:`replays/${n}.json`,origin:t[0].origin,parts:t.flatMap(i=>i.parts),looks:la("look",t.map(i=>i.looks)),music:la("music",t.map(i=>i.music)),radio:la("line",t.map(i=>i.radio)),hints:la("hint",t.map(i=>i.hints??{})),sounds:la("sounds",t.map(i=>i.sounds)),noises:la("noise",t.map(i=>i.noises)),moments:[]});var Wu={laugh:{level:.9,tell:!0,middle:!0,own:!0}};qu();var Ur=n=>({model:"mine",explosion:"small",blast:n,dives:!0,sound:{charge:"mine-blink",blast:"boom-mine",died:"boom-drone",splash:"splash"}}),Yx={model:"rocket",explosion:"small",trail:"flame",whoosh:!0,sound:{launched:"rocket-launch",died:"boom-drone"}},Kp={model:"mine",explosion:"small",dives:!0,sound:{splash:"splash",died:"boom-drone"}},Zp=n=>({model:n,explosion:"none",sound:{hit:"hit-metal",splash:"splash"}}),kl={who:"DROID COMMANDER",portrait:"radio-commander.webp",breaksIn:!0},qx={song:"s1-3-bay-a",section:"calm",quantize:"pattern",ring:1,via:{section:"to_calm"}},$x={name:"bay",title:"Baai",content:["stages/bay/harbour.sl","stages/bay/approach.sl","../p1/content/boss-commander.sl"],shared:[Xu],replay:"replays/bay-approach.json",origin:"under_bridge",parts:["haven","haven: tweede helft","aanvliegen","fase 1","fase 2","fase 3","achtervolging","ontsnapping"],skips:2,looks:{...Yu,quadcopter:{model:"quadcopter",explosion:"big",trail:"smoke",struck:[10,5],sound:{hit:"hit-metal",charge:"mine-blink",died:"boom-machine"}},boss_commander:{model:"commander",explosion:"big",trail:"smoke",splash:46,struck:[15,7],sound:{hit:"hit-metal",charge:"dash-warning",splash:"splash"}},rocket:Yx,aimed_rocket:{...Yx,model:"aimed_rocket"},search_mine:Ur(18),field_mine:{...Ur(16),narrow:!0},stomp_mine:Ur(12),air_mine:Ur(18),corridor_mine:{...Ur(14),narrow:!0},cross_mine:Ur(8),turned_mine:Ur(8),jump_mine:Ur(8),dropped_mine:Ur(16),falling_mine:Kp,field_column:Kp,stomp_column:Kp,debris:{...Zp("debris"),trail:"dust",splash:26},boat:{...Zp("adrift"),wake:[58,13.6],trail:"fire"},crane:Zp("crane")},music:{harbour:{song:"s1-2-ocean-to-bay",section:"bay",quantize:"pattern",ring:1},bridge_in_sight:qx,under_bridge:{song:"commander-bridge-a",section:"boss",quantize:"pattern",ring:1,via:{song:"s1-3-bay-a",section:"transition"}},bridge_falls:{song:"s1-3-bay-a",section:"combat2",quantize:"pattern",ring:1},to_the_tower:qx},radio:{hello:{text:"We control your army now. Give up.",seconds:3.5,...kl},no_more_games:{text:"Fine. No more games.",seconds:3,...kl},bridge_groans:{text:"Mind the bridge.",seconds:3,...kl},bridge_falls:{text:"You cannot stop all of us!",seconds:3,...kl},to_the_tower:{text:"The tower is mine. Come and get me.",seconds:4,...kl}},sounds:{laughs:["laugh"],bridge_groans:["bridge-groan"],bridge_falls:["bridge-crash"]},noises:{...Wu,"bridge-groan":{level:.7,tell:!0},"bridge-crash":{level:1,tell:!0}},moments:[["harbour",60,1400],["harbour, full",1440,3e3],["mine swarms",3120,3720],["to the bridge",3720,4220],["rockets",4500,4800],["mine field",5520,5840],["collapse",7740,8040],["chase",8160,9400],["corridor",9400,9540],["dive",9540,10220]]};var ca={who:"???",portrait:""};var jp="s1-1-carrier-to-ocean",$u=n=>({model:n,explosion:"small",sound:{died:"boom-drone",hit:"hit-metal",charge:"mine-blink",shot:"enemy-shot"}}),Fr=n=>({model:n,explosion:"none"}),Ku={who:"HELI",portrait:"radio-heli.webp"},HS={who:"DECK",portrait:"radio-deck.webp"},Kx={who:"SHIP",portrait:"radio-ship.webp"},Zx={name:"carrier",title:"Vliegdekschip",content:["stages/carrier/launch.sl"],replay:"replays/carrier.json",origin:"launch",parts:["schietschijven","bevriende drones","verraad"],looks:{target:{model:"target",explosion:"small",sound:{hit:"hit-metal",died:"boom-drone"}},chopper:{...Fr("chopper"),struck:[0,9]},stolen_chopper:Fr("stolen"),pilot:{...Fr("parachute"),splash:10},commander_visit:{...Fr("commander"),sound:{charge:"dash-warning"}},takeover_ball:{...Fr("takeover_ball"),sound:{}},gunship:{model:"gunship",explosion:"big",trail:"smoke",struck:[16,6],sound:{hit:"hit-metal",charge:"mine-blink",died:"boom-machine"}},gunship_muzzle:{model:null,explosion:"none"},falling_chopper:{...Fr("falling"),splash:40,sound:{splash:"splash"}},friendly_drone:{...Fr("friendly"),sound:{hit:"hit-metal",died:"powerup"}},tagged_drone:Fr("friendly"),turning_drone:{...Fr("friendly"),sound:{hit:"hit-metal",died:"powerup"}},turned:$u("turning"),traitor:$u("hostile"),scout:$u("hostile"),diver:$u("hostile"),missile:{model:"missile",explosion:"small",trail:"flame",whoosh:!0,sound:{launched:"rocket-launch",died:"boom-drone"}}},music:{launch:{song:jp,section:"calm",quantize:"beat"},takeover:{song:jp,section:"transition",quantize:"pattern",ring:1},waves:{song:jp,section:"step1",quantize:"pattern",ring:1}},radio:{rookie:{...HS,text:"Try not to scratch it, rookie.",seconds:2.5,high:!0},targets:{...Ku,text:"Morning. Three on the wire. Show me.",seconds:3},keep_hitting:{...Ku,text:"Keep hitting them. It adds up.",seconds:3},drones:{...Ku,text:"Those drones are ours. Tag them, they don't mind.",seconds:3.5},chopper_hit:{...Ku,text:"It won't listen to me! Out! Get out!",seconds:2},pull_up:{...ca,text:"Pull up. Now.",seconds:2},panic:{...Kx,text:"We lost the drones! All of them! They are firing on the d-",seconds:3},silence:{...Kx,portrait:"",text:". . .",seconds:2.5}},hints:{steer:"move",targets:"fire"},sounds:{catapult:["catapult"],betrayal:["radio-on"],chopper_hit:["boom-machine"],laughs:["laugh"],chopper_back:["dash-warning"]},noises:Wu,moments:[["launch",60,459],["targets",459,1239],["drones",1239,1649],["betrayal",1649,1899],["attack",1899,2609],["chopper",2609,3029]]};qu();var io="s1-2-ocean-to-bay",jx={name:"ocean",title:"Oceaan",content:["stages/ocean/open-sea.sl"],shared:[Xu],replay:"replays/ocean.json",origin:"open_water",parts:["formaties","patrouilleboten","onderzee\xEBrs","alles door elkaar","droneschip","naar de baai"],looks:{...Yu,scout_loop:mr,scout_fall:mr,scout_rise:mr,scout_dash:mr,called_scout:mr,scout_power:mr,scout_glide:mr,scout_ring:mr,drone_ship:{model:"drone_ship",wake:[99,24],explosion:"none",splash:80,struck:[0,1],blast:9,sound:{hit:"hit-metal",splash:"splash",blast:"boom-part"}},ship_tower:{model:null,explosion:"none"},ship_muzzle:{model:null,explosion:"none"},ship_shell:{model:null,explosion:"none"},ship_gun:{model:"ship_gun",explosion:"big",trail:"smoke",struck:[17,6],sound:{hit:"hit-metal",charge:"mine-blink",died:"boom-part"}},ship_radar:{model:"ship_radar",explosion:"big",trail:"smoke",struck:[13,5],sound:{hit:"hit-metal",charge:"radio-on",died:"boom-part"}}},music:{open_water:{song:io,section:"combat",quantize:"pattern",ring:1},boats:{song:io,section:"step1",quantize:"pattern",ring:1},under_water:{song:io,section:"step2",quantize:"pattern",ring:1},mixed:{song:io,section:"step3",quantize:"pattern",ring:1},big_one:{song:io,section:"step4",quantize:"pattern",ring:1},bay_ahead:{song:io,section:"calm",quantize:"pattern",ring:1},bay_near:{song:io,section:"bay",quantize:"pattern",ring:1}},radio:{open_water:{...ca,text:"You are not alone. Keep flying, head for the bay.",seconds:3.5},under_water:{...ca,text:"See a dark spot in the water? Move.",seconds:3},big_one:{...ca,text:"Right under you! Take out its radar.",seconds:3.5}},sounds:{big_one:["dash-warning"],ship_sinks:["boom-part"]},noises:{},moments:[["formations",60,1100],["boats",1160,2100],["subs",2160,3100],["mixed",3180,4200],["drone ship",4260,5100],["quiet",5160,6600]]};var U1={carrier:{stage:Zx,scene:()=>Promise.resolve().then(()=>(vb(),xb))},ocean:{stage:jx,scene:()=>Promise.resolve().then(()=>(Xb(),Wb))},bay:{stage:$x,scene:()=>Promise.resolve().then(()=>(b1(),y1))}},O1=Object.values(U1),F1={flight:{stage:Xx("flight","E\xE9n vlucht",O1.map(n=>n.stage)),scene:async()=>({createScene:(await Promise.resolve().then(()=>(D1(),N1))).createFlight(O1)})},...U1};Vs();Gu();Rl();Sp();Gt();var op="p1-3",B1=600,as=class extends Error{};function mg(n){let e=n;if(typeof e!="object"||e===null)throw new as("Replay must be a JSON object.");if(typeof e.engine!="string"||typeof e.contentHash!="string")throw new as("Replay needs engine and contentHash strings.");if(!Number.isInteger(e.seed))throw new as("Replay field seed must be an integer.");if(!Array.isArray(e.inputs)||!Array.isArray(e.hashes))throw new as("Replay needs inputs and hashes arrays.");let t=e.inputs.findIndex(i=>!Number.isInteger(i)||i<0||i>1023);if(t!==-1)throw new as(`Replay input at tick ${t} must be an integer from 0 to 1023.`);return e}async function k1(n,e,t,i){if(n.engine!==op||n.contentHash!==e.hash)throw new as(`Replay was made with engine ${n.engine} / content ${n.contentHash}; this build is engine ${op} / content ${e.hash}. Re-record the replay.`);let r=await t(e,n.seed),s=new Map(n.hashes);for(let o=0;o<n.inputs.length;o++){r.step(n.inputs[o]),i?.(o+1,r);let a=s.get(o+1);if(a!==void 0&&a!==r.hash())throw new as(`diverged at tick ${o+1}`)}return{hash:r.hash(),ticks:n.inputs.length}}Gt();var ap=1e3/60,tI=3,nI=["side","behind","top","front"];async function H1(n){let{ir:e,view:t,canvas:i,hud:r,params:s,create:o=oa}=n,a=new Int32Array(49312);s.has("replay")?await l():await c();async function l(){let u=mg(await(await fetch(s.get("replay"))).json()),h=new Set((s.get("shots")??"").split(",").filter(Boolean).map(Number)),d=[],f=!0,m=await k1(u,e,o,(_,g)=>{f&&a.set(g.state),f=!1,t.tick?.(a,g.state),a.set(g.state),h.has(_)&&(t.render(g.state,g.state,0),d.push({tick:_,png:i.toDataURL("image/png")}))});window.__result={...m,shots:d}}async function c(){let u=s.has("live")?mg(await(await fetch(s.get("live"))).json()):null,h=u?.seed??tI,d=o(e,h),f=await n.startAudio?.()??null,m=Number(s.get("bench")??0),_=[],g=[],p=[],x=0;try{new PerformanceObserver(ee=>x+=ee.getEntries().length).observe({type:"longtask"})}catch{}let v=0,y=0,S=!1,M=m?` \xB7 bench running ${m} s\u2026`:"",b=[],E=[],R=new Set,w=0,I=[],B=0,V=0,D=performance.now(),W=0,k=0;addEventListener("keydown",ee=>{n.debugViews&&ee.key>="1"&&ee.key<="4"&&(w=Number(ee.key)),ee.key==="Enter"&&C(),ee.key==="F9"&&N(),R.add(ee.code),(ee.code.startsWith("Arrow")||ee.code==="Space")&&ee.preventDefault()}),addEventListener("keyup",ee=>R.delete(ee.code)),addEventListener("blur",()=>R.clear());function C(){u||(h=(Date.now()&16777215)+1),d=o(e,h),t.reset?.(),b=[],E=[],W=k=0}function N(){let ee={engine:op,contentHash:e.hash,file:e.file,seed:h,inputs:b,hashes:[...E,[b.length,d.hash()]]},z=document.createElement("a");z.href=URL.createObjectURL(new Blob([JSON.stringify(ee)],{type:"application/json"})),z.download=`greybox-${Date.now()}.json`,z.click()}function O(){let ee=(...K)=>K.some(Y=>R.has(Y)),z=n.device?.bits(d.state)??0;ee("ArrowUp","KeyW")&&(z|=et.UP),ee("ArrowDown","KeyS")&&(z|=et.DOWN),ee("ArrowLeft","KeyA")&&(z|=et.LEFT),ee("ArrowRight","KeyD")&&(z|=et.RIGHT),ee("KeyZ","Space")&&(z|=et.FIRE),ee("KeyX")&&(z|=et.SWITCH),ee("KeyC")&&(z|=et.BOMB);let $=navigator.getGamepads?.().find(K=>K);if($){let[K=0,Y=0]=$.axes,le=te=>$.buttons[te]?.pressed;(Y<-.3||le(12))&&(z|=et.UP),(Y>.3||le(13))&&(z|=et.DOWN),(K<-.3||le(14))&&(z|=et.LEFT),(K>.3||le(15))&&(z|=et.RIGHT),le(0)&&(z|=et.FIRE),le(2)&&(z|=et.SWITCH),le(1)&&(z|=et.BOMB)}return w&&(z|=w<<Au),w=0,z}function U(){a.set(d.state);let ee=u?u.inputs[b.length]??0:O();b.push(ee);let z=performance.now();d.step(ee),I.push(performance.now()-z),I.length>60&&I.shift(),b.length%B1===0&&E.push([b.length,d.hash()]),t.tick?.(a,d.state),f?.tick(d.state,a)}let F=0,Q=performance.now();function ue(ee){if(n.device?.paused()){Q=ee,requestAnimationFrame(ue);return}let z=ee-Q;z>25&&z<1e3&&b.length>60&&(W++,k=Math.max(k,z));let $=performance.now(),K=f?.music?.mainThreadMs??0;F+=Math.min(ee-Q,250),Q=ee;let Y=0;for(;F>=ap&&Y<2;)U(),F-=ap,Y++;F>=ap&&(F=0),t.render(a,d.state,F/ap),m&&!S&&q(ee,performance.now()-$,(f?.music?.mainThreadMs??0)-K),B++,ee-D>=1e3&&(V=B,B=0,D=ee);let le=d.state,te=I.reduce((Ee,ie)=>Ee+ie,0)/(I.length||1),xe=le[19]===2?` \xB7 ERROR ${vx(e,le)}`:le[19]===1?" \xB7 STAGE END (Enter)":"";r.textContent=[`score ${le[2]}`,`hits ${le[5]}`,`bombs ${le[9]}`,`secondary ${le[8]?"homing":"spread"}`,`view ${nI[le[11]]}`,`t ${(le[0]/60).toFixed(1)} s`,`${V} fps`,`hitches ${W}${W?` (worst ${k.toFixed(0)} ms)`:""}`,`sim ${te.toFixed(3)} / ${Math.max(0,...I).toFixed(3)} ms`].join(" \xB7 ")+xe+M+(f&&f.ctx.state!=="running"?" \xB7 press a key for sound":""),requestAnimationFrame(ue)}requestAnimationFrame(ue);function q(ee,z,$){if(y?_.push(ee-v):y=ee,v=ee,g.push(z),p.push($),ee-y<m*1e3)return;S=!0;let K=(le,te)=>[...le].sort((xe,Ee)=>xe-Ee)[Math.min(le.length-1,Math.floor(le.length*te))],Y={music:!!f,frames:_.length,frameP50:K(_,.5),frameP99:K(_,.99),over17_5:_.filter(le=>le>17.5).length,workP99:K(g,.99),musicP99:K(p,.99),musicMax:Math.max(...p),longTasks:x,audioState:f?.ctx.state??"off",ticks:d.state[0],cues:f?.cues??[],landed:f?.music?.debug.landed??[]};window.__bench=Y,r.dataset.bench=JSON.stringify(Y),M=` \xB7 BENCH ${Y.music?"music on":"music off"}: frame p99 ${Y.frameP99.toFixed(1)} ms, >17.5 ms ${Y.over17_5}/${Y.frames}, work p99 ${Y.workP99.toFixed(2)} ms, music p99 ${Y.musicP99.toFixed(2)} ms, long tasks ${Y.longTasks}`,document.title="bench done"}}}Gt();No();vu();function z1(){let n=new Map;return{add(e,t){n.set(e,t),e.onended=()=>n.delete(e)},get busy(){return[...n.values()].filter(Boolean).length},stop(){for(let e of[...n.keys()])e.stop();n.clear()}}}function G1(n,e,t){let i,r=new Promise((s,o)=>{i=setTimeout(()=>o(new Error(`no answer in ${e} ms`)),e)});return Promise.race([Promise.resolve().then(n),r]).catch(s=>(t(s),null)).finally(()=>clearTimeout(i))}ct();Vs();ct();Tn();vn();var yu=.41;function V1(n,e){n.colorSpace=qt,n.anisotropy=8;let t={map:{value:n},air:{value:$n.clone()},clock:Pt().clock},i=new pc(yu/2,1-yu,8,24).rotateZ(Math.PI/2),r=i.attributes.position;for(let u=0;u<r.count;u++)i.attributes.uv.setXY(u,r.getX(u)+.5,r.getY(u)/yu+.5);let s={uniforms:t,depthTest:!1,transparent:!0},o=`${wr} varying vec2 at; varying vec3 vN; varying float vH;
    void main() { at = PLACE; vN = mat3(modelMatrix * instanceMatrix) * normal; vec4 p = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vH = haze(-p.z); gl_Position = projectionMatrix * p; }`,a=new It(i,new Pe({...s,defines:{PLACE:"uv"},vertexShader:o,fragmentShader:`uniform sampler2D map; uniform vec3 air; varying vec2 at; varying vec3 vN; varying float vH;
      void main() {
        vec3 c = texture2D(map, at).rgb, n = normalize(vN); float glass = smoothstep(0.05, 0.3, c.g - max(c.r, c.b));
        c *= mix(0.85 + 0.35 * smoothstep(-0.5, 0.9, n.y), 1.12, glass);
        gl_FragColor = vec4(mix(c, air, vH), 1.0);
      }`}),e),l=new It(new ot(2.7,2.15),new Pe({...s,depthWrite:!1,defines:{PLACE:"position.xy"},vertexShader:o,blending:qn,blendSrc:ni,blendDst:pi,fragmentShader:`uniform float clock; varying vec2 at; varying float vH;
      void main() {
        float d = length(vec2(max(abs(at.x) - ${((1-yu)/2).toFixed(3)}, 0.0), at.y)) - ${(yu/2).toFixed(3)}, a = max(0.0, 1.0 - max(d, 0.0) / 0.84);
        a = a * a * (0.72 + 0.28 * sin(clock * 6.0)) * (1.0 - vH);
        gl_FragColor = vec4(mix(vec3(0.16, 1.0, 0.36), vec3(0.8, 1.0, 0.84), a * a * 0.8) * a, a * 0.75);
      }`}),e);for(let u of[a,l])u.frustumCulled=!1,u.count=0;l.renderOrder=8,a.renderOrder=9;let c=0;return{object:new Ke().add(l,a),start(){c=0},put(u){c!==e&&(a.setMatrixAt(c,u),l.setMatrixAt(c++,u))},done(){for(let u of[a,l])u.count=c,u.instanceMatrix.needsUpdate=!0}}}Gt();function gg(n,e){let t=document.createElement("canvas");return t.width=t.height=n,e(t.getContext("2d"),n),new hc(t)}var W1=(n,e,t,i=Ls)=>new ze(new ot(e,t),new ti({map:n,transparent:!0,depthWrite:!1,depthTest:!1,blending:i}));async function X1(n){let e=gg(256,(m,_)=>{let g=m.createRadialGradient(_/2,_/2,_*.2,_/2,_/2,_*.49);g.addColorStop(0,"#ffffff00"),g.addColorStop(.7,"#7fe7ff30"),g.addColorStop(.9,"#7fe7ffb0"),g.addColorStop(.95,"#ffffffff"),g.addColorStop(1,"#7fe7ff00"),m.fillStyle=g,m.fillRect(0,0,_,_)}),t=new ze(new Yn(1,48,32),new Pe({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{map:{value:e},opacity:{value:1}},vertexShader:"varying vec3 p, eye; void main() { p = position; eye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D map; uniform float opacity; varying vec3 p, eye; void main() {
      float d = dot(normalize(p), normalize(eye - p)); vec4 c = texture2D(map, vec2(0.5 + 0.49 * sqrt(max(0.0, 1.0 - d * d)), 0.5)); gl_FragColor = vec4(c.rgb, c.a * opacity); }`})),i=gg(128,(m,_)=>{m.lineWidth=9,m.strokeStyle="#0c3420",m.fillStyle="#c9f7d6",m.beginPath(),m.arc(_/2,_/2,_/2-10,0,7),m.fill(),m.stroke(),m.strokeStyle="#2fbf62",m.lineWidth=7,m.beginPath(),m.arc(_/2,_/2,_/2-24,0,7),m.stroke(),m.fillStyle="#0c3420",m.font="bold 62px ui-monospace, Menlo, monospace",m.textAlign="center",m.textBaseline="middle",m.fillText("C",_/2,_/2+4)}),r=gg(128,(m,_)=>{let g=m.createRadialGradient(_/2,_/2,0,_/2,_/2,_/2);g.addColorStop(0,"#d8ffe4ff"),g.addColorStop(1,"#d8ffe400"),m.fillStyle=g,m.fillRect(0,0,_,_)}),s=Array.from({length:8},()=>{let m=new Ke,_=W1(r,34,34),g=W1(i,13,13);return _.renderOrder=8,g.renderOrder=9,m.add(_,g),m.visible=!1,n.add(m),m}),o=V1(await Gs(()=>new Jr().loadAsync("../art/capsule.webp")),8),a=new Le,l=new L().setScalar(17),c=new L,u=new ei,h=new L(0,0,1);t.renderOrder=10,n.add(t,o.object);let d=m=>m/65536,f=0;return{flash(){f=1},tick(){f*=.9},render(m,_,g,p){let x=y=>d(m[y])+(d(_[y])-d(m[y]))*g,v=_[0]+g;t.visible=!p.over&&(p.shield>0||f>.05),t.position.set(x(3)-160,90-x(4)+.8,0),t.scale.set(20,13.5,20).multiplyScalar(1+f*.35),t.material.uniforms.opacity.value=Math.min(1,(p.shield>0?.5+.08*Math.sin(v*.1):0)+f),o.start(),s.forEach((y,S)=>{let M=p.pickups[S];y.visible=!!M?.credits,M&&(y.position.set(M.x-160,90-M.y+1.5*Math.sin(M.age*.08),12),M.credits?y.children[0].scale.setScalar(1+.2*Math.sin(M.age*.15)):o.put(a.compose(c.copy(y.position),u.setFromAxisAngle(h,.14*Math.sin(M.age*.05)),l)))}),o.done()}}}Vs();Gt();Vs();var $t=96,iI=3,rI=20,sI=14,oI=210,Y1=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),xg=(()=>{let n=[[4,20,11],[24,104,58],[72,214,130],[168,255,200],[226,255,236]],e=new Uint8ClampedArray(256*3);for(let t=0;t<256;t++){let i=t/255*(n.length-1),r=Math.min(n.length-2,Math.floor(i));for(let s=0;s<3;s++)e[t*3+s]=n[r][s]+(n[r+1][s]-n[r][s])*(i-r)}return e})();function aI(n){let e=document.createElement("canvas"),t=document.createElement("canvas"),i=h=>{let d=t.getContext("2d",{willReadFrequently:!0});return h&&(e.width=e.height=12,e.getContext("2d").drawImage(n,0,0,12,12)),d.drawImage(h?e:n,0,0,$t,$t),d.getImageData(0,0,$t,$t).data};t.width=t.height=$t;let r=i(!1).slice(),s=i(!0),o=new Float32Array($t*$t),a=new Float32Array($t*$t),l=(h,d)=>(h[d*4]*.35+h[d*4+1]*.5+h[d*4+2]*.15)/255,c=1,u=0;for(let h=0;h<$t*$t;h++)o[h]=l(r,h),c=Math.min(c,o[h]),u=Math.max(u,o[h]);for(let h=0;h<$t*$t;h++)o[h]=((o[h]-c)/(u-c||1))**1.5*.8+l(s,h)*.2,a[h]=Math.max(0,Math.min(1,(r[h*4]-1.2*Math.max(r[h*4+1],r[h*4+2]))/60));return{light:o,red:a}}function q1(n){n.width=n.height=$t;let e=n.getContext("2d"),t=e.createImageData($t,$t),i=new Map,r=null,s=!1,o=!1,a=1,l=()=>(a=a*1103515245+12345&2147483647)/2147483647;function c(u,h){let d=r?i.get(r):void 0,f=!!Y1?.matches,m=f?0:Math.max(0,1-u/rI),_=f?0:Math.max(0,1-h/sI),g=s&&!f&&u%74<9?.4:0,p=d?Math.min(.9,.05+(s?.17:0)+g+m*.85):1,x=f?-99:u%oI/60*($t+24)-12,v=1+(m&&u%6<3?.35:0)+_*.8,y=Math.max(.012,(1-_)**2);for(let S=0;S<$t;S++){let M=(S-$t/2)/y+$t/2,b=Math.floor(M),E=Math.max(0,1-Math.abs(S-x)/7),R=Math.round(E*5+((g||m>.3)&&l()<.25?(l()-.5)*22:0));for(let w=0;w<$t;w++){let I=(S*$t+w)*4,B=b*$t+Math.max(0,Math.min($t-1,w+R)),V=b>=0&&b<$t,D=l(),W=d&&V?d.light[B]:0,k=V?(W*(1-p)+D*p*(d?.75:.62)+E*.16)*v:0,C=Math.max(0,Math.min(255,Math.round(k*255)))*3,N=d&&s&&V?d.red[B]*(1-p*.6):0;t.data[I]=xg[C]*(1-N)+255*N,t.data[I+1]=xg[C+1]*(1-N)+46*N,t.data[I+2]=xg[C+2]*(1-N)+38*N,t.data[I+3]=255}}e.putImageData(t,0,0)}return{prepare(u){Gs(async()=>{let h=new Image;return h.src=`../art/${u}`,await h.decode(),h}).then(h=>{i.set(u,aI(h)),o=!1},()=>{})},show(u,h=!1){r=u||null,s=h,o=!1},tick(u,h){(Y1?.matches?o:u%iI)||(o=!0,c(u,h))}}}Gt();Gt();zu();var qo=Bu/65536,lp=24*qo,lI=2;function $1(){let n=new Map,e={x:0,y:0},t=new Map,i=0,r=[0,0],s=!1,o=()=>{e.x=e.y=0,i&=~(et.LEFT|et.RIGHT|et.UP|et.DOWN)};return{down(a,l,c){n.size||(s=!0,o()),n.set(a,{x:l,y:c})},move(a,l,c,u){let h=n.get(a);h&&(n.keys().next().value===a&&(e.x=Math.max(-lp,Math.min(lp,e.x+(l-h.x)*u)),e.y=Math.max(-lp,Math.min(lp,e.y+(c-h.y)*u))),Object.assign(h,{x:l,y:c}))},up(a){n.keys().next().value===a&&o(),n.delete(a)},tap(a){t.set(a,Math.min(lI,(t.get(a)??0)+1))},release(){n.clear(),t.clear(),o(),s=!1},bits(a){let l=a[3]-r[0],c=a[4]-r[1],u=Math.sign(l*a[15]+c*a[16]),h=Math.sign(l*a[17]+c*a[18]);r=[a[3],a[4]];let d={x:i&et.RIGHT?1:i&et.LEFT?-1:0,y:i&et.DOWN?1:i&et.UP?-1:0};d.x&&(e.x=u===d.x?e.x-d.x*qo:0),d.y&&(e.y=-h===d.y?e.y-d.y*qo:0);let f=0;e.x>=qo?f|=et.RIGHT:e.x<=-qo&&(f|=et.LEFT),e.y>=qo?f|=et.DOWN:e.y<=-qo&&(f|=et.UP),s&&i&et.FIRE||(n.size||s)&&(f|=et.FIRE,s=!1);for(let[m,_]of t)_&&!(i&m)&&(f|=m,t.set(m,_-1));return i=f}}}var cI=1.2,ls=()=>document.body.classList.contains("touch"),cp=(n,e="")=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${n}"/>${e}</svg>`;function K1(n){let e=$1(),t=matchMedia("(orientation: portrait)"),{classList:i}=document.body,r=!1,s=!1,o;i.toggle("touch",matchMedia("(pointer: coarse)").matches),document.body.insertAdjacentHTML("beforeend",`
    <div id="pads">
      <button id="t-pause" aria-label="Pause">${cp("M8 5v14M16 5v14")}</button>
      <button id="t-sound" aria-label="Sound on or off">${cp("M4 9.5v5h3.5l5 4v-13l-5 4z",'<path class="on" d="M16 9q2 3 0 6M18.5 6.5q4 5.5 0 11"/><path class="off" d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>')}</button>
      <button id="t-weapon">${cp("M4 12h9M4 12l9-6M4 12l9 6M16 12h4M16 4.2l3-2M16 19.8l3 2")}<span>WEAPON</span></button>
      <button id="t-bomb">${cp("M12 8a6.5 6.5 0 1 0 .01 0zM12 8V4.5q0-2 3-2")}<span>BOMB</span></button>
    </div>
    <button id="halt" hidden><b class="flat">PAUSED</b><span class="flat">Tap to go on</span><b class="up">Turn your phone sideways</b></button>`);let a=document.getElementById("halt"),l={"t-pause":c,"t-sound":()=>{i.contains("no-sound")?o?.again():o?.mute()},"t-weapon":()=>e.tap(et.SWITCH),"t-bomb":()=>e.tap(et.BOMB)};function c(){!r||s||!ls()||(s=!0,a.hidden=!1,e.release(),o?.hold(!0))}function u(){!ls()||document.fullscreenElement||document.documentElement.requestFullscreen?.({navigationUI:"hide"}).then(()=>screen.orientation.lock?.("landscape")).catch(()=>{})}a.onclick=()=>{u(),!t.matches&&(s=!1,a.hidden=!0,o?.hold(!1))},t.addEventListener("change",()=>{t.matches&&c()}),document.addEventListener("visibilitychange",()=>{document.hidden&&c()}),addEventListener("pointerdown",h=>{if(h.pointerType!=="touch"||(i.add("touch"),!r||s))return;let d=h.target.closest?.("#pads button");d?(l[d.id](),d.animate([{filter:"brightness(2)"},{}],250)):e.down(h.pointerId,h.clientX,h.clientY)},!0),addEventListener("pointermove",h=>e.move(h.pointerId,h.clientX,h.clientY,320/n.clientWidth*cI));for(let h of["pointerup","pointercancel"])addEventListener(h,d=>e.up(d.pointerId));addEventListener("blur",()=>e.release()),addEventListener("keydown",h=>{h.isTrusted&&!s&&i.remove("touch")}),document.addEventListener("touchstart",h=>{r&&h.cancelable&&!a.contains(h.target)&&h.preventDefault()},{passive:!1});for(let h of["gesturestart","contextmenu"])document.addEventListener(h,d=>{r&&ls()&&d.preventDefault()});return{bits:e.bits,paused:()=>s,sound(h){o=h,s&&h.hold(!0)},play(){r=!0,(document.hidden||t.matches)&&c()},sideways(){return u(),new Promise(h=>{let d=()=>{ls()&&t.matches||(t.removeEventListener("change",d),h())};t.addEventListener("change",d),d()})}}}vu();var Z1={move:["\u25C0 \u25B2 \u25BC \u25B6","DRAG",et.UP|et.DOWN|et.LEFT|et.RIGHT],fire:["Z","HOLD TO FIRE",et.FIRE]};function j1(n,e,{radio:t,hints:i={}}){n.innerHTML=`
    <div class="top"><span>SCORE <b id="score">0</b></span><span>GERAAKT <b id="hits">0</b></span></div>
    <div id="radio" hidden><i class="tube" hidden><canvas></canvas></i><div><b></b><p></p></div></div>
    <div id="hint" hidden></div>`;let r=y=>n.querySelector(y),s=r("#score"),o=r("#hits"),a=r("#radio"),l=r("#radio p"),c=r("#radio b"),u=r("#radio .tube"),h=q1(n.querySelector("#radio canvas")),d=r("#hint");for(let y of new Set(Object.values(t).map(S=>S.portrait)))y&&h.prepare(y);let f=null,m=0,_=-1/0,g="",p=0,x="",v=(y,S)=>{y.textContent!==S&&(y.textContent=S)};return{tick(y){let S=y[0],M=Yo(y,e,t);M&&(g=M.text,p=S,_=S+60*M.seconds+30,u.hidden=M.portrait===void 0,c.hidden=!M.who,a.classList.toggle("high",!!M.high),h.show(M.portrait??"",M.breaksIn),v(c,M.who??""));let b=Yo(y,e,i);if(b&&(f=b,m=S,v(d,Z1[b][ls()?1:0])),f&&S-m>50&&y[10]&Z1[f][2]&&(f=null),d.hidden!==!f&&(d.hidden=!f),f&&(d.style.left=`${y[3]/65536/3.2}%`,d.style.top=`${y[4]/65536/1.8}%`),a.hidden!==S>=_&&(a.hidden=S>=_),S<_){u.hidden||h.tick(S-p,_-S);let E=g.slice(0,Math.max(0,Math.floor((S-p-12)*.8)));E!==x&&(l.textContent=x=E)}return v(s,String(y[2])),v(o,String(y[5])),!!M},reset(){_=-1/0,f=null,d.hidden=!0,a.hidden=!0,l.textContent=x=""}}}Gt();function J1(n){n.innerHTML=`
    <div class="left"><div>SCORE <b id="r-score">0</b></div><div id="r-multi"><b>\xD71</b><i><u></u></i></div></div>
    <div class="right"><span id="r-credits"></span><span id="r-lives"></span><span id="r-bombs"></span><span id="r-gun"></span></div>
    <div id="r-middle" hidden><h1></h1><p></p></div>`;let e=g=>n.querySelector(g),t=e("#r-score"),i=e("#r-multi"),r=e("#r-multi b"),s=e("#r-multi u"),o=e("#r-credits"),a=e("#r-lives"),l=e("#r-bombs"),c=e("#r-gun"),u=e("#r-middle"),h=e("#r-middle h1"),d=e("#r-middle p"),f=(g,p)=>{g.textContent!==p&&(g.textContent=p)},m=(g,p)=>{g.classList.remove("up","down"),g.offsetWidth,g.classList.add(p)},_=0;return{tick(g){let{rules:p,happened:x,run:v}=g;p.over||(_=0);for(let y of x)y.type==="step up"&&m(i,"up"),y.type==="step down"&&m(i,"down"),y.type==="life lost"&&(m(a,"down"),m(i,"down")),y.type==="extra life"&&m(a,"up"),y.type==="power-up"&&m(c,"up"),y.type==="credits"&&m(o,"up"),y.type==="over"&&(_=p.score);f(t,p.score.toLocaleString("en-US")),f(r,`\xD7${p.multiplier}`),i.style.opacity=p.multiplier>1?"1":"0.55",s.style.width=`${p.multiplier+p.fill>1?Math.max(0,Math.min(100,p.timer/(v.settings.multiplierSeconds*60)*100)):0}%`,f(o,p.credits?`CREDITS ${p.credits}`:""),f(a,`LIVES ${p.lives}`),f(l,`BOMB ${"\u25CF".repeat(g.state[9])||"\u2013"}`),f(c,`WEAPON ${"\u25AE".repeat(p.level)}${"\u25AF".repeat(Vu-p.level)}`),u.hidden=!p.over&&!p.ended,p.over?(f(h,"CONTINUE?"),f(d,`${ls()?"Tap to go on":"Press fire"}. You go back a little and keep your guns. Your score (${_.toLocaleString("en-US")}) starts at 0.`)):p.ended&&(f(h,p.continues?"ALL CLEAR":"ALL CLEAR, NO CONTINUES!"),f(d,`Score ${p.score.toLocaleString("en-US")} \xB7 ${ls()?"Tap":"Press Enter"} to fly again`))}}}Gt();var up=class extends Error{},uI="Extended Module: ";var hI=263,dI=40,fI=n=>n?[dI,0,0,0,...new Array(hI-33).fill(0)]:[],hp=class{pos=0;b;constructor(e){this.b=e}need(e){if(this.pos+e>this.b.length)throw new up(`byte ${this.pos}: unexpected end of file`)}u8(){return this.need(1),this.b[this.pos++]}i8(){return this.u8()<<24>>24}u16(){this.need(2);let e=this.b[this.pos]|this.b[this.pos+1]<<8;return this.pos+=2,e}u32(){this.need(4);let e=(this.b[this.pos]|this.b[this.pos+1]<<8|this.b[this.pos+2]<<16)+this.b[this.pos+3]*16777216;return this.pos+=4,e}bytes(e){this.need(e);let t=this.b.subarray(this.pos,this.pos+e);return this.pos+=e,t}str(e){return String.fromCharCode(...this.bytes(e)).replace(/[\0 ]+$/,"")}get left(){return this.b.length-this.pos}};function Q1(n){let e=new hp(n);if(e.str(17)!==uI.trimEnd())throw new up("byte 0: not an XM file");let t=e.str(20);e.u8(),e.str(20),e.u16();let i=e.pos,r=e.u32(),s=e.u16(),o=e.u16(),a=e.u16(),l=e.u16(),c=e.u16(),u=e.u16(),h=e.u16(),d=e.u16(),f=[...e.bytes(256)].slice(0,s);e.pos=i+r;let m=[];for(let x=0;x<l;x++){let v=e.pos,y=e.u32();e.u8();let S=e.u16(),M=e.u16();e.pos=v+y;let b=new Array(S*a*5).fill(0),E=new hp(e.bytes(M));for(let R=0;M&&R<S*a;R++){let w=E.u8(),I=R*5;if(w&128)for(let B=0;B<5;B++)b[I+B]=w&1<<B?E.u8():0;else{b[I]=w;for(let B=1;B<5;B++)b[I+B]=E.u8()}}m.push({rows:S,data:b})}let _=[];for(let x=0;x<c;x++){let v=e.pos,y=e.u32(),S=e.str(22),M=e.u8(),b=e.u16(),E=[...e.bytes(Math.max(0,y-29))],R=b?E[0]|E[1]<<8|E[2]<<16|E[3]<<24:0;e.pos=v+Math.max(y,29);let w=[],I=[];for(let V=0;V<b;V++){let D=e.pos,W=e.u32(),k=e.u32(),C=e.u32(),N=e.u8(),O=e.i8(),U=e.u8(),F=e.u8(),Q=e.i8();e.u8();let ue=e.str(22);e.pos=D+R;let q=U&16?16:8,ee=q/8;I.push(W),w.push({name:ue,data:new Int16Array(0),bits:q,loop:U&3,loopStart:k/ee,loopLen:C/ee,volume:N,finetune:O,pan:F,relNote:Q})}w.forEach((V,D)=>{let W=e.bytes(I[D]),k=W.length/(V.bits/8);V.data=new Int16Array(k);let C=0;for(let N=0;N<k;N++)V.bits===8?V.data[N]=C=C+W[N]<<24>>24:V.data[N]=C=C+(W[2*N]|W[2*N+1]<<8)<<16>>16});let B=fI(b);_.push({name:S,type:M,samples:w,extra:E.length===B.length&&E.every((V,D)=>V===B[D])?null:E})}let g=4,p=[];if(e.left>=8&&e.str(4)==="XMT1"){let x=JSON.parse(new TextDecoder().decode(e.bytes(e.u32())));g=x.beat,p=x.sections;for(let[v,y,S,M]of x.samples){let b=_[v].samples[y];S!=null&&(b.file=S),M!=null&&(b.base=M)}}return{title:t,tempo:h,bpm:d,channels:a,beat:g,restart:o,linear:(u&1)===1,instruments:_,sections:p,order:f,patterns:m}}async function eE(n,e){await n.audioWorklet.addModule(new URL("music.player.js",e).href);let t=new Worker(new URL("music.worker.js",e),{type:"module"}),i=new MessageChannel,r=new AudioWorkletNode(n,"speedlazer-music",{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2]});t.postMessage({cmd:"start",rate:n.sampleRate,port:i.port1},[i.port1]),r.port.postMessage({port:i.port2},[i.port2]),t.onerror=g=>console.error("music worker:",g.message);let s=n.createGain();r.connect(s).connect(n.destination);let o=0,a=g=>{let p=performance.now();try{return g()}finally{o+=performance.now()-p}},l={order:0,row:0,time:0},c=[],u=new Map,h=new Map,d=new Map,f={lastForward:null,lastReversed:null,landed:[],faded:[],rang:[],errors:0},m=0;r.port.onmessage=t.onmessage=g=>a(()=>{let p=g.data;if(p.cmd==="pos"){l={order:p.order,row:p.row,time:p.time};for(let x of c)x({...l,song:p.song})}else p.cmd==="landed"?f.landed.push({order:p.order,at:p.at}):p.cmd==="faded"?f.faded.push(p.at):p.cmd==="rang"?f.rang.push(p.at):p.cmd==="loaded"?u.get(`load:${p.name}`)?.(p):p.cmd==="rendered"?u.get(`render:${p.id}`)?.(p):p.cmd==="error"&&(f.errors++,console.error("music:",p.message))});let _=(g,p,x=[])=>new Promise(v=>{u.set(g,y=>{u.delete(g),v(y)}),t.postMessage(p,x)});return{context:n,output:s,debug:f,get mainThreadMs(){return o},load:(g,p,x=0,v=[])=>a(()=>{let y=Q1(new Uint8Array(p));h.set(g,new Map(y.sections.map(M=>[M.name,M.from]))),d.set(g,new Map(y.sections.map(M=>[M.name,{from:M.from,to:M.to}])));let S=p.slice(0);return _(`load:${g}`,{cmd:"load",name:g,bytes:S,beat:y.beat,ready:x,plan:v.map(M=>h.get(g).get(M))},[S]).then(()=>{})}),play:(g,p=0)=>a(()=>t.postMessage({cmd:"play",name:g,order:p})),jump:(g,p,x,{ring:v,then:y}={})=>a(()=>t.postMessage({cmd:"jump",order:g,quantize:p,name:x,ring:v,then:y&&{name:y.song,order:y.order,after:y.after}})),stop:()=>a(()=>t.postMessage({cmd:"stop"})),crossfade:(g,p,x)=>a(()=>t.postMessage({cmd:"crossfade",name:g,order:p,seconds:x})),playReversed:async(g,p,x)=>{let v=String(++m),y=await a(()=>_(`render:${v}`,{cmd:"render",id:v,name:g,from:p,to:x}));a(()=>{let S=n.createBuffer(2,Math.max(1,y.left.length),n.sampleRate);S.copyToChannel(y.left.slice().reverse(),0),S.copyToChannel(y.right.slice().reverse(),1),f.lastForward=y.left,f.lastReversed=S;let M=n.createBufferSource();M.buffer=S,M.connect(s),M.start()})},position:()=>l,onPosition:g=>{c.push(g)},sections:g=>h.get(g)??new Map,ranges:g=>d.get(g)??new Map}}Gt();var pI=12,mI={"player-shot":{level:.22},"hit-metal":{level:.16},"enemy-shot":{level:.5},splash:{level:.4},"boom-drone":{level:.21,own:!0,takes:4,small:!0},"boom-machine":{level:.28,own:!0,takes:4},"boom-mine":{level:.23,own:!0,takes:4},"boom-water":{level:.29,own:!0,takes:3},"boom-part":{level:.26,own:!0,takes:3,big:!0},"rocket-launch":{level:.18,own:!0,takes:4},catapult:{level:.29,own:!0,middle:!0,tell:!0},"mine-blink":{level:.5,tell:!0},"dash-warning":{level:.6,tell:!0},"player-hit":{level:.9,tell:!0},"radio-on":{level:.45},powerup:{level:.9,own:!0}},iE=["../sound/rocket-near-1.wav","../sound/rocket-near-2.wav"],bu=n=>({...mI,...n.noises}),rE=(n,e)=>e.takes?Array.from({length:e.takes},(t,i)=>`../sound/${n}-${i+1}.wav`):[e.own?`../sound/${n}.wav`:`../../p2/content/sfx/${n}.wav`];function gI(n,{looks:e,sounds:t}){if(n.type==="signal")return t[n.kind]??[];if(n.type==="sound")return[n.kind];if(n.type==="playerHit")return["player-hit"];if(n.type==="shot")return[n.kind==="player"?"player-shot":"enemy-shot"];let i=e[n.kind]?.sound?.[n.type];return i?[i]:[]}function xI(n,e,t){let i=new Map,r=bu(e),s=a=>!!r[a].tell;for(let a of n)for(let l of gI(a,e)){if(!r[l])throw new Error(`no sound "${l}"`);let c=i.get(l)??{n:0,x:0};i.set(l,{n:c.n+1,x:c.x+a.x})}let o=Math.max(0,pI-t);return[...i].sort(([a],[l])=>Number(s(l))-Number(s(a))||r[l].level-r[a].level).filter(([a])=>o-- >0||s(a)).map(([a,{n:l,x:c}])=>({sound:a,gain:r[a].level*Math.min(1.6,1+Math.log2(l)*.25),pan:r[a].middle?0:Math.max(-.7,Math.min(.7,(c/l/160-1)*.7))}))}var vI=15,_I=3,tE=15;function vg(n,e){let t=bu(n),i=new Map,r=0,s=[],o=-1/0;return{tick(a,l){return r++,s=s.filter(c=>r-c<vI),xI(a,n,l).flatMap(c=>{let u=t[c.sound],{gain:h}=c,d=0,f=0;if(u.small){if(s.length>=_I)return[];h*=.75**s.length,s.push(r)}if(u.big&&(r<o+tE&&(d=(o+tE-r)/60,h*=.63),o=r+d*60),u.takes){let m=i.get(c.sound)??u.takes;f=Math.floor(e()*(i.has(c.sound)?u.takes-1:u.takes)),f>=m&&f++,i.set(c.sound,f),h*=10**((e()*2-1)/20)}return[{...c,gain:h,wait:d,take:f,rate:u.takes?2**((e()*2-1)/12):1}]})}}}var yI=3,nE=.47;function sE(n,e,t){let i=[];for(let r=0;r<512;r++){let s=ke(r);if(!n[s+0]||!t[e.enemyNames[n[s+2]]]?.whoosh||Math.abs(n[s+6]>>16)>=12)continue;let o=n[s+4]/65536,a=o-n[3]/65536,l=1/(1+(Math.hypot(a,(n[s+5]-n[4])/65536*.6)/85)**2);i.push({id:`${r}-${n[s+1]}`,near:l*nE,far:.35*Math.sqrt(l)*nE,pitch:a>0?.8+.55*l:1.35-.7*Math.min(1,-a/40),pan:Math.max(-.9,Math.min(.9,(o/160-1)*.9))})}return i.sort((r,s)=>s.near-r.near).slice(0,yI)}vu();function oE(n,e){let t=!1,i=!1,r=!1,s=0,o=()=>t&&!i&&!e(),a=()=>{o()&&n.state!=="running"&&n.resume().catch(()=>{})};return{wake(){t=!0,a()},run:a,hold(l){i=l,l?n.suspend().catch(()=>{}):a()},hide(){n.suspend().catch(()=>{})},ready(){r=!0},missing(){return s=o()&&!(r&&n.state==="running")?s+1:0,s>=3}}}Vs();var _g=.6,aE=.8;function yg(n){let e=new URL("../dist/music/",document.baseURI).href,t=d=>rp(`${e}${d}.xm`),{first:i,later:r}=P1(n),s=[...Object.entries(bu(n)).map(([d,f])=>[d,rE(d,f)]),["flying",iE]].flatMap(([d,f])=>f.map((m,_)=>[d,_,rp(m)])),o=i.map(d=>[d,t(d)]),a=["music.player.js","music.worker.js","libopenmpt.worklet.js"].map(d=>rp(e+d)),l=Promise.allSettled([...a,...s.map(d=>d[2]),...o.map(d=>d[1])]),c=new Map,u=new Map,h=l;for(let d of r){let f=h.then(()=>t(d));f.then(m=>u.set(d,m),()=>{}),c.set(d,f),h=f.catch(()=>{})}return{base:e,song:t,noises:s,songs:o,later:r,ready:l,early:c,here:u}}function bg(){let n=new AudioContext,e=oE(n,()=>document.hidden);addEventListener("keydown",e.wake);for(let t of["pointerdown","pointerup","touchend","click"])addEventListener(t,e.wake);return document.addEventListener("visibilitychange",()=>{document.hidden?e.hide():e.run()}),n.addEventListener("statechange",e.run),setInterval(()=>document.body.classList.toggle("no-sound",e.missing()),500),{ctx:n,...e}}async function lE(n,e,t=yg(n),i=bg()){let{ctx:r}=i,s=new Map,o=bu(n),[a]=await Promise.all([eE(r,t.base),...t.noises.map(async([k,C,N])=>{let O=s.get(k)??[];s.set(k,O);try{O[C]=await r.decodeAudioData((await N).slice(0))}catch(U){console.warn(`no sound "${k}":`,U)}})]);for(let[k,C]of[...t.songs,...t.here])try{await a.load(k,await C,fg(n,k),pg(n,k))}catch(N){console.warn(`no song "${k}" yet:`,N),t.later.unshift(k)}let l=null;async function c(){for(let k of t.later)for(let C=1,N=t.early.get(k)??t.song(k);!a.sections(k).size;C*=2,N=t.song(k))try{await a.load(k,await N,fg(n,k),pg(n,k)),l&&xu(l).includes(k)&&D(l);break}catch(O){if(console.warn(`no song "${k}" yet:`,O),C>32)break;await new Promise(U=>setTimeout(U,C*1e3))}}function u(k,C){let N=r.createConstantSource(),O=r.createBiquadFilter();return k.value=0,N.offset.value=C,O.frequency.value=30,O.Q.value=-3,N.connect(O).connect(k),N.start(),N}let h=u(a.output.gain,_g).offset,d=r.createGain(),f=r.createDynamicsCompressor();d.gain.value=aE,d.connect(f).connect(r.destination),f.channelCountMode="explicit";let m=r.createConstantSource();m.offset.value=1e-5,m.connect(f),m.start();let _=r.createGain();_.connect(d);let g=u(_.gain,1).offset,p=!1,x=z1(),v=()=>{p=document.body.classList.toggle("muted",!p),h.cancelScheduledValues(0),h.value=p?0:_g,d.gain.value=p?0:aE};addEventListener("keydown",k=>{k.code==="KeyM"&&!k.repeat&&v()});function y(k){for(let[C,N]of[[g,1],...p?[]:[[h,_g]]])C.cancelScheduledValues(k),C.setTargetAtTime(N*.45,k,.012),C.setTargetAtTime(N,k+.35,.25)}function S(k,C,N=0,{take:O,rate:U=1,wait:F=0}={}){let Q=s.get(k)??[],ue=Q[O??Math.floor(Math.random()*Q.length)];if(!ue||r.state!=="running")return;let q=r.createBufferSource(),ee=r.createGain(),z=r.createStereoPanner(),{big:$,tell:K}=o[k],Y=r.currentTime+F;q.buffer=ue,q.playbackRate.value=U,ee.gain.value=C,z.pan.value=N,q.connect(ee).connect(z).connect($||K?d:_),x.add(q,k!=="player-shot"&&k!=="hit-metal"),q.start(Y),$&&y(Y+.02)}let M=.1,b=new Map;function E(k){let C=r.currentTime+M,N=s.get("flying");if(!(r.state!=="running"||!N[0]||!N[1])){for(let O of k){let U=b.get(O.id),F=(Q,ue)=>{Q.cancelScheduledValues(C),Q.setTargetAtTime(ue,C,.02)};if(!U){let Q=r.createStereoPanner(),ue=u(Q.pan,O.pan),q=Math.random()*2;Q.connect(d),U={p:ue,loops:N.map(ee=>{let z=r.createBufferSource(),$=r.createGain(),K=u($.gain,0);return z.buffer=ee,z.loop=!0,z.playbackRate.value=O.pitch,z.connect($).connect(Q),z.start(C,q),{src:z,g:K}})},b.set(O.id,U)}F(U.p.offset,O.pan),U.loops.forEach(({src:Q,g:ue},q)=>{F(Q.playbackRate,O.pitch),F(ue.offset,q?O.far:O.near),ue.offset.setTargetAtTime(0,C+.2,.03)})}for(let[O,U]of b)if(!k.some(F=>F.id===O)){b.delete(O);for(let{src:F,g:Q}of U.loops)Q.offset.cancelScheduledValues(C),Q.offset.setTargetAtTime(0,C,.02),F.stop(C+.5),Q.stop(C+.6);U.p.stop(C+.6)}}}let R=vg(n,Math.random),w=[],I=!1,B,V=null,D=k=>{if(V=k,l=xu(k).some(F=>t.later.includes(F)&&!a.sections(F).size)?k:null,B||=c(),l)return;let C=(F,Q)=>{let ue=a.ranges(F).get(Q);if(!ue)throw new Error(`no section ${Q} in ${F}`);return ue},{from:N}=C(k.song,k.section),O=k.via?.song??k.song,U=k.via&&C(O,k.via.section);I?a.jump(U?.from??N,k.quantize,O,{ring:k.ring,then:U&&{song:k.song,order:N,after:U.to}}):a.play(k.song,N),I=!0,w.push({section:k.section,at:r.currentTime})},W={music:a,ctx:r,cues:w,tick(k,C){navigator.getGamepads?.().some(O=>O?.buttons.some(U=>U.pressed))&&i.wake(),E(k[0]===C[0]?[]:sE(k,e,n.looks));let N=k[0]===C[0]?null:Yo(k,e,n.music);N&&(N.song!==V?.song||N.section!==V.section)&&D(N)}};return i.ready(),{audio:W,go:D,play:S,mute:v,reset(){V=null,x.stop(),E([]),R=vg(n,Math.random)},radio:()=>S("radio-on",.45),events(k){for(let C of R.tick(k,x.busy))S(C.sound,C.gain,C.pan,C)}}}ct();ct();Di();function cE(n){let e=new Map,t=new Map,i=n.clone();return uE(n,i,function(r,s){e.set(s,r),t.set(r,s)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,o=e.get(r),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),i}function uE(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)uE(n.children[i],e.children[i],t)}var dp=class extends br{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Rg(t)}),this.register(function(t){return new Cg(t)}),this.register(function(t){return new Ig(t)}),this.register(function(t){return new kg(t)}),this.register(function(t){return new Hg(t)}),this.register(function(t){return new zg(t)}),this.register(function(t){return new Lg(t)}),this.register(function(t){return new Ng(t)}),this.register(function(t){return new Dg(t)}),this.register(function(t){return new Og(t)}),this.register(function(t){return new Ag(t)}),this.register(function(t){return new Ug(t)}),this.register(function(t){return new Pg(t)}),this.register(function(t){return new Bg(t)}),this.register(function(t){return new Fg(t)}),this.register(function(t){return new Tg(t)}),this.register(function(t){return new fp(t,St.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new fp(t,St.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Gg(t)})}load(e,t,i,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Qr.extractUrlBase(e);o=Qr.resolveURL(c,this.path)}else o=Qr.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Ba(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===mE){try{o[St.KHR_BINARY_GLTF]=new Vg(e)}catch(h){r&&r(h);return}s=JSON.parse(o[St.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Zg(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(h){case St.KHR_MATERIALS_UNLIT:o[h]=new wg;break;case St.KHR_DRACO_MESH_COMPRESSION:o[h]=new Wg(s,this.dracoLoader);break;case St.KHR_TEXTURE_TRANSFORM:o[h]=new Xg;break;case St.KHR_MESH_QUANTIZATION:o[h]=new Yg;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}};function bI(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function ln(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var St={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Tg=class{constructor(e){this.parser=e,this.name=St.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new ye(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Zt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Pc(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ic(u),c.distance=h;break;case"spot":c=new Cc(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Cr(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},wg=class{constructor(){this.name=St.KHR_MATERIALS_UNLIT}getMaterialType(){return ti}extendParams(e,t,i){let r=[];e.color=new ye(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Zt),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,Rn))}return Promise.all(r)}},Ag=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=ln(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Rg=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return ln(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){let i=ln(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(s,s)}return Promise.all(r)}},Cg=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return ln(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){let i=ln(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(r)}},Ig=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DISPERSION}getMaterialType(e){return ln(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){let i=ln(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Pg=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return ln(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){let i=ln(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}},Lg=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SHEEN}getMaterialType(e){return ln(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){let i=ln(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(t.sheenColor=new ye(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Zt)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Rn)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}},Ng=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return ln(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){let i=ln(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(r)}},Dg=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_VOLUME}getMaterialType(e){return ln(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){let i=ln(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let s=i.attenuationColor||[1,1,1];return t.attenuationColor=new ye().setRGB(s[0],s[1],s[2],Zt),Promise.all(r)}},Og=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IOR}getMaterialType(e){return ln(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){let i=ln(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ug=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SPECULAR}getMaterialType(e){return ln(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){let i=ln(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let s=i.specularColorFactor||[1,1,1];return t.specularColor=new ye().setRGB(s[0],s[1],s[2],Zt),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Rn)),Promise.all(r)}},Fg=class{constructor(e){this.parser=e,this.name=St.EXT_MATERIALS_BUMP}getMaterialType(e){return ln(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){let i=ln(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(r)}},Bg=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return ln(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){let i=ln(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}},kg=class{constructor(e){this.parser=e,this.name=St.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Hg=class{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},zg=class{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},fp=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,r.mode,r.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,r.mode,r.filter),f})})}else return null}},Gg=class{constructor(e){this.name=St.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let c of r.primitives)if(c.mode!==Vi.TRIANGLES&&c.mode!==Vi.TRIANGLE_STRIP&&c.mode!==Vi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let m of h){let _=new Le,g=new L,p=new ei,x=new L(1,1,1),v=new It(m.geometry,m.material,d);for(let S=0;S<d;S++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,S),l.SCALE&&x.fromBufferAttribute(l.SCALE,S),v.setMatrixAt(S,_.compose(g,p,x));let y=null;for(let S in l)if(S==="_COLOR_0"){let M=l[S];v.instanceColor=new Xn(M.array,M.itemSize,M.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(y===null){let b=v.geometry;y=new pt,y.name=b.name;for(let E in b.attributes)y.setAttribute(E,b.attributes[E]);for(let E in b.morphAttributes)y.morphAttributes[E]=b.morphAttributes[E];b.index!==null&&y.setIndex(b.index),y.morphTargetsRelative=b.morphTargetsRelative;for(let E of b.groups)y.addGroup(E.start,E.count,E.materialIndex);b.boundingBox!==null&&(y.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(y.boundingSphere=b.boundingSphere.clone()),y.drawRange.start=b.drawRange.start,y.drawRange.count=b.drawRange.count,y.userData=Object.assign({},b.userData),v.geometry=y}let M=l[S];y.setAttribute(S,new Xn(M.array,M.itemSize,M.normalized))}on.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),f.push(v)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},mE="glTF",Eu=12,hE={JSON:1313821514,BIN:5130562},Vg=class{constructor(e){this.name=St.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Eu),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==mE)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Eu,s=new DataView(e,Eu),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===hE.JSON){let c=new Uint8Array(e,Eu+o,a);this.content=i.decode(c)}else if(l===hE.BIN){let c=Eu+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wg=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=St.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=$g[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=$g[u]||u.toLowerCase();if(o[u]!==void 0){let d=i.accessors[e.attributes[u]],f=vl[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,d){r.decodeDracoFile(u,function(f){for(let m in f.attributes){let _=f.attributes[m],g=l[m];g!==void 0&&(_.normalized=g)}h(f)},a,c,Zt,d)})})}},Xg=class{constructor(){this.name=St.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Yg=class{constructor(){this.name=St.KHR_MESH_QUANTIZATION}},pp=class extends yr{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=i[s+o];return t}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=r-t,h=(i-t)/u,d=h*h,f=d*h,m=e*c,_=m-c,g=-2*f+3*d,p=f-d,x=1-g,v=p-d+h;for(let y=0;y!==a;y++){let S=o[_+y+a],M=o[_+y+l]*u,b=o[m+y+a],E=o[m+y]*u;s[y]=x*S+v*M+g*b+p*E}return s}},EI=new ei,qg=class extends pp{interpolate_(e,t,i,r){let s=super.interpolate_(e,t,i,r);return EI.fromArray(s).normalize().toArray(s),s}},Vi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},vl={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},dE={9728:rn,9729:sn,9984:sd,9985:Wa,9986:Ro,9987:ii},fE={33071:Bi,33648:wa,10497:vr},Eg={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$g={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},SI={CUBICSPLINE:void 0,LINEAR:uo,STEP:co},Sg={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function MI(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Mo({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Er})),n.DefaultMaterial}function $o(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Cr(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function TI(n,e,t){let i=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(i){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(d)}if(r){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(d)}if(s){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return i&&(n.morphAttributes.position=u),r&&(n.morphAttributes.normal=h),s&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function wI(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function AI(n){let e,t=n.extensions&&n.extensions[St.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Mg(t.attributes):e=n.indices+":"+Mg(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+Mg(n.targets[i]);return e}function Mg(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Kg(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function RI(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var CI=new Le,Zg=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new bI,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&o<98?(this.textureLoader=new Jr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Lc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ba(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return $o(s,a,r),Cr(a,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())s(u,a.children[c])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[St.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){i.load(Qr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Eg[r.type],a=vl[r.componentType],l=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new nn(c,o,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Eg[r.type],c=vl[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=r.byteOffset||0,f=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,m=r.normalized===!0,_,g;if(f&&f!==h){let p=Math.floor(d/f),x="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,v=t.cache.get(x);v||(_=new c(a,p*f,r.count*f/u),v=new po(_,f/u),t.cache.add(x,v)),g=new As(v,l,d%f/u,m)}else a===null?_=new c(r.count*l):_=new c(a,d,r.count*l),g=new nn(_,l,m);if(r.sparse!==void 0){let p=Eg.SCALAR,x=vl[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,y=r.sparse.values.byteOffset||0,S=new x(o[1],v,r.sparse.count*p),M=new c(o[2],y,r.sparse.count*l);a!==null&&(g=new nn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,E=S.length;b<E;b++){let R=S[b];if(g.setX(R,M[b*l]),l>=2&&g.setY(R,M[b*l+1]),l>=3&&g.setZ(R,M[b*l+2]),l>=4&&g.setW(R,M[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,i){let r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return u.magFilter=dE[d.magFilter]||sn,u.minFilter=dE[d.minFilter]||ii,u.wrapS=fE[d.wrapS]||vr,u.wrapT=fE[d.wrapT]||vr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==rn&&u.minFilter!==sn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=r.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=i.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,m){t.parse(d,f,m)})});else{if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,m){let _=f;t.isImageBitmapLoader===!0&&(_=function(g){let p=new Mn(g);p.needsUpdate=!0,f(p)}),t.load(Qr.resolveURL(d,s.path),_,void 0,m)})})}let h=u.then(function(d){return c===!0&&a.revokeObjectURL(l),Cr(d,o),d.userData.mimeType=o.mimeType||RI(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,i,r){let s=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),s.extensions[St.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[St.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[St.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new La,Ei.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Is,Ei.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(r||s||o){let a="ClonedMaterial:"+i.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Mo}loadMaterial(e){let t=this,i=this.json,r=this.extensions,s=i.materials[e],o,a={},l=s.extensions||{},c=[];if(l[St.KHR_MATERIALS_UNLIT]){let h=r[St.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new ye(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Zt),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Rn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Nt);let u=s.alphaMode||Sg.OPAQUE;if(u===Sg.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Sg.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==ti&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new pe(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==ti&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==ti){let h=s.emissiveFactor;a.emissive=new ye().setRGB(h[0],h[1],h[2],Zt)}return s.emissiveTexture!==void 0&&o!==ti&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Rn)),Promise.all(c).then(function(){let h=new o(a);return s.name&&(h.name=s.name),Cr(h,s),t.associations.set(h,{materials:e}),s.extensions&&$o(r,h,s),h})}createUniqueName(e){let t=Wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function s(a){return i[St.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return pE(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=AI(c),h=r[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[St.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=pE(new pt,c,t),c.mode===Vi.TRIANGLE_STRIP?d=d.then(f=>H0(f,Gc)):c.mode===Vi.TRIANGLE_FAN&&(d=d.then(f=>H0(f,Ya))),r[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,r=this.extensions,s=i.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?MI(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,m=u.length;f<m;f++){let _=u[f],g=o[f],p,x=c[f];if(g.mode===Vi.TRIANGLES||g.mode===Vi.TRIANGLE_STRIP||g.mode===Vi.TRIANGLE_FAN||g.mode===void 0){let v=s.isSkinnedMesh===!0,y=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");v&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=v&&y?new oc(_,x):new ze(_,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===Vi.LINES)p=new xo(_,x);else if(g.mode===Vi.LINE_STRIP)p=new go(_,x);else if(g.mode===Vi.LINE_LOOP)p=new lc(_,x);else if(g.mode===Vi.POINTS)p=new cc(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&wI(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Cr(p,s),g.extensions&&$o(r,p,g),t.assignFinalMaterial(p),h.push(p)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return s.extensions&&$o(r,h[0],s),h[0];let d=new Ke;s.extensions&&$o(r,d,s),t.associations.set(d,{meshes:e});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new mn(Cn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Li(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Cr(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let s=r.pop(),o=r,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new Le;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ac(a,l)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=r.channels.length;h<d;h++){let f=r.channels[h],m=r.samplers[f.sampler],_=f.target,g=_.node,p=r.parameters!==void 0?r.parameters[m.input]:m.input,x=r.parameters!==void 0?r.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(m),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],m=h[2],_=h[3],g=h[4],p=[];for(let v=0,y=d.length;v<y;v++){let S=d[v],M=f[v],b=m[v],E=_[v],R=g[v];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let w=i._createAnimationTracks(S,M,b,E,R);if(w)for(let I=0;I<w.length;I++)p.push(w[I])}let x=new Ac(s,void 0,p);return Cr(x,r),x})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){let o=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=r.weights.length;l<c;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,u=a.length;c<u;c++)o.push(i.getDependency("node",a[c]));let l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,CI)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,m=h[0];u.pivot=new L().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(s.isBone===!0?u=new Pa:c.length>1?u=new Ke:c.length===1?u=c[0]:u=new on,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=o),Cr(u,s),s.extensions&&$o(i,u,s),s.matrix!==void 0){let h=new Le;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,s=new Ke;i.name&&(s.name=r.createUniqueName(i.name)),Cr(s,i),i.extensions&&$o(t,s,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?s.add(cE(d)):s.add(d)}let c=u=>{let h=new Map;for(let[d,f]of r.associations)(d instanceof Ei||d instanceof Mn)&&h.set(d,f);return u.traverse(d=>{let f=r.associations.get(d);f!=null&&h.set(d,f)}),h};return r.associations=c(s),s})}_createAnimationTracks(e,t,i,r,s){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Ws[s.path]===Ws.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Ws[s.path]){case Ws.weights:u=Kr;break;case Ws.rotation:u=Zr;break;case Ws.translation:case Ws.scale:u=Ps;break;default:i.itemSize===1?u=Kr:u=Ps;break}let h=r.interpolation!==void 0?SI[r.interpolation]:uo,d=this._getArrayFromAccessor(i);for(let f=0,m=l.length;f<m;f++){let _=new u(l[f]+"."+Ws[s.path],t.array,d,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Kg(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof Zr?qg:pp;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function II(n,e,t){let i=e.attributes,r=new di;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(r.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let u=Kg(vl[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new L,l=new L;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let _=Kg(vl[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}n.boundingBox=r;let o=new bi;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=o}function pE(n,e,t){let i=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=$g[o]||o.toLowerCase();a in n.attributes||r.push(s(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});r.push(o)}return bt.workingColorSpace!==Zt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bt.workingColorSpace}" not supported.`),Cr(n,e),II(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?TI(n,e.targets,t):n})}Gt();ct();ct();var mp={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new pe(1/1024,1/512)}},vertexShader:`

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

		}`};function gE(n){let e=new pe,t=new Na(1,1),i=new Pe({uniforms:Xd.clone(mp.uniforms),vertexShader:mp.vertexShader,fragmentShader:mp.fragmentShader,depthTest:!1,depthWrite:!1}),r=new er().add(new ze(new ot(2,2),i)),s=new Li(-1,1,1,-1,0,1);return r.children[0].frustumCulled=!1,()=>{n.getDrawingBufferSize(e),(t.image.width!==e.x||t.image.height!==e.y)&&(t.dispose(),t=new Na(e.x,e.y),t.minFilter=t.magFilter=sn,i.uniforms.tDiffuse.value=t,i.uniforms.resolution.value.set(1/e.x,1/e.y)),n.copyFramebufferToTexture(t),n.render(r,s)}}No();qc();var xE=4;function vE(n,e,t,i,r=0){if(t.some(o=>i[o]?.narrow))return 0;let s=n*.88+r;for(let o of e)o.type==="blast"&&o.value>=16&&(s+=1.2),(o.type==="playerHit"||o.type==="splash"&&(i[o.kind]?.splash??0)>=40)&&(s=xE);return Math.min(xE,s)}ct();Gt();ct();Di();var _E="uniform vec3 hazeColor; uniform float haze; uniform float opacity;";var LI=n=>new Pe({transparent:!0,side:gn,uniforms:{opacity:{value:1},haze:{value:0},hazeColor:{value:new ye(15981784)}},vertexShader:`void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position + normal * ${n.toFixed(3)}, 1.0); }`,fragmentShader:`${_E} void main() { gl_FragColor = vec4(mix(vec3(0.02, 0.01, 0.03), hazeColor, haze), opacity); }`});function yE(n,e){let t=[],i=[],r=null;n.updateMatrixWorld(!0),n.traverse(u=>{if(!(u instanceof ze))return;let h=u.material,d=u.geometry.clone().applyMatrix4(u.matrixWorld),f=d.attributes.position.count,m=h.color.clone().convertLinearToSRGB();h.map&&(r=h.map);let _=h.map?1:h.name.startsWith("glow")?2:0,g=new pt().setIndex(d.index);if(g.setAttribute("position",d.attributes.position),g.setAttribute("normal",d.attributes.normal),g.setAttribute("uv",d.attributes.uv??new nn(new Float32Array(f*2),2)),g.setAttribute("paint",new nn(new Float32Array(f*4).map((v,y)=>[m.r,m.g,m.b,_][y%4]),4)),t.push(g),_===2)return;let p=new pt().setIndex(d.index);p.setAttribute("position",d.attributes.position);let x=pf(p,.001);x.computeVertexNormals(),i.push(x)});let s=zt(t),o=zt(i);s.computeBoundingBox();let a=e/(s.boundingBox.max.x-s.boundingBox.min.x);s.scale(a,a,a),o.scale(a,a,a);let l=r;l.colorSpace=qt,l.anisotropy=8,l.needsUpdate=!0;let c=new Pe({transparent:!0,uniforms:{map:{value:l},opacity:{value:1},haze:{value:0},hazeColor:{value:new ye(15981784)}},vertexShader:"attribute vec4 paint; varying vec4 vC; varying vec2 vUv; varying vec3 vN; void main() { vC = paint; vUv = uv; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`${_E} uniform sampler2D map; varying vec4 vC; varying vec2 vUv; varying vec3 vN;
      void main() {
        float l = dot(normalize(vN), normalize(vec3(0.25, 0.85, 0.45)));
        float tone = 0.62 + 0.3 * smoothstep(-0.25, 0.05, l) + 0.16 * smoothstep(0.45, 0.6, l) + 0.2 * smoothstep(0.93, 0.97, l);
        vec3 drawn = texture2D(map, vUv).rgb * (0.86 + 0.16 * smoothstep(-0.3, 0.2, l));
        vec3 c = vC.a > 1.5 ? vC.rgb : vC.a > 0.5 ? drawn : vC.rgb * tone;
        gl_FragColor = vec4(mix(c, hazeColor, haze), opacity);
      }`});return{body:new ze(s,c),line:new ze(o,LI(e*.0065))}}qc();Tn();ct();Di();Tn();var bE=12;function EE(){let n=(o,a)=>o.setAttribute("up",new De(new Array(o.attributes.position.count).fill(a),1)),e=zt([n(new ot(3.4,3.2).rotateX(-Math.PI/2).translate(.5,.3,0),0),n(new ot(2.5,4.4).translate(.12,1.6,1.02),1)]),t={value:0},i=new It(e,new Pe({transparent:!0,depthWrite:!1,uniforms:{...Pt(),moved:t},vertexShader:`attribute float up; uniform float moved; varying vec3 vP, vC; varying float vUp, vX, vThere; void main() { vP = position; vec4 mid = instanceMatrix[3]; vThere = instanceMatrix[1].y * smoothstep(-164.0, -121.0, mid.x + instanceMatrix[0].x) * smoothstep(166.0, 156.0, mid.x - instanceMatrix[0].x); 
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
      }`}),bE);i.setColorAt(0,new ye(1,1,1)),i.frustumCulled=!1,i.renderOrder=1,i.count=0;let r=new Le,s=0;return{object:i,start(){s=0},put(o,a,l,c,u,h,d){s<bE&&h>0&&(i.setMatrixAt(s,r.makeScale(c,h,u).setPosition(o,a,l)),i.setColorAt(s++,d))},done(o){t.value=o,i.count=s,i.visible=s>0,i.instanceMatrix.needsUpdate=i.instanceColor.needsUpdate=!0}}}vn();ct();var Ko=40,SE=30,jg=[[.75,4.6,1,.33,[1,.8,.45],[.9,.2,.16]],[-.1,2.9,.8,.8,[1,.97,.62],[1,.84,.36]]],NI=17,DI=2.5,OI=n=>{let e=Math.max(-1,Math.min(1,n/DI));return NI*(1+(e>0?.5:.45)*e)};function ME(){let n=Ko*jg.length,e=new tr().copy(new ot(1,1)),t=new Xn(new Float32Array(n*4),4).setUsage(ts),i=new Float32Array(n*4);for(let l=0;l<n;l++){let c=l%Ko/Ko,u=c**.8,[,,,h,d,f]=jg[Math.floor(l/Ko)];i.set([...d.map((m,_)=>m+(f[_]-m)*u),h*(1-c)**1.2],l*4)}e.setAttribute("place",t).setAttribute("hue",new Xn(i,4)),e.instanceCount=n;let r=new ze(e,new Pe({transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 place, hue; varying vec2 p; varying vec4 c; void main() { p = position.xy * 2.0; c = hue; vec4 v = viewMatrix * vec4(place.xyz, 1.0); v.xy += position.xy * place.w; gl_Position = projectionMatrix * v; }",fragmentShader:"varying vec2 p; varying vec4 c; void main() { float a = max(0.0, 1.0 - dot(p, p)); gl_FragColor = vec4(c.rgb, c.a * a); }"}));r.frustumCulled=!1,r.renderOrder=8;let s=[],o=0,a=0;return{object:r,reset(){s.length=o=a=0},tick(l,c){a=o,o+=(l-o)*.14,s.unshift(c),s.length=Math.min(s.length,SE+3)},render(l,c,u,h,d=1){let f=OI(a+(o-a)*u)*d*(1+.05*Math.sin(h*1.7)+.04*Math.sin(h*2.9));jg.forEach(([m,_,g],p)=>{for(let x=0;x<Ko;x++){let v=x/Ko,y=v*SE*g+1-u,S=Math.floor(y),M=s[Math.min(S,s.length-1)]??c,b=s[Math.min(S+1,s.length-1)]??c;t.setXYZW(p*Ko+x,l.x-v*f*g,l.y+m*(1-.5*v)+(M+(b-M)*(y-S)-c)*.22*v,l.z,_*(1-v)+.5)}}),t.needsUpdate=!0}}}var Wi=n=>n/65536,UI=new L(26,9,1).multiplyScalar(1+.6*fn.fire.halo**2),FI=new L(17,17,1),BI=n=>new Pe({uniforms:{map:n,...Pt()},vertexShader:"attribute vec4 paint; varying vec4 vC; varying vec2 vUv; varying vec3 vN, vW, vO, vOn; void main() { vC = paint; vUv = uv; vO = position; vOn = normal; vN = mat3(modelMatrix) * normal; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform sampler2D map; varying vec4 vC; varying vec2 vUv; varying vec3 vN, vW, vO, vOn; ${df}
    void main() { vec3 c = vC.a > 1.5 ? vC.rgb : metal(vC.a > 0.5 ? texture2D(map, vUv).rgb : vC.rgb, normalize(vN), vW, vO, vOn, vec3(1.08), 0.0, 0.0); gl_FragColor = vec4(c, 1.0); }`});function TE(n,e,t,{shapes:i,characters:r,aside:s=o=>o}){let o=new Ke,a=Object.values(i).map(C=>C.shape),l=Object.values(r);for(let C of a)C.draw();for(let C of[...a,...l])o.add(C.object);let c=new Ke,u=yE(t,24);c.add(new ze(u.body.geometry,BI(u.body.material.uniforms.map))),o.add(c);let h=ME(),d=new L,f=new L,{position:m,paint:_}=u.body.geometry.attributes,g=new di;for(let C=0;C<m.count;C++)_.getW(C)===2&&g.expandByPoint(f.fromBufferAttribute(m,C));g.getCenter(d),o.add(h.object);let p=[{ours:!0,size:[5.4,1.25,1.25],hex:2071784,z:0},{ours:!0,size:[4.6,.75,.75],hex:16056319,z:1.5},{ours:!1,size:[3.4,3.4,3.4],hex:16734751,z:-2},{ours:!1,size:[2.5,2.5,2.5],hex:16765503,z:3},{ours:!1,size:[1.2,1.2,1.2],hex:16777215,z:6}].map(C=>{let N=new It(new Yn(1,12,8).scale(C.size[0],C.size[1],C.size[2]),new ti({color:Mt(C.hex)}),2048);return N.frustumCulled=!1,N.userData.thin=!0,o.add(N),{...C,mesh:N,n:0}}),x=new It(new ot(1,1),new Pe({transparent:!0,depthWrite:!1,blending:qn,blendSrc:ni,blendDst:pi,vertexShader:"varying vec2 p; varying vec3 c; void main() { p = position.xy * 2.0; c = instanceColor; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 p; varying vec3 c; void main() { float a = max(0.0, 1.0 - length(p)); a *= a * ${fn.fire.halo.toFixed(2)}; gl_FragColor = vec4(c * a, step(c.r, c.b) * min(1.0, a * 0.9)); }`}),2056),v=new ye,y=new ye(1.5,.6,.16),S=new ye(3,2.5,1.7),M=new ye(.2,.68,1.05),b=new ye(1,.42,.1);x.setColorAt(0,M),x.frustumCulled=!1,x.count=0,x.renderOrder=9,o.add(x);let E=new It(new mc(1,24).rotateX(-Math.PI/2).scale(8,1,15),new Pe({transparent:!0,depthWrite:!1,blending:qn,blendEquation:td,vertexShader:"varying vec2 q; void main() { q = position.xz / vec2(8.0, 15.0); gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position * vec3(1.25, 1.0, 1.25), 1.0); }",fragmentShader:"varying vec2 q; void main() { gl_FragColor = vec4(mix(vec3(0.6, 0.75, 1.0), vec3(0.06, 0.18, 0.34), smoothstep(1.0, 0.25, length(q))), 1.0); }"}),64);E.frustumCulled=!1,E.renderOrder=8,o.add(E);let R=EE();o.add(R.object);let w=n.enemyNames.map(C=>e[C]),I=new Le,B=new Le,V=0,D=0,W=new Float32Array(512),k=new Float32Array(512);return{object:o,reset(){V=D=0,W.fill(0),k.fill(0),h.reset();for(let C of l)C.reset()},prepare(){for(let C of a)C.start(),C.put(I.makeTranslation(0,0,0)),C.done();for(let C of p)C.mesh.count=1,C.mesh.visible=!0;E.count=x.count=1,R.object.count=1;for(let C of l)C.object.visible=!0},tick(C,N){D=V,k.set(W);for(let U=0;U<512;U++){let F=ke(U);C[F+0]&&N[F+0]&&C[F+1]===N[F+1]?W[U]+=(Wi(N[F+5]-C[F+5])-W[U])*.14:W[U]=k[U]=0}for(let[U,F]of Object.entries(r)){let Q=-1;for(let ue=0;ue<512;ue++)N[ke(ue)+0]&&w[N[ke(ue)+2]]?.model===U&&(Q=ke(ue));F.tick(C,N,Q)}let O=Wi(N[4]-C[4]);h.tick(Wi(N[3]-C[3]),90-Wi(N[4])),V+=(Math.max(-1,Math.min(1,O/2))-V)*.16},render(C,N,O,U,F=1){let Q=N[0]+O,ue=D+(V-D)*O,q=(le,te,xe)=>xe?Wi(C[le+te])+(Wi(N[le+te])-Wi(C[le+te]))*O:Wi(N[le+te]);for(let le of a)le.start();for(let le of l)le.object.visible=!1;let ee=0;R.start();for(let le=0;le<512;le++){let te=ke(le);if(!N[te+0])continue;let xe=!!C[te+0]&&C[te+1]===N[te+1],Ee=N[te+2],{model:ie,dives:de,wake:he}=w[Ee],be=-q(te,6,xe),ge=s(q(te,4,xe)-160,be),je=90-q(te,5,xe),Be=Math.min(1,N[te+21]/4),at=N[te+23];if(ie===null)continue;let rt=r[ie];if(rt){rt.object.visible=!0,rt.render({x:ge,y:je,z:be,tick:Q,alpha:O,health:N[te+3]/n.enemies[Ee*4],flash:Be,charge:at});continue}let ut=i[ie];if(!ut)throw new Error(`the scene has no "${ie}"`);let G=xe?Wi(N[te+4]-C[te+4]):0,cn=xe?Wi(N[te+5]-C[te+5]):0;if(de&&90-je>jt&&ee<64){let Se=Jd(ge+160,90-je);E.setMatrixAt(ee++,I.makeTranslation(Se.x-160,90-Se.y+.4,-Se.z))}let ht={vx:G,vy:cn,dive:k[le]+(W[le]-k[le])*O,dx:Wi(N[3]-N[te+4]),dy:Wi(N[4]-N[te+5]),y:je,tick:Q,e:le,health:N[te+3]/n.enemies[Ee*4]};I.makeRotationZ(ut.roll?.(ht)??0),ut.turn&&I.multiply(B.makeRotationY(ut.turn(ht)));let Bt=at>0?Math.sin(Q*(at<24?1.3:.6))>0?1:.25:0;ut.shape.put(I.setPosition(ge,je,be),Be,Bt,ut.aim?.(ht)),he&&R.put(ge,90-jt,be-(he[2]??0),he[0],he[1],Math.min(1,(jt+4-(90-je))/6),ut.shape.light)}for(let le of a)le.done();R.done(U),E.count=ee,E.visible=ee>0,E.instanceMatrix.needsUpdate=!0;let z={x:q(0,3,!0)-160,y:90-q(0,4,!0)},$=0,K=!1;for(let le of p)le.n=0;for(let le=0;le<2048;le++){let te=en(le);if(!N[te+0])continue;let xe=!!C[te+0],Ee=N[te+1]===1,ie=q(te,2,xe)-160,de=90-q(te,3,xe),he=-q(te,4,xe),be=Ee&&xe?Math.atan2(C[te+3]-N[te+3],N[te+2]-C[te+2]):0;x.setMatrixAt($,I.makeRotationZ(be).scale(Ee?UI:FI).setPosition(ie-(Ee?3:0),de,he-3)),x.setColorAt($++,Ee?M:b),K||=Ee&&ie-z.x<30;for(let ge of p)ge.ours===Ee&&ge.mesh.setMatrixAt(ge.n++,I.makeRotationZ(be).setPosition(ie,de,he+ge.z))}for(let le of p)le.mesh.count=le.n,le.mesh.visible=le.n>0,le.mesh.instanceMatrix.needsUpdate=!0;for(let le of Cy(Q-1,U))for(let[te,xe]of[[74,y],[30,S]])$<x.instanceMatrix.count&&(x.setMatrixAt($,I.makeScale(te*le.force*(1.3-.5*le.left),te*le.force*(1.3-.5*le.left),1).setPosition(le.x,le.y,le.z)),x.setColorAt($++,v.copy(xe).multiplyScalar(le.left)));x.count=$,x.visible=$>0,x.instanceMatrix.needsUpdate=x.instanceColor.needsUpdate=!0,Ry(Q-1,U,{on:K,...z}),c.position.set(z.x,z.y,0),c.rotation.set(ue*.55,0,-ue*.1);let Y=N[6]===0||Math.floor(N[0]/4)%2===0;for(let le of c.children)le.layers[Y?"enable":"disable"](0);c.updateMatrixWorld(),h.render(f.copy(d).applyMatrix4(c.matrixWorld),z.y,O,Q,F)}}}function wE(n){let e=n.getExtension("EXT_disjoint_timer_query_webgl2"),t=[],i=[],r=s=>{let o=[...i].sort((a,l)=>a-l);return o.length?o[Math.min(o.length-1,Math.floor(o.length*s))].toFixed(1):"-"};return{time(s){if(!e)return s();for(;t.length&&n.getQueryParameter(t[0],n.QUERY_RESULT_AVAILABLE);)i.push(n.getQueryParameter(t[0],n.QUERY_RESULT)/1e6),n.deleteQuery(t.shift());let o=n.createQuery();n.beginQuery(e.TIME_ELAPSED_EXT,o),s(),n.endQuery(e.TIME_ELAPSED_EXT),t.push(o)},clear(){i=[]},median:()=>r(.5),p99:()=>r(.99),name(){let s=n.getExtension("WEBGL_debug_renderer_info");return s?String(n.getParameter(s.UNMASKED_RENDERER_WEBGL)):"?"}}}Vs();k0();ct();No();Tn();Tn();var AE=`
  uniform vec3 day; ${ja}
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
  }`;function RE(n,e=2e4){let t=dy(e),i=t.FIELDS,r=new Nc(t.data,i).setUsage(ts),s=new tr;s.setAttribute("position",new De([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),s.setIndex([0,1,2,0,2,3]),["a","b","c","d","e","f"].forEach((c,u)=>s.setAttribute(c,new As(r,4,u*4))),s.instanceCount=0,n.colorSpace=qt,n.generateMipmaps=!0,n.minFilter=ii;let o=new Pe({transparent:!0,depthWrite:!1,depthTest:!0,blending:qn,blendSrc:ni,blendDst:pi,uniforms:{...Pt(),sheet:{value:n},now:{value:0},moved:{value:0}},vertexShader:`
      attribute vec4 a, b, c, d, e, f; uniform float now, moved; varying vec2 vUv; varying vec4 vC; varying float vGlow, vRag, vOwn; varying vec2 vSoft; varying vec4 vWater; varying float vOwnW;
      void main() {
        float age = now - a.w, k = age / max(c.x, 1.0);
        if (c.x < 0.5 || k < 0.0 || k >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; } 
        float dist = b.z > 0.0 ? (1.0 - exp(-b.z * age)) / b.z : age, size = mix(c.y, c.z, 1.0 - (1.0 - k) * (1.0 - k)) * mix(1.0, ${fn.fire.size.toFixed(2)}, step(0.4, d.w));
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
      uniform sampler2D sheet, grain; varying vec2 vUv; varying vec4 vC; varying float vGlow, vRag, vOwn; varying vec2 vSoft; varying vec4 vWater; varying float vOwnW; ${AE}
      void main() {
        if (vWater.w > 0.0) { vec4 s = splash(vWater.xy, vWater.z, vWater.w, vOwnW) * vec4(vC.rgb, 1.0); s.a *= vC.a; gl_FragColor = vec4(s.rgb * s.a, s.a); return; }
        if (vSoft.x < 5.0) { float a = max(0.0, 1.0 - dot(vSoft, vSoft)) * vC.a; gl_FragColor = vec4(vC.rgb * a, a * (1.0 - vGlow)); return; }
        float t = texture2D(sheet, vUv).r * (1.0 + vRag * (texture2D(grain, vUv * 1.3 + vOwn).r * 5.0 - 2.7)), solid = smoothstep(0.05, 0.62, t) * vC.a;
        float hot = step(0.4, vGlow) * vC.a; vec3 c = vC.rgb * mix(0.5, 1.25, t); 
        c = mix(c, vec3(1.25, 1.1, 0.8), smoothstep(0.45, 0.95, t * (0.5 + hot * 0.7)) * ${fn.fire.hot.toFixed(2)} * hot);
        gl_FragColor = vec4(c * solid, solid * (1.0 - vGlow));
      }`}),a=new ze(s,o);a.frustumCulled=!1,a.renderOrder=10;let l=0;return{object:a,add(c){for(let u of c)t.add(u)},prepare(){s.instanceCount=1},update(c,u){let{head:h,count:d}=t;h!==l&&(r.clearUpdateRanges(),h>l?r.addUpdateRange(l*i,(h-l)*i):(r.addUpdateRange(l*i,(e-l)*i),h&&r.addUpdateRange(0,h*i)),r.needsUpdate=!0,l=h),s.instanceCount=d,o.uniforms.now.value=c,o.uniforms.moved.value=u},clear(){t.clear(),l=0,r.clearUpdateRanges(),r.needsUpdate=!0,s.instanceCount=0}}}ct();var kI=540,CE=400,HI=700;function IE(n,e=0){if(e>1&&n/e>=CE&&n/e<=HI)return e;let t=Math.round(n/kI);return t>1&&n/t>=CE?t:1}function PE(n){let e=new zn(2,2),t=new Li(-1,1,1,-1,0,1),i=new ze(new ot(2,2),new Pe({depthTest:!1,depthWrite:!1,uniforms:{map:{value:e.texture}},vertexShader:"varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 at; void main() { gl_FragColor = vec4(texture2D(map, at).rgb, 1.0); }"})),r=new er().add(i);return i.frustumCulled=!1,{setSize(s,o){e.setSize(s*2,o*2)},draw(s,o){n.setRenderTarget(e),n.render(s,o),n.setRenderTarget(null),n.render(r,t)}}}Tn();vn();var zI=1080,li=n=>n/65536;async function LE(n,e,{looks:t},i,r,s){let o=new Kd({canvas:n,antialias:!1,preserveDrawingBuffer:!0});o.outputColorSpace=Zt,o.setClearColor(gf);let a=new mn(30,16/9,10,6e3),l=new er,c=90/Math.tan(Math.PI/12),u=new L,h=Cn.lerp;a.position.z=c;function d({behind:U=0,back:F=0,sink:Q=0},ue,q){let ee=U*1.47,z=h(c,165,U)*(1+.18*F);u.set((ue+50)*U,(q+16+Q)*U,0),a.position.set(u.x-Math.sin(ee)*z,u.y+14*U,Math.cos(ee)*z),U?a.lookAt(u):a.rotation.set(0,0,0)}let f=U=>new URL(U,document.baseURI).href,m=async U=>(await Gs(()=>new dp().loadAsync(f(U)))).scene,_=U=>Gs(()=>new Jr().loadAsync(f(`../art/${U}`))),[g,p,x]=await Promise.all([m("../../p3/art/ship.glb"),_("effects.webp"),i({ir:e,picture:_,model:U=>m(`../art/${U}`)})]),v=TE(e,t,g,x),y=RE(p);l.add(x.object,v.object,y.object);let S=_y(o,l);vy(l),l.add(S.object);let M=gE(o),b=wE(o.getContext()),E=-r,R=0,w=0,I=n.parentElement,B=new URLSearchParams(location.search).get("pixels")==="0"?null:PE(o),V=0,D=0,W=()=>{},k=()=>{V>1?B.draw(l,a):(o.render(l,a),M())};function C(){let U=Math.round(I.clientWidth*devicePixelRatio);if(!(!U||U===D)){if(D=U,V=B?IE(U*9/16,V):1,V>1){let[F,Q]=[U,U*9/16].map(ue=>Math.ceil(ue/V-.01));o.setPixelRatio(1),o.setSize(F,Q,!1),B.setSize(F,Q),Object.assign(n.style,{width:`${F*V/devicePixelRatio}px`,height:`${Q*V/devicePixelRatio}px`,imageRendering:"pixelated"})}else{let F=U/devicePixelRatio,Q=Math.round(F*9/16);o.setPixelRatio(Math.min(devicePixelRatio,2,zI/Q)),o.setSize(F,Q,!1),Object.assign(n.style,{width:"",height:"",imageRendering:""})}W()}}C(),new ResizeObserver(C).observe(I),addEventListener("resize",C);function N(){v.prepare(),x.render(new Int32Array(49312),0,0),y.prepare();let U=[];l.traverse(F=>{let{visible:Q,frustumCulled:ue}=F;U.push(()=>Object.assign(F,{visible:Q,frustumCulled:ue})),F.visible=!0,F.frustumCulled=!1}),S.render({at:new L(0,0,-4e3),radius:100,colour:new ye,strength:1},a,0),k();for(let F of U)F();y.clear()}N();let O=U=>{y.clear(),v.reset(),Ay(),E=U,R=w=0};return{chip:b,scene:l,at:O,prepare:N,sparks:y.add,memory:()=>`${o.info.memory.geometries} shapes, ${o.info.memory.textures} pictures, ${o.info.programs.length} shaders`,reset:()=>O(-r),tick(U,F){let Q=F[0],ue=E;E+=li(F[24]),v.tick(U,F);let q=x.tick({prev:U,cur:F,from:ue,moved:E}),ee=[...ly(U,F,e,t),...q.events];s(ee,F),y.add(q.births);for(let $ of ee){let K=$c($,t[$.kind],Q,E);y.add(K),K.length&&($.type==="blast"||$.type==="died"||$.type==="playerHit")&&wy($.x,$.y,$.z,E,Q,$.value??(t[$.kind]?.explosion==="big"?30:13))}for(let $=0;$<2048;$++){let K=en($),Y=li(F[K+3]),le=li(U[K+3]);F[K+0]&&U[K+0]&&le<=jt&&Y>jt&&Y-le<9&&y.add($c({type:"splash",kind:"",x:li(F[K+2]),y:Y,z:li(F[K+4])},{model:null,explosion:"none",splash:9},Q,E))}let z=[];for(let $=0;$<512;$++){let K=ke($);if(!F[K+0])continue;let Y=F[K+2],le=e.enemyNames[Y],te=li(F[K+4]),xe=li(F[K+5]);z.push(le),!(!U[K+0]||U[K+1]!==F[K+1])&&y.add(Ka({kind:le,x:x.aside?x.aside(te-160,-li(F[K+6]))+160:te,y:xe,z:li(F[K+6]),vx:te-li(U[K+4]),vy:xe-li(U[K+5]),health:F[K+3]/e.enemies[Y*4]},t[le],Q,E))}w<5&&y.add(gy(li(F[3]),li(F[4]),Q,E)),R=vE(R,ee,z,t,q.shake)},render(U,F,Q){let ue=F[0]+Q-1,q=E+li(F[24])*(Q-1),ee=x.render(F,ue,q),z=$=>li(U[$])+li(F[$]-U[$])*Q;w=ee.rise,d(ee,z(3)-160,90-z(4)),a.position.x+=R*Math.sin(ue*1.9),a.position.y+=R*Math.sin(ue*2.7+1),v.render(U,F,Q,q,ee.heat),y.update(ue,q),b.time(()=>{S.render(Py(a.position),a,ue),k()}),W=k}}}var Xi=n=>document.getElementById(n),Jg=1e3/60;async function NE({stage:n,scene:e},t){let{params:i,fight:r=!1}=t,s=i.has("silent")||i.has("replay")?null:yg(n),{createScene:o}=await e(),a=await np(n,sp,r),l=ip(a,n.origin),c=Xi("view"),u=j1(Xi("over"),a,n),h=J1(Xi("rules")),d,f=null,m=null,_=!1;async function g(){_=!1;try{m??=bg(),f=await lE(n,a,s,m),v&&f.go(v)}catch(b){throw _=!0,b}}let p=await LE(c,a,n,o,l.distance,(b,E)=>{u.tick(E)&&f?.radio(),f?.events(b)}),x=await X1(p.scene);p.prepare();let v=null,y=null,S=!1;function M(){let b=d.state.slice(),E=1e5,R=-E,w=performance.now(),I=!0,B=requestAnimationFrame(function V(D){for(let W=0;W<2&&D-w>=Jg;W++,w+=Jg)b[0]=++R||(R=-E),p.tick?.(b,b),x.tick();D-w>=Jg&&(w=D),x.render(b,b,1,d.rules),p.render(b,b,1),I&&t.waiting?.(),I=!1,B=requestAnimationFrame(V)});return()=>{cancelAnimationFrame(B),t.leaving?.(c),p.reset?.(),u.reset(),h.tick(d)}}await H1({ir:a,canvas:c,hud:t.hud,params:i,device:t.touch,create(b,E){return d=Wx(b,E,t.settings()),v=y=null,t.begin?.(d),d},view:{reset(){t.reset?.(),p.reset?.(),u.reset(),f?.reset(),h.tick(d)},tick(b,E){let{rules:R,happened:w}=d,I=R.over&&!w.length;t.tick?.(E),S=w.some(W=>W.type==="continue"),S?(p.at(R.distance-l.distance),u.reset(),f?.reset(),(v=y)&&f?.go(v)):I||(v=Yo(E,a,n.music)??v,p.tick?.(b,E),x.tick());let B=E[3]/65536,V=E[4]/65536,D=R.distance-l.distance;for(let W of w)W.type==="checkpoint"&&(y=v),(W.type==="shield lost"||W.type==="shield back"||W.type==="life lost"||W.type==="continue")&&x.flash(),(W.type==="life lost"||W.type==="over")&&(p.sparks($c({type:"blast",kind:"player",x:B,y:V,z:0,value:26},void 0,E[0],D)),f?.play("boom-machine",.45)),(W.type==="power-up"||W.type==="extra life")&&f?.play("powerup",.9),W.type==="credits"&&f?.play("powerup",.45);h.tick(d)},render(b,E,R){let w=S||d.rules.over?E:b,I=w===E?1:R;x.render(w,E,I,d.rules),p.render(w,E,I)}},startAudio:async()=>{let b=t.ready&&M();if(s&&(await s.ready,await G1(g,8e3,w=>{console.warn("no sound:",w),t.silent?.()})),await t.ready?.(),b?.(),!m)return null;let{ctx:E,hold:R}=m;return t.touch?.sound({hold:R,mute:()=>f?.mute(),again(){_&&g().catch(w=>console.warn("no sound:",w))}}),{ctx:E,get music(){return f?.audio.music},get cues(){return f?.audio.cues??[]},tick(w,I){!S&&!d.rules.over&&f?.audio.tick(w,I)}}}})}var Zo=Xi("go"),xp=K1(Xi("screen"));/iPhone|iPod/.test(navigator.userAgent)&&document.body.classList.add("iphone");var GI=()=>new Promise(n=>{Zo.disabled=!1,Zo.textContent="Start",Zo.onclick=async()=>{let e=xp.sideways();Zo.textContent="Turn your phone",await e,Zo.textContent="Start",n()},addEventListener("keydown",e=>{(e.code==="Enter"||e.code==="Space")&&n()})}),vp=Xi("shade"),DE=document.querySelector("#front svg"),gp=new Image;function OE(){let[n,e]=[320,Math.round(320*innerHeight/innerWidth)],t=parseFloat(getComputedStyle(Xi("front")).fontSize)*n/innerWidth;Object.assign(vp,{width:n,height:e});let i=vp.getContext("2d"),r=i.createLinearGradient(0,0,0,e),s=i.createRadialGradient(0,0,0,0,0,1);for(let[o,a]of[[0,"#0b1016b0"],[.45,"#0b101670"],[.7,"#0b101640"],[.9,"#0b1016e0"],[1,"#0b1016e0"]])r.addColorStop(o,a);s.addColorStop(.45,"#080d18b8"),s.addColorStop(1,"#080d1800"),i.fillStyle=r,i.fillRect(0,0,n,e),i.translate(n/2,e*.275),i.scale(40*t,6.5*t),i.fillStyle=s,i.fillRect(-1,-1,2,2)}OE();addEventListener("resize",OE);gp.src=`data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(DE).replace("<svg",'<svg width="1950" height="240"'))}`;var Qg,UE=!1,ex=0;addEventListener("pointerdown",n=>{n.pointerType==="touch"&&ex>60&&!xp.paused()&&!n.target.closest("#pads")&&dispatchEvent(new KeyboardEvent("keydown",{key:"Enter"}))});addEventListener("keydown",n=>{(n.code==="F9"||n.key==="Enter"&&UE&&!Qg?.rules.ended)&&n.stopImmediatePropagation()},!0);try{await NE(Object.values(F1).find(n=>n.stage.legs),{params:new URLSearchParams,hud:document.createElement("div"),settings:()=>Vx,begin(n){Qg=n,ex=0},tick(){Qg?.rules.ended&&ex++},touch:xp,ready:GI,waiting(){Xi("front").classList.add("seen")},leaving(n){let e=Xi("old"),t=e.getContext("2d"),i=e.getBoundingClientRect(),r=devicePixelRatio,s=(o,{left:a,top:l,width:c,height:u})=>t.drawImage(o,(a-i.left)*r,(l-i.top)*r,c*r,u*r);Object.assign(e,{width:Math.round(i.width*r),height:Math.round(i.height*r)}),t.imageSmoothingEnabled=n.style.imageRendering!=="pixelated",s(n,n.getBoundingClientRect()),t.imageSmoothingEnabled=!0,s(vp,vp.getBoundingClientRect()),gp.complete&&gp.naturalWidth&&s(gp,DE.getBoundingClientRect()),Xi("front").hidden=UE=!0,document.body.classList.add("playing"),xp.play(),setTimeout(()=>{e.hidden=!0,e.width=0},700)}})}catch(n){console.error(n),document.body.classList.remove("playing"),Xi("front").hidden=!1,n instanceof _u?window.lost():(Zo.disabled=!0,Zo.textContent="This browser cannot run the game")}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
