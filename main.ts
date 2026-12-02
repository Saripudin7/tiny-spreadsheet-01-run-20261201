import $ from'node:fs';
const G=v=>v&&v[0]=='\0',E0='\0#VALUE!',E1='\0#NUM!',E2='\0#DIV/0!',E3='\0#N/A',E4='\0#REF!',E5='\0#CIRC!',E6='\0#NAME?';
let L=new Map(),T=[],P=0;
const D=-22091616e5;
function N(v){if(v===+v)return v;if(v===!!v)return v?1:0;if(v===null)return 0;if(G(v))throw v;let s=v.trim();if(!/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?%?$/.test(s))throw E0;return s.endsWith('%')?+s.slice(0,-1)/100:+s}
function S(v){return v===v+''?v:v===null?'':v===!!v?v?'TRUE':'FALSE':''+(+v.toPrecision(15))}
function B(v){if(v===!!v)return v;if(v===+v)return v!==0;if(v===null)return false;if(G(v))throw v;let s=v.toLowerCase();if(s=='true')return true;if(s=='false')return false;throw E0}
function V(a,b){a===a+''&&(a=a.toLowerCase(),b=b.toLowerCase());return a===!!a?(a?1:0)-(b?1:0):a<b?-1:a>b?1:0}
function C(a,b,o){a??=b===+b?0:b===b+''?'':false;b??=a===+a?0:a===a+''?'':false;let x=a===+a?0:a===a+''?1:2,y=b===+b?0:b===b+''?1:2,d=x!=y?x<y?-1:1:V(a,b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}
function tk(s){let t=[],m,R=/ +|"((?:[^"]|"")*)"|(\$?[A-Za-z]\$?\d+)|([A-Za-z]\w*)|(\d*\.?\d+)|(<>|<=|>=|[()&+*/^%=<>,:-])/g;while(m=R.exec(s)){if(m[1]!==undefined)t.push(['s',m[1].replace(/""/g,'"')]);else if(m[2])t.push(['r',(m[2].charCodeAt(m[2][0]=='$'?1:0)-65)*1000+ +m[2].replace(/\D/g,'')]);else if(m[3])t.push(['w',m[3].toUpperCase()]);else if(m[4])t.push(['n',+m[4]]);else if(m[5])t.push(['o',m[5]])}return t}
const Q=['<><=>=','&','+-','*/','^'];
function X(l){let x=l<5?X(l+1):U();if(l<5)while(T[P]&&T[P][0]=='o'&&Q[l].includes(T[P][1])){let o=T[P++][1],r=X(l+1);x=['o',o,x,r]}return x}
function U(){if(T[P]&&T[P][0]=='o'&&'-+'.includes(T[P][1])){let o=T[P++][1];return['u',o,U()]}let l=R();while(T[P]&&T[P][0]=='o'&&T[P][1]=='%'){P++;l=['%',l]}return l}
function R(){let t=T[P++];if(!t)return['s',''];if('ns'.includes(t[0]))return t;if(t[0]=='r'){if(T[P]&&T[P][1]==':'&&T[P+1]&&T[P+1][0]=='r'){let b=T[P+1];P+=2;return['g',t[1],b[1]]}return t}if(t[0]=='w'){if(T[P]&&T[P][1]=='('){P++;let a=[];if(T[P][0]!='o'||T[P][1]!=')'){do{a.push(X(0))}while(T[P]&&T[P][0]=='o'&&T[P][1]==','&&P++);}if(T[P])P++;return['c',t[1],a]}return t[1]=='TRUE'?['b',true]:t[1]=='FALSE'?['b',false]:E6}if(t[0]=='o'&&t[1]=='('){let e=X(0);if(T[P])P++;return['p',e]}return E6}
function K(x){if(!isFinite(x))throw E1;return x}
function I(a){return Math.trunc(N(E(a)))}
function RG(a){if(!a||a[0]!='g'){if(!a||a[0]!='r')throw E0;a=['g',a[1],a[1]]}let A=a[1],B=a[2],a1=A/1000|0,b1=B/1000|0,c1=A%1000,d1=B%1000,x=a1<b1?a1:b1,y=a1<b1?b1:a1,z=c1<d1?c1:d1,w=c1<d1?d1:c1,s=[];for(let r=z;r<=w;r++)for(let c=x;c<=y;c++)s.push(Y(c*1000+r));s.w=y-x+1;s.h=w-z+1;return s}
function l(v,s,t){let f=-1;for(let i=0;i<s.length;i++){let c=s[i];if(c===null||G(c)||typeof c!==typeof v)continue;let d=V(c,v);if(t){if(t==1?d>0:d<0)break;f=i}else if(d==0)return i;}return f}
function J(A,f){for(let a of A){let g=a[0]=='r'||a[0]=='g'?RG(a):null,s=g?g:[0];for(let v of s){if(!g){try{v=E(a)}catch(e){v=e}}let r=f(v,g?0:1);if(r!==undefined)return r}}}
function E(n){if(!n)throw E0;let k=n[0];if('nsb'.includes(k))return n[1];if(k=='r')return W(n[1]);if(k=='g')throw E0;if(k=='p')return E(n[1]);if(k=='u'){let v=E(n[2]);if(n[1]=='+')return v;let x=N(v);return x==0?0:-x}if(k=='%'){let v=E(n[1]);return N(v)/100}if(k=='o'){let o=n[1],l=E(n[2]),r=E(n[3]);if(o=='&')return S(l)+S(r);if('<><=>='.includes(o))return C(l,r,o);let a=N(l),b=N(r);if(o=='+'||o=='-'||o=='*')return K(o=='+'?a+b:o=='-'?a-b:a*b);if(o=='/'){if(b==0)throw E2;return K(a/b)}if(a==0&&b==0)throw E1;if(a==0&&b<0)throw E2;return K(a**b)}return cl(n)}
function cl(n){let F=n[1],A=n[2],k=A.length;
if(F=='IF'){let b=B(E(A[0]));return b?E(A[1]):k>2?E(A[2]):false}
if(F=='SUM'||F=='AVERAGE'||F=='MIN'||F=='MAX'){let s=0,m=0,u=1/0,d=-1/0;J(A,(v,i)=>{if(G(v))throw v;if(i)v=N(v);if(v===+v){s+=v;m++;if(v<u)u=v;if(v>d)d=v}});if(F=='SUM')return K(s);if(F=='AVERAGE'){if(!m)throw E2;return K(s/m)}if(F=='MIN')return m?u:0;return m?d:0}
if(F=='COUNT'){let m=0;J(A,(v,i)=>{if(G(v))return;if(i){if(v===+v||v===!!v)m++;else if(v===v+''){try{N(v);m++}catch{}}}else if(v===+v)m++});return m}
if(F=='CONCAT'){let o='';J(A,v=>{if(G(v))throw v;o+=S(v)});return o}
if(F=='VLOOKUP'){let v=E(A[0]);if(v===null)throw E3;let g=RG(A[1]);let c=I(A[2]),p=true;if(k>3)p=B(E(A[3]));if(c<1)throw E0;if(c>g.w)throw E4;let f=g.filter((_,i)=>i%g.w==0);let i=l(v,f,p?1:0);if(i<0)throw E3;return g[i*g.w+c-1]}
if(F=='INDEX'){let g=RG(A[0]);let r=I(A[1]),c2=k==2?1:I(A[2]);if(k==2&&g.h==1&&g.w>1){r=1;c2=I(A[1])}if(r<1||c2<1)throw E0;if(r>g.h||c2>g.w)throw E4;return g[(r-1)*g.w+c2-1]}
if(F=='MATCH'){let v=E(A[0]);if(v===null)throw E3;let g=RG(A[1]);let t=k>2?Math.sign(I(A[2])):1;if(g.h>1&&g.w>1)throw E3;let i=l(v,g,t);if(i<0)throw E3;return i+1}
if(F=='LEFT'||F=='RIGHT'){let t=S(E(A[0])),q=k>1?I(A[1]):1;if(q<0)throw E0;return F=='LEFT'?t.slice(0,q):t.slice(Math.max(0,t.length-q))}
if(F=='LEN'){return S(E(A[0])).length}
if(F=='DATE'){let y=I(A[0]),m=I(A[1]),d=I(A[2]);if(y<1900||y>9999)throw E1;let z=Date.UTC(y,m-1,d),s=(z-D)/864e5;if(!isFinite(z)||s<61||s>2958465)throw E1;return s}
if(F=='YEAR'||F=='MONTH'||F=='DAY'){let s=N(E(A[0]))|0;if(s<61||s>2958465)throw E1;let d=new Date(D+s*864e5);return F=='YEAR'?d.getUTCFullYear():F=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
throw E6}
function F(n,o){if(!Array.isArray(n))return;if(n[0]=='r'){o.push(n[1]);return}if(n[0]=='g'){let A=n[1],B=n[2],a1=A/1000|0,b1=B/1000|0,c1=A%1000,d1=B%1000,x=a1<b1?a1:b1,y=a1<b1?b1:a1,z=c1<d1?c1:d1,w=c1<d1?d1:c1;for(let r=z;r<=w;r++)for(let c=x;c<=y;c++)o.push(c*1000+r);return}for(let x of n)F(x,o)}
function W(k){let c=L.get(k);if(!c)return null;if(c.y)throw E5;if(c.f){try{c.v=E(c.a)}catch(e){c.v=e}c.f=0}if(G(c.v))throw c.v;return c.v}
function Y(k){try{return W(k)}catch(e){return e}}
const A='/input',O='/output';
for(let id of $.readdirSync(A)){let p=A+'/'+id+'/workbook.txt';L=new Map();for(let ln of $.readFileSync(p,'utf8').split('\n')){if(!ln)continue;let[f,s]=ln.split('\t'),k=(f.charCodeAt(0)-65)*1000+ +f.slice(1);if(s[0]=='=')L.set(k,{f:1,a:(T=tk(s.slice(1)),P=0,X(0)),r:f});else{let v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?[\d.]+$/.test(s)?+s:s;L.set(k,{v})}}let e=new Map();for(let[k,c]of L)if(c.f){let r=[];F(c.a,r);e.set(k,r)}for(let k of e.keys()){let s=new Set(),w=[...e.get(k)],g=0;while(w.length){let c=w.pop();if(c==k){g=1;break}if(!s.has(c))s.add(c),w.push(...e.get(c)||[])}if(g)L.get(k).y=1}let o='';for(let[k,c]of L)if(c.a){let v=Y(k);o+=c.r+'\t'+(G(v)?v.slice(1):v===null?'0':v===+v?''+v:v===v+''?JSON.stringify(v):v?'TRUE':'FALSE')+'\n'}let d=O+'/'+id;$.mkdirSync(d);$.writeFileSync(d+'/values.txt',o)}
