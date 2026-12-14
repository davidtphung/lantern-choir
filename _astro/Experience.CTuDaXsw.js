import{R as Yc,a as xn}from"./index.DBJzm3xy.js";var Kc={exports:{}},qa={};var id;function U0(){if(id)return qa;id=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function t(n,i,s){var a=null;if(s!==void 0&&(a=""+s),i.key!==void 0&&(a=""+i.key),"key"in i){s={};for(var o in i)o!=="key"&&(s[o]=i[o])}else s=i;return i=s.ref,{$$typeof:r,type:n,key:a,ref:i!==void 0?i:null,props:s}}return qa.Fragment=e,qa.jsx=t,qa.jsxs=t,qa}var rd;function I0(){return rd||(rd=1,Kc.exports=U0()),Kc.exports}var $=I0();const N0=(function(){const e=typeof document<"u"&&document.createElement("link").relList;return e&&e.supports&&e.supports("modulepreload")?"modulepreload":"preload"})(),O0=function(r){return"/lantern-choir/"+r},sd={},mm=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let l=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),o=a?.nonce||a?.getAttribute("nonce");i=l(t.map(c=>{if(c=O0(c),c in sd)return;sd[c]=!0;const h=c.endsWith(".css"),f=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${f}`))return;const u=document.createElement("link");if(u.rel=h?"stylesheet":N0,h||(u.as="script"),u.crossOrigin="",u.href=c,o&&u.setAttribute("nonce",o),document.head.appendChild(u),h)return new Promise((d,g)=>{u.addEventListener("load",d),u.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${c}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return i.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return e().catch(s)})};const df="184",k0=0,ad=1,B0=2,$l=1,z0=2,uo=3,Qr=0,Un=1,pr=2,br=0,Xr=1,es=2,od=3,ld=4,G0=5,vs=100,V0=101,H0=102,W0=103,q0=104,j0=200,X0=201,Y0=202,K0=203,Yh=204,Kh=205,J0=206,$0=207,Z0=208,Q0=209,e_=210,t_=211,n_=212,i_=213,r_=214,Jh=0,$h=1,Zh=2,Da=3,Qh=4,eu=5,tu=6,nu=7,gm=0,s_=1,a_=2,nr=0,_m=1,bm=2,vm=3,xm=4,Sm=5,ym=6,Mm=7,wm=300,Ds=301,La=302,Jc=303,$c=304,Oc=306,ko=1e3,gr=1001,iu=1002,yn=1003,o_=1004,sl=1005,Fn=1006,Zc=1007,zr=1008,Jn=1009,Em=1010,Tm=1011,Bo=1012,pf=1013,rr=1014,Hi=1015,qi=1016,mf=1017,gf=1018,zo=1020,Am=35902,Rm=35899,Cm=1021,Pm=1022,Wi=1023,Mr=1026,Ss=1027,kc=1028,_f=1029,Ls=1030,bf=1031,vf=1033,Zl=33776,Ql=33777,ec=33778,tc=33779,ru=35840,su=35841,au=35842,ou=35843,lu=36196,cu=37492,hu=37496,uu=37488,fu=37489,fc=37490,du=37491,pu=37808,mu=37809,gu=37810,_u=37811,bu=37812,vu=37813,xu=37814,Su=37815,yu=37816,Mu=37817,wu=37818,Eu=37819,Tu=37820,Au=37821,Ru=36492,Cu=36494,Pu=36495,Du=36283,Lu=36284,dc=36285,Fu=36286,l_=3200,Uu=0,c_=1,Br="",Pi="srgb",pc="srgb-linear",mc="linear",St="srgb",Xs=7680,cd=519,h_=512,u_=513,f_=514,xf=515,d_=516,p_=517,Sf=518,m_=519,Iu=35044,hd="300 es",Qi=2e3,Go=2001;function g_(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function gc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function __(){const r=gc("canvas");return r.style.display="block",r}const ud={};function _c(...r){const e="THREE."+r.shift();console.log(e,...r)}function Dm(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function We(...r){r=Dm(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function pt(...r){r=Dm(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Nu(...r){const e=r.join(" ");e in ud||(ud[e]=!0,We(...r))}function b_(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const v_={[Jh]:$h,[Zh]:tu,[Qh]:nu,[Da]:eu,[$h]:Jh,[tu]:Zh,[nu]:Qh,[eu]:Da};class Os{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fd=1234567;const yo=Math.PI/180,Vo=180/Math.PI;function vr(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[r&255]+An[r>>8&255]+An[r>>16&255]+An[r>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function ct(r,e,t){return Math.max(e,Math.min(t,r))}function yf(r,e){return(r%e+e)%e}function x_(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function S_(r,e,t){return r!==e?(t-r)/(e-r):0}function Mo(r,e,t){return(1-t)*r+t*e}function y_(r,e,t,n){return Mo(r,e,1-Math.exp(-t*n))}function M_(r,e=1){return e-Math.abs(yf(r,e*2)-e)}function w_(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function E_(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function T_(r,e){return r+Math.floor(Math.random()*(e-r+1))}function A_(r,e){return r+Math.random()*(e-r)}function R_(r){return r*(.5-Math.random())}function C_(r){r!==void 0&&(fd=r);let e=fd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function P_(r){return r*yo}function D_(r){return r*Vo}function L_(r){return(r&r-1)===0&&r!==0}function F_(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function U_(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function I_(r,e,t,n,i){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),f=s((e-n)/2),u=a((e-n)/2),d=s((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*f,l*u,o*c);break;case"YZY":r.set(l*u,o*h,l*f,o*c);break;case"ZXZ":r.set(l*f,l*u,o*h,o*c);break;case"XZX":r.set(o*h,l*g,l*d,o*c);break;case"YXY":r.set(l*d,o*h,l*g,o*c);break;case"ZYZ":r.set(l*g,l*d,o*h,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Vi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function yt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Zt={DEG2RAD:yo,RAD2DEG:Vo,generateUUID:vr,clamp:ct,euclideanModulo:yf,mapLinear:x_,inverseLerp:S_,lerp:Mo,damp:y_,pingpong:M_,smoothstep:w_,smootherstep:E_,randInt:T_,randFloat:A_,randFloatSpread:R_,seededRandom:C_,degToRad:P_,radToDeg:D_,isPowerOfTwo:L_,ceilPowerOfTwo:F_,floorPowerOfTwo:U_,setQuaternionFromProperEuler:I_,normalize:yt,denormalize:Vi};class Ve{static{Ve.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Va{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=s[a+0],d=s[a+1],g=s[a+2],_=s[a+3];if(f!==_||l!==u||c!==d||h!==g){let m=l*u+c*d+h*g+f*_;m<0&&(u=-u,d=-d,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){const b=Math.acos(m),S=Math.sin(b);p=Math.sin(p*b)/S,o=Math.sin(o*b)/S,l=l*p+u*o,c=c*p+d*o,h=h*p+g*o,f=f*p+_*o}else{l=l*p+u*o,c=c*p+d*o,h=h*p+g*o,f=f*p+_*o;const b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=s[a],u=s[a+1],d=s[a+2],g=s[a+3];return e[t]=o*g+h*f+l*d-c*u,e[t+1]=l*g+h*u+c*f-o*d,e[t+2]=c*g+h*d+o*u-l*f,e[t+3]=h*g-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(s/2),u=l(n/2),d=l(i/2),g=l(s/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-i)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(s-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{static{N.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),f=2*(s*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-s*f,this.z=i+l*f+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qc.copy(this).projectOnVector(e),this.sub(Qc)}reflect(e){return this.sub(Qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qc=new N,dd=new Va;class $e{static{$e.prototype.isMatrix3=!0}constructor(e,t,n,i,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],_=i[0],m=i[3],p=i[6],b=i[1],S=i[4],v=i[7],w=i[2],M=i[5],T=i[8];return s[0]=a*_+o*b+l*w,s[3]=a*m+o*S+l*M,s[6]=a*p+o*v+l*T,s[1]=c*_+h*b+f*w,s[4]=c*m+h*S+f*M,s[7]=c*p+h*v+f*T,s[2]=u*_+d*b+g*w,s[5]=u*m+d*S+g*M,s[8]=u*p+d*v+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*s,d=c*s-a*l,g=t*f+n*u+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=f*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=u*_,e[4]=(h*t-i*l)*_,e[5]=(i*s-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(eh.makeScale(e,t)),this}rotate(e){return this.premultiply(eh.makeRotation(-e)),this}translate(e,t){return this.premultiply(eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const eh=new $e,pd=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),md=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function N_(){const r={enabled:!0,workingColorSpace:pc,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===St&&(i.r=xr(i.r),i.g=xr(i.g),i.b=xr(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(i.r=ya(i.r),i.g=ya(i.g),i.b=ya(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Br?mc:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Nu("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Nu("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[pc]:{primaries:e,whitePoint:n,transfer:mc,toXYZ:pd,fromXYZ:md,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pi},outputColorSpaceConfig:{drawingBufferColorSpace:Pi}},[Pi]:{primaries:e,whitePoint:n,transfer:St,toXYZ:pd,fromXYZ:md,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pi}}}),r}const ft=N_();function xr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ya(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Ys;class O_{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ys===void 0&&(Ys=gc("canvas")),Ys.width=e.width,Ys.height=e.height;const i=Ys.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=gc("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=xr(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xr(t[n]/255)*255):t[n]=xr(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let k_=0;class Mf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:k_++}),this.uuid=vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(th(i[a].image)):s.push(th(i[a]))}else s=th(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function th(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?O_.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let B_=0;const nh=new N;class In extends Os{constructor(e=In.DEFAULT_IMAGE,t=In.DEFAULT_MAPPING,n=gr,i=gr,s=Fn,a=zr,o=Wi,l=Jn,c=In.DEFAULT_ANISOTROPY,h=Br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:B_++}),this.uuid=vr(),this.name="",this.source=new Mf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(nh).x}get height(){return this.source.getSize(nh).y}get depth(){return this.source.getSize(nh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ko:e.x=e.x-Math.floor(e.x);break;case gr:e.x=e.x<0?0:1;break;case iu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ko:e.y=e.y-Math.floor(e.y);break;case gr:e.y=e.y<0?0:1;break;case iu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=wm;In.DEFAULT_ANISOTROPY=1;class kt{static{kt.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,v=(d+1)/2,w=(p+1)/2,M=(h+u)/4,T=(f+_)/4,x=(g+m)/4;return S>v&&S>w?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=M/n,s=T/n):v>w?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=M/i,s=x/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=T/s,i=x/s),this.set(n,i,s,t),this}let b=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(f-_)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class z_ extends Os{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];const i={width:e,height:t,depth:n.depth},s=new In(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Mf(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bi extends z_{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Lm extends In{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=yn,this.minFilter=yn,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class G_ extends In{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=yn,this.minFilter=yn,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gt{static{gt.prototype.isMatrix4=!0}constructor(e,t,n,i,s,a,o,l,c,h,f,u,d,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,f,u,d,g,_,m)}set(e,t,n,i,s,a,o,l,c,h,f,u,d,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,i=1/Ks.setFromMatrixColumn(e,0).length(),s=1/Ks.setFromMatrixColumn(e,1).length(),a=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const u=a*h,d=a*f,g=o*h,_=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,d=l*f,g=c*h,_=c*f;t[0]=u+_*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,d=l*f,g=c*h,_=c*f;t[0]=u-_*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,d=a*f,g=o*h,_=o*f;t[0]=l*h,t[4]=g*c-d,t[8]=u*c+_,t[1]=l*f,t[5]=_*c+u,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-u*f,t[8]=g*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+g,t[10]=u-_*f}else if(e.order==="XZY"){const u=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+_,t[5]=a*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*h,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(V_,e,H_)}lookAt(e,t,n){const i=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Cr.crossVectors(n,oi),Cr.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Cr.crossVectors(n,oi)),Cr.normalize(),al.crossVectors(oi,Cr),i[0]=Cr.x,i[4]=al.x,i[8]=oi.x,i[1]=Cr.y,i[5]=al.y,i[9]=oi.y,i[2]=Cr.z,i[6]=al.z,i[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],b=n[3],S=n[7],v=n[11],w=n[15],M=i[0],T=i[4],x=i[8],E=i[12],R=i[1],P=i[5],D=i[9],z=i[13],k=i[2],F=i[6],O=i[10],U=i[14],X=i[3],J=i[7],L=i[11],ee=i[15];return s[0]=a*M+o*R+l*k+c*X,s[4]=a*T+o*P+l*F+c*J,s[8]=a*x+o*D+l*O+c*L,s[12]=a*E+o*z+l*U+c*ee,s[1]=h*M+f*R+u*k+d*X,s[5]=h*T+f*P+u*F+d*J,s[9]=h*x+f*D+u*O+d*L,s[13]=h*E+f*z+u*U+d*ee,s[2]=g*M+_*R+m*k+p*X,s[6]=g*T+_*P+m*F+p*J,s[10]=g*x+_*D+m*O+p*L,s[14]=g*E+_*z+m*U+p*ee,s[3]=b*M+S*R+v*k+w*X,s[7]=b*T+S*P+v*F+w*J,s[11]=b*x+S*D+v*O+w*L,s[15]=b*E+S*z+v*U+w*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15],b=l*d-c*u,S=o*d-c*f,v=o*u-l*f,w=a*d-c*h,M=a*u-l*h,T=a*f-o*h;return t*(_*b-m*S+p*v)-n*(g*b-m*w+p*M)+i*(g*S-_*w+p*T)-s*(g*v-_*M+m*T)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],b=t*o-n*a,S=t*l-i*a,v=t*c-s*a,w=n*l-i*o,M=n*c-s*o,T=i*c-s*l,x=h*_-f*g,E=h*m-u*g,R=h*p-d*g,P=f*m-u*_,D=f*p-d*_,z=u*p-d*m,k=b*z-S*D+v*P+w*R-M*E+T*x;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/k;return e[0]=(o*z-l*D+c*P)*F,e[1]=(i*D-n*z-s*P)*F,e[2]=(_*T-m*M+p*w)*F,e[3]=(u*M-f*T-d*w)*F,e[4]=(l*R-a*z-c*E)*F,e[5]=(t*z-i*R+s*E)*F,e[6]=(m*v-g*T-p*S)*F,e[7]=(h*T-u*v+d*S)*F,e[8]=(a*D-o*R+c*x)*F,e[9]=(n*R-t*D-s*x)*F,e[10]=(g*M-_*v+p*b)*F,e[11]=(f*v-h*M-d*b)*F,e[12]=(o*E-a*P-l*x)*F,e[13]=(t*P-n*E+i*x)*F,e[14]=(_*S-g*w-m*b)*F,e[15]=(h*w-f*S+u*b)*F,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,f=o+o,u=s*c,d=s*h,g=s*f,_=a*h,m=a*f,p=o*f,b=l*c,S=l*h,v=l*f,w=n.x,M=n.y,T=n.z;return i[0]=(1-(_+p))*w,i[1]=(d+v)*w,i[2]=(g-S)*w,i[3]=0,i[4]=(d-v)*M,i[5]=(1-(u+p))*M,i[6]=(m+b)*M,i[7]=0,i[8]=(g+S)*T,i[9]=(m-b)*T,i[10]=(1-(u+_))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const s=this.determinant();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Ks.set(i[0],i[1],i[2]).length();const o=Ks.set(i[4],i[5],i[6]).length(),l=Ks.set(i[8],i[9],i[10]).length();s<0&&(a=-a),ki.copy(this);const c=1/a,h=1/o,f=1/l;return ki.elements[0]*=c,ki.elements[1]*=c,ki.elements[2]*=c,ki.elements[4]*=h,ki.elements[5]*=h,ki.elements[6]*=h,ki.elements[8]*=f,ki.elements[9]*=f,ki.elements[10]*=f,t.setFromRotationMatrix(ki),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,s,a,o=Qi,l=!1){const c=this.elements,h=2*s/(t-e),f=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let g,_;if(l)g=s/(a-s),_=a*s/(a-s);else if(o===Qi)g=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Go)g=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Qi,l=!1){const c=this.elements,h=2/(t-e),f=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i);let g,_;if(l)g=1/(a-s),_=a/(a-s);else if(o===Qi)g=-2/(a-s),_=-(a+s)/(a-s);else if(o===Go)g=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ks=new N,ki=new gt,V_=new N(0,0,0),H_=new N(1,1,1),Cr=new N,al=new N,oi=new N,gd=new gt,_d=new Va;class ts{constructor(e=0,t=0,n=0,i=ts.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _d.setFromEuler(this),this.setFromQuaternion(_d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ts.DEFAULT_ORDER="XYZ";class Fm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let W_=0;const bd=new N,Js=new Va,or=new gt,ol=new N,ja=new N,q_=new N,j_=new Va,vd=new N(1,0,0),xd=new N(0,1,0),Sd=new N(0,0,1),yd={type:"added"},X_={type:"removed"},$s={type:"childadded",child:null},ih={type:"childremoved",child:null};class jt extends Os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:W_++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();const e=new N,t=new ts,n=new Va,i=new N(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new gt},normalMatrix:{value:new $e}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis(vd,e)}rotateY(e){return this.rotateOnAxis(xd,e)}rotateZ(e){return this.rotateOnAxis(Sd,e)}translateOnAxis(e,t){return bd.copy(e).applyQuaternion(this.quaternion),this.position.add(bd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vd,e)}translateY(e){return this.translateOnAxis(xd,e)}translateZ(e){return this.translateOnAxis(Sd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ol.copy(e):ol.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(ja,ol,this.up):or.lookAt(ol,ja,this.up),this.quaternion.setFromRotationMatrix(or),i&&(or.extractRotation(i.matrixWorld),Js.setFromRotationMatrix(or),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yd),$s.child=e,this.dispatchEvent($s),$s.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(X_),ih.child=e,this.dispatchEvent(ih),ih.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),or.multiply(e.parent.matrixWorld)),e.applyMatrix4(or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yd),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,e,q_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,j_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}jt.DEFAULT_UP=new N(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class pi extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Y_={type:"move"};class rh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Y_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new pi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pr={h:0,s:0,l:0},ll={h:0,s:0,l:0};function sh(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ft.workingColorSpace){if(e=yf(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=sh(a,s,e+1/3),this.g=sh(a,s,e),this.b=sh(a,s,e-1/3)}return ft.colorSpaceToWorking(this,i),this}setStyle(e,t=Pi){function n(s){s!==void 0&&parseFloat(s)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pi){const n=Um[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}copyLinearToSRGB(e){return this.r=ya(e.r),this.g=ya(e.g),this.b=ya(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pi){return ft.workingToColorSpace(Rn.copy(this),e),Math.round(ct(Rn.r*255,0,255))*65536+Math.round(ct(Rn.g*255,0,255))*256+Math.round(ct(Rn.b*255,0,255))}getHexString(e=Pi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(Rn.copy(this),t);const n=Rn.r,i=Rn.g,s=Rn.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=Pi){ft.workingToColorSpace(Rn.copy(this),e);const t=Rn.r,n=Rn.g,i=Rn.b;return e!==Pi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Pr),this.setHSL(Pr.h+e,Pr.s+t,Pr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pr),e.getHSL(ll);const n=Mo(Pr.h,ll.h,t),i=Mo(Pr.s,ll.s,t),s=Mo(Pr.l,ll.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new ke;ke.NAMES=Um;class Bc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new Bc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Im extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ts,this.environmentIntensity=1,this.environmentRotation=new ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Bi=new N,lr=new N,ah=new N,cr=new N,Zs=new N,Qs=new N,Md=new N,oh=new N,lh=new N,ch=new N,hh=new kt,uh=new kt,fh=new kt;class Fi{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Bi.subVectors(e,t),i.cross(Bi);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Bi.subVectors(i,t),lr.subVectors(n,t),ah.subVectors(e,t);const a=Bi.dot(Bi),o=Bi.dot(lr),l=Bi.dot(ah),c=lr.dot(lr),h=lr.dot(ah),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;const u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,cr)===null?!1:cr.x>=0&&cr.y>=0&&cr.x+cr.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,cr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,cr.x),l.addScaledVector(a,cr.y),l.addScaledVector(o,cr.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return hh.setScalar(0),uh.setScalar(0),fh.setScalar(0),hh.fromBufferAttribute(e,t),uh.fromBufferAttribute(e,n),fh.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(hh,s.x),a.addScaledVector(uh,s.y),a.addScaledVector(fh,s.z),a}static isFrontFacing(e,t,n,i){return Bi.subVectors(n,t),lr.subVectors(e,t),Bi.cross(lr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),lr.subVectors(this.a,this.b),Bi.cross(lr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Fi.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,o;Zs.subVectors(i,n),Qs.subVectors(s,n),oh.subVectors(e,n);const l=Zs.dot(oh),c=Qs.dot(oh);if(l<=0&&c<=0)return t.copy(n);lh.subVectors(e,i);const h=Zs.dot(lh),f=Qs.dot(lh);if(h>=0&&f<=h)return t.copy(i);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Zs,a);ch.subVectors(e,s);const d=Zs.dot(ch),g=Qs.dot(ch);if(g>=0&&d<=g)return t.copy(s);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Qs,o);const m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Md.subVectors(s,i),o=(f-h)/(f-h+(d-g)),t.copy(i).addScaledVector(Md,o);const p=1/(m+_+u);return a=_*p,o=u*p,t.copy(n).addScaledVector(Zs,a).addScaledVector(Qs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ks{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zi):zi.fromBufferAttribute(s,a),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cl.copy(n.boundingBox)),cl.applyMatrix4(e.matrixWorld),this.union(cl)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xa),hl.subVectors(this.max,Xa),ea.subVectors(e.a,Xa),ta.subVectors(e.b,Xa),na.subVectors(e.c,Xa),Dr.subVectors(ta,ea),Lr.subVectors(na,ta),cs.subVectors(ea,na);let t=[0,-Dr.z,Dr.y,0,-Lr.z,Lr.y,0,-cs.z,cs.y,Dr.z,0,-Dr.x,Lr.z,0,-Lr.x,cs.z,0,-cs.x,-Dr.y,Dr.x,0,-Lr.y,Lr.x,0,-cs.y,cs.x,0];return!dh(t,ea,ta,na,hl)||(t=[1,0,0,0,1,0,0,0,1],!dh(t,ea,ta,na,hl))?!1:(ul.crossVectors(Dr,Lr),t=[ul.x,ul.y,ul.z],dh(t,ea,ta,na,hl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const hr=[new N,new N,new N,new N,new N,new N,new N,new N],zi=new N,cl=new ks,ea=new N,ta=new N,na=new N,Dr=new N,Lr=new N,cs=new N,Xa=new N,hl=new N,ul=new N,hs=new N;function dh(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){hs.fromArray(r,s);const o=i.x*Math.abs(hs.x)+i.y*Math.abs(hs.y)+i.z*Math.abs(hs.z),l=e.dot(hs),c=t.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const rn=new N,fl=new Ve;let K_=0;class vi extends Os{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:K_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Iu,this.updateRanges=[],this.gpuType=Hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fl.fromBufferAttribute(this,t),fl.applyMatrix3(e),this.setXY(t,fl.x,fl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Iu&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class Nm extends vi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Om extends vi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Et extends vi{constructor(e,t,n){super(new Float32Array(e),t,n)}}const J_=new ks,Ya=new N,ph=new N;class Bs{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):J_.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ya.subVectors(e,this.center);const t=Ya.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ya,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ph.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ya.copy(e.center).add(ph)),this.expandByPoint(Ya.copy(e.center).sub(ph))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let $_=0;const Ai=new gt,mh=new jt,ia=new N,li=new ks,Ka=new ks,gn=new N;class en extends Os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$_++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(g_(e)?Om:Nm)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,n){return Ai.makeTranslation(e,t,n),this.applyMatrix4(Ai),this}scale(e,t,n){return Ai.makeScale(e,t,n),this.applyMatrix4(Ai),this}lookAt(e){return mh.lookAt(e),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ia).negate(),this.translate(ia.x,ia.y,ia.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Et(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ks);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];li.setFromBufferAttribute(s),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ka.setFromBufferAttribute(o),this.morphTargetsRelative?(gn.addVectors(li.min,Ka.min),li.expandByPoint(gn),gn.addVectors(li.max,Ka.max),li.expandByPoint(gn)):(li.expandByPoint(Ka.min),li.expandByPoint(Ka.max))}li.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)gn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(gn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)gn.fromBufferAttribute(o,c),l&&(ia.fromBufferAttribute(e,c),gn.add(ia)),i=Math.max(i,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vi(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new N,l[x]=new N;const c=new N,h=new N,f=new N,u=new Ve,d=new Ve,g=new Ve,_=new N,m=new N;function p(x,E,R){c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,R),u.fromBufferAttribute(s,x),d.fromBufferAttribute(s,E),g.fromBufferAttribute(s,R),h.sub(c),f.sub(c),d.sub(u),g.sub(u);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(P),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),o[x].add(_),o[E].add(_),o[R].add(_),l[x].add(m),l[E].add(m),l[R].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let x=0,E=b.length;x<E;++x){const R=b[x],P=R.start,D=R.count;for(let z=P,k=P+D;z<k;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const S=new N,v=new N,w=new N,M=new N;function T(x){w.fromBufferAttribute(i,x),M.copy(w);const E=o[x];S.copy(E),S.sub(w.multiplyScalar(w.dot(E))).normalize(),v.crossVectors(M,E);const P=v.dot(l[x])<0?-1:1;a.setXYZW(x,S.x,S.y,S.z,P)}for(let x=0,E=b.length;x<E;++x){const R=b[x],P=R.start,D=R.count;for(let z=P,k=P+D;z<k;z+=3)T(e.getX(z+0)),T(e.getX(z+1)),T(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const i=new N,s=new N,a=new N,o=new N,l=new N,c=new N,h=new N,f=new N;if(e)for(let u=0,d=e.count;u<d;u+=3){const g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,s),f.subVectors(i,s),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),f.subVectors(i,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h);let d=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new vi(u,h,f)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new en,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],f=s[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Z_{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Iu,this.updateRanges=[],this.version=0,this.uuid=vr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const On=new N;class bc{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){_c("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new vi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new bc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_c("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let Q_=0;class os extends Os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q_++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=Xr,this.side=Qr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yh,this.blendDst=Kh,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xs,this.stencilZFail=Xs,this.stencilZPass=Xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xr&&(n.blending=this.blending),this.side!==Qr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yh&&(n.blendSrc=this.blendSrc),this.blendDst!==Kh&&(n.blendDst=this.blendDst),this.blendEquation!==vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Da&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class km extends os{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ra;const Ja=new N,sa=new N,aa=new N,oa=new Ve,$a=new Ve,Bm=new gt,dl=new N,Za=new N,pl=new N,wd=new Ve,gh=new Ve,Ed=new Ve;class Ou extends jt{constructor(e=new km){if(super(),this.isSprite=!0,this.type="Sprite",ra===void 0){ra=new en;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Z_(t,5);ra.setIndex([0,1,2,0,2,3]),ra.setAttribute("position",new bc(n,3,0,!1)),ra.setAttribute("uv",new bc(n,2,3,!1))}this.geometry=ra,this.material=e,this.center=new Ve(.5,.5),this.count=1}raycast(e,t){e.camera===null&&pt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sa.setFromMatrixScale(this.matrixWorld),Bm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),aa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sa.multiplyScalar(-aa.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;ml(dl.set(-.5,-.5,0),aa,a,sa,i,s),ml(Za.set(.5,-.5,0),aa,a,sa,i,s),ml(pl.set(.5,.5,0),aa,a,sa,i,s),wd.set(0,0),gh.set(1,0),Ed.set(1,1);let o=e.ray.intersectTriangle(dl,Za,pl,!1,Ja);if(o===null&&(ml(Za.set(-.5,.5,0),aa,a,sa,i,s),gh.set(0,1),o=e.ray.intersectTriangle(dl,pl,Za,!1,Ja),o===null))return;const l=e.ray.origin.distanceTo(Ja);l<e.near||l>e.far||t.push({distance:l,point:Ja.clone(),uv:Fi.getInterpolation(Ja,dl,Za,pl,wd,gh,Ed,new Ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ml(r,e,t,n,i,s){oa.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?($a.x=s*oa.x-i*oa.y,$a.y=i*oa.x+s*oa.y):$a.copy(oa),r.copy(e),r.x+=$a.x,r.y+=$a.y,r.applyMatrix4(Bm)}const ur=new N,_h=new N,gl=new N,Fr=new N,bh=new N,_l=new N,vh=new N;class wf{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ur.copy(this.origin).addScaledVector(this.direction,t),ur.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){_h.copy(e).add(t).multiplyScalar(.5),gl.copy(t).sub(e).normalize(),Fr.copy(this.origin).sub(_h);const s=e.distanceTo(t)*.5,a=-this.direction.dot(gl),o=Fr.dot(this.direction),l=-Fr.dot(gl),c=Fr.lengthSq(),h=Math.abs(1-a*a);let f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=s*h,f>=0)if(u>=-g)if(u<=g){const _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*s+o)),u=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(f=Math.max(0,-(a*s+o)),u=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c);else u=a>0?-s:s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(_h).addScaledVector(gl,u),d}intersectSphere(e,t){ur.subVectors(e.center,this.origin);const n=ur.dot(this.direction),i=ur.dot(ur)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ur)!==null}intersectTriangle(e,t,n,i,s){bh.subVectors(t,e),_l.subVectors(n,e),vh.crossVectors(bh,_l);let a=this.direction.dot(vh),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fr.subVectors(this.origin,e);const l=o*this.direction.dot(_l.crossVectors(Fr,_l));if(l<0)return null;const c=o*this.direction.dot(bh.cross(Fr));if(c<0||l+c>a)return null;const h=-o*Fr.dot(vh);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xi extends os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.combine=gm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Td=new gt,us=new wf,bl=new Bs,Ad=new N,vl=new N,xl=new N,Sl=new N,xh=new N,yl=new N,Rd=new N,Ml=new N;class vt extends jt{constructor(e=new en,t=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){yl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],f=s[l];h!==0&&(xh.fromBufferAttribute(f,e),a?yl.addScaledVector(xh,h):yl.addScaledVector(xh.sub(t),h))}t.add(yl)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(s),us.copy(e.ray).recast(e.near),!(bl.containsPoint(us.origin)===!1&&(us.intersectSphere(bl,Ad)===null||us.origin.distanceToSquared(Ad)>(e.far-e.near)**2))&&(Td.copy(s).invert(),us.copy(e.ray).applyMatrix4(Td),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=a[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,w=S;v<w;v+=3){const M=o.getX(v),T=o.getX(v+1),x=o.getX(v+2);i=wl(this,p,e,n,c,h,f,M,T,x),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const b=o.getX(m),S=o.getX(m+1),v=o.getX(m+2);i=wl(this,a,e,n,c,h,f,b,S,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=a[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,w=S;v<w;v+=3){const M=v,T=v+1,x=v+2;i=wl(this,p,e,n,c,h,f,M,T,x),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const b=m,S=m+1,v=m+2;i=wl(this,a,e,n,c,h,f,b,S,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function eb(r,e,t,n,i,s,a,o){let l;if(e.side===Un?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===Qr,o),l===null)return null;Ml.copy(o),Ml.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Ml);return c<t.near||c>t.far?null:{distance:c,point:Ml.clone(),object:r}}function wl(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,vl),r.getVertexPosition(l,xl),r.getVertexPosition(c,Sl);const h=eb(r,e,t,n,vl,xl,Sl,Rd);if(h){const f=new N;Fi.getBarycoord(Rd,vl,xl,Sl,f),i&&(h.uv=Fi.getInterpolatedAttribute(i,o,l,c,f,new Ve)),s&&(h.uv1=Fi.getInterpolatedAttribute(s,o,l,c,f,new Ve)),a&&(h.normal=Fi.getInterpolatedAttribute(a,o,l,c,f,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new N,materialIndex:0};Fi.getNormal(vl,xl,Sl,u.normal),h.face=u,h.barycoord=f}return h}class Ef extends In{constructor(e=null,t=1,n=1,i,s,a,o,l,c=yn,h=yn,f,u){super(null,a,o,l,c,h,i,s,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cd extends vi{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const la=new gt,Pd=new gt,El=[],Dd=new ks,tb=new gt,Qa=new vt,eo=new Bs;class Ho extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cd(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,tb)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ks),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,la),Dd.copy(e.boundingBox).applyMatrix4(la),this.boundingBox.union(Dd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,la),eo.copy(e.boundingSphere).applyMatrix4(la),this.boundingSphere.union(eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Qa.geometry=this.geometry,Qa.material=this.material,Qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(n),e.ray.intersectsSphere(eo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,la),Pd.multiplyMatrices(n,la),Qa.matrixWorld=Pd,Qa.raycast(e,El);for(let a=0,o=El.length;a<o;a++){const l=El[a];l.instanceId=s,l.object=this,t.push(l)}El.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ef(new Float32Array(i*this.count),i,this.count,kc,Hi));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Sh=new N,nb=new N,ib=new $e;class kr{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Sh.subVectors(n,t).cross(nb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(Sh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ib.getNormalMatrix(e),i=this.coplanarPoint(Sh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fs=new Bs,rb=new Ve(.5,.5),Tl=new N;class Tf{constructor(e=new kr,t=new kr,n=new kr,i=new kr,s=new kr,a=new kr){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qi,n=!1){const i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],d=s[7],g=s[8],_=s[9],m=s[10],p=s[11],b=s[12],S=s[13],v=s[14],w=s[15];if(i[0].setComponents(c-a,d-h,p-g,w-b).normalize(),i[1].setComponents(c+a,d+h,p+g,w+b).normalize(),i[2].setComponents(c+o,d+f,p+_,w+S).normalize(),i[3].setComponents(c-o,d-f,p-_,w-S).normalize(),n)i[4].setComponents(l,u,m,v).normalize(),i[5].setComponents(c-l,d-u,p-m,w-v).normalize();else if(i[4].setComponents(c-l,d-u,p-m,w-v).normalize(),t===Qi)i[5].setComponents(c+l,d+u,p+m,w+v).normalize();else if(t===Go)i[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);const t=rb.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Tl.x=i.normal.x>0?e.max.x:e.min.x,Tl.y=i.normal.y>0?e.max.y:e.min.y,Tl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sb extends os{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const vc=new N,xc=new N,Ld=new gt,to=new wf,Al=new Bs,yh=new N,Fd=new N;class ab extends jt{constructor(e=new en,t=new sb){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)vc.fromBufferAttribute(t,i-1),xc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=vc.distanceTo(xc);e.setAttribute("lineDistance",new Et(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Al.copy(n.boundingSphere),Al.applyMatrix4(i),Al.radius+=s,e.ray.intersectsSphere(Al)===!1)return;Ld.copy(i).invert(),to.copy(e.ray).applyMatrix4(Ld);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=d,m=g-1;_<m;_+=c){const p=h.getX(_),b=h.getX(_+1),S=Rl(this,e,to,l,p,b,_);S&&t.push(S)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(d),p=Rl(this,e,to,l,_,m,g-1);p&&t.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=d,m=g-1;_<m;_+=c){const p=Rl(this,e,to,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=Rl(this,e,to,l,g-1,d,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Rl(r,e,t,n,i,s,a){const o=r.geometry.attributes.position;if(vc.fromBufferAttribute(o,i),xc.fromBufferAttribute(o,s),t.distanceSqToSegment(vc,xc,yh,Fd)>n)return;yh.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(yh);if(!(c<e.near||c>e.far))return{distance:c,point:Fd.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const Ud=new N,Id=new N;class ob extends ab{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Ud.fromBufferAttribute(t,i),Id.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ud.distanceTo(Id);e.setAttribute("lineDistance",new Et(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class zm extends os{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Nd=new gt,ku=new wf,Cl=new Bs,Pl=new N;class zc extends jt{constructor(e=new en,t=new zm){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(i),Cl.radius+=s,e.ray.intersectsSphere(Cl)===!1)return;Nd.copy(i).invert(),ku.copy(e.ray).applyMatrix4(Nd);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=u,_=d;g<_;g++){const m=c.getX(g);Pl.fromBufferAttribute(f,m),Od(Pl,m,l,i,e,t,this)}}else{const u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,_=d;g<_;g++)Pl.fromBufferAttribute(f,g),Od(Pl,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Od(r,e,t,n,i,s,a){const o=ku.distanceSqToPoint(r);if(o<t){const l=new N;ku.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Gm extends In{constructor(e=[],t=Ds,n,i,s,a,o,l,c,h){super(e,t,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class lb extends In{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fs extends In{constructor(e,t,n=rr,i,s,a,o=yn,l=yn,c,h=Mr,f=1){if(h!==Mr&&h!==Ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class cb extends Fs{constructor(e,t=rr,n=Ds,i,s,a=yn,o=yn,l,c=Mr){const h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,i,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Vm extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class zs extends en{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],f=[];let u=0,d=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(f,2));function g(_,m,p,b,S,v,w,M,T,x,E){const R=v/T,P=w/x,D=v/2,z=w/2,k=M/2,F=T+1,O=x+1;let U=0,X=0;const J=new N;for(let L=0;L<O;L++){const ee=L*P-z;for(let he=0;he<F;he++){const Fe=he*R-D;J[_]=Fe*b,J[m]=ee*S,J[p]=k,c.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[p]=M>0?1:-1,h.push(J.x,J.y,J.z),f.push(he/T),f.push(1-L/x),U+=1}}for(let L=0;L<x;L++)for(let ee=0;ee<T;ee++){const he=u+ee+F*L,Fe=u+ee+F*(L+1),ve=u+(ee+1)+F*(L+1),Pe=u+(ee+1)+F*L;l.push(he,Fe,Pe),l.push(Fe,ve,Pe),X+=6}o.addGroup(d,X,E),d+=X,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Si extends en{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],f=[],u=[],d=[];let g=0;const _=[],m=n/2;let p=0;b(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Et(f,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(d,2));function b(){const v=new N,w=new N;let M=0;const T=(t-e)/n;for(let x=0;x<=s;x++){const E=[],R=x/s,P=R*(t-e)+e;for(let D=0;D<=i;D++){const z=D/i,k=z*l+o,F=Math.sin(k),O=Math.cos(k);w.x=P*F,w.y=-R*n+m,w.z=P*O,f.push(w.x,w.y,w.z),v.set(F,T,O).normalize(),u.push(v.x,v.y,v.z),d.push(z,1-R),E.push(g++)}_.push(E)}for(let x=0;x<i;x++)for(let E=0;E<s;E++){const R=_[E][x],P=_[E+1][x],D=_[E+1][x+1],z=_[E][x+1];(e>0||E!==0)&&(h.push(R,P,z),M+=3),(t>0||E!==s-1)&&(h.push(P,D,z),M+=3)}c.addGroup(p,M,0),p+=M}function S(v){const w=g,M=new Ve,T=new N;let x=0;const E=v===!0?e:t,R=v===!0?1:-1;for(let D=1;D<=i;D++)f.push(0,m*R,0),u.push(0,R,0),d.push(.5,.5),g++;const P=g;for(let D=0;D<=i;D++){const k=D/i*l+o,F=Math.cos(k),O=Math.sin(k);T.x=E*O,T.y=m*R,T.z=E*F,f.push(T.x,T.y,T.z),u.push(0,R,0),M.x=F*.5+.5,M.y=O*.5*R+.5,d.push(M.x,M.y),g++}for(let D=0;D<i;D++){const z=w+D,k=P+D;v===!0?h.push(k,k+1,z):h.push(k+1,k,z),x+=3}c.addGroup(p,x,v===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Si(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Sc extends Si{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Sc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Af extends en{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Et(s,3)),this.setAttribute("normal",new Et(s.slice(),3)),this.setAttribute("uv",new Et(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const S=new N,v=new N,w=new N;for(let M=0;M<t.length;M+=3)d(t[M+0],S),d(t[M+1],v),d(t[M+2],w),l(S,v,w,b)}function l(b,S,v,w){const M=w+1,T=[];for(let x=0;x<=M;x++){T[x]=[];const E=b.clone().lerp(v,x/M),R=S.clone().lerp(v,x/M),P=M-x;for(let D=0;D<=P;D++)D===0&&x===M?T[x][D]=E:T[x][D]=E.clone().lerp(R,D/P)}for(let x=0;x<M;x++)for(let E=0;E<2*(M-x)-1;E++){const R=Math.floor(E/2);E%2===0?(u(T[x][R+1]),u(T[x+1][R]),u(T[x][R])):(u(T[x][R+1]),u(T[x+1][R+1]),u(T[x+1][R]))}}function c(b){const S=new N;for(let v=0;v<s.length;v+=3)S.x=s[v+0],S.y=s[v+1],S.z=s[v+2],S.normalize().multiplyScalar(b),s[v+0]=S.x,s[v+1]=S.y,s[v+2]=S.z}function h(){const b=new N;for(let S=0;S<s.length;S+=3){b.x=s[S+0],b.y=s[S+1],b.z=s[S+2];const v=m(b)/2/Math.PI+.5,w=p(b)/Math.PI+.5;a.push(v,1-w)}g(),f()}function f(){for(let b=0;b<a.length;b+=6){const S=a[b+0],v=a[b+2],w=a[b+4],M=Math.max(S,v,w),T=Math.min(S,v,w);M>.9&&T<.1&&(S<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),w<.2&&(a[b+4]+=1))}}function u(b){s.push(b.x,b.y,b.z)}function d(b,S){const v=b*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function g(){const b=new N,S=new N,v=new N,w=new N,M=new Ve,T=new Ve,x=new Ve;for(let E=0,R=0;E<s.length;E+=9,R+=6){b.set(s[E+0],s[E+1],s[E+2]),S.set(s[E+3],s[E+4],s[E+5]),v.set(s[E+6],s[E+7],s[E+8]),M.set(a[R+0],a[R+1]),T.set(a[R+2],a[R+3]),x.set(a[R+4],a[R+5]),w.copy(b).add(S).add(v).divideScalar(3);const P=m(w);_(M,R+0,b,P),_(T,R+2,S,P),_(x,R+4,v,P)}}function _(b,S,v,w){w<0&&b.x===1&&(a[S]=b.x-1),v.x===0&&v.z===0&&(a[S]=w/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Af(e.vertices,e.indices,e.radius,e.detail)}}class hb{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);const h=n[i],u=n[i+1]-h,d=(a-h)/u;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new Ve:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new N,i=[],s=[],a=[],o=new N,l=new gt;for(let d=0;d<=e;d++){const g=d/e;i[d]=this.getTangentAt(g,new N)}s[0]=new N,a[0]=new N;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ct(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(ct(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),a[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function Rf(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,f){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,i(a,o,u,d)},calc:function(s){const a=s*s,o=a*s;return r+e*s+t*a+n*o}}}const kd=new N,Bd=new N,Mh=new Rf,wh=new Rf,Eh=new Rf;class ub extends hb{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){const n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(Bd.subVectors(i[0],i[1]).add(i[0]),c=Bd);const f=i[o%s],u=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(kd.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=kd),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Mh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,_,m),wh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,_,m),Eh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Mh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),wh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Eh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Mh.calc(l),wh.calc(l),Eh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class Sr extends Af{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Sr(e.radius,e.detail)}}class ns extends en{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=e/o,u=t/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const b=p*u-a;for(let S=0;S<c;S++){const v=S*f-s;g.push(v,-b,0),_.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){const S=b+c*p,v=b+c*(p+1),w=b+1+c*(p+1),M=b+1+c*p;d.push(S,v,M),d.push(v,w,M)}this.setIndex(d),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ns(e.width,e.height,e.widthSegments,e.heightSegments)}}class nl extends en{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new N,u=new N,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const b=[],S=p/n;let v=0;p===0&&a===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){const M=w/t;f.x=-e*Math.cos(i+M*s)*Math.sin(a+S*o),f.y=e*Math.cos(a+S*o),f.z=e*Math.sin(i+M*s)*Math.sin(a+S*o),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(M+v,1-S),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){const S=h[p][b+1],v=h[p][b],w=h[p+1][b],M=h[p+1][b+1];(p!==0||a>0)&&d.push(S,v,M),(p!==n-1||l<Math.PI)&&d.push(v,w,M)}this.setIndex(d),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Gs extends en{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],f=[],u=new N,d=new N,g=new N;for(let _=0;_<=n;_++){const m=a+_/n*o;for(let p=0;p<=i;p++){const b=p/i*s;d.x=(e+t*Math.cos(m))*Math.cos(b),d.y=(e+t*Math.cos(m))*Math.sin(b),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(p/i),f.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=i;m++){const p=(i+1)*_+m-1,b=(i+1)*(_-1)+m-1,S=(i+1)*(_-1)+m,v=(i+1)*_+m;l.push(p,b,v),l.push(b,S,v)}this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}function Fa(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];if(zd(i))i.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(zd(i[0])){const s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Gn(r){const e={};for(let t=0;t<r.length;t++){const n=Fa(r[t]);for(const i in n)e[i]=n[i]}return e}function zd(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function fb(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Hm(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const Wm={clone:Fa,merge:Gn};var db=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xt extends os{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=db,this.fragmentShader=pb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fa(e.uniforms),this.uniformsGroups=fb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class mb extends Xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Vs extends os{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uu,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class gb extends os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _b extends os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Cf extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class qm extends Cf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Th=new gt,Gd=new N,Vd=new N;class jm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tf,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gd),Vd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vd),t.updateMatrixWorld(),Th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Th,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Go||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Dl=new N,Ll=new Va,Xi=new N;class Xm extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Dl,Ll,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dl,Ll,Xi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Dl,Ll,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dl,Ll,Xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ur=new N,Hd=new Ve,Wd=new Ve;class Yn extends Xm{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(yo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ur.x,Ur.y).multiplyScalar(-e/Ur.z),Ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ur.x,Ur.y).multiplyScalar(-e/Ur.z)}getViewSize(e,t){return this.getViewBounds(e,Hd,Wd),t.subVectors(Wd,Hd)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(yo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class bb extends jm{constructor(){super(new Yn(90,1,.5,500)),this.isPointLightShadow=!0}}class Ym extends Cf{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new bb}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Gc extends Xm{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class vb extends jm{constructor(){super(new Gc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xb extends Cf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new vb}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ca=-90,ha=1;class Sb extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Yn(ca,ha,e,t);i.layers=this.layers,this.add(i);const s=new Yn(ca,ha,e,t);s.layers=this.layers,this.add(s);const a=new Yn(ca,ha,e,t);a.layers=this.layers,this.add(a);const o=new Yn(ca,ha,e,t);o.layers=this.layers,this.add(o);const l=new Yn(ca,ha,e,t);l.layers=this.layers,this.add(l);const c=new Yn(ca,ha,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Qi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Go)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class yb extends Yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Km{static{Km.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){const s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function qd(r,e,t,n){const i=Mb(n);switch(t){case Cm:return r*e;case kc:return r*e/i.components*i.byteLength;case _f:return r*e/i.components*i.byteLength;case Ls:return r*e*2/i.components*i.byteLength;case bf:return r*e*2/i.components*i.byteLength;case Pm:return r*e*3/i.components*i.byteLength;case Wi:return r*e*4/i.components*i.byteLength;case vf:return r*e*4/i.components*i.byteLength;case Zl:case Ql:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ec:case tc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case su:case ou:return Math.max(r,16)*Math.max(e,8)/4;case ru:case au:return Math.max(r,8)*Math.max(e,8)/2;case lu:case cu:case uu:case fu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case hu:case fc:case du:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case pu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case mu:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case gu:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case _u:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case bu:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case vu:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case xu:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Su:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case yu:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case wu:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Eu:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Tu:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Au:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Ru:case Cu:case Pu:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Du:case Lu:return Math.ceil(r/4)*Math.ceil(e/4)*8;case dc:case Fu:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mb(r){switch(r){case Jn:case Em:return{byteLength:1,components:1};case Bo:case Tm:case qi:return{byteLength:2,components:1};case mf:case gf:return{byteLength:2,components:4};case rr:case pf:case Hi:return{byteLength:4,components:1};case Am:case Rm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:df}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=df);function Jm(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function wb(r){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,f=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(r.bindBuffer(c,o),f.length===0)r.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){const g=f[u],_=f[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){const _=f[d];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var Eb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tb=`#ifdef USE_ALPHAHASH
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
#endif`,Ab=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Db=`#ifdef USE_AOMAP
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
#endif`,Lb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fb=`#ifdef USE_BATCHING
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
#endif`,Ub=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ib=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ob=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kb=`#ifdef USE_IRIDESCENCE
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
#endif`,Bb=`#ifdef USE_BUMPMAP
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
#endif`,zb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yb=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,Kb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Jb=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,$b=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ev=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tv="gl_FragColor = linearToOutputTexel( gl_FragColor );",nv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,rv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,sv=`#ifdef USE_ENVMAP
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
#endif`,av=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ov=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fv=`#ifdef USE_GRADIENTMAP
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
}`,dv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gv=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#include <lightprobes_pars_fragment>`,_v=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,bv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,Mv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,wv=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ev=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Av=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,Rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Iv=`#if defined( USE_POINTS_UV )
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
#endif`,Nv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ov=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gv=`#ifdef USE_MORPHTARGETS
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
#endif`,Vv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Wv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yv=`#ifdef USE_NORMALMAP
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
#endif`,Kv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$v=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,hx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,px=`#ifdef USE_SKINNING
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
#endif`,mx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vx=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tx=`uniform sampler2D t2D;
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`#include <common>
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
}`,Lx=`#if DEPTH_PACKING == 3200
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
}`,Fx=`#define DISTANCE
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
}`,Ux=`#define DISTANCE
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
void main () {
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`uniform float scale;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Bx=`#include <common>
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
}`,zx=`uniform vec3 diffuse;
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
}`,Gx=`#define LAMBERT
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
}`,Vx=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Hx=`#define MATCAP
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
}`,Wx=`#define MATCAP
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
}`,qx=`#define NORMAL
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
}`,jx=`#define NORMAL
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
}`,Xx=`#define PHONG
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
}`,Yx=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Kx=`#define STANDARD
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
}`,Jx=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,$x=`#define TOON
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
}`,Zx=`#define TOON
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
}`,Qx=`uniform float size;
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
}`,eS=`uniform vec3 diffuse;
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
}`,tS=`#include <common>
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
}`,nS=`uniform vec3 color;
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
}`,iS=`uniform float rotation;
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
}`,rS=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Eb,alphahash_pars_fragment:Tb,alphamap_fragment:Ab,alphamap_pars_fragment:Rb,alphatest_fragment:Cb,alphatest_pars_fragment:Pb,aomap_fragment:Db,aomap_pars_fragment:Lb,batching_pars_vertex:Fb,batching_vertex:Ub,begin_vertex:Ib,beginnormal_vertex:Nb,bsdfs:Ob,iridescence_fragment:kb,bumpmap_pars_fragment:Bb,clipping_planes_fragment:zb,clipping_planes_pars_fragment:Gb,clipping_planes_pars_vertex:Vb,clipping_planes_vertex:Hb,color_fragment:Wb,color_pars_fragment:qb,color_pars_vertex:jb,color_vertex:Xb,common:Yb,cube_uv_reflection_fragment:Kb,defaultnormal_vertex:Jb,displacementmap_pars_vertex:$b,displacementmap_vertex:Zb,emissivemap_fragment:Qb,emissivemap_pars_fragment:ev,colorspace_fragment:tv,colorspace_pars_fragment:nv,envmap_fragment:iv,envmap_common_pars_fragment:rv,envmap_pars_fragment:sv,envmap_pars_vertex:av,envmap_physical_pars_fragment:_v,envmap_vertex:ov,fog_vertex:lv,fog_pars_vertex:cv,fog_fragment:hv,fog_pars_fragment:uv,gradientmap_pars_fragment:fv,lightmap_pars_fragment:dv,lights_lambert_fragment:pv,lights_lambert_pars_fragment:mv,lights_pars_begin:gv,lights_toon_fragment:bv,lights_toon_pars_fragment:vv,lights_phong_fragment:xv,lights_phong_pars_fragment:Sv,lights_physical_fragment:yv,lights_physical_pars_fragment:Mv,lights_fragment_begin:wv,lights_fragment_maps:Ev,lights_fragment_end:Tv,lightprobes_pars_fragment:Av,logdepthbuf_fragment:Rv,logdepthbuf_pars_fragment:Cv,logdepthbuf_pars_vertex:Pv,logdepthbuf_vertex:Dv,map_fragment:Lv,map_pars_fragment:Fv,map_particle_fragment:Uv,map_particle_pars_fragment:Iv,metalnessmap_fragment:Nv,metalnessmap_pars_fragment:Ov,morphinstance_vertex:kv,morphcolor_vertex:Bv,morphnormal_vertex:zv,morphtarget_pars_vertex:Gv,morphtarget_vertex:Vv,normal_fragment_begin:Hv,normal_fragment_maps:Wv,normal_pars_fragment:qv,normal_pars_vertex:jv,normal_vertex:Xv,normalmap_pars_fragment:Yv,clearcoat_normal_fragment_begin:Kv,clearcoat_normal_fragment_maps:Jv,clearcoat_pars_fragment:$v,iridescence_pars_fragment:Zv,opaque_fragment:Qv,packing:ex,premultiplied_alpha_fragment:tx,project_vertex:nx,dithering_fragment:ix,dithering_pars_fragment:rx,roughnessmap_fragment:sx,roughnessmap_pars_fragment:ax,shadowmap_pars_fragment:ox,shadowmap_pars_vertex:lx,shadowmap_vertex:cx,shadowmask_pars_fragment:hx,skinbase_vertex:ux,skinning_pars_vertex:fx,skinning_vertex:dx,skinnormal_vertex:px,specularmap_fragment:mx,specularmap_pars_fragment:gx,tonemapping_fragment:_x,tonemapping_pars_fragment:bx,transmission_fragment:vx,transmission_pars_fragment:xx,uv_pars_fragment:Sx,uv_pars_vertex:yx,uv_vertex:Mx,worldpos_vertex:wx,background_vert:Ex,background_frag:Tx,backgroundCube_vert:Ax,backgroundCube_frag:Rx,cube_vert:Cx,cube_frag:Px,depth_vert:Dx,depth_frag:Lx,distance_vert:Fx,distance_frag:Ux,equirect_vert:Ix,equirect_frag:Nx,linedashed_vert:Ox,linedashed_frag:kx,meshbasic_vert:Bx,meshbasic_frag:zx,meshlambert_vert:Gx,meshlambert_frag:Vx,meshmatcap_vert:Hx,meshmatcap_frag:Wx,meshnormal_vert:qx,meshnormal_frag:jx,meshphong_vert:Xx,meshphong_frag:Yx,meshphysical_vert:Kx,meshphysical_frag:Jx,meshtoon_vert:$x,meshtoon_frag:Zx,points_vert:Qx,points_frag:eS,shadow_vert:tS,shadow_frag:nS,sprite_vert:iS,sprite_frag:rS},Ee={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new N},probesMax:{value:new N},probesResolution:{value:new N}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},$i={basic:{uniforms:Gn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Gn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Gn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Gn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Gn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new ke(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Gn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Gn([Ee.points,Ee.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Gn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Gn([Ee.common,Ee.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Gn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Gn([Ee.sprite,Ee.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Gn([Ee.common,Ee.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Gn([Ee.lights,Ee.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};$i.physical={uniforms:Gn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const Fl={r:0,b:0,g:0},sS=new gt,$m=new $e;$m.set(-1,0,0,0,1,0,0,0,1);function aS(r,e,t,n,i,s){const a=new ke(0);let o=i===!0?0:1,l,c,h=null,f=0,u=null;function d(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){const v=b.backgroundBlurriness>0;S=e.get(S,v)}return S}function g(b){let S=!1;const v=d(b);v===null?m(a,o):v&&v.isColor&&(m(v,1),S=!0);const w=r.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(b,S){const v=d(S);v&&(v.isCubeTexture||v.mapping===Oc)?(c===void 0&&(c=new vt(new zs(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:Fa($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,M,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sS.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($m),c.material.toneMapped=ft.getTransfer(v.colorSpace)!==St,(h!==v||f!==v.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=r.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new vt(new ns(2,2),new Xt({name:"BackgroundMaterial",uniforms:Fa($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Qr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ft.getTransfer(v.colorSpace)!==St,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=r.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,S){b.getRGB(Fl,Hm(r)),t.buffers.color.setClear(Fl.r,Fl.g,Fl.b,S,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:g,addToRenderList:_,dispose:p}}function oS(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,a=!1;function o(P,D,z,k,F){let O=!1;const U=f(P,k,z,D);s!==U&&(s=U,c(s.object)),O=d(P,k,z,F),O&&g(P,k,z,F),F!==null&&e.update(F,r.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,v(P,D,z,k),F!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return r.createVertexArray()}function c(P){return r.bindVertexArray(P)}function h(P){return r.deleteVertexArray(P)}function f(P,D,z,k){const F=k.wireframe===!0;let O=n[D.id];O===void 0&&(O={},n[D.id]=O);const U=P.isInstancedMesh===!0?P.id:0;let X=O[U];X===void 0&&(X={},O[U]=X);let J=X[z.id];J===void 0&&(J={},X[z.id]=J);let L=J[F];return L===void 0&&(L=u(l()),J[F]=L),L}function u(P){const D=[],z=[],k=[];for(let F=0;F<t;F++)D[F]=0,z[F]=0,k[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:k,object:P,attributes:{},index:null}}function d(P,D,z,k){const F=s.attributes,O=D.attributes;let U=0;const X=z.getAttributes();for(const J in X)if(X[J].location>=0){const ee=F[J];let he=O[J];if(he===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(he=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(he=P.instanceColor)),ee===void 0||ee.attribute!==he||he&&ee.data!==he.data)return!0;U++}return s.attributesNum!==U||s.index!==k}function g(P,D,z,k){const F={},O=D.attributes;let U=0;const X=z.getAttributes();for(const J in X)if(X[J].location>=0){let ee=O[J];ee===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor));const he={};he.attribute=ee,ee&&ee.data&&(he.data=ee.data),F[J]=he,U++}s.attributes=F,s.attributesNum=U,s.index=k}function _(){const P=s.newAttributes;for(let D=0,z=P.length;D<z;D++)P[D]=0}function m(P){p(P,0)}function p(P,D){const z=s.newAttributes,k=s.enabledAttributes,F=s.attributeDivisors;z[P]=1,k[P]===0&&(r.enableVertexAttribArray(P),k[P]=1),F[P]!==D&&(r.vertexAttribDivisor(P,D),F[P]=D)}function b(){const P=s.newAttributes,D=s.enabledAttributes;for(let z=0,k=D.length;z<k;z++)D[z]!==P[z]&&(r.disableVertexAttribArray(z),D[z]=0)}function S(P,D,z,k,F,O,U){U===!0?r.vertexAttribIPointer(P,D,z,F,O):r.vertexAttribPointer(P,D,z,k,F,O)}function v(P,D,z,k){_();const F=k.attributes,O=z.getAttributes(),U=D.defaultAttributeValues;for(const X in O){const J=O[X];if(J.location>=0){let L=F[X];if(L===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(L=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(L=P.instanceColor)),L!==void 0){const ee=L.normalized,he=L.itemSize,Fe=e.get(L);if(Fe===void 0)continue;const ve=Fe.buffer,Pe=Fe.type,Y=Fe.bytesPerElement,ne=Pe===r.INT||Pe===r.UNSIGNED_INT||L.gpuType===pf;if(L.isInterleavedBufferAttribute){const re=L.data,Ce=re.stride,be=L.offset;if(re.isInstancedInterleavedBuffer){for(let xe=0;xe<J.locationSize;xe++)p(J.location+xe,re.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let xe=0;xe<J.locationSize;xe++)m(J.location+xe);r.bindBuffer(r.ARRAY_BUFFER,ve);for(let xe=0;xe<J.locationSize;xe++)S(J.location+xe,he/J.locationSize,Pe,ee,Ce*Y,(be+he/J.locationSize*xe)*Y,ne)}else{if(L.isInstancedBufferAttribute){for(let re=0;re<J.locationSize;re++)p(J.location+re,L.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let re=0;re<J.locationSize;re++)m(J.location+re);r.bindBuffer(r.ARRAY_BUFFER,ve);for(let re=0;re<J.locationSize;re++)S(J.location+re,he/J.locationSize,Pe,ee,he*Y,he/J.locationSize*re*Y,ne)}}else if(U!==void 0){const ee=U[X];if(ee!==void 0)switch(ee.length){case 2:r.vertexAttrib2fv(J.location,ee);break;case 3:r.vertexAttrib3fv(J.location,ee);break;case 4:r.vertexAttrib4fv(J.location,ee);break;default:r.vertexAttrib1fv(J.location,ee)}}}}b()}function w(){E();for(const P in n){const D=n[P];for(const z in D){const k=D[z];for(const F in k){const O=k[F];for(const U in O)h(O[U].object),delete O[U];delete k[F]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;const D=n[P.id];for(const z in D){const k=D[z];for(const F in k){const O=k[F];for(const U in O)h(O[U].object),delete O[U];delete k[F]}}delete n[P.id]}function T(P){for(const D in n){const z=n[D];for(const k in z){const F=z[k];if(F[P.id]===void 0)continue;const O=F[P.id];for(const U in O)h(O[U].object),delete O[U];delete F[P.id]}}}function x(P){for(const D in n){const z=n[D],k=P.isInstancedMesh===!0?P.id:0,F=z[k];if(F!==void 0){for(const O in F){const U=F[O];for(const X in U)h(U[X].object),delete U[X];delete F[O]}delete z[k],Object.keys(z).length===0&&delete n[D]}}}function E(){R(),a=!0,s!==i&&(s=i,c(s.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:E,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:x,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function lS(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function cS(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==Wi&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const x=T===qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Jn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Hi&&!x)}function l(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(We("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),b=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),M=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:v,maxSamples:w,samples:M}}function hS(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new kr,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){const g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,p=r.get(f);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{const b=s?0:n,S=b*4;let v=p.clippingState||null;l.value=v,v=h(g,u,S,d);for(let w=0;w!==S;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,g){const _=f!==null?f.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=d+_*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,v=d;S!==_;++S,v+=4)a.copy(f[S]).applyMatrix4(b,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}const Gr=4,jd=[.125,.215,.35,.446,.526,.582],xs=20,uS=256,no=new Gc,Xd=new ke;let Ah=null,Rh=0,Ch=0,Ph=!1;const fS=new N;class Yd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){const{size:a=256,position:o=fS}=s;Ah=this._renderer.getRenderTarget(),Rh=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),Ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ah,Rh,Ch),this._renderer.xr.enabled=Ph,e.scissorTest=!1,ua(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ds||e.mapping===La?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ah=this._renderer.getRenderTarget(),Rh=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),Ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:qi,format:Wi,colorSpace:pc,depthBuffer:!1},i=Kd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kd(e,t,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=dS(s)),this._blurMaterial=mS(s,e,t),this._ggxMaterial=pS(s,e,t)}return i}_compileMaterial(e){const t=new vt(new en,e);this._renderer.compile(t,no)}_sceneToCubeUV(e,t,n,i,s){const l=new Yn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Xd),f.toneMapping=nr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(i),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new vt(new zs,new xi({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,m=_.material;let p=!1;const b=e.background;b?b.isColor&&(m.color.copy(b),e.background=null,p=!0):(m.color.copy(Xd),p=!0);for(let S=0;S<6;S++){const v=S%3;v===0?(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[S],s.y,s.z)):v===1?(l.up.set(0,0,c[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[S],s.z)):(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[S]));const w=this._cubeSize;ua(i,v*w,S>2?w:0,w,w),f.setRenderTarget(i),p&&f.render(_,l),f.render(e,l)}f.toneMapping=d,f.autoClear=u,e.background=b}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Ds||e.mapping===La;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=$d()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jd());const s=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;ua(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,no)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){const i=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=0+c*1.25,d=f*u,{_lodMax:g}=this,_=this._sizeLods[n],m=3*_*(n>g-Gr?n-g+Gr:0),p=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=g-t,ua(s,m,p,3*_,2*_),i.setRenderTarget(s),i.render(o,no),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-n,ua(e,m,p,3*_,2*_),i.setRenderTarget(e),i.render(o,no)}_blur(e,t,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&pt("blur direction must be either latitudinal or longitudinal!");const h=3,f=this._lodMeshes[i];f.material=c;const u=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*xs-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):xs;m>xs&&We(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xs}`);const p=[];let b=0;for(let T=0;T<xs;++T){const x=T/_,E=Math.exp(-x*x/2);p.push(E),T===0?b+=E:T<m&&(b+=2*E)}for(let T=0;T<p.length;T++)p[T]=p[T]/b;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:S}=this;u.dTheta.value=g,u.mipInt.value=S-n;const v=this._sizeLods[i],w=3*v*(i>S-Gr?i-S+Gr:0),M=4*(this._cubeSize-v);ua(t,w,M,3*v,2*v),l.setRenderTarget(t),l.render(f,no)}}function dS(r){const e=[],t=[],n=[];let i=r;const s=r-Gr+1+jd.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-Gr?l=jd[a-r+Gr-1]:a===0&&(l=0),t.push(l);const c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*d),S=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let M=0;M<d;M++){const T=M%3*2/3-1,x=M>2?0:-1,E=[T,x,0,T+2/3,x,0,T+2/3,x+1,0,T,x,0,T+2/3,x+1,0,T,x+1,0];b.set(E,_*g*M),S.set(u,m*g*M);const R=[M,M,M,M,M,M];v.set(R,p*g*M)}const w=new en;w.setAttribute("position",new vi(b,_)),w.setAttribute("uv",new vi(S,m)),w.setAttribute("faceIndex",new vi(v,p)),n.push(new vt(w,null)),i>Gr&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Kd(r,e,t){const n=new bi(r,e,t);return n.texture.mapping=Oc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ua(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function pS(r,e,t){return new Xt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:uS,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Vc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:br,depthTest:!1,depthWrite:!1})}function mS(r,e,t){const n=new Float32Array(xs),i=new N(0,1,0);return new Xt({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:br,depthTest:!1,depthWrite:!1})}function Jd(){return new Xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:br,depthTest:!1,depthWrite:!1})}function $d(){return new Xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:br,depthTest:!1,depthWrite:!1})}function Vc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class Zm extends bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Gm(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new zs(5,5,5),s=new Xt({name:"CubemapFromEquirect",uniforms:Fa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:br});s.uniforms.tEquirect.value=t;const a=new vt(i,s),o=t.minFilter;return t.minFilter===zr&&(t.minFilter=Fn),new Sb(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}function gS(r){let e=new WeakMap,t=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?a(u):s(u)}function s(u){if(u&&u.isTexture){const d=u.mapping;if(d===Jc||d===$c)if(e.has(u)){const g=e.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const _=new Zm(g.height);return _.fromEquirectangularTexture(r,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){const d=u.mapping,g=d===Jc||d===$c,_=d===Ds||d===La;if(g||_){let m=t.get(u);const p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Yd(r)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const b=u.image;return g&&b&&b.height>0||_&&b&&l(b)?(n===null&&(n=new Yd(r)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Jc?u.mapping=Ds:d===$c&&(u.mapping=La),u}function l(u){let d=0;const g=6;for(let _=0;_<g;_++)u[_]!==void 0&&d++;return d===g}function c(u){const d=u.target;d.removeEventListener("dispose",c);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(u){const d=u.target;d.removeEventListener("dispose",h);const g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function _S(r){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Nu("WebGLRenderer: "+n+" extension not supported."),i}}}function bS(r,e,t,n){const i={},s=new WeakMap;function a(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete i[u.id];const d=s.get(u);d&&(e.remove(d),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,t.memory.geometries++),u}function l(f){const u=f.attributes;for(const d in u)e.update(u[d],r.ARRAY_BUFFER)}function c(f){const u=[],d=f.index,g=f.attributes.position;let _=0;if(g===void 0)return;if(d!==null){const b=d.array;_=d.version;for(let S=0,v=b.length;S<v;S+=3){const w=b[S+0],M=b[S+1],T=b[S+2];u.push(w,M,M,T,T,w)}}else{const b=g.array;_=g.version;for(let S=0,v=b.length/3-1;S<v;S+=3){const w=S+0,M=S+1,T=S+2;u.push(w,M,M,T,T,w)}}const m=new(g.count>=65535?Om:Nm)(u,1);m.version=_;const p=s.get(f);p&&e.remove(p),s.set(f,m)}function h(f){const u=s.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function vS(r,e,t){let n;function i(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,u){r.drawElements(n,u,s,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(r.drawElementsInstanced(n,u,s,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,f,0,d);let _=0;for(let m=0;m<d;m++)_+=u[m];t.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function xS(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function SS(r,e,t){const n=new WeakMap,i=new kt;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let E=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let S=0;d===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let v=o.attributes.position.count*S,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const M=new Float32Array(v*w*4*f),T=new Lm(M,v,w,f);T.type=Hi,T.needsUpdate=!0;const x=S*4;for(let R=0;R<f;R++){const P=m[R],D=p[R],z=b[R],k=v*w*4*R;for(let F=0;F<P.count;F++){const O=F*x;d===!0&&(i.fromBufferAttribute(P,F),M[k+O+0]=i.x,M[k+O+1]=i.y,M[k+O+2]=i.z,M[k+O+3]=0),g===!0&&(i.fromBufferAttribute(D,F),M[k+O+4]=i.x,M[k+O+5]=i.y,M[k+O+6]=i.z,M[k+O+7]=0),_===!0&&(i.fromBufferAttribute(z,F),M[k+O+8]=i.x,M[k+O+9]=i.y,M[k+O+10]=i.z,M[k+O+11]=z.itemSize===4?i.w:1)}}u={count:f,texture:T,size:new Ve(v,w)},n.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];const g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function yS(r,e,t,n,i){let s=new WeakMap;function a(c){const h=i.render.frame,f=c.geometry,u=e.get(c,f);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const MS={[_m]:"LINEAR_TONE_MAPPING",[bm]:"REINHARD_TONE_MAPPING",[vm]:"CINEON_TONE_MAPPING",[xm]:"ACES_FILMIC_TONE_MAPPING",[ym]:"AGX_TONE_MAPPING",[Mm]:"NEUTRAL_TONE_MAPPING",[Sm]:"CUSTOM_TONE_MAPPING"};function wS(r,e,t,n,i){const s=new bi(e,t,{type:r,depthBuffer:n,stencilBuffer:i,depthTexture:n?new Fs(e,t):void 0}),a=new bi(e,t,{type:qi,depthBuffer:!1,stencilBuffer:!1}),o=new en;o.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Et([0,2,0,0,2,0],2));const l=new mb({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new vt(o,l),h=new Gc(-1,1,1,-1,0,1);let f=null,u=null,d=!1,g,_=null,m=[],p=!1;this.setSize=function(b,S){s.setSize(b,S),a.setSize(b,S);for(let v=0;v<m.length;v++){const w=m[v];w.setSize&&w.setSize(b,S)}},this.setEffects=function(b){m=b,p=m.length>0&&m[0].isRenderPass===!0;const S=s.width,v=s.height;for(let w=0;w<m.length;w++){const M=m[w];M.setSize&&M.setSize(S,v)}},this.begin=function(b,S){if(d||b.toneMapping===nr&&m.length===0)return!1;if(_=S,S!==null){const v=S.width,w=S.height;(s.width!==v||s.height!==w)&&this.setSize(v,w)}return p===!1&&b.setRenderTarget(s),g=b.toneMapping,b.toneMapping=nr,!0},this.hasRenderPass=function(){return p},this.end=function(b,S){b.toneMapping=g,d=!0;let v=s,w=a;for(let M=0;M<m.length;M++){const T=m[M];if(T.enabled!==!1&&(T.render(b,w,v,S),T.needsSwap!==!1)){const x=v;v=w,w=x}}if(f!==b.outputColorSpace||u!==b.toneMapping){f=b.outputColorSpace,u=b.toneMapping,l.defines={},ft.getTransfer(f)===St&&(l.defines.SRGB_TRANSFER="");const M=MS[u];M&&(l.defines[M]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=v.texture,b.setRenderTarget(_),b.render(c,h),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){s.depthTexture&&s.depthTexture.dispose(),s.dispose(),a.dispose(),o.dispose(),l.dispose()}}const Qm=new In,Bu=new Fs(1,1),eg=new Lm,tg=new G_,ng=new Gm,Zd=[],Qd=[],ep=new Float32Array(16),tp=new Float32Array(9),np=new Float32Array(4);function Ha(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Zd[i];if(s===void 0&&(s=new Float32Array(i),Zd[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function un(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function fn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Hc(r,e){let t=Qd[e];t===void 0&&(t=new Int32Array(e),Qd[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function ES(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function TS(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;r.uniform2fv(this.addr,e),fn(t,e)}}function AS(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;r.uniform3fv(this.addr,e),fn(t,e)}}function RS(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;r.uniform4fv(this.addr,e),fn(t,e)}}function CS(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;np.set(n),r.uniformMatrix2fv(this.addr,!1,np),fn(t,n)}}function PS(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;tp.set(n),r.uniformMatrix3fv(this.addr,!1,tp),fn(t,n)}}function DS(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;ep.set(n),r.uniformMatrix4fv(this.addr,!1,ep),fn(t,n)}}function LS(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function FS(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;r.uniform2iv(this.addr,e),fn(t,e)}}function US(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;r.uniform3iv(this.addr,e),fn(t,e)}}function IS(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;r.uniform4iv(this.addr,e),fn(t,e)}}function NS(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function OS(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;r.uniform2uiv(this.addr,e),fn(t,e)}}function kS(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;r.uniform3uiv(this.addr,e),fn(t,e)}}function BS(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;r.uniform4uiv(this.addr,e),fn(t,e)}}function zS(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Bu.compareFunction=t.isReversedDepthBuffer()?Sf:xf,s=Bu):s=Qm,t.setTexture2D(e||s,i)}function GS(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||tg,i)}function VS(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||ng,i)}function HS(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||eg,i)}function WS(r){switch(r){case 5126:return ES;case 35664:return TS;case 35665:return AS;case 35666:return RS;case 35674:return CS;case 35675:return PS;case 35676:return DS;case 5124:case 35670:return LS;case 35667:case 35671:return FS;case 35668:case 35672:return US;case 35669:case 35673:return IS;case 5125:return NS;case 36294:return OS;case 36295:return kS;case 36296:return BS;case 35678:case 36198:case 36298:case 36306:case 35682:return zS;case 35679:case 36299:case 36307:return GS;case 35680:case 36300:case 36308:case 36293:return VS;case 36289:case 36303:case 36311:case 36292:return HS}}function qS(r,e){r.uniform1fv(this.addr,e)}function jS(r,e){const t=Ha(e,this.size,2);r.uniform2fv(this.addr,t)}function XS(r,e){const t=Ha(e,this.size,3);r.uniform3fv(this.addr,t)}function YS(r,e){const t=Ha(e,this.size,4);r.uniform4fv(this.addr,t)}function KS(r,e){const t=Ha(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function JS(r,e){const t=Ha(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function $S(r,e){const t=Ha(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function ZS(r,e){r.uniform1iv(this.addr,e)}function QS(r,e){r.uniform2iv(this.addr,e)}function ey(r,e){r.uniform3iv(this.addr,e)}function ty(r,e){r.uniform4iv(this.addr,e)}function ny(r,e){r.uniform1uiv(this.addr,e)}function iy(r,e){r.uniform2uiv(this.addr,e)}function ry(r,e){r.uniform3uiv(this.addr,e)}function sy(r,e){r.uniform4uiv(this.addr,e)}function ay(r,e,t){const n=this.cache,i=e.length,s=Hc(t,i);un(n,s)||(r.uniform1iv(this.addr,s),fn(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=Bu:a=Qm;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,s[o])}function oy(r,e,t){const n=this.cache,i=e.length,s=Hc(t,i);un(n,s)||(r.uniform1iv(this.addr,s),fn(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||tg,s[a])}function ly(r,e,t){const n=this.cache,i=e.length,s=Hc(t,i);un(n,s)||(r.uniform1iv(this.addr,s),fn(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||ng,s[a])}function cy(r,e,t){const n=this.cache,i=e.length,s=Hc(t,i);un(n,s)||(r.uniform1iv(this.addr,s),fn(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||eg,s[a])}function hy(r){switch(r){case 5126:return qS;case 35664:return jS;case 35665:return XS;case 35666:return YS;case 35674:return KS;case 35675:return JS;case 35676:return $S;case 5124:case 35670:return ZS;case 35667:case 35671:return QS;case 35668:case 35672:return ey;case 35669:case 35673:return ty;case 5125:return ny;case 36294:return iy;case 36295:return ry;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ay;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return ly;case 36289:case 36303:case 36311:case 36292:return cy}}class uy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=WS(t.type)}}class fy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hy(t.type)}}class dy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const Dh=/(\w+)(\])?(\[|\.)?/g;function ip(r,e){r.seq.push(e),r.map[e.id]=e}function py(r,e,t){const n=r.name,i=n.length;for(Dh.lastIndex=0;;){const s=Dh.exec(n),a=Dh.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){ip(t,c===void 0?new uy(o,r,e):new fy(o,r,e));break}else{let f=t.map[o];f===void 0&&(f=new dy(o),ip(t,f)),t=f}}}class nc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);py(o,l,this)}const i=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function rp(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const my=37297;let gy=0;function _y(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const sp=new $e;function by(r){ft._getMatrix(sp,ft.workingColorSpace,r);const e=`mat3( ${sp.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(r)){case mc:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function ap(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+_y(r.getShaderSource(e),o)}else return s}function vy(r,e){const t=by(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const xy={[_m]:"Linear",[bm]:"Reinhard",[vm]:"Cineon",[xm]:"ACESFilmic",[ym]:"AgX",[Mm]:"Neutral",[Sm]:"Custom"};function Sy(r,e){const t=xy[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ul=new N;function yy(){ft.getLuminanceCoefficients(Ul);const r=Ul.x.toFixed(4),e=Ul.y.toFixed(4),t=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function My(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function wy(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ey(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function fo(r){return r!==""}function op(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lp(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function zu(r){return r.replace(Ty,Ry)}const Ay=new Map;function Ry(r,e){let t=nt[e];if(t===void 0){const n=Ay.get(e);if(n!==void 0)t=nt[n],We('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zu(t)}const Cy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cp(r){return r.replace(Cy,Py)}function Py(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function hp(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Dy={[$l]:"SHADOWMAP_TYPE_PCF",[uo]:"SHADOWMAP_TYPE_VSM"};function Ly(r){return Dy[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Fy={[Ds]:"ENVMAP_TYPE_CUBE",[La]:"ENVMAP_TYPE_CUBE",[Oc]:"ENVMAP_TYPE_CUBE_UV"};function Uy(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":Fy[r.envMapMode]||"ENVMAP_TYPE_CUBE"}const Iy={[La]:"ENVMAP_MODE_REFRACTION"};function Ny(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Iy[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Oy={[gm]:"ENVMAP_BLENDING_MULTIPLY",[s_]:"ENVMAP_BLENDING_MIX",[a_]:"ENVMAP_BLENDING_ADD"};function ky(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Oy[r.combine]||"ENVMAP_BLENDING_NONE"}function By(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function zy(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Ly(t),c=Uy(t),h=Ny(t),f=ky(t),u=By(t),d=My(t),g=wy(s),_=i.createProgram();let m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fo).join(`
`),p.length>0&&(p+=`
`)):(m=[hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),p=[hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==nr?"#define TONE_MAPPING":"",t.toneMapping!==nr?nt.tonemapping_pars_fragment:"",t.toneMapping!==nr?Sy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,vy("linearToOutputTexel",t.outputColorSpace),yy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fo).join(`
`)),a=zu(a),a=op(a,t),a=lp(a,t),o=zu(o),o=op(o,t),o=lp(o,t),a=cp(a),o=cp(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=b+m+a,v=b+p+o,w=rp(i,i.VERTEX_SHADER,S),M=rp(i,i.FRAGMENT_SHADER,v);i.attachShader(_,w),i.attachShader(_,M),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function T(P){if(r.debug.checkShaderErrors){const D=i.getProgramInfoLog(_)||"",z=i.getShaderInfoLog(w)||"",k=i.getShaderInfoLog(M)||"",F=D.trim(),O=z.trim(),U=k.trim();let X=!0,J=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(X=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,w,M);else{const L=ap(i,w,"vertex"),ee=ap(i,M,"fragment");pt("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+L+`
`+ee)}else F!==""?We("WebGLProgram: Program Info Log:",F):(O===""||U==="")&&(J=!1);J&&(P.diagnostics={runnable:X,programLog:F,vertexShader:{log:O,prefix:m},fragmentShader:{log:U,prefix:p}})}i.deleteShader(w),i.deleteShader(M),x=new nc(i,_),E=Ey(i,_)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(_,my)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gy++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=M,this}let Gy=0;class Vy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Hy(e),t.set(e,n)),n}}class Hy{constructor(e){this.id=Gy++,this.code=e,this.usedTimes=0}}function Wy(r){return r===Ls||r===fc||r===dc}function qy(r,e,t,n,i,s){const a=new Fm,o=new Vy,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer;let u=n.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,E,R,P,D,z){const k=P.fog,F=D.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=e.get(x.envMap||O,U),J=X&&X.mapping===Oc?X.image.height:null,L=d[x.type];x.precision!==null&&(u=n.getMaxPrecision(x.precision),u!==x.precision&&We("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));const ee=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,he=ee!==void 0?ee.length:0;let Fe=0;F.morphAttributes.position!==void 0&&(Fe=1),F.morphAttributes.normal!==void 0&&(Fe=2),F.morphAttributes.color!==void 0&&(Fe=3);let ve,Pe,Y,ne;if(L){const de=$i[L];ve=de.vertexShader,Pe=de.fragmentShader}else ve=x.vertexShader,Pe=x.fragmentShader,o.update(x),Y=o.getVertexShaderID(x),ne=o.getFragmentShaderID(x);const re=r.getRenderTarget(),Ce=r.state.buffers.depth.getReversed(),be=D.isInstancedMesh===!0,xe=D.isBatchedMesh===!0,Ke=!!x.map,Re=!!x.matcap,Be=!!X,tt=!!x.aoMap,He=!!x.lightMap,q=!!x.bumpMap,ht=!!x.normalMap,Bt=!!x.displacementMap,B=!!x.emissiveMap,Ze=!!x.metalnessMap,Xe=!!x.roughnessMap,ut=x.anisotropy>0,ge=x.clearcoat>0,et=x.dispersion>0,C=x.iridescence>0,y=x.sheen>0,V=x.transmission>0,Z=ut&&!!x.anisotropyMap,ie=ge&&!!x.clearcoatMap,pe=ge&&!!x.clearcoatNormalMap,ae=ge&&!!x.clearcoatRoughnessMap,K=C&&!!x.iridescenceMap,te=C&&!!x.iridescenceThicknessMap,Se=y&&!!x.sheenColorMap,Ae=y&&!!x.sheenRoughnessMap,me=!!x.specularMap,ue=!!x.specularColorMap,_e=!!x.specularIntensityMap,qe=V&&!!x.transmissionMap,Je=V&&!!x.thicknessMap,I=!!x.gradientMap,ce=!!x.alphaMap,Q=x.alphaTest>0,Me=!!x.alphaHash,fe=!!x.extensions;let se=nr;x.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(se=r.toneMapping);const le={shaderID:L,shaderType:x.type,shaderName:x.name,vertexShader:ve,fragmentShader:Pe,defines:x.defines,customVertexShaderID:Y,customFragmentShaderID:ne,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:xe,batchingColor:xe&&D._colorsTexture!==null,instancing:be,instancingColor:be&&D.instanceColor!==null,instancingMorph:be&&D.morphTexture!==null,outputColorSpace:re===null?r.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ke,matcap:Re,envMap:Be,envMapMode:Be&&X.mapping,envMapCubeUVHeight:J,aoMap:tt,lightMap:He,bumpMap:q,normalMap:ht,displacementMap:Bt,emissiveMap:B,normalMapObjectSpace:ht&&x.normalMapType===c_,normalMapTangentSpace:ht&&x.normalMapType===Uu,packedNormalMap:ht&&x.normalMapType===Uu&&Wy(x.normalMap.format),metalnessMap:Ze,roughnessMap:Xe,anisotropy:ut,anisotropyMap:Z,clearcoat:ge,clearcoatMap:ie,clearcoatNormalMap:pe,clearcoatRoughnessMap:ae,dispersion:et,iridescence:C,iridescenceMap:K,iridescenceThicknessMap:te,sheen:y,sheenColorMap:Se,sheenRoughnessMap:Ae,specularMap:me,specularColorMap:ue,specularIntensityMap:_e,transmission:V,transmissionMap:qe,thicknessMap:Je,gradientMap:I,opaque:x.transparent===!1&&x.blending===Xr&&x.alphaToCoverage===!1,alphaMap:ce,alphaTest:Q,alphaHash:Me,combine:x.combine,mapUv:Ke&&g(x.map.channel),aoMapUv:tt&&g(x.aoMap.channel),lightMapUv:He&&g(x.lightMap.channel),bumpMapUv:q&&g(x.bumpMap.channel),normalMapUv:ht&&g(x.normalMap.channel),displacementMapUv:Bt&&g(x.displacementMap.channel),emissiveMapUv:B&&g(x.emissiveMap.channel),metalnessMapUv:Ze&&g(x.metalnessMap.channel),roughnessMapUv:Xe&&g(x.roughnessMap.channel),anisotropyMapUv:Z&&g(x.anisotropyMap.channel),clearcoatMapUv:ie&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:pe&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:te&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&g(x.sheenRoughnessMap.channel),specularMapUv:me&&g(x.specularMap.channel),specularColorMapUv:ue&&g(x.specularColorMap.channel),specularIntensityMapUv:_e&&g(x.specularIntensityMap.channel),transmissionMapUv:qe&&g(x.transmissionMap.channel),thicknessMapUv:Je&&g(x.thicknessMap.channel),alphaMapUv:ce&&g(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ht||ut),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(Ke||ce),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&ht===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ce,skinning:D.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Fe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:z.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:se,decodeVideoTexture:Ke&&x.map.isVideoTexture===!0&&ft.getTransfer(x.map.colorSpace)===St,decodeVideoTextureEmissive:B&&x.emissiveMap.isVideoTexture===!0&&ft.getTransfer(x.emissiveMap.colorSpace)===St,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pr,flipSided:x.side===Un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:fe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&x.extensions.multiDraw===!0||xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function m(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const R in x.defines)E.push(R),E.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(E,x),b(E,x),E.push(r.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function p(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function b(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),x.push(a.mask)}function S(x){const E=d[x.type];let R;if(E){const P=$i[E];R=Wm.clone(P.uniforms)}else R=x.uniforms;return R}function v(x,E){let R=h.get(E);return R!==void 0?++R.usedTimes:(R=new zy(r,E,x,i),c.push(R),h.set(E,R)),R}function w(x){if(--x.usedTimes===0){const E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function M(x){o.remove(x)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:S,acquireProgram:v,releaseProgram:w,releaseShaderCache:M,programs:c,dispose:T}}function jy(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function Xy(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function up(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function fp(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,_,m,p){let b=r[e];return b===void 0?(b={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:p},r[e]=b):(b.id=u.id,b.object=u,b.geometry=d,b.material=g,b.materialVariant=a(u),b.groupOrder=_,b.renderOrder=u.renderOrder,b.z=m,b.group=p),e++,b}function l(u,d,g,_,m,p){const b=o(u,d,g,_,m,p);g.transmission>0?n.push(b):g.transparent===!0?i.push(b):t.push(b)}function c(u,d,g,_,m,p){const b=o(u,d,g,_,m,p);g.transmission>0?n.unshift(b):g.transparent===!0?i.unshift(b):t.unshift(b)}function h(u,d){t.length>1&&t.sort(u||Xy),n.length>1&&n.sort(d||up),i.length>1&&i.sort(d||up)}function f(){for(let u=e,d=r.length;u<d;u++){const g=r[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:f,sort:h}}function Yy(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new fp,r.set(n,[a])):i>=s.length?(a=new fp,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function Ky(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new ke};break;case"SpotLight":t={position:new N,direction:new N,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new N,halfWidth:new N,halfHeight:new N};break}return r[e.id]=t,t}}}function Jy(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let $y=0;function Zy(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Qy(r){const e=new Ky,t=Jy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const i=new N,s=new gt,a=new gt;function o(c){let h=0,f=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,b=0,S=0,v=0,w=0,M=0,T=0;c.sort(Zy);for(let E=0,R=c.length;E<R;E++){const P=c[E],D=P.color,z=P.intensity,k=P.distance;let F=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ls?F=P.shadow.map.texture:F=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=D.r*z,f+=D.g*z,u+=D.b*z;else if(P.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(P.sh.coefficients[O],z);T++}else if(P.isDirectionalLight){const O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const U=P.shadow,X=t.get(P);X.shadowIntensity=U.intensity,X.shadowBias=U.bias,X.shadowNormalBias=U.normalBias,X.shadowRadius=U.radius,X.shadowMapSize=U.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=P.shadow.matrix,b++}n.directional[d]=O,d++}else if(P.isSpotLight){const O=e.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(D).multiplyScalar(z),O.distance=k,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,n.spot[_]=O;const U=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,U.updateMatrices(P),P.castShadow&&M++),n.spotLightMatrix[_]=U.matrix,P.castShadow){const X=t.get(P);X.shadowIntensity=U.intensity,X.shadowBias=U.bias,X.shadowNormalBias=U.normalBias,X.shadowRadius=U.radius,X.shadowMapSize=U.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=F,v++}_++}else if(P.isRectAreaLight){const O=e.get(P);O.color.copy(D).multiplyScalar(z),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=O,m++}else if(P.isPointLight){const O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){const U=P.shadow,X=t.get(P);X.shadowIntensity=U.intensity,X.shadowBias=U.bias,X.shadowNormalBias=U.normalBias,X.shadowRadius=U.radius,X.shadowMapSize=U.mapSize,X.shadowCameraNear=U.camera.near,X.shadowCameraFar=U.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=P.shadow.matrix,S++}n.point[g]=O,g++}else if(P.isHemisphereLight){const O=e.get(P);O.skyColor.copy(P.color).multiplyScalar(z),O.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[p]=O,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const x=n.hash;(x.directionalLength!==d||x.pointLength!==g||x.spotLength!==_||x.rectAreaLength!==m||x.hemiLength!==p||x.numDirectionalShadows!==b||x.numPointShadows!==S||x.numSpotShadows!==v||x.numSpotMaps!==w||x.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+w-M,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,x.directionalLength=d,x.pointLength=g,x.spotLength=_,x.rectAreaLength=m,x.hemiLength=p,x.numDirectionalShadows=b,x.numPointShadows=S,x.numSpotShadows=v,x.numSpotMaps=w,x.numLightProbes=T,n.version=$y++)}function l(c,h){let f=0,u=0,d=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const S=c[p];if(S.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(S.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(S.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(S.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function dp(r){const e=new Qy(r),t=[],n=[],i=[];function s(u){f.camera=u,t.length=0,n.length=0,i.length=0}function a(u){t.push(u)}function o(u){n.push(u)}function l(u){i.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function eM(r){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let o;return a===void 0?(o=new dp(r),e.set(i,[o])):s>=a.length?(o=new dp(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const tM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nM=`uniform sampler2D shadow_pass;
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
}`,iM=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],rM=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],pp=new gt,io=new N,Lh=new N;function sM(r,e,t){let n=new Tf;const i=new Ve,s=new Ve,a=new kt,o=new gb,l=new _b,c={},h=t.maxTextureSize,f={[Qr]:Un,[Un]:Qr,[pr]:pr},u=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:tM,fragmentShader:nM}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const g=new en;g.setAttribute("position",new vi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new vt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let p=this.type;this.render=function(M,T,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===z0&&(We("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=$l);const E=r.getRenderTarget(),R=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),D=r.state;D.setBlending(br),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const z=p!==this.type;z&&T.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(F=>F.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,F=M.length;k<F;k++){const O=M[k],U=O.shadow;if(U===void 0){We("WebGLShadowMap:",O,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);const X=U.getFrameExtents();i.multiply(X),s.copy(U.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/X.x),i.x=s.x*X.x,U.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/X.y),i.y=s.y*X.y,U.mapSize.y=s.y));const J=r.state.buffers.depth.getReversed();if(U.camera._reversedDepth=J,U.map===null||z===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===uo){if(O.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new bi(i.x,i.y,{format:Ls,type:qi,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),U.map.texture.name=O.name+".shadowMap",U.map.depthTexture=new Fs(i.x,i.y,Hi),U.map.depthTexture.name=O.name+".shadowMapDepth",U.map.depthTexture.format=Mr,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=yn,U.map.depthTexture.magFilter=yn}else O.isPointLight?(U.map=new Zm(i.x),U.map.depthTexture=new cb(i.x,rr)):(U.map=new bi(i.x,i.y),U.map.depthTexture=new Fs(i.x,i.y,rr)),U.map.depthTexture.name=O.name+".shadowMap",U.map.depthTexture.format=Mr,this.type===$l?(U.map.depthTexture.compareFunction=J?Sf:xf,U.map.depthTexture.minFilter=Fn,U.map.depthTexture.magFilter=Fn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=yn,U.map.depthTexture.magFilter=yn);U.camera.updateProjectionMatrix()}const L=U.map.isWebGLCubeRenderTarget?6:1;for(let ee=0;ee<L;ee++){if(U.map.isWebGLCubeRenderTarget)r.setRenderTarget(U.map,ee),r.clear();else{ee===0&&(r.setRenderTarget(U.map),r.clear());const he=U.getViewport(ee);a.set(s.x*he.x,s.y*he.y,s.x*he.z,s.y*he.w),D.viewport(a)}if(O.isPointLight){const he=U.camera,Fe=U.matrix,ve=O.distance||he.far;ve!==he.far&&(he.far=ve,he.updateProjectionMatrix()),io.setFromMatrixPosition(O.matrixWorld),he.position.copy(io),Lh.copy(he.position),Lh.add(iM[ee]),he.up.copy(rM[ee]),he.lookAt(Lh),he.updateMatrixWorld(),Fe.makeTranslation(-io.x,-io.y,-io.z),pp.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),U._frustum.setFromProjectionMatrix(pp,he.coordinateSystem,he.reversedDepth)}else U.updateMatrices(O);n=U.getFrustum(),v(T,x,U.camera,O,this.type)}U.isPointLightShadow!==!0&&this.type===uo&&b(U,x),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(E,R,P)};function b(M,T){const x=e.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new bi(i.x,i.y,{format:Ls,type:qi})),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(T,null,x,u,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(T,null,x,d,_,null)}function S(M,T,x,E){let R=null;const P=x.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)R=P;else if(R=x.isPointLight===!0?l:o,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const D=R.uuid,z=T.uuid;let k=c[D];k===void 0&&(k={},c[D]=k);let F=k[z];F===void 0&&(F=R.clone(),k[z]=F,T.addEventListener("dispose",w)),R=F}if(R.visible=T.visible,R.wireframe=T.wireframe,E===uo?R.side=T.shadowSide!==null?T.shadowSide:T.side:R.side=T.shadowSide!==null?T.shadowSide:f[T.side],R.alphaMap=T.alphaMap,R.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,R.map=T.map,R.clipShadows=T.clipShadows,R.clippingPlanes=T.clippingPlanes,R.clipIntersection=T.clipIntersection,R.displacementMap=T.displacementMap,R.displacementScale=T.displacementScale,R.displacementBias=T.displacementBias,R.wireframeLinewidth=T.wireframeLinewidth,R.linewidth=T.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const D=r.properties.get(R);D.light=x}return R}function v(M,T,x,E,R){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===uo)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,M.matrixWorld);const z=e.update(M),k=M.material;if(Array.isArray(k)){const F=z.groups;for(let O=0,U=F.length;O<U;O++){const X=F[O],J=k[X.materialIndex];if(J&&J.visible){const L=S(M,J,E,R);M.onBeforeShadow(r,M,T,x,z,L,X),r.renderBufferDirect(x,null,z,L,M,X),M.onAfterShadow(r,M,T,x,z,L,X)}}}else if(k.visible){const F=S(M,k,E,R);M.onBeforeShadow(r,M,T,x,z,F,null),r.renderBufferDirect(x,null,z,F,M,null),M.onAfterShadow(r,M,T,x,z,F,null)}}const D=M.children;for(let z=0,k=D.length;z<k;z++)v(D[z],T,x,E,R)}function w(M){M.target.removeEventListener("dispose",w);for(const x in c){const E=c[x],R=M.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function aM(r,e){function t(){let I=!1;const ce=new kt;let Q=null;const Me=new kt(0,0,0,0);return{setMask:function(fe){Q!==fe&&!I&&(r.colorMask(fe,fe,fe,fe),Q=fe)},setLocked:function(fe){I=fe},setClear:function(fe,se,le,de,ze){ze===!0&&(fe*=de,se*=de,le*=de),ce.set(fe,se,le,de),Me.equals(ce)===!1&&(r.clearColor(fe,se,le,de),Me.copy(ce))},reset:function(){I=!1,Q=null,Me.set(-1,0,0,0)}}}function n(){let I=!1,ce=!1,Q=null,Me=null,fe=null;return{setReversed:function(se){if(ce!==se){const le=e.get("EXT_clip_control");se?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),ce=se;const de=fe;fe=null,this.setClear(de)}},getReversed:function(){return ce},setTest:function(se){se?re(r.DEPTH_TEST):Ce(r.DEPTH_TEST)},setMask:function(se){Q!==se&&!I&&(r.depthMask(se),Q=se)},setFunc:function(se){if(ce&&(se=v_[se]),Me!==se){switch(se){case Jh:r.depthFunc(r.NEVER);break;case $h:r.depthFunc(r.ALWAYS);break;case Zh:r.depthFunc(r.LESS);break;case Da:r.depthFunc(r.LEQUAL);break;case Qh:r.depthFunc(r.EQUAL);break;case eu:r.depthFunc(r.GEQUAL);break;case tu:r.depthFunc(r.GREATER);break;case nu:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Me=se}},setLocked:function(se){I=se},setClear:function(se){fe!==se&&(fe=se,ce&&(se=1-se),r.clearDepth(se))},reset:function(){I=!1,Q=null,Me=null,fe=null,ce=!1}}}function i(){let I=!1,ce=null,Q=null,Me=null,fe=null,se=null,le=null,de=null,ze=null;return{setTest:function(oe){I||(oe?re(r.STENCIL_TEST):Ce(r.STENCIL_TEST))},setMask:function(oe){ce!==oe&&!I&&(r.stencilMask(oe),ce=oe)},setFunc:function(oe,Ge,Ue){(Q!==oe||Me!==Ge||fe!==Ue)&&(r.stencilFunc(oe,Ge,Ue),Q=oe,Me=Ge,fe=Ue)},setOp:function(oe,Ge,Ue){(se!==oe||le!==Ge||de!==Ue)&&(r.stencilOp(oe,Ge,Ue),se=oe,le=Ge,de=Ue)},setLocked:function(oe){I=oe},setClear:function(oe){ze!==oe&&(r.clearStencil(oe),ze=oe)},reset:function(){I=!1,ce=null,Q=null,Me=null,fe=null,se=null,le=null,de=null,ze=null}}}const s=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},f={},u={},d=new WeakMap,g=[],_=null,m=!1,p=null,b=null,S=null,v=null,w=null,M=null,T=null,x=new ke(0,0,0),E=0,R=!1,P=null,D=null,z=null,k=null,F=null;const O=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,X=0;const J=r.getParameter(r.VERSION);J.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(J)[1]),U=X>=1):J.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),U=X>=2);let L=null,ee={};const he=r.getParameter(r.SCISSOR_BOX),Fe=r.getParameter(r.VIEWPORT),ve=new kt().fromArray(he),Pe=new kt().fromArray(Fe);function Y(I,ce,Q,Me){const fe=new Uint8Array(4),se=r.createTexture();r.bindTexture(I,se),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let le=0;le<Q;le++)I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?r.texImage3D(ce,0,r.RGBA,1,1,Me,0,r.RGBA,r.UNSIGNED_BYTE,fe):r.texImage2D(ce+le,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,fe);return se}const ne={};ne[r.TEXTURE_2D]=Y(r.TEXTURE_2D,r.TEXTURE_2D,1),ne[r.TEXTURE_CUBE_MAP]=Y(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[r.TEXTURE_2D_ARRAY]=Y(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ne[r.TEXTURE_3D]=Y(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(r.DEPTH_TEST),a.setFunc(Da),q(!1),ht(ad),re(r.CULL_FACE),tt(br);function re(I){h[I]!==!0&&(r.enable(I),h[I]=!0)}function Ce(I){h[I]!==!1&&(r.disable(I),h[I]=!1)}function be(I,ce){return u[I]!==ce?(r.bindFramebuffer(I,ce),u[I]=ce,I===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ce),I===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ce),!0):!1}function xe(I,ce){let Q=g,Me=!1;if(I){Q=d.get(ce),Q===void 0&&(Q=[],d.set(ce,Q));const fe=I.textures;if(Q.length!==fe.length||Q[0]!==r.COLOR_ATTACHMENT0){for(let se=0,le=fe.length;se<le;se++)Q[se]=r.COLOR_ATTACHMENT0+se;Q.length=fe.length,Me=!0}}else Q[0]!==r.BACK&&(Q[0]=r.BACK,Me=!0);Me&&r.drawBuffers(Q)}function Ke(I){return _!==I?(r.useProgram(I),_=I,!0):!1}const Re={[vs]:r.FUNC_ADD,[V0]:r.FUNC_SUBTRACT,[H0]:r.FUNC_REVERSE_SUBTRACT};Re[W0]=r.MIN,Re[q0]=r.MAX;const Be={[j0]:r.ZERO,[X0]:r.ONE,[Y0]:r.SRC_COLOR,[Yh]:r.SRC_ALPHA,[e_]:r.SRC_ALPHA_SATURATE,[Z0]:r.DST_COLOR,[J0]:r.DST_ALPHA,[K0]:r.ONE_MINUS_SRC_COLOR,[Kh]:r.ONE_MINUS_SRC_ALPHA,[Q0]:r.ONE_MINUS_DST_COLOR,[$0]:r.ONE_MINUS_DST_ALPHA,[t_]:r.CONSTANT_COLOR,[n_]:r.ONE_MINUS_CONSTANT_COLOR,[i_]:r.CONSTANT_ALPHA,[r_]:r.ONE_MINUS_CONSTANT_ALPHA};function tt(I,ce,Q,Me,fe,se,le,de,ze,oe){if(I===br){m===!0&&(Ce(r.BLEND),m=!1);return}if(m===!1&&(re(r.BLEND),m=!0),I!==G0){if(I!==p||oe!==R){if((b!==vs||w!==vs)&&(r.blendEquation(r.FUNC_ADD),b=vs,w=vs),oe)switch(I){case Xr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case es:r.blendFunc(r.ONE,r.ONE);break;case od:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ld:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:pt("WebGLState: Invalid blending: ",I);break}else switch(I){case Xr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case es:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case od:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ld:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",I);break}S=null,v=null,M=null,T=null,x.set(0,0,0),E=0,p=I,R=oe}return}fe=fe||ce,se=se||Q,le=le||Me,(ce!==b||fe!==w)&&(r.blendEquationSeparate(Re[ce],Re[fe]),b=ce,w=fe),(Q!==S||Me!==v||se!==M||le!==T)&&(r.blendFuncSeparate(Be[Q],Be[Me],Be[se],Be[le]),S=Q,v=Me,M=se,T=le),(de.equals(x)===!1||ze!==E)&&(r.blendColor(de.r,de.g,de.b,ze),x.copy(de),E=ze),p=I,R=!1}function He(I,ce){I.side===pr?Ce(r.CULL_FACE):re(r.CULL_FACE);let Q=I.side===Un;ce&&(Q=!Q),q(Q),I.blending===Xr&&I.transparent===!1?tt(br):tt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const Me=I.stencilWrite;o.setTest(Me),Me&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),B(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?re(r.SAMPLE_ALPHA_TO_COVERAGE):Ce(r.SAMPLE_ALPHA_TO_COVERAGE)}function q(I){P!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),P=I)}function ht(I){I!==k0?(re(r.CULL_FACE),I!==D&&(I===ad?r.cullFace(r.BACK):I===B0?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ce(r.CULL_FACE),D=I}function Bt(I){I!==z&&(U&&r.lineWidth(I),z=I)}function B(I,ce,Q){I?(re(r.POLYGON_OFFSET_FILL),(k!==ce||F!==Q)&&(k=ce,F=Q,a.getReversed()&&(ce=-ce),r.polygonOffset(ce,Q))):Ce(r.POLYGON_OFFSET_FILL)}function Ze(I){I?re(r.SCISSOR_TEST):Ce(r.SCISSOR_TEST)}function Xe(I){I===void 0&&(I=r.TEXTURE0+O-1),L!==I&&(r.activeTexture(I),L=I)}function ut(I,ce,Q){Q===void 0&&(L===null?Q=r.TEXTURE0+O-1:Q=L);let Me=ee[Q];Me===void 0&&(Me={type:void 0,texture:void 0},ee[Q]=Me),(Me.type!==I||Me.texture!==ce)&&(L!==Q&&(r.activeTexture(Q),L=Q),r.bindTexture(I,ce||ne[I]),Me.type=I,Me.texture=ce)}function ge(){const I=ee[L];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function et(){try{r.compressedTexImage2D(...arguments)}catch(I){pt("WebGLState:",I)}}function C(){try{r.compressedTexImage3D(...arguments)}catch(I){pt("WebGLState:",I)}}function y(){try{r.texSubImage2D(...arguments)}catch(I){pt("WebGLState:",I)}}function V(){try{r.texSubImage3D(...arguments)}catch(I){pt("WebGLState:",I)}}function Z(){try{r.compressedTexSubImage2D(...arguments)}catch(I){pt("WebGLState:",I)}}function ie(){try{r.compressedTexSubImage3D(...arguments)}catch(I){pt("WebGLState:",I)}}function pe(){try{r.texStorage2D(...arguments)}catch(I){pt("WebGLState:",I)}}function ae(){try{r.texStorage3D(...arguments)}catch(I){pt("WebGLState:",I)}}function K(){try{r.texImage2D(...arguments)}catch(I){pt("WebGLState:",I)}}function te(){try{r.texImage3D(...arguments)}catch(I){pt("WebGLState:",I)}}function Se(I){return f[I]!==void 0?f[I]:r.getParameter(I)}function Ae(I,ce){f[I]!==ce&&(r.pixelStorei(I,ce),f[I]=ce)}function me(I){ve.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),ve.copy(I))}function ue(I){Pe.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),Pe.copy(I))}function _e(I,ce){let Q=c.get(ce);Q===void 0&&(Q=new WeakMap,c.set(ce,Q));let Me=Q.get(I);Me===void 0&&(Me=r.getUniformBlockIndex(ce,I.name),Q.set(I,Me))}function qe(I,ce){const Me=c.get(ce).get(I);l.get(ce)!==Me&&(r.uniformBlockBinding(ce,Me,I.__bindingPointIndex),l.set(ce,Me))}function Je(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},f={},L=null,ee={},u={},d=new WeakMap,g=[],_=null,m=!1,p=null,b=null,S=null,v=null,w=null,M=null,T=null,x=new ke(0,0,0),E=0,R=!1,P=null,D=null,z=null,k=null,F=null,ve.set(0,0,r.canvas.width,r.canvas.height),Pe.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:re,disable:Ce,bindFramebuffer:be,drawBuffers:xe,useProgram:Ke,setBlending:tt,setMaterial:He,setFlipSided:q,setCullFace:ht,setLineWidth:Bt,setPolygonOffset:B,setScissorTest:Ze,activeTexture:Xe,bindTexture:ut,unbindTexture:ge,compressedTexImage2D:et,compressedTexImage3D:C,texImage2D:K,texImage3D:te,pixelStorei:Ae,getParameter:Se,updateUBOMapping:_e,uniformBlockBinding:qe,texStorage2D:pe,texStorage3D:ae,texSubImage2D:y,texSubImage3D:V,compressedTexSubImage2D:Z,compressedTexSubImage3D:ie,scissor:me,viewport:ue,reset:Je}}function oM(r,e,t,n,i,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,h=new WeakMap,f=new Set;let u;const d=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,y){return g?new OffscreenCanvas(C,y):gc("canvas")}function m(C,y,V){let Z=1;const ie=et(C);if((ie.width>V||ie.height>V)&&(Z=V/Math.max(ie.width,ie.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const pe=Math.floor(Z*ie.width),ae=Math.floor(Z*ie.height);u===void 0&&(u=_(pe,ae));const K=y?_(pe,ae):u;return K.width=pe,K.height=ae,K.getContext("2d").drawImage(C,0,0,pe,ae),We("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+pe+"x"+ae+")."),K}else return"data"in C&&We("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function p(C){return C.generateMipmaps}function b(C){r.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(C,y,V,Z,ie,pe=!1){if(C!==null){if(r[C]!==void 0)return r[C];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ae;Z&&(ae=e.get("EXT_texture_norm16"),ae||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=y;if(y===r.RED&&(V===r.FLOAT&&(K=r.R32F),V===r.HALF_FLOAT&&(K=r.R16F),V===r.UNSIGNED_BYTE&&(K=r.R8),V===r.UNSIGNED_SHORT&&ae&&(K=ae.R16_EXT),V===r.SHORT&&ae&&(K=ae.R16_SNORM_EXT)),y===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.R8UI),V===r.UNSIGNED_SHORT&&(K=r.R16UI),V===r.UNSIGNED_INT&&(K=r.R32UI),V===r.BYTE&&(K=r.R8I),V===r.SHORT&&(K=r.R16I),V===r.INT&&(K=r.R32I)),y===r.RG&&(V===r.FLOAT&&(K=r.RG32F),V===r.HALF_FLOAT&&(K=r.RG16F),V===r.UNSIGNED_BYTE&&(K=r.RG8),V===r.UNSIGNED_SHORT&&ae&&(K=ae.RG16_EXT),V===r.SHORT&&ae&&(K=ae.RG16_SNORM_EXT)),y===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.RG8UI),V===r.UNSIGNED_SHORT&&(K=r.RG16UI),V===r.UNSIGNED_INT&&(K=r.RG32UI),V===r.BYTE&&(K=r.RG8I),V===r.SHORT&&(K=r.RG16I),V===r.INT&&(K=r.RG32I)),y===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.RGB8UI),V===r.UNSIGNED_SHORT&&(K=r.RGB16UI),V===r.UNSIGNED_INT&&(K=r.RGB32UI),V===r.BYTE&&(K=r.RGB8I),V===r.SHORT&&(K=r.RGB16I),V===r.INT&&(K=r.RGB32I)),y===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),V===r.UNSIGNED_INT&&(K=r.RGBA32UI),V===r.BYTE&&(K=r.RGBA8I),V===r.SHORT&&(K=r.RGBA16I),V===r.INT&&(K=r.RGBA32I)),y===r.RGB&&(V===r.UNSIGNED_SHORT&&ae&&(K=ae.RGB16_EXT),V===r.SHORT&&ae&&(K=ae.RGB16_SNORM_EXT),V===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&(K=r.R11F_G11F_B10F)),y===r.RGBA){const te=pe?mc:ft.getTransfer(ie);V===r.FLOAT&&(K=r.RGBA32F),V===r.HALF_FLOAT&&(K=r.RGBA16F),V===r.UNSIGNED_BYTE&&(K=te===St?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT&&ae&&(K=ae.RGBA16_EXT),V===r.SHORT&&ae&&(K=ae.RGBA16_SNORM_EXT),V===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function w(C,y){let V;return C?y===null||y===rr||y===zo?V=r.DEPTH24_STENCIL8:y===Hi?V=r.DEPTH32F_STENCIL8:y===Bo&&(V=r.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===rr||y===zo?V=r.DEPTH_COMPONENT24:y===Hi?V=r.DEPTH_COMPONENT32F:y===Bo&&(V=r.DEPTH_COMPONENT16),V}function M(C,y){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==yn&&C.minFilter!==Fn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function T(C){const y=C.target;y.removeEventListener("dispose",T),E(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&f.delete(y)}function x(C){const y=C.target;y.removeEventListener("dispose",x),P(y)}function E(C){const y=n.get(C);if(y.__webglInit===void 0)return;const V=C.source,Z=d.get(V);if(Z){const ie=Z[y.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&R(C),Object.keys(Z).length===0&&d.delete(V)}n.remove(C)}function R(C){const y=n.get(C);r.deleteTexture(y.__webglTexture);const V=C.source,Z=d.get(V);delete Z[y.__cacheKey],a.memory.textures--}function P(C){const y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(y.__webglFramebuffer[Z]))for(let ie=0;ie<y.__webglFramebuffer[Z].length;ie++)r.deleteFramebuffer(y.__webglFramebuffer[Z][ie]);else r.deleteFramebuffer(y.__webglFramebuffer[Z]);y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer[Z])}else{if(Array.isArray(y.__webglFramebuffer))for(let Z=0;Z<y.__webglFramebuffer.length;Z++)r.deleteFramebuffer(y.__webglFramebuffer[Z]);else r.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&r.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Z=0;Z<y.__webglColorRenderbuffer.length;Z++)y.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(y.__webglColorRenderbuffer[Z]);y.__webglDepthRenderbuffer&&r.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const V=C.textures;for(let Z=0,ie=V.length;Z<ie;Z++){const pe=n.get(V[Z]);pe.__webglTexture&&(r.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(V[Z])}n.remove(C)}let D=0;function z(){D=0}function k(){return D}function F(C){D=C}function O(){const C=D;return C>=i.maxTextures&&We("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),D+=1,C}function U(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function X(C,y){const V=n.get(C);if(C.isVideoTexture&&ut(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){const Z=C.image;if(Z===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(V,C,y);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+y)}function J(C,y){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Ce(V,C,y);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+y)}function L(C,y){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Ce(V,C,y);return}t.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+y)}function ee(C,y){const V=n.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&V.__version!==C.version){be(V,C,y);return}t.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+y)}const he={[ko]:r.REPEAT,[gr]:r.CLAMP_TO_EDGE,[iu]:r.MIRRORED_REPEAT},Fe={[yn]:r.NEAREST,[o_]:r.NEAREST_MIPMAP_NEAREST,[sl]:r.NEAREST_MIPMAP_LINEAR,[Fn]:r.LINEAR,[Zc]:r.LINEAR_MIPMAP_NEAREST,[zr]:r.LINEAR_MIPMAP_LINEAR},ve={[h_]:r.NEVER,[m_]:r.ALWAYS,[u_]:r.LESS,[xf]:r.LEQUAL,[f_]:r.EQUAL,[Sf]:r.GEQUAL,[d_]:r.GREATER,[p_]:r.NOTEQUAL};function Pe(C,y){if(y.type===Hi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Fn||y.magFilter===Zc||y.magFilter===sl||y.magFilter===zr||y.minFilter===Fn||y.minFilter===Zc||y.minFilter===sl||y.minFilter===zr)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,he[y.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,he[y.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,he[y.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,Fe[y.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,Fe[y.minFilter]),y.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,ve[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===yn||y.minFilter!==sl&&y.minFilter!==zr||y.type===Hi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");r.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Y(C,y){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",T));const Z=y.source;let ie=d.get(Z);ie===void 0&&(ie={},d.set(Z,ie));const pe=U(y);if(pe!==C.__cacheKey){ie[pe]===void 0&&(ie[pe]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ie[pe].usedTimes++;const ae=ie[C.__cacheKey];ae!==void 0&&(ie[C.__cacheKey].usedTimes--,ae.usedTimes===0&&R(y)),C.__cacheKey=pe,C.__webglTexture=ie[pe].texture}return V}function ne(C,y,V){return Math.floor(Math.floor(C/V)/y)}function re(C,y,V,Z){const pe=C.updateRanges;if(pe.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,y.width,y.height,V,Z,y.data);else{pe.sort((Ae,me)=>Ae.start-me.start);let ae=0;for(let Ae=1;Ae<pe.length;Ae++){const me=pe[ae],ue=pe[Ae],_e=me.start+me.count,qe=ne(ue.start,y.width,4),Je=ne(me.start,y.width,4);ue.start<=_e+1&&qe===Je&&ne(ue.start+ue.count-1,y.width,4)===qe?me.count=Math.max(me.count,ue.start+ue.count-me.start):(++ae,pe[ae]=ue)}pe.length=ae+1;const K=t.getParameter(r.UNPACK_ROW_LENGTH),te=t.getParameter(r.UNPACK_SKIP_PIXELS),Se=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,y.width);for(let Ae=0,me=pe.length;Ae<me;Ae++){const ue=pe[Ae],_e=Math.floor(ue.start/4),qe=Math.ceil(ue.count/4),Je=_e%y.width,I=Math.floor(_e/y.width),ce=qe,Q=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Je),t.pixelStorei(r.UNPACK_SKIP_ROWS,I),t.texSubImage2D(r.TEXTURE_2D,0,Je,I,ce,Q,V,Z,y.data)}C.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,K),t.pixelStorei(r.UNPACK_SKIP_PIXELS,te),t.pixelStorei(r.UNPACK_SKIP_ROWS,Se)}}function Ce(C,y,V){let Z=r.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Z=r.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Z=r.TEXTURE_3D);const ie=Y(C,y),pe=y.source;t.bindTexture(Z,C.__webglTexture,r.TEXTURE0+V);const ae=n.get(pe);if(pe.version!==ae.__version||ie===!0){if(t.activeTexture(r.TEXTURE0+V),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const Q=ft.getPrimaries(ft.workingColorSpace),Me=y.colorSpace===Br?null:ft.getPrimaries(y.colorSpace),fe=y.colorSpace===Br||Q===Me?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe)}t.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment);let te=m(y.image,!1,i.maxTextureSize);te=ge(y,te);const Se=s.convert(y.format,y.colorSpace),Ae=s.convert(y.type);let me=v(y.internalFormat,Se,Ae,y.normalized,y.colorSpace,y.isVideoTexture);Pe(Z,y);let ue;const _e=y.mipmaps,qe=y.isVideoTexture!==!0,Je=ae.__version===void 0||ie===!0,I=pe.dataReady,ce=M(y,te);if(y.isDepthTexture)me=w(y.format===Ss,y.type),Je&&(qe?t.texStorage2D(r.TEXTURE_2D,1,me,te.width,te.height):t.texImage2D(r.TEXTURE_2D,0,me,te.width,te.height,0,Se,Ae,null));else if(y.isDataTexture)if(_e.length>0){qe&&Je&&t.texStorage2D(r.TEXTURE_2D,ce,me,_e[0].width,_e[0].height);for(let Q=0,Me=_e.length;Q<Me;Q++)ue=_e[Q],qe?I&&t.texSubImage2D(r.TEXTURE_2D,Q,0,0,ue.width,ue.height,Se,Ae,ue.data):t.texImage2D(r.TEXTURE_2D,Q,me,ue.width,ue.height,0,Se,Ae,ue.data);y.generateMipmaps=!1}else qe?(Je&&t.texStorage2D(r.TEXTURE_2D,ce,me,te.width,te.height),I&&re(y,te,Se,Ae)):t.texImage2D(r.TEXTURE_2D,0,me,te.width,te.height,0,Se,Ae,te.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){qe&&Je&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ce,me,_e[0].width,_e[0].height,te.depth);for(let Q=0,Me=_e.length;Q<Me;Q++)if(ue=_e[Q],y.format!==Wi)if(Se!==null)if(qe){if(I)if(y.layerUpdates.size>0){const fe=qd(ue.width,ue.height,y.format,y.type);for(const se of y.layerUpdates){const le=ue.data.subarray(se*fe/ue.data.BYTES_PER_ELEMENT,(se+1)*fe/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,se,ue.width,ue.height,1,Se,le)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,ue.width,ue.height,te.depth,Se,ue.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Q,me,ue.width,ue.height,te.depth,0,ue.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qe?I&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,ue.width,ue.height,te.depth,Se,Ae,ue.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Q,me,ue.width,ue.height,te.depth,0,Se,Ae,ue.data)}else{qe&&Je&&t.texStorage2D(r.TEXTURE_2D,ce,me,_e[0].width,_e[0].height);for(let Q=0,Me=_e.length;Q<Me;Q++)ue=_e[Q],y.format!==Wi?Se!==null?qe?I&&t.compressedTexSubImage2D(r.TEXTURE_2D,Q,0,0,ue.width,ue.height,Se,ue.data):t.compressedTexImage2D(r.TEXTURE_2D,Q,me,ue.width,ue.height,0,ue.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?I&&t.texSubImage2D(r.TEXTURE_2D,Q,0,0,ue.width,ue.height,Se,Ae,ue.data):t.texImage2D(r.TEXTURE_2D,Q,me,ue.width,ue.height,0,Se,Ae,ue.data)}else if(y.isDataArrayTexture)if(qe){if(Je&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ce,me,te.width,te.height,te.depth),I)if(y.layerUpdates.size>0){const Q=qd(te.width,te.height,y.format,y.type);for(const Me of y.layerUpdates){const fe=te.data.subarray(Me*Q/te.data.BYTES_PER_ELEMENT,(Me+1)*Q/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Me,te.width,te.height,1,Se,Ae,fe)}y.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,Se,Ae,te.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,me,te.width,te.height,te.depth,0,Se,Ae,te.data);else if(y.isData3DTexture)qe?(Je&&t.texStorage3D(r.TEXTURE_3D,ce,me,te.width,te.height,te.depth),I&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,Se,Ae,te.data)):t.texImage3D(r.TEXTURE_3D,0,me,te.width,te.height,te.depth,0,Se,Ae,te.data);else if(y.isFramebufferTexture){if(Je)if(qe)t.texStorage2D(r.TEXTURE_2D,ce,me,te.width,te.height);else{let Q=te.width,Me=te.height;for(let fe=0;fe<ce;fe++)t.texImage2D(r.TEXTURE_2D,fe,me,Q,Me,0,Se,Ae,null),Q>>=1,Me>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in r){const Q=r.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),te.parentNode!==Q){Q.appendChild(te),f.add(y),Q.onpaint=de=>{const ze=de.changedElements;for(const oe of f)ze.includes(oe.image)&&(oe.needsUpdate=!0)},Q.requestPaint();return}const Me=0,fe=r.RGBA,se=r.RGBA,le=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,Me,fe,se,le,te),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(_e.length>0){if(qe&&Je){const Q=et(_e[0]);t.texStorage2D(r.TEXTURE_2D,ce,me,Q.width,Q.height)}for(let Q=0,Me=_e.length;Q<Me;Q++)ue=_e[Q],qe?I&&t.texSubImage2D(r.TEXTURE_2D,Q,0,0,Se,Ae,ue):t.texImage2D(r.TEXTURE_2D,Q,me,Se,Ae,ue);y.generateMipmaps=!1}else if(qe){if(Je){const Q=et(te);t.texStorage2D(r.TEXTURE_2D,ce,me,Q.width,Q.height)}I&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Se,Ae,te)}else t.texImage2D(r.TEXTURE_2D,0,me,Se,Ae,te);p(y)&&b(Z),ae.__version=pe.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function be(C,y,V){if(y.image.length!==6)return;const Z=Y(C,y),ie=y.source;t.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+V);const pe=n.get(ie);if(ie.version!==pe.__version||Z===!0){t.activeTexture(r.TEXTURE0+V);const ae=ft.getPrimaries(ft.workingColorSpace),K=y.colorSpace===Br?null:ft.getPrimaries(y.colorSpace),te=y.colorSpace===Br||ae===K?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const Se=y.isCompressedTexture||y.image[0].isCompressedTexture,Ae=y.image[0]&&y.image[0].isDataTexture,me=[];for(let se=0;se<6;se++)!Se&&!Ae?me[se]=m(y.image[se],!0,i.maxCubemapSize):me[se]=Ae?y.image[se].image:y.image[se],me[se]=ge(y,me[se]);const ue=me[0],_e=s.convert(y.format,y.colorSpace),qe=s.convert(y.type),Je=v(y.internalFormat,_e,qe,y.normalized,y.colorSpace),I=y.isVideoTexture!==!0,ce=pe.__version===void 0||Z===!0,Q=ie.dataReady;let Me=M(y,ue);Pe(r.TEXTURE_CUBE_MAP,y);let fe;if(Se){I&&ce&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Me,Je,ue.width,ue.height);for(let se=0;se<6;se++){fe=me[se].mipmaps;for(let le=0;le<fe.length;le++){const de=fe[le];y.format!==Wi?_e!==null?I?Q&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,le,0,0,de.width,de.height,_e,de.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,le,Je,de.width,de.height,0,de.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?Q&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,le,0,0,de.width,de.height,_e,qe,de.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,le,Je,de.width,de.height,0,_e,qe,de.data)}}}else{if(fe=y.mipmaps,I&&ce){fe.length>0&&Me++;const se=et(me[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Me,Je,se.width,se.height)}for(let se=0;se<6;se++)if(Ae){I?Q&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,me[se].width,me[se].height,_e,qe,me[se].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Je,me[se].width,me[se].height,0,_e,qe,me[se].data);for(let le=0;le<fe.length;le++){const ze=fe[le].image[se].image;I?Q&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,le+1,0,0,ze.width,ze.height,_e,qe,ze.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,le+1,Je,ze.width,ze.height,0,_e,qe,ze.data)}}else{I?Q&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,_e,qe,me[se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Je,_e,qe,me[se]);for(let le=0;le<fe.length;le++){const de=fe[le];I?Q&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,le+1,0,0,_e,qe,de.image[se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,le+1,Je,_e,qe,de.image[se])}}}p(y)&&b(r.TEXTURE_CUBE_MAP),pe.__version=ie.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function xe(C,y,V,Z,ie,pe){const ae=s.convert(V.format,V.colorSpace),K=s.convert(V.type),te=v(V.internalFormat,ae,K,V.normalized,V.colorSpace),Se=n.get(y),Ae=n.get(V);if(Ae.__renderTarget=y,!Se.__hasExternalTextures){const me=Math.max(1,y.width>>pe),ue=Math.max(1,y.height>>pe);ie===r.TEXTURE_3D||ie===r.TEXTURE_2D_ARRAY?t.texImage3D(ie,pe,te,me,ue,y.depth,0,ae,K,null):t.texImage2D(ie,pe,te,me,ue,0,ae,K,null)}t.bindFramebuffer(r.FRAMEBUFFER,C),Xe(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Z,ie,Ae.__webglTexture,0,Ze(y)):(ie===r.TEXTURE_2D||ie>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Z,ie,Ae.__webglTexture,pe),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ke(C,y,V){if(r.bindRenderbuffer(r.RENDERBUFFER,C),y.depthBuffer){const Z=y.depthTexture,ie=Z&&Z.isDepthTexture?Z.type:null,pe=w(y.stencilBuffer,ie),ae=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Xe(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ze(y),pe,y.width,y.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ze(y),pe,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,pe,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ae,r.RENDERBUFFER,C)}else{const Z=y.textures;for(let ie=0;ie<Z.length;ie++){const pe=Z[ie],ae=s.convert(pe.format,pe.colorSpace),K=s.convert(pe.type),te=v(pe.internalFormat,ae,K,pe.normalized,pe.colorSpace);Xe(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ze(y),te,y.width,y.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ze(y),te,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,te,y.width,y.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Re(C,y,V){const Z=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ie=n.get(y.depthTexture);if(ie.__renderTarget=y,(!ie.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Z){if(ie.__webglInit===void 0&&(ie.__webglInit=!0,y.depthTexture.addEventListener("dispose",T)),ie.__webglTexture===void 0){ie.__webglTexture=r.createTexture(),t.bindTexture(r.TEXTURE_CUBE_MAP,ie.__webglTexture),Pe(r.TEXTURE_CUBE_MAP,y.depthTexture);const Se=s.convert(y.depthTexture.format),Ae=s.convert(y.depthTexture.type);let me;y.depthTexture.format===Mr?me=r.DEPTH_COMPONENT24:y.depthTexture.format===Ss&&(me=r.DEPTH24_STENCIL8);for(let ue=0;ue<6;ue++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,me,y.width,y.height,0,Se,Ae,null)}}else X(y.depthTexture,0);const pe=ie.__webglTexture,ae=Ze(y),K=Z?r.TEXTURE_CUBE_MAP_POSITIVE_X+V:r.TEXTURE_2D,te=y.depthTexture.format===Ss?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(y.depthTexture.format===Mr)Xe(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,te,K,pe,0,ae):r.framebufferTexture2D(r.FRAMEBUFFER,te,K,pe,0);else if(y.depthTexture.format===Ss)Xe(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,te,K,pe,0,ae):r.framebufferTexture2D(r.FRAMEBUFFER,te,K,pe,0);else throw new Error("Unknown depthTexture format")}function Be(C){const y=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const Z=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Z){const ie=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Z.removeEventListener("dispose",ie)};Z.addEventListener("dispose",ie),y.__depthDisposeCallback=ie}y.__boundDepthTexture=Z}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(V)for(let Z=0;Z<6;Z++)Re(y.__webglFramebuffer[Z],C,Z);else{const Z=C.texture.mipmaps;Z&&Z.length>0?Re(y.__webglFramebuffer[0],C,0):Re(y.__webglFramebuffer,C,0)}else if(V){y.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[Z]),y.__webglDepthbuffer[Z]===void 0)y.__webglDepthbuffer[Z]=r.createRenderbuffer(),Ke(y.__webglDepthbuffer[Z],C,!1);else{const ie=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pe=y.__webglDepthbuffer[Z];r.bindRenderbuffer(r.RENDERBUFFER,pe),r.framebufferRenderbuffer(r.FRAMEBUFFER,ie,r.RENDERBUFFER,pe)}}else{const Z=C.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=r.createRenderbuffer(),Ke(y.__webglDepthbuffer,C,!1);else{const ie=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pe=y.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,pe),r.framebufferRenderbuffer(r.FRAMEBUFFER,ie,r.RENDERBUFFER,pe)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function tt(C,y,V){const Z=n.get(C);y!==void 0&&xe(Z.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&Be(C)}function He(C){const y=C.texture,V=n.get(C),Z=n.get(y);C.addEventListener("dispose",x);const ie=C.textures,pe=C.isWebGLCubeRenderTarget===!0,ae=ie.length>1;if(ae||(Z.__webglTexture===void 0&&(Z.__webglTexture=r.createTexture()),Z.__version=y.version,a.memory.textures++),pe){V.__webglFramebuffer=[];for(let K=0;K<6;K++)if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer[K]=[];for(let te=0;te<y.mipmaps.length;te++)V.__webglFramebuffer[K][te]=r.createFramebuffer()}else V.__webglFramebuffer[K]=r.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer=[];for(let K=0;K<y.mipmaps.length;K++)V.__webglFramebuffer[K]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(ae)for(let K=0,te=ie.length;K<te;K++){const Se=n.get(ie[K]);Se.__webglTexture===void 0&&(Se.__webglTexture=r.createTexture(),a.memory.textures++)}if(C.samples>0&&Xe(C)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let K=0;K<ie.length;K++){const te=ie[K];V.__webglColorRenderbuffer[K]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[K]);const Se=s.convert(te.format,te.colorSpace),Ae=s.convert(te.type),me=v(te.internalFormat,Se,Ae,te.normalized,te.colorSpace,C.isXRRenderTarget===!0),ue=Ze(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,ue,me,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+K,r.RENDERBUFFER,V.__webglColorRenderbuffer[K])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),Ke(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(pe){t.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture),Pe(r.TEXTURE_CUBE_MAP,y);for(let K=0;K<6;K++)if(y.mipmaps&&y.mipmaps.length>0)for(let te=0;te<y.mipmaps.length;te++)xe(V.__webglFramebuffer[K][te],C,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+K,te);else xe(V.__webglFramebuffer[K],C,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);p(y)&&b(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ae){for(let K=0,te=ie.length;K<te;K++){const Se=ie[K],Ae=n.get(Se);let me=r.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(me=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(me,Ae.__webglTexture),Pe(me,Se),xe(V.__webglFramebuffer,C,Se,r.COLOR_ATTACHMENT0+K,me,0),p(Se)&&b(me)}t.unbindTexture()}else{let K=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(K,Z.__webglTexture),Pe(K,y),y.mipmaps&&y.mipmaps.length>0)for(let te=0;te<y.mipmaps.length;te++)xe(V.__webglFramebuffer[te],C,y,r.COLOR_ATTACHMENT0,K,te);else xe(V.__webglFramebuffer,C,y,r.COLOR_ATTACHMENT0,K,0);p(y)&&b(K),t.unbindTexture()}C.depthBuffer&&Be(C)}function q(C){const y=C.textures;for(let V=0,Z=y.length;V<Z;V++){const ie=y[V];if(p(ie)){const pe=S(C),ae=n.get(ie).__webglTexture;t.bindTexture(pe,ae),b(pe),t.unbindTexture()}}}const ht=[],Bt=[];function B(C){if(C.samples>0){if(Xe(C)===!1){const y=C.textures,V=C.width,Z=C.height;let ie=r.COLOR_BUFFER_BIT;const pe=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ae=n.get(C),K=y.length>1;if(K)for(let Se=0;Se<y.length;Se++)t.bindFramebuffer(r.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Se,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ae.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Se,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer);const te=C.texture.mipmaps;te&&te.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let Se=0;Se<y.length;Se++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=r.STENCIL_BUFFER_BIT)),K){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ae.__webglColorRenderbuffer[Se]);const Ae=n.get(y[Se]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ae,0)}r.blitFramebuffer(0,0,V,Z,0,0,V,Z,ie,r.NEAREST),l===!0&&(ht.length=0,Bt.length=0,ht.push(r.COLOR_ATTACHMENT0+Se),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ht.push(pe),Bt.push(pe),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Bt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),K)for(let Se=0;Se<y.length;Se++){t.bindFramebuffer(r.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Se,r.RENDERBUFFER,ae.__webglColorRenderbuffer[Se]);const Ae=n.get(y[Se]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ae.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Se,r.TEXTURE_2D,Ae,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const y=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[y])}}}function Ze(C){return Math.min(i.maxSamples,C.samples)}function Xe(C){const y=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ut(C){const y=a.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function ge(C,y){const V=C.colorSpace,Z=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==pc&&V!==Br&&(ft.getTransfer(V)===St?(Z!==Wi||ie!==Jn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",V)),y}function et(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=z,this.getTextureUnits=k,this.setTextureUnits=F,this.setTexture2D=X,this.setTexture2DArray=J,this.setTexture3D=L,this.setTextureCube=ee,this.rebindTextures=tt,this.setupRenderTarget=He,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Xe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function lM(r,e){function t(n,i=Br){let s;const a=ft.getTransfer(i);if(n===Jn)return r.UNSIGNED_BYTE;if(n===mf)return r.UNSIGNED_SHORT_4_4_4_4;if(n===gf)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Am)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Rm)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Em)return r.BYTE;if(n===Tm)return r.SHORT;if(n===Bo)return r.UNSIGNED_SHORT;if(n===pf)return r.INT;if(n===rr)return r.UNSIGNED_INT;if(n===Hi)return r.FLOAT;if(n===qi)return r.HALF_FLOAT;if(n===Cm)return r.ALPHA;if(n===Pm)return r.RGB;if(n===Wi)return r.RGBA;if(n===Mr)return r.DEPTH_COMPONENT;if(n===Ss)return r.DEPTH_STENCIL;if(n===kc)return r.RED;if(n===_f)return r.RED_INTEGER;if(n===Ls)return r.RG;if(n===bf)return r.RG_INTEGER;if(n===vf)return r.RGBA_INTEGER;if(n===Zl||n===Ql||n===ec||n===tc)if(a===St)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Zl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ql)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ec)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Zl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ql)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ec)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ru||n===su||n===au||n===ou)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ru)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===su)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===au)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ou)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lu||n===cu||n===hu||n===uu||n===fu||n===fc||n===du)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===lu||n===cu)return a===St?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===hu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===uu)return s.COMPRESSED_R11_EAC;if(n===fu)return s.COMPRESSED_SIGNED_R11_EAC;if(n===fc)return s.COMPRESSED_RG11_EAC;if(n===du)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pu||n===mu||n===gu||n===_u||n===bu||n===vu||n===xu||n===Su||n===yu||n===Mu||n===wu||n===Eu||n===Tu||n===Au)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===pu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_u)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Su)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Eu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Au)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ru||n===Cu||n===Pu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ru)return a===St?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Du||n===Lu||n===dc||n===Fu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Du)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Lu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zo?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const cM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hM=`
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

}`;class uM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Vm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Xt({vertexShader:cM,fragmentShader:hM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fM extends Os{constructor(e,t){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",m=new uM,p={},b=t.getContextAttributes();let S=null,v=null;const w=[],M=[],T=new Ve;let x=null;const E=new Yn;E.viewport=new kt;const R=new Yn;R.viewport=new kt;const P=[E,R],D=new yb;let z=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ne=w[Y];return ne===void 0&&(ne=new rh,w[Y]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Y){let ne=w[Y];return ne===void 0&&(ne=new rh,w[Y]=ne),ne.getGripSpace()},this.getHand=function(Y){let ne=w[Y];return ne===void 0&&(ne=new rh,w[Y]=ne),ne.getHandSpace()};function F(Y){const ne=M.indexOf(Y.inputSource);if(ne===-1)return;const re=w[ne];re!==void 0&&(re.update(Y.inputSource,Y.frame,c||a),re.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",U);for(let Y=0;Y<w.length;Y++){const ne=M[Y];ne!==null&&(M[Y]=null,w[Y].disconnect(ne))}z=null,k=null,m.reset();for(const Y in p)delete p[Y];e.setRenderTarget(S),d=null,u=null,f=null,i=null,v=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",O),i.addEventListener("inputsourceschange",U),b.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,Ce=null,be=null;b.depth&&(be=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=b.stencil?Ss:Mr,Ce=b.stencil?zo:rr);const xe={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(xe),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new bi(u.textureWidth,u.textureHeight,{format:Wi,type:Jn,depthTexture:new Fs(u.textureWidth,u.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const re={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,re),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new bi(d.framebufferWidth,d.framebufferHeight,{format:Wi,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Pe.setContext(i),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(Y){for(let ne=0;ne<Y.removed.length;ne++){const re=Y.removed[ne],Ce=M.indexOf(re);Ce>=0&&(M[Ce]=null,w[Ce].disconnect(re))}for(let ne=0;ne<Y.added.length;ne++){const re=Y.added[ne];let Ce=M.indexOf(re);if(Ce===-1){for(let xe=0;xe<w.length;xe++)if(xe>=M.length){M.push(re),Ce=xe;break}else if(M[xe]===null){M[xe]=re,Ce=xe;break}if(Ce===-1)break}const be=w[Ce];be&&be.connect(re)}}const X=new N,J=new N;function L(Y,ne,re){X.setFromMatrixPosition(ne.matrixWorld),J.setFromMatrixPosition(re.matrixWorld);const Ce=X.distanceTo(J),be=ne.projectionMatrix.elements,xe=re.projectionMatrix.elements,Ke=be[14]/(be[10]-1),Re=be[14]/(be[10]+1),Be=(be[9]+1)/be[5],tt=(be[9]-1)/be[5],He=(be[8]-1)/be[0],q=(xe[8]+1)/xe[0],ht=Ke*He,Bt=Ke*q,B=Ce/(-He+q),Ze=B*-He;if(ne.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ze),Y.translateZ(B),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),be[10]===-1)Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Xe=Ke+B,ut=Re+B,ge=ht-Ze,et=Bt+(Ce-Ze),C=Be*Re/ut*Xe,y=tt*Re/ut*Xe;Y.projectionMatrix.makePerspective(ge,et,C,y,Xe,ut),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ee(Y,ne){ne===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ne.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ne=Y.near,re=Y.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(re=m.depthFar)),D.near=R.near=E.near=ne,D.far=R.far=E.far=re,(z!==D.near||k!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,k=D.far),D.layers.mask=Y.layers.mask|6,E.layers.mask=D.layers.mask&-5,R.layers.mask=D.layers.mask&-3;const Ce=Y.parent,be=D.cameras;ee(D,Ce);for(let xe=0;xe<be.length;xe++)ee(be[xe],Ce);be.length===2?L(D,E,R):D.projectionMatrix.copy(E.projectionMatrix),he(Y,D,Ce)};function he(Y,ne,re){re===null?Y.matrix.copy(ne.matrixWorld):(Y.matrix.copy(re.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ne.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Vo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Y){return p[Y]};let Fe=null;function ve(Y,ne){if(h=ne.getViewerPose(c||a),g=ne,h!==null){const re=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Ce=!1;re.length!==D.cameras.length&&(D.cameras.length=0,Ce=!0);for(let Re=0;Re<re.length;Re++){const Be=re[Re];let tt=null;if(d!==null)tt=d.getViewport(Be);else{const q=f.getViewSubImage(u,Be);tt=q.viewport,Re===0&&(e.setRenderTargetTextures(v,q.colorTexture,q.depthStencilTexture),e.setRenderTarget(v))}let He=P[Re];He===void 0&&(He=new Yn,He.layers.enable(Re),He.viewport=new kt,P[Re]=He),He.matrix.fromArray(Be.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(Be.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(tt.x,tt.y,tt.width,tt.height),Re===0&&(D.matrix.copy(He.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ce===!0&&D.cameras.push(He)}const be=i.enabledFeatures;if(be&&be.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){f=n.getBinding();const Re=f.getDepthInformation(re[0]);Re&&Re.isValid&&Re.texture&&m.init(Re,i.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let Re=0;Re<re.length;Re++){const Be=re[Re].camera;if(Be){let tt=p[Be];tt||(tt=new Vm,p[Be]=tt);const He=f.getCameraImage(Be);tt.sourceTexture=He}}}}for(let re=0;re<w.length;re++){const Ce=M[re],be=w[re];Ce!==null&&be!==void 0&&be.update(Ce,ne,c||a)}Fe&&Fe(Y,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}const Pe=new Jm;Pe.setAnimationLoop(ve),this.setAnimationLoop=function(Y){Fe=Y},this.dispose=function(){}}}const dM=new gt,ig=new $e;ig.set(-1,0,0,0,1,0,0,0,1);function pM(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Hm(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,b,S,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Un&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Un&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=e.get(p),S=b.envMap,v=b.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(dM.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ig),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Un&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function mM(r,e,t,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,S){const v=S.program;n.uniformBlockBinding(b,v)}function c(b,S){let v=i[b.id];v===void 0&&(g(b),v=h(b),i[b.id]=v,b.addEventListener("dispose",m));const w=S.program;n.updateUBOMapping(b,w);const M=e.render.frame;s[b.id]!==M&&(u(b),s[b.id]=M)}function h(b){const S=f();b.__bindingPointIndex=S;const v=r.createBuffer(),w=b.__size,M=b.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,w,M),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,v),v}function f(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return pt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const S=i[b.id],v=b.uniforms,w=b.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let M=0,T=v.length;M<T;M++){const x=Array.isArray(v[M])?v[M]:[v[M]];for(let E=0,R=x.length;E<R;E++){const P=x[E];if(d(P,M,E,w)===!0){const D=P.__offset,z=Array.isArray(P.value)?P.value:[P.value];let k=0;for(let F=0;F<z.length;F++){const O=z[F],U=_(O);typeof O=="number"||typeof O=="boolean"?(P.__data[0]=O,r.bufferSubData(r.UNIFORM_BUFFER,D+k,P.__data)):O.isMatrix3?(P.__data[0]=O.elements[0],P.__data[1]=O.elements[1],P.__data[2]=O.elements[2],P.__data[3]=0,P.__data[4]=O.elements[3],P.__data[5]=O.elements[4],P.__data[6]=O.elements[5],P.__data[7]=0,P.__data[8]=O.elements[6],P.__data[9]=O.elements[7],P.__data[10]=O.elements[8],P.__data[11]=0):ArrayBuffer.isView(O)?P.__data.set(new O.constructor(O.buffer,O.byteOffset,P.__data.length)):(O.toArray(P.__data,k),k+=U.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,D,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(b,S,v,w){const M=b.value,T=S+"_"+v;if(w[T]===void 0)return typeof M=="number"||typeof M=="boolean"?w[T]=M:ArrayBuffer.isView(M)?w[T]=M.slice():w[T]=M.clone(),!0;{const x=w[T];if(typeof M=="number"||typeof M=="boolean"){if(x!==M)return w[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(x.equals(M)===!1)return x.copy(M),!0}}return!1}function g(b){const S=b.uniforms;let v=0;const w=16;for(let T=0,x=S.length;T<x;T++){const E=Array.isArray(S[T])?S[T]:[S[T]];for(let R=0,P=E.length;R<P;R++){const D=E[R],z=Array.isArray(D.value)?D.value:[D.value];for(let k=0,F=z.length;k<F;k++){const O=z[k],U=_(O),X=v%w,J=X%U.boundary,L=X+J;v+=J,L!==0&&w-L<U.storage&&(v+=w-L),D.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=U.storage}}}const M=v%w;return M>0&&(v+=w-M),b.__size=v,b.__cache={},this}function _(b){const S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):We("WebGLRenderer: Unsupported uniform value type.",b),S}function m(b){const S=b.target;S.removeEventListener("dispose",m);const v=a.indexOf(S.__bindingPointIndex);a.splice(v,1),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function p(){for(const b in i)r.deleteBuffer(i[b]);a=[],i={},s={}}return{bind:l,update:c,dispose:p}}const gM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Yi=null;function _M(){return Yi===null&&(Yi=new Ef(gM,16,16,Ls,qi),Yi.name="DFG_LUT",Yi.minFilter=Fn,Yi.magFilter=Fn,Yi.wrapS=gr,Yi.wrapT=gr,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}class bM{constructor(e={}){const{canvas:t=__(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Jn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const _=d,m=new Set([vf,bf,_f]),p=new Set([Jn,rr,Bo,zo,mf,gf]),b=new Uint32Array(4),S=new Int32Array(4),v=new N;let w=null,M=null;const T=[],x=[];let E=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let P=!1,D=null;this._outputColorSpace=Pi;let z=0,k=0,F=null,O=-1,U=null;const X=new kt,J=new kt;let L=null;const ee=new ke(0);let he=0,Fe=t.width,ve=t.height,Pe=1,Y=null,ne=null;const re=new kt(0,0,Fe,ve),Ce=new kt(0,0,Fe,ve);let be=!1;const xe=new Tf;let Ke=!1,Re=!1;const Be=new gt,tt=new N,He=new kt,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function Bt(){return F===null?Pe:1}let B=n;function Ze(A,G){return t.getContext(A,G)}try{const A={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${df}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",de,!1),B===null){const G="webgl2";if(B=Ze(G,A),B===null)throw Ze(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw pt("WebGLRenderer: "+A.message),A}let Xe,ut,ge,et,C,y,V,Z,ie,pe,ae,K,te,Se,Ae,me,ue,_e,qe,Je,I,ce,Q;function Me(){Xe=new _S(B),Xe.init(),I=new lM(B,Xe),ut=new cS(B,Xe,e,I),ge=new aM(B,Xe),ut.reversedDepthBuffer&&u&&ge.buffers.depth.setReversed(!0),et=new xS(B),C=new jy,y=new oM(B,Xe,ge,C,ut,I,et),V=new gS(R),Z=new wb(B),ce=new oS(B,Z),ie=new bS(B,Z,et,ce),pe=new yS(B,ie,Z,ce,et),_e=new SS(B,ut,y),Ae=new hS(C),ae=new qy(R,V,Xe,ut,ce,Ae),K=new pM(R,C),te=new Yy,Se=new eM(Xe),ue=new aS(R,V,ge,pe,g,l),me=new sM(R,pe,ut),Q=new mM(B,et,ut,ge),qe=new lS(B,Xe,et),Je=new vS(B,Xe,et),et.programs=ae.programs,R.capabilities=ut,R.extensions=Xe,R.properties=C,R.renderLists=te,R.shadowMap=me,R.state=ge,R.info=et}Me(),_!==Jn&&(E=new wS(_,t.width,t.height,i,s));const fe=new fM(R,B);this.xr=fe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const A=Xe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Xe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(A){A!==void 0&&(Pe=A,this.setSize(Fe,ve,!1))},this.getSize=function(A){return A.set(Fe,ve)},this.setSize=function(A,G,j=!0){if(fe.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Fe=A,ve=G,t.width=Math.floor(A*Pe),t.height=Math.floor(G*Pe),j===!0&&(t.style.width=A+"px",t.style.height=G+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(Fe*Pe,ve*Pe).floor()},this.setDrawingBufferSize=function(A,G,j){Fe=A,ve=G,Pe=j,t.width=Math.floor(A*j),t.height=Math.floor(G*j),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(_===Jn){pt("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){We("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(X)},this.getViewport=function(A){return A.copy(re)},this.setViewport=function(A,G,j,H){A.isVector4?re.set(A.x,A.y,A.z,A.w):re.set(A,G,j,H),ge.viewport(X.copy(re).multiplyScalar(Pe).round())},this.getScissor=function(A){return A.copy(Ce)},this.setScissor=function(A,G,j,H){A.isVector4?Ce.set(A.x,A.y,A.z,A.w):Ce.set(A,G,j,H),ge.scissor(J.copy(Ce).multiplyScalar(Pe).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(A){ge.setScissorTest(be=A)},this.setOpaqueSort=function(A){Y=A},this.setTransparentSort=function(A){ne=A},this.getClearColor=function(A){return A.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor(...arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,j=!0){let H=0;if(A){let W=!1;if(F!==null){const ye=F.texture.format;W=m.has(ye)}if(W){const ye=F.texture.type,we=p.has(ye),Te=ue.getClearColor(),Ie=ue.getClearAlpha(),Ne=Te.r,Qe=Te.g,it=Te.b;we?(b[0]=Ne,b[1]=Qe,b[2]=it,b[3]=Ie,B.clearBufferuiv(B.COLOR,0,b)):(S[0]=Ne,S[1]=Qe,S[2]=it,S[3]=Ie,B.clearBufferiv(B.COLOR,0,S))}else H|=B.COLOR_BUFFER_BIT}G&&(H|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(H|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&B.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",de,!1),ue.dispose(),te.dispose(),Se.dispose(),C.dispose(),V.dispose(),pe.dispose(),ce.dispose(),Q.dispose(),ae.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",lt),fe.removeEventListener("sessionend",It),Nt.stop()};function se(A){A.preventDefault(),_c("WebGLRenderer: Context Lost."),P=!0}function le(){_c("WebGLRenderer: Context Restored."),P=!1;const A=et.autoReset,G=me.enabled,j=me.autoUpdate,H=me.needsUpdate,W=me.type;Me(),et.autoReset=A,me.enabled=G,me.autoUpdate=j,me.needsUpdate=H,me.type=W}function de(A){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ze(A){const G=A.target;G.removeEventListener("dispose",ze),oe(G)}function oe(A){Ge(A),C.remove(A)}function Ge(A){const G=C.get(A).programs;G!==void 0&&(G.forEach(function(j){ae.releaseProgram(j)}),A.isShaderMaterial&&ae.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,j,H,W,ye){G===null&&(G=q);const we=W.isMesh&&W.matrixWorld.determinant()<0,Te=pn(A,G,j,H,W);ge.setMaterial(H,we);let Ie=j.index,Ne=1;if(H.wireframe===!0){if(Ie=ie.getWireframeAttribute(j),Ie===void 0)return;Ne=2}const Qe=j.drawRange,it=j.attributes.position;let Oe=Qe.start*Ne,Mt=(Qe.start+Qe.count)*Ne;ye!==null&&(Oe=Math.max(Oe,ye.start*Ne),Mt=Math.min(Mt,(ye.start+ye.count)*Ne)),Ie!==null?(Oe=Math.max(Oe,0),Mt=Math.min(Mt,Ie.count)):it!=null&&(Oe=Math.max(Oe,0),Mt=Math.min(Mt,it.count));const Kt=Mt-Oe;if(Kt<0||Kt===1/0)return;ce.setup(W,H,Te,j,Ie);let Ht,At=qe;if(Ie!==null&&(Ht=Z.get(Ie),At=Je,At.setIndex(Ht)),W.isMesh)H.wireframe===!0?(ge.setLineWidth(H.wireframeLinewidth*Bt()),At.setMode(B.LINES)):At.setMode(B.TRIANGLES);else if(W.isLine){let Tn=H.linewidth;Tn===void 0&&(Tn=1),ge.setLineWidth(Tn*Bt()),W.isLineSegments?At.setMode(B.LINES):W.isLineLoop?At.setMode(B.LINE_LOOP):At.setMode(B.LINE_STRIP)}else W.isPoints?At.setMode(B.POINTS):W.isSprite&&At.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(Xe.get("WEBGL_multi_draw"))At.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Tn=W._multiDrawStarts,De=W._multiDrawCounts,ai=W._multiDrawCount,mt=Ie?Z.get(Ie).bytesPerElement:1,Ti=C.get(H).currentProgram.getUniforms();for(let ji=0;ji<ai;ji++)Ti.setValue(B,"_gl_DrawID",ji),At.render(Tn[ji]/mt,De[ji])}else if(W.isInstancedMesh)At.renderInstances(Oe,Kt,W.count);else if(j.isInstancedBufferGeometry){const Tn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,De=Math.min(j.instanceCount,Tn);At.renderInstances(Oe,Kt,De)}else At.render(Oe,Kt)};function Ue(A,G,j){A.transparent===!0&&A.side===pr&&A.forceSinglePass===!1?(A.side=Un,A.needsUpdate=!0,dn(A,G,j),A.side=Qr,A.needsUpdate=!0,dn(A,G,j),A.side=pr):dn(A,G,j)}this.compile=function(A,G,j=null){j===null&&(j=A),M=Se.get(j),M.init(G),x.push(M),j.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),A!==j&&A.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights();const H=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ye=W.material;if(ye)if(Array.isArray(ye))for(let we=0;we<ye.length;we++){const Te=ye[we];Ue(Te,j,W),H.add(Te)}else Ue(ye,j,W),H.add(ye)}),M=x.pop(),H},this.compileAsync=function(A,G,j=null){const H=this.compile(A,G,j);return new Promise(W=>{function ye(){if(H.forEach(function(we){C.get(we).currentProgram.isReady()&&H.delete(we)}),H.size===0){W(A);return}setTimeout(ye,10)}Xe.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let je=null;function tn(A){je&&je(A)}function lt(){Nt.stop()}function It(){Nt.start()}const Nt=new Jm;Nt.setAnimationLoop(tn),typeof self<"u"&&Nt.setContext(self),this.setAnimationLoop=function(A){je=A,fe.setAnimationLoop(A),A===null?Nt.stop():Nt.start()},fe.addEventListener("sessionstart",lt),fe.addEventListener("sessionend",It),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(A,G);const j=fe.enabled===!0&&fe.isPresenting===!0,H=E!==null&&(F===null||j)&&E.begin(R,F);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(G),G=fe.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,G,F),M=Se.get(A,x.length),M.init(G),M.state.textureUnits=y.getTextureUnits(),x.push(M),Be.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),xe.setFromProjectionMatrix(Be,Qi,G.reversedDepth),Re=this.localClippingEnabled,Ke=Ae.init(this.clippingPlanes,Re),w=te.get(A,T.length),w.init(),T.push(w),fe.enabled===!0&&fe.isPresenting===!0){const we=R.xr.getDepthSensingMesh();we!==null&&Pt(we,G,-1/0,R.sortObjects)}Pt(A,G,0,R.sortObjects),w.finish(),R.sortObjects===!0&&w.sort(Y,ne),ht=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,ht&&ue.addToRenderList(w,A),this.info.render.frame++,Ke===!0&&Ae.beginShadows();const W=M.state.shadowsArray;if(me.render(W,A,G),Ke===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset(),(H&&E.hasRenderPass())===!1){const we=w.opaque,Te=w.transmissive;if(M.setupLights(),G.isArrayCamera){const Ie=G.cameras;if(Te.length>0)for(let Ne=0,Qe=Ie.length;Ne<Qe;Ne++){const it=Ie[Ne];_t(we,Te,A,it)}ht&&ue.render(A);for(let Ne=0,Qe=Ie.length;Ne<Qe;Ne++){const it=Ie[Ne];Tt(w,A,it,it.viewport)}}else Te.length>0&&_t(we,Te,A,G),ht&&ue.render(A),Tt(w,A,G)}F!==null&&k===0&&(y.updateMultisampleRenderTarget(F),y.updateRenderTargetMipmap(F)),H&&E.end(R),A.isScene===!0&&A.onAfterRender(R,A,G),ce.resetDefaultState(),O=-1,U=null,x.pop(),x.length>0?(M=x[x.length-1],y.setTextureUnits(M.state.textureUnits),Ke===!0&&Ae.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,T.pop(),T.length>0?w=T[T.length-1]:w=null,D!==null&&D.renderEnd()};function Pt(A,G,j,H){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLightProbeGrid)M.pushLightProbeGrid(A);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||xe.intersectsSprite(A)){H&&He.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Be);const we=pe.update(A),Te=A.material;Te.visible&&w.push(A,we,Te,j,He.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||xe.intersectsObject(A))){const we=pe.update(A),Te=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),He.copy(A.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),He.copy(we.boundingSphere.center)),He.applyMatrix4(A.matrixWorld).applyMatrix4(Be)),Array.isArray(Te)){const Ie=we.groups;for(let Ne=0,Qe=Ie.length;Ne<Qe;Ne++){const it=Ie[Ne],Oe=Te[it.materialIndex];Oe&&Oe.visible&&w.push(A,we,Oe,j,He.z,it)}}else Te.visible&&w.push(A,we,Te,j,He.z,null)}}const ye=A.children;for(let we=0,Te=ye.length;we<Te;we++)Pt(ye[we],G,j,H)}function Tt(A,G,j,H){const{opaque:W,transmissive:ye,transparent:we}=A;M.setupLightsView(j),Ke===!0&&Ae.setGlobalState(R.clippingPlanes,j),H&&ge.viewport(X.copy(H)),W.length>0&&En(W,G,j),ye.length>0&&En(ye,G,j),we.length>0&&En(we,G,j),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function _t(A,G,j,H){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){const Oe=Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new bi(1,1,{generateMipmaps:!0,type:Oe?qi:Jn,minFilter:zr,samples:Math.max(4,ut.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace})}const ye=M.state.transmissionRenderTarget[H.id],we=H.viewport||X;ye.setSize(we.z*R.transmissionResolutionScale,we.w*R.transmissionResolutionScale);const Te=R.getRenderTarget(),Ie=R.getActiveCubeFace(),Ne=R.getActiveMipmapLevel();R.setRenderTarget(ye),R.getClearColor(ee),he=R.getClearAlpha(),he<1&&R.setClearColor(16777215,.5),R.clear(),ht&&ue.render(j);const Qe=R.toneMapping;R.toneMapping=nr;const it=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),Ke===!0&&Ae.setGlobalState(R.clippingPlanes,H),En(A,j,H),y.updateMultisampleRenderTarget(ye),y.updateRenderTargetMipmap(ye),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Mt=0,Kt=G.length;Mt<Kt;Mt++){const Ht=G[Mt],{object:At,geometry:Tn,material:De,group:ai}=Ht;if(De.side===pr&&At.layers.test(H.layers)){const mt=De.side;De.side=Un,De.needsUpdate=!0,Dt(At,j,H,Tn,De,ai),De.side=mt,De.needsUpdate=!0,Oe=!0}}Oe===!0&&(y.updateMultisampleRenderTarget(ye),y.updateRenderTargetMipmap(ye))}R.setRenderTarget(Te,Ie,Ne),R.setClearColor(ee,he),it!==void 0&&(H.viewport=it),R.toneMapping=Qe}function En(A,G,j){const H=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ye=A.length;W<ye;W++){const we=A[W],{object:Te,geometry:Ie,group:Ne}=we;let Qe=we.material;Qe.allowOverride===!0&&H!==null&&(Qe=H),Te.layers.test(j.layers)&&Dt(Te,G,j,Ie,Qe,Ne)}}function Dt(A,G,j,H,W,ye){A.onBeforeRender(R,G,j,H,W,ye),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(R,G,j,H,A,ye),W.transparent===!0&&W.side===pr&&W.forceSinglePass===!1?(W.side=Un,W.needsUpdate=!0,R.renderBufferDirect(j,G,H,W,A,ye),W.side=Qr,W.needsUpdate=!0,R.renderBufferDirect(j,G,H,W,A,ye),W.side=pr):R.renderBufferDirect(j,G,H,W,A,ye),A.onAfterRender(R,G,j,H,W,ye)}function dn(A,G,j){G.isScene!==!0&&(G=q);const H=C.get(A),W=M.state.lights,ye=M.state.shadowsArray,we=W.state.version,Te=ae.getParameters(A,W.state,ye,G,j,M.state.lightProbeGridArray),Ie=ae.getProgramCacheKey(Te);let Ne=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,H.fog=G.fog;const Qe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=V.get(A.envMap||H.environment,Qe),H.envMapRotation=H.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Ne===void 0&&(A.addEventListener("dispose",ze),Ne=new Map,H.programs=Ne);let it=Ne.get(Ie);if(it!==void 0){if(H.currentProgram===it&&H.lightsStateVersion===we)return nn(A,Te),it}else Te.uniforms=ae.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,j,Te),A.onBeforeCompile(Te,R),it=ae.acquireProgram(Te,Ie),Ne.set(Ie,it),H.uniforms=Te.uniforms;const Oe=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Oe.clippingPlanes=Ae.uniform),nn(A,Te),H.needsLights=Ws(A),H.lightsStateVersion=we,H.needsLights&&(Oe.ambientLightColor.value=W.state.ambient,Oe.lightProbe.value=W.state.probe,Oe.directionalLights.value=W.state.directional,Oe.directionalLightShadows.value=W.state.directionalShadow,Oe.spotLights.value=W.state.spot,Oe.spotLightShadows.value=W.state.spotShadow,Oe.rectAreaLights.value=W.state.rectArea,Oe.ltc_1.value=W.state.rectAreaLTC1,Oe.ltc_2.value=W.state.rectAreaLTC2,Oe.pointLights.value=W.state.point,Oe.pointLightShadows.value=W.state.pointShadow,Oe.hemisphereLights.value=W.state.hemi,Oe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Oe.spotLightMatrix.value=W.state.spotLightMatrix,Oe.spotLightMap.value=W.state.spotLightMap,Oe.pointShadowMatrix.value=W.state.pointShadowMatrix),H.lightProbeGrid=M.state.lightProbeGridArray.length>0,H.currentProgram=it,H.uniformsList=null,it}function si(A){if(A.uniformsList===null){const G=A.currentProgram.getUniforms();A.uniformsList=nc.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function nn(A,G){const j=C.get(A);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function on(A,G){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;v.setFromMatrixPosition(G.matrixWorld);for(let j=0,H=A.length;j<H;j++){const W=A[j];if(W.texture!==null&&W.boundingBox.containsPoint(v))return W}return null}function pn(A,G,j,H,W){G.isScene!==!0&&(G=q),y.resetTextureUnits();const ye=G.fog,we=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?G.environment:null,Te=F===null?R.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ft.workingColorSpace,Ie=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ne=V.get(H.envMap||we,Ie),Qe=H.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,it=!!j.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Oe=!!j.morphAttributes.position,Mt=!!j.morphAttributes.normal,Kt=!!j.morphAttributes.color;let Ht=nr;H.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ht=R.toneMapping);const At=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Tn=At!==void 0?At.length:0,De=C.get(H),ai=M.state.lights;if(Ke===!0&&(Re===!0||A!==U)){const Lt=A===U&&H.id===O;Ae.setState(H,A,Lt)}let mt=!1;H.version===De.__version?(De.needsLights&&De.lightsStateVersion!==ai.state.version||De.outputColorSpace!==Te||W.isBatchedMesh&&De.batching===!1||!W.isBatchedMesh&&De.batching===!0||W.isBatchedMesh&&De.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&De.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&De.instancing===!1||!W.isInstancedMesh&&De.instancing===!0||W.isSkinnedMesh&&De.skinning===!1||!W.isSkinnedMesh&&De.skinning===!0||W.isInstancedMesh&&De.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&De.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&De.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&De.instancingMorph===!1&&W.morphTexture!==null||De.envMap!==Ne||H.fog===!0&&De.fog!==ye||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Ae.numPlanes||De.numIntersection!==Ae.numIntersection)||De.vertexAlphas!==Qe||De.vertexTangents!==it||De.morphTargets!==Oe||De.morphNormals!==Mt||De.morphColors!==Kt||De.toneMapping!==Ht||De.morphTargetsCount!==Tn||!!De.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(mt=!0):(mt=!0,De.__version=H.version);let Ti=De.currentProgram;mt===!0&&(Ti=dn(H,G,W),D&&H.isNodeMaterial&&D.onUpdateProgram(H,Ti,De));let ji=!1,Tr=!1,qs=!1;const Rt=Ti.getUniforms(),Jt=De.uniforms;if(ge.useProgram(Ti.program)&&(ji=!0,Tr=!0,qs=!0),H.id!==O&&(O=H.id,Tr=!0),De.needsLights){const Lt=on(M.state.lightProbeGridArray,W);De.lightProbeGrid!==Lt&&(De.lightProbeGrid=Lt,Tr=!0)}if(ji||U!==A){ge.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Rt.setValue(B,"projectionMatrix",A.projectionMatrix),Rt.setValue(B,"viewMatrix",A.matrixWorldInverse);const Rr=Rt.map.cameraPosition;Rr!==void 0&&Rr.setValue(B,tt.setFromMatrixPosition(A.matrixWorld)),ut.logarithmicDepthBuffer&&Rt.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Rt.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),U!==A&&(U=A,Tr=!0,qs=!0)}if(De.needsLights&&(ai.state.directionalShadowMap.length>0&&Rt.setValue(B,"directionalShadowMap",ai.state.directionalShadowMap,y),ai.state.spotShadowMap.length>0&&Rt.setValue(B,"spotShadowMap",ai.state.spotShadowMap,y),ai.state.pointShadowMap.length>0&&Rt.setValue(B,"pointShadowMap",ai.state.pointShadowMap,y)),W.isSkinnedMesh){Rt.setOptional(B,W,"bindMatrix"),Rt.setOptional(B,W,"bindMatrixInverse");const Lt=W.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),Rt.setValue(B,"boneTexture",Lt.boneTexture,y))}W.isBatchedMesh&&(Rt.setOptional(B,W,"batchingTexture"),Rt.setValue(B,"batchingTexture",W._matricesTexture,y),Rt.setOptional(B,W,"batchingIdTexture"),Rt.setValue(B,"batchingIdTexture",W._indirectTexture,y),Rt.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&Rt.setValue(B,"batchingColorTexture",W._colorsTexture,y));const Ar=j.morphAttributes;if((Ar.position!==void 0||Ar.normal!==void 0||Ar.color!==void 0)&&_e.update(W,j,Ti),(Tr||De.receiveShadow!==W.receiveShadow)&&(De.receiveShadow=W.receiveShadow,Rt.setValue(B,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&G.environment!==null&&(Jt.envMapIntensity.value=G.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=_M()),Tr){if(Rt.setValue(B,"toneMappingExposure",R.toneMappingExposure),De.needsLights&&ar(Jt,qs),ye&&H.fog===!0&&K.refreshFogUniforms(Jt,ye),K.refreshMaterialUniforms(Jt,H,Pe,ve,M.state.transmissionRenderTarget[A.id]),De.needsLights&&De.lightProbeGrid){const Lt=De.lightProbeGrid;Jt.probesSH.value=Lt.texture,Jt.probesMin.value.copy(Lt.boundingBox.min),Jt.probesMax.value.copy(Lt.boundingBox.max),Jt.probesResolution.value.copy(Lt.resolution)}nc.upload(B,si(De),Jt,y)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(nc.upload(B,si(De),Jt,y),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Rt.setValue(B,"center",W.center),Rt.setValue(B,"modelViewMatrix",W.modelViewMatrix),Rt.setValue(B,"normalMatrix",W.normalMatrix),Rt.setValue(B,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){const Lt=H.uniformsGroups;for(let Rr=0,js=Lt.length;Rr<js;Rr++){const nd=Lt[Rr];Q.update(nd,Ti),Q.bind(nd,Ti)}}return Ti}function ar(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function Ws(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(A,G,j){const H=C.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),C.get(A.texture).__webglTexture=G,C.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:j,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){const j=C.get(A);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0};const mn=B.createFramebuffer();this.setRenderTarget=function(A,G=0,j=0){F=A,z=G,k=j;let H=null,W=!1,ye=!1;if(A){const Te=C.get(A);if(Te.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(B.FRAMEBUFFER,Te.__webglFramebuffer),X.copy(A.viewport),J.copy(A.scissor),L=A.scissorTest,ge.viewport(X),ge.scissor(J),ge.setScissorTest(L),O=-1;return}else if(Te.__webglFramebuffer===void 0)y.setupRenderTarget(A);else if(Te.__hasExternalTextures)y.rebindTextures(A,C.get(A.texture).__webglTexture,C.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Qe=A.depthTexture;if(Te.__boundDepthTexture!==Qe){if(Qe!==null&&C.has(Qe)&&(A.width!==Qe.image.width||A.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");y.setupDepthRenderbuffer(A)}}const Ie=A.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(ye=!0);const Ne=C.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ne[G])?H=Ne[G][j]:H=Ne[G],W=!0):A.samples>0&&y.useMultisampledRTT(A)===!1?H=C.get(A).__webglMultisampledFramebuffer:Array.isArray(Ne)?H=Ne[j]:H=Ne,X.copy(A.viewport),J.copy(A.scissor),L=A.scissorTest}else X.copy(re).multiplyScalar(Pe).floor(),J.copy(Ce).multiplyScalar(Pe).floor(),L=be;if(j!==0&&(H=mn),ge.bindFramebuffer(B.FRAMEBUFFER,H)&&ge.drawBuffers(A,H),ge.viewport(X),ge.scissor(J),ge.setScissorTest(L),W){const Te=C.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,Te.__webglTexture,j)}else if(ye){const Te=G;for(let Ie=0;Ie<A.textures.length;Ie++){const Ne=C.get(A.textures[Ie]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ie,Ne.__webglTexture,j,Te)}}else if(A!==null&&j!==0){const Te=C.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Te.__webglTexture,j)}O=-1},this.readRenderTargetPixels=function(A,G,j,H,W,ye,we,Te=0){if(!(A&&A.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=C.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Ie=Ie[we]),Ie){ge.bindFramebuffer(B.FRAMEBUFFER,Ie);try{const Ne=A.textures[Te],Qe=Ne.format,it=Ne.type;if(A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Te),!ut.textureFormatReadable(Qe)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(it)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-H&&j>=0&&j<=A.height-W&&B.readPixels(G,j,H,W,I.convert(Qe),I.convert(it),ye)}finally{const Ne=F!==null?C.get(F).__webglFramebuffer:null;ge.bindFramebuffer(B.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(A,G,j,H,W,ye,we,Te=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=C.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Ie=Ie[we]),Ie)if(G>=0&&G<=A.width-H&&j>=0&&j<=A.height-W){ge.bindFramebuffer(B.FRAMEBUFFER,Ie);const Ne=A.textures[Te],Qe=Ne.format,it=Ne.type;if(A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Te),!ut.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Oe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Oe),B.bufferData(B.PIXEL_PACK_BUFFER,ye.byteLength,B.STREAM_READ),B.readPixels(G,j,H,W,I.convert(Qe),I.convert(it),0);const Mt=F!==null?C.get(F).__webglFramebuffer:null;ge.bindFramebuffer(B.FRAMEBUFFER,Mt);const Kt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await b_(B,Kt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Oe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ye),B.deleteBuffer(Oe),B.deleteSync(Kt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,j=0){const H=Math.pow(2,-j),W=Math.floor(A.image.width*H),ye=Math.floor(A.image.height*H),we=G!==null?G.x:0,Te=G!==null?G.y:0;y.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,j,0,0,we,Te,W,ye),ge.unbindTexture()};const Yt=B.createFramebuffer(),Ei=B.createFramebuffer();this.copyTextureToTexture=function(A,G,j=null,H=null,W=0,ye=0){let we,Te,Ie,Ne,Qe,it,Oe,Mt,Kt;const Ht=A.isCompressedTexture?A.mipmaps[ye]:A.image;if(j!==null)we=j.max.x-j.min.x,Te=j.max.y-j.min.y,Ie=j.isBox3?j.max.z-j.min.z:1,Ne=j.min.x,Qe=j.min.y,it=j.isBox3?j.min.z:0;else{const Jt=Math.pow(2,-W);we=Math.floor(Ht.width*Jt),Te=Math.floor(Ht.height*Jt),A.isDataArrayTexture?Ie=Ht.depth:A.isData3DTexture?Ie=Math.floor(Ht.depth*Jt):Ie=1,Ne=0,Qe=0,it=0}H!==null?(Oe=H.x,Mt=H.y,Kt=H.z):(Oe=0,Mt=0,Kt=0);const At=I.convert(G.format),Tn=I.convert(G.type);let De;G.isData3DTexture?(y.setTexture3D(G,0),De=B.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(y.setTexture2DArray(G,0),De=B.TEXTURE_2D_ARRAY):(y.setTexture2D(G,0),De=B.TEXTURE_2D),ge.activeTexture(B.TEXTURE0),ge.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),ge.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ge.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);const ai=ge.getParameter(B.UNPACK_ROW_LENGTH),mt=ge.getParameter(B.UNPACK_IMAGE_HEIGHT),Ti=ge.getParameter(B.UNPACK_SKIP_PIXELS),ji=ge.getParameter(B.UNPACK_SKIP_ROWS),Tr=ge.getParameter(B.UNPACK_SKIP_IMAGES);ge.pixelStorei(B.UNPACK_ROW_LENGTH,Ht.width),ge.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ht.height),ge.pixelStorei(B.UNPACK_SKIP_PIXELS,Ne),ge.pixelStorei(B.UNPACK_SKIP_ROWS,Qe),ge.pixelStorei(B.UNPACK_SKIP_IMAGES,it);const qs=A.isDataArrayTexture||A.isData3DTexture,Rt=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){const Jt=C.get(A),Ar=C.get(G),Lt=C.get(Jt.__renderTarget),Rr=C.get(Ar.__renderTarget);ge.bindFramebuffer(B.READ_FRAMEBUFFER,Lt.__webglFramebuffer),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,Rr.__webglFramebuffer);for(let js=0;js<Ie;js++)qs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,C.get(A).__webglTexture,W,it+js),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,C.get(G).__webglTexture,ye,Kt+js)),B.blitFramebuffer(Ne,Qe,we,Te,Oe,Mt,we,Te,B.DEPTH_BUFFER_BIT,B.NEAREST);ge.bindFramebuffer(B.READ_FRAMEBUFFER,null),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||C.has(A)){const Jt=C.get(A),Ar=C.get(G);ge.bindFramebuffer(B.READ_FRAMEBUFFER,Yt),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ei);for(let Lt=0;Lt<Ie;Lt++)qs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Jt.__webglTexture,W,it+Lt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Jt.__webglTexture,W),Rt?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ar.__webglTexture,ye,Kt+Lt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ar.__webglTexture,ye),W!==0?B.blitFramebuffer(Ne,Qe,we,Te,Oe,Mt,we,Te,B.COLOR_BUFFER_BIT,B.NEAREST):Rt?B.copyTexSubImage3D(De,ye,Oe,Mt,Kt+Lt,Ne,Qe,we,Te):B.copyTexSubImage2D(De,ye,Oe,Mt,Ne,Qe,we,Te);ge.bindFramebuffer(B.READ_FRAMEBUFFER,null),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Rt?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(De,ye,Oe,Mt,Kt,we,Te,Ie,At,Tn,Ht.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(De,ye,Oe,Mt,Kt,we,Te,Ie,At,Ht.data):B.texSubImage3D(De,ye,Oe,Mt,Kt,we,Te,Ie,At,Tn,Ht):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ye,Oe,Mt,we,Te,At,Tn,Ht.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ye,Oe,Mt,Ht.width,Ht.height,At,Ht.data):B.texSubImage2D(B.TEXTURE_2D,ye,Oe,Mt,we,Te,At,Tn,Ht);ge.pixelStorei(B.UNPACK_ROW_LENGTH,ai),ge.pixelStorei(B.UNPACK_IMAGE_HEIGHT,mt),ge.pixelStorei(B.UNPACK_SKIP_PIXELS,Ti),ge.pixelStorei(B.UNPACK_SKIP_ROWS,ji),ge.pixelStorei(B.UNPACK_SKIP_IMAGES,Tr),ye===0&&G.generateMipmaps&&B.generateMipmap(De),ge.unbindTexture()},this.initRenderTarget=function(A){C.get(A).__webglFramebuffer===void 0&&y.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?y.setTextureCube(A,0):A.isData3DTexture?y.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?y.setTexture2DArray(A,0):y.setTexture2D(A,0),ge.unbindTexture()},this.resetState=function(){z=0,k=0,F=null,ge.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}var mp="1.3.30";function rg(r,e,t){return Math.max(r,Math.min(e,t))}function vM(r,e,t){return(1-t)*r+t*e}function xM(r,e,t,n){return vM(r,e,1-Math.exp(-t*n))}function SM(r,e){return(r%e+e)%e}const yM=.05;var MM=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(r){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=r;const t=rg(0,this.currentTime/this.duration,1);e=t>=1;const n=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=xM(this.value,this.to,this.lerp*60,r),Math.abs(this.to-this.value)<yM&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(r,e,{lerp:t,duration:n,easing:i,onStart:s,onUpdate:a}){this.from=this.value=r,this.to=e,this.lerp=t,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=a}};function wM(r,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,r.apply(this,n)},e)}}var EM=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(r,e,{autoResize:t=!0,debounce:n=250}={}){this.wrapper=r,this.content=e,t&&(this.debouncedResize=wM(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},sg=class{events={};emit(r,...e){const t=this.events[r]||[];for(let n=0,i=t.length;n<i;n++)t[n]?.(...e)}on(r,e){return this.events[r]?this.events[r].push(e):this.events[r]=[e],()=>{this.events[r]=this.events[r]?.filter(t=>e!==t)}}off(r,e){this.events[r]=this.events[r]?.filter(t=>e!==t)}destroy(){this.events={}}};const TM=100/6,Ir={passive:!1};function gp(r,e){return r===1?TM:r===2?e:1}var AM=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new sg;constructor(r,e={wheelMultiplier:1,touchMultiplier:1}){this.element=r,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Ir),this.element.addEventListener("touchstart",this.onTouchStart,Ir),this.element.addEventListener("touchmove",this.onTouchMove,Ir),this.element.addEventListener("touchend",this.onTouchEnd,Ir)}on(r,e){return this.emitter.on(r,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Ir),this.element.removeEventListener("touchstart",this.onTouchStart,Ir),this.element.removeEventListener("touchmove",this.onTouchMove,Ir),this.element.removeEventListener("touchend",this.onTouchEnd,Ir)}onTouchStart=r=>{const{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})};onTouchMove=r=>{const{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r,n=-(e-this.touchStart.x)*this.options.touchMultiplier,i=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})};onTouchEnd=r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})};onWheel=r=>{let{deltaX:e,deltaY:t,deltaMode:n}=r;const i=gp(n,this.window.width),s=gp(n,this.window.height);e*=i,t*=s,e*=this.options.wheelMultiplier,t*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:t,event:r})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}};const _p=r=>Math.min(1,1.001-2**(-10*r)),ro=new WeakMap;var ag=class og{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new MM;emitter=new sg;dimensions;virtualScroll;static get(e){return ro.get(e)}constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:i=!0,syncTouch:s=!1,syncTouchLerp:a=.075,touchInertiaExponent:o=1.7,duration:l,easing:c,lerp:h=.1,infinite:f=!1,orientation:u="vertical",gestureOrientation:d=u==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:_=1,autoResize:m=!0,prevent:p,virtualScroll:b,overscroll:S=!0,autoRaf:v=!1,anchors:w=!1,autoToggle:M=!1,allowNestedScroll:T=!1,__experimental__naiveDimensions:x=!1,naiveDimensions:E=x,stopInertiaOnNavigate:R=!1,respectReducedMotion:P=!0}={}){window.lenisVersion=mp,window.lenis||(window.lenis={}),window.lenis.version=mp,u==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=_p:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:i,syncTouch:s,syncTouchLerp:a,touchInertiaExponent:o,duration:l,easing:c,lerp:h,infinite:f,gestureOrientation:d,orientation:u,touchMultiplier:g,wheelMultiplier:_,autoResize:m,prevent:p,virtualScroll:b,overscroll:S,autoRaf:v,anchors:w,autoToggle:M,allowNestedScroll:T,naiveDimensions:E,stopInertiaOnNavigate:R,respectReducedMotion:P},this.dimensions=new EM(e,t,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new AM(n,{touchMultiplier:g,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),ro.set(this.rootElement,this)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),ro.get(this.rootElement)===this&&ro.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}onClick=e=>{const t=e.composedPath().filter(i=>i instanceof HTMLAnchorElement&&i.href).map(i=>new URL(i.href)),n=new URL(window.location.href);if(this.options.anchors){const i=t.find(s=>n.host===s.host&&n.pathname===s.pathname&&s.hash);if(i){const s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,a=decodeURIComponent(i.hash);this.scrollTo(a,s);return}}if(this.options.stopInertiaOnNavigate&&t.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}};onPointerDown=e=>{e.button===1&&this.internalReset()};isTouchOnSelectionHandle(e){const t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;const n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;const i=t.getRangeAt(0).getClientRects();if(i.length===0)return!1;const s=i[0],a=i[i.length-1],o=40,l=Math.hypot(n.clientX-s.left,n.clientY-s.top)<=o,c=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=o;return l||c}onVirtualScroll=e=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:t,deltaY:n,event:i}=e;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:n,event:i}),i.ctrlKey||i.lenisStopPropagation)return;const s=i.type.includes("touch"),a=i.type.includes("wheel");if(s&&this.isIos&&(i.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=i.type==="touchstart"||i.type==="touchmove";const o=t===0&&n===0;if(this.options.syncTouch&&s&&i.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.internalReset();return}const l=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&t===0,c=this.options.allowNestedScroll==="smooth";if(o||l&&!c)return;const h=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let f=i.composedPath();f=f.slice(0,f.indexOf(this.rootElement));const u=this.options.prevent,d=v=>typeof u=="function"&&u?.(v)||v.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&v.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&v.hasAttribute?.("data-lenis-prevent-horizontal")||s&&v.hasAttribute?.("data-lenis-prevent-touch")||a&&v.hasAttribute?.("data-lenis-prevent-wheel"),g=f.find(v=>v instanceof HTMLElement&&(d(v)||this.options.allowNestedScroll&&this.hasNestedScroll(v,{deltaX:t,deltaY:n})));if(g){c&&(a&&this.options.smoothWheel||s&&this.options.syncTouch)&&!f.slice(f.indexOf(g)).some(v=>v instanceof HTMLElement&&d(v))&&this.isNestedAdoptable(g)&&this.adoptNestedScroller(g,e);return}if(l)return;const _=this.options.syncTouch&&s||this.options.smoothWheel&&a,m=!_&&i.type==="touchmove"&&!i.cancelable;if(this.isStopped||this.isLocked&&!m){i.cancelable&&i.preventDefault();return}if(!_){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let p=n;this.options.gestureOrientation==="both"?p=Math.abs(n)>Math.abs(t)?n:t:this.options.gestureOrientation==="horizontal"&&(p=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?p:n)>0||this.animatedScroll===this.limit&&(this._adopter?p:n)<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();const b=s&&this.options.syncTouch,S=s&&i.type==="touchend";S&&(p=Math.sign(p)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+p,{programmatic:!1,...b?{lerp:S?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=e=>{const t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(const n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:i=!1,programmatic:s=!0,lerp:a=s?this.options.lerp:void 0,duration:o=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:c,onComplete:h,force:f=!1,userData:u}={}){if(this.prefersReducedMotion&&(s?n=!0:(a=1,o=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!f)return;let d=e,g=t;if(typeof d=="string"&&["top","left","start","#"].includes(d))d=0;else if(typeof d=="string"&&["bottom","right","end"].includes(d))d=this.limit;else{let _=null;if(typeof d=="string"?(_=d.startsWith("#")?document.getElementById(d.slice(1)):document.querySelector(d),_||(d==="#top"?d=0:console.warn("Lenis: Target not found",d))):d instanceof Element&&(_=d),_){if(this.options.wrapper!==window){const w=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?w.left:w.top}const m=_.getBoundingClientRect(),p=getComputedStyle(_),b=this.isHorizontal?Number.parseFloat(p.scrollMarginLeft):Number.parseFloat(p.scrollMarginTop),S=getComputedStyle(this.rootElement),v=this.isHorizontal?Number.parseFloat(S.scrollPaddingLeft):Number.parseFloat(S.scrollPaddingTop);d=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(b)?0:b)-(Number.isNaN(v)?0:v)}}if(typeof d=="number"){if(d+=g,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;const _=d-this.animatedScroll;_>this.limit/2?d-=this.limit:_<-this.limit/2&&(d+=this.limit)}}else d=rg(0,d,this.limit);if(d===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=u??{},n){this.animatedScroll=this.targetScroll=d,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=d),typeof o=="number"&&typeof l!="function"?l=_p:typeof l=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,d,{duration:o,easing:l,lerp:a,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(_,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=_-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=_,this.setScroll(this.scroll),s&&(this.targetScroll=_),m||this.emit(),m&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(ro.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){const n=getComputedStyle(e),i=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,s=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,a=i&&!s?"horizontal":"vertical",o=window.lenis?.horizontal,l=new og({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:a,gestureOrientation:a,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){const i=Date.now();e._lenis||(e._lenis={});const s=e._lenis;let a,o,l,c,h,f,u,d,g,_;if(i-(s.time??0)>2e3){s.time=Date.now();const T=window.getComputedStyle(e);if(s.computedStyle=T,a=["auto","overlay","scroll"].includes(T.overflowX),o=["auto","overlay","scroll"].includes(T.overflowY),h=["auto"].includes(T.overscrollBehaviorX),f=["auto"].includes(T.overscrollBehaviorY),s.hasOverflowX=a,s.hasOverflowY=o,!(a||o))return!1;u=e.scrollWidth,d=e.scrollHeight,g=e.clientWidth,_=e.clientHeight,l=u>g,c=d>_,s.isScrollableX=l,s.isScrollableY=c,s.scrollWidth=u,s.scrollHeight=d,s.clientWidth=g,s.clientHeight=_,s.hasOverscrollBehaviorX=h,s.hasOverscrollBehaviorY=f}else l=s.isScrollableX,c=s.isScrollableY,a=s.hasOverflowX,o=s.hasOverflowY,u=s.scrollWidth,d=s.scrollHeight,g=s.clientWidth,_=s.clientHeight,h=s.hasOverscrollBehaviorX,f=s.hasOverscrollBehaviorY;if(!(a&&l||o&&c))return!1;const m=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";let p,b,S,v,w,M;if(m==="horizontal")p=Math.round(e.scrollLeft),b=u-g,S=t,v=a,w=l,M=h;else if(m==="vertical")p=Math.round(e.scrollTop),b=d-_,S=n,v=o,w=c,M=f;else return!1;return!M&&(p>=b||p<=0)?!0:(S>0?p<b:p>0)&&v&&w}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?SM(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};const bp=r=>{let e;const t=new Set,n=(c,h)=>{const f=typeof c=="function"?c(e):c;if(!Object.is(f,e)){const u=e;e=h??(typeof f!="object"||f===null)?f:Object.assign({},e,f),t.forEach(d=>d(e,u))}},i=()=>e,o={setState:n,getState:i,getInitialState:()=>l,subscribe:c=>(t.add(c),()=>t.delete(c))},l=e=r(n,i,o);return o},RM=(r=>r?bp(r):bp),CM=r=>r;function PM(r,e=CM){const t=Yc.useSyncExternalStore(r.subscribe,Yc.useCallback(()=>e(r.getState()),[r,e]),()=>e(r.getInitialState()));return Yc.useDebugValue(t),t}const vp=r=>{const e=RM(r),t=n=>PM(e,n);return Object.assign(t,e),t},DM=(r=>r?vp(r):vp),Ft={warpDuration:8.5,maxFov:110,streakLength:1.8,bloom:.62,particles:3400,streaks:1700,damping:3.6,pitchTolerance:.19,chargeTime:1.1,master:.65,voice:.085,stems:.145,warp:.26},Oi=DM(()=>({phase:"intro",realm:0,awake:0,menu:!1,warned:!1,reduced:matchMedia("(prefers-reduced-motion: reduce)").matches,gentle:!1,mic:!1,muted:!1,volume:Ft.master,quality:"Auto",load:0})),Ye=Oi.getState,Ut=Oi.setState;class LM{target=new Ve;keys=new Set;held=!1;pitch=0;startY=0;controller=new AbortController;lenis;get boost(){return this.playing&&(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"))}get playing(){return!Ye().menu&&["explore","drift"].includes(Ye().phase)}reset(){this.keys.clear(),this.held=!1,this.pitch=0,this.target.set(0,0)}constructor(e,t){const n={signal:this.controller.signal},i=()=>{this.held&&this.playing&&t(),this.held=!1},s=a=>{!this.playing||!a.isPrimary||(this.target.set(a.clientX/innerWidth*2-1,1-a.clientY/innerHeight*2),this.held&&(this.pitch=Zt.clamp((this.startY-a.clientY)/Math.min(165,innerHeight*.24),-1,1)))};e.addEventListener("pointermove",s,n),e.addEventListener("pointerdown",a=>{!this.playing||!a.isPrimary||a.button!==0||(e.focus({preventScroll:!0}),e.setPointerCapture(a.pointerId),this.held=!0,this.startY=a.clientY,s(a))},n),e.addEventListener("pointerup",i,n),e.addEventListener("pointercancel",()=>this.reset(),n),window.addEventListener("blur",()=>this.reset(),n),window.addEventListener("keydown",a=>{if(Ye().reflection===void 0){if(a.code==="Escape"&&!a.repeat&&!Ye().menu&&Ye().load===100&&!["warp","warning"].includes(Ye().phase)){a.preventDefault(),this.reset(),Ut({menu:!0});return}!this.playing||a.target instanceof HTMLElement&&a.target.closest("button,input,select")||(this.keys.add(a.code),this.held&&["ArrowUp","ArrowDown"].includes(a.code)&&(this.pitch=Zt.clamp(this.pitch+(a.code==="ArrowUp"?1:-1)/7,-1,1)),a.code==="Space"&&(a.preventDefault(),a.repeat||(this.held=!0,this.pitch=0,this.startY=(1-this.target.y)*innerHeight/2)))}},n),window.addEventListener("keyup",a=>{this.keys.delete(a.code),a.code==="Space"&&i()},n),this.lenis=new ag({eventsTarget:e,virtualScroll:({deltaY:a,event:o})=>(this.playing&&o.type==="wheel"&&(this.pitch=Zt.clamp(this.pitch-a*.002,-1,1)),!1)})}tick(e){this.lenis.raf(performance.now());const t=(s,a)=>Number(this.keys.has(s)||this.keys.has(a)),n=t("KeyW","ArrowUp")-t("KeyS","ArrowDown"),i=t("KeyD","ArrowRight")-t("KeyA","ArrowLeft");Ye().phase!=="explore"&&(this.target.x=Zt.clamp(this.target.x+i*e*1.2,-1,1),this.target.y=Zt.clamp(this.target.y+n*e,-1,1)),this.held&&(this.pitch=Zt.clamp(this.pitch+(Number(this.keys.has("KeyW"))-Number(this.keys.has("KeyS")))*e*.82,-1,1))}dispose(){this.controller.abort(),this.lenis.destroy()}}const jn=[{name:"Ash Nave",god:"Vesper",hero:"Broken basilica",night:"#050609",haze:"#42597d",stone:"#121520",light:"#ffbd69",fog:.028,dust:"embers",path:[2,.5],notes:[0,2],root:146.83,stems:["pedal","bass","ash","heart","cinders"]},{name:"Glass Sea",god:"Aurelia",hero:"Prismatic isles",night:"#07132c",haze:"#51a8c5",stone:"#22576e",light:"#aefffb",fog:.024,dust:"shards",path:[-3,-.65],notes:[-2,2,4],root:196,stems:["water","alto","harp","drops","bells"]},{name:"Bone Orchard",god:"Sylva",hero:"Tree of teeth",night:"#081913",haze:"#7f9c86",stone:"#e6dec1",light:"#fff4cd",fog:.036,dust:"moths",path:[2.6,1.1],notes:[2,0,-2],root:220,stems:["wind","tenor","flute","wood","wings"]},{name:"Solar Throne",god:"Helion",hero:"Chains of noon",night:"#2f0d16",haze:"#ff982d",stone:"#47251a",light:"#ffe688",fog:.022,dust:"flares",path:[-2,2],notes:[-2,2,5,0],root:130.81,stems:["brass","chorus","fire","drum","rays"]},{name:"The Quiet",god:"Echo",hero:"The last doorway",night:"#f4f1ea",haze:"#ffffff",stone:"#ded8cc",light:"#956438",fog:.04,dust:"snow",path:[.3,.2],notes:[0],root:293.66,stems:["silence","solo","silence","silence","silence"]}];function Ua(r,e){const t=document.createElement("canvas");t.height=t.width=128;const n=t.getContext("2d"),i=n.createRadialGradient(64,64,0,64,64,64);for(const[a,o]of[1,.41,.16,.07,.026,0].entries())i.addColorStop(a/5,`rgba(255,255,255,${o})`);n.fillStyle=i,n.fillRect(0,0,128,128);const s=new Ou(new km({map:new lb(t),color:r,transparent:!0,depthWrite:!1,blending:es}));return s.scale.setScalar(e),s}class FM extends pi{aura=Ua("#ff932f",1.45);satellites=new pi;energy={value:0};clock={value:0};constructor(){super();const e=new xi({color:14392650});this.add(this.satellites);for(const s of jn.slice(0,4)){const a=new pi,o=new vt(new Si(.031,.026,.096,6),new xi({color:new ke(s.light).multiplyScalar(2.5)}));a.add(o,Ua(s.light,.38));for(const l of[-1,1]){const c=new vt(new Sc(.05,.066,6),e);c.scale.y=l,c.position.y=l*.078,a.add(c)}a.visible=!1,this.satellites.add(a)}const t=new en;t.setAttribute("position",new Et(Array.from({length:420},()=>Math.random()),3));const n=new zc(t,new Xt({uniforms:{energy:this.energy,clock:this.clock},transparent:!0,blending:es,depthWrite:!1,vertexShader:`uniform float energy,clock;varying float life;
        void main(){
          float f=fract(position.y+clock*(.5+position.z*.46));
          float a=position.x*6.283+clock*1.5+f*3.;
          float r=(.105+position.z*.27)*(.55+energy*.6)*(1.-.44*f);
          vec3 p=vec3(r*cos(a),f*(.4+.74*energy)-.2,r*sin(a));
          life=sin(f*3.14159)*smoothstep(position.z*.82,position.z*.82+.18,energy);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
          gl_PointSize=1.+life*4.;
        }`,fragmentShader:`varying float life;void main(){
        float d=length(gl_PointCoord-.5);
        gl_FragColor=vec4(1.8,.84,.16,life*(1.-smoothstep(.045,.49,d)));
      }`}));this.add(n);const i=new vt(new Si(.069,.062,.22,6),new xi({color:new ke(4,2.6,.85)}));this.add(this.aura,i);for(const s of[-1,1]){const a=new vt(new Sc(.105,.114,6),e);a.position.y=.16*s,a.scale.y=s,this.add(a);const o=new vt(new Gs(.09,.008,6,24),e);o.position.y=s*.109,o.rotation.x=1.57,this.add(o);const l=new vt(new Sr(.024),e);l.scale.y=2,l.position.y=s*.24,this.add(l)}for(let s=0;s<6;s++){const a=new vt(new Si(.005,.006,.22,4),e);a.position.set(Math.cos(s*Math.PI/3)*.072,0,Math.sin(s*Math.PI/3)*.072),this.add(a)}}ensemble(e,t,n,i,s){this.energy.value=t,this.clock.value=s?0:i,this.satellites.quaternion.copy(this.quaternion).invert(),this.satellites.children.forEach((a,o)=>{a.visible=!!(e&1<<o);const l=o%2===0?-1:1,c=o<2?-.17:.16;a.position.set(l*(.31+t*.072),c+(s?0:.046*Math.sin(i*1.6+o)),.1),a.scale.setScalar(.84+(s?0:n*.17)+t*.2)})}update(e,t,n,i,s=0,a=0){this.position.set(t.x*Math.min(.96,n*1.3),-.79+.33*t.y+.044*Math.sin(e*2),-3.4),this.rotation.set(0,e*.54,-t.x*.17),this.aura.scale.setScalar(1.08+i*.86+a*(.25+s*.62)),this.aura.material.color.setRGB(1,.29+s*.42,.03+s*.38)}}class UM{camera=new Yn(60,1,.05,180);offset=new Ve;progress=0;path;aim=new N;velocity=new N;reset(e,t,n){this.progress=0,this.velocity.set(0,0,0),this.offset.set(0,0),this.path=new ub([[0,2,n?28:34],[e,2.6,26],[-e*.6,3+t,19],[0,3,12]].map(i=>new N(...i)))}update(e,t,n){const{camera:i,offset:s}=this,a=Ye().reduced?.22:1;if(s.lerp(n.target,1-Math.exp(-e*Ft.damping)),Ye().phase==="explore"){const o=c=>Number(n.keys.has(c));i.rotation.reorder("YXZ"),i.rotation.y+=(-s.x+o("ArrowLeft")-o("ArrowRight"))*e*1.3*a,i.rotation.x=s.y*.73*a;const l=this.aim.set(o("KeyD")-o("KeyA"),o("KeyE")-o("KeyQ"),o("KeyS")-o("KeyW")-(n.held&&!o("KeyW")?1:0));this.velocity.lerp(l.applyQuaternion(i.quaternion).multiplyScalar(n.boost?12:5),1-Math.exp(-e*3)),i.position.addScaledVector(this.velocity,e);return}this.progress=Math.min(1,this.progress+e*(n.boost?.22:.068)),this.path.getPointAt(this.progress,i.position),i.position.x+=s.x*2*a,i.position.y+=(s.y*1.4+Math.sin(t*.63)*.22)*a,i.lookAt(this.aim.set(s.x*1.3*a,3+s.y*a,-1)),i.rotateZ((n.target.x-s.x)*-.06*a)}}var lg=`varying vec3 dir;
uniform float time;
uniform vec3 night, haze;
float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){
 vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
}
void main(){
 vec3 d=normalize(dir);
 vec2 p=d.xy*3.+d.z+time*.012;
 float cloud=0.,amp=.55;
 for(int i=0;i<5;i++){cloud+=amp*noise(p);p=mat2(1.7,1.2,-1.2,1.7)*p; amp*=.53;}
 float rays=pow(noise(vec2(29.*d.x+6.*d.y+time*.03,0.)),4.)*max(0.,d.y);
 vec3 c=mix(night,haze,clamp(exp(-2.5*abs(d.y-.16))*(cloud*cloud*1.8+rays),0.,1.));
 vec2 sky=d.xy*370.;
 c+=smoothstep(.998,1.,hash(floor(sky)))*(1.-smoothstep(.04,.46,length(fract(sky)-.5)));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`;const IM={0:"D",2:"E",4:"F♯",5:"G","-2":"C"};function NM(r,e,t,n){const i=document.getElementById("gauge");if(!i)return;i.style.transform=`translate3d(${t}px,${n}px,0)`,i.style.setProperty("--side",t>innerWidth-85?"-65px":"65px"),i.style.setProperty("--charge",`${e.charge*360}deg`),i.style.setProperty("--energy",`${e.energy*360}deg`),i.style.setProperty("--target",`${-e.target*48}px`),i.style.setProperty("--note",`${-e.sounding*48}px`),i.style.setProperty("--beat",String(.4+e.beat*.6)),i.classList.toggle("locked",e.resonant),i.classList.toggle("singing",e.charge>0),r.classList.toggle("singing",e.charge>0);const s=document.getElementById("hint"),a=document.getElementById("waves");if(a){const d=1+jn.slice(0,4).filter((_,m)=>Oi.getState().awake&1<<m).length,g=`${e.step} / ${e.realm.notes.length} waves · ${d} ${d===1?"lamp":"lamps"}`;a.textContent!==g&&(a.textContent=g)}if(!s||e.complete)return;const o=e.target-e.value,l=o>0?"up":"down",c=Math.abs(e.realm.notes[e.step]),h=e.target>0?"↑":"↓",f=e.flight?"Wave traveling to the shrine":e.held?e.resonant?e.powered?"Worship Harp ready · Release a wave":"In harmony · Release now or hold for harp":Math.abs(o)>Ft.pitchTolerance?`Slide ${l} or use ${o>0?"↑":"↓"}`:"Hold steady through the beat":c?`Hold Space + ${h} × ${c} or slide ${l}`:"Hold Space or press and hold to sing",u=`${IM[e.realm.notes[e.step]]}  ·  ${f}`;s.textContent!==u&&(s.textContent=u)}function OM(){const{phase:r,realm:e,muted:t,load:n,menu:i,awake:s}=Oi(),a=r==="intro",o=e===4&&!a,l=r!=="warp"&&r!=="warning"&&!i&&n===100;return $.jsxs("div",{className:`hud ${l?"":"hidden-ui"} ${o?"ink":""}`,inert:!l,children:[$.jsxs("header",{className:"absolute flex items-center justify-between",children:[a?$.jsx("img",{src:"./sigil.svg",className:"mark",alt:""}):$.jsxs("div",{className:"realm","aria-live":"polite",children:[$.jsxs("div",{className:"label",children:["Level ",e+1," · ",jn[e].name]}),$.jsx("div",{className:"steps flex justify-between","aria-label":`Realm ${e+1} of five`,children:jn.map((c,h)=>$.jsx("i",{className:h===e?"current":s&1<<h?"lit":""},c.name))}),r==="drift"&&$.jsx("div",{className:"mt-3 text-xs tabular-nums",id:"waves","aria-live":"polite"})]}),$.jsxs("div",{className:"flex items-center gap-3 sm:gap-4",children:[$.jsx("button",{className:"round",onClick:c=>{Ut({muted:!t}),c.currentTarget.blur()},"aria-label":t?"Unmute sound":"Mute sound","aria-pressed":t,children:$.jsxs("svg",{viewBox:"0 0 26 26","aria-hidden":!0,width:"24",height:"24",stroke:"currentColor",strokeWidth:"1.55",strokeLinecap:"round",children:[[5,12,20,9,15,6].map((c,h)=>$.jsx("path",{d:`M${3+h*4} ${13-(t?1:c/2)}v${t?2:c}`},h)),t&&$.jsx("path",{d:"m4 4 18 18"})]})}),$.jsx("button",{className:"round","aria-label":"Open menu",onClick:()=>Ut({menu:!0}),children:$.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:"1.4","aria-hidden":!0,children:$.jsx("path",{d:"M2 9h20M2 15h20"})})})]})]}),r==="drift"&&$.jsxs($.Fragment,{children:[$.jsxs("div",{className:"arrival",children:[$.jsxs("div",{className:"label",children:["Send ",jn[e].notes.length," ",e===4?"wave":"waves"," to the shrine"]}),$.jsx("h2",{children:jn[e].name}),e>0&&$.jsx("div",{className:"mt-2 text-sm",children:e===1?"New lamp · Lyre unlocked":"Companion lamp joined"})]},e),$.jsxs("div",{id:"gauge","aria-hidden":!0,children:[$.jsx("div",{className:"arc"}),$.jsxs("div",{className:"rail",children:[$.jsx("i",{}),$.jsx("b",{})]})]}),$.jsxs("div",{className:"message",children:[!!(s&1)&&$.jsx("div",{className:"lyre-hint",children:"Lyre · Sweep sideways or use ← → while in harmony"}),$.jsx("span",{id:"hint",role:"status"})]})]}),r==="choir"&&$.jsxs("div",{className:"ending text-center",children:[$.jsx("h2",{children:"The Choir Awakes"}),$.jsx("button",{className:"action label",onClick:()=>{Ut({phase:"explore"}),document.querySelector("canvas")?.focus()},children:"Explore"})]}),r==="explore"&&$.jsxs("div",{className:"message",id:"explore-guide",children:[$.jsx("span",{children:"Explore · WASD to fly · Q / E for height · Shift to boost"}),$.jsx("span",{children:"Edge of The Quiet · Turn toward the choir"})]})]})}var xp=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(r),s,a=WebAssembly.instantiate(i,{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function o(p){for(var b=new Uint8Array(p.length),S=0;S<p.length;++S){var v=p.charCodeAt(S);b[S]=v>96?v-97:v>64?v-39:v+4}for(var w=0,S=0;S<p.length;++S)b[w++]=b[S]<60?n[b[S]]:(b[S]-60)*64+b[++S];return b.buffer.slice(0,w)}function l(p,b,S,v,w,M,T){var x=p.exports.sbrk,E=v+3&-4,R=x(E*w),P=x(M.length),D=new Uint8Array(p.exports.memory.buffer);D.set(M,P);var z=b(R,v,w,P,M.length);if(z==0&&T&&T(R,E,w),S.set(D.subarray(R,R+v*w)),x(R-x(0)),z!=0)throw new Error("Malformed buffer data: "+z)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],u=0;function d(p){var b={object:new Worker(p),pending:0,requests:{}};return b.object.onmessage=function(S){var v=S.data;b.pending-=v.count,b.requests[v.id][v.action](v.value),delete b.requests[v.id]},b}function g(p){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),S=new Blob([b],{type:"text/javascript"}),v=URL.createObjectURL(S),w=f.length;w<p;++w)f[w]=d(v);for(var w=p;w<f.length;++w)f[w].object.postMessage({});f.length=p,URL.revokeObjectURL(v)}function _(p,b,S,v,w){for(var M=f[0],T=1;T<f.length;++T)f[T].pending<M.pending&&(M=f[T]);return new Promise(function(x,E){var R=new Uint8Array(S),P=++u;M.pending+=p,M.requests[P]={resolve:x,reject:E},M.object.postMessage({id:P,count:p,size:b,source:R,mode:v,filter:w},[R.buffer])})}function m(p){var b=p.data;self.ready.then(function(S){if(!b.id)return self.close();try{var v=new Uint8Array(b.count*b.size);l(S,S.exports[b.mode],v,b.count,b.size,b.source,S.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:v},[v.buffer])}catch(w){self.postMessage({id:b.id,count:b.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,b,S,v,w){l(s,s.exports.meshopt_decodeVertexBuffer,p,b,S,v,s.exports[c[w]])},decodeIndexBuffer:function(p,b,S,v){l(s,s.exports.meshopt_decodeIndexBuffer,p,b,S,v)},decodeIndexSequence:function(p,b,S,v){l(s,s.exports.meshopt_decodeIndexSequence,p,b,S,v)},decodeGltfBuffer:function(p,b,S,v,w,M){l(s,s.exports[h[w]],p,b,S,v,s.exports[c[M]])},decodeGltfBufferAsync:function(p,b,S,v,w){return f.length>0?_(p,b,S,h[v],c[w]):a.then(function(){var M=new Uint8Array(p*b);return l(s,s.exports[h[v]],M,p,b,S,s.exports[c[w]]),M})}}})(),kM=`uniform float time,wake;
varying vec3 vNormal,vView,vWorld;
void main(){
 vec4 p=instanceMatrix*vec4(position,1.);
 float id=float(gl_InstanceID);
 p.y+=sin(time*.8+id)*(.05+.17*wake)+wake*.48;
 p.x*=1.+.15*wake+.02*sin(time);
 vec4 world=modelMatrix*p;
 vWorld=world.xyz;vView=cameraPosition-world.xyz;
 vNormal=mat3(modelMatrix)*transpose(inverse(mat3(instanceMatrix)))*normal;
 gl_Position=projectionMatrix*viewMatrix*world;
}`,BM=`uniform vec3 stone,light,source;
uniform float time,wake,radius;
varying vec3 vNormal,vView,vWorld;
void main(){
 vec3 n=normalize(vNormal);
 float rim=pow(1.-abs(dot(n,normalize(vView))),3.);
 float wave=exp(-abs(distance(source,vWorld)-radius)*.9);
 vec3 oil=.55+.45*cos(5.*rim+vWorld.y+vec3(0.,2.,4.)+time*.2);
 vec3 key=normalize(vec3(-.56,.78,.3));
 float metallic=pow(max(0.,dot(n,normalize(key+normalize(vView)))),18.);
 float veins=pow(.5+.5*sin(vWorld.y*8.-time*1.4+vWorld.x*1.2),8.);
 vec3 color=stone*(.55+.45*n.y)+oil*.12*rim+light*(.055+.47*wake+wave*2.)*(rim+.2+.12*n.y);
 color+=light*(.52*metallic+veins*rim*(.19+.65*wake));
 color+=vec3(.13,.18,.26)*max(0.,dot(key,n))*.65;
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
}`,zM=`varying vec2 vUv;
uniform vec3 tint;
uniform float time,wake;
float line(float d,float px){return 1.-smoothstep(.0,px*1.4,abs(d));}
void main(){
 vec2 p=(vUv-.5)*2.;
 float r=length(p),px=max(.0009,fwidth(r));
 float a=atan(p.y,p.x)+time*.045;
 float ticks=abs(fract(a*15.2789)-.5);
 float teeth=smoothstep(.42,.5,ticks)*(1.-smoothstep(.005,.047,abs(r-.681)));
 float petals=.585+.077*cos(12.*a);
 float ink=line(r-.428,px)+line(r-.445,px)*.5+line(r-.71,px)
    +.44*line(r-.73,px)+.32*line(r-.82,px)+teeth;
 ink+=line(r-petals,px)*.44+line(r-1.17+petals,px)*.44;
 float spokes=pow(max(0.,cos(a*24.)),26.)*exp(-abs(r-.708)*12.);
 float mist=.23*exp(-abs(r-.48)*5.)+.18*exp(-abs(r-.71)*16.);
 gl_FragColor=vec4(tint*(.56+wake*.75),ink+spokes*.8+mist);
}`;const yc=958;async function Sp(r){const[e]=await Promise.all([fetch(`./${r}.meshopt`),xp.ready]);if(!e.ok)throw Error("Could not load sculpture");const t=new Int16Array(yc*6);return xp.decodeVertexBuffer(new Uint8Array(t.buffer),yc,12,new Uint8Array(await e.arrayBuffer())),Float32Array.from(t,n=>n/512)}class yp extends pi{uniforms;heart;constructor(e,t){super();const n=jn[e];this.uniforms={stone:{value:new ke(n.stone)},light:{value:new ke(n.light)},wake:{value:0},time:{value:0},source:{value:new N},radius:{value:-99}};const i=new Ho(new Sr,new Xt({uniforms:this.uniforms,vertexShader:kM,fragmentShader:BM}),yc),s=new jt;for(let h=0;h<yc;h++){const f=h*6;s.position.fromArray(t,f),s.scale.set(t[f+3],t[f+4],t[f+3]),s.rotation.z=t[f+5],s.updateMatrix(),i.setMatrixAt(h,s.matrix)}this.add(i);const a=new xi({color:new ke(n.light).multiplyScalar(1.45)}),o=new vt(new ns(9.4,9.4),new Xt({uniforms:{time:this.uniforms.time,wake:this.uniforms.wake,tint:this.uniforms.light},transparent:!0,depthWrite:!1,blending:e===4?Xr:es,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:zM}));o.position.set(0,5.5,-1.35),this.add(o);const l=new Ho(new Sr,a,108);for(let h=0;h<108;h++){const f=h*Math.PI/54;s.position.set(-Math.sin(f)*2.64,5.5+2.64*Math.cos(f),-1),s.rotation.z=f,s.scale.set(.018,h%6?.18:.6,.018),s.updateMatrix(),l.setMatrixAt(h,s.matrix)}this.add(l),this.heart=Ua(n.light,2.5),this.heart.position.set(0,3.45,1.6);const c=new vt(new Sr(.165),a);c.position.copy(this.heart.position),c.scale.y=2.45,this.add(this.heart,c)}update(e,t){this.position.y=.1*Math.sin(e),this.uniforms.time.value=e,this.uniforms.wake.value=t,this.heart.scale.setScalar(2+4*t+.4*Math.sin(2*e))}}function Sn(r,e,t=0){const n=r.createGain();return n.gain.value=t,n.connect(e),n}function Wt(r,e,t,n=.08){r.setTargetAtTime(e,t,n)}class Ia{constructor(e,t,n){this.ctx=e,this.source=e.createOscillator(),this.source.type="sawtooth",this.source.frequency.value=n,this.vibrato=e.createOscillator(),this.vibrato.frequency.value=4.3+Math.random()*1.15;const i=e.createGain();i.gain.value=4+Math.random()*4,this.vibrato.connect(i).connect(this.source.detune),this.vibrato.start(),this.out=Sn(e,t);const s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=530,this.source.connect(s).connect(Sn(e,this.out,.23));for(const[a,o,l]of[[620,4,1],[1080,6,.5],[2470,11,.24]]){const c=e.createBiquadFilter();c.type="bandpass",c.frequency.value=a,c.Q.value=o,this.bands.push(c),this.source.connect(c).connect(Sn(e,this.out,l))}this.source.start()}ctx;source;out;vibrato;bands=[];vowel(e,t=this.ctx.currentTime){const n=[340+e*450,790+e*390,2230+e*370];this.bands.forEach((i,s)=>Wt(i.frequency,n[s],t,.65))}sing(e,t){const n=this.ctx.currentTime;Wt(this.source.frequency,e,n,.045),Wt(this.out.gain,t,n,.13)}dispose(){this.source.stop(),this.vibrato.stop(),this.out.disconnect()}}function Mp(r,e,t,n,i,s){const a=r.createStereoPanner();a.pan.value=i,a.connect(e),(s?[1,.46,.26,.14,.08]:[1,.35,.14,.046]).forEach((l,c)=>{const h=n+(s?1.85:3.9)/(1+c*.56),f=r.createOscillator(),u=Sn(r,a),d=t*(c+1)*(1+28e-5*c*c);f.frequency.setValueAtTime(d*1.004,n),f.frequency.exponentialRampToValueAtTime(d,n+.036),u.gain.setValueAtTime(0,n),u.gain.linearRampToValueAtTime(.046*l,n+(s?.006:.013)),u.gain.exponentialRampToValueAtTime(1e-5,h),f.connect(u),f.start(n),f.stop(h+.01)})}class GM{constructor(e,t){this.ctx=e,this.output=Sn(e,t),this.swell=e.createBiquadFilter(),this.swell.type="lowpass",this.swell.frequency.value=470,this.swell.connect(this.output);const n=e.createPeriodicWave(new Float32Array(7),new Float32Array([0,1,.18,.24,.055,.036,.02])),i=e.createPeriodicWave(new Float32Array(9),new Float32Array([0,1,.54,.29,.19,.09,.05,.024,.018]));for(const[l,c]of[.25,.5,.75,1,1.501,2].entries()){const h=e.createOscillator();h.setPeriodicWave(l===1||l===3?i:n),h.frequency.value=293.6648*c;const f=e.createStereoPanner();f.pan.value=[0,-.25,.37,-.43,.62,-.6][l],f.connect(this.swell);const u=Sn(e,f);h.connect(u),h.start(),this.ranks.push({osc:h,level:u,ratio:c})}const s=e.createBuffer(1,e.sampleRate*2,e.sampleRate),a=s.getChannelData(0);for(let l=0;l<a.length;l++)a[l]=Math.random()*2-1;this.wind=e.createBufferSource(),this.wind.buffer=s,this.wind.loop=!0;const o=e.createBiquadFilter();o.type="bandpass",o.frequency.value=940,o.Q.value=1.8,this.wind.connect(o).connect(Sn(e,this.swell,.004)),this.wind.start()}ctx;ranks=[];swell;wind;output;last=0;play(e,t,n,i){const s=this.ctx.currentTime,a=i?.55:t;Wt(this.output.gain,.48+.14*n,s,.32),Wt(this.swell.frequency,420+2350*a,s,.29),this.ranks.forEach(({osc:o,level:l,ratio:c},h)=>{e!==this.last&&Wt(o.frequency,e*c,s,.052);const f=Math.min(1,Math.max(0,(a-.125*h)*3.2));Wt(l.gain,[.095,.085,.053,.041,.026,.016][h]*f,s,.19+h*.032)}),this.last=e}rest(){Wt(this.output.gain,0,this.ctx.currentTime,.32)}dispose(){this.ranks.forEach(e=>e.osc.stop()),this.wind.stop(),this.output.disconnect()}}const mi=60/96,Gu=r=>293.6648*2**(r*7/12);function Ma(r,e=1){const t=mi/e;return Math.ceil((r+.025)/t)*t}function VM(r){return[-2,0,5].includes(Math.round(r*7))?5/4:6/5}class HM{constructor(e,t,n){this.ctx=e,this.mix=t,this.guide=new Ia(e,n,293.6648),this.organ=new GM(e,t),this.guide.vowel(.35),this.voices=[-.65,.25,.68].map(i=>{const s=e.createStereoPanner();return s.pan.value=i,s.connect(t),new Ia(e,s,220)})}ctx;mix;voices;guide;previousLock=!1;next=0;step=0;colour=.5;lockedAt=0;lastVowel=-1;string=-1;pluckedAt=-1;organ;update(e,t,n,i,s){const a=this.ctx.currentTime,o=n&&e.resonant,l=Gu(e.target);if(o||s?this.organ.play(l,e.energy,e.beat,s):(this.previousLock||!n)&&this.organ.rest(),this.guide.sing(l,n&&!e.complete&&!o&&!e.flight&&(e.realm.notes.length>1||e.held>0)?(.015+.067*e.beat**3)*(1-.45*e.charge):0),o&&!this.previousLock&&(this.lockedAt=a,this.step=0,this.next=Ma(a,2)),this.previousLock=o,!o){this.string=-1,this.voices.forEach(u=>Wt(u.out.gain,0,a,.18));return}this.colour=(t+1)*.5;const c=[.5,.75,VM(e.target)];if(i){const u=Math.min(4,Math.floor(this.colour*5));u!==this.string&&a-this.pluckedAt>.085&&(this.string=u,this.pluckedAt=a,Mp(this.ctx,this.mix,l*[.75,1,c[2],1.5,2][u],a+.01,(u-2)*.36,!0))}const h=a-this.lockedAt,f=Math.abs(this.lastVowel-this.colour)>.025;if(this.voices.forEach((u,d)=>{const g=Math.min(1,Math.max(0,(h-d*.21)/.48)),_=[.95-.55*this.colour,.73,.23+.64*this.colour][d];u.sing(l*c[d],g*_*(.057+e.beat*.013)),f&&u.vowel(.08+this.colour*.88)}),f&&(this.lastVowel=this.colour),this.next<a&&(this.next=Ma(a,2)),a+.12>=this.next){const u=[1,1.5,2,c[2],1.5,.75,c[2],2][this.step++%8];this.tone(l*u,this.next,.023,this.colour),this.next+=mi*(this.colour>.72?.5:this.colour<.28?2:1)}}release(e,t,n){this.silence();const i=Ma(this.ctx.currentTime,2);if(n){const o=[.5,.75,1,1.5,2,3];this.colour<.5&&o.reverse(),o.forEach((l,c)=>Mp(this.ctx,this.mix,e*l,i+c*mi/8,(c-2.5)*.27,!1));return}const s=this.colour<.5?[1,.75,.5,1]:[1,1.5,2,3],a=Math.min(4,1+Math.floor(t/mi));for(let o=0;o<a;o++)this.tone(e*s[o],i+o*mi/2,.047/(1+o*.5),this.colour)}tone(e,t,n,i){const s=this.ctx,a=s.createOscillator(),o=s.createOscillator(),l=s.createGain(),c=Sn(s,this.mix),h=s.createStereoPanner();h.pan.value=i*1.5-.75,a.frequency.value=e,o.frequency.value=e*(i>.6?3.003:2),l.gain.setValueAtTime(e*(.02+i**2*.85),t),l.gain.exponentialRampToValueAtTime(.01,t+.54),o.connect(l).connect(a.frequency),a.connect(h).connect(c),c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(n,t+.1-.085*i),c.gain.exponentialRampToValueAtTime(1e-5,t+2.4);for(const f of[a,o])f.start(t),f.stop(t+2.41)}silence(){this.previousLock=!1,this.organ.rest();for(const e of[this.guide,...this.voices])Wt(e.out.gain,0,this.ctx.currentTime,.12)}dispose(){this.organ.dispose(),this.guide.dispose(),this.voices.forEach(e=>e.dispose())}}class WM{constructor(e){this.realm=e}realm;step=0;charge=0;resonant=!1;beat=0;value=0;held=0;blend=0;flight=0;energy=0;lockTime=0;get powered(){return this.energy>=1}get sounding(){return this.resonant?this.target:this.value}get target(){return(this.realm.notes[this.step]??0)/7}get complete(){return this.step>=this.realm.notes.length}update(e,t,n,i){if(this.beat=.5+.5*Math.cos(e*Math.PI/mi),this.blend+=(Number(this.resonant&&n)-this.blend)*(1-Math.exp(-6*t)),this.value=i,!n||this.flight>0){this.held=this.charge=0,this.resonant=!1,this.energy=0;return}this.held+=t,this.charge=Math.min(1,this.held/Ft.chargeTime),Math.abs(i-this.target)>Ft.pitchTolerance*(this.resonant?1.12:1)?this.resonant=!1:!this.resonant&&this.charge>=.75&&this.beat>.45&&(this.resonant=!0,this.lockTime=e),this.energy=this.resonant?Math.min(1,(e-this.lockTime)/(mi*2)):0}release(){const e=this.resonant&&!this.complete&&!this.flight;return e&&(this.flight=mi),this.resonant=!1,this.energy=0,this.held=this.charge=0,e}advanceWave(e){return this.flight<=0||(this.flight=Math.max(0,this.flight-e),this.flight>0)?!1:(this.step++,!0)}}var qM=`varying vec2 vUv;
uniform float life;
uniform vec3 light;
void main(){
 float d=length(vUv-.5)*2.;
 float a=exp(-180.*abs(d-.92))+.38*exp(-30.*abs(d-.91))+.32*exp(-200.*abs(d-.78));
 gl_FragColor=vec4(light*2.,a*(1.-life));
}`,jM=`uniform float time,accord;
varying vec3 world;
void main(){
 vec2 p=world.xz;
 float dist=length(world-cameraPosition);
 vec3 view=normalize(cameraPosition-world);
 float fresnel=pow(1.-abs(view.y),3.);
 float r=sin(p.y*27.+3.*sin(p.x*12.+time)+time)*sin(p.y*53.+p.x*8.-time);
 float x=p.x+r*.19;
 float candle=exp(-abs(abs(x)-5.)*2.4)*(.58+.42*cos(p.y*1.3))*(.45+.55*r);
 float path=exp(-abs(x)*1.35)*(.6+.4*r);
 vec2 seam=abs(fract(p*vec2(.53,.36))-.5);
 vec3 c=mix(vec3(.002,.004,.009),vec3(.023,.041,.09),fresnel);
 c*=.66+.34*smoothstep(0.,.022,min(seam.x,seam.y));
 c+=vec3(1.,.43,.09)*(candle*.35+path*(.042+.22*accord))*fresnel;
 c+=vec3(.065,.044,.018)*exp(-90.*abs(abs(p.x)-2.82));
 c=mix(c,vec3(.035,.059,.12),smoothstep(8.,55.,dist));
 gl_FragColor=vec4(c,1.);
}`;class il extends vt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const n=this,i=t.color!==void 0?new ke(t.color):new ke(8355711),s=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||il.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new kr,f=new N,u=new N,d=new N,g=new gt,_=new N(0,0,-1),m=new kt,p=new N,b=new N,S=new kt,v=new gt,w=new bi(s,a,{samples:c,type:qi}),M=new Xt({name:l.name!==void 0?l.name:"unspecified",uniforms:Wm.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});M.uniforms.tDiffuse.value=w.texture,M.uniforms.color.value=i,M.uniforms.textureMatrix.value=v,this.material=M,this.onBeforeRender=function(T,x,E){const R=this._getReflectionCamera(E);if(u.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(E.matrixWorld),g.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),p.subVectors(u,d),p.dot(f)>0===!0&&this.forceUpdate===!1)return;p.reflect(f).negate(),p.add(u),g.extractRotation(E.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(d),b.subVectors(u,_),b.reflect(f).negate(),b.add(u),R.position.copy(p),R.up.set(0,1,0),R.up.applyMatrix4(g),R.up.reflect(f),R.lookAt(b),R.far=E.far,R.updateMatrixWorld(),R.projectionMatrix.copy(E.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(R.projectionMatrix),v.multiply(R.matrixWorldInverse),v.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(f,u),h.applyMatrix4(R.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const D=R.projectionMatrix;R.isOrthographicCamera?(S.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],S.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],S.z=-E.far,S.w=1):(S.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],S.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],S.z=-1,S.w=(1+D.elements[10])/D.elements[14]),m.multiplyScalar(2/m.dot(S)),D.elements[2]=m.x,D.elements[6]=m.y,R.isOrthographicCamera?(D.elements[10]=m.z-o,D.elements[14]=m.w-1):(D.elements[10]=m.z+1-o,D.elements[14]=m.w),n.visible=!1;const z=T.getRenderTarget(),k=T.xr.enabled,F=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(w),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(x,R),T.xr.enabled=k,T.shadowMap.autoUpdate=F,T.setRenderTarget(z);const O=E.viewport;O!==void 0&&T.state.viewport(O),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()},this._getReflectionCamera=function(T){let x=this._reflectionCameras.get(T);return x===void 0&&(x=T.clone(),this._reflectionCameras.set(T,x)),x}}}il.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Qn(r,e,t,n){const i=new Ho(e,t,n.length),s=new jt;return n.forEach(([a,o,l,c,h,f,u=0,d=0,g=0],_)=>{s.position.set(a,o,l),s.scale.set(c,h,f),s.rotation.set(g,d,u),s.updateMatrix(),i.setMatrixAt(_,s.matrix)}),r.add(i),i}function XM(r){const e=new il(new ns(170,170),{color:6587807,textureWidth:768,textureHeight:512,clipBias:.001});e.rotation.x=-Math.PI/2,e.position.y=-.73,e.material.uniforms.clock={value:0},e.material.fragmentShader=`uniform float clock;
`+e.material.fragmentShader.replace("texture2DProj( tDiffuse, vUv )","texture2DProj(tDiffuse,vUv+vec4(.025*sin(vUv.y*113.+clock),.035*cos(vUv.x*6.+vUv.y*32.+clock),0.,0.))"),r.add(e);const t=[];for(let i=0;i<38;i++){const s=(i%2?1:-1)*(7+Math.random()*22),a=Math.random()*10,o=30-i*1.6;for(let l=0;l<18;l++)t.push([s+Math.sin(l)*2,a+Math.cos(l*3)*.55,o+Math.cos(l)*2,.66,.8+Math.random()*3,.62,.26*Math.sin(l),l])}const n=Qn(r,new Sr,new Vs({metalness:.26,roughness:.21,transparent:!0,opacity:.88}),t);return t.forEach((i,s)=>n.setColorAt(s,new ke().setHSL(.44+.5*Math.random(),.8,.53))),e}function YM(r){const e=[];function t(n,i,s,a,o,l){const c=-Math.sin(o)*a,h=Math.cos(o)*a;if(e.push([n+c/2,i+h/2,s,a*.074,a*1.07,a*.07,o]),l>0)for(const f of[-1,1])t(n+c,i+h,s+Math.random()*.36,a*(.59+Math.random()*.24),o*.77+f*(.18+Math.random()*.7),l-1)}for(let n=0;n<62;n++){const i=(n%2?1:-1)*(6+Math.random()*16);t(i,-1,33-n,3+Math.random()*5,Math.sin(n)*.23,5)}t(0,-1,-9,8,0,7),Qn(r,new Si(.62,1.36,1,6),new Vs({color:"#e6e3cb"}),e)}function KM(r){const e=new vt(new nl(5,64,32),new xi({color:new ke(2.4,.94,.25)}));e.position.set(0,5,-6);const t=Ua("#ff8920",33);t.position.copy(e.position),r.add(e,t);const n=[],i=[];for(const a of[-1,1])for(let o=0;o<36;o++){const l=o*.64;i.push([a*(6+l*.59),1,-6-o*.48,.43,10+Math.sin(l)*6,.43]);for(const c of[-.28,.58,1.4])n.push([a*(1.6+l),3.4+l*c+Math.sin(l*.3)*.42,-o*.09,.46,.26,.28,a*Math.atan(c),0,o%2*1.42])}const s=new Vs({color:"#713317",metalness:.48,roughness:.38});Qn(r,new Gs(1,.22,6,16),s,n),Qn(r,new Si(1,1,1,8),s,i)}function JM(r){const e=[];for(let t=0;t<12;t++){for(const n of[-1,1])e.push([n*(4+t*.6),5,-3-t*2,.12,12,.2]);e.push([0,11,-3-t*2,8+t*1.2,.12,.2])}Qn(r,new zs,new xi({color:"#c6ac81"}),e)}const Vu=10,ga=23,$M=3.9,ds=new N;function ZM(r,e){const t=ga-$M;ds.set(r.x,0,r.z-Vu);const n=ds.length();return n>t&&(ds.normalize(),r.x=ds.x*t,r.z=Vu+ds.z*t,e.addScaledVector(ds,-Math.max(0,e.dot(ds)))),(r.y<1.65||r.y>9.4)&&(r.y=Zt.clamp(r.y,1.65,9.4),e.y=0),Math.max(Zt.smoothstep(n,t-4,t),1-Zt.smoothstep(r.y,1.65,2.45),Zt.smoothstep(r.y,8.4,9.4))}class QM extends pi{metal=new Vs({color:"#bb955b",roughness:.38,metalness:.24,emissive:"#f5b756"});rim=new xi({color:"#ad7734",transparent:!0});constructor(){super(),this.position.z=Vu;const e=[],t=[];for(let n=0;n<160;n++){const i=n*Math.PI/80,s=Math.sin(i)*ga,a=Math.cos(i)*ga,o=2.7+5.5*Math.pow(Math.cos(8*i),4);e.push([s,o*.5-1,a,.16,o,.16]),t.push([s,o-1,a,.21,.12,.21],[s,.26,a,.2,.2,.2])}Qn(this,new Si(1,1,1,12,1,!0),this.metal,e),Qn(this,new Si(1,1,1,12),this.rim,t);for(const[n,i,s]of[[ga,.25,.065],[ga,12,.06],[ga,12.25,.018],[22,-.86,.075],[18,-.86,.035],[12,-.86,.028],[6,-.86,.04]]){const a=new vt(new Gs(n,s,6,192),this.rim);a.rotation.x=Math.PI/2,a.position.y=i,this.add(a)}}update(e,t,n){this.rim.opacity=.56+t*.44,this.metal.emissiveIntensity=.02+e*(.35+.15*n)+.12*t,this.metal.color.setRGB(.48+e*.38,.29+e*.16,.095)}}function wp(r){const e=[],t=[],n=[];for(let a=0;a<12;a++)for(const o of[-1,1]){const l=o*(7+Math.sin(a)),c=32-a*5,h=a%4===1?4:13;e.push([l,h/2,c,.8,h,.8],[l,.7,c,1.28,1.4,1.28]);for(let f=0;f<10;f++){const u=f*Math.PI/5;e.push([l+Math.sin(u)*.86,h/2,c+Math.cos(u)*.86,.14,h,.14])}for(const f of[1.4,1.6,h-1,h-.7,h])e.push([l,f,c,1.12,.15,1.12]);for(let f=0;f<8;f++){const u=(f+.5)/8;h>5&&t.push([l*(1-u*u),h+8*u,c,.52,1.45+1.2*u,.84,Math.atan(l*u/4)]),n.push([l-o*(1.4+Math.random()),Math.random()*.65,c+Math.random()*2,.034,.16,.034])}}const i=new Vs({color:"#243049",roughness:.55});Qn(r,new Si(1,1,1,10),i,e),Qn(r,new zs,i,t),Qn(r,new Sr,new xi({color:new ke(4,1.3,.2)}),n);const s=Array.from({length:10},(a,o)=>[0,-o*.093,-1,3.6+o*.44,.12,3.6+o*.44]);Qn(r,new Si(1,1,1,16),i,s)}function e1(r){const e=Ft.particles,t=Float32Array.from({length:e*3},(i,s)=>(Math.random()-.5)*[43,21,56][s%3]),n=new en;return n.setAttribute("position",new vi(t,3)),new zc(n,new Xt({transparent:!0,depthWrite:!1,blending:r===4?Xr:es,uniforms:{time:{value:0},kind:{value:r},light:{value:new ke(jn[r].light)}},vertexShader:`uniform float time,kind;varying float life;
    void main(){
      vec3 p=position;
      p.x+=sin(time*.55+p.z+p.y)*.75;
      p.y=mod(p.y+time*(kind==4.?-.32:.5),21.)-2.;
      p.z+=11.;
      vec4 v=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*v;
      life=(.62+.38*sin(time*2.+p.z))*smoothstep(0.,3.,-v.z);
      gl_PointSize=clamp((kind==2.?125.:37.)/max(1.,-v.z),1.,14.);
    }`,fragmentShader:`varying float life;uniform vec3 light;uniform float kind,time;
    void main(){
      vec2 p=gl_PointCoord-.5;
      float d=length(p);
      if(kind==2.)d=length(vec2((abs(p.x)-.18)*1.42,p.y+abs(p.x)*.74))*1.58;
      if(kind==1.)d=abs(p.x)*2.+abs(p.y);
      if(kind==3.)d=length(p*vec2(3.,1.));
      gl_FragColor=vec4(light*1.8,life*(1.-smoothstep(.05,.5,d)));
    }`}))}class Fh extends pi{constructor(e,t){super(),this.index=e;const n=jn[e];this.god=new yp(e,t),this.pitch=new WM(n),this.motes=e1(e),e===0&&wp(this),e===1&&(this.water=XM(this)),e===2&&YM(this),e===3&&KM(this),e===4&&(JM(this),this.sanctuary=new QM,this.add(this.sanctuary));const i=new xb(n.light,2.1);i.position.set(-3,6,-4),this.add(this.god,this.motes,this.wave,i,new qm(n.haze,2958400,1.5));const s=new vt(new ns(150,150),e===0?new Xt({uniforms:{time:this.motes.material.uniforms.time,accord:this.accord},vertexShader:"varying vec3 world;void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}",fragmentShader:jM}):new Vs({color:n.stone,emissive:e===4?"#eeeae0":"#000000"}));s.rotation.x=-Math.PI/2,s.position.y=e===0?-.12:-1,this.add(s);for(let a=0;a<n.notes.length;a++){const o=new vt(new Gs(.66+a*.17,.016,6,96),new xi({color:n.light,transparent:!0}));this.shrine.add(o)}this.shrine.position.set(0,3.45,1.8),this.ripple=new vt(new ns(2,2),new Xt({uniforms:{light:{value:new ke(n.light)},life:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:qM,transparent:!0,depthWrite:!1,blending:es})),this.add(this.shrine,this.ripple)}index;god;motes;pitch;ripple;shrine=new pi;wave=new Ym(16758362,0,24);age=10;strength=0;water;singers=[];finale=0;sanctuary;accord={value:0};delivering=!1;gather(e){if(this.singers.length)return;for(const n of[0,1,2,3]){const i=e.get(n);if(!i)continue;const s=new yp(n,i),a=[-11,-5.5,5.5,11][n];s.position.set(a,0,-Math.abs(a)*.33),s.rotation.y=-a*.035,this.add(s),this.singers.push(s)}const t=new pi;wp(t),t.scale.x=2.65,this.add(t),this.shrine.visible=!1}sing(e){return this.age=0,this.strength=this.pitch.charge,this.god.uniforms.source.value.copy(e),this.delivering=this.pitch.release(),this.delivering}update(e,t){const n=this.pitch;this.accord.value=n.blend*(.68+.32*n.beat),this.water&&(this.water.material.uniforms.clock.value=e),this.singers.length&&(this.finale+=t,this.singers.forEach((l,c)=>{const h=Zt.smoothstep(this.finale,c*.72,c*.72+2.6);l.scale.setScalar(h*.59),l.update(e+c,h)})),this.god.update(e,n.step/n.realm.notes.length+n.charge*.12+this.accord.value*.36),this.god.heart.scale.multiplyScalar(1+.18*n.beat+.25*n.blend),this.motes.material.uniforms.time.value=e,this.shrine.children.forEach((l,c)=>{const h=l;h.rotation.set(.63*Math.sin(e+c),Math.cos(e*.8+c)*.8,e*.4),h.position.set(.24*Math.sin(e+c),.16*Math.cos(e+c),0),h.material.opacity=c<n.step?1:c===n.step?.55+n.beat*.45:.22,h.scale.setScalar(1+n.beat*.18)}),this.age+=t;const i=this.god.uniforms.source.value,s=Math.min(1,this.age/1.4),a=this.delivering?1-n.flight/mi:s,o=this.delivering?i.distanceTo(this.shrine.position)*a:s*(6+this.strength*42);this.god.uniforms.radius.value=s<1?o:-99,this.ripple.visible=s<1,this.ripple.material.uniforms.life.value=s,this.ripple.scale.setScalar(.1+(this.delivering?1.6*a+Math.max(0,this.age-mi)*6:o*.35)),this.ripple.position.copy(i),this.delivering?this.ripple.position.lerp(this.shrine.position,a):this.ripple.position.z-=o,this.wave.position.copy(this.ripple.position),this.wave.intensity=180*(1-s)}}const t1=new Gc(-1,1,1,-1,0,1);class n1 extends en{constructor(){super(),this.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Et([0,2,0,0,2,0],2))}}const i1=new n1;class Ep{constructor(e){this._mesh=new vt(i1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,t1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const r1=0,s1=0,a1=0,o1=2,l1=0,c1=0,h1=2,u1=1,f1=64,d1=0;function p1(){return{vkFormat:d1,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:r1,levels:[],dataFormatDescriptor:[{vendorId:a1,descriptorType:s1,versionNumber:o1,colorModel:l1,colorPrimaries:u1,transferFunction:h1,flags:c1,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null}}class so{constructor(e,t,n,i){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=i,this._offset=0}_nextUint8(){const e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){const e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){const e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){const e=this._dataView.getUint32(this._offset,this._littleEndian),t=this._dataView.getUint32(this._offset+4,this._littleEndian),n=e+2**32*t;return this._offset+=8,n}_nextInt32(){const e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){const t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){const n=this._offset;let i=0;for(;this._dataView.getUint8(this._offset)!==t&&i<e;)i++,this._offset++;return i<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,i)}}const kn=[171,75,84,88,32,50,48,187,13,10,26,10];function Tp(r){return new TextDecoder().decode(r)}function m1(r){const e=new Uint8Array(r.buffer,r.byteOffset,kn.length);if(e[0]!==kn[0]||e[1]!==kn[1]||e[2]!==kn[2]||e[3]!==kn[3]||e[4]!==kn[4]||e[5]!==kn[5]||e[6]!==kn[6]||e[7]!==kn[7]||e[8]!==kn[8]||e[9]!==kn[9]||e[10]!==kn[10]||e[11]!==kn[11])throw new Error("Missing KTX 2.0 identifier.");const t=p1(),n=17*Uint32Array.BYTES_PER_ELEMENT,i=new so(r,kn.length,n,!0);t.vkFormat=i._nextUint32(),t.typeSize=i._nextUint32(),t.pixelWidth=i._nextUint32(),t.pixelHeight=i._nextUint32(),t.pixelDepth=i._nextUint32(),t.layerCount=i._nextUint32(),t.faceCount=i._nextUint32(),t.levelCount=i._nextUint32(),t.supercompressionScheme=i._nextUint32();const s=i._nextUint32(),a=i._nextUint32(),o=i._nextUint32(),l=i._nextUint32(),c=i._nextUint64(),h=i._nextUint64(),f=Math.max(t.levelCount,1)*3*8,u=new so(r,kn.length+n,f,!0);for(let be=0,xe=Math.max(t.levelCount,1);be<xe;be++)t.levels.push({levelData:new Uint8Array(r.buffer,r.byteOffset+u._nextUint64(),u._nextUint64()),uncompressedByteLength:u._nextUint64()});const d=new so(r,s,a,!0);d._skip(4);const g=d._nextUint16(),_=d._nextUint16(),m=d._nextUint16(),p=d._nextUint16(),b=d._nextUint8(),S=d._nextUint8(),v=d._nextUint8(),w=d._nextUint8(),M=[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],T=[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],E={vendorId:g,descriptorType:_,versionNumber:m,colorModel:b,colorPrimaries:S,transferFunction:v,flags:w,texelBlockDimension:M,bytesPlane:T,samples:[]},D=(p/4-6)/4;for(let be=0;be<D;be++){const xe={bitOffset:d._nextUint16(),bitLength:d._nextUint8(),channelType:d._nextUint8(),samplePosition:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};xe.channelType&f1?(xe.sampleLower=d._nextInt32(),xe.sampleUpper=d._nextInt32()):(xe.sampleLower=d._nextUint32(),xe.sampleUpper=d._nextUint32()),E.samples[be]=xe}t.dataFormatDescriptor.length=0,t.dataFormatDescriptor.push(E);const z=new so(r,o,l,!0);for(;z._offset<l;){const be=z._nextUint32(),xe=z._scan(be),Ke=Tp(xe);if(t.keyValue[Ke]=z._nextUint8Array(be-xe.byteLength-1),Ke.match(/^ktx/i)){const Be=Tp(t.keyValue[Ke]);t.keyValue[Ke]=Be.substring(0,Be.lastIndexOf("\0"))}const Re=be%4?4-be%4:0;z._skip(Re)}if(h<=0)return t;const k=new so(r,c,h,!0),F=k._nextUint16(),O=k._nextUint16(),U=k._nextUint32(),X=k._nextUint32(),J=k._nextUint32(),L=k._nextUint32(),ee=[];for(let be=0,xe=Math.max(t.levelCount,1);be<xe;be++)ee.push({imageFlags:k._nextUint32(),rgbSliceByteOffset:k._nextUint32(),rgbSliceByteLength:k._nextUint32(),alphaSliceByteOffset:k._nextUint32(),alphaSliceByteLength:k._nextUint32()});const he=c+k._offset,Fe=he+U,ve=Fe+X,Pe=ve+J,Y=new Uint8Array(r.buffer,r.byteOffset+he,U),ne=new Uint8Array(r.buffer,r.byteOffset+Fe,X),re=new Uint8Array(r.buffer,r.byteOffset+ve,J),Ce=new Uint8Array(r.buffer,r.byteOffset+Pe,L);return t.globalData={endpointCount:F,selectorCount:O,imageDescs:ee,endpointsData:Y,selectorsData:ne,tablesData:re,extendedData:Ce},t}var g1=`uniform vec3 bands;
uniform float time,quality;
vec3 glass(vec2 p,float count){
 float r=max(.006,length(p));
 float a=atan(p.y,p.x)+.16*sin(time*1.3+r*3.)+.24*log(r);
 float w=6.283185/count;
 float theta=abs(mod(a,w)-w*.5);
 float depth=-log(r)*1.7-time*2.4+bands.x*.32+.15*sin(time*5.0265);
 vec2 tile=vec2(theta/w*1.55,depth);
 tile.y+=.23*sin(theta*count+time)+bands.y*.5*sin(9.*r-time*3.);
 vec3 c=vec3(.008,.002,.025);
 for(int j=0;j<5;j++){
   if(float(j)>quality)break;
   vec2 q=fract(tile)-.5;
   float d=abs(length(q)-.37);
   float line=min(d,abs(abs(q.x)+abs(q.y)-.45));
   vec3 dye=.5+.5*cos(vec3(.4,2.9,4.7)+float(j)*1.2+depth*.49+bands.z*4.+time*.7);
   float intensity=pow(.37,float(j));
   c+=intensity*pow(dye,vec3(3.))*(.017+1.1*exp(-d*13.));
   c+=intensity*vec3(1.,.49,.07)*.00035/(.00023+line*line);
   tile=mat2(1.36,1.17,-1.17,1.36)*tile+.13;
 }
 return c*smoothstep(.006,.15,r)+vec3(1.,.68,.3)*.00034/(r*r);
}
vec3 tunnel(vec2 p){
 float k=clamp(bands.x+bands.z,0.,1.)*3.;
 float n=6.+2.*floor(k);
 return mix(glass(p,n),glass(p,n+2.),smoothstep(.2,.9,fract(k)));
}
vec3 portal(vec2 p,float radius){
 float d=length(p),a=atan(p.y,p.x);
 float x=abs(d-radius), y=abs(d-radius*1.17);
 float ticks=pow(max(0.,cos(a*80.+time*3.)),16.);
 float rays=pow(max(0.,cos(a*12.-time*2.)),22.);
 float ring=.0025/(x+.001)+.001/(y+.002)+ticks*exp(-y*30.)+rays*exp(-x*11.)*.76;
 return vec3(1.,.59,.19)*ring;
}
uniform vec2 lantern,shrine;
uniform vec3 chord;
uniform float lock,beat,flight,still;

vec3 resonance(vec2 p){
  vec2 line=shrine-lantern;
  float span=max(.001,length(line));
  vec2 axis=line/span;
  vec2 local=p-lantern;
  float s=clamp(dot(local,axis)/span,0.,1.);
  float transverse=dot(local,vec2(-axis.y,axis.x));
  float envelope=sin(3.141593*s);
  float motion=time*(1.-still);
  vec3 light=vec3(0.);
  if(lock>0.005 && abs(transverse)<.12 && envelope>0.){
    
    for(int i=-1;i<=1;i++){
      float n=float(i);
      float wave=sin(s*12.566+motion*2.4+n*2.09);
      float path=envelope*(n*(.021+.013*(1.-beat))+.016*wave);
      float distanceToString=abs(transverse-path);
      float fine=exp(-distanceToString*680.);
      float glow=exp(-distanceToString*104.);
      float dash=pow(.5+.5*cos(s*55.-motion*9.+n),6.);
      light+=mix(chord,vec3(1.,.86,.49),.52+n*.29)*lock*envelope
        *((.26+beat*.38+dash)*fine+.13*glow);
    }
  }
  if(flight>0.){
    vec2 q=p-mix(lantern,shrine,flight);
    float r=length(q),fadeIn=sin(flight*3.141593);
    float ring=abs(r-.047*fadeIn);
    float wave=exp(-ring*375.)*.48+exp(-r*70.)*2.8;
    light+=chord*mix(wave,exp(-length(p-shrine)*28.)*.5,still);
  }
  return light;
}

uniform sampler2D base,depthMap,bright,grain;
uniform vec2 resolution,nearFar;
uniform float bloom,speed,trip,halo,flash,fade,focus,quiet;
varying vec2 vUv;
void main(){
 vec2 v=vUv-.5,p=v*vec2(resolution.x/resolution.y,1.);
 vec2 uv=.5+v*(1.+.17*halo);
 float d=texture2D(depthMap,uv).r;
 float distanceZ=nearFar.x*nearFar.y/(nearFar.y-d*(nearFar.y-nearFar.x));
 float coc=smoothstep(focus+4.,focus+38.,distanceZ)*1.4;
 vec3 c=texture2D(base,uv).rgb;
 if(quality>2.&&coc>.01){
   vec2 b=coc/resolution;
   c=(c*2.+texture2D(base,uv+b).rgb+texture2D(base,uv-b).rgb+texture2D(base,uv+vec2(b.x,-b.y)).rgb+texture2D(base,uv+vec2(-b.x,b.y)).rgb)/6.;
 }
 vec3 glow=textureLod(bright,uv,1.).rgb*.74+textureLod(bright,uv,2.6).rgb+textureLod(bright,uv,4.3).rgb*1.8;
 vec2 ray=uv-vec2(.5,.63);
 for(int i=1;i<=8;i++)glow+=textureLod(bright,uv-ray*float(i)*.045,3.).rgb*.052;
 c+=glow*bloom*(1.+speed*1.72);
 if(lock>.005||flight>0.){
   vec3 strings=resonance(p);
   c=mix(c+strings,c*exp(-4.*strings),quiet);
 }
 if(speed>.01){
   vec3 blur=vec3(0.);
   for(int i=0;i<9;i++)blur+=texture2D(base,uv-v*float(i)*.028*speed).rgb;
   c=mix(c,blur/9.+glow,.55*speed);
   c.rb+=vec2(texture2D(base,uv+v*.026*speed).r,texture2D(base,uv-v*.026*speed).b)*.42*speed;
 }
 if(halo>0.)c+=portal(p,.15*halo+.68*pow(halo,8.))*min(halo*5.,1.);
 if(trip>.001)c=mix(c,tunnel(p)+.24*c,trip);
 c*=1.-dot(v,v)*(.87-.7*quiet);
 
 vec3 shoulder=max(c-.55,vec3(0.));
 c=mix(min(c,vec3(.55))+.45*shoulder/(shoulder+.45),c,quiet);
 c=mix(c,vec3(1.),flash);
 c=mix(c,vec3(.001),fade);
 c+=.027*quiet;
 c=pow(max(vec3(0.),c),vec3(1.02));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(texture2D(grain,gl_FragCoord.xy/128.+fract(time*2.*(1.-still))).r-.5)*.019;
}`;const Ap="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";class _1{base;bright;grain=new Ef;extract;composite;uniforms;projection=new N;constructor(e){const t=e.extensions.has("EXT_color_buffer_float")?qi:Jn;this.base=new bi(1,1,{type:t,depthTexture:new Fs(1,1)}),this.bright=new bi(1,1,{type:t,depthBuffer:!1,generateMipmaps:!0,minFilter:zr}),this.uniforms={base:{value:this.base.texture},depthMap:{value:this.base.depthTexture},bright:{value:this.bright.texture},grain:{value:this.grain},resolution:{value:new Ve},bands:{value:new N},time:{value:0},quality:{value:4},bloom:{value:0},speed:{value:0},trip:{value:0},halo:{value:0},flash:{value:0},fade:{value:0},focus:{value:14},quiet:{value:0},lantern:{value:new Ve},shrine:{value:new Ve},chord:{value:new ke},lock:{value:0},beat:{value:0},flight:{value:0},still:{value:0},nearFar:{value:new Ve(.05,180)}},this.extract=new Ep(new Xt({vertexShader:Ap,uniforms:{base:this.uniforms.base},fragmentShader:`varying vec2 vUv;uniform sampler2D base;
      void main(){
        vec2 d=.45/vec2(textureSize(base,0));
        vec3 c=(texture2D(base,vUv+d).rgb+texture2D(base,vUv-d).rgb+
          texture2D(base,vUv+vec2(d.x,-d.y)).rgb+texture2D(base,vUv+vec2(-d.x,d.y)).rgb)*.25;
        gl_FragColor=vec4(min(c,vec3(3.))*smoothstep(.69,1.28,max(max(c.r,c.g),c.b)),1.);
      }`})),this.composite=new Ep(new Xt({vertexShader:Ap,fragmentShader:g1,uniforms:this.uniforms}))}async load(){const{levels:e,pixelWidth:t,pixelHeight:n}=m1(new Uint8Array(await(await fetch("./grain.ktx2")).arrayBuffer()));Object.assign(this.grain,{image:{data:e[0].levelData,width:t,height:n},format:kc,wrapS:ko,wrapT:ko}),this.grain.needsUpdate=!0}resize(e,t,n){const i=n?4:2;this.base.setSize(e,t),this.bright.setSize(Math.ceil(e/i),Math.ceil(t/i)),this.uniforms.resolution.value.set(e,t),this.uniforms.quality.value=n?2:4}link(e,t,n,i,s,a){const o=this.uniforms;if(o.lock.value=s?i.blend:0,o.beat.value=a?.5:i.beat,o.still.value=Number(a),o.flight.value=s&&i.flight?1-i.flight/mi:0,o.chord.value.set(i.realm.light),!s)return;n.updateMatrixWorld();const l=e.getWorldPosition(this.projection).project(n);o.lantern.value.set(l.x*n.aspect*.5,l.y*.5);const c=t.getWorldPosition(this.projection).project(n);o.shrine.value.set(c.x*n.aspect*.5,c.y*.5)}render(e,t,n){this.uniforms.nearFar.value.set(n.near,n.far),this.uniforms.bloom.value=Ft.bloom*(1-this.uniforms.quiet.value),e.setRenderTarget(this.base),e.render(t,n),e.setRenderTarget(this.bright),this.extract.render(e),e.setRenderTarget(null),this.composite.render(e)}dispose(){for(const e of[this.extract,this.composite])e.material.dispose(),e.dispose();this.base.dispose(),this.bright.dispose(),this.grain.dispose()}}function fr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function cg(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var yi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Wo={duration:.5,overwrite:!1,delay:0},Pf,wn,Ot,Ui=1e8,wt=1/Ui,Hu=Math.PI*2,b1=Hu/4,v1=0,hg=Math.sqrt,x1=Math.cos,S1=Math.sin,vn=function(e){return typeof e=="string"},qt=function(e){return typeof e=="function"},wr=function(e){return typeof e=="number"},Df=function(e){return typeof e>"u"},sr=function(e){return typeof e=="object"},ei=function(e){return e!==!1},Lf=function(){return typeof window<"u"},Il=function(e){return qt(e)||vn(e)},ug=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Nn=Array.isArray,y1=/random\([^)]+\)/g,M1=/,\s*/g,Rp=/(?:-?\.?\d|\.)+/gi,fg=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,va=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Uh=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,dg=/[+-]=-?[.\d]+/,w1=/[^,'"\[\]\s]+/gi,E1=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Gt,Ki,Wu,Ff,Mi={},Mc={},pg,mg=function(e){return(Mc=Na(e,Mi))&&ri},Uf=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},qo=function(e,t){return!t&&console.warn(e)},gg=function(e,t){return e&&(Mi[e]=t)&&Mc&&(Mc[e]=t)||Mi},jo=function(){return 0},T1={suppressEvents:!0,isStart:!0,kill:!1},ic={suppressEvents:!0,kill:!1},A1={suppressEvents:!0},If={},Yr=[],qu={},_g,ui={},Ih={},Cp=30,rc=[],Nf="",Of=function(e){var t=e[0],n,i;if(sr(t)||qt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=rc.length;i--&&!rc[i].targetTest(t););n=rc[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Bg(e[i],n)))||e.splice(i,1);return e},ws=function(e){return e._gsap||Of(Ii(e))[0]._gsap},bg=function(e,t,n){return(n=e[t])&&qt(n)?e[t]():Df(n)&&e.getAttribute&&e.getAttribute(t)||n},ti=function(e,t){return(e=e.split(",")).forEach(t)||e},$t=function(e){return Math.round(e*1e5)/1e5||0},zt=function(e){return Math.round(e*1e7)/1e7||0},wa=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},R1=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},wc=function(){var e=Yr.length,t=Yr.slice(0),n,i;for(qu={},Yr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},kf=function(e){return!!(e._initted||e._startAt||e.add)},vg=function(e,t,n,i){Yr.length&&!wn&&wc(),e.render(t,n,!!(wn&&t<0&&kf(e))),Yr.length&&!wn&&wc()},xg=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(w1).length<2?t:vn(e)?e.trim():e},Sg=function(e){return e},wi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},C1=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Na=function(e,t){for(var n in t)e[n]=t[n];return e},Pp=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=sr(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},Ec=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},wo=function(e){var t=e.parent||Gt,n=e.keyframes?C1(Nn(e.keyframes)):wi;if(ei(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},P1=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},yg=function(e,t,n,i,s){var a=e[i],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=a,t.parent=t._dp=e,t},Wc=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,a=t._next;s?s._next=a:e[n]===t&&(e[n]=a),a?a._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},is=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Es=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},D1=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},ju=function(e,t,n,i){return e._startAt&&(wn?e._startAt.revert(ic):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},L1=function r(e){return!e||e._ts&&r(e.parent)},Dp=function(e){return e._repeat?Oa(e._tTime,e=e.duration()+e._rDelay)*e:0},Oa=function(e,t){var n=Math.floor(e=zt(e/t));return e&&n===e?n-1:n},Tc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},qc=function(e){return e._end=zt(e._start+(e._tDur/Math.abs(e._ts||e._rts||wt)||0))},jc=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=zt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),qc(e),n._dirty||Es(n,e)),e},Mg=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Tc(e.rawTime(),t),(!t._dur||rl(0,t.totalDuration(),n)-t._tTime>wt)&&t.render(n,!0)),Es(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-wt}},Zi=function(e,t,n,i){return t.parent&&is(t),t._start=zt((wr(n)?n:!n&&Ac(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Gt?Ci(e,n,t):e._time)+t._delay),t._end=zt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),yg(e,t,"_first","_last",e._sort?"_start":0),Ac(t)||(e._recent=t),i||Mg(e,t),e._ts<0&&jc(e,e._tTime),e},wg=function(e,t){return(Mi.ScrollTrigger||Uf("scrollTrigger",t))&&Mi.ScrollTrigger.create(t,e)},Eg=function(e,t,n,i,s){if(zf(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!wn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&_g!==di.frame)return Yr.push(e),e._lazy=[s,i],1},F1=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Ac=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},U1=function(e,t,n,i){var s=e.ratio,a=t<0||!t&&(!e._start&&F1(e)&&!(!e._initted&&Ac(e))||(e._ts<0||e._dp._ts<0)&&!Ac(e))?0:1,o=e._rDelay,l=0,c,h,f;if(o&&e._repeat&&(l=rl(0,e._tDur,t),h=Oa(l,o),e._yoyo&&h&1&&(a=1-a),h!==Oa(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||wn||i||e._zTime===wt||!t&&e._zTime){if(!e._initted&&Eg(e,t,i,n,l))return;for(f=e._zTime,e._zTime=t||(n?wt:0),n||(n=t&&!f),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&ju(e,t,n,!0),e._onUpdate&&!n&&gi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&gi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&is(e,1),!n&&!wn&&(gi(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},I1=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},ka=function(e,t,n,i){var s=e._repeat,a=zt(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:zt(a*(s+1)+e._rDelay*s):a,o>0&&!i&&jc(e,e._tTime=e._tDur*o),e.parent&&qc(e),n||Es(e.parent,e),e},Lp=function(e){return e instanceof $n?Es(e):ka(e,e._dur)},N1={_start:0,endTime:jo,totalDuration:jo},Ci=function r(e,t,n){var i=e.labels,s=e._recent||N1,a=e.duration()>=Ui?s.endTime(!1):e._dur,o,l,c;return vn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=a),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(Nn(n)?n[0]:n).totalDuration()),o>1?r(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},Eo=function(e,t,n){var i=wr(t[1]),s=(i?2:1)+(e<2?0:1),a=t[s],o,l;if(i&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=ei(l.vars.inherit)&&l.parent;a.immediateRender=ei(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new an(t[0],a,t[s+1])},ls=function(e,t){return e||e===0?t(e):t},rl=function(e,t,n){return n<e?e:n>t?t:n},Dn=function(e,t){return!vn(e)||!(t=E1.exec(e))?"":t[1]},O1=function(e,t,n){return ls(n,function(i){return rl(e,t,i)})},Xu=[].slice,Tg=function(e,t){return e&&sr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&sr(e[0]))&&!e.nodeType&&e!==Ki},k1=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return vn(i)&&!t||Tg(i,1)?(s=n).push.apply(s,Ii(i)):n.push(i)})||n},Ii=function(e,t,n){return Ot&&!t&&Ot.selector?Ot.selector(e):vn(e)&&!n&&(Wu||!Ba())?Xu.call((t||Ff).querySelectorAll(e),0):Nn(e)?k1(e,n):Tg(e)?Xu.call(e,0):e?[e]:[]},Yu=function(e){return e=Ii(e)[0]||qo("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Ii(t,n.querySelectorAll?n:n===e?qo("Invalid scope")||Ff.createElement("div"):e)}},Ag=function(e){return e.sort(function(){return .5-Math.random()})},Rg=function(e){if(qt(e))return e;var t=sr(e)?e:{each:e},n=Ts(t.ease),i=t.from||0,s=parseFloat(t.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=t.axis,h=i,f=i;return vn(i)?h=f={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(h=i[0],f=i[1]),function(u,d,g){var _=(g||t).length,m=a[_],p,b,S,v,w,M,T,x,E;if(!m){if(E=t.grid==="auto"?0:(t.grid||[1,Ui])[1],!E){for(T=-Ui;T<(T=g[E++].getBoundingClientRect().left)&&E<_;);E<_&&E--}for(m=a[_]=[],p=l?Math.min(E,_)*h-.5:i%E,b=E===Ui?0:l?_*f/E-.5:i/E|0,T=0,x=Ui,M=0;M<_;M++)S=M%E-p,v=b-(M/E|0),m[M]=w=c?Math.abs(c==="y"?v:S):hg(S*S+v*v),w>T&&(T=w),w<x&&(x=w);i==="random"&&Ag(m),m.max=T-x,m.min=x,m.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(E>_?_-1:c?c==="y"?_/E:E:Math.max(E,_/E))||0)*(i==="edges"?-1:1),m.b=_<0?s-_:s,m.u=Dn(t.amount||t.each)||0,n=n&&_<0?$1(n):n}return _=(m[u]-m.min)/m.max||0,zt(m.b+(n?n(_):_)*m.v)+m.u}},Ku=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=zt(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(wr(n)?0:Dn(n))}},Cg=function(e,t){var n=Nn(e),i,s;return!n&&sr(e)&&(i=n=e.radius||Ui,e.values?(e=Ii(e.values),(s=!wr(e[0]))&&(i*=i)):e=Ku(e.increment)),ls(t,n?qt(e)?function(a){return s=e(a),Math.abs(s-a)<=i?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=Ui,h=0,f=e.length,u,d;f--;)s?(u=e[f].x-o,d=e[f].y-l,u=u*u+d*d):u=Math.abs(e[f]-o),u<c&&(c=u,h=f);return h=!i||c<=i?e[h]:a,s||h===a||wr(a)?h:h+Dn(a)}:Ku(e))},Pg=function(e,t,n,i){return ls(Nn(e)?!t:n===!0?!!(n=0):!i,function(){return Nn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},B1=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,a){return a(s)},i)}},z1=function(e,t){return function(n){return e(parseFloat(n))+(t||Dn(n))}},G1=function(e,t,n){return Lg(e,t,0,1,n)},Dg=function(e,t,n){return ls(n,function(i){return e[~~t(i)]})},V1=function r(e,t,n){var i=t-e;return Nn(e)?Dg(e,r(0,e.length),t):ls(n,function(s){return(i+(s-e)%i)%i+e})},H1=function r(e,t,n){var i=t-e,s=i*2;return Nn(e)?Dg(e,r(0,e.length-1),t):ls(n,function(a){return a=(s+(a-e)%s)%s||0,e+(a>i?s-a:a)})},Xo=function(e){return e.replace(y1,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(M1);return Pg(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Lg=function(e,t,n,i,s){var a=t-e,o=i-n;return ls(s,function(l){return n+((l-e)/a*o||0)})},W1=function r(e,t,n,i){var s=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!s){var a=vn(e),o={},l,c,h,f,u;if(n===!0&&(i=1)&&(n=null),a)e={p:e},t={p:t};else if(Nn(e)&&!Nn(t)){for(h=[],f=e.length,u=f-2,c=1;c<f;c++)h.push(r(e[c-1],e[c]));f--,s=function(g){g*=f;var _=Math.min(u,~~g);return h[_](g-_)},n=t}else i||(e=Na(Nn(e)?[]:{},e));if(!h){for(l in t)Bf.call(o,e,l,"get",t[l]);s=function(g){return Hf(g,o)||(a?e.p:e)}}}return ls(n,s)},Fp=function(e,t,n){var i=e.labels,s=Ui,a,o,l;for(a in i)o=i[a]-t,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},gi=function(e,t,n){var i=e.vars,s=i[t],a=Ot,o=e._ctx,l,c,h;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&Yr.length&&wc(),o&&(Ot=o),h=l?s.apply(c,l):s.call(c),Ot=a,h},po=function(e){return is(e),e.scrollTrigger&&e.scrollTrigger.kill(!!wn),e.progress()<1&&gi(e,"onInterrupt"),e},xa,Fg=[],Ug=function(e){if(e)if(e=!e.name&&e.default||e,Lf()||e.headless){var t=e.name,n=qt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:jo,render:Hf,add:Bf,kill:ow,modifier:aw,rawVars:0},a={targetTest:0,get:0,getSetter:Vf,aliases:{},register:0};if(Ba(),e!==i){if(ui[t])return;wi(i,wi(Ec(e,s),a)),Na(i.prototype,Na(s,Ec(e,a))),ui[i.prop=t]=i,e.targetTest&&(rc.push(i),If[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}gg(t,i),e.register&&e.register(ri,i,ni)}else Fg.push(e)},Ct=255,mo={aqua:[0,Ct,Ct],lime:[0,Ct,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ct],navy:[0,0,128],white:[Ct,Ct,Ct],olive:[128,128,0],yellow:[Ct,Ct,0],orange:[Ct,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ct,0,0],pink:[Ct,192,203],cyan:[0,Ct,Ct],transparent:[Ct,Ct,Ct,0]},Nh=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Ct+.5|0},Ig=function(e,t,n){var i=e?wr(e)?[e>>16,e>>8&Ct,e&Ct]:0:mo.black,s,a,o,l,c,h,f,u,d,g;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),mo[e])i=mo[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Ct,i&Ct,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Ct,e&Ct]}else if(e.substr(0,3)==="hsl"){if(i=g=e.match(Rp),!t)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,a=h<=.5?h*(c+1):h+c-h*c,s=h*2-a,i.length>3&&(i[3]*=1),i[0]=Nh(l+1/3,s,a),i[1]=Nh(l,s,a),i[2]=Nh(l-1/3,s,a);else if(~e.indexOf("="))return i=e.match(fg),n&&i.length<4&&(i[3]=1),i}else i=e.match(Rp)||mo.transparent;i=i.map(Number)}return t&&!g&&(s=i[0]/Ct,a=i[1]/Ct,o=i[2]/Ct,f=Math.max(s,a,o),u=Math.min(s,a,o),h=(f+u)/2,f===u?l=c=0:(d=f-u,c=h>.5?d/(2-f-u):d/(f+u),l=f===s?(a-o)/d+(a<o?6:0):f===a?(o-s)/d+2:(s-a)/d+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},Ng=function(e){var t=[],n=[],i=-1;return e.split(Kr).forEach(function(s){var a=s.match(va)||[];t.push.apply(t,a),n.push(i+=a.length+1)}),t.c=n,t},Up=function(e,t,n){var i="",s=(e+i).match(Kr),a=t?"hsla(":"rgba(",o=0,l,c,h,f;if(!s)return e;if(s=s.map(function(u){return(u=Ig(u,t,1))&&a+(t?u[0]+","+u[1]+"%,"+u[2]+"%,"+u[3]:u.join(","))+")"}),n&&(h=Ng(e),l=n.c,l.join(i)!==h.c.join(i)))for(c=e.replace(Kr,"1").split(va),f=c.length-1;o<f;o++)i+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(h.length?h:s.length?s:n).shift());if(!c)for(c=e.split(Kr),f=c.length-1;o<f;o++)i+=c[o]+s[o];return i+c[f]},Kr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in mo)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),q1=/hsl[a]?\(/,Og=function(e){var t=e.join(" "),n;if(Kr.lastIndex=0,Kr.test(t))return n=q1.test(t),e[1]=Up(e[1],n),e[0]=Up(e[0],n,Ng(e[1])),!0},Yo,di=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,a=s,o=[],l,c,h,f,u,d,g=function _(m){var p=r()-i,b=m===!0,S,v,w,M;if((p>e||p<0)&&(n+=p-t),i+=p,w=i-n,S=w-a,(S>0||b)&&(M=++f.frame,u=w-f.time*1e3,f.time=w=w/1e3,a+=S+(S>=s?0:s-S),v=1),b||(l=c(_)),v)for(d=0;d<o.length;d++)o[d](w,u,M,m)};return f={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(m){return u/(1e3/(m||60))},wake:function(){pg&&(!Wu&&Lf()&&(Ki=Wu=window,Ff=Ki.document||{},Mi.gsap=ri,(Ki.gsapVersions||(Ki.gsapVersions=[])).push(ri.version),mg(Mc||Ki.GreenSockGlobals||!Ki.gsap&&Ki||{}),Fg.forEach(Ug)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=h||function(m){return setTimeout(m,a-f.time*1e3+1|0)},Yo=1,g(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Yo=0,c=jo},lagSmoothing:function(m,p){e=m||1/0,t=Math.min(p||33,e)},fps:function(m){s=1e3/(m||240),a=f.time*1e3+s},add:function(m,p,b){var S=p?function(v,w,M,T){m(v,w,M,T),f.remove(S)}:m;return f.remove(m),o[b?"unshift":"push"](S),Ba(),S},remove:function(m,p){~(p=o.indexOf(m))&&o.splice(p,1)&&d>=p&&d--},_listeners:o},f})(),Ba=function(){return!Yo&&di.wake()},dt={},j1=/^[\d.\-M][\d.\-,\s]/,X1=/["']/g,Y1=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,a=n.length,o,l,c;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[i]=isNaN(c)?c.replace(X1,"").trim():+c,i=l.substr(o+1).trim();return t},K1=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},J1=function(e){var t=(e+"").split("("),n=dt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[Y1(t[1])]:K1(e).split(",").map(xg)):dt._CE&&j1.test(e)?dt._CE("",e):n},$1=function(e){return function(t){return 1-e(1-t)}},Ts=function(e,t){return e&&(qt(e)?e:dt[e]||J1(e))||t},Hs=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},a;return ti(e,function(o){dt[o]=Mi[o]=s,dt[a=o.toLowerCase()]=n;for(var l in s)dt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=dt[o+"."+l]=s[l]}),s},kg=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Oh=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),a=s/Hu*(Math.asin(1/i)||0),o=function(h){return h===1?1:i*Math.pow(2,-10*h)*S1((h-a)*s)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:kg(o);return s=Hu/s,l.config=function(c,h){return r(e,c,h)},l},kh=function r(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:kg(n);return i.config=function(s){return r(e,s)},i};ti("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;Hs(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});dt.Linear.easeNone=dt.none=dt.Linear.easeIn;Hs("Elastic",Oh("in"),Oh("out"),Oh());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(o){return o<t?r*o*o:o<n?r*Math.pow(o-1.5/e,2)+.75:o<i?r*(o-=2.25/e)*o+.9375:r*Math.pow(o-2.625/e,2)+.984375};Hs("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);Hs("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Hs("Circ",function(r){return-(hg(1-r*r)-1)});Hs("Sine",function(r){return r===1?1:-x1(r*b1)+1});Hs("Back",kh("in"),kh("out"),kh());dt.SteppedEase=dt.steps=Mi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,a=1-wt;return function(o){return((i*rl(0,a,o)|0)+s)*n}}};Wo.ease=dt["quad.out"];ti("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Nf+=r+","+r+"Params,"});var Bg=function(e,t){this.id=v1++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:bg,this.set=t?t.getSetter:Vf},Ko=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ka(this,+t.duration,1,1),this.data=t.data,Ot&&(this._ctx=Ot,Ot.data.push(this)),Yo||di.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,ka(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Ba(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(jc(this,n),!s._dp||s.parent||Mg(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Zi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===wt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),vg(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Dp(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Dp(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Oa(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-wt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Tc(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-wt?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(rl(-Math.abs(this._delay),o,s),i!==!1),qc(this),D1(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Ba(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==wt,a;if(s)for(this._tTime-=wt,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+wt){s=!1;break}a=a._next}this.totalTime(i,s)}return this},e.startTime=function(n){if(arguments.length){this._start=zt(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Zi(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(ei(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Tc(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=A1);var i=wn;return wn=n,kf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),wn=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Lp(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Lp(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Ci(this,n),ei(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,ei(i)),this._dur||(this._zTime=-wt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-wt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-wt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-wt)},e.eventCallback=function(n,i,s){var a=this.vars;return arguments.length>1?(i?(a[n]=i,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(a){var o=qt(n)?n:Sg,l=function(){var h=i.then;i.then=null,s&&s(),qt(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=h),a(o),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){po(this)},r})();wi(Ko.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-wt,_prom:0,_ps:!1,_rts:1});var $n=(function(r){cg(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=ei(n.sortChildren),Gt&&Zi(n.parent||Gt,fr(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&wg(fr(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,a){return Eo(0,arguments,this),this},t.from=function(i,s,a){return Eo(1,arguments,this),this},t.fromTo=function(i,s,a,o){return Eo(2,arguments,this),this},t.set=function(i,s,a){return s.duration=0,s.parent=this,wo(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new an(i,s,Ci(this,a),1),this},t.call=function(i,s,a){return Zi(this,an.delayedCall(0,i,s),a)},t.staggerTo=function(i,s,a,o,l,c,h){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=h,a.parent=this,new an(i,a,Ci(this,l)),this},t.staggerFrom=function(i,s,a,o,l,c,h){return a.runBackwards=1,wo(a).immediateRender=ei(a.immediateRender),this.staggerTo(i,s,a,o,l,c,h)},t.staggerFromTo=function(i,s,a,o,l,c,h,f){return o.startAt=a,wo(o).immediateRender=ei(o.immediateRender),this.staggerTo(i,s,o,l,c,h,f)},t.render=function(i,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:zt(i),f=this._zTime<0!=i<0&&(this._initted||!c),u,d,g,_,m,p,b,S,v,w,M,T;if(this!==Gt&&h>l&&i>=0&&(h=l),h!==this._tTime||a||f){if(o!==this._time&&c&&(h+=this._time-o,i+=this._time-o),u=h,v=this._start,S=this._ts,p=!S,f&&(c||(o=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(M=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,a);if(u=zt(h%m),h===l?(_=this._repeat,u=c):(w=zt(h/m),_=~~w,_&&_===w&&(u=c,_--),u>c&&(u=c)),w=Oa(this._tTime,m),!o&&this._tTime&&w!==_&&this._tTime-w*m-this._dur<=0&&(w=_),M&&_&1&&(u=c-u,T=1),_!==w&&!this._lock){var x=M&&w&1,E=x===(M&&_&1);if(_<w&&(x=!x),o=x?0:h%c?c:h,this._lock=1,this.render(o||(T?0:zt(_*m)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&gi(this,"onRepeat"),this.vars.repeatRefresh&&!T&&(this.invalidate()._lock=1,w=_),o&&o!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,E&&(this._lock=2,o=x?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!T&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(b=I1(this,zt(o),zt(u)),b&&(h-=u-(u=b._start))),this._tTime=h,this._time=u,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&h&&c&&!s&&!w&&(gi(this,"onStart"),this._tTime!==h))return this;if(u>=o&&i>=0)for(d=this._first;d;){if(g=d._next,(d._act||u>=d._start)&&d._ts&&b!==d){if(d.parent!==this)return this.render(i,s,a);if(d.render(d._ts>0?(u-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(u-d._start)*d._ts,s,a),u!==this._time||!this._ts&&!p){b=0,g&&(h+=this._zTime=-wt);break}}d=g}else{d=this._last;for(var R=i<0?i:u;d;){if(g=d._prev,(d._act||R<=d._end)&&d._ts&&b!==d){if(d.parent!==this)return this.render(i,s,a);if(d.render(d._ts>0?(R-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(R-d._start)*d._ts,s,a||wn&&kf(d)),u!==this._time||!this._ts&&!p){b=0,g&&(h+=this._zTime=R?-wt:wt);break}}d=g}}if(b&&!s&&(this.pause(),b.render(u>=o?0:-wt)._zTime=u>=o?1:-1,this._ts))return this._start=v,qc(this),this.render(i,s,a);this._onUpdate&&!s&&gi(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&o)&&(v===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&is(this,1),!s&&!(i<0&&!o)&&(h||o||!l)&&(gi(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var a=this;if(wr(s)||(s=Ci(this,s,i)),!(i instanceof Ko)){if(Nn(i))return i.forEach(function(o){return a.add(o,s)}),this;if(vn(i))return this.addLabel(i,s);if(qt(i))i=an.delayedCall(0,i);else return this}return this!==i?Zi(this,i,s):this},t.getChildren=function(i,s,a,o){i===void 0&&(i=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-Ui);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof an?s&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===i)return s[a]},t.remove=function(i){return vn(i)?this.removeLabel(i):qt(i)?this.killTweensOf(i):(i.parent===this&&Wc(this,i),i===this._recent&&(this._recent=this._last),Es(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=zt(di.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=Ci(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,a){var o=an.delayedCall(0,s||jo,a);return o.data="isPause",this._hasPause=1,Zi(this,o,Ci(this,i))},t.removePause=function(i){var s=this._first;for(i=Ci(this,i);s;)s._start===i&&s.data==="isPause"&&is(s),s=s._next},t.killTweensOf=function(i,s,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)Vr!==o[l]&&o[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var a=[],o=Ii(i),l=this._first,c=wr(s),h;l;)l instanceof an?R1(l._targets,o)&&(c?(!Vr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(h=l.getTweensOf(o,s)).length&&a.push.apply(a,h),l=l._next;return a},t.tweenTo=function(i,s){s=s||{};var a=this,o=Ci(a,i),l=s,c=l.startAt,h=l.onStart,f=l.onStartParams,u=l.immediateRender,d,g=an.to(a,wi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||wt,onStart:function(){if(a.pause(),!d){var m=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());g._dur!==m&&ka(g,m,0,1).render(g._time,!0,!0),d=1}h&&h.apply(g,f||[])}},s));return u?g.render(0):g},t.tweenFromTo=function(i,s,a){return this.tweenTo(s,wi({startAt:{time:Ci(this,i)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),Fp(this,Ci(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),Fp(this,Ci(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+wt)},t.shiftChildren=function(i,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=zt(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=i);return Es(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Es(this)},t.totalDuration=function(i){var s=0,a=this,o=a._last,l=Ui,c,h,f;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(f=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),h=o._start,h>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Zi(a,o,h-o._delay,1)._lock=0):l=h,h<0&&o._ts&&(s-=h,(!f&&!a._dp||f&&f.smoothChildTiming)&&(a._start+=zt(h/a._ts),a._time-=h,a._tTime-=h),a.shiftChildren(-h,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;ka(a,a===Gt&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(Gt._ts&&(vg(Gt,Tc(i,Gt)),_g=di.frame),di.frame>=Cp){Cp+=yi.autoSleep||120;var s=Gt._first;if((!s||!s._ts)&&yi.autoSleep&&di._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||di.sleep()}}},e})(Ko);wi($n.prototype,{_lock:0,_hasPause:0,_forcing:0});var Z1=function(e,t,n,i,s,a,o){var l=new ni(this._pt,e,t,0,1,Wg,null,s),c=0,h=0,f,u,d,g,_,m,p,b;for(l.b=n,l.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=Xo(i)),a&&(b=[n,i],a(b,e,t),n=b[0],i=b[1]),u=n.match(Uh)||[];f=Uh.exec(i);)g=f[0],_=i.substring(c,f.index),d?d=(d+1)%5:_.substr(-5)==="rgba("&&(d=1),g!==u[h++]&&(m=parseFloat(u[h-1])||0,l._pt={_next:l._pt,p:_||h===1?_:",",s:m,c:g.charAt(1)==="="?wa(m,g)-m:parseFloat(g)-m,m:d&&d<4?Math.round:0},c=Uh.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(dg.test(i)||p)&&(l.e=0),this._pt=l,l},Bf=function(e,t,n,i,s,a,o,l,c,h){qt(i)&&(i=i(s||0,e,a));var f=e[t],u=n!=="get"?n:qt(f)?c?e[t.indexOf("set")||!qt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():f,d=qt(f)?c?iw:Vg:Gf,g;if(vn(i)&&(~i.indexOf("random(")&&(i=Xo(i)),i.charAt(1)==="="&&(g=wa(u,i)+(Dn(u)||0),(g||g===0)&&(i=g))),!h||u!==i||Ju)return!isNaN(u*i)&&i!==""?(g=new ni(this._pt,e,t,+u||0,i-(u||0),typeof f=="boolean"?sw:Hg,0,d),c&&(g.fp=c),o&&g.modifier(o,this,e),this._pt=g):(!f&&!(t in e)&&Uf(t,i),Z1.call(this,e,t,u,i,d,l||yi.stringFilter,c))},Q1=function(e,t,n,i,s){if(qt(e)&&(e=To(e,s,t,n,i)),!sr(e)||e.style&&e.nodeType||Nn(e)||ug(e))return vn(e)?To(e,s,t,n,i):e;var a={},o;for(o in e)a[o]=To(e[o],s,t,n,i);return a},zg=function(e,t,n,i,s,a){var o,l,c,h;if(ui[e]&&(o=new ui[e]).init(s,o.rawVars?t[e]:Q1(t[e],i,s,a,n),n,i,a)!==!1&&(n._pt=l=new ni(n._pt,s,e,0,1,o.render,o,0,o.priority),n!==xa))for(c=n._ptLookup[n._targets.indexOf(s)],h=o._props.length;h--;)c[o._props[h]]=l;return o},Vr,Ju,zf=function r(e,t,n){var i=e.vars,s=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,f=i.yoyoEase,u=i.keyframes,d=i.autoRevert,g=e._dur,_=e._startAt,m=e._targets,p=e.parent,b=p&&p.data==="nested"?p.vars.targets:m,S=e._overwrite==="auto"&&!Pf,v=e.timeline,w=i.easeReverse||f,M,T,x,E,R,P,D,z,k,F,O,U,X;if(v&&(!u||!s)&&(s="none"),e._ease=Ts(s,Wo.ease),e._rEase=w&&(Ts(w)||e._ease),e._from=!v&&!!i.runBackwards,e._from&&(e.ratio=1),!v||u&&!i.stagger){if(z=m[0]?ws(m[0]).harness:0,U=z&&i[z.prop],M=Ec(i,If),_&&(_._zTime<0&&_.progress(1),t<0&&h&&o&&!d?_.render(-1,!0):_.revert(h&&g?ic:T1),_._lazy=0),a){if(is(e._startAt=an.set(m,wi({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!_&&ei(l),startAt:null,delay:0,onUpdate:c&&function(){return gi(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(wn||!o&&!d)&&e._startAt.revert(ic),o&&g&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(h&&g&&!_){if(t&&(o=!1),x=wi({overwrite:!1,data:"isFromStart",lazy:o&&!_&&ei(l),immediateRender:o,stagger:0,parent:p},M),U&&(x[z.prop]=U),is(e._startAt=an.set(m,x)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(wn?e._startAt.revert(ic):e._startAt.render(-1,!0)),e._zTime=t,!o)r(e._startAt,wt,wt);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&ei(l)||l&&!g,T=0;T<m.length;T++){if(R=m[T],D=R._gsap||Of(m)[T]._gsap,e._ptLookup[T]=F={},qu[D.id]&&Yr.length&&wc(),O=b===m?T:b.indexOf(R),z&&(k=new z).init(R,U||M,e,O,b)!==!1&&(e._pt=E=new ni(e._pt,R,k.name,0,1,k.render,k,0,k.priority),k._props.forEach(function(J){F[J]=E}),k.priority&&(P=1)),!z||U)for(x in M)ui[x]&&(k=zg(x,M,e,O,R,b))?k.priority&&(P=1):F[x]=E=Bf.call(e,R,x,"get",M[x],O,b,0,i.stringFilter);e._op&&e._op[T]&&e.kill(R,e._op[T]),S&&e._pt&&(Vr=e,Gt.killTweensOf(R,F,e.globalTime(t)),X=!e.parent,Vr=0),e._pt&&l&&(qu[D.id]=1)}P&&qg(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!X,u&&t<=0&&v.render(Ui,!0,!0)},ew=function(e,t,n,i,s,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],h,f,u,d;if(!c)for(c=e._ptCache[t]=[],u=e._ptLookup,d=e._targets.length;d--;){if(h=u[d][t],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==t&&h.fp!==t;)h=h._next;if(!h)return Ju=1,e.vars[t]="+=0",zf(e,o),Ju=0,l?qo(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(d=c.length;d--;)f=c[d],h=f._pt||f,h.s=(i||i===0)&&!s?i:h.s+(i||0)+a*h.c,h.c=n-h.s,f.e&&(f.e=$t(n)+Dn(f.e)),f.b&&(f.b=h.s+Dn(f.b))},tw=function(e,t){var n=e[0]?ws(e[0]).harness:0,i=n&&n.aliases,s,a,o,l;if(!i)return t;s=Na({},t);for(a in i)if(a in s)for(l=i[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},nw=function(e,t,n,i){var s=t.ease||i||"power1.inOut",a,o;if(Nn(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:s})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},To=function(e,t,n,i,s){return qt(e)?e.call(t,n,i,s):vn(e)&&~e.indexOf("random(")?Xo(e):e},Rc=Nf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Gg={};ti(Rc+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Gg[r]=1});Rc=Rc.split(",");var an=(function(r){cg(e,r);function e(n,i,s,a){var o;typeof i=="number"&&(s.duration=i,i=s,s=null),o=r.call(this,a?i:wo(i))||this;var l=o.vars,c=l.duration,h=l.delay,f=l.immediateRender,u=l.stagger,d=l.overwrite,g=l.keyframes,_=l.defaults,m=l.scrollTrigger,p=i.parent||Gt,b=(Nn(n)||ug(n)?wr(n[0]):"length"in i)?[n]:Ii(n),S,v,w,M,T,x,E,R;if(o._targets=b.length?Of(b):qo("GSAP target "+n+" not found. https://gsap.com",!yi.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=d,g||u||Il(c)||Il(h)){i=o.vars;var P=i.easeReverse||i.yoyoEase;if(S=o.timeline=new $n({data:"nested",defaults:_||{},targets:p&&p.data==="nested"?p.vars.targets:b}),S.kill(),S.parent=S._dp=fr(o),S._start=0,u||Il(c)||Il(h)){if(M=b.length,E=u&&Rg(u),sr(u))for(T in u)~Rc.indexOf(T)&&(R||(R={}),R[T]=u[T]);for(v=0;v<M;v++)w=Ec(i,Gg),w.stagger=0,P&&(w.easeReverse=P),R&&Na(w,R),x=b[v],w.duration=+To(c,fr(o),v,x,b),w.delay=(+To(h,fr(o),v,x,b)||0)-o._delay,!u&&M===1&&w.delay&&(o._delay=h=w.delay,o._start+=h,w.delay=0),S.to(x,w,E?E(v,x,b):0),S._ease=dt.none;S.duration()?c=h=0:o.timeline=0}else if(g){wo(wi(S.vars.defaults,{ease:"none"})),S._ease=Ts(g.ease||i.ease||"none");var D=0,z,k,F;if(Nn(g))g.forEach(function(O){return S.to(b,O,">")}),S.duration();else{w={};for(T in g)T==="ease"||T==="easeEach"||nw(T,g[T],w,g.easeEach);for(T in w)for(z=w[T].sort(function(O,U){return O.t-U.t}),D=0,v=0;v<z.length;v++)k=z[v],F={ease:k.e,duration:(k.t-(v?z[v-1].t:0))/100*c},F[T]=k.v,S.to(b,F,D),D+=F.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||o.duration(c=S.duration())}else o.timeline=0;return d===!0&&!Pf&&(Vr=fr(o),Gt.killTweensOf(b),Vr=0),Zi(p,fr(o),s),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(f||!c&&!g&&o._start===zt(p._time)&&ei(f)&&L1(fr(o))&&p.data!=="nested")&&(o._tTime=-wt,o.render(Math.max(0,-h)||0)),m&&wg(fr(o),m),o}var t=e.prototype;return t.render=function(i,s,a){var o=this._time,l=this._tDur,c=this._dur,h=i<0,f=i>l-wt&&!h?l:i<wt?0:i,u,d,g,_,m,p,b,S;if(!c)U1(this,i,s,a);else if(f!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(u=f,S=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+i,s,a);if(u=zt(f%_),f===l?(g=this._repeat,u=c):(m=zt(f/_),g=~~m,g&&g===m?(u=c,g--):u>c&&(u=c)),p=this._yoyo&&g&1,p&&(u=c-u),m=Oa(this._tTime,_),u===o&&!a&&this._initted&&g===m)return this._tTime=f,this;g!==m&&this.vars.repeatRefresh&&!p&&!this._lock&&u!==_&&this._initted&&(this._lock=a=1,this.render(zt(_*g),!0).invalidate()._lock=0)}if(!this._initted){if(Eg(this,h?i:u,a,s,f))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&g!==m))return this;if(c!==this._dur)return this.render(i,s,a)}if(this._rEase){var v=u<o;if(v!==this._inv){var w=v?o:c-o;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=w?(v?-1:1)/w:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=b=this._invRatio+this._invScale*this._invEase((u-this._invTime)*this._invRecip)}else this.ratio=b=this._ease(u/c);if(this._from&&(this.ratio=b=1-b),this._tTime=f,this._time=u,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&f&&!s&&!m&&(gi(this,"onStart"),this._tTime!==f))return this;for(d=this._pt;d;)d.r(b,d.d),d=d._next;S&&S.render(i<0?i:S._dur*S._ease(u/this._dur),s,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(h&&ju(this,i,s,a),gi(this,"onUpdate")),this._repeat&&g!==m&&this.vars.onRepeat&&!s&&this.parent&&gi(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(h&&!this._onUpdate&&ju(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&is(this,1),!s&&!(h&&!o)&&(f||o||p)&&(gi(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,a,o,l){Yo||di.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||zf(this,c),h=this._ease(c/this._dur),ew(this,i,s,a,o,h,c,l)?this.resetTo(i,s,a,o,1):(jc(this,0),this.parent||yg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?po(this):this.scrollTrigger&&this.scrollTrigger.kill(!!wn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Vr&&Vr.vars.overwrite!==!0)._first||po(this),this.parent&&a!==this.timeline.totalDuration()&&ka(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?Ii(i):o,c=this._ptLookup,h=this._pt,f,u,d,g,_,m,p;if((!s||s==="all")&&P1(o,l))return s==="all"&&(this._pt=0),po(this);for(f=this._op=this._op||[],s!=="all"&&(vn(s)&&(_={},ti(s,function(b){return _[b]=1}),s=_),s=tw(o,s)),p=o.length;p--;)if(~l.indexOf(o[p])){u=c[p],s==="all"?(f[p]=s,g=u,d={}):(d=f[p]=f[p]||{},g=s);for(_ in g)m=u&&u[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&Wc(this,m,"_pt"),delete u[_]),d!=="all"&&(d[_]=1)}return this._initted&&!this._pt&&h&&po(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return Eo(1,arguments)},e.delayedCall=function(i,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(i,s,a){return Eo(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,a){return Gt.killTweensOf(i,s,a)},e})(Ko);wi(an.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});ti("staggerTo,staggerFrom,staggerFromTo",function(r){an[r]=function(){var e=new $n,t=Xu.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var Gf=function(e,t,n){return e[t]=n},Vg=function(e,t,n){return e[t](n)},iw=function(e,t,n,i){return e[t](i.fp,n)},rw=function(e,t,n){return e.setAttribute(t,n)},Vf=function(e,t){return qt(e[t])?Vg:Df(e[t])&&e.setAttribute?rw:Gf},Hg=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},sw=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Wg=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Hf=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},aw=function(e,t,n,i){for(var s=this._pt,a;s;)a=s._next,s.p===i&&s.modifier(e,t,n),s=a},ow=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Wc(this,t,"_pt"):t.dep||(n=1),t=i;return!n},lw=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},qg=function(e){for(var t=e._pt,n,i,s,a;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:a)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:a=t,t=n}e._pt=s},ni=(function(){function r(t,n,i,s,a,o,l,c,h){this.t=n,this.s=s,this.c=a,this.p=i,this.r=o||Hg,this.d=l||this,this.set=c||Gf,this.pr=h||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=lw,this.m=n,this.mt=s,this.tween=i},r})();ti(Nf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return If[r]=1});Mi.TweenMax=Mi.TweenLite=an;Mi.TimelineLite=Mi.TimelineMax=$n;Gt=new $n({sortChildren:!1,defaults:Wo,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});yi.stringFilter=Og;var As=[],sc={},cw=[],Ip=0,hw=0,Bh=function(e){return(sc[e]||cw).map(function(t){return t()})},Jo=function(){var e=Date.now(),t=[];e-Ip>2&&(Bh("matchMediaInit"),As.forEach(function(n){var i=n.queries,s=n.conditions,a,o,l,c;for(o in i)a=Ki.matchMedia(i[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),Bh("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Ip=e,Bh("matchMedia"))},jg=(function(){function r(t,n){this.selector=n&&Yu(n),this.data=[],this._r=[],this.isReverted=!1,this.id=hw++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){qt(n)&&(s=i,i=n,n=qt);var a=this,o=function(){var c=Ot,h=a.selector,f;return c&&c!==a&&c.data.push(a),s&&(a.selector=Yu(s)),Ot=a,f=i.apply(a,arguments),qt(f)&&a._r.push(f),Ot=c,a.selector=h,a.isReverted=!1,f};return a.last=o,n===qt?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var i=Ot;Ot=null,n(this),Ot=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof an&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return o.splice(o.indexOf(h),1)}));for(o.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,f){return f.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof $n?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof an)&&c.revert&&c.revert(n);s._r.forEach(function(h){return h(n,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=As.length;a--;)As[a].id===this.id&&As.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(Jo):o.removeEventListener("change",Jo)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},r})(),uw=(function(){function r(t){this.contexts=[],this.scope=t,Ot&&Ot.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){sr(n)||(n={matches:n});var a=new jg(0,s||this.scope),o=a.conditions={},l,c,h;Ot&&!a.selector&&(a.selector=Ot.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?h=1:(l=Ki.matchMedia(n[c]),l&&(As.indexOf(a)<0&&As.push(a),(o[c]=l.matches)&&(h=1),l.addListener?l.addListener(Jo):l.addEventListener("change",Jo),(a._mqs||(a._mqs=[])).push(l)));return h&&i(a,function(f){return a.add(null,f)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Cc={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return Ug(i)})},timeline:function(e){return new $n(e)},getTweensOf:function(e,t){return Gt.getTweensOf(e,t)},getProperty:function(e,t,n,i){vn(e)&&(e=Ii(e)[0]);var s=ws(e||{}).get,a=n?Sg:xg;return n==="native"&&(n=""),e&&(t?a((ui[t]&&ui[t].get||s)(e,t,n,i)):function(o,l,c){return a((ui[o]&&ui[o].get||s)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=Ii(e),e.length>1){var i=e.map(function(h){return ri.quickSetter(h,t,n)}),s=i.length;return function(h){for(var f=s;f--;)i[f](h)}}e=e[0]||{};var a=ui[t],o=ws(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(h){var f=new a;xa._pt=0,f.init(e,n?h+n:h,xa,0,[e]),f.render(1,f),xa._pt&&Hf(1,xa)}:o.set(e,l);return a?c:function(h){return c(e,l,n?h+n:h,o,1)}},quickTo:function(e,t,n){var i,s=ri.to(e,wi((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,h){return s.resetTo(t,l,c,h)};return a.tween=s,a},isTweening:function(e){return Gt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Ts(e.ease,Wo.ease)),Pp(Wo,e||{})},config:function(e){return Pp(yi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!ui[o]&&!Mi[o]&&qo(t+" effect requires "+o+" plugin.")}),Ih[t]=function(o,l,c){return n(Ii(o),wi(l||{},s),c)},a&&($n.prototype[t]=function(o,l,c){return this.add(Ih[t](o,sr(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){dt[e]=Ts(t)},parseEase:function(e,t){return arguments.length?Ts(e,t):dt},getById:function(e){return Gt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new $n(e),i,s;for(n.smoothChildTiming=ei(e.smoothChildTiming),Gt.remove(n),n._dp=0,n._time=n._tTime=Gt._time,i=Gt._first;i;)s=i._next,(t||!(!i._dur&&i instanceof an&&i.vars.onComplete===i._targets[0]))&&Zi(n,i,i._start-i._delay),i=s;return Zi(Gt,n,0),n},context:function(e,t){return e?new jg(e,t):Ot},matchMedia:function(e){return new uw(e)},matchMediaRefresh:function(){return As.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Jo()},addEventListener:function(e,t){var n=sc[e]||(sc[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=sc[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:V1,wrapYoyo:H1,distribute:Rg,random:Pg,snap:Cg,normalize:G1,getUnit:Dn,clamp:O1,splitColor:Ig,toArray:Ii,selector:Yu,mapRange:Lg,pipe:B1,unitize:z1,interpolate:W1,shuffle:Ag},install:mg,effects:Ih,ticker:di,updateRoot:$n.updateRoot,plugins:ui,globalTimeline:Gt,core:{PropTween:ni,globals:gg,Tween:an,Timeline:$n,Animation:Ko,getCache:ws,_removeLinkedListItem:Wc,reverting:function(){return wn},context:function(e){return e&&Ot&&(Ot.data.push(e),e._ctx=Ot),Ot},suppressOverwrites:function(e){return Pf=e}}};ti("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Cc[r]=an[r]});di.add($n.updateRoot);xa=Cc.to({},{duration:0});var fw=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},dw=function(e,t){var n=e._targets,i,s,a;for(i in t)for(s=n.length;s--;)a=e._ptLookup[s][i],a&&(a=a.d)&&(a._pt&&(a=fw(a,i)),a&&a.modifier&&a.modifier(t[i],e,n[s],i))},zh=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,a){a._onInit=function(o){var l,c;if(vn(s)&&(l={},ti(s,function(h){return l[h]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}dw(o,s)}}}},ri=Cc.registerPlugin({name:"attr",init:function(e,t,n,i,s){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],i,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)wn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},zh("roundProps",Ku),zh("modifiers"),zh("snap",Cg))||Cc;an.version=$n.version=ri.version="3.15.1";pg=1;Lf()&&Ba();dt.Power0;dt.Power1;dt.Power2;dt.Power3;dt.Power4;dt.Linear;dt.Quad;dt.Cubic;dt.Quart;dt.Quint;dt.Strong;dt.Elastic;dt.Back;dt.SteppedEase;dt.Bounce;dt.Sine;dt.Expo;dt.Circ;var Np,Hr,Ea,Wf,ys,Op,qf,pw=function(){return typeof window<"u"},Er={},gs=180/Math.PI,Ta=Math.PI/180,fa=Math.atan2,kp=1e8,jf=/([A-Z])/g,mw=/(left|right|width|margin|padding|x)/i,gw=/[\s,\(]\S/,er={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},$u=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},_w=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},bw=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},vw=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},xw=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Xg=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Yg=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Sw=function(e,t,n){return e.style[t]=n},yw=function(e,t,n){return e.style.setProperty(t,n)},Mw=function(e,t,n){return e._gsap[t]=n},ww=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Ew=function(e,t,n,i,s){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},Tw=function(e,t,n,i,s){var a=e._gsap;a[t]=n,a.renderTransform(s,a)},Vt="transform",ii=Vt+"Origin",Aw=function r(e,t){var n=this,i=this.target,s=i.style,a=i._gsap;if(e in Er&&s){if(this.tfm=this.tfm||{},e!=="transform")e=er[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=dr(i,o)}):this.tfm[e]=a.x?a[e]:dr(i,e),e===ii&&(this.tfm.zOrigin=a.zOrigin);else return er.transform.split(",").forEach(function(o){return r.call(n,o,t)});if(this.props.indexOf(Vt)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ii,t,"")),e=Vt}(s||t)&&this.props.push(e,t,s[e])},Kg=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Rw=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(jf,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=qf(),(!s||!s.isStart)&&!n[Vt]&&(Kg(n),i.zOrigin&&n[ii]&&(n[ii]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Jg=function(e,t){var n={target:e,props:[],revert:Rw,save:Aw};return e._gsap||ri.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},$g,Zu=function(e,t){var n=Hr.createElementNS?Hr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Hr.createElement(e);return n&&n.style?n:Hr.createElement(e)},_i=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(jf,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,za(t)||t,1)||""},Bp="O,Moz,ms,Ms,Webkit".split(","),za=function(e,t,n){var i=t||ys,s=i.style,a=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Bp[a]+e in s););return a<0?null:(a===3?"ms":a>=0?Bp[a]:"")+e},Qu=function(){pw()&&window.document&&(Np=window,Hr=Np.document,Ea=Hr.documentElement,ys=Zu("div")||{style:{}},Zu("div"),Vt=za(Vt),ii=Vt+"Origin",ys.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",$g=!!za("perspective"),qf=ri.core.reverting,Wf=1)},zp=function(e){var t=e.ownerSVGElement,n=Zu("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Ea.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Ea.removeChild(n),s},Gp=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Zg=function(e){var t,n;try{t=e.getBBox()}catch{t=zp(e),n=1}return t&&(t.width||t.height)||n||(t=zp(e)),t&&!t.width&&!t.x&&!t.y?{x:+Gp(e,["x","cx","x1"])||0,y:+Gp(e,["y","cy","y1"])||0,width:0,height:0}:t},Qg=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Zg(e))},rs=function(e,t){if(t){var n=e.style,i;t in Er&&t!==ii&&(t=Vt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(jf,"-$1").toLowerCase())):n.removeAttribute(t)}},Wr=function(e,t,n,i,s,a){var o=new ni(e._pt,t,n,0,1,a?Yg:Xg);return e._pt=o,o.b=i,o.e=s,e._props.push(n),o},Vp={deg:1,rad:1,turn:1},Cw={grid:1,flex:1},ss=function r(e,t,n,i){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=ys.style,l=mw.test(t),c=e.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),f=100,u=i==="px",d=i==="%",g,_,m,p;if(i===a||!s||Vp[i]||Vp[a])return s;if(a!=="px"&&!u&&(s=r(e,t,n,"px")),p=e.getCTM&&Qg(e),(d||a==="%")&&(Er[t]||~t.indexOf("adius")))return g=p?e.getBBox()[l?"width":"height"]:e[h],$t(d?s/g*f:s/100*g);if(o[l?"width":"height"]=f+(u?a:i),_=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,p&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===Hr||!_.appendChild)&&(_=Hr.body),m=_._gsap,m&&d&&m.width&&l&&m.time===di.time&&!m.uncache)return $t(s/m.width*f);if(d&&(t==="height"||t==="width")){var b=e.style[t];e.style[t]=f+i,g=e[h],b?e.style[t]=b:rs(e,t)}else(d||a==="%")&&!Cw[_i(_,"display")]&&(o.position=_i(e,"position")),_===e&&(o.position="static"),_.appendChild(ys),g=ys[h],_.removeChild(ys),o.position="absolute";return l&&d&&(m=ws(_),m.time=di.time,m.width=_[h]),$t(u?g*s/f:g&&s?f/g*s:0)},dr=function(e,t,n,i){var s;return Wf||Qu(),t in er&&t!=="transform"&&(t=er[t],~t.indexOf(",")&&(t=t.split(",")[0])),Er[t]&&t!=="transform"?(s=Zo(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Dc(_i(e,ii))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Pc[t]&&Pc[t](e,t,n)||_i(e,t)||bg(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?ss(e,t,s,n)+n:s},Pw=function(e,t,n,i){if(!n||n==="none"){var s=za(t,e,1),a=s&&_i(e,s,1);a&&a!==n?(t=s,n=a):t==="borderColor"&&(n=_i(e,"borderTopColor"))}var o=new ni(this._pt,e.style,t,0,1,Wg),l=0,c=0,h,f,u,d,g,_,m,p,b,S,v,w;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=_i(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=e.style[t],e.style[t]=i,i=_i(e,t)||i,_?e.style[t]=_:rs(e,t)),h=[n,i],Og(h),n=h[0],i=h[1],u=n.match(va)||[],w=i.match(va)||[],w.length){for(;f=va.exec(i);)m=f[0],b=i.substring(l,f.index),g?g=(g+1)%5:(b.substr(-5)==="rgba("||b.substr(-5)==="hsla(")&&(g=1),m!==(_=u[c++]||"")&&(d=parseFloat(_)||0,v=_.substr((d+"").length),m.charAt(1)==="="&&(m=wa(d,m)+v),p=parseFloat(m),S=m.substr((p+"").length),l=va.lastIndex-S.length,S||(S=S||yi.units[t]||v,l===i.length&&(i+=S,o.e+=S)),v!==S&&(d=ss(e,t,_,S)||0),o._pt={_next:o._pt,p:b||c===1?b:",",s:d,c:p-d,m:g&&g<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?Yg:Xg;return dg.test(i)&&(o.e=0),this._pt=o,o},Hp={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Dw=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Hp[n]||n,t[1]=Hp[i]||i,t.join(" ")},Lw=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,a=n._gsap,o,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],Er[o]&&(l=1,o=o==="transformOrigin"?ii:Vt),rs(n,o);l&&(rs(n,Vt),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Zo(n,1),a.uncache=1,Kg(i)))}},Pc={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var a=e._pt=new ni(e._pt,t,n,0,0,Lw);return a.u=i,a.pr=-10,a.tween=s,e._props.push(n),1}}},$o=[1,0,0,1,0,0],e0={},t0=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Wp=function(e){var t=_i(e,Vt);return t0(t)?$o:t.substr(7).match(fg).map($t)},Xf=function(e,t){var n=e._gsap||ws(e),i=e.style,s=Wp(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?$o:s):(s===$o&&!e.offsetParent&&e!==Ea&&!n.svg&&(l=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,Ea.appendChild(e)),s=Wp(e),l?i.display=l:rs(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):Ea.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},ef=function(e,t,n,i,s,a){var o=e._gsap,l=s||Xf(e,!0),c=o.xOrigin||0,h=o.yOrigin||0,f=o.xOffset||0,u=o.yOffset||0,d=l[0],g=l[1],_=l[2],m=l[3],p=l[4],b=l[5],S=t.split(" "),v=parseFloat(S[0])||0,w=parseFloat(S[1])||0,M,T,x,E;n?l!==$o&&(T=d*m-g*_)&&(x=v*(m/T)+w*(-_/T)+(_*b-m*p)/T,E=v*(-g/T)+w*(d/T)-(d*b-g*p)/T,v=x,w=E):(M=Zg(e),v=M.x+(~S[0].indexOf("%")?v/100*M.width:v),w=M.y+(~(S[1]||S[0]).indexOf("%")?w/100*M.height:w)),i||i!==!1&&o.smooth?(p=v-c,b=w-h,o.xOffset=f+(p*d+b*_)-p,o.yOffset=u+(p*g+b*m)-b):o.xOffset=o.yOffset=0,o.xOrigin=v,o.yOrigin=w,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[ii]="0px 0px",a&&(Wr(a,o,"xOrigin",c,v),Wr(a,o,"yOrigin",h,w),Wr(a,o,"xOffset",f,o.xOffset),Wr(a,o,"yOffset",u,o.yOffset)),e.setAttribute("data-svg-origin",v+" "+w)},Zo=function(e,t){var n=e._gsap||new Bg(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=_i(e,ii)||"0",h,f,u,d,g,_,m,p,b,S,v,w,M,T,x,E,R,P,D,z,k,F,O,U,X,J,L,ee,he,Fe,ve,Pe;return h=f=u=_=m=p=b=S=v=0,d=g=1,n.svg=!!(e.getCTM&&Qg(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Vt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Vt]!=="none"?l[Vt]:"")),i.scale=i.rotate=i.translate="none"),T=Xf(e,n.svg),n.svg&&(n.uncache?(X=e.getBBox(),c=n.xOrigin-X.x+"px "+(n.yOrigin-X.y)+"px",U=""):U=!t&&e.getAttribute("data-svg-origin"),ef(e,U||c,!!U||n.originIsAbsolute,n.smooth!==!1,T)),w=n.xOrigin||0,M=n.yOrigin||0,T!==$o&&(P=T[0],D=T[1],z=T[2],k=T[3],h=F=T[4],f=O=T[5],T.length===6?(d=Math.sqrt(P*P+D*D),g=Math.sqrt(k*k+z*z),_=P||D?fa(D,P)*gs:0,b=z||k?fa(z,k)*gs+_:0,b&&(g*=Math.abs(Math.cos(b*Ta))),n.svg&&(h-=w-(w*P+M*z),f-=M-(w*D+M*k))):(Pe=T[6],Fe=T[7],L=T[8],ee=T[9],he=T[10],ve=T[11],h=T[12],f=T[13],u=T[14],x=fa(Pe,he),m=x*gs,x&&(E=Math.cos(-x),R=Math.sin(-x),U=F*E+L*R,X=O*E+ee*R,J=Pe*E+he*R,L=F*-R+L*E,ee=O*-R+ee*E,he=Pe*-R+he*E,ve=Fe*-R+ve*E,F=U,O=X,Pe=J),x=fa(-z,he),p=x*gs,x&&(E=Math.cos(-x),R=Math.sin(-x),U=P*E-L*R,X=D*E-ee*R,J=z*E-he*R,ve=k*R+ve*E,P=U,D=X,z=J),x=fa(D,P),_=x*gs,x&&(E=Math.cos(x),R=Math.sin(x),U=P*E+D*R,X=F*E+O*R,D=D*E-P*R,O=O*E-F*R,P=U,F=X),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,p=180-p),d=$t(Math.sqrt(P*P+D*D+z*z)),g=$t(Math.sqrt(O*O+Pe*Pe)),x=fa(F,O),b=Math.abs(x)>2e-4?x*gs:0,v=ve?1/(ve<0?-ve:ve):0),n.svg&&(U=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!t0(_i(e,Vt)),U&&e.setAttribute("transform",U))),Math.abs(b)>90&&Math.abs(b)<270&&(s?(d*=-1,b+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,b+=b<=0?180:-180)),t=t||n.uncache,n.x=h-((n.xPercent=h&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-h)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=f-((n.yPercent=f&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=u+a,n.scaleX=$t(d),n.scaleY=$t(g),n.rotation=$t(_)+o,n.rotationX=$t(m)+o,n.rotationY=$t(p)+o,n.skewX=b+o,n.skewY=S+o,n.transformPerspective=v+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[ii]=Dc(c)),n.xOffset=n.yOffset=0,n.force3D=yi.force3D,n.renderTransform=n.svg?Uw:$g?n0:Fw,n.uncache=0,n},Dc=function(e){return(e=e.split(" "))[0]+" "+e[1]},Gh=function(e,t,n){var i=Dn(t);return $t(parseFloat(t)+parseFloat(ss(e,"x",n+"px",i)))+i},Fw=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,n0(e,t)},ps="0deg",ao="0px",ms=") ",n0=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,h=n.rotationY,f=n.rotationX,u=n.skewX,d=n.skewY,g=n.scaleX,_=n.scaleY,m=n.transformPerspective,p=n.force3D,b=n.target,S=n.zOrigin,v="",w=p==="auto"&&e&&e!==1||p===!0;if(S&&(f!==ps||h!==ps)){var M=parseFloat(h)*Ta,T=Math.sin(M),x=Math.cos(M),E;M=parseFloat(f)*Ta,E=Math.cos(M),a=Gh(b,a,T*E*-S),o=Gh(b,o,-Math.sin(M)*-S),l=Gh(b,l,x*E*-S+S)}m!==ao&&(v+="perspective("+m+ms),(i||s)&&(v+="translate("+i+"%, "+s+"%) "),(w||a!==ao||o!==ao||l!==ao)&&(v+=l!==ao||w?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+ms),c!==ps&&(v+="rotate("+c+ms),h!==ps&&(v+="rotateY("+h+ms),f!==ps&&(v+="rotateX("+f+ms),(u!==ps||d!==ps)&&(v+="skew("+u+", "+d+ms),(g!==1||_!==1)&&(v+="scale("+g+", "+_+ms),b.style[Vt]=v||"translate(0, 0)"},Uw=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,h=n.skewY,f=n.scaleX,u=n.scaleY,d=n.target,g=n.xOrigin,_=n.yOrigin,m=n.xOffset,p=n.yOffset,b=n.forceCSS,S=parseFloat(a),v=parseFloat(o),w,M,T,x,E;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Ta,c*=Ta,w=Math.cos(l)*f,M=Math.sin(l)*f,T=Math.sin(l-c)*-u,x=Math.cos(l-c)*u,c&&(h*=Ta,E=Math.tan(c-h),E=Math.sqrt(1+E*E),T*=E,x*=E,h&&(E=Math.tan(h),E=Math.sqrt(1+E*E),w*=E,M*=E)),w=$t(w),M=$t(M),T=$t(T),x=$t(x)):(w=f,x=u,M=T=0),(S&&!~(a+"").indexOf("px")||v&&!~(o+"").indexOf("px"))&&(S=ss(d,"x",a,"px"),v=ss(d,"y",o,"px")),(g||_||m||p)&&(S=$t(S+g-(g*w+_*T)+m),v=$t(v+_-(g*M+_*x)+p)),(i||s)&&(E=d.getBBox(),S=$t(S+i/100*E.width),v=$t(v+s/100*E.height)),E="matrix("+w+","+M+","+T+","+x+","+S+","+v+")",d.setAttribute("transform",E),b&&(d.style[Vt]=E)},Iw=function(e,t,n,i,s){var a=360,o=vn(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?gs:1),c=l-i,h=i+c+"deg",f,u;return o&&(f=s.split("_")[1],f==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),f==="cw"&&c<0?c=(c+a*kp)%a-~~(c/a)*a:f==="ccw"&&c>0&&(c=(c-a*kp)%a-~~(c/a)*a)),e._pt=u=new ni(e._pt,t,n,i,c,_w),u.e=h,u.u="deg",e._props.push(n),u},qp=function(e,t){for(var n in t)e[n]=t[n];return e},Nw=function(e,t,n){var i=qp({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,h,f,u,d,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Vt]=t,o=Zo(n,1),rs(n,Vt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Vt],a[Vt]=t,o=Zo(n,1),a[Vt]=c);for(l in Er)c=i[l],h=o[l],c!==h&&s.indexOf(l)<0&&(d=Dn(c),g=Dn(h),f=d!==g?ss(n,l,c,g):parseFloat(c),u=parseFloat(h),e._pt=new ni(e._pt,o,l,f,u-f,$u),e._pt.u=g||0,e._props.push(l));qp(o,i)};ti("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",a=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(o){return e<2?r+o:"border"+o+r});Pc[e>1?"border"+r:r]=function(o,l,c,h,f){var u,d;if(arguments.length<4)return u=a.map(function(g){return dr(o,g,c)}),d=u.join(" "),d.split(u[0]).length===5?u[0]:d;u=(h+"").split(" "),d={},a.forEach(function(g,_){return d[g]=u[_]=u[_]||u[(_-1)/2|0]}),o.init(l,d,f)}});var i0={name:"css",register:Qu,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var a=this._props,o=e.style,l=n.vars.startAt,c,h,f,u,d,g,_,m,p,b,S,v,w,M,T,x,E;Wf||Qu(),this.styles=this.styles||Jg(e),x=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(h=t[_],!(ui[_]&&zg(_,t,n,i,e,s)))){if(d=typeof h,g=Pc[_],d==="function"&&(h=h.call(n,i,e,s),d=typeof h),d==="string"&&~h.indexOf("random(")&&(h=Xo(h)),g)g(this,e,_,h,n)&&(T=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),h+="",Kr.lastIndex=0,Kr.test(c)||(m=Dn(c),p=Dn(h),p?m!==p&&(c=ss(e,_,c,p)+p):m&&(h+=m)),this.add(o,"setProperty",c,h,i,s,0,0,_),a.push(_),x.push(_,0,o[_]);else if(d!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,e,s):l[_],vn(c)&&~c.indexOf("random(")&&(c=Xo(c)),Dn(c+"")||c==="auto"||(c+=yi.units[_]||Dn(dr(e,_))||""),(c+"").charAt(1)==="="&&(c=dr(e,_))):c=dr(e,_),u=parseFloat(c),b=d==="string"&&h.charAt(1)==="="&&h.substr(0,2),b&&(h=h.substr(2)),f=parseFloat(h),_ in er&&(_==="autoAlpha"&&(u===1&&dr(e,"visibility")==="hidden"&&f&&(u=0),x.push("visibility",0,o.visibility),Wr(this,o,"visibility",u?"inherit":"hidden",f?"inherit":"hidden",!f)),_!=="scale"&&_!=="transform"&&(_=er[_],~_.indexOf(",")&&(_=_.split(",")[0]))),S=_ in Er,S){if(this.styles.save(_),E=h,d==="string"&&h.substring(0,6)==="var(--"){if(h=_i(e,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var R=e.style.perspective;e.style.perspective=h,h=_i(e,"perspective"),R?e.style.perspective=R:rs(e,"perspective")}f=parseFloat(h)}if(v||(w=e._gsap,w.renderTransform&&!t.parseTransform||Zo(e,t.parseTransform),M=t.smoothOrigin!==!1&&w.smooth,v=this._pt=new ni(this._pt,o,Vt,0,1,w.renderTransform,w,0,-1),v.dep=1),_==="scale")this._pt=new ni(this._pt,w,"scaleY",w.scaleY,(b?wa(w.scaleY,b+f):f)-w.scaleY||0,$u),this._pt.u=0,a.push("scaleY",_),_+="X";else if(_==="transformOrigin"){x.push(ii,0,o[ii]),h=Dw(h),w.svg?ef(e,h,0,M,0,this):(p=parseFloat(h.split(" ")[2])||0,p!==w.zOrigin&&Wr(this,w,"zOrigin",w.zOrigin,p),Wr(this,o,_,Dc(c),Dc(h)));continue}else if(_==="svgOrigin"){ef(e,h,1,M,0,this);continue}else if(_ in e0){Iw(this,w,_,u,b?wa(u,b+h):h);continue}else if(_==="smoothOrigin"){Wr(this,w,"smooth",w.smooth,h);continue}else if(_==="force3D"){w[_]=h;continue}else if(_==="transform"){Nw(this,h,e);continue}}else _ in o||(_=za(_)||_);if(S||(f||f===0)&&(u||u===0)&&!gw.test(h)&&_ in o)m=(c+"").substr((u+"").length),f||(f=0),p=Dn(h)||(_ in yi.units?yi.units[_]:m),m!==p&&(u=ss(e,_,c,p)),this._pt=new ni(this._pt,S?w:o,_,u,(b?wa(u,b+f):f)-u,!S&&(p==="px"||_==="zIndex")&&t.autoRound!==!1?xw:$u),this._pt.u=p||0,S&&E!==h?(this._pt.b=c,this._pt.e=E,this._pt.r=vw):m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=bw);else if(_ in o)Pw.call(this,e,_,c,b?b+h:h);else if(_ in e)this.add(e,_,c||e[_],b?b+h:h,i,s);else if(_!=="parseTransform"){Uf(_,h);continue}S||(_ in o?x.push(_,0,o[_]):typeof e[_]=="function"?x.push(_,2,e[_]()):x.push(_,1,c||e[_])),a.push(_)}}T&&qg(this)},render:function(e,t){if(t.tween._time||!qf())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:dr,aliases:er,getSetter:function(e,t,n){var i=er[t];return i&&i.indexOf(",")<0&&(t=i),t in Er&&t!==ii&&(e._gsap.x||dr(e,"x"))?n&&Op===n?t==="scale"?ww:Mw:(Op=n||{})&&(t==="scale"?Ew:Tw):e.style&&!Df(e.style[t])?Sw:~t.indexOf("-")?yw:Vf(e,t)},core:{_removeProperty:rs,_getMatrix:Xf}};ri.utils.checkPrefix=za;ri.core.getStyleSaver=Jg;(function(r,e,t,n){var i=ti(r+","+e+","+t,function(s){Er[s]=1});ti(e,function(s){yi.units[s]="deg",e0[s]=1}),er[i[13]]=r+","+e,ti(n,function(s){var a=s.split(":");er[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");ti("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){yi.units[r]="px"});ri.registerPlugin(i0);var Jr=ri.registerPlugin(i0)||ri;Jr.core.Tween;var Ow=/[achlmqstvz]|(-?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/ig,kw=/[\+\-]?\d*\.?\d+e[\+\-]?\d+/ig,Bw=Math.PI/180,Nl=Math.sin,Ol=Math.cos,Ao=Math.abs,oo=Math.sqrt,zw=function(e){return typeof e=="number"},jp=1e5,Nr=function(e){return Math.round(e*jp)/jp||0},Xp=function(e){return e.closed=Math.abs(e[0]-e[e.length-2])<.001&&Math.abs(e[1]-e[e.length-1])<.001};function Gw(r,e,t,n,i,s,a){for(var o=r.length,l,c,h,f,u;--o>-1;)for(l=r[o],c=l.length,h=0;h<c;h+=2)f=l[h],u=l[h+1],l[h]=f*e+u*n+s,l[h+1]=f*t+u*i+a;return r._dirty=1,r}function Vw(r,e,t,n,i,s,a,o,l){if(!(r===o&&e===l)){t=Ao(t),n=Ao(n);var c=i%360*Bw,h=Ol(c),f=Nl(c),u=Math.PI,d=u*2,g=(r-o)/2,_=(e-l)/2,m=h*g+f*_,p=-f*g+h*_,b=m*m,S=p*p,v=b/(t*t)+S/(n*n);v>1&&(t=oo(v)*t,n=oo(v)*n);var w=t*t,M=n*n,T=(w*M-w*S-M*b)/(w*S+M*b);T<0&&(T=0);var x=(s===a?-1:1)*oo(T),E=x*(t*p/n),R=x*-(n*m/t),P=(r+o)/2,D=(e+l)/2,z=P+(h*E-f*R),k=D+(f*E+h*R),F=(m-E)/t,O=(p-R)/n,U=(-m-E)/t,X=(-p-R)/n,J=F*F+O*O,L=(O<0?-1:1)*Math.acos(F/oo(J)),ee=(F*X-O*U<0?-1:1)*Math.acos((F*U+O*X)/oo(J*(U*U+X*X)));isNaN(ee)&&(ee=u),!a&&ee>0?ee-=d:a&&ee<0&&(ee+=d),L%=d,ee%=d;var he=Math.ceil(Ao(ee)/(d/4)),Fe=[],ve=ee/he,Pe=4/3*Nl(ve/2)/(1+Ol(ve/2)),Y=h*t,ne=f*t,re=f*-n,Ce=h*n,be;for(be=0;be<he;be++)i=L+be*ve,m=Ol(i),p=Nl(i),F=Ol(i+=ve),O=Nl(i),Fe.push(m-Pe*p,p+Pe*m,F+Pe*O,O-Pe*F,F,O);for(be=0;be<Fe.length;be+=2)m=Fe[be],p=Fe[be+1],Fe[be]=m*Y+p*re+z,Fe[be+1]=m*ne+p*Ce+k;return Fe[be-2]=o,Fe[be-1]=l,Fe}}function Hw(r){var e=(r+"").replace(kw,function(E){var R=+E;return R<1e-4&&R>-1e-4?0:R}).match(Ow)||[],t=[],n=0,i=0,s=2/3,a=e.length,o=0,l="ERROR: malformed path: "+r,c,h,f,u,d,g,_,m,p,b,S,v,w,M,T,x=function(R,P,D,z){b=(D-R)/3,S=(z-P)/3,_.push(R+b,P+S,D-b,z-S,D,z)};if(!r||!isNaN(e[0])||isNaN(e[1]))return console.log(l),t;for(c=0;c<a;c++)if(w=d,isNaN(e[c])?(d=e[c].toUpperCase(),g=d!==e[c]):c--,f=+e[c+1],u=+e[c+2],g&&(f+=n,u+=i),c||(m=f,p=u),d==="M")_&&(_.length<8?t.length-=1:o+=_.length,Xp(_)),n=m=f,i=p=u,_=[f,u],t.push(_),c+=2,d="L";else if(d==="C")_||(_=[0,0]),g||(n=i=0),_.push(f,u,n+e[c+3]*1,i+e[c+4]*1,n+=e[c+5]*1,i+=e[c+6]*1),c+=6;else if(d==="S")b=n,S=i,(w==="C"||w==="S")&&(b+=n-_[_.length-4],S+=i-_[_.length-3]),g||(n=i=0),_.push(b,S,f,u,n+=e[c+3]*1,i+=e[c+4]*1),c+=4;else if(d==="Q")b=n+(f-n)*s,S=i+(u-i)*s,g||(n=i=0),n+=e[c+3]*1,i+=e[c+4]*1,_.push(b,S,n+(f-n)*s,i+(u-i)*s,n,i),c+=4;else if(d==="T")b=n-_[_.length-4],S=i-_[_.length-3],_.push(n+b,i+S,f+(n+b*1.5-f)*s,u+(i+S*1.5-u)*s,n=f,i=u),c+=2;else if(d==="H")x(n,i,n=f,i),c+=1;else if(d==="V")x(n,i,n,i=f+(g?i-n:0)),c+=1;else if(d==="L"||d==="Z")d==="Z"&&(f=m,u=p,_.closed=!0),(d==="L"||Ao(n-f)>.5||Ao(i-u)>.5)&&(x(n,i,f,u),d==="L"&&(c+=2)),n=f,i=u;else if(d==="A"){if(M=e[c+4],T=e[c+5],b=e[c+6],S=e[c+7],h=7,M.length>1&&(M.length<3?(S=b,b=T,h--):(S=T,b=M.substr(2),h-=2),T=M.charAt(1),M=M.charAt(0)),v=Vw(n,i,+e[c+1],+e[c+2],+e[c+3],+M,+T,(g?n:0)+b*1,(g?i:0)+S*1),c+=h,v)for(h=0;h<v.length;h++)_.push(v[h]);n=_[_.length-2],i=_[_.length-1]}else console.log(l);return c=_.length,c<6?(t.pop(),c=0):Xp(_),t.totalPoints=o+c,t}function Ww(r){zw(r[0])&&(r=[r]);var e="",t=r.length,n,i,s,a;for(i=0;i<t;i++){for(a=r[i],e+="M"+Nr(a[0])+","+Nr(a[1])+" C",n=a.length,s=2;s<n;s++)e+=Nr(a[s++])+","+Nr(a[s++])+" "+Nr(a[s++])+","+Nr(a[s++])+" "+Nr(a[s++])+","+Nr(a[s])+" ";a.closed&&(e+="z")}return e}var Kn,r0,s0=function(){return Kn||typeof window<"u"&&(Kn=window.gsap)&&Kn.registerPlugin&&Kn},Yp=function(){Kn=s0(),Kn?(Kn.registerEase("_CE",Wa.create),r0=1):console.warn("Please gsap.registerPlugin(CustomEase)")},qw=1e20,kl=function(e){return~~(e*1e3+(e<0?-.5:.5))/1e3},jw=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/gi,Xw=/[cLlsSaAhHvVtTqQ]/g,Yw=function(e){var t=e.length,n=qw,i;for(i=1;i<t;i+=6)+e[i]<n&&(n=+e[i]);return n},Kw=function(e,t,n){!n&&n!==0&&(n=Math.max(+e[e.length-1],+e[1]));var i=+e[0]*-1,s=-n,a=e.length,o=1/(+e[a-2]+i),l=-t||(Math.abs(+e[a-1]-+e[1])<.01*(+e[a-2]-+e[0])?Yw(e)+s:+e[a-1]+s),c;for(l?l=1/l:l=-o,c=0;c<a;c+=2)e[c]=(+e[c]+i)*o,e[c+1]=(+e[c+1]+s)*l},Jw=function r(e,t,n,i,s,a,o,l,c,h,f){var u=(e+n)/2,d=(t+i)/2,g=(n+s)/2,_=(i+a)/2,m=(s+o)/2,p=(a+l)/2,b=(u+g)/2,S=(d+_)/2,v=(g+m)/2,w=(_+p)/2,M=(b+v)/2,T=(S+w)/2,x=o-e,E=l-t,R=Math.abs((n-o)*E-(i-l)*x),P=Math.abs((s-o)*E-(a-l)*x),D;return h||(h=[{x:e,y:t},{x:o,y:l}],f=1),h.splice(f||h.length-1,0,{x:M,y:T}),(R+P)*(R+P)>c*(x*x+E*E)&&(D=h.length,r(e,t,u,d,b,S,M,T,c,h,f),r(M,T,v,w,m,p,o,l,c,h,f+1+(h.length-D))),h},Wa=(function(){function r(t,n,i){r0||Yp(),this.id=t,this.setData(n,i)}var e=r.prototype;return e.setData=function(n,i){i=i||{},n=n||"0,0,1,1";var s=n.match(jw),a=1,o=[],l=[],c=i.precision||1,h=c<=1,f,u,d,g,_,m,p,b,S;if(this.data=n,(Xw.test(n)||~n.indexOf("M")&&n.indexOf("C")<0)&&(s=Hw(n)[0]),f=s.length,f===4)s.unshift(0,0),s.push(1,1),f=8;else if((f-2)%6)throw"Invalid CustomEase";for((+s[0]!=0||+s[f-2]!=1)&&Kw(s,i.height,i.originY),this.segment=s,g=2;g<f;g+=6)u={x:+s[g-2],y:+s[g-1]},d={x:+s[g+4],y:+s[g+5]},o.push(u,d),Jw(u.x,u.y,+s[g],+s[g+1],+s[g+2],+s[g+3],d.x,d.y,1/(c*2e5),o,o.length-1);for(f=o.length,g=0;g<f;g++)p=o[g],b=o[g-1]||p,(p.x>b.x||b.y!==p.y&&b.x===p.x||p===b)&&p.x<=1?(b.cx=p.x-b.x,b.cy=p.y-b.y,b.n=p,b.nx=p.x,h&&g>1&&Math.abs(b.cy/b.cx-o[g-2].cy/o[g-2].cx)>2&&(h=0),b.cx<a&&(b.cx?a=b.cx:(b.cx=.001,g===f-1&&(b.x-=.001,a=Math.min(a,.001),h=0)))):(o.splice(g--,1),f--);if(f=1/a+1|0,_=1/f,m=0,p=o[0],h){for(g=0;g<f;g++)S=g*_,p.nx<S&&(p=o[++m]),u=p.y+(S-p.x)/p.cx*p.cy,l[g]={x:S,cx:_,y:u,cy:0,nx:9},g&&(l[g-1].cy=u-l[g-1].y);m=o[o.length-1],l[f-1].cy=m.y-u,l[f-1].cx=m.x-l[l.length-1].x}else{for(g=0;g<f;g++)p.nx<g*_&&(p=o[++m]),l[g]=p;m<o.length-1&&(l[g-1]=o[o.length-2])}return this.ease=function(v){var w=l[v*f|0]||l[f-1];return w.nx<v&&(w=w.n),w.y+(v-w.x)/w.cx*w.cy},this.ease.custom=this,this.id&&Kn&&Kn.registerEase(this.id,this.ease),this},e.getSVGData=function(n){return r.getSVGData(this,n)},r.create=function(n,i,s){return new r(n,i,s).ease},r.register=function(n){Kn=n,Yp()},r.get=function(n){return Kn.parseEase(n)},r.getSVGData=function(n,i){i=i||{};var s=i.width||100,a=i.height||100,o=i.x||0,l=(i.y||0)+a,c=Kn.utils.toArray(i.path)[0],h,f,u,d,g,_,m,p,b,S;if(i.invert&&(a=-a,l=0),typeof n=="string"&&(n=Kn.parseEase(n)),n.custom&&(n=n.custom),n instanceof r)h=Ww(Gw([n.segment.slice(0)],s,0,0,-a,o,l));else{for(h=[o,l],m=Math.max(5,(i.precision||1)*200),d=1/m,m+=2,p=5/m,b=kl(o+d*s),S=kl(l+n(d)*-a),f=(S-l)/(b-o),u=2;u<m;u++)g=kl(o+u*d*s),_=kl(l+n(u*d)*-a),(Math.abs((_-S)/(g-b)-f)>p||u===m-1)&&(h.push(b,S),f=(_-S)/(g-b)),b=g,S=_;h="M"+h.join(",")}return c&&c.setAttribute("d",h),h},r})();Wa.version="3.15.1";Wa.headless=!0;s0()&&Kn.registerPlugin(Wa);Jr.registerPlugin(Wa);const $w=Wa.create("reveal","M0,0 C0.32,0 0.3,1 1,1"),Kp=Jr.parseEase("power4.in"),Zw=Jr.parseEase("expo.out"),Ri=(r,e,t)=>Zt.smoothstep(r,e,t);function Qw(){const r=new en,e=[];for(let n=0;n<Ft.streaks;n++){const i=Math.random()*Math.PI*2,s=Math.random(),a=Math.random();e.push(i,s,a,0,i,s,a,1)}r.setAttribute("position",new Et(e,4));const t=new ob(r,new Xt({depthTest:!1,depthWrite:!1,transparent:!0,blending:es,uniforms:{speed:{value:0},time:{value:0},extent:{value:1}},vertexShader:`uniform float time,speed,extent;varying float alpha;
     void main(){
       float z=fract(position.y+time*(.65+position.z*.4));
       float r=.08+z*z*1.6;
       float head=mod(float(gl_VertexID),2.);
       vec2 p=vec2(cos(position.x),sin(position.x))*r*(1.+head*speed*extent*.35);
       gl_Position=vec4(p.x*projectionMatrix[0][0]/projectionMatrix[1][1],p.y,0.,1.);
       alpha=speed*z*position.z*(1.-head*.85);
     }`,fragmentShader:"varying float alpha;void main(){gl_FragColor=vec4(2.,1.37,.85,alpha);}"}));return t.frustumCulled=!1,t.renderOrder=10,t}class eE{t=0;speed=0;lines=Qw();update(e,t,n,i,s,a,o){const{phase:l,reduced:c,gentle:h}=Ye(),f=s.uniforms;this.t=l==="warp"?Math.min(o?8.5:4.9,this.t+e*8.5/Ft.warpDuration):0;const u=this.t,d=Kp(Zt.clamp(u-1,0,1))*(1-Zw(Zt.clamp((u-5)/3.5,0,1)));this.speed=c?0:Math.max(d,a?.43:0),f.speed.value=this.speed,f.halo.value=c||u>=2?0:.57*$w(Math.min(1,u))+.43*Ri(u,1,2),f.trip.value=c?0:Ri(u,2.65,3.94)*(1-Ri(u,5.22,6.7)),f.flash.value=h||c?0:Ri(u,1.82,2)*(1-Ri(u,2,2.33)),f.fade.value=c?Ri(u,0,3)*(1-Ri(u,5.1,8.5)):0,f.time.value=t,f.focus.value=n.position.z,n.fov=60+this.speed*(Ft.maxFov-60),n.updateProjectionMatrix(),this.lines.visible=this.speed>0;const g=this.lines.material.uniforms;g.speed.value=this.speed,g.time.value=t,g.extent.value=Ft.streakLength,i.scale.setScalar(1-Ri(u,0,1.4)+Ri(u,6.1,8.5)),!c&&u>0&&(u<5?(n.position.x+=Math.sin(Math.min(u,2)*1.57)*1.9,n.lookAt(0,3.45,0),n.translateZ(-n.position.z*.93*Kp(Zt.clamp(u-1,0,1)))):n.position.y+=3*(1-Ri(u,5,8.5)),n.rotateZ(Math.sin(t*65)*d*.012)),u>0&&document.documentElement.style.setProperty("--bars",`${Ri(u,0,1)*(1-Ri(u,6,8.5))*8}vh`)}}function tE(r,e){let t=0;for(const s of r)t+=s*s;if(t/r.length<12e-5)return 0;let n=0,i=!1;for(let s=Math.floor(e/650);s<Math.min(r.length/2,e/75);s++){let a=0,o=0,l=0;for(let h=0;h<r.length-s;h+=2){const f=r[h],u=r[h+s];a+=f*u,o+=f*f,l+=u*u}const c=a/Math.sqrt(o*l+1e-9);if(i&&c<n&&n>.72)return e/(s-1);i=c>n,n=c}return 0}class nE{node;bands=new N;bins=new Uint8Array(512);constructor(e){this.node=e.createAnalyser(),this.node.fftSize=1024,this.node.smoothingTimeConstant=.86}sample(){this.node.getByteFrequencyData(this.bins);const e=(t,n)=>{let i=0;for(let s=t;s<n;s++)i+=this.bins[s];return Math.min(1,i/(n-t)/175)};return this.bands.set(e(1,5),e(5,24),e(24,94))}}class iE{constructor(e,t,n,i,s){this.ctx=e,this.index=t;const{root:a,stems:o}=jn[t];this.layers=o.map((c,h)=>Sn(e,h<2?n:i)),this.next=Ma(e.currentTime+(t===4?3.6:0));const l=o[1]==="solo"?[1]:o[1]==="chorus"?[.5,1,1.5,2,2.003]:[1,1.004,1.5];for(const c of l){const h=new Ia(e,this.layers[1],a*c);h.vowel(.22),h.sing(a*c,.84/Math.sqrt(l.length)),this.choir.push(h),this.roots.push(a*c)}for(const c of[.5,.502,1.5]){const h=e.createOscillator();h.frequency.value=a*c,h.type=o[0]==="brass"?"triangle":"sine",h.connect(this.layers[0]),h.start(),this.pad.push(h)}s.then(c=>{if(this.closed)return;const h=o[2]==="flute";this.pluck=new c.PolySynth(c.Synth,{oscillator:{type:h?"sine":"triangle"},envelope:{attack:h?.28:.012,decay:.45,sustain:h?.66:.15,release:1.94}}).connect(this.layers[2])})}ctx;index;layers;choir=[];pad=[];next=0;beat=0;pluck;closed=!1;roots=[];update(e,t,n){const{currentTime:i}=this.ctx,{root:s,stems:a}=jn[this.index],o=.68+.24*Math.sin(.65*i)+.08*Math.sin(.24*i),l=[.088,(.69+e*.47)*o,.19,.085*e,.09+t*.16],c=this.index===4&&i<this.next;if(this.layers.forEach((d,g)=>Wt(d.gain,c||a[g]==="silence"?0:l[g]*Ft.stems*n,i,n===0?.09:.73)),i+.1<this.next||this.index===4||!n)return;const h=this.next<i?Ma(i):this.next,f=this.beat++%16;if(this.next=h+mi,f%4===0&&this.choir.forEach(d=>d.vowel(.1+Math.random()*.65,h)),Math.random()<.36)return;const u=[1,1.5,2,2.25,1.5,1.3333,1,1.5];if(f%(a[2]==="harp"?1:4)===0){const d=s*u[(f+Math.floor(this.beat/16))%8];this.pluck?.triggerAttackRelease(d,a[2]==="flute"?1.55:.52,h,.64),a[2]==="flute"&&this.strike(2,d*2.006,h,.9,.16)}f%4===0&&this.strike(3,a[3]==="wood"?294:s*.42,h,.53,1,!0),(f===6||f===13||a[4]==="bells"&&f%3===0)&&(this.strike(4,s*u[f%8]*3,h,2,.72),this.strike(4,s*u[f%8]*6.011,h,1.25,.24))}answer(e){const t=Ma(this.ctx.currentTime,2);this.choir.forEach((n,i)=>{const s=t+mi/4*i;n.vowel(.72,s),n.source.frequency.cancelScheduledValues(t),Wt(n.source.frequency,e*(i%2?.75:.5),s,.34),Wt(n.source.frequency,this.roots[i],s+1.6,.6)})}strike(e,t,n,i,s,a=!1){const o=this.ctx.createOscillator(),l=Sn(this.ctx,this.layers[e]);o.frequency.setValueAtTime(t,n),a&&o.frequency.exponentialRampToValueAtTime(t*.54,n+.23),l.gain.setValueAtTime(0,n),l.gain.linearRampToValueAtTime(s,n+.019),l.gain.exponentialRampToValueAtTime(1e-4,n+i),o.connect(l),o.start(n),o.stop(n+i+.01)}dispose(){this.closed=!0,this.pluck?.dispose(),this.choir.forEach(e=>e.dispose()),this.pad.forEach(e=>e.stop()),this.layers.forEach(e=>e.disconnect())}}class rE{ctx=new AudioContext;spectrum=new nE(this.ctx);master=Sn(this.ctx,this.ctx.destination);mix=Sn(this.ctx,this.spectrum.node,1);singer=new Ia(this.ctx,this.mix,220);god=this.panner();shrine=this.panner();harmony=new HM(this.ctx,this.mix,this.shrine);tone=mm(()=>import("./esm.B4_z7ZI7.js"),[]).then(e=>(e.setContext(new e.Context(this.ctx)),e));stems;chorus=[];previous=0;mic;analyser=this.ctx.createAnalyser();waveform=new Float32Array(2048);lastSample=0;detected;unsubscribe;request=0;constructor(){const e=this.ctx;e.resume();const t=e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,this.spectrum.node.connect(t).connect(this.master);const n=e.createConvolver(),i=e.createBuffer(2,e.sampleRate*4,e.sampleRate);for(let a=0;a<2;a++){const o=i.getChannelData(a);for(let l=0;l<o.length;l++)o[l]=(Math.random()*2-1)*(1-l/o.length)**3}n.buffer=i,this.mix.connect(n).connect(Sn(e,this.spectrum.node,.47));const s=()=>Wt(this.master.gain,Ye().muted?0:Ye().volume,e.currentTime,.04);s(),this.unsubscribe=Oi.subscribe(s)}panner(){const e=this.ctx.createPanner();return e.panningModel="HRTF",e.refDistance=7,e.rolloffFactor=.44,e.connect(this.mix),e}async microphone(e){const t=++this.request;if(this.mic?.mediaStream.getTracks().forEach(i=>i.stop()),this.mic?.disconnect(),this.mic=void 0,this.detected=void 0,Ut({mic:!1}),!e)return;const n=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,autoGainControl:!1}});if(t!==this.request){n.getTracks().forEach(i=>i.stop());return}this.mic=this.ctx.createMediaStreamSource(n),this.mic.connect(this.analyser),Ut({mic:!0})}pitch(e){if(!this.mic)return e;if(this.ctx.currentTime-this.lastSample>.05){this.lastSample=this.ctx.currentTime,this.analyser.getFloatTimeDomainData(this.waveform);const t=tE(this.waveform,this.ctx.sampleRate),n=12*Math.log2(t/293.66);this.detected=t?(n-12*Math.round(n/12))/7:void 0}return this.detected??e}sweep(){const e=this.ctx,t=e.currentTime,n=Ft.warpDuration/8.5,i=e.createBiquadFilter();i.frequency.setValueAtTime(85,t),i.frequency.exponentialRampToValueAtTime(11200,t+4.7*n),i.connect(this.mix);const s=e.createBuffer(1,Math.ceil(2*n*e.sampleRate),e.sampleRate),a=s.getChannelData(0);for(let l=0;l<a.length;l++)a[l]=(Math.random()*2-1)*(l/a.length)**3;const o=e.createBufferSource();o.buffer=s,o.connect(Sn(e,i,Ft.warp*.8)),o.start(t);for(const[l,c,h,f,u,d]of[[55,880,.44,5,.3,"sawtooth"],[112,31,2,4.5,1.5,"sine"],[146,587,1.2,5.4,.38,"triangle"]]){const g=e.createOscillator(),_=Sn(e,i),m=t+h*n,p=t+f*n;g.type=d,g.frequency.setValueAtTime(l,m),g.frequency.exponentialRampToValueAtTime(c,p),_.gain.setValueAtTime(1e-5,m),_.gain.exponentialRampToValueAtTime(Ft.warp*u,l>c?m+.035:p-.8),_.gain.exponentialRampToValueAtTime(1e-5,p),g.connect(_),g.start(m),g.stop(p)}}update(e,t,n,i,s){const a=this.ctx.currentTime,o=Ye().phase==="choir";this.stems?.index!==e&&(this.stems?.dispose(),this.stems=new iE(this.ctx,e,this.god,this.shrine,this.tone),this.stems.strike(1,jn[e].root*2,a+.25,4,.66)),n>0&&this.previous===0&&this.sweep(),this.previous=n;for(const c of[this.god,this.shrine])Wt(c.positionX,-t.x,a),Wt(c.positionY,3.5-t.y,a),Wt(c.positionZ,-t.z+(c===this.god?0:3),a);const l=n>0&&n<5?0:o?.3:1;return this.stems.update(Math.max(0,1-t.z/36),i.charge,l*(1-i.blend*.58)),this.singer.sing(Gu(i.sounding),i.charge*Ft.voice),this.harmony.update(i,s,Ye().phase==="drift"||Ye().phase==="explore",!!(Ye().awake&1),o),o&&!this.chorus.length?jn.forEach((c,h)=>{if(!(Ye().awake&1<<h))return;const f=this.panner();f.positionX.value=(h-2)*2,f.positionZ.value=-5;const u=new Ia(this.ctx,f,c.root);Wt(u.out.gain,.052,a+h*.72,1.2),this.chorus.push(u)}):!o&&this.chorus.length&&(this.harmony.silence(),this.chorus.forEach(c=>c.dispose()),this.chorus=[]),this.spectrum.sample()}release(e,t,n,i){const s=Gu(e);t?(this.stems?.answer(s),this.harmony.release(s,n,i)):this.stems?.strike(1,s,this.ctx.currentTime,.8,.42),this.singer.sing(s,0)}dispose(){this.microphone(!1),this.unsubscribe(),this.stems?.dispose(),this.harmony.dispose(),this.singer.dispose(),this.chorus.forEach(e=>e.dispose()),this.ctx.close()}}let cn;function a0(){cn??=new rE}function sE(){cn?.dispose(),cn=void 0}const o0=[{name:"Hope",night:"#050920",haze:"#465d9b",light:"#ffc582",pitches:[146.83,220,293.66,329.63,440],prayers:["Come, Emmanuel. Keep a small light burning in me while I wait.","God of the long night, stay with those who have no news yet.","Jesus, give me courage for the next small thing, even when I cannot see the road.","Lord, let the kindness I have received become a shelter for someone else.","God of dawn, help me trust what is growing beyond my sight."],questions:["What are you waiting for that you rarely say aloud?","Remember a time when someone waited with you. What did they do?","What small beginning needs your care today?","Who could use a word of encouragement before the day ends?","Where have you noticed light returning?"]},{name:"Peace",night:"#041217",haze:"#347376",light:"#beffed",pitches:[98,146.83,196,293.66,392],prayers:["Prince of Peace, quiet the argument I keep rehearsing.","Christ, guard those who lie awake tonight. Give them a place of rest.","God, soften my first answer. Help me listen a moment longer.","Lord, bring safety to those who have had to leave home.","Jesus, teach me how to begin again after a hard conversation."],questions:["What could you put down for the length of one breath?","Where in your body are you still carrying the day?","Whose voice is hardest for you to hear right now?","What would it mean to make the first move toward peace?","Recall a place where you felt safe. What sounds were there?"]},{name:"Joy",night:"#1b091b",haze:"#9c536e",light:"#ffe1bd",pitches:[130.81,196,261.63,329.63,392],prayers:["Lord, open my eyes to the gifts hidden in an ordinary day.","Christ, make room in me for laughter, even beside sorrow.","God of Mary’s song, help me rejoice in another person’s good news.","Jesus, let gratitude take shape in something I do today.","God of the shepherds, meet me in the middle of my work."],questions:["What brought a smile to your face before you thought about it?","Whose good news could you celebrate today?","What familiar sound would you miss if it disappeared?","Which ordinary moment would you like to linger in?","What is one gift you could share without spending anything?"]},{name:"Love",night:"#190d09",haze:"#985b36",light:"#ffe5a0",pitches:[110,164.81,220,293.66,440],prayers:["Jesus, born among strangers, help me make room at my table.","God, hold the person I miss. Let them know they are loved.","Emmanuel, help me notice the person at the edge of the room.","Christ, teach me to receive care as freely as I offer it.","Lord, give my hands one quiet act of kindness to do."],questions:["Who made room for you when it cost them something?","Whose name comes to mind in this silence?","Who might be alone this Advent?","What care have you been reluctant to accept?","Where could you offer your time without asking for anything back?"]}],Ro=40,Co=25,Lc=Ro*Co,Qo=(r,e)=>(r%e+e)%e;function aE(r){return{x:Math.floor(r/250)*10+r%10,z:Math.floor(r%250/10)}}function go(r,e){return r=Qo(r,Ro),Math.floor(r/10)*250+10*Qo(e,Co)+r%10}function tf(r){const e=Math.floor(r/250),t=o0[e];let n=(r+1)*457;const i=()=>(n=n*16807%2147483647)/2147483647;return{id:r,region:e,season:t,...aE(r),prayer:t.prayers[(r+Math.floor(r/10))%5],question:t.questions[(3*r+Math.floor(r/5))%5],pillars:6+2*Math.floor(i()*6),radius:3+i()*3,height:3.2+i()*6,incline:i()*.68,spin:i()*Math.PI*2,detune:i()*8-4,breath:7+i()*6}}class oE extends Im{observer=new Yn(55,1,.1,133);location=new Ve;target=new Ve;sites=Array.from({length:Lc},(e,t)=>tf(t));place=this.sites[0];neighbourhood=new pi;centre=new Ve;flame=Ua("#ffba56",4.6);core=Ua("#fff5c0",1.2);sun=new Ym(16765067,60,15);night=new ke;haze=new ke;t=0;voidMaterial=new Xt({depthWrite:!1,side:Un,uniforms:{night:{value:this.night},haze:{value:this.haze},time:{value:0}},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:lg});constructor(e){super(),this.place=this.sites[e],this.location.set(this.place.x,this.place.z),this.target.copy(this.location),this.night.set(this.place.season.night),this.haze.set(this.place.season.haze),this.fog=new Bc(this.haze,.033),this.add(new vt(new nl(118,32,24),this.voidMaterial)),this.add(this.neighbourhood),this.populate(),this.sun.position.set(0,4,1),this.flame.position.set(0,3.6,.2),this.core.position.copy(this.flame.position),this.add(this.flame,this.core,this.sun,new qm(14477311,6702148,1.6));const t=new en;t.setAttribute("position",new Et(Array.from({length:6e3},()=>Math.random()*60-30),3)),this.add(new zc(t,new zm({size:.028,color:"#ffe7ad",transparent:!0,opacity:.77})))}populate(){for(const o of this.neighbourhood.children)o instanceof Ho&&(o.geometry.dispose(),o.material.dispose(),o.dispose());this.neighbourhood.clear(),this.centre.copy(this.location).round();const e=[],t=[],n=[],i=[];for(let o=-3;o<=3;o++)for(let l=-3;l<=3;l++){const c=this.sites[go(this.centre.x+o,this.centre.y+l)];i.push(new ke(c.season.light));const h=o*18,f=l*18,u=c.radius;for(let d=0;d<c.pillars;d++){const g=Math.PI*(.09+.82*d/(c.pillars-1)),_=c.height*(.52+.46*Math.sin(g)+.18*Math.sin(d*2+c.spin)),m=.21+.07*Math.cos(d+c.spin);e.push([h+u*Math.cos(g),_/2-1,f-u*Math.sin(g),m,_,m,0,c.spin])}for(const d of[1.33,1.4,1.92+c.incline])t.push([h,3.6,f,d,d,d,c.spin,c.incline,c.incline*.4]);n.push([h,3.6,f,.1,.42,.1,0,c.spin])}Qn(this.neighbourhood,new Si(.4,1,1,6),new Vs({color:"#25304a",roughness:.51}),e);const s=Qn(this.neighbourhood,new Gs(1,.007,4,80),new xi,t),a=Qn(this.neighbourhood,new Sr,new xi,n);i.forEach((o,l)=>{for(let c=0;c<3;c++)s.setColorAt(l*3+c,o);a.setColorAt(l,o.multiplyScalar(3))})}draw(e,t,n,i,s,a){this.place.id!==n&&(this.place=this.sites[n],this.target.x+=Qo(this.place.x-this.target.x+Ro/2,Ro)-Ro/2,this.target.y+=Qo(this.place.z-this.target.y+Co/2,Co)-Co/2,this.location.distanceTo(this.target)>2&&this.location.copy(this.target));const o=s?1:1-Math.exp(-i*3.7);this.location.lerp(this.target,o),this.location.distanceTo(this.centre)>.71&&this.populate(),this.neighbourhood.position.set((this.centre.x-this.location.x)*18,0,(this.centre.y-this.location.y)*18);const{season:l,breath:c}=this.place;this.haze.lerp(new ke(l.haze),o),this.night.lerp(new ke(l.night),o),this.fog&&this.fog.color.copy(this.haze),this.t+=s?0:i;const h=.5+.5*Math.sin(this.t*Math.PI*2/c);this.flame.material.color.set(l.light),this.flame.scale.setScalar((4+h+a)*Math.max(0,1-this.target.distanceTo(this.location))),this.core.visible=this.flame.scale.x>2,this.voidMaterial.uniforms.time.value=this.t,this.observer.aspect=innerWidth/innerHeight,this.observer.fov=60+Math.max(0,1-this.observer.aspect)*15,this.observer.updateProjectionMatrix(),this.observer.position.set(.42*Math.sin(this.t*.14),1.9,11),this.observer.lookAt(0,.7,0),t.uniforms.time.value=this.t,t.render(e,this,this.observer)}}function lo(r){r.traverse(e=>{if(e instanceof il&&e.getRenderTarget().dispose(),e instanceof Ho&&e.dispose(),e instanceof vt||e instanceof zc||e instanceof Ou){e instanceof Ou||e.geometry.dispose();for(const t of[e.material].flat())t.map?.dispose(),t.dispose()}}),r.removeFromParent()}function lE(r){const e=new bM({canvas:r,powerPreference:"high-performance"}),t=new Im,n=new UM,i=n.camera,s=new FM,a=new Xt({side:Un,depthWrite:!1,uniforms:{time:{value:0},night:{value:new ke("#050507")},haze:{value:new ke("#384e73")}},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:lg}),o=new vt(new nl(95,32,20),a);t.add(o,i),i.add(s);const l=new _1(e),c=new eE,h=new Map;t.add(c.lines);let f,u=!1,d,g=!1,_=!1,m=matchMedia("(pointer:coarse)").matches,p=0,b=0,S=0;function v(){if(f){const L=f.index===2?.21:1;f.motes.geometry.setDrawRange(0,Math.floor(Ft.particles*L*(m?.44:1))),f.water?.getRenderTarget().setSize(m?384:768,m?256:512)}c.lines.geometry.setDrawRange(0,2*Math.floor(Ft.streaks*(m?.42:1)))}function w(L){f&&lo(f);const ee=L.index,he=jn[ee];f=L,t.add(f),l.uniforms.quiet.value=+(ee===4),t.fog=new Bc(he.haze,he.fog),a.uniforms.night.value.set(he.night),a.uniforms.haze.value.set(he.haze),n.reset(he.path[0],he.path[1],!!f.sanctuary),F.reset(),v(),Ut({realm:ee})}const M=()=>Ut({error:"The realm could not be loaded. Check your connection and reload."}),T=new Image;T.src=innerWidth>innerHeight?"./nave.webp":"./portrait.webp";let x=0;function E(){u||Ut({load:++x*20})}const R=L=>L.then(ee=>(E(),ee));Promise.all([R(Sp(0)),R(l.load()),R(T.decode()),R(document.fonts.load('600 56px "Plus Jakarta Sans Variable"'))]).then(([L])=>{u||(h.set(0,L),w(new Fh(0,L)),n.update(0,0,F),s.update(0,n.offset,i.aspect,0),f.update(0,0),l.render(e,t,i),E())}).catch(M);function P(){i.aspect=innerWidth/innerHeight,i.updateProjectionMatrix(),e.setPixelRatio(Math.min(devicePixelRatio,m?1:Ye().quality==="High"?2:1.65)),e.setSize(innerWidth,innerHeight),l.resize(r.width,r.height,m),v()}P(),window.addEventListener("resize",P);let D=performance.now(),z=0,k=0;const F=new LM(r,()=>{if(!f||f.pitch.flight)return;const{sounding:L,held:ee,resonant:he,powered:Fe}=f.pitch,ve=f.sing(s.getWorldPosition(new N));r.dataset.resonant="false",cn?.release(L,ve||he,ee,Fe)}),O=Oi.subscribe((L,ee)=>{L.menu&&!ee.menu&&(F.reset(),f&&(f.pitch.charge=f.pitch.held=0),cn?.singer.sing(293.66,0),cn?.harmony.silence()),L.quality!==ee.quality&&(m=L.quality==="Low"||L.quality==="Auto"&&matchMedia("(pointer:coarse)").matches,P())});let U;function X(L){if(L.code==="Backquote"){if(U){U.show(U._hidden);return}mm(async()=>{const{GUI:ee}=await import("./lil-gui.esm.BT54_8FO.js");return{GUI:ee}},[]).then(({GUI:ee})=>{u||(U=new ee({title:"Cantor · live tuning"}),U.add(Ft,"warpDuration",6,9),U.add(Ft,"maxFov",60,125),U.add(Ft,"streakLength",.1,4),U.add(Ft,"bloom",0,2),U.add(Ft,"damping",1,9),U.add(Ft,"pitchTolerance",.03,.4),U.add(Ft,"voice",0,.3),U.add(Ft,"stems",0,.35))})}}let J;return e.setAnimationLoop(L=>{const ee=Zt.clamp((L-D)*.001,0,.32);D=L;const he=Ye().reflection;if(J&&he===void 0&&(lo(J),J=void 0),!f||Ye().menu||Ye().phase==="warning"||Ye().phase==="intro"&&he===void 0||document.hidden)return;if(Ye().quality==="Auto"&&(b++,p+=ee,p>=2)){const ne=b/p;S=ne>56?S+1:0,(!m&&ne<44||m&&S>=5)&&(m=!m,P(),S=0),b=p=0}if(he!==void 0){J??=new oE(he),J.draw(e,l,he,ee,Ye().reduced,cn?.spectrum.sample().y??0);return}const Fe=Ye().destination;if(Fe!==void 0&&(w(new Fh(Fe,h.get(Fe))),Ut({destination:void 0})),Ye().phase==="warp"&&!g){g=!0;const ne=f.index+1;Sp(ne).then(re=>{u||(h.set(ne,re),d=new Fh(ne,re))}).catch(M)}z+=ee,F.tick(ee);const ve=f.pitch;ve.advanceWave(ee)&&ve.complete&&Ye().phase==="drift"&&(F.reset(),cn?.harmony.silence(),f.index===4&&f.gather(h),Ut({phase:f.index===4?"choir":Ye().warned?"warp":"warning",awake:Ye().awake|1<<f.index})),ve.update(cn?.ctx.currentTime??z,ee,F.held,F.held&&cn?cn.pitch(F.pitch):F.pitch);const Y=c.t>=5&&c.t<8.5?.28+.72*Zt.smoothstep(c.t,5,8.5):1;if(k+=ee*Y*(Ye().reduced?.46:1),f.update(k,ee),r.dataset.step!==String(ve.step)&&(r.dataset.step=String(ve.step)),r.dataset.resonant!==String(ve.resonant)&&(r.dataset.resonant=String(ve.resonant)),n.update(ee*Y,k,F),Ye().phase==="choir"){const ne=Zt.smoothstep(f.finale,0,6);i.position.z=Zt.lerp(i.position.z,Zt.clamp(15/i.aspect,19,28),ne),i.lookAt(0,3.3,0)}if(f.sanctuary){const ne=ZM(i.position,n.velocity);if(Ye().phase==="explore"){i.position.y=Math.max(i.position.y,.48-3.4*Math.sin(i.rotation.x));const re=document.getElementById("explore-guide");re&&(re.dataset.edge=String(ne>.66))}f.sanctuary.update(Ye().phase==="choir"?.72:ve.energy,ne,ve.beat)}if(s.update(k,n.offset,i.aspect,ve.charge,ve.blend,ve.beat),s.ensemble(Ye().awake,ve.energy,ve.beat,k,Ye().reduced||Ye().gentle),r.dataset.power=String(ve.powered),s.visible=Ye().phase!=="choir"||f.finale<2,Ye().phase==="choir"&&(s.position.y-=Zt.smoothstep(f.finale,0,2)*1.7),Ye().phase==="drift"){const ne=innerHeight/(2*Math.tan(Math.PI/6)*3.4);NM(r,ve,innerWidth/2+ne*s.position.x,innerHeight/2-ne*s.position.y)}c.update(ee,z,i,s,l,F.boost,!!d||_),cn&&l.uniforms.bands.value.copy(cn.update(f.index,i.position,c.t,ve,n.offset.x)),l.link(s,f.shrine,i,ve,Ye().phase==="drift",Ye().reduced||Ye().gentle),c.t>=5&&d&&(w(d),d=void 0,_=!0),c.t>=8.5&&(Ut({phase:"drift"}),g=_=!1),r.dataset.realm!==String(f.index)&&(r.dataset.realm=String(f.index)),r.dataset.phase!==Ye().phase&&(r.dataset.phase=Ye().phase),a.uniforms.time.value=k,l.render(e,t,i)}),()=>{u=!0,O(),U?.destroy(),window.removeEventListener("keydown",X),sE(),e.setAnimationLoop(null),F.dispose(),window.removeEventListener("resize",P),lo(t),J&&lo(J),d&&lo(d),l.dispose(),e.dispose()}}class cE{constructor(e,t,n){this.ctx=e,this.room=n,this.bus=Sn(e,t,.8);for(let i=0;i<10;i++){const s=e.createStereoPanner();s.pan.value=(i%2?1:-1)*(.13+i*.061),s.connect(this.bus);const a=new Ia(e,s,n.season.pitches[i>>1]);this.singers.push(a)}this.move(n),this.timer=window.setInterval(()=>this.schedule(),180)}ctx;singers=[];bus;timer;scan;phrase=0;next=0;room;move(e){this.room=e;const t=this.ctx.currentTime;this.scan&&(this.scan.gain.cancelScheduledValues(t),Wt(this.scan.gain,0,t,.085)),this.singers.forEach((n,i)=>{const s=n.out.gain;if(typeof s.cancelAndHoldAtTime=="function")s.cancelAndHoldAtTime(t);else{const a=s.value;s.cancelScheduledValues(t),s.setValueAtTime(a,t)}Wt(n.out.gain,0,t,.35),Wt(n.source.frequency,e.season.pitches[i>>1]*2**((e.detune+(i%2?4:-4))/1200),t,.45)}),this.phrase=0,this.next=t+.12,this.schedule()}schedule(){const e=this.ctx.currentTime;if(e+.25<this.next)return;const{breath:t,season:n}=this.room,i=Math.max(e+.025,this.next),s=this.phrase%4===3,a=t*(.89+Math.random()*.22);if(this.next=i+a+(s?2+Math.random()*3:0),this.singers.forEach((o,l)=>{if(l>3&&(s||Math.random()<.26))return;const c=i+l*.081+Math.random()*.38;o.vowel(.1+Math.random()*.67,c);const h=.033*(1.25-l*.065)*(s?.52:1),f=o.out.gain;f.setValueAtTime(1e-4,c),f.linearRampToValueAtTime(h,c+a*(.24+Math.random()*.16)),f.exponentialRampToValueAtTime(1e-4,i+a*(.83+Math.random()*.16))}),!s){const o=this.ctx.createBiquadFilter();o.type="bandpass",o.Q.value=3;const l=n.pitches[2]*3;o.frequency.setValueAtTime(l*.5,i),o.frequency.exponentialRampToValueAtTime(l*1.7,i+a);const c=Sn(this.ctx,this.bus);this.scan=c,c.gain.setValueAtTime(0,i),c.gain.linearRampToValueAtTime(.008,i+a*.46),c.gain.linearRampToValueAtTime(0,i+a),o.connect(c);for(const h of[0,1.25+Math.random()*2]){const f=this.ctx.createOscillator();f.frequency.value=l+h,f.connect(o),f.start(i),f.stop(i+a)}}this.phrase++}dispose(){clearInterval(this.timer),Wt(this.bus.gain,0,this.ctx.currentTime,.1),window.setTimeout(()=>{this.singers.forEach(e=>e.dispose()),this.bus.disconnect()},600)}}const l0="lantern-choir:advent";function hE(){try{const r=Number(localStorage.getItem(l0));if(Number.isInteger(r)&&r>=0&&r<Lc)return r}catch{}return 0}function uE({id:r}){const e=xn.useRef(null),t=xn.useRef(void 0),{muted:n,volume:i}=Oi(),[s,a]=xn.useState("Prayer"),o=tf(r),l=()=>{Ut({reflection:void 0}),requestAnimationFrame(()=>document.querySelector(".reflect-link")?.focus())},c=h=>Ut({reflection:Qo(h,Lc)});return xn.useEffect(()=>{const h=e.current;return h.showModal(),()=>{h.close(),t.current?.dispose(),t.current=void 0}},[]),xn.useEffect(()=>{const h=tf(r);t.current?t.current.move(h):cn&&(t.current=new cE(cn.ctx,cn.mix,h));try{localStorage.setItem(l0,String(r))}catch{}},[r]),$.jsxs("dialog",{className:"vigil","aria-label":"Advent reflections",ref:e,onCancel:h=>{h.preventDefault(),l()},onKeyDown:h=>{if(h.target instanceof HTMLInputElement)return;const{x:f,z:u}=o,d={ArrowRight:go(f+1,u),ArrowLeft:go(f-1,u),ArrowUp:go(f,u-1),ArrowDown:go(f,u+1)};h.key in d&&(h.preventDefault(),c(d[h.key]))},children:[$.jsxs("div",{className:"vigil-top",children:[$.jsx("button",{onClick:l,children:"← Lantern Choir"}),$.jsxs("div",{className:"flex items-center gap-3",children:[$.jsx("button",{"aria-pressed":n,onClick:()=>Ut({muted:!n}),children:n?"Unmute":"Mute"}),$.jsx("input",{"aria-label":"Choir volume",type:"range",min:"0",max:"1",step:".01",value:i,onChange:h=>Ut({volume:+h.target.value,muted:!1})})]})]}),$.jsxs("section",{className:"contemplation",children:[$.jsxs("div",{className:"label",children:["Advent · Week ",o.region+1]}),$.jsx("nav",{"aria-label":"Advent themes",children:o0.map((h,f)=>$.jsx("button",{"aria-pressed":o.region===f,onClick:()=>c(f*250+r%250),children:h.name},h.name))}),$.jsx("div",{"aria-live":"polite","aria-atomic":"true",children:$.jsx("p",{children:s==="Prayer"?o.prayer:s==="Reflection"?o.question:""},`${r}:${s}`)}),$.jsx("nav",{"aria-label":"Practice",children:["Prayer","Reflection","Listen"].map(h=>$.jsx("button",{"aria-pressed":s===h,onClick:()=>a(h),children:h},h))}),$.jsxs("div",{className:"wayfinder",children:[$.jsx("button",{"aria-label":"Previous sanctuary",onClick:()=>c(r-1),children:"←"}),$.jsxs("span",{children:["Sanctuary ",r+1," / ",Lc]}),$.jsx("button",{"aria-label":"Next sanctuary",onClick:()=>c(r+1),children:"→"})]})]})]})}function fE(){const r=Oi(e=>e.load);return $.jsxs("div",{className:`loading ${r===100?"done":""}`,role:"progressbar","aria-label":"Loading the void","aria-valuenow":r,children:[$.jsx("span",{className:"point"}),$.jsxs("span",{className:"label",children:[r,"%"]})]})}function dE({enter:r}){const{load:e,phase:t,reduced:n,reflection:i}=Oi(),s=xn.useRef(null);return xn.useEffect(()=>{const a=s.current;if(n)return;const o=c=>{if(c.pointerType!=="mouse")return;const h=a.getBoundingClientRect();Jr.to(a,{x:(c.clientX-h.left-h.width/2)*.095,y:(c.clientY-h.top-h.height/2)*.25,duration:.44,overwrite:!0})},l=()=>{Jr.to(a,{x:0,y:0,duration:.64,overwrite:!0})};return a.addEventListener("pointermove",o),a.addEventListener("pointerleave",l),()=>{a.removeEventListener("pointermove",o),a.removeEventListener("pointerleave",l),Jr.killTweensOf(a)}},[n]),$.jsxs("main",{className:`cover ${e===100?"ready":""} ${t==="intro"&&i===void 0?"":"depart"}`,inert:t!=="intro"||e<100||i!==void 0,children:[$.jsx("div",{className:"painting"}),$.jsx("div",{className:"breath"}),$.jsx("div",{"aria-hidden":!0,className:"flecks",children:Array.from({length:70},(a,o)=>$.jsx("i",{style:{left:`${o*137.5%101}%`,top:`${o*61.93%99}%`,animationDelay:`-${o*.73}s`,animationDuration:`${6+o%9}s`}},o))}),$.jsx("div",{className:"title",children:$.jsx("h1",{children:"Lantern Choir"})}),$.jsx("div",{className:"invitation",children:$.jsx("button",{id:"enter",ref:s,className:"action label",onClick:r,children:"Enter the Void"})}),$.jsx("button",{className:"reflect-link",onClick:()=>{window.AudioContext&&a0(),Oi.setState({reflection:hE()})},children:"Advent reflections"}),$.jsxs("div",{className:"phones label flex items-center justify-center gap-3",children:[$.jsx("svg",{width:"17",height:"17",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6","aria-hidden":!0,children:$.jsx("path",{d:"M3 15v-3a9 9 0 0 1 18 0v3M7 12H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2zm10 0h2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2z"})}),"Headphones recommended"]}),$.jsxs("footer",{className:"byline",children:["Built by NLT143 RESEARCH and"," ",$.jsx("a",{href:"https://x.com/davidtphung",target:"_blank",rel:"noopener noreferrer",children:"@davidtphung"})]})]})}function pE(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function mE(r,e,t){return e&&pE(r.prototype,e),r}var Mn,ac,Zn,qr,jr,Aa,c0,_s,Ra,h0,_r,Gi,u0,f0=function(){return Mn||typeof window<"u"&&(Mn=window.gsap)&&Mn.registerPlugin&&Mn},d0=1,Sa=[],at=[],ir=[],Po=Date.now,nf=function(e,t){return t},gE=function(){var e=Ra.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,at),i.push.apply(i,ir),at=n,ir=i,nf=function(a,o){return t[a](o)}},$r=function(e,t){return~ir.indexOf(e)&&ir[ir.indexOf(e)+1][t]},Do=function(e){return!!~h0.indexOf(e)},zn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},Bn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Bl="scrollLeft",zl="scrollTop",rf=function(){return _r&&_r.isPressed||at.cache++},Fc=function(e,t){var n=function i(s){if(s||s===0){d0&&Zn.history.scrollRestoration!=="manual"&&(Zn.history.scrollRestoration="manual");var a=_r&&_r.isPressed;s=i.v=Math.round(s)||(_r&&_r.iOS?1:0),e(s),i.cacheID=at.cache,a&&nf("ss",s)}else(t||at.cache!==i.cacheID||nf("ref"))&&(i.cacheID=at.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},qn={s:Bl,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Fc(function(r){return arguments.length?Zn.scrollTo(r,hn.sc()):Zn.pageXOffset||qr[Bl]||jr[Bl]||Aa[Bl]||0})},hn={s:zl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:qn,sc:Fc(function(r){return arguments.length?Zn.scrollTo(qn.sc(),r):Zn.pageYOffset||qr[zl]||jr[zl]||Aa[zl]||0})},Xn=function(e,t){return(t&&t._ctx&&t._ctx.selector||Mn.utils.toArray)(e)[0]||(typeof e=="string"&&Mn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},_E=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},as=function(e,t){var n=t.s,i=t.sc;Do(e)&&(e=qr.scrollingElement||jr);var s=at.indexOf(e),a=i===hn.sc?1:2;!~s&&(s=at.push(e)-1),at[s+a]||zn(e,"scroll",rf);var o=at[s+a],l=o||(at[s+a]=Fc($r(e,n),!0)||(Do(e)?i:Fc(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,o||(l.smooth=Mn.getProperty(e,"scrollBehavior")==="smooth"),l},sf=function(e,t,n){var i=e,s=e,a=Po(),o=a,l=t||50,c=Math.max(500,l*3),h=function(g,_){var m=Po();_||m-a>l?(s=i,i=g,o=a,a=m):n?i+=g:i=s+(g-s)/(m-o)*(a-o)},f=function(){s=i=n?0:i,o=a=0},u=function(g){var _=o,m=s,p=Po();return(g||g===0)&&g!==i&&h(g),a===o||p-o>c?0:(i+(n?m:-m))/((n?p:a)-_)*1e3};return{update:h,reset:f,getVelocity:u}},co=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Jp=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},p0=function(){Ra=Mn.core.globals().ScrollTrigger,Ra&&Ra.core&&gE()},m0=function(e){return Mn=e||f0(),!ac&&Mn&&typeof document<"u"&&document.body&&(Zn=window,qr=document,jr=qr.documentElement,Aa=qr.body,h0=[Zn,qr,jr,Aa],Mn.utils.clamp,u0=Mn.core.context||function(){},_s="onpointerenter"in Aa?"pointer":"mouse",c0=Qt.isTouch=Zn.matchMedia&&Zn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Zn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Gi=Qt.eventTypes=("ontouchstart"in jr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in jr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return d0=0},500),ac=1),Ra||p0(),ac};qn.op=hn;at.cache=0;var Qt=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){ac||m0(Mn)||console.warn("Please gsap.registerPlugin(Observer)"),Ra||p0();var i=n.tolerance,s=n.dragMinimum,a=n.type,o=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,f=n.onStop,u=n.onStopDelay,d=n.ignore,g=n.wheelSpeed,_=n.event,m=n.onDragStart,p=n.onDragEnd,b=n.onDrag,S=n.onPress,v=n.onRelease,w=n.onRight,M=n.onLeft,T=n.onUp,x=n.onDown,E=n.onChangeX,R=n.onChangeY,P=n.onChange,D=n.onToggleX,z=n.onToggleY,k=n.onHover,F=n.onHoverEnd,O=n.onMove,U=n.ignoreCheck,X=n.isNormalizer,J=n.onGestureStart,L=n.onGestureEnd,ee=n.onWheel,he=n.onEnable,Fe=n.onDisable,ve=n.onClick,Pe=n.scrollSpeed,Y=n.capture,ne=n.allowClicks,re=n.lockAxis,Ce=n.onLockAxis;this.target=o=Xn(o)||jr,this.vars=n,d&&(d=Mn.utils.toArray(d)),i=i||1e-9,s=s||0,g=g||1,Pe=Pe||1,a=a||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Zn.getComputedStyle(Aa).lineHeight)||22);var be,xe,Ke,Re,Be,tt,He,q=this,ht=0,Bt=0,B=n.passive||!h&&n.passive!==!1,Ze=as(o,qn),Xe=as(o,hn),ut=Ze(),ge=Xe(),et=~a.indexOf("touch")&&!~a.indexOf("pointer")&&Gi[0]==="pointerdown",C=Do(o),y=o.ownerDocument||qr,V=[0,0,0],Z=[0,0,0],ie=0,pe=function(){return ie=Po()},ae=function(de,ze){return(q.event=de)&&d&&_E(de.target,d)||ze&&et&&de.pointerType!=="touch"||U&&U(de,ze)},K=function(){q._vx.reset(),q._vy.reset(),xe.pause(),f&&f(q)},te=function(){var de=q.deltaX=Jp(V),ze=q.deltaY=Jp(Z),oe=Math.abs(de)>=i,Ge=Math.abs(ze)>=i;P&&(oe||Ge)&&P(q,de,ze,V,Z),oe&&(w&&q.deltaX>0&&w(q),M&&q.deltaX<0&&M(q),E&&E(q),D&&q.deltaX<0!=ht<0&&D(q),ht=q.deltaX,V[0]=V[1]=V[2]=0),Ge&&(x&&q.deltaY>0&&x(q),T&&q.deltaY<0&&T(q),R&&R(q),z&&q.deltaY<0!=Bt<0&&z(q),Bt=q.deltaY,Z[0]=Z[1]=Z[2]=0),(Re||Ke)&&(O&&O(q),Ke&&(m&&Ke===1&&m(q),b&&b(q),Ke=0),Re=!1),tt&&!(tt=!1)&&Ce&&Ce(q),Be&&(ee(q),Be=!1),be=0},Se=function(de,ze,oe){V[oe]+=de,Z[oe]+=ze,q._vx.update(de),q._vy.update(ze),c?be||(be=requestAnimationFrame(te)):te()},Ae=function(de,ze){re&&!He&&(q.axis=He=Math.abs(de)>Math.abs(ze)?"x":"y",tt=!0),He!=="y"&&(V[2]+=de,q._vx.update(de,!0)),He!=="x"&&(Z[2]+=ze,q._vy.update(ze,!0)),c?be||(be=requestAnimationFrame(te)):te()},me=function(de){if(!ae(de,1)){de=co(de,h);var ze=de.clientX,oe=de.clientY,Ge=ze-q.x,Ue=oe-q.y,je=q.isDragging;q.x=ze,q.y=oe,(je||(Ge||Ue)&&(Math.abs(q.startX-ze)>=s||Math.abs(q.startY-oe)>=s))&&(Ke||(Ke=je?2:1),je||(q.isDragging=!0),Ae(Ge,Ue))}},ue=q.onPress=function(le){ae(le,1)||le&&le.button||(q.axis=He=null,xe.pause(),q.isPressed=!0,le=co(le),ht=Bt=0,q.startX=q.x=le.clientX,q.startY=q.y=le.clientY,q._vx.reset(),q._vy.reset(),zn(X?o:y,Gi[1],me,B,!0),q.deltaX=q.deltaY=0,S&&S(q))},_e=q.onRelease=function(le){if(!ae(le,1)){Bn(X?o:y,Gi[1],me,!0);var de=!isNaN(q.y-q.startY),ze=q.isDragging,oe=ze&&(Math.abs(q.x-q.startX)>3||Math.abs(q.y-q.startY)>3),Ge=co(le);!oe&&de&&(q._vx.reset(),q._vy.reset(),h&&ne&&Mn.delayedCall(.08,function(){if(Po()-ie>300&&!le.defaultPrevented){if(le.target.click)le.target.click();else if(y.createEvent){var Ue=y.createEvent("MouseEvents");Ue.initMouseEvent("click",!0,!0,Zn,1,Ge.screenX,Ge.screenY,Ge.clientX,Ge.clientY,!1,!1,!1,!1,0,null),le.target.dispatchEvent(Ue)}}})),q.isDragging=q.isGesturing=q.isPressed=!1,f&&ze&&!X&&xe.restart(!0),Ke&&te(),p&&ze&&p(q),v&&v(q,oe)}},qe=function(de){return de.touches&&de.touches.length>1&&(q.isGesturing=!0)&&J(de,q.isDragging)},Je=function(){return(q.isGesturing=!1)||L(q)},I=function(de){if(!ae(de)){var ze=Ze(),oe=Xe();Se((ze-ut)*Pe,(oe-ge)*Pe,1),ut=ze,ge=oe,f&&xe.restart(!0)}},ce=function(de){if(!ae(de)){de=co(de,h),ee&&(Be=!0);var ze=(de.deltaMode===1?l:de.deltaMode===2?Zn.innerHeight:1)*g;Se(de.deltaX*ze,de.deltaY*ze,0),f&&!X&&xe.restart(!0)}},Q=function(de){if(!ae(de)){var ze=de.clientX,oe=de.clientY,Ge=ze-q.x,Ue=oe-q.y;q.x=ze,q.y=oe,Re=!0,f&&xe.restart(!0),(Ge||Ue)&&Ae(Ge,Ue)}},Me=function(de){q.event=de,k(q)},fe=function(de){q.event=de,F(q)},se=function(de){return ae(de)||co(de,h)&&ve(q)};xe=q._dc=Mn.delayedCall(u||.25,K).pause(),q.deltaX=q.deltaY=0,q._vx=sf(0,50,!0),q._vy=sf(0,50,!0),q.scrollX=Ze,q.scrollY=Xe,q.isDragging=q.isGesturing=q.isPressed=!1,u0(this),q.enable=function(le){return q.isEnabled||(zn(C?y:o,"scroll",rf),a.indexOf("scroll")>=0&&zn(C?y:o,"scroll",I,B,Y),a.indexOf("wheel")>=0&&zn(o,"wheel",ce,B,Y),(a.indexOf("touch")>=0&&c0||a.indexOf("pointer")>=0)&&(zn(o,Gi[0],ue,B,Y),zn(y,Gi[2],_e),zn(y,Gi[3],_e),ne&&zn(o,"click",pe,!0,!0),ve&&zn(o,"click",se),J&&zn(y,"gesturestart",qe),L&&zn(y,"gestureend",Je),k&&zn(o,_s+"enter",Me),F&&zn(o,_s+"leave",fe),O&&zn(o,_s+"move",Q)),q.isEnabled=!0,q.isDragging=q.isGesturing=q.isPressed=Re=Ke=!1,q._vx.reset(),q._vy.reset(),ut=Ze(),ge=Xe(),le&&le.type&&ue(le),he&&he(q)),q},q.disable=function(){q.isEnabled&&(Sa.filter(function(le){return le!==q&&Do(le.target)}).length||Bn(C?y:o,"scroll",rf),q.isPressed&&(q._vx.reset(),q._vy.reset(),Bn(X?o:y,Gi[1],me,!0)),Bn(C?y:o,"scroll",I,Y),Bn(o,"wheel",ce,Y),Bn(o,Gi[0],ue,Y),Bn(y,Gi[2],_e),Bn(y,Gi[3],_e),Bn(o,"click",pe,!0),Bn(o,"click",se),Bn(y,"gesturestart",qe),Bn(y,"gestureend",Je),Bn(o,_s+"enter",Me),Bn(o,_s+"leave",fe),Bn(o,_s+"move",Q),q.isEnabled=q.isPressed=q.isDragging=!1,Fe&&Fe(q))},q.kill=q.revert=function(){q.disable();var le=Sa.indexOf(q);le>=0&&Sa.splice(le,1),_r===q&&(_r=0)},Sa.push(q),X&&Do(o)&&(_r=q),q.enable(_)},mE(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();Qt.version="3.15.1";Qt.create=function(r){return new Qt(r)};Qt.register=m0;Qt.getAll=function(){return Sa.slice()};Qt.getById=function(r){return Sa.filter(function(e){return e.vars.id===r})[0]};f0()&&Mn.registerPlugin(Qt);var Le,_a,st,xt,fi,bt,Yf,Uc,el,Lo,_o,Gl,Cn,Xc,af,Hn,$p,Zp,ba,g0,Vh,_0,Vn,of,b0,v0,Or,lf,Kf,Ca,Jf,Zr,cf,Hh,Vl=1,Pn=Date.now,Wh=Pn(),Ni=0,bo=0,Qp=function(e,t,n){var i=hi(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},em=function(e,t){return t&&(!hi(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},bE=function r(){return bo&&requestAnimationFrame(r)},tm=function(){return Xc=1},nm=function(){return Xc=0},Ji=function(e){return e},vo=function(e){return Math.round(e*1e5)/1e5||0},x0=function(){return typeof window<"u"},S0=function(){return Le||x0()&&(Le=window.gsap)&&Le.registerPlugin&&Le},Us=function(e){return!!~Yf.indexOf(e)},y0=function(e){return(e==="Height"?Jf:st["inner"+e])||fi["client"+e]||bt["client"+e]},M0=function(e){return $r(e,"getBoundingClientRect")||(Us(e)?function(){return uc.width=st.innerWidth,uc.height=Jf,uc}:function(){return mr(e)})},vE=function(e,t,n){var i=n.d,s=n.d2,a=n.a;return(a=$r(e,"getBoundingClientRect"))?function(){return a()[i]}:function(){return(t?y0(s):e["client"+s])||0}},xE=function(e,t){return!t||~ir.indexOf(e)?M0(e):function(){return uc}},tr=function(e,t){var n=t.s,i=t.d2,s=t.d,a=t.a;return Math.max(0,(n="scroll"+i)&&(a=$r(e,n))?a()-M0(e)()[s]:Us(e)?(fi[n]||bt[n])-y0(i):e[n]-e["offset"+i])},Hl=function(e,t){for(var n=0;n<ba.length;n+=3)(!t||~t.indexOf(ba[n+1]))&&e(ba[n],ba[n+1],ba[n+2])},hi=function(e){return typeof e=="string"},Ln=function(e){return typeof e=="function"},xo=function(e){return typeof e=="number"},bs=function(e){return typeof e=="object"},ho=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},da=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},pa=Math.abs,w0="left",E0="top",$f="right",Zf="bottom",Rs="width",Cs="height",Fo="Right",Uo="Left",Io="Top",No="Bottom",sn="padding",Di="margin",Ga="Width",Qf="Height",ln="px",Li=function(e){return st.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},SE=function(e){var t=Li(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},im=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},mr=function(e,t){var n=t&&Li(e)[af]!=="matrix(1, 0, 0, 1, 0, 0)"&&Le.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Ic=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},T0=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},yE=function(e){return function(t){return Le.utils.snap(T0(e),t)}},ed=function(e){var t=Le.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,a){a===void 0&&(a=.001);var o;if(!s)return t(i);if(s>0){for(i-=a,o=0;o<n.length;o++)if(n[o]>=i)return n[o];return n[o-1]}else for(o=n.length,i+=a;o--;)if(n[o]<=i)return n[o];return n[0]}:function(i,s,a){a===void 0&&(a=.001);var o=t(i);return!s||Math.abs(o-i)<a||o-i<0==s<0?o:t(s<0?i-e:i+e)}},ME=function(e){return function(t,n){return ed(T0(e))(t,n.direction)}},Wl=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},bn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},_n=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},ql=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},rm={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},jl={toggleActions:"play",anticipatePin:0},Nc={top:0,left:0,center:.5,bottom:1,right:1},oc=function(e,t){if(hi(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in Nc?Nc[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Xl=function(e,t,n,i,s,a,o,l){var c=s.startColor,h=s.endColor,f=s.fontSize,u=s.indent,d=s.fontWeight,g=xt.createElement("div"),_=Us(n)||$r(n,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,p=_?bt:n.tagName==="IFRAME"?n.contentDocument.body:n,b=e.indexOf("start")!==-1,S=b?c:h,v="border-color:"+S+";font-size:"+f+";color:"+S+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((m||l)&&_?"fixed;":"absolute;"),(m||l||!_)&&(v+=(i===hn?$f:Zf)+":"+(a+parseFloat(u))+"px;"),o&&(v+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),g._isStart=b,g.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),g.style.cssText=v,g.innerText=t||t===0?e+"-"+t:e,p.children[0]?p.insertBefore(g,p.children[0]):p.appendChild(g),g._offset=g["offset"+i.op.d2],lc(g,0,i,b),g},lc=function(e,t,n,i){var s={display:"block"},a=n[i?"os2":"p2"],o=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+a+Ga]=1,s["border"+o+Ga]=0,s[n.p]=t+"px",Le.set(e,s)},rt=[],hf={},tl,sm=function(){return Pn()-Ni>34&&(tl||(tl=requestAnimationFrame(yr)))},ma=function(){(!Vn||!Vn.isPressed||Vn.startX>bt.clientWidth)&&(at.cache++,Vn?tl||(tl=requestAnimationFrame(yr)):yr(),Ni||Ns("scrollStart"),Ni=Pn())},qh=function(){v0=st.innerWidth,b0=st.innerHeight},So=function(e){at.cache++,(e===!0||!Cn&&!_0&&!xt.fullscreenElement&&!xt.webkitFullscreenElement&&(!of||v0!==st.innerWidth||Math.abs(st.innerHeight-b0)>st.innerHeight*.25))&&Uc.restart(!0)},Is={},wE=[],A0=function r(){return _n(ot,"scrollEnd",r)||Ms(!0)},Ns=function(e){return Is[e]&&Is[e].map(function(t){return t()})||wE},ci=[],R0=function(e){for(var t=0;t<ci.length;t+=5)(!e||ci[t+4]&&ci[t+4].query===e)&&(ci[t].style.cssText=ci[t+1],ci[t].getBBox&&ci[t].setAttribute("transform",ci[t+2]||""),ci[t+3].uncache=1)},C0=function(){at.cache++,at.forEach(function(e){return Ln(e)&&(e.rec=e())})},td=function(e,t){var n;for(Hn=0;Hn<rt.length;Hn++)n=rt[Hn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Zr=!0,t&&R0(t),t||Ns("revert")},P0=function(e,t){at.cache++,(t||!Wn)&&at.forEach(function(n){return Ln(n)&&n.cacheID++&&(n.rec=0)}),hi(e)&&(Kf=e,st.history.scrollRestoration!==e&&(st.history.scrollRestoration=e))},Wn,Ps=0,am,EE=function(){if(am!==Ps){var e=am=Ps;requestAnimationFrame(function(){return e===Ps&&Ms(!0)})}},D0=function(){bt.appendChild(Ca),Jf=!Vn&&Ca.offsetHeight||st.innerHeight,bt.removeChild(Ca)},om=function(e){return el(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Ms=function(e,t){if(fi=xt.documentElement,bt=xt.body,Yf=[st,xt,fi,bt],Ni&&!e&&!Zr){bn(ot,"scrollEnd",A0);return}D0(),Wn=ot.isRefreshing=!0,Zr||C0();var n=Ns("refreshInit");g0&&ot.sort(),t||td(),at.forEach(function(i){Ln(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),rt.slice(0).forEach(function(i){return i.refresh()}),Zr=!1,rt.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",a=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-a),i.refresh()}}),cf=1,om(!0),rt.forEach(function(i){var s=tr(i.scroller,i._dir),a=i.vars.end==="max"||i._endClamp&&i.end>s,o=i._startClamp&&i.start>=s;(a||o)&&i.setPositions(o?s-1:i.start,a?Math.max(o?s:i.start+1,s):i.end,!0)}),om(!1),cf=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),at.forEach(function(i){Ln(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),P0(Kf,1),Uc.pause(),Ps++,Wn=2,yr(2),rt.forEach(function(i){return Ln(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Wn=ot.isRefreshing=!1,Ns("refresh")},uf=0,cc=1,Oo,yr=function(e){if(e===2||!Wn&&!Zr){ot.isUpdating=!0,Oo&&Oo.update(0);var t=rt.length,n=Pn(),i=n-Wh>=50,s=t&&rt[0].scroll();if(cc=uf>s?-1:1,Wn||(uf=s),i&&(Ni&&!Xc&&n-Ni>200&&(Ni=0,Ns("scrollEnd")),_o=Wh,Wh=n),cc<0){for(Hn=t;Hn-- >0;)rt[Hn]&&rt[Hn].update(0,i);cc=1}else for(Hn=0;Hn<t;Hn++)rt[Hn]&&rt[Hn].update(0,i);ot.isUpdating=!1}tl=0},ff=[w0,E0,Zf,$f,Di+No,Di+Fo,Di+Io,Di+Uo,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],hc=ff.concat([Rs,Cs,"boxSizing","max"+Ga,"max"+Qf,"position",Di,sn,sn+Io,sn+Fo,sn+No,sn+Uo]),TE=function(e,t,n){Pa(n);var i=e._gsap;if(i.spacerIsNative)Pa(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},jh=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=ff.length,a=t.style,o=e.style,l;s--;)l=ff[s],a[l]=n[l];a.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(a.display="inline-block"),o[Zf]=o[$f]="auto",a.flexBasis=n.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[Rs]=Ic(e,qn)+ln,a[Cs]=Ic(e,hn)+ln,a[sn]=o[Di]=o[E0]=o[w0]="0",Pa(i),o[Rs]=o["max"+Ga]=n[Rs],o[Cs]=o["max"+Qf]=n[Cs],o[sn]=n[sn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},AE=/([A-Z])/g,Pa=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,a;for((e.t._gsap||Le.core.getCache(e.t)).uncache=1;i<n;i+=2)a=e[i+1],s=e[i],a?t[s]=a:t[s]&&t.removeProperty(s.replace(AE,"-$1").toLowerCase())}},Yl=function(e){for(var t=hc.length,n=e.style,i=[],s=0;s<t;s++)i.push(hc[s],n[hc[s]]);return i.t=e,i},RE=function(e,t,n){for(var i=[],s=e.length,a=n?8:0,o;a<s;a+=2)o=e[a],i.push(o,o in t?t[o]:e[a+1]);return i.t=e.t,i},uc={left:0,top:0},lm=function(e,t,n,i,s,a,o,l,c,h,f,u,d,g){Ln(e)&&(e=e(l)),hi(e)&&e.substr(0,3)==="max"&&(e=u+(e.charAt(4)==="="?oc("0"+e.substr(3),n):0));var _=d?d.time():0,m,p,b;if(d&&d.seek(0),isNaN(e)||(e=+e),xo(e))d&&(e=Le.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,u,e)),o&&lc(o,n,i,!0);else{Ln(t)&&(t=t(l));var S=(e||"0").split(" "),v,w,M,T;b=Xn(t,l)||bt,v=mr(b)||{},(!v||!v.left&&!v.top)&&Li(b).display==="none"&&(T=b.style.display,b.style.display="block",v=mr(b),T?b.style.display=T:b.style.removeProperty("display")),w=oc(S[0],v[i.d]),M=oc(S[1]||"0",n),e=v[i.p]-c[i.p]-h+w+s-M,o&&lc(o,M,i,n-M<20||o._isStart&&M>20),n-=n-M}if(g&&(l[g]=e||-.001,e<0&&(e=0)),a){var x=e+n,E=a._isStart;m="scroll"+i.d2,lc(a,x,i,E&&x>20||!E&&(f?Math.max(bt[m],fi[m]):a.parentNode[m])<=x+1),f&&(c=mr(o),f&&(a.style[i.op.p]=c[i.op.p]-i.op.m-a._offset+ln))}return d&&b&&(m=mr(b),d.seek(u),p=mr(b),d._caScrollDist=m[i.p]-p[i.p],e=e/d._caScrollDist*u),d&&d.seek(_),d?e:Math.round(e)},CE=/(webkit|moz|length|cssText|inset)/i,cm=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,a,o;if(t===bt){e._stOrig=s.cssText,o=Li(e);for(a in o)!+a&&!CE.test(a)&&o[a]&&typeof s[a]=="string"&&a!=="0"&&(s[a]=o[a]);s.top=n,s.left=i}else s.cssText=e._stOrig;Le.core.getCache(e).uncache=1,t.appendChild(e)}},L0=function(e,t,n){var i=t,s=i;return function(a){var o=Math.round(e());return o!==i&&o!==s&&Math.abs(o-i)>3&&Math.abs(o-s)>3&&(a=o,n&&n()),s=i,i=Math.round(a),i}},Kl=function(e,t,n){var i={};i[t.p]="+="+n,Le.set(e,i)},hm=function(e,t){var n=as(e,t),i="_scroll"+t.p2,s=function a(o,l,c,h,f){var u=a.tween,d=l.onComplete,g={};c=c||n();var _=L0(n,c,function(){u.kill(),a.tween=0});return f=h&&f||0,h=h||o-c,u&&u.kill(),l[i]=o,l.inherit=!1,l.modifiers=g,g[i]=function(){return _(c+h*u.ratio+f*u.ratio*u.ratio)},l.onUpdate=function(){at.cache++,a.tween&&yr()},l.onComplete=function(){a.tween=0,d&&d.call(u)},u=a.tween=Le.to(e,l),u};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},bn(e,"wheel",n.wheelHandler),ot.isTouch&&bn(e,"touchmove",n.wheelHandler),s},ot=(function(){function r(t,n){_a||r.register(Le)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),lf(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!bo){this.update=this.refresh=this.kill=Ji;return}n=im(hi(n)||xo(n)||n.nodeType?{trigger:n}:n,jl);var s=n,a=s.onUpdate,o=s.toggleClass,l=s.id,c=s.onToggle,h=s.onRefresh,f=s.scrub,u=s.trigger,d=s.pin,g=s.pinSpacing,_=s.invalidateOnRefresh,m=s.anticipatePin,p=s.onScrubComplete,b=s.onSnapComplete,S=s.once,v=s.snap,w=s.pinReparent,M=s.pinSpacer,T=s.containerAnimation,x=s.fastScrollEnd,E=s.preventOverlaps,R=n.horizontal||n.containerAnimation&&n.horizontal!==!1?qn:hn,P=!f&&f!==0,D=Xn(n.scroller||st),z=Le.core.getCache(D),k=Us(D),F=("pinType"in n?n.pinType:$r(D,"pinType")||k&&"fixed")==="fixed",O=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],U=P&&n.toggleActions.split(" "),X="markers"in n?n.markers:jl.markers,J=k?0:parseFloat(Li(D)["border"+R.p2+Ga])||0,L=this,ee=n.onRefreshInit&&function(){return n.onRefreshInit(L)},he=vE(D,k,R),Fe=xE(D,k),ve=0,Pe=0,Y=0,ne=as(D,R),re,Ce,be,xe,Ke,Re,Be,tt,He,q,ht,Bt,B,Ze,Xe,ut,ge,et,C,y,V,Z,ie,pe,ae,K,te,Se,Ae,me,ue,_e,qe,Je,I,ce,Q,Me,fe;if(L._startClamp=L._endClamp=!1,L._dir=R,m*=45,L.scroller=D,L.scroll=T?T.time.bind(T):ne,xe=ne(),Zr&&ne.rec==null&&(ne.rec=xe),L.vars=n,i=i||n.animation,"refreshPriority"in n&&(g0=1,n.refreshPriority===-9999&&(Oo=L)),z.tweenScroll=z.tweenScroll||{top:hm(D,hn),left:hm(D,qn)},L.tweenTo=re=z.tweenScroll[R.p],L.scrubDuration=function(oe){qe=xo(oe)&&oe,qe?_e?_e.duration(oe):_e=Le.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:qe,paused:!0,onComplete:function(){return p&&p(L)}}):(_e&&_e.progress(1).kill(),_e=0)},i&&(i.vars.lazy=!1,i._initted&&!L.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),L.animation=i.pause(),i.scrollTrigger=L,L.scrubDuration(f),me=0,l||(l=i.vars.id)),v&&((!bs(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in bt.style&&Le.set(k?[bt,fi]:D,{scrollBehavior:"auto"}),at.forEach(function(oe){return Ln(oe)&&oe.target===(k?xt.scrollingElement||fi:D)&&(oe.smooth=!1)}),be=Ln(v.snapTo)?v.snapTo:v.snapTo==="labels"?yE(i):v.snapTo==="labelsDirectional"?ME(i):v.directional!==!1?function(oe,Ge){return ed(v.snapTo)(oe,Pn()-Pe<500?0:Ge.direction)}:Le.utils.snap(v.snapTo),Je=v.duration||{min:.1,max:2},Je=bs(Je)?Lo(Je.min,Je.max):Lo(Je,Je),I=Le.delayedCall(v.delay||qe/2||.1,function(){var oe=ne(),Ge=Pn()-Pe<500,Ue=re.tween;if((Ge||Math.abs(L.getVelocity())<10)&&!Ue&&!Xc&&ve!==oe){var je=(oe-Re)/Ze,tn=i&&!P?i.totalProgress():je,lt=Ge?0:(tn-ue)/(Pn()-_o)*1e3||0,It=Le.utils.clamp(-je,1-je,pa(lt/2)*lt/.185),Nt=je+(v.inertia===!1?0:It),Pt,Tt,_t=v,En=_t.onStart,Dt=_t.onInterrupt,dn=_t.onComplete;if(Pt=be(Nt,L),xo(Pt)||(Pt=Nt),Tt=Math.max(0,Math.round(Re+Pt*Ze)),oe<=Be&&oe>=Re&&Tt!==oe){if(Ue&&!Ue._initted&&Ue.data<=pa(Tt-oe))return;v.inertia===!1&&(It=Pt-je),re(Tt,{duration:Je(pa(Math.max(pa(Nt-tn),pa(Pt-tn))*.185/lt/.05||0)),ease:v.ease||"power3",data:pa(Tt-oe),onInterrupt:function(){return I.restart(!0)&&Dt&&da(L,Dt)},onComplete:function(){L.update(),ve=ne(),i&&!P&&(_e?_e.resetTo("totalProgress",Pt,i._tTime/i._tDur):i.progress(Pt)),me=ue=i&&!P?i.totalProgress():L.progress,b&&b(L),dn&&da(L,dn)}},oe,It*Ze,Tt-oe-It*Ze),En&&da(L,En,re.tween)}}else L.isActive&&ve!==oe&&I.restart(!0)}).pause()),l&&(hf[l]=L),u=L.trigger=Xn(u||d!==!0&&d),fe=u&&u._gsap&&u._gsap.stRevert,fe&&(fe=fe(L)),d=d===!0?u:Xn(d),hi(o)&&(o={targets:u,className:o}),d&&(g===!1||g===Di||(g=!g&&d.parentNode&&d.parentNode.style&&Li(d.parentNode).display==="flex"?!1:sn),L.pin=d,Ce=Le.core.getCache(d),Ce.spacer?Xe=Ce.pinState:(M&&(M=Xn(M),M&&!M.nodeType&&(M=M.current||M.nativeElement),Ce.spacerIsNative=!!M,M&&(Ce.spacerState=Yl(M))),Ce.spacer=et=M||xt.createElement("div"),et.classList.add("pin-spacer"),l&&et.classList.add("pin-spacer-"+l),Ce.pinState=Xe=Yl(d)),n.force3D!==!1&&Le.set(d,{force3D:!0}),L.spacer=et=Ce.spacer,Ae=Li(d),pe=Ae[g+R.os2],y=Le.getProperty(d),V=Le.quickSetter(d,R.a,ln),jh(d,et,Ae),ge=Yl(d)),X){Bt=bs(X)?im(X,rm):rm,q=Xl("scroller-start",l,D,R,Bt,0),ht=Xl("scroller-end",l,D,R,Bt,0,q),C=q["offset"+R.op.d2];var se=Xn($r(D,"content")||D);tt=this.markerStart=Xl("start",l,se,R,Bt,C,0,T),He=this.markerEnd=Xl("end",l,se,R,Bt,C,0,T),T&&(Me=Le.quickSetter([tt,He],R.a,ln)),!F&&!(ir.length&&$r(D,"fixedMarkers")===!0)&&(SE(k?bt:D),Le.set([q,ht],{force3D:!0}),K=Le.quickSetter(q,R.a,ln),Se=Le.quickSetter(ht,R.a,ln))}if(T){var le=T.vars.onUpdate,de=T.vars.onUpdateParams;T.eventCallback("onUpdate",function(){L.update(0,0,1),le&&le.apply(T,de||[])})}if(L.previous=function(){return rt[rt.indexOf(L)-1]},L.next=function(){return rt[rt.indexOf(L)+1]},L.revert=function(oe,Ge){if(!Ge)return L.kill(!0);var Ue=oe!==!1||!L.enabled,je=Cn;Ue!==L.isReverted&&(Ue&&(ce=Math.max(ne(),L.scroll.rec||0),Y=L.progress,Q=i&&i.progress()),tt&&[tt,He,q,ht].forEach(function(tn){return tn.style.display=Ue?"none":"block"}),Ue&&(Cn=L,L.update(Ue)),d&&(!w||!L.isActive)&&(Ue?TE(d,et,Xe):jh(d,et,Li(d),ae)),Ue||L.update(Ue),Cn=je,L.isReverted=Ue)},L.refresh=function(oe,Ge,Ue,je){if(!((Cn||!L.enabled)&&!Ge)){if(d&&oe&&Ni){bn(r,"scrollEnd",A0);return}!Wn&&ee&&ee(L),Cn=L,re.tween&&!Ue&&(re.tween.kill(),re.tween=0),_e&&_e.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(we){return we.vars.immediateRender&&we.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),L.isReverted||L.revert(!0,!0),L._subPinOffset=!1;var tn=he(),lt=Fe(),It=T?T.duration():tr(D,R),Nt=Ze<=.01||!Ze,Pt=0,Tt=je||0,_t=bs(Ue)?Ue.end:n.end,En=n.endTrigger||u,Dt=bs(Ue)?Ue.start:n.start||(n.start===0||!u?0:d?"0 0":"0 100%"),dn=L.pinnedContainer=n.pinnedContainer&&Xn(n.pinnedContainer,L),si=u&&Math.max(0,rt.indexOf(L))||0,nn=si,on,pn,ar,Ws,mn,Yt,Ei,A,G,j,H,W,ye;for(X&&bs(Ue)&&(W=Le.getProperty(q,R.p),ye=Le.getProperty(ht,R.p));nn-- >0;)Yt=rt[nn],Yt.end||Yt.refresh(0,1)||(Cn=L),Ei=Yt.pin,Ei&&(Ei===u||Ei===d||Ei===dn)&&!Yt.isReverted&&(j||(j=[]),j.unshift(Yt),Yt.revert(!0,!0)),Yt!==rt[nn]&&(si--,nn--);for(Ln(Dt)&&(Dt=Dt(L)),Dt=Qp(Dt,"start",L),Re=lm(Dt,u,tn,R,ne(),tt,q,L,lt,J,F,It,T,L._startClamp&&"_startClamp")||(d?-.001:0),Ln(_t)&&(_t=_t(L)),hi(_t)&&!_t.indexOf("+=")&&(~_t.indexOf(" ")?_t=(hi(Dt)?Dt.split(" ")[0]:"")+_t:(Pt=oc(_t.substr(2),tn),_t=hi(Dt)?Dt:(T?Le.utils.mapRange(0,T.duration(),T.scrollTrigger.start,T.scrollTrigger.end,Re):Re)+Pt,En=u)),_t=Qp(_t,"end",L),Be=Math.max(Re,lm(_t||(En?"100% 0":It),En,tn,R,ne()+Pt,He,ht,L,lt,J,F,It,T,L._endClamp&&"_endClamp"))||-.001,Pt=0,nn=si;nn--;)Yt=rt[nn]||{},Ei=Yt.pin,Ei&&Yt.start-Yt._pinPush<=Re&&!T&&Yt.end>0&&(on=Yt.end-(L._startClamp?Math.max(0,Yt.start):Yt.start),(Ei===u&&Yt.start-Yt._pinPush<Re||Ei===dn)&&isNaN(Dt)&&(Pt+=on*(1-Yt.progress)),Ei===d&&(Tt+=on));if(Re+=Pt,Be+=Pt,L._startClamp&&(L._startClamp+=Pt),L._endClamp&&!Wn&&(L._endClamp=Be||-.001,Be=Math.min(Be,tr(D,R))),Ze=Be-Re||(Re-=.01)&&.001,Nt&&(Y=Le.utils.clamp(0,1,Le.utils.normalize(Re,Be,ce))),L._pinPush=Tt,tt&&Pt&&(on={},on[R.a]="+="+Pt,dn&&(on[R.p]="-="+ne()),Le.set([tt,He],on)),d&&!(cf&&L.end>=tr(D,R)))on=Li(d),Ws=R===hn,ar=ne(),Z=parseFloat(y(R.a))+Tt,!It&&Be>1&&(H=(k?xt.scrollingElement||fi:D).style,H={style:H,value:H["overflow"+R.a.toUpperCase()]},k&&Li(bt)["overflow"+R.a.toUpperCase()]!=="scroll"&&(H.style["overflow"+R.a.toUpperCase()]="scroll")),jh(d,et,on),ge=Yl(d),pn=mr(d,!0),A=F&&as(D,Ws?qn:hn)(),g?(ae=[g+R.os2,Ze+Tt+ln],ae.t=et,nn=g===sn?Ic(d,R)+Ze+Tt:0,nn&&(ae.push(R.d,nn+ln),et.style.flexBasis!=="auto"&&(et.style.flexBasis=nn+ln)),Pa(ae),dn&&rt.forEach(function(we){we.pin===dn&&we.vars.pinSpacing!==!1&&(we._subPinOffset=!0)}),F&&ne(ce)):(nn=Ic(d,R),nn&&et.style.flexBasis!=="auto"&&(et.style.flexBasis=nn+ln)),F&&(mn={top:pn.top+(Ws?ar-Re:A)+ln,left:pn.left+(Ws?A:ar-Re)+ln,boxSizing:"border-box",position:"fixed"},mn[Rs]=mn["max"+Ga]=Math.ceil(pn.width)+ln,mn[Cs]=mn["max"+Qf]=Math.ceil(pn.height)+ln,mn[Di]=mn[Di+Io]=mn[Di+Fo]=mn[Di+No]=mn[Di+Uo]="0",mn[sn]=on[sn],mn[sn+Io]=on[sn+Io],mn[sn+Fo]=on[sn+Fo],mn[sn+No]=on[sn+No],mn[sn+Uo]=on[sn+Uo],ut=RE(Xe,mn,w),Wn&&ne(0)),i?(G=i._initted,Vh(1),i.render(i.duration(),!0,!0),ie=y(R.a)-Z+Ze+Tt,te=Math.abs(Ze-ie)>1,F&&te&&ut.splice(ut.length-2,2),i.render(0,!0,!0),G||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Vh(0)):ie=Ze,H&&(H.value?H.style["overflow"+R.a.toUpperCase()]=H.value:H.style.removeProperty("overflow-"+R.a));else if(u&&ne()&&!T)for(pn=u.parentNode;pn&&pn!==bt;)pn._pinOffset&&(Re-=pn._pinOffset,Be-=pn._pinOffset),pn=pn.parentNode;j&&j.forEach(function(we){return we.revert(!1,!0)}),L.start=Re,L.end=Be,xe=Ke=Wn?ce:ne(),!T&&!Wn&&!Zr&&(xe<ce&&ne(ce),L.scroll.rec=0),L.revert(!1,!0),Pe=Pn(),I&&(ve=-1,I.restart(!0)),Cn=0,i&&P&&(i._initted||Q)&&i.progress()!==Q&&i.progress(Q||0,!0).render(i.time(),!0,!0),(Nt||Y!==L.progress||T||_||i&&!i._initted)&&(i&&!P&&(i._initted||Y||i.vars.immediateRender!==!1)&&i.totalProgress(T&&Re<-.001&&!Y?Le.utils.normalize(Re,Be,0):Y,!0),L.progress=Nt||(xe-Re)/Ze===Y?0:Y),d&&g&&(et._pinOffset=Math.round(L.progress*ie)),_e&&_e.invalidate(),isNaN(W)||(W-=Le.getProperty(q,R.p),ye-=Le.getProperty(ht,R.p),Kl(q,R,W),Kl(tt,R,W-(je||0)),Kl(ht,R,ye),Kl(He,R,ye-(je||0))),Nt&&!Wn&&L.update(),h&&!Wn&&!B&&(B=!0,h(L),B=!1)}},L.getVelocity=function(){return(ne()-Ke)/(Pn()-_o)*1e3||0},L.endAnimation=function(){ho(L.callbackAnimation),i&&(_e?_e.progress(1):i.paused()?P||ho(i,L.direction<0,1):ho(i,i.reversed()))},L.labelToScroll=function(oe){return i&&i.labels&&(Re||L.refresh()||Re)+i.labels[oe]/i.duration()*Ze||0},L.getTrailing=function(oe){var Ge=rt.indexOf(L),Ue=L.direction>0?rt.slice(0,Ge).reverse():rt.slice(Ge+1);return(hi(oe)?Ue.filter(function(je){return je.vars.preventOverlaps===oe}):Ue).filter(function(je){return L.direction>0?je.end<=Re:je.start>=Be})},L.update=function(oe,Ge,Ue){if(!(T&&!Ue&&!oe)){var je=Wn===!0?ce:L.scroll(),tn=oe?0:(je-Re)/Ze,lt=tn<0?0:tn>1?1:tn||0,It=L.progress,Nt,Pt,Tt,_t,En,Dt,dn,si;if(Ge&&(Ke=xe,xe=T?ne():je,v&&(ue=me,me=i&&!P?i.totalProgress():lt)),m&&d&&!Cn&&!Vl&&Ni&&(!lt&&Re<je+(je-Ke)/(Pn()-_o)*m?lt=1e-4:lt===1&&Be>je+(je-Ke)/(Pn()-_o)*m&&(lt=.9999)),lt!==It&&L.enabled){if(Nt=L.isActive=!!lt&&lt<1,Pt=!!It&&It<1,Dt=Nt!==Pt,En=Dt||!!lt!=!!It,L.direction=lt>It?1:-1,L.progress=lt,En&&!Cn&&(Tt=lt&&!It?0:lt===1?1:It===1?2:3,P&&(_t=!Dt&&U[Tt+1]!=="none"&&U[Tt+1]||U[Tt],si=i&&(_t==="complete"||_t==="reset"||_t in i))),E&&(Dt||si)&&(si||f||!i)&&(Ln(E)?E(L):L.getTrailing(E).forEach(function(ar){return ar.endAnimation()})),P||(_e&&!Cn&&!Vl?(_e._dp._time-_e._start!==_e._time&&_e.render(_e._dp._time-_e._start),_e.resetTo?_e.resetTo("totalProgress",lt,i._tTime/i._tDur):(_e.vars.totalProgress=lt,_e.invalidate().restart())):i&&i.totalProgress(lt,!!(Cn&&(Pe||oe)))),d){if(oe&&g&&(et.style[g+R.os2]=pe),!F)V(vo(Z+ie*lt));else if(En){if(dn=!oe&&lt>It&&Be+1>je&&je+1>=tr(D,R),w)if(!oe&&(Nt||dn)){var nn=mr(d,!0),on=je-Re;cm(d,bt,nn.top+(R===hn?on:0)+ln,nn.left+(R===hn?0:on)+ln)}else cm(d,et);Pa(Nt||dn?ut:ge),te&&lt<1&&Nt||V(Z+(lt===1&&!dn?ie:0))}}v&&!re.tween&&!Cn&&!Vl&&I.restart(!0),o&&(Dt||S&&lt&&(lt<1||!Hh))&&el(o.targets).forEach(function(ar){return ar.classList[Nt||S?"add":"remove"](o.className)}),a&&!P&&!oe&&a(L),En&&!Cn?(P&&(si&&(_t==="complete"?i.pause().totalProgress(1):_t==="reset"?i.restart(!0).pause():_t==="restart"?i.restart(!0):i[_t]()),a&&a(L)),(Dt||!Hh)&&(c&&Dt&&da(L,c),O[Tt]&&da(L,O[Tt]),S&&(lt===1?L.kill(!1,1):O[Tt]=0),Dt||(Tt=lt===1?1:3,O[Tt]&&da(L,O[Tt]))),x&&!Nt&&Math.abs(L.getVelocity())>(xo(x)?x:2500)&&(ho(L.callbackAnimation),_e?_e.progress(1):ho(i,_t==="reverse"?1:!lt,1))):P&&a&&!Cn&&a(L)}if(Se){var pn=T?je/T.duration()*(T._caScrollDist||0):je;K(pn+(q._isFlipped?1:0)),Se(pn)}Me&&Me(-je/T.duration()*(T._caScrollDist||0))}},L.enable=function(oe,Ge){L.enabled||(L.enabled=!0,bn(D,"resize",So),k||bn(D,"scroll",ma),ee&&bn(r,"refreshInit",ee),oe!==!1&&(L.progress=Y=0,xe=Ke=ve=ne()),Ge!==!1&&L.refresh())},L.getTween=function(oe){return oe&&re?re.tween:_e},L.setPositions=function(oe,Ge,Ue,je){if(T){var tn=T.scrollTrigger,lt=T.duration(),It=tn.end-tn.start;oe=tn.start+It*oe/lt,Ge=tn.start+It*Ge/lt}L.refresh(!1,!1,{start:em(oe,Ue&&!!L._startClamp),end:em(Ge,Ue&&!!L._endClamp)},je),L.update()},L.adjustPinSpacing=function(oe){if(ae&&oe){var Ge=ae.indexOf(R.d)+1;ae[Ge]=parseFloat(ae[Ge])+oe+ln,ae[1]=parseFloat(ae[1])+oe+ln,Pa(ae)}},L.disable=function(oe,Ge){if(oe!==!1&&L.revert(!0,!0),L.enabled&&(L.enabled=L.isActive=!1,Ge||_e&&_e.pause(),ce=0,Ce&&(Ce.uncache=1),ee&&_n(r,"refreshInit",ee),I&&(I.pause(),re.tween&&re.tween.kill()&&(re.tween=0)),!k)){for(var Ue=rt.length;Ue--;)if(rt[Ue].scroller===D&&rt[Ue]!==L)return;_n(D,"resize",So),k||_n(D,"scroll",ma)}},L.kill=function(oe,Ge){L.disable(oe,Ge),_e&&!Ge&&_e.kill(),l&&delete hf[l];var Ue=rt.indexOf(L);Ue>=0&&rt.splice(Ue,1),Ue===Hn&&cc>0&&Hn--,Ue=0,rt.forEach(function(je){return je.scroller===L.scroller&&(Ue=1)}),Ue||Wn||Zr||(L.scroll.rec=0),i&&(i.scrollTrigger=null,oe&&i.revert({kill:!1}),Ge||i.kill()),tt&&[tt,He,q,ht].forEach(function(je){return je.parentNode&&je.parentNode.removeChild(je)}),Oo===L&&(Oo=0),d&&(Ce&&(Ce.uncache=1),Ue=0,rt.forEach(function(je){return je.pin===d&&Ue++}),Ue||(Ce.spacer=0)),n.onKill&&n.onKill(L)},rt.push(L),L.enable(!1,!1),fe&&fe(L),i&&i.add&&!Ze){var ze=L.update;L.update=function(){L.update=ze,at.cache++,Re||Be||L.refresh()},Le.delayedCall(.01,L.update),Ze=.01,Re=Be=0}else L.refresh();d&&EE()},r.register=function(n){return _a||(Le=n||S0(),x0()&&window.document&&r.enable(),_a=bo),_a},r.defaults=function(n){if(n)for(var i in n)jl[i]=n[i];return jl},r.disable=function(n,i){bo=0,rt.forEach(function(a){return a[i?"kill":"disable"](n)}),_n(st,"wheel",ma),_n(xt,"scroll",ma),clearInterval(Gl),_n(xt,"touchcancel",Ji),_n(bt,"touchstart",Ji),Wl(_n,xt,"pointerdown,touchstart,mousedown",tm),Wl(_n,xt,"pointerup,touchend,mouseup",nm),Uc.kill(),Hl(_n);for(var s=0;s<at.length;s+=3)ql(_n,at[s],at[s+1]),ql(_n,at[s],at[s+2])},r.enable=function(){if(st=window,xt=document,fi=xt.documentElement,bt=xt.body,Le){if(el=Le.utils.toArray,Lo=Le.utils.clamp,lf=Le.core.context||Ji,Vh=Le.core.suppressOverwrites||Ji,Kf=st.history.scrollRestoration||"auto",uf=st.pageYOffset||0,Le.core.globals("ScrollTrigger",r),bt){bo=1,Ca=document.createElement("div"),Ca.style.height="100vh",Ca.style.position="absolute",D0(),bE(),Qt.register(Le),r.isTouch=Qt.isTouch,Or=Qt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),of=Qt.isTouch===1,bn(st,"wheel",ma),Yf=[st,xt,fi,bt],Le.matchMedia?(r.matchMedia=function(h){var f=Le.matchMedia(),u;for(u in h)f.add(u,h[u]);return f},Le.addEventListener("matchMediaInit",function(){C0(),td()}),Le.addEventListener("matchMediaRevert",function(){return R0()}),Le.addEventListener("matchMedia",function(){Ms(0,1),Ns("matchMedia")}),Le.matchMedia().add("(orientation: portrait)",function(){return qh(),qh})):console.warn("Requires GSAP 3.11.0 or later"),qh(),bn(xt,"scroll",ma);var n=bt.hasAttribute("style"),i=bt.style,s=i.borderTopStyle,a=Le.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",o=mr(bt),hn.m=Math.round(o.top+hn.sc())||0,qn.m=Math.round(o.left+qn.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(bt.setAttribute("style",""),bt.removeAttribute("style")),Gl=setInterval(sm,250),Le.delayedCall(.5,function(){return Vl=0}),bn(xt,"touchcancel",Ji),bn(bt,"touchstart",Ji),Wl(bn,xt,"pointerdown,touchstart,mousedown",tm),Wl(bn,xt,"pointerup,touchend,mouseup",nm),af=Le.utils.checkPrefix("transform"),hc.push(af),_a=Pn(),Uc=Le.delayedCall(.2,Ms).pause(),ba=[xt,"visibilitychange",function(){var h=st.innerWidth,f=st.innerHeight;xt.hidden?($p=h,Zp=f):($p!==h||Zp!==f)&&So()},xt,"DOMContentLoaded",Ms,st,"load",Ms,st,"resize",So],Hl(bn),rt.forEach(function(h){return h.enable(0,1)}),l=0;l<at.length;l+=3)ql(_n,at[l],at[l+1]),ql(_n,at[l],at[l+2])}else if(xt){var c=function h(){r.enable(),xt.removeEventListener("DOMContentLoaded",h)};xt.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(Hh=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Gl)||(Gl=i)&&setInterval(sm,i),"ignoreMobileResize"in n&&(of=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Hl(_n)||Hl(bn,n.autoRefreshEvents||"none"),_0=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Xn(n),a=at.indexOf(s),o=Us(s);~a&&at.splice(a,o?6:2),i&&(o?ir.unshift(st,i,bt,i,fi,i):ir.unshift(s,i))},r.clearMatchMedia=function(n){rt.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var a=(hi(n)?Xn(n):n).getBoundingClientRect(),o=a[s?Rs:Cs]*i||0;return s?a.right-o>0&&a.left+o<st.innerWidth:a.bottom-o>0&&a.top+o<st.innerHeight},r.positionInViewport=function(n,i,s){hi(n)&&(n=Xn(n));var a=n.getBoundingClientRect(),o=a[s?Rs:Cs],l=i==null?o/2:i in Nc?Nc[i]*o:~i.indexOf("%")?parseFloat(i)*o/100:parseFloat(i)||0;return s?(a.left+l)/st.innerWidth:(a.top+l)/st.innerHeight},r.killAll=function(n){if(rt.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Is.killAll||[];Is={},i.forEach(function(s){return s()})}},r})();ot.version="3.15.1";ot.saveStyles=function(r){return r?el(r).forEach(function(e){if(e&&e.style){var t=ci.indexOf(e);t>=0&&ci.splice(t,5),ci.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Le.core.getCache(e),lf())}}):ci};ot.revert=function(r,e){return td(!r,e)};ot.create=function(r,e){return new ot(r,e)};ot.refresh=function(r){return r?So(!0):(_a||ot.register())&&Ms(!0)};ot.update=function(r){return++at.cache&&yr(r===!0?2:0)};ot.clearScrollMemory=P0;ot.maxScroll=function(r,e){return tr(r,e?qn:hn)};ot.getScrollFunc=function(r,e){return as(Xn(r),e?qn:hn)};ot.getById=function(r){return hf[r]};ot.getAll=function(){return rt.filter(function(r){return r.vars.id!=="ScrollSmoother"})};ot.isScrolling=function(){return!!Ni};ot.snapDirectional=ed;ot.addEventListener=function(r,e){var t=Is[r]||(Is[r]=[]);~t.indexOf(e)||t.push(e)};ot.removeEventListener=function(r,e){var t=Is[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};ot.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,a=function(c,h){var f=[],u=[],d=Le.delayedCall(i,function(){h(f,u),f=[],u=[]}).pause();return function(g){f.length||d.restart(!0),f.push(g.trigger),u.push(g),s<=f.length&&d.progress(1)}},o;for(o in e)n[o]=o.substr(0,2)==="on"&&Ln(e[o])&&o!=="onRefreshInit"?a(o,e[o]):e[o];return Ln(s)&&(s=s(),bn(ot,"refresh",function(){return s=e.batchMax()})),el(r).forEach(function(l){var c={};for(o in n)c[o]=n[o];c.trigger=l,t.push(ot.create(c))}),t};var um=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},Xh=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Qt.isTouch?" pinch-zoom":""):"none",e===fi&&r(bt,t)},Jl={auto:1,scroll:1},PE=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,a=s._gsap||Le.core.getCache(s),o=Pn(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;s&&s!==bt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Jl[(l=Li(s)).overflowY]||Jl[l.overflowX]));)s=s.parentNode;a._isScroll=s&&s!==n&&!Us(s)&&(Jl[(l=Li(s)).overflowY]||Jl[l.overflowX]),a._isScrollT=o}(a._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},F0=function(e,t,n,i){return Qt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&PE,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&bn(xt,Qt.eventTypes[0],dm,!1,!0)},onDisable:function(){return _n(xt,Qt.eventTypes[0],dm,!0)}})},DE=/(input|label|select|textarea)/i,fm,dm=function(e){var t=DE.test(e.target.tagName);(t||fm)&&(e._gsapAllow=!0,fm=t)},LE=function(e){bs(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,a=t.onRelease,o,l,c=Xn(e.target)||fi,h=Le.core.globals().ScrollSmoother,f=h&&h.get(),u=Or&&(e.content&&Xn(e.content)||f&&e.content!==!1&&!f.smooth()&&f.content()),d=as(c,hn),g=as(c,qn),_=1,m=(Qt.isTouch&&st.visualViewport?st.visualViewport.scale*st.visualViewport.width:st.outerWidth)/st.innerWidth,p=0,b=Ln(i)?function(){return i(o)}:function(){return i||2.8},S,v,w=F0(c,e.type,!0,s),M=function(){return v=!1},T=Ji,x=Ji,E=function(){l=tr(c,hn),x=Lo(Or?1:0,l),n&&(T=Lo(0,tr(c,qn))),S=Ps},R=function(){u._gsap.y=vo(parseFloat(u._gsap.y)+d.offset)+"px",u.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(u._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},P=function(){if(v){requestAnimationFrame(M);var X=vo(o.deltaY/2),J=x(d.v-X);if(u&&J!==d.v+d.offset){d.offset=J-d.v;var L=vo((parseFloat(u&&u._gsap.y)||0)-d.offset);u.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+L+", 0, 1)",u._gsap.y=L+"px",d.cacheID=at.cache,yr()}return!0}d.offset&&R(),v=!0},D,z,k,F,O=function(){E(),D.isActive()&&D.vars.scrollY>l&&(d()>l?D.progress(1)&&d(l):D.resetTo("scrollY",l))};return u&&Le.set(u,{y:"+=0"}),e.ignoreCheck=function(U){return Or&&U.type==="touchmove"&&P()||_>1.05&&U.type!=="touchstart"||o.isGesturing||U.touches&&U.touches.length>1},e.onPress=function(){v=!1;var U=_;_=vo((st.visualViewport&&st.visualViewport.scale||1)/m),D.pause(),U!==_&&Xh(c,_>1.01?!0:n?!1:"x"),z=g(),k=d(),E(),S=Ps},e.onRelease=e.onGestureStart=function(U,X){if(d.offset&&R(),!X)F.restart(!0);else{at.cache++;var J=b(),L,ee;n&&(L=g(),ee=L+J*.05*-U.velocityX/.227,J*=um(g,L,ee,tr(c,qn)),D.vars.scrollX=T(ee)),L=d(),ee=L+J*.05*-U.velocityY/.227,J*=um(d,L,ee,tr(c,hn)),D.vars.scrollY=x(ee),D.invalidate().duration(J).play(.01),(Or&&D.vars.scrollY>=l||L>=l-1)&&Le.to({},{onUpdate:O,duration:J})}a&&a(U)},e.onWheel=function(){D._ts&&D.pause(),Pn()-p>1e3&&(S=0,p=Pn())},e.onChange=function(U,X,J,L,ee){if(Ps!==S&&E(),X&&n&&g(T(L[2]===X?z+(U.startX-U.x):g()+X-L[1])),J){d.offset&&R();var he=ee[2]===J,Fe=he?k+U.startY-U.y:d()+J-ee[1],ve=x(Fe);he&&Fe!==ve&&(k+=ve-Fe),d(ve)}(J||X)&&yr()},e.onEnable=function(){Xh(c,n?!1:"x"),ot.addEventListener("refresh",O),bn(st,"resize",O),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=g.smooth=!1),w.enable()},e.onDisable=function(){Xh(c,!0),_n(st,"resize",O),ot.removeEventListener("refresh",O),w.kill()},e.lockAxis=e.lockAxis!==!1,o=new Qt(e),o.iOS=Or,Or&&!d()&&d(1),Or&&Le.ticker.add(Ji),F=o._dc,D=Le.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:L0(d,d(),function(){return D.pause()})},onUpdate:yr,onComplete:F.vars.onComplete}),o};ot.sort=function(r){if(Ln(r))return rt.sort(r);var e=st.pageYOffset||0;return ot.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+st.innerHeight}),rt.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};ot.observe=function(r){return new Qt(r)};ot.normalizeScroll=function(r){if(typeof r>"u")return Vn;if(r===!0&&Vn)return Vn.enable();if(r===!1){Vn&&Vn.kill(),Vn=r;return}var e=r instanceof Qt?r:LE(r);return Vn&&Vn.target===e.target&&Vn.kill(),Us(e.target)&&(Vn=e),e};ot.core={_getVelocityProp:sf,_inputObserver:F0,_scrollers:at,_proxies:ir,bridge:{ss:function(){Ni||Ns("scrollStart"),Ni=Pn()},ref:function(){return Cn}}};S0()&&Le.registerPlugin(ot);Jr.registerPlugin(ot);function pm(){document.querySelector("canvas")?.focus({preventScroll:!0})}function FE(){const r=Oi(),e=r.phase==="warning",t=xn.useRef(null),n=xn.useRef(null),[i,s]=xn.useState(""),[a,o]=xn.useState("Journey");xn.useEffect(()=>{const h=t.current;return h.showModal(),()=>h.close()},[]),xn.useEffect(()=>{const h=t.current,f=n.current;if(h.scrollTop=0,r.reduced)return;const u=new ag({wrapper:h,content:f,autoRaf:!0}),d=ot.create({scroller:h,start:0,end:"max",onUpdate:g=>h.style.setProperty("--scrolled",String(g.progress))});return u.on("scroll",ot.update),()=>{d.kill(),u.destroy()}},[a,r.reduced]);const l=()=>{Ut({menu:!1}),Ye().phase!=="intro"&&pm()},c=$.jsxs($.Fragment,{children:[$.jsxs("label",{children:["Reduce flashing",$.jsx("input",{type:"checkbox",checked:r.gentle,onChange:h=>Ut({gentle:h.target.checked})})]}),$.jsxs("label",{children:["Reduced motion",$.jsx("input",{type:"checkbox",checked:r.reduced,onChange:h=>Ut({reduced:h.target.checked})})]})]});return $.jsx("dialog",{ref:t,"aria-label":e?"Light sensitivity warning":"Journey menu",onCancel:h=>{h.preventDefault(),e||l()},onClick:h=>{h.target===t.current&&!e&&l()},children:$.jsx("div",{ref:n,className:"panel",children:e?$.jsxs($.Fragment,{children:[$.jsx("img",{className:"mx-auto w-8",src:"./sigil.svg",alt:""}),$.jsx("h2",{className:"text-center",children:"Before the crossing"}),$.jsx("p",{children:"Warp includes flashing light, shifting patterns and rapid movement. Choose reduced motion for a gentle fade without flashes."}),c,$.jsx("button",{className:"action label mx-auto block mt-8",onClick:()=>{Ut({warned:!0,phase:"warp"}),pm()},children:"Continue"})]}):$.jsxs($.Fragment,{children:[$.jsxs("div",{className:"flex items-center justify-between",children:[$.jsx("h2",{children:"Lantern Choir"}),$.jsx("button",{className:"round","aria-label":"Close menu",onClick:l,children:"✕"})]}),$.jsx("nav",{className:"flex gap-5 mb-6","aria-label":"Menu sections",children:["Journey","Settings","Credits"].map(h=>$.jsx("button",{className:"label py-3","aria-pressed":h===a,onClick:()=>o(h),children:h},h))}),a==="Journey"&&$.jsxs($.Fragment,{children:[$.jsx("p",{children:"Hold the screen or Space. Match the diamond by sliding up or down, or tap ↑ / ↓. Release in harmony to send a wave. Fill the wave counter to advance."}),$.jsx("p",{children:"Hold two extra beats for the Worship Harp (Psalm 33:2). After Ash Nave, sweep sideways or hold ← / → in harmony to play the lyre. Collect four companion lamps along the way."}),jn.map((h,f)=>{const u=f>0&&!(r.awake&1<<f-1);return $.jsxs("button",{className:"choice w-full",disabled:u,onClick:()=>{r.phase==="intro"?document.getElementById("enter")?.click():Ut({destination:f,phase:"drift"}),l()},children:[$.jsx("span",{children:h.name}),$.jsx("small",{children:u?"Sleeping":f===r.realm&&r.phase!=="intro"?"Restart":"Enter"})]},h.name)})]}),a==="Settings"&&$.jsxs($.Fragment,{children:[$.jsxs("label",{children:["Volume",$.jsx("input",{type:"range",min:"0",max:"1",step:".01",value:r.volume,onChange:h=>Ut({volume:+h.target.value,muted:!1})})]}),$.jsxs("label",{children:["Quality",$.jsx("select",{value:r.quality,onChange:h=>Ut({quality:h.target.value}),children:["Auto","High","Low"].map(h=>$.jsx("option",{children:h},h))})]}),c,$.jsxs("label",{children:["Microphone pitch",$.jsx("input",{type:"checkbox",disabled:!cn,checked:r.mic,onChange:async h=>{s("");try{await cn?.microphone(h.target.checked)}catch{s("Microphone unavailable. Pointer and keyboard still work.")}}})]}),$.jsx("p",{role:"status",className:"mt-5",children:i||(cn?"Optional: hold and hum the indicated note. Audio stays on this device. Headphones prevent feedback.":"Enter the Void to enable microphone input.")})]}),a==="Credits"&&$.jsxs($.Fragment,{children:[$.jsxs("p",{children:["Built by NLT143 RESEARCH and"," ",$.jsx("a",{className:"credit",href:"https://x.com/davidtphung",target:"_blank",rel:"noopener noreferrer",children:"@davidtphung"})]}),$.jsx("p",{children:"A musical pilgrimage in five movements. Each colossus is made of 958 individual shards. Each voice is synthesized in your browser."}),$.jsx("p",{children:"Built with Three.js, Web Audio and Tone.js. Original AI-assisted cover artwork. Type set in Plus Jakarta Sans."})]})]})})})}function UE(){const r=xn.useRef(null);return xn.useEffect(()=>{const e=r.current,t=new AbortController,n={signal:t.signal};function i(s){if(s.pointerType!=="mouse")return;const a=s.target;e.style.display=a.closest("dialog")?"none":"block",e.style.transform=`translate3d(${s.clientX}px,${s.clientY}px,0)`,e.className=a.closest("button")?"hovering":s.buttons?"holding":""}for(const s of["pointermove","pointerdown","pointerup"])window.addEventListener(s,i,n);return document.documentElement.addEventListener("pointerleave",()=>{e.style.display="none"},n),()=>t.abort()},[]),$.jsx("div",{ref:r,id:"cursor","aria-hidden":!0})}function NE(){const r=xn.useRef(null),{phase:e,error:t,menu:n,reduced:i,reflection:s}=Oi();return xn.useEffect(()=>{if(t)return;const a=r.current,o=()=>Ut({error:"WebGL 2 is unavailable. Enable hardware acceleration and reload to play."});if(a.addEventListener("webglcontextlost",o),!a.getContext("webgl2",{powerPreference:"high-performance"})){o();return}const l=lE(a);return()=>{a.removeEventListener("webglcontextlost",o),l()}},[t]),t?$.jsxs("main",{className:"fallback",children:[$.jsx("h1",{children:"Lantern Choir"}),$.jsx("p",{children:"Drift through five sleeping realms. Sing to wake their gods and gather the last choir."}),$.jsx("p",{children:t}),$.jsx("button",{className:"action label",onClick:()=>location.reload(),children:"Reload"})]}):$.jsxs("div",{className:i?"reduced":"",children:[$.jsx("canvas",{ref:r,tabIndex:e==="intro"?-1:0,"aria-label":"Lantern Choir. Steer with WASD. Hold Space to sing. Use arrows to match pitch. Escape opens the menu."}),$.jsx(dE,{enter:()=>{window.AudioContext&&a0(),Ut({phase:"drift"}),r.current?.focus()}}),s===void 0?$.jsx(OM,{}):$.jsx(uE,{id:s}),$.jsx("div",{className:"bars","aria-hidden":!0}),(e==="warning"||n)&&$.jsx(FE,{}),$.jsx(UE,{}),$.jsx(fE,{})]})}export{NE as default};
