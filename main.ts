import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',F=Math.floor;
const DV={e:'#DIV/0!'},VL={e:'#VALUE!'},RF={e:'#REF!'},NM={e:'#NAME?'},NA={e:'#N/A'},NU={e:'#NUM!'},CI={e:'#CIRC!'};
const isErr=v=>typeof v?.e=='string';
const fin=x=>Number.isFinite(x)?x:NU;
const EB=Date.UTC(1899,11,30);
const CD=s=>{const t=new Date(EB+s*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(isErr(v))throw v;if(typeof v=='boolean')return v?1:0;const m=NR.exec(v);if(!m)throw VL;return m[1]/(m[2]?100:1)};
const T=v=>{if(typeof v=='string')return v;if(v==null)return '';if(isErr(v))throw v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return v==0?'0':''+(+v.toPrecision(15))};
const B=v=>{if(typeof v=='boolean')return v;if(isErr(v))throw v;if(v==null)return false;if(typeof v=='number')return v!=0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:(()=>{throw VL})()};
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const C=(a,b)=>{if(a==null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b==null)b=typeof a=='number'?0:typeof a=='string'?'':false;const x=R(a),y=R(b);if(x!=y)return x<y?-1:1;if(x==1){const l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:l>m?1:0}return a<b?-1:a>b?1:0};
const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let H;
function P(s,X,Y){H=0;const t=[];let m,i=0;K.lastIndex=0;while(K.lastIndex<s.length&&(m=K.exec(s)))t.push(m);
const o=v=>t[i]?.[5]==v;
const b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const p=()=>{const q=t[i++];if(q[1])return['l',+q[1]];if(q[2])return['l',q[2].slice(1,-1).replaceAll('""','"')];if(q[3]){const[a,z]=q[3].replaceAll('$','').split(':').map(at),G=z?['g',Math.min(a[0],z[0]),Math.min(a[1],z[1]),Math.max(a[0],z[0]),Math.max(a[1],z[1])]:['r',a[0],a[1],a[0],a[1]];if(X>=G[1]&&X<=G[3]&&Y>=G[2]&&Y<=G[4])H=1;return G}if(q[4]){const w=q[4].toUpperCase(),A=[];if(!o('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['w',w];for(i++;!o(')');o(',')&&i++)A.push(c());i++;return['f',w,A]}const e=c();i++;return e};
const u=()=>(o('-')||o('+')?['n',t[i++][5],u()]:p());
const pc=()=>{let a=u();for(;o('%');i++)a=['p',a];return a};
const c=b(b(b(b(b(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return c()}
function W(x){
const M={},O=[];
for(const l of x.split('\n')){if(!l)continue;const[r,s]=l.split('\t'),[c,w]=at(r),y={c,r:w,k:w*32+c};
if(s[0]=='='){y.a=P(s.slice(1),c,w);if(H)y.v=CI;O.push(r)}else y.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M[y.k]=y}
const g=(c,r)=>{const y=M[r*32+c];if(!y)return null;if(!y.a)return y.v;if(y.v!==undefined)return y.v;if(y.b)return CI;y.b=1;let v;try{v=E(y.a)}catch(e){v=e}if(v==null)v=0;y.v=v;y.b=0;return y.v};
const q=n=>n[0]=='g'||n[0]=='r'?n.slice(1):null;
const A=z=>{for(let r=z[1];r<=z[3];r++)for(let c=z[0];c<=z[2];c++){const y=M[r*32+c];if(y&&y.b)throw CI}const o=[];for(let r=z[1];r<=z[3];r++)for(let c=z[0];c<=z[2];c++)o.push(g(c,r));return o};
const U=a=>{const o=[];for(const n of a){const z=q(n);if(z){for(const v of A(z)){if(isErr(v))throw v;if(typeof v=='number')o.push(v)}}else o.push(N(E(n)))}return o};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||v==null||isErr(x)||isErr(v)||R(x)!=R(v))continue;const o=C(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const I2=x=>Math.trunc(N(E(x)));
const n=(a,l,h)=>a.length>=l&&a.length<=h;
const e2=x=>{try{return E(x)}catch(e){return null}};
function d(a,left){if(!n(a,1,2))return VL;const t=T(E(a[0]));const m=a.length==2?I2(a[1]):1;if(m<0)return VL;return left?t.slice(0,m):m==0?'':t.slice(-m)}
function y(a,k){if(!n(a,1,1))return VL;let e=N(E(a[0]));e=F(e);if(e<61||e>2958465)return NU;return CD(e)[k]}
const J={
SUM:a=>fin(U(a).reduce((s,v)=>s+v,0)),
AVERAGE:a=>{const x=U(a);return x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):DV},
MIN:a=>{const x=U(a);return x.length?Math.min(...x):0},
MAX:a=>{const x=U(a);return x.length?Math.max(...x):0},
COUNT:a=>{let e=0;for(const x of a){const z=q(x);if(z){for(const v of A(z))if(typeof v=='number')e++;continue}const v=e2(x);if(typeof v=='number')e++;else if(typeof v=='boolean'||(typeof v=='string'&&NR.test(v)))e++}return e},
IF:a=>{if(!n(a,2,3))return VL;const c=B(E(a[0]));return c?E(a[1]):a.length==3?E(a[2]):false},
VLOOKUP:a=>{if(!n(a,3,4))return VL;const v=E(a[0]);if(isErr(v))return v;if(v==null)return NA;const z=q(a[1]);if(!z)return VL;const o=I2(a[2]);const p=a.length==4?B(E(a[3])):true;if(o<1)return VL;if(o>z[2]-z[0]+1)return RF;const k=L(v,A([z[0],z[1],z[0],z[3]]),p?1:0);if(k<0)return NA;return g(z[0]+o-1,z[1]+k)},
INDEX:a=>{if(!n(a,2,3))return VL;const z=q(a[0]);if(!z)return VL;let r=I2(a[1]);let o=1;if(a.length==3)o=I2(a[2]);else if(z[1]==z[3]&&z[2]>z[0]){o=r;r=1}if(r<1||o<1)return VL;if(r>z[3]-z[1]+1||o>z[2]-z[0]+1)return RF;return g(z[0]+o-1,z[1]+r-1)},
MATCH:a=>{if(!n(a,2,3))return VL;const v=E(a[0]);if(isErr(v))return v;if(v==null)return NA;const z=q(a[1]);if(!z)return VL;let t=1;if(a.length==3){t=I2(a[2]);t=Math.sign(t)}if(z[1]!=z[3]&&z[0]!=z[2])return NA;const k=L(v,A(z),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const x of a){const z=q(x);for(const v of z?A(z):[E(x)])s+=T(v)}return s},
LEFT:a=>d(a,1),RIGHT:a=>d(a,0),
LEN:a=>{if(!n(a,1,1))return VL;return T(E(a[0])).length},
DATE:a=>{if(!n(a,3,3))return VL;const p=[];for(const x of a)p.push(I2(x));const[y,m,e]=p;if(y<1900||y>9999)return NU;const o=y*12+m-1,j=F(o/12),s=(Date.UTC(j+400,o-j*12,1)-EB)/864e5-146097+e-1;if(s<61||s>2958465)return NU;return s},
YEAR:a=>y(a,0),MONTH:a=>y(a,1),DAY:a=>y(a,2)};
function Z(o,a,b){
if(o=='&')return T(a)+T(b);
if('><='.includes(o[0])){if(isErr(a))return a;if(isErr(b))return b;const e=C(a,b);return o=='='?e==0:o=='<>'?e!=0:o=='<'?e<0:o=='>'?e>0:o=='<='?e<=0:e>=0}
const x=N(a),y=N(b);
if(o=='+')return fin(x+y);if(o=='-')return fin(x-y);if(o=='*')return fin(x*y);if(o=='/')return y==0?DV:fin(x/y);
if(x==0&&y==0)return NU;if(x==0&&y<0)return DV;const p=x**y;return Number.isNaN(p)?NU:fin(p)}
function E(n){const k=n[0];
if(k=='l')return n[1];
if(k=='r')return g(n[1],n[2]);
if(k=='g')return VL;
if(k=='w')return NM;
if(k=='n'){const v=E(n[2]);if(n[1]=='+')return v;const x=N(v);return x==0?0:-x}
if(k=='p')return N(E(n[1]))/100;
if(k=='f'){const f=J[n[1]];return typeof f=='function'?f(n[2]):NM}
return Z(n[1],E(n[2]),E(n[3]))}
const f=v=>isErr(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v==null?'0':String(v==0?0:v);
return O.map(r=>{const[c,w]=at(r);return r+'\t'+f(g(c,w))+'\n'}).join('')}
for(const i of readdirSync(I).sort()){const o=O+'/'+i;mkdirSync(o,{recursive:true});writeFileSync(o+'/values.txt',W(readFileSync(I+'/'+i+'/workbook.txt','utf8')))}
