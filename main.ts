import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OUT='/output'}=process.env;
const X=c=>({e:{D:'#DIV/0!',V:'#VALUE!',R:'#REF!',N:'#NAME?',A:'#N/A',U:'#NUM!',C:'#CIRC!'}[c]}),E=v=>v&&v.e,T=c=>{throw c.e?c:X(c)};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,EP=Date.UTC(1899,11,30);
let M,F,get,m;
const tn=v=>typeof v==='number'?v:v===null?0:E(v)?T(v):typeof v==='boolean'?+v:(m=NT.exec(v))===null?T('V'):m[2]?+m[1]/100:+m[1];
const tt=v=>typeof v==='string'?v:v===null?'':E(v)?T(v):typeof v==='boolean'?v?'TRUE':'FALSE':v===0?'0':String(Number(v.toPrecision(15)));
const tb=v=>typeof v==='boolean'?v:E(v)?T(v):v===null?false:typeof v==='number'?v!==0:(m=v.toUpperCase())==='TRUE'?true:m==='FALSE'?false:T('V');
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2,ord=(a,b)=>{if(E(a))T(a);if(E(b))T(b);if(a===null)a=[0,'',false][rk(b)];if(b===null)b=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return+a<+b?-1:+a>+b?1:0},fin=x=>Number.isFinite(x)?x:X('U');
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function parse(src){
 const ts=[];let i=0,t;
 TOK.lastIndex=0;
 while(TOK.lastIndex<src.length&&(t=TOK.exec(src)))ts.push(t);
 const op=v=>ts[i]&&ts[i][5]===v;
 const bin=(n,o)=>()=>{let a=n();while(ts[i]&&o.includes(ts[i][5]))a=['b',ts[i++][5],a,n()];return a};
 const prim=()=>{
  const t=ts[i++];
  if(t[1])return['l',+t[1]];
  if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
  if(t[3]){
   const s=t[3].replaceAll('$','').split(':'),p=s[0],q=s[1]||s[0],A=p.charCodeAt(0)-64,a=+p.slice(1),B=q.charCodeAt(0)-64,b=+q.slice(1);
   return['g',[A<B?A:B,a<b?a:b,A<B?B:A,a<b?b:a],!s[1]];
  }
  if(t[4]){
   const w=t[4].toUpperCase();
   if(op('(')){i++;const a=[];for(;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}
   return['l',w==='TRUE'?true:w==='FALSE'?false:X('N')];
  }
  const e=cmp();return i++,e;
 };
 const pct=()=>{let a=op('-')||op('+')?['n',ts[i++][5],pct()]:prim();while(op('%')){i++;a=['p',a]}return a};
 const cmp='^|*/|+-|&|=<><><=>='.split('|').reduce((f,o)=>bin(f,o),pct);
 return cmp();
}
const rectOf=n=>n[0]==='g'?n[1]:null,cellsOf=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o},nums=a=>{const o=[];for(const x of a){const q=rectOf(x);if(q!==null){for(const v of cellsOf(q)){if(E(v))T(v);if(typeof v==='number')o.push(v)}}else o.push(tn(ev(x)))}return o},lookup=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||E(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k;continue}if(t===1?o<=0:o>=0)f=k;else break}return f};
function bn(o,a,b){
 if(o==='&')return tt(a)+tt(b);
 if('=<>'.includes(o[0])){const r=ord(a,b);return r?o[0]===(r<0?'<':'>')||o==='<>' :o[1]==='='||o[0]==='='}
 const x=tn(a),y=tn(b);
 if(o==='/')return y===0?X('D'):fin(x/y);
 const p=Math.pow(x,y);
 if(o==='^')return Number.isNaN(p)||x===0&&y===0?X('U'):x===0&&y<0?X('D'):fin(p);
 return fin(o==='+'?x+y:o==='-'?x-y:x*y);
}
function ev(n){
 const k=n[0];
 if(k==='l')return n[1];
 if(k==='g')return n[2]?get(n[1][0],n[1][1]):X('V');
 if(k==='n')return n[1]==='+'?ev(n[2]):-tn(ev(n[2]))||0;
 if(k==='p')return tn(ev(n[1]))/100;
 if(k==='f')return(FN[n[1]]||(()=>X('N')))(n[2]);
 const a=ev(n[2]);
 if(E(a))return a;
 return bn(n[1],a,ev(n[3]));
}
const ar=(a,l,h)=>{if(a.length<l||a.length>h)T('V')},rec=a=>{const q=rectOf(a);if(q===null)T('V');return q},iv=a=>Math.trunc(tn(ev(a))),side=(a,l)=>{ar(a,1,2);const t=tt(ev(a[0]));const n=a.length===2?iv(a[1]):1;if(n<0)T('V');return l?t.slice(0,n):n===0?'':t.slice(-n)},part=(a,k)=>{ar(a,1,1);const n=iv(a[0]);if(n<61||n>2958465)T('U');const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const FN={
 SUM:a=>fin(nums(a).reduce((s,v)=>s+v,0)),
 AVERAGE:a=>{const x=nums(a);if(!x.length)T('D');return fin(x.reduce((s,v)=>s+v,0)/x.length)},
 MIN:a=>{const x=nums(a);return x.length?Math.min(...x):0},
 MAX:a=>{const x=nums(a);return x.length?Math.max(...x):0},
 COUNT:a=>{let n=0;for(const x of a){const q=rectOf(x);if(q!==null){for(const v of cellsOf(q))if(typeof v==='number')n++;continue}let v;try{v=ev(x)}catch{continue}if(typeof v==='number'||typeof v==='boolean'||typeof v==='string'&&NT.test(v))n++}return n},
 IF:a=>{ar(a,2,3);return tb(ev(a[0]))?ev(a[1]):a.length===3?ev(a[2]):false},
 VLOOKUP:a=>{ar(a,3,4);const v=ev(a[0]);if(E(v))T(v);if(v===null)T('A');const q=rec(a[1]);const c=iv(a[2]);const p=a.length===4?tb(ev(a[3])):true;if(c<1)T('V');if(c>q[2]-q[0]+1)T('R');const k=lookup(v,cellsOf([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)T('A');return get(q[0]+c-1,q[1]+k)},
 INDEX:a=>{ar(a,2,3);const q=rec(a[0]);let r=iv(a[1]),c=1;if(a.length===3)c=iv(a[2]);else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)T('V');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)T('R');return get(q[0]+c-1,q[1]+r-1)},
 MATCH:a=>{ar(a,2,3);const v=ev(a[0]);if(E(v))T(v);if(v===null)T('A');const q=rec(a[1]);let t=1;if(a.length===3)t=Math.sign(iv(a[2]));if(q[1]!==q[3]&&q[0]!==q[2])T('A');const k=lookup(v,cellsOf(q),t);if(k<0)T('A');return k+1},
 CONCAT:a=>{let s='';for(const x of a){const q=rectOf(x);for(const v of q!==null?cellsOf(q):[ev(x)])s+=tt(v)}return s},
 LEFT:a=>side(a,1),
 RIGHT:a=>side(a,0),
 LEN:a=>{ar(a,1,1);return tt(ev(a[0])).length},
 DATE:a=>{ar(a,3,3);const y=iv(a[0]),mo=iv(a[1]),d=iv(a[2]);if(y<1900||y>9999)T('U');const s=(Date.UTC(y,mo-1,d)-EP)/864e5;if(!(s>=61&&s<=2958465))T('U');return s},
 YEAR:a=>part(a,0),
 MONTH:a=>part(a,1),
 DAY:a=>part(a,2),
};
const dep=(n,o)=>{if(n[0]==='g'){const q=n[1];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const x=M[r*32+c];if(x&&x.ast)o.add(x)}}else for(const a of n[0]==='f'?n[2]:n.filter(Array.isArray))dep(a,o)},fmt=v=>v&&v.e?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+(v||0),cv=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const hit=(f,t,s)=>{for(const g of f.d)if(g===t||!s.has(g)&&(s.add(g),hit(g,t,s)))return 1;return 0};
function workbook(text){
 M=[];F=[];
 for(const line of text.split('\n')){
  if(!line)continue;
  const[ref,s]=line.split('\t');
  const x={c:ref.charCodeAt(0)-64,r:+ref.slice(1),ref};
  if(s[0]==='='){x.ast=parse(s.slice(1));F.push(x)}else x.v=cv(s);
  M[x.r*32+x.c]=x;
 }
 for(const f of F){f.d=new Set();dep(f.ast,f.d)}
 const Y=new Set();
 for(const f of F)if(hit(f,f,new Set()))Y.add(f);
 get=(c,r)=>{
  const x=M[r*32+c];
  if(!x)return null;
  if(!x.ast||x.v!==undefined)return x.v;
  if(Y.has(x))return X('C');
  try{x.v=ev(x.ast)??0}catch(e){x.v=e.e?e:X('V')}
  return x.v;
 };
 return F.map(x=>x.ref+'\t'+fmt(get(x.c,x.r))+'\n').join('');
}
for(const d of readdirSync(IN).sort()){mkdirSync(OUT+'/'+d,{recursive:!0});writeFileSync(OUT+'/'+d+'/values.txt',workbook(readFileSync(IN+'/'+d+'/workbook.txt')+''))}
