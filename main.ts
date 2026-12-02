import fs from"node:fs";
const{MAKEFUN_INPUT_DIR:ID="/input",MAKEFUN_OUTPUT_DIR:OD="/output"}=process.env;
const EC={D:"DIV/0!",V:"VALUE!",R:"REF!",N:"NAME?",A:"N/A",U:"NUM!",C:"CIRC!"};
const MK=c=>({e:"#"+EC[c]}),TH=c=>{throw c.e?c:MK(c)},IE=v=>v&&v.e;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,EP=Date.UTC(1899,11,30);
let M,F,G,m;
const num=v=>typeof v=="number"?v:v===null?0:IE(v)?TH(v):typeof v=="boolean"?+v:(m=NR.exec(v))?m[2]?+m[1]/100:+m[1]:TH("V");
const txt=v=>typeof v=="string"?v:v===null?"":IE(v)?TH(v):typeof v=="boolean"?v?"TRUE":"FALSE":""+(+v.toPrecision(15));
const boo=v=>typeof v=="boolean"?v:IE(v)?TH(v):v===null?false:typeof v=="number"?v!==0:(v=v.toUpperCase())==="TRUE"||v==="FALSE"?v==="TRUE":TH("V");
const rk=v=>typeof v=="number"?0:typeof v=="string"?1:2;
const ord=(a,b)=>{if(IE(a))TH(a);if(IE(b))TH(b);a=a??[0,"",false][rk(b)];b=b??[0,"",false][rk(a)];const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return+a<+b?-1:+a>+b?1:0};
const fin=x=>isFinite(x)?x:MK("U");
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const rc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function prs(src){
 const ts=[];let i=0,t;
 TK.lastIndex=0;
 while(TK.lastIndex<src.length&&(t=TK.exec(src)))ts.push(t);
 const op=v=>ts[i]&&ts[i][5]===v;
 const bin=(n,o)=>()=>{let a=n();while(ts[i]&&o.includes(ts[i][5]))a=["o",ts[i++][5],a,n()];return a};
 const prim=()=>{
  const t=ts[i++];
  if(t[1])return["v",+t[1]];
  if(t[2])return["v",t[2].slice(1,-1).replace(/""/g,'"')];
  if(t[3]){
   const s=t[3].replace(/\$/g,"").split(":"),p=rc(s[0]),q=rc(s[1]||s[0]);
   return["r",[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])],!s[1]];
  }
  if(t[4]){
   const w=t[4].toUpperCase();
   if(op("(")){i++;const a=[];for(;!op(")");op(",")&&i++)a.push(cm());i++;return["c",w,a]}
   return["v",w==="TRUE"?true:w==="FALSE"?false:MK("N")];
  }
  const e=cm();return i++,e;
 };
 const pct=()=>{let a=op("-")||op("+")?["u",ts[i++][5],pct()]:prim();while(op("%")){i++;a=["q",a]}return a};
 const cm="^|*/|+-|&|=<><><=>=".split("|").reduce((f,o)=>bin(f,o),pct);
 return cm();
}
const rct=n=>n[0]==="r"?n[1]:null;
const cells=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(G(c,r));return o};
const nums=a=>{const o=[];for(const x of a){const q=rct(x);if(q!==null){for(const v of cells(q)){if(IE(v))TH(v);if(typeof v==="number")o.push(v)}}else o.push(num(ev(x)))}return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||IE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(!o)return k;continue}if(t===1?o<=0:o>=0)f=k;else break}return f};
function bn(o,a,b){
 if(o==="&")return txt(a)+txt(b);
 if("=<>".includes(o[0])){const r=ord(a,b);return r===0?o[0]==="="||o[1]==="=":r<0?o[0]==="<"||o==="<>" :o[0]===">"||o==="<>"}
 const x=num(a),y=num(b);
 if(o==="/")return y===0?MK("D"):fin(x/y);
 if(o==="^"){const p=Math.pow(x,y);return isNaN(p)||x===0&&y===0?MK("U"):x===0&&y<0?MK("D"):fin(p)}
 return fin(o==="+"?x+y:o==="-"?x-y:x*y);
}
function ev(n){
 const k=n[0];
 if(k==="v")return n[1];
 if(k==="r")return n[2]?G(n[1][0],n[1][1]):MK("V");
 if(k==="u")return n[1]==="+"?ev(n[2]):-num(ev(n[2]))||0;
 if(k==="q")return num(ev(n[1]))/100;
 if(k==="c")return(FN[n[1]]||(()=>MK("N")))(n[2]);
 const a=ev(n[2]);
 if(IE(a))return a;
 return bn(n[1],a,ev(n[3]));
}
const ar=(a,l,h)=>{if(a.length<l||a.length>h)TH("V")};
const iv=a=>Math.trunc(num(ev(a)));
const sde=(a,l)=>{ar(a,1,2);const t=txt(ev(a[0]));const n=a.length===2?iv(a[1]):1;if(n<0)TH("V");return l?t.slice(0,n):n===0?"":t.slice(-n)};
const prt=(a,k)=>{ar(a,1,1);const n=Math.floor(num(ev(a[0])));if(n<61||n>2958465)TH("U");const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const FN={
 SUM:a=>fin(nums(a).reduce((s,v)=>s+v,0)),
 AVERAGE:a=>{const x=nums(a);if(!x.length)TH("D");return fin(x.reduce((s,v)=>s+v,0)/x.length)},
 MIN:a=>{const x=nums(a);return x.length?Math.min(...x):0},
 MAX:a=>{const x=nums(a);return x.length?Math.max(...x):0},
 COUNT:a=>{let n=0;for(const x of a){const q=rct(x);if(q!==null){for(const v of cells(q))if(typeof v==="number")n++;continue}let v;try{v=ev(x)}catch{continue}if(typeof v==="number"||typeof v==="boolean"||typeof v==="string"&&NR.test(v))n++}return n},
 IF:a=>{ar(a,2,3);return boo(ev(a[0]))?ev(a[1]):a.length===3?ev(a[2]):false},
 VLOOKUP:a=>{ar(a,3,4);const v=ev(a[0]);if(IE(v))TH(v);if(v===null)TH("A");const q=a[1][0]==="r"?a[1][1]:TH("V");const c=iv(a[2]);const p=a.length===4?boo(ev(a[3])):true;if(c<1)TH("V");if(c>q[2]-q[0]+1)TH("R");const k=look(v,cells([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)TH("A");return G(q[0]+c-1,q[1]+k)},
 INDEX:a=>{ar(a,2,3);const q=a[0][0]==="r"?a[0][1]:TH("V");let r=iv(a[1]),c=1;if(a.length===3)c=iv(a[2]);else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)TH("V");if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)TH("R");return G(q[0]+c-1,q[1]+r-1)},
 MATCH:a=>{ar(a,2,3);const v=ev(a[0]);if(IE(v))TH(v);if(v===null)TH("A");const q=a[1][0]==="r"?a[1][1]:TH("V");let t=1;if(a.length===3)t=Math.sign(iv(a[2]));if(q[1]!==q[3]&&q[0]!==q[2])TH("A");const k=look(v,cells(q),t);if(k<0)TH("A");return k+1},
 CONCAT:a=>{let s="";for(const x of a){const q=rct(x);for(const v of q!==null?cells(q):[ev(x)])s+=txt(v)}return s},
 LEFT:a=>sde(a,1),
 RIGHT:a=>sde(a,0),
 LEN:a=>{ar(a,1,1);return txt(ev(a[0])).length},
 DATE:a=>{ar(a,3,3);const y=iv(a[0]),mo=iv(a[1]),d=iv(a[2]);if(y<1900||y>9999)TH("U");const s=(Date.UTC(y,mo-1,d)-EP)/864e5;if(s<61||s>2958465)TH("U");return s},
 YEAR:a=>prt(a,0),
 MONTH:a=>prt(a,1),
 DAY:a=>prt(a,2),
};
const dep=(n,o)=>{if(n[0]==="r"){const q=n[1];for(const g of F)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])o.add(g)}else for(const a of n[0]==="c"?n[2]:n.filter(Array.isArray))dep(a,o)};
const hit=(f,t,s)=>{for(const g of f.d)if(g===t||!s.has(g)&&hit(g,t,s.add(g)))return 1;return 0};
const cv=s=>s[0]==="'"?s.slice(1):s==="TRUE"?true:s==="FALSE"?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const fmt=v=>v&&v.e?v.e:typeof v==="boolean"?v?"TRUE":"FALSE":typeof v==="string"?JSON.stringify(v):""+(v||0);
function wb(text){
 M=[];F=[];
 for(const line of text.split("\n")){
  if(!line)continue;
  const[ref,s]=line.split("\t"),[c,r]=rc(ref),x={c,r,ref};
  if(s[0]==="="){x.ast=prs(s.slice(1));F.push(x)}else x.v=cv(s);
  M[r*32+c]=x;
 }
 for(const f of F){f.d=new Set();dep(f.ast,f.d)}
 const Y=new Set();
 for(const f of F)if(hit(f,f,new Set()))Y.add(f);
 G=(c,r)=>{
  const x=M[r*32+c];
  if(!x)return null;
  if(!x.ast||x.v!==undefined)return x.v;
  if(Y.has(x))return MK("C");
  try{x.v=ev(x.ast)??0}catch(e){x.v=e&&e.e?e:MK("V")}
  return x.v;
 };
 return F.map(x=>x.ref+"\t"+fmt(G(x.c,x.r))+"\n").join("");
}
for(const d of fs.readdirSync(ID).sort()){fs.mkdirSync(OD+"/"+d,{recursive:true});fs.writeFileSync(OD+"/"+d+"/values.txt",wb(fs.readFileSync(ID+"/"+d+"/workbook.txt")+""))}
