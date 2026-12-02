import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const VE={e:'#VALUE!'},NE={e:'#NUM!'},DE={e:'#DIV/0!'},RE={e:'#REF!'},AE={e:'#N/A'},ME={e:'#NAME?'},CE={e:'#CIRC!'};
const isE=v=>v?.e;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const YD=n=>{const t=new Date(n*864e5-22091616e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]};
const rc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const rr=s=>{const p=s.replaceAll('$','').split(':'),a=rc(p[0]);if(p.length<2)return a;const b=rc(p[1]);return[a[0],a[1],b[0],b[1]]};
const con=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const fmt=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v==null?'0':''+(v||0);
function tok(s){const t=[];let m;T.lastIndex=0;while(T.lastIndex<s.length&&(m=T.exec(s))){if(m[1])t.push(['l',+m[1]]);else if(m[2])t.push(['l',m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3])t.push(['r',rr(m[3])]);else if(m[4])t.push(['w',m[4].toUpperCase()]);else t.push(['o',m[5]])}return t}
function run(x){
const C=new Map(),ol=[],ing=new Set();
for(const l of x.split('\n')){if(!l)continue;const q=l.indexOf('\t'),k=l.slice(0,q),s=l.slice(q+1),f=s[0]=='=';const c={k,c:rc(k)[0],r:rc(k)[1],f,s:f?s.slice(1):null};if(f)ol.push(c);else c.v=con(s);C.set(c.r*32+c.c,c)}
const val=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.v!==undefined)return x.v;if(ing.has(x))return CE;ing.add(x);x.v=evf(x)??0;ing.delete(x);return x.v};
const res=v=>Array.isArray(v)?v.length<3?val(v[0],v[1]):VE:v;
let m;
const num=v=>(v=res(v),typeof v=='number'?v:v===null?0:isE(v)?v:typeof v=='boolean'?v?1:0:(m=NR.exec(v))?+m[1]/(m[2]?100:1):VE);
const txt=v=>(v=res(v),typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15)));
const boo=v=>(v=res(v),typeof v=='boolean'?v:isE(v)?v:v===null?false:typeof v=='number'?v!=0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:VE);
const fin=x=>isFinite(x)?x:NE;
const rnk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const ord=(a,b)=>{if(a==null||b==null){a=a??z(b);b=b??z(a)}const x=rnk(a),y=rnk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
const rect=n=>Array.isArray(n)?n.length<3?[n[0],n[1],n[0],n[1]]:n:null;
const cof=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(val(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rect(n);for(const v of q?cof(q):[n]){const u=q?v:num(v);if(isE(u))return u;typeof u=='number'&&o.push(u)}}return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||isE(x)||rnk(x)!=rnk(v))continue;const o=ord(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const wn=v=>(v=num(v),isE(v)?v:Math.trunc(v));
const ck=(a,l,h)=>a.length<l||a.length>h;
const side=(a,l)=>{if(ck(a,1,2))return VE;const t=txt(a[0]);if(isE(t))return t;const n=a.length==2?wn(a[1]):1;if(isE(n))return n;if(n<0)return VE;return l?t.slice(0,n):t.slice(-n||t.length)};
const part=(a,k)=>{if(a.length!=1)return VE;const n=wn(a[0]);return isE(n)?n:n<61||n>2958465?NE:YD(n)[k]};
const ag=(a,k)=>{const x=nums(a);if(isE(x))return x;if(k>1)return x.length?k==2?Math.min(...x):Math.max(...x):0;const s=x.reduce((p,y)=>p+y,0);return k?x.length?fin(s/x.length):DE:fin(s)};
const FN={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=rect(x);for(const v of q?cof(q):[x]){if(typeof v=='number')n++;else if(!q&&(typeof v=='boolean'||typeof v=='string'&&!isE(num(v))))n++}}return n},
IF:a=>{if(ck(a,2,3))return VE;const c=boo(a[0]);if(isE(c))return c;return c?res(a[1]):a.length==3?res(a[2]):false},
VLOOKUP:a=>{if(ck(a,3,4))return VE;const v=res(a[0]);if(isE(v))return v;if(v===null)return AE;const q=rect(a[1]);if(!q)return VE;const c=wn(a[2]);if(isE(c))return c;const p=a.length==4?boo(a[3]):true;if(isE(p))return p;if(c<1||c>q[2]-q[0]+1)return c<1?VE:RE;const k=look(v,cof([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?AE:val(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(ck(a,2,3))return VE;const q=rect(a[0]);if(!q)return VE;let r=wn(a[1]),c=1;if(isE(r))return r;if(a.length==3){c=wn(a[2]);if(isE(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1|c<1|r>q[3]-q[1]+1|c>q[2]-q[0]+1)return r<1|c<1?VE:RE;return val(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(ck(a,2,3))return VE;const v=res(a[0]);if(isE(v))return v;if(v===null)return AE;const q=rect(a[1]);if(!q)return VE;let t=a.length==3?wn(a[2]):1;if(isE(t))return t;t=Math.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return AE;const k=look(v,cof(q),t);return k<0?AE:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q?cof(q):[x]){const t=txt(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(a.length!=1)return VE;const t=txt(a[0]);return isE(t)?t:t.length},
DATE:a=>{if(a.length!=3)return VE;const p=a.map(wn),e=p.find(isE);if(e)return e;if(p[0]<1900||p[0]>9999)return NE;const s=(Date.UTC(p[0],p[1]-1,p[2])+22091616e5)/864e5;return s>60&&s<2958466?s:NE},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
const bn=(o,a,b)=>{
if(o=='&'){const s=txt(a);if(isE(s))return s;const t=txt(b);return isE(t)?t:s+t}
if('<>='.includes(o[0])){if(isE(a))return a;if(isE(b))return b;const r=ord(a,b);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}
const x=num(a);if(isE(x))return x;const y=num(b);if(isE(y))return y;
if(o=='/')return y==0?DE:fin(x/y);
if(o=='^'){if(!x)return!y?NE:y<0?DE:0;const p=Math.pow(x,y);return Number.isNaN(p)?NE:fin(p)}
return fin(o=='+'?x+y:o=='-'?x-y:x*y)};
const evf=c=>{
const t=tok(c.s);let i=0;
for(const k of t)if(k[0]=='r'){const p=k[1],q=p.length<3?[p[0],p[1],p[0],p[1]]:p;if(c.c>=q[0]&&c.c<=q[2]&&c.r>=q[1]&&c.r<=q[3])return CE}
const op=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v;
const ex=p=>{let a=pc();while(P[t[i]?.[1]]>p){const o=t[i++][1];a=bn(o,res(a),res(ex(P[o])))}return a};
const pc=()=>{let a=un();while(op('%')){i++;a=num(res(a));if(isE(a))return a;a/=100}return a};
const un=()=>{if(op('-')||op('+')){const o=t[i++][1],v=res(un());if(o=='+')return v;const x=num(v);return isE(x)?x:-x||0}return prim()};
const prim=()=>{
const x=t[i++];
if(x[0]=='l')return x[1];
if(x[0]=='r')return x[1];
if(x[0]=='w'){
if(op('(')){i++;const a=[];while(!op(')')){a.push(ex(0));if(!op(','))break;i++}i++;const f=FN[x[1]];return f?f(a):ME}
return x[1]=='TRUE'?true:x[1]=='FALSE'?false:ME}
const e=ex(0);i++;return e};
return res(ex(0))};
return ol.map(c=>c.k+'\t'+fmt(val(c.c,c.r))+'\n').join('')}
fs.readdirSync(I).forEach(d=>{fs.mkdirSync(O+'/'+d,{recursive:!0});fs.writeFileSync(O+'/'+d+'/values.txt',run(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')))})
