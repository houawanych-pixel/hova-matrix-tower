var Pf=0,Bl=1,xf=2;var Lr=1,Df=2,ws=3,rn=0,cA=1,Kt=2,Cn=0,bs=1,an=2,Ol=3,Fl=4,_f=5;var bi=100,vf=101,Mf=102,yf=103,Sf=104,Ef=200,Tf=201,Rf=202,Cf=203,Ul=204,kl=205,If=206,Lf=207,Nf=208,Bf=209,Of=210,Ff=211,Uf=212,kf=213,Hf=214,Ya=0,Ja=1,Za=2,Ji=3,Qa=4,$a=5,eo=6,to=7,Hl=0,zf=1,Gf=2,CA=0,Nr=1,Br=2,Or=3,Pi=4,Fr=5,Ur=6,kr=7,wl="attached",Vf="detached",zl=300,In=301,Yn=302,xi=303,Hr=304,QA=1e3,fA=1001,Zi=1002,_t=1003,Ps=1004;var zr=1005;var Vt=1006,Mo=1007;var mA=1008;var gA=1009,Gl=1010,Vl=1011,xs=1012,yo=1013,VA=1014,tA=1015,Ht=1016,So=1017,Eo=1018,Di=1020,Wl=35902,ql=35899,Xl=1021,jl=1022,IA=1023,$A=1026,on=1027,To=1028,Ro=1029,Jn=1030,Co=1031;var Io=1033,Gr=33776,Vr=33777,Wr=33778,qr=33779,Lo=35840,No=35841,Bo=35842,Oo=35843,Fo=36196,Uo=37492,ko=37496,Ho=37488,zo=37489,Xr=37490,Go=37491,Vo=37808,Wo=37809,qo=37810,Xo=37811,jo=37812,Ko=37813,Yo=37814,Jo=37815,Zo=37816,Qo=37817,$o=37818,ec=37819,tc=37820,Ac=37821,nc=36492,ic=36494,sc=36495,rc=36283,ac=36284,jr=36285,oc=36286;var ci=2300,li=2301,ja=2302,bl=2303,Pl=2400,xl=2401,Dl=2402,Wf=2500;var Kl=0,Kr=1,Ds=2,qf=3200;var cc=0,Xf=1,Ln="",Dt="srgb",sA="srgb-linear",ir="linear",dt="srgb";var Ka=7680;var jf=519,Kf=512,Yf=513,Jf=514,Yl=515,Zf=516,Qf=517,Jl=518,Zl=519,Ql=35044;var $l="300 es",TA=2e3,Qi=2001;function Ip(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Lp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Lp.Float16Array=Float16Array);function Np(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function $i(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $f(){let n=$i("canvas");return n.style.display="block",n}var Pu={},es=null;function sr(...n){let e="THREE."+n.shift();es?es("log",e,...n):console.log(e,...n)}function ed(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=ed(n);let e="THREE."+n.shift();if(es)es("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function je(...n){n=ed(n);let e="THREE."+n.shift();if(es)es("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function RA(...n){let e=n.join(" ");e in Pu||(Pu[e]=!0,Ge(...n))}function td(n,e,t){return new Promise(function(A,i){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:A()}}setTimeout(s,t)})}var Ad={[Ya]:Ya,[Za]:eo,[Qa]:Qa,[Ji]:$a,[Ja]:Ja,[eo]:Za,[to]:to,[$a]:Ji},en=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let A=this._listeners;A[e]===void 0&&(A[e]=[]),A[e].indexOf(t)===-1&&A[e].push(t)}hasEventListener(e,t){let A=this._listeners;return A===void 0?!1:A[e]!==void 0&&A[e].indexOf(t)!==-1}removeEventListener(e,t){let A=this._listeners;if(A===void 0)return;let i=A[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let A=t[e.type];if(A!==void 0){e.target=this;let i=A.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xu=1234567,er=Math.PI/180,hi=180/Math.PI;function WA(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,A=Math.random()*4294967295|0;return($t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[A&255]+$t[A>>8&255]+$t[A>>16&255]+$t[A>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function eh(n,e){return(n%e+e)%e}function Bp(n,e,t,A,i){return A+(n-e)*(i-A)/(t-e)}function Op(n,e,t){return n!==e?(t-n)/(e-n):0}function tr(n,e,t){return(1-t)*n+t*e}function Fp(n,e,t,A){return tr(n,e,1-Math.exp(-t*A))}function Up(n,e=1){return e-Math.abs(eh(n,e*2)-e)}function kp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Hp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function zp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Gp(n,e){return n+Math.random()*(e-n)}function Vp(n){return n*(.5-Math.random())}function Wp(n){n!==void 0&&(xu=n);let e=xu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qp(n){return n*er}function Xp(n){return n*hi}function jp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Kp(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Yr(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Yp(n,e,t,A,i){let s=Math.cos,r=Math.sin,a=s(t/2),o=r(t/2),c=s((e+A)/2),l=r((e+A)/2),h=s((e-A)/2),u=r((e-A)/2),f=s((A-e)/2),d=r((A-e)/2);switch(i){case"XYX":n.set(a*l,o*h,o*u,a*c);break;case"YZY":n.set(o*u,a*l,o*h,a*c);break;case"ZXZ":n.set(o*h,o*u,a*l,a*c);break;case"XZX":n.set(a*l,o*d,o*f,a*c);break;case"YXY":n.set(o*f,a*l,o*d,a*c);break;case"ZYZ":n.set(o*d,o*f,a*l,a*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function lc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function th(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=lc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ah(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=lc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var hc={DEG2RAD:er,RAD2DEG:hi,generateUUID:WA,clamp:rt,euclideanModulo:eh,mapLinear:Bp,inverseLerp:Op,lerp:tr,damp:Fp,pingpong:Up,smoothstep:kp,smootherstep:Hp,randInt:zp,randFloat:Gp,randFloatSpread:Vp,seededRandom:Wp,degToRad:qp,radToDeg:Xp,isPowerOfTwo:jp,ceilPowerOfTwo:Kp,floorPowerOfTwo:Yr,setQuaternionFromProperEuler:Yp,normalize:Ah,denormalize:th},oe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,A=this.y,i=e.elements;return this.x=i[0]*t+i[3]*A+i[6],this.y=i[1]*t+i[4]*A+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(rt(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let A=this.dot(e)/t;return Math.acos(rt(A,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,A=this.y-e.y;return t*t+A*A}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let A=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*A-r*i+e.x,this.y=s*i+r*A+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_A=class{constructor(e=0,t=0,A=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=A,this._w=i}static slerpFlat(e,t,A,i,s,r,a){let o=A[i+0],c=A[i+1],l=A[i+2],h=A[i+3],u=s[r+0],f=s[r+1],d=s[r+2],b=s[r+3];if(h!==b||o!==u||c!==f||l!==d){let m=o*u+c*f+l*d+h*b;m<0&&(u=-u,f=-f,d=-d,b=-b,m=-m);let p=1-a;if(m<.9995){let D=Math.acos(m),M=Math.sin(D);p=Math.sin(p*D)/M,a=Math.sin(a*D)/M,o=o*p+u*a,c=c*p+f*a,l=l*p+d*a,h=h*p+b*a}else{o=o*p+u*a,c=c*p+f*a,l=l*p+d*a,h=h*p+b*a;let D=1/Math.sqrt(o*o+c*c+l*l+h*h);o*=D,c*=D,l*=D,h*=D}}e[t]=o,e[t+1]=c,e[t+2]=l,e[t+3]=h}static multiplyQuaternionsFlat(e,t,A,i,s,r){let a=A[i],o=A[i+1],c=A[i+2],l=A[i+3],h=s[r],u=s[r+1],f=s[r+2],d=s[r+3];return e[t]=a*d+l*h+o*f-c*u,e[t+1]=o*d+l*u+c*h-a*f,e[t+2]=c*d+l*f+a*u-o*h,e[t+3]=l*d-a*h-o*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,A,i){return this._x=e,this._y=t,this._z=A,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let A=e._x,i=e._y,s=e._z,r=e._order,a=Math.cos,o=Math.sin,c=a(A/2),l=a(i/2),h=a(s/2),u=o(A/2),f=o(i/2),d=o(s/2);switch(r){case"XYZ":this._x=u*l*h+c*f*d,this._y=c*f*h-u*l*d,this._z=c*l*d+u*f*h,this._w=c*l*h-u*f*d;break;case"YXZ":this._x=u*l*h+c*f*d,this._y=c*f*h-u*l*d,this._z=c*l*d-u*f*h,this._w=c*l*h+u*f*d;break;case"ZXY":this._x=u*l*h-c*f*d,this._y=c*f*h+u*l*d,this._z=c*l*d+u*f*h,this._w=c*l*h-u*f*d;break;case"ZYX":this._x=u*l*h-c*f*d,this._y=c*f*h+u*l*d,this._z=c*l*d-u*f*h,this._w=c*l*h+u*f*d;break;case"YZX":this._x=u*l*h+c*f*d,this._y=c*f*h+u*l*d,this._z=c*l*d-u*f*h,this._w=c*l*h-u*f*d;break;case"XZY":this._x=u*l*h-c*f*d,this._y=c*f*h-u*l*d,this._z=c*l*d+u*f*h,this._w=c*l*h+u*f*d;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let A=t/2,i=Math.sin(A);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(A),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,A=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10],u=A+a+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(l-o)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(A>a&&A>h){let f=2*Math.sqrt(1+A-a-h);this._w=(l-o)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-A-h);this._w=(s-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(o+l)/f}else{let f=2*Math.sqrt(1+h-A-a);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(o+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let A=e.dot(t)+1;return A<1e-8?(A=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=A):(this._x=0,this._y=-e.z,this._z=e.y,this._w=A)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=A),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let A=this.angleTo(e);if(A===0)return this;let i=Math.min(1,t/A);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let A=e._x,i=e._y,s=e._z,r=e._w,a=t._x,o=t._y,c=t._z,l=t._w;return this._x=A*l+r*a+i*c-s*o,this._y=i*l+r*o+s*a-A*c,this._z=s*l+r*c+A*o-i*a,this._w=r*l-A*a-i*o-s*c,this._onChangeCallback(),this}slerp(e,t){let A=e._x,i=e._y,s=e._z,r=e._w,a=this.dot(e);a<0&&(A=-A,i=-i,s=-s,r=-r,a=-a);let o=1-t;if(a<.9995){let c=Math.acos(a),l=Math.sin(c);o=Math.sin(o*c)/l,t=Math.sin(t*c)/l,this._x=this._x*o+A*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+A*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,A){return this.copy(e).slerp(t,A)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),A=Math.random(),i=Math.sqrt(1-A),s=Math.sqrt(A);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,A=0){this.x=e,this.y=t,this.z=A}set(e,t,A){return A===void 0&&(A=this.z),this.x=e,this.y=t,this.z=A,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Du.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,A=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*A+s[6]*i,this.y=s[1]*t+s[4]*A+s[7]*i,this.z=s[2]*t+s[5]*A+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,A=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*A+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*A+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*A+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*A+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,A=this.y,i=this.z,s=e.x,r=e.y,a=e.z,o=e.w,c=2*(r*i-a*A),l=2*(a*t-s*i),h=2*(s*A-r*t);return this.x=t+o*c+r*h-a*l,this.y=A+o*l+a*c-s*h,this.z=i+o*h+s*l-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,A=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*A+s[8]*i,this.y=s[1]*t+s[5]*A+s[9]*i,this.z=s[2]*t+s[6]*A+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(rt(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this.z=e.z+(t.z-e.z)*A,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let A=e.x,i=e.y,s=e.z,r=t.x,a=t.y,o=t.z;return this.x=i*o-s*a,this.y=s*r-A*o,this.z=A*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let A=e.dot(this)/t;return this.copy(e).multiplyScalar(A)}projectOnPlane(e){return Gc.copy(this).projectOnVector(e),this.sub(Gc)}reflect(e){return this.sub(Gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let A=this.dot(e)/t;return Math.acos(rt(A,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,A=this.y-e.y,i=this.z-e.z;return t*t+A*A+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,A){let i=Math.sin(t)*e;return this.x=i*Math.sin(A),this.y=Math.cos(t)*e,this.z=i*Math.cos(A),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,A){return this.x=e*Math.sin(t),this.y=A,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),A=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=A,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,A=Math.sqrt(1-t*t);return this.x=A*Math.cos(e),this.y=t,this.z=A*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gc=new I,Du=new _A,et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,A,i,s,r,a,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,A,i,s,r,a,o,c)}set(e,t,A,i,s,r,a,o,c){let l=this.elements;return l[0]=e,l[1]=i,l[2]=a,l[3]=t,l[4]=s,l[5]=o,l[6]=A,l[7]=r,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,A=e.elements;return t[0]=A[0],t[1]=A[1],t[2]=A[2],t[3]=A[3],t[4]=A[4],t[5]=A[5],t[6]=A[6],t[7]=A[7],t[8]=A[8],this}extractBasis(e,t,A){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),A.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let A=e.elements,i=t.elements,s=this.elements,r=A[0],a=A[3],o=A[6],c=A[1],l=A[4],h=A[7],u=A[2],f=A[5],d=A[8],b=i[0],m=i[3],p=i[6],D=i[1],M=i[4],x=i[7],E=i[2],v=i[5],g=i[8];return s[0]=r*b+a*D+o*E,s[3]=r*m+a*M+o*v,s[6]=r*p+a*x+o*g,s[1]=c*b+l*D+h*E,s[4]=c*m+l*M+h*v,s[7]=c*p+l*x+h*g,s[2]=u*b+f*D+d*E,s[5]=u*m+f*M+d*v,s[8]=u*p+f*x+d*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],A=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],l=e[8];return t*r*l-t*a*c-A*s*l+A*a*o+i*s*c-i*r*o}invert(){let e=this.elements,t=e[0],A=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],l=e[8],h=l*r-a*c,u=a*o-l*s,f=c*s-r*o,d=t*h+A*u+i*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/d;return e[0]=h*b,e[1]=(i*c-l*A)*b,e[2]=(a*A-i*r)*b,e[3]=u*b,e[4]=(l*t-i*o)*b,e[5]=(i*s-a*t)*b,e[6]=f*b,e[7]=(A*o-c*t)*b,e[8]=(r*t-A*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,A,i,s,r,a){let o=Math.cos(s),c=Math.sin(s);return this.set(A*o,A*c,-A*(o*r+c*a)+r+e,-i*c,i*o,-i*(-c*r+o*a)+a+t,0,0,1),this}scale(e,t){return RA("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vc.makeScale(e,t)),this}rotate(e){return RA("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vc.makeRotation(-e)),this}translate(e,t){return RA("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,-A,0,A,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,A=e.elements;for(let i=0;i<9;i++)if(t[i]!==A[i])return!1;return!0}fromArray(e,t=0){for(let A=0;A<9;A++)this.elements[A]=e[A+t];return this}toArray(e=[],t=0){let A=this.elements;return e[t]=A[0],e[t+1]=A[1],e[t+2]=A[2],e[t+3]=A[3],e[t+4]=A[4],e[t+5]=A[5],e[t+6]=A[6],e[t+7]=A[7],e[t+8]=A[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vc=new et,_u=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vu=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jp(){let n={enabled:!0,workingColorSpace:sA,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===dt&&(i.r=wn(i.r),i.g=wn(i.g),i.b=wn(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===dt&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ln?ir:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],A=[.3127,.329];return n.define({[sA]:{primaries:e,whitePoint:A,transfer:ir,toXYZ:_u,fromXYZ:vu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:A,transfer:dt,toXYZ:_u,fromXYZ:vu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),n}var it=Jp();function wn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Yi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ci,Ao=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let A;if(e instanceof HTMLCanvasElement)A=e;else{Ci===void 0&&(Ci=$i("canvas")),Ci.width=e.width,Ci.height=e.height;let i=Ci.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),A=Ci}return A.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$i("canvas");t.width=e.width,t.height=e.height;let A=t.getContext("2d");A.drawImage(e,0,0,e.width,e.height);let i=A.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=wn(s[r]/255)*255;return A.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let A=0;A<t.length;A++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[A]=Math.floor(wn(t[A]/255)*255):t[A]=wn(t[A]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zp=0,ts=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=WA(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let A={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(Wc(i[r].image)):s.push(Wc(i[r]))}else s=Wc(i);A.url=s}return t||(e.images[this.uuid]=A),A}};function Wc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ao.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var Qp=0,qc=new I,Bt=class n extends en{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,A=fA,i=fA,s=Vt,r=mA,a=IA,o=gA,c=n.DEFAULT_ANISOTROPY,l=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=WA(),this.name="",this.source=new ts(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=A,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=o,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let A=e[t];if(A===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&A&&i.isVector2&&A.isVector2||i&&A&&i.isVector3&&A.isVector3||i&&A&&i.isMatrix3&&A.isMatrix3?i.copy(A):this[t]=A}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let A={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(A.userData=this.userData),t||(e.textures[this.uuid]=A),A}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case QA:e.x=e.x-Math.floor(e.x);break;case fA:e.x=e.x<0?0:1;break;case Zi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case QA:e.y=e.y-Math.floor(e.y);break;case fA:e.y=e.y<0?0:1;break;case Zi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=zl;Bt.DEFAULT_ANISOTROPY=1;var ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,A=0,i=1){this.x=e,this.y=t,this.z=A,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,A,i){return this.x=e,this.y=t,this.z=A,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,A=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*A+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*A+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*A+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*A+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let A=Math.sqrt(1-t*t);return A<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/A,this.y=e.y/A,this.z=e.z/A),this}setAxisAngleFromRotationMatrix(e){let t,A,i,s,o=e.elements,c=o[0],l=o[4],h=o[8],u=o[1],f=o[5],d=o[9],b=o[2],m=o[6],p=o[10];if(Math.abs(l-u)<.01&&Math.abs(h-b)<.01&&Math.abs(d-m)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+b)<.1&&Math.abs(d+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,x=(f+1)/2,E=(p+1)/2,v=(l+u)/4,g=(h+b)/4,_=(d+m)/4;return M>x&&M>E?M<.01?(A=0,i=.707106781,s=.707106781):(A=Math.sqrt(M),i=v/A,s=g/A):x>E?x<.01?(A=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),A=v/i,s=_/i):E<.01?(A=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),A=g/s,i=_/s),this.set(A,i,s,t),this}let D=Math.sqrt((m-d)*(m-d)+(h-b)*(h-b)+(u-l)*(u-l));return Math.abs(D)<.001&&(D=1),this.x=(m-d)/D,this.y=(h-b)/D,this.z=(u-l)/D,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(rt(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this.z=e.z+(t.z-e.z)*A,this.w=e.w+(t.w-e.w)*A,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},no=class extends en{constructor(e=1,t=1,A={}){super(),A=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},A),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=A.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let i=A.count;for(let s=0;s<i;s++)this.textures[s]=new Bt({width:e,height:t,depth:A.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(A),this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveColorBuffer=A.resolveColorBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,this.storeMultisampledColorBuffer=A.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=A.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=A.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=A.depthTexture,this.samples=A.samples,this.multiview=A.multiview,this.useArrayDepthTexture=A.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let A=0;A<this.textures.length;A++)this.textures[A].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,A=1){if(this.width!==e||this.height!==t||this.depth!==A){this.width=e,this.height=t,this.depth=A;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;o.width=e,o.height=t,o.depth=A,a.isData3DTexture!==!0&&(a.isArrayTexture=o.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=A),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,A=e.textures.length;t<A;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ts(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},It=class extends no{constructor(e=1,t=1,A={}){super(e,t,A),this.isWebGLRenderTarget=!0}},rr=class extends Bt{constructor(e=null,t=1,A=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:A,depth:i},this.magFilter=_t,this.minFilter=_t,this.wrapR=fA,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var io=class extends Bt{constructor(e=null,t=1,A=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:A,depth:i},this.magFilter=_t,this.minFilter=_t,this.wrapR=fA,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Je=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,A,i,s,r,a,o,c,l,h,u,f,d,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,A,i,s,r,a,o,c,l,h,u,f,d,b,m)}set(e,t,A,i,s,r,a,o,c,l,h,u,f,d,b,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=A,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=o,p[2]=c,p[6]=l,p[10]=h,p[14]=u,p[3]=f,p[7]=d,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,A=e.elements;return t[0]=A[0],t[1]=A[1],t[2]=A[2],t[3]=A[3],t[4]=A[4],t[5]=A[5],t[6]=A[6],t[7]=A[7],t[8]=A[8],t[9]=A[9],t[10]=A[10],t[11]=A[11],t[12]=A[12],t[13]=A[13],t[14]=A[14],t[15]=A[15],this}copyPosition(e){let t=this.elements,A=e.elements;return t[12]=A[12],t[13]=A[13],t[14]=A[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,A){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),A.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),A.setFromMatrixColumn(this,2),this)}makeBasis(e,t,A){return this.set(e.x,t.x,A.x,0,e.y,t.y,A.y,0,e.z,t.z,A.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,A=e.elements,i=1/Ii.setFromMatrixColumn(e,0).length(),s=1/Ii.setFromMatrixColumn(e,1).length(),r=1/Ii.setFromMatrixColumn(e,2).length();return t[0]=A[0]*i,t[1]=A[1]*i,t[2]=A[2]*i,t[3]=0,t[4]=A[4]*s,t[5]=A[5]*s,t[6]=A[6]*s,t[7]=0,t[8]=A[8]*r,t[9]=A[9]*r,t[10]=A[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,A=e.x,i=e.y,s=e.z,r=Math.cos(A),a=Math.sin(A),o=Math.cos(i),c=Math.sin(i),l=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=r*l,f=r*h,d=a*l,b=a*h;t[0]=o*l,t[4]=-o*h,t[8]=c,t[1]=f+d*c,t[5]=u-b*c,t[9]=-a*o,t[2]=b-u*c,t[6]=d+f*c,t[10]=r*o}else if(e.order==="YXZ"){let u=o*l,f=o*h,d=c*l,b=c*h;t[0]=u+b*a,t[4]=d*a-f,t[8]=r*c,t[1]=r*h,t[5]=r*l,t[9]=-a,t[2]=f*a-d,t[6]=b+u*a,t[10]=r*o}else if(e.order==="ZXY"){let u=o*l,f=o*h,d=c*l,b=c*h;t[0]=u-b*a,t[4]=-r*h,t[8]=d+f*a,t[1]=f+d*a,t[5]=r*l,t[9]=b-u*a,t[2]=-r*c,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let u=r*l,f=r*h,d=a*l,b=a*h;t[0]=o*l,t[4]=d*c-f,t[8]=u*c+b,t[1]=o*h,t[5]=b*c+u,t[9]=f*c-d,t[2]=-c,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let u=r*o,f=r*c,d=a*o,b=a*c;t[0]=o*l,t[4]=b-u*h,t[8]=d*h+f,t[1]=h,t[5]=r*l,t[9]=-a*l,t[2]=-c*l,t[6]=f*h+d,t[10]=u-b*h}else if(e.order==="XZY"){let u=r*o,f=r*c,d=a*o,b=a*c;t[0]=o*l,t[4]=-h,t[8]=c*l,t[1]=u*h+b,t[5]=r*l,t[9]=f*h-d,t[2]=d*h-f,t[6]=a*l,t[10]=b*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($p,e,em)}lookAt(e,t,A){let i=this.elements;return PA.subVectors(e,t),PA.lengthSq()===0&&(PA.z=1),PA.normalize(),Un.crossVectors(A,PA),Un.lengthSq()===0&&(Math.abs(A.z)===1?PA.x+=1e-4:PA.z+=1e-4,PA.normalize(),Un.crossVectors(A,PA)),Un.normalize(),ua.crossVectors(PA,Un),i[0]=Un.x,i[4]=ua.x,i[8]=PA.x,i[1]=Un.y,i[5]=ua.y,i[9]=PA.y,i[2]=Un.z,i[6]=ua.z,i[10]=PA.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let A=e.elements,i=t.elements,s=this.elements,r=A[0],a=A[4],o=A[8],c=A[12],l=A[1],h=A[5],u=A[9],f=A[13],d=A[2],b=A[6],m=A[10],p=A[14],D=A[3],M=A[7],x=A[11],E=A[15],v=i[0],g=i[4],_=i[8],O=i[12],T=i[1],C=i[5],F=i[9],L=i[13],U=i[2],V=i[6],j=i[10],H=i[14],ne=i[3],q=i[7],Ae=i[11],be=i[15];return s[0]=r*v+a*T+o*U+c*ne,s[4]=r*g+a*C+o*V+c*q,s[8]=r*_+a*F+o*j+c*Ae,s[12]=r*O+a*L+o*H+c*be,s[1]=l*v+h*T+u*U+f*ne,s[5]=l*g+h*C+u*V+f*q,s[9]=l*_+h*F+u*j+f*Ae,s[13]=l*O+h*L+u*H+f*be,s[2]=d*v+b*T+m*U+p*ne,s[6]=d*g+b*C+m*V+p*q,s[10]=d*_+b*F+m*j+p*Ae,s[14]=d*O+b*L+m*H+p*be,s[3]=D*v+M*T+x*U+E*ne,s[7]=D*g+M*C+x*V+E*q,s[11]=D*_+M*F+x*j+E*Ae,s[15]=D*O+M*L+x*H+E*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],A=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],c=e[13],l=e[2],h=e[6],u=e[10],f=e[14],d=e[3],b=e[7],m=e[11],p=e[15],D=o*f-c*u,M=a*f-c*h,x=a*u-o*h,E=r*f-c*l,v=r*u-o*l,g=r*h-a*l;return t*(b*D-m*M+p*x)-A*(d*D-m*E+p*v)+i*(d*M-b*E+p*g)-s*(d*x-b*v+m*g)}determinantAffine(){let e=this.elements,t=e[0],A=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],c=e[6],l=e[10];return t*(r*l-a*c)-A*(s*l-a*o)+i*(s*c-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,A){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=A),this}invert(){let e=this.elements,t=e[0],A=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],l=e[8],h=e[9],u=e[10],f=e[11],d=e[12],b=e[13],m=e[14],p=e[15],D=t*a-A*r,M=t*o-i*r,x=t*c-s*r,E=A*o-i*a,v=A*c-s*a,g=i*c-s*o,_=l*b-h*d,O=l*m-u*d,T=l*p-f*d,C=h*m-u*b,F=h*p-f*b,L=u*p-f*m,U=D*L-M*F+x*C+E*T-v*O+g*_;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/U;return e[0]=(a*L-o*F+c*C)*V,e[1]=(i*F-A*L-s*C)*V,e[2]=(b*g-m*v+p*E)*V,e[3]=(u*v-h*g-f*E)*V,e[4]=(o*T-r*L-c*O)*V,e[5]=(t*L-i*T+s*O)*V,e[6]=(m*x-d*g-p*M)*V,e[7]=(l*g-u*x+f*M)*V,e[8]=(r*F-a*T+c*_)*V,e[9]=(A*T-t*F-s*_)*V,e[10]=(d*v-b*x+p*D)*V,e[11]=(h*x-l*v-f*D)*V,e[12]=(a*O-r*C-o*_)*V,e[13]=(t*C-A*O+i*_)*V,e[14]=(b*M-d*E-m*D)*V,e[15]=(l*E-h*M+u*D)*V,this}scale(e){let t=this.elements,A=e.x,i=e.y,s=e.z;return t[0]*=A,t[4]*=i,t[8]*=s,t[1]*=A,t[5]*=i,t[9]*=s,t[2]*=A,t[6]*=i,t[10]*=s,t[3]*=A,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],A=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,A,i))}makeTranslation(e,t,A){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,A,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),A=Math.sin(e);return this.set(1,0,0,0,0,t,-A,0,0,A,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,0,A,0,0,1,0,0,-A,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,-A,0,0,A,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let A=Math.cos(t),i=Math.sin(t),s=1-A,r=e.x,a=e.y,o=e.z,c=s*r,l=s*a;return this.set(c*r+A,c*a-i*o,c*o+i*a,0,c*a+i*o,l*a+A,l*o-i*r,0,c*o-i*a,l*o+i*r,s*o*o+A,0,0,0,0,1),this}makeScale(e,t,A){return this.set(e,0,0,0,0,t,0,0,0,0,A,0,0,0,0,1),this}makeShear(e,t,A,i,s,r){return this.set(1,A,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,A){let i=this.elements,s=t._x,r=t._y,a=t._z,o=t._w,c=s+s,l=r+r,h=a+a,u=s*c,f=s*l,d=s*h,b=r*l,m=r*h,p=a*h,D=o*c,M=o*l,x=o*h,E=A.x,v=A.y,g=A.z;return i[0]=(1-(b+p))*E,i[1]=(f+x)*E,i[2]=(d-M)*E,i[3]=0,i[4]=(f-x)*v,i[5]=(1-(u+p))*v,i[6]=(m+D)*v,i[7]=0,i[8]=(d+M)*g,i[9]=(m-D)*g,i[10]=(1-(u+b))*g,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,A){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return A.set(1,1,1),t.identity(),this;let r=Ii.set(i[0],i[1],i[2]).length(),a=Ii.set(i[4],i[5],i[6]).length(),o=Ii.set(i[8],i[9],i[10]).length();s<0&&(r=-r),kA.copy(this);let c=1/r,l=1/a,h=1/o;return kA.elements[0]*=c,kA.elements[1]*=c,kA.elements[2]*=c,kA.elements[4]*=l,kA.elements[5]*=l,kA.elements[6]*=l,kA.elements[8]*=h,kA.elements[9]*=h,kA.elements[10]*=h,t.setFromRotationMatrix(kA),A.x=r,A.y=a,A.z=o,this}makePerspective(e,t,A,i,s,r,a=TA,o=!1){let c=this.elements,l=2*s/(t-e),h=2*s/(A-i),u=(t+e)/(t-e),f=(A+i)/(A-i),d,b;if(o)d=s/(r-s),b=r*s/(r-s);else if(a===TA)d=-(r+s)/(r-s),b=-2*r*s/(r-s);else if(a===Qi)d=-r/(r-s),b=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,A,i,s,r,a=TA,o=!1){let c=this.elements,l=2/(t-e),h=2/(A-i),u=-(t+e)/(t-e),f=-(A+i)/(A-i),d,b;if(o)d=1/(r-s),b=r/(r-s);else if(a===TA)d=-2/(r-s),b=-(r+s)/(r-s);else if(a===Qi)d=-1/(r-s),b=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,A=e.elements;for(let i=0;i<16;i++)if(t[i]!==A[i])return!1;return!0}fromArray(e,t=0){for(let A=0;A<16;A++)this.elements[A]=e[A+t];return this}toArray(e=[],t=0){let A=this.elements;return e[t]=A[0],e[t+1]=A[1],e[t+2]=A[2],e[t+3]=A[3],e[t+4]=A[4],e[t+5]=A[5],e[t+6]=A[6],e[t+7]=A[7],e[t+8]=A[8],e[t+9]=A[9],e[t+10]=A[10],e[t+11]=A[11],e[t+12]=A[12],e[t+13]=A[13],e[t+14]=A[14],e[t+15]=A[15],e}},Ii=new I,kA=new Je,$p=new I(0,0,0),em=new I(1,1,1),Un=new I,ua=new I,PA=new I,Mu=new Je,yu=new _A,bn=class n{constructor(e=0,t=0,A=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=A,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,A,i=this._order){return this._x=e,this._y=t,this._z=A,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,A=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],c=i[5],l=i[9],h=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(o,s));break;case"ZYX":this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(o,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-rt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,A===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,A){return Mu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mu,t,A)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yu.setFromEuler(this),this.setFromQuaternion(yu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var As=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tm=0,Su=new I,Li=new _A,un=new Je,fa=new I,Hs=new I,Am=new I,nm=new _A,Eu=new I(1,0,0),Tu=new I(0,1,0),Ru=new I(0,0,1),Cu={type:"added"},im={type:"removed"},Ni={type:"childadded",child:null},Xc={type:"childremoved",child:null},jc=!0,Kc=!0,Lt=class n extends en{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=WA(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new bn,A=new _A,i=new I(1,1,1);function s(){A.setFromEuler(t,!1)}function r(){t.setFromQuaternion(A,void 0,!1)}t._onChange(s),A._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:A},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Je},normalMatrix:{value:new et}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=jc,this.matrixWorldAutoUpdate=Kc,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(Eu,e)}rotateY(e){return this.rotateOnAxis(Tu,e)}rotateZ(e){return this.rotateOnAxis(Ru,e)}translateOnAxis(e,t){return Su.copy(e).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eu,e)}translateY(e){return this.translateOnAxis(Tu,e)}translateZ(e){return this.translateOnAxis(Ru,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(e,t,A){e.isVector3?fa.copy(e):fa.set(e,t,A);let i=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(Hs,fa,this.up):un.lookAt(fa,Hs,this.up),this.quaternion.setFromRotationMatrix(un),i&&(un.extractRotation(i.matrixWorld),Li.setFromRotationMatrix(un),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cu),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let A=0;A<arguments.length;A++)this.remove(arguments[A]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(im),Xc.child=e,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),un.multiply(e.parent.matrixWorld)),e.applyMatrix4(un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cu),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let A=0,i=this.children.length;A<i;A++){let r=this.children[A].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,A=[]){this[e]===t&&A.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,A);return A}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,e,Am),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,nm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,A=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*A-s[8]*i,s[13]+=A-s[1]*t-s[5]*A-s[9]*i,s[14]+=i-s[2]*t-s[6]*A-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].updateMatrixWorld(e)}updateWorldMatrix(e,t,A=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(A=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,A)}return A}toJSON(e){let t=e===void 0||typeof e=="string",A={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},A.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,o){return a[o.uuid]===void 0&&(a[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let c=0,l=o.length;c<l;c++){let h=o[c];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,c=this.material.length;o<c;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),c=r(e.textures),l=r(e.images),h=r(e.shapes),u=r(e.skeletons),f=r(e.animations),d=r(e.nodes);a.length>0&&(A.geometries=a),o.length>0&&(A.materials=o),c.length>0&&(A.textures=c),l.length>0&&(A.images=l),h.length>0&&(A.shapes=h),u.length>0&&(A.skeletons=u),f.length>0&&(A.animations=f),d.length>0&&(A.nodes=d)}return A.object=i,A;function r(a){let o=[];for(let c in a){let l=a[c];delete l.metadata,o.push(l)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let A=0;A<e.children.length;A++){let i=e.children[A];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return RA('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){RA('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return RA('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){RA('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kc=e}};Lt.DEFAULT_UP=new I(0,1,0);var kt=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},sm={type:"move"},ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let A of e.hand.values())this._getHandJoint(t,A)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,A){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,A),p=this._getHandJoint(c,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let l=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=l.position.distanceTo(h.position),f=.02,d=.005;c.inputState.pinching&&u>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,A),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,A),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sm)))}return a!==null&&(a.visible=i!==null),o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let A=new kt;A.matrixAutoUpdate=!1,A.visible=!1,e.joints[t.jointName]=A,e.add(A)}return e.joints[t.jointName]}},nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},HA={h:0,s:0,l:0},ni={h:0,s:0,l:0};function Yc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ce=class{constructor(e,t,A){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,A)}set(e,t,A){if(t===void 0&&A===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,A);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,A,i=it.workingColorSpace){return this.r=e,this.g=t,this.b=A,it.colorSpaceToWorking(this,i),this}setHSL(e,t,A,i=it.workingColorSpace){if(e=eh(e,1),t=rt(t,0,1),A=rt(A,0,1),t===0)this.r=this.g=this.b=A;else{let s=A<=.5?A*(1+t):A+t-A*t,r=2*A-s;this.r=Yc(r,s,e+1/3),this.g=Yc(r,s,e),this.b=Yc(r,s,e-1/3)}return it.colorSpaceToWorking(this,i),this}setStyle(e,t=Dt){function A(s){s!==void 0&&parseFloat(s)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return A(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return A(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return A(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let A=nd[e.toLowerCase()];return A!==void 0?this.setHex(A,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}copyLinearToSRGB(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return it.workingToColorSpace(eA.copy(this),e),Math.round(rt(eA.r*255,0,255))*65536+Math.round(rt(eA.g*255,0,255))*256+Math.round(rt(eA.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(eA.copy(this),t);let A=eA.r,i=eA.g,s=eA.b,r=Math.max(A,i,s),a=Math.min(A,i,s),o,c,l=(a+r)/2;if(a===r)o=0,c=0;else{let h=r-a;switch(c=l<=.5?h/(r+a):h/(2-r-a),r){case A:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-A)/h+2;break;case s:o=(A-i)/h+4;break}o/=6}return e.h=o,e.s=c,e.l=l,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(eA.copy(this),t),e.r=eA.r,e.g=eA.g,e.b=eA.b,e}getStyle(e=Dt){it.workingToColorSpace(eA.copy(this),e);let t=eA.r,A=eA.g,i=eA.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${A.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(A*255)},${Math.round(i*255)})`}offsetHSL(e,t,A){return this.getHSL(HA),this.setHSL(HA.h+e,HA.s+t,HA.l+A)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,A){return this.r=e.r+(t.r-e.r)*A,this.g=e.g+(t.g-e.g)*A,this.b=e.b+(t.b-e.b)*A,this}lerpHSL(e,t){this.getHSL(HA),e.getHSL(ni),HA.s===0&&(HA.h=ni.h),ni.s===0&&(ni.h=HA.h);let A=tr(HA.h,ni.h,t),i=tr(HA.s,ni.s,t),s=tr(HA.l,ni.l,t);return this.setHSL(A,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,A=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*A+s[6]*i,this.g=s[1]*t+s[4]*A+s[7]*i,this.b=s[2]*t+s[5]*A+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},eA=new Ce;Ce.NAMES=nd;var ar=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zA=new I,fn=new I,Jc=new I,dn=new I,Bi=new I,Oi=new I,Iu=new I,Zc=new I,Qc=new I,$c=new I,el=new ut,tl=new ut,Al=new ut,is=class n{constructor(e=new I,t=new I,A=new I){this.a=e,this.b=t,this.c=A}static getNormal(e,t,A,i){i.subVectors(A,t),zA.subVectors(e,t),i.cross(zA);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,A,i,s){zA.subVectors(i,t),fn.subVectors(A,t),Jc.subVectors(e,t);let r=zA.dot(zA),a=zA.dot(fn),o=zA.dot(Jc),c=fn.dot(fn),l=fn.dot(Jc),h=r*c-a*a;if(h===0)return s.set(0,0,0),null;let u=1/h,f=(c*o-a*l)*u,d=(r*l-a*o)*u;return s.set(1-f-d,d,f)}static containsPoint(e,t,A,i){return this.getBarycoord(e,t,A,i,dn)===null?!1:dn.x>=0&&dn.y>=0&&dn.x+dn.y<=1}static getInterpolation(e,t,A,i,s,r,a,o){return this.getBarycoord(e,t,A,i,dn)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(s,dn.x),o.addScaledVector(r,dn.y),o.addScaledVector(a,dn.z),o)}static getInterpolatedAttribute(e,t,A,i,s,r){return el.setScalar(0),tl.setScalar(0),Al.setScalar(0),el.fromBufferAttribute(e,t),tl.fromBufferAttribute(e,A),Al.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(el,s.x),r.addScaledVector(tl,s.y),r.addScaledVector(Al,s.z),r}static isFrontFacing(e,t,A,i){return zA.subVectors(A,t),fn.subVectors(e,t),zA.cross(fn).dot(i)<0}set(e,t,A){return this.a.copy(e),this.b.copy(t),this.c.copy(A),this}setFromPointsAndIndices(e,t,A,i){return this.a.copy(e[t]),this.b.copy(e[A]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,A,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,A),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zA.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),zA.cross(fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,A,i,s){return n.getInterpolation(e,this.a,this.b,this.c,t,A,i,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let A=this.a,i=this.b,s=this.c,r,a;Bi.subVectors(i,A),Oi.subVectors(s,A),Zc.subVectors(e,A);let o=Bi.dot(Zc),c=Oi.dot(Zc);if(o<=0&&c<=0)return t.copy(A);Qc.subVectors(e,i);let l=Bi.dot(Qc),h=Oi.dot(Qc);if(l>=0&&h<=l)return t.copy(i);let u=o*h-l*c;if(u<=0&&o>=0&&l<=0&&o-l>0)return r=o/(o-l),t.copy(A).addScaledVector(Bi,r);$c.subVectors(e,s);let f=Bi.dot($c),d=Oi.dot($c);if(d>=0&&f<=d)return t.copy(s);let b=f*c-o*d;if(b<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(A).addScaledVector(Oi,a);let m=l*d-f*h;if(m<=0&&h-l>=0&&f-d>=0)return Iu.subVectors(s,i),a=(h-l)/(h-l+(f-d)),t.copy(i).addScaledVector(Iu,a);let p=1/(m+b+u);return r=b*p,a=u*p,t.copy(A).addScaledVector(Bi,r).addScaledVector(Oi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rA=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,A=e.length;t<A;t+=3)this.expandByPoint(GA.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,A=e.count;t<A;t++)this.expandByPoint(GA.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,A=e.length;t<A;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let A=GA.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(A),this.max.copy(e).add(A),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let A=e.geometry;if(A!==void 0){let s=A.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,GA):GA.fromBufferAttribute(s,r),GA.applyMatrix4(e.matrixWorld),this.expandByPoint(GA);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)):(A.boundingBox===null&&A.computeBoundingBox(),da.copy(A.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,GA),GA.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,A;return e.normal.x>0?(t=e.normal.x*this.min.x,A=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,A=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,A+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,A+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,A+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,A+=e.normal.z*this.min.z),t<=-e.constant&&A>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(zs),pa.subVectors(this.max,zs),Fi.subVectors(e.a,zs),Ui.subVectors(e.b,zs),ki.subVectors(e.c,zs),!nl(rm,Fi,Ui,ki,pa)))return!1;kn.subVectors(Ui,Fi),Hn.subVectors(ki,Ui),ii.subVectors(Fi,ki);let t=[0,-kn.z,kn.y,0,-Hn.z,Hn.y,0,-ii.z,ii.y,kn.z,0,-kn.x,Hn.z,0,-Hn.x,ii.z,0,-ii.x,-kn.y,kn.x,0,-Hn.y,Hn.x,0,-ii.y,ii.x,0];return nl(t,Fi,Ui,ki,pa)?(ma.crossVectors(kn,Hn),t=[ma.x,ma.y,ma.z],nl(t,Fi,Ui,ki,pa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,GA).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(GA).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pn=[new I,new I,new I,new I,new I,new I,new I,new I],GA=new I,da=new rA,Fi=new I,Ui=new I,ki=new I,kn=new I,Hn=new I,ii=new I,zs=new I,pa=new I,ma=new I,si=new I,rm=[1,0,0,0,1,0,0,0,1];function nl(n,e,t,A,i){for(let s=0,r=n.length-3;s<=r;s+=3){si.fromArray(n,s);let a=i.x*Math.abs(si.x)+i.y*Math.abs(si.y)+i.z*Math.abs(si.z),o=e.dot(si),c=t.dot(si),l=A.dot(si);if(Math.max(-Math.max(o,c,l),Math.min(o,c,l))>a)return!1}return!0}var Ft=new I,ga=new oe,am=0,Ct=class extends en{constructor(e,t,A=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:am++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=A,this.usage=Ql,this.updateRanges=[],this.gpuType=tA,this.version=0,this._normalizationScale=e!==void 0?lc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,A){e*=this.itemSize,A*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[A+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,A=this.count;t<A;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXY(t,ga.x,ga.y);else if(this.itemSize===3)for(let t=0,A=this.count;t<A;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,A=this.count;t<A;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,A=this.count;t<A;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,A=this.count;t<A;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let A=this.array[e*this.itemSize+t];return this.normalized&&(A=this._denormalize(A)),A}setComponent(e,t,A){return this.normalized&&(A=this._normalize(A)),this.array[e*this.itemSize+t]=A,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,A){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),A=this._normalize(A)),this.array[e+0]=t,this.array[e+1]=A,this}setXYZ(e,t,A,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),A=this._normalize(A),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=A,this.array[e+2]=i,this}setXYZW(e,t,A,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),A=this._normalize(A),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=A,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):th(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ah(e,this.array)}};var ss=class extends Ct{constructor(e,t,A){super(new Uint16Array(e),t,A)}};var rs=class extends Ct{constructor(e,t,A){super(new Uint32Array(e),t,A)}};var gt=class extends Ct{constructor(e,t,A){super(new Float32Array(e),t,A)}},om=new rA,Gs=new I,il=new I,dA=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let A=this.center;t!==void 0?A.copy(t):om.setFromPoints(e).getCenter(A);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,A.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let A=this.center.distanceToSquared(e);return t.copy(e),A>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);let t=Gs.lengthSq();if(t>this.radius*this.radius){let A=Math.sqrt(t),i=(A-this.radius)*.5;this.center.addScaledVector(Gs,i/A),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(il)),this.expandByPoint(Gs.copy(e.center).sub(il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cm=0,EA=new Je,sl=new Lt,Hi=new I,xA=new rA,Vs=new rA,YA=new I,wa=new I,ba=new I,vt=class n extends en{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=WA(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ip(e)?rs:ss)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,A=0){this.groups.push({start:e,count:t,materialIndex:A})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let A=this.attributes.normal;if(A!==void 0){let s=new et().getNormalMatrix(e);A.applyNormalMatrix(s),A.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return EA.makeRotationFromQuaternion(e),this.applyMatrix4(EA),this}rotateX(e){return EA.makeRotationX(e),this.applyMatrix4(EA),this}rotateY(e){return EA.makeRotationY(e),this.applyMatrix4(EA),this}rotateZ(e){return EA.makeRotationZ(e),this.applyMatrix4(EA),this}translate(e,t,A){return EA.makeTranslation(e,t,A),this.applyMatrix4(EA),this}scale(e,t,A){return EA.makeScale(e,t,A),this.applyMatrix4(EA),this}lookAt(e){return sl.lookAt(e),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let A=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];A.push(r.x,r.y,r.z||0)}this.setAttribute("position",new gt(A,3))}else{let A=Math.min(e.length,t.count);for(let i=0;i<A;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rA);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let A=0,i=t.length;A<i;A++){let s=t[A];xA.setFromBufferAttribute(s),this.morphTargetsRelative?(wa.addVectors(this.boundingBox.min,xA.min),ba.addVectors(this.boundingBox.max,xA.max),this.boundingBox.expandByPoint(wa),this.boundingBox.expandByPoint(ba)):(this.boundingBox.expandByPoint(xA.min),this.boundingBox.expandByPoint(xA.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dA);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let A=this.boundingSphere.center;if(xA.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];Vs.setFromBufferAttribute(a),this.morphTargetsRelative?(wa.addVectors(xA.min,Vs.min),ba.addVectors(xA.max,Vs.max),xA.expandByPoint(wa),xA.expandByPoint(ba)):(xA.expandByPoint(Vs.min),xA.expandByPoint(Vs.max))}xA.getCenter(A);let i=0;for(let s=0,r=e.count;s<r;s++)YA.fromBufferAttribute(e,s),i=Math.max(i,A.distanceToSquared(YA));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++)YA.fromBufferAttribute(a,c),o&&(Hi.fromBufferAttribute(e,c),YA.add(Hi)),i=Math.max(i,A.distanceToSquared(YA))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let A=t.position,i=t.normal,s=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==A.count)&&(r=new Ct(new Float32Array(4*A.count),4),this.setAttribute("tangent",r));let a=[],o=[],c=new Uint8Array(A.count);for(let O=0;O<A.count;O++)a[O]=new I,o[O]=new I;let l=new I,h=new I,u=new I,f=new oe,d=new oe,b=new oe,m=new I,p=new I;function D(O,T,C){c[O]=c[T]=c[C]=1,l.fromBufferAttribute(A,O),h.fromBufferAttribute(A,T),u.fromBufferAttribute(A,C),f.fromBufferAttribute(s,O),d.fromBufferAttribute(s,T),b.fromBufferAttribute(s,C),h.sub(l),u.sub(l),d.sub(f),b.sub(f);let F=1/(d.x*b.y-b.x*d.y);isFinite(F)&&(m.copy(h).multiplyScalar(b.y).addScaledVector(u,-d.y).multiplyScalar(F),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-b.x).multiplyScalar(F),a[O].add(m),a[T].add(m),a[C].add(m),o[O].add(p),o[T].add(p),o[C].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let O=0,T=M.length;O<T;++O){let C=M[O],F=C.start,L=C.count;for(let U=F,V=Math.min(e.count,F+L);U<V;U+=3)D(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let x=new I,E=new I,v=new I,g=new I;function _(O){v.fromBufferAttribute(i,O),g.copy(v);let T=a[O];x.copy(T),x.sub(v.multiplyScalar(v.dot(T))).normalize(),x.lengthSq()===0&&(Math.abs(g.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(g,x).normalize()),E.crossVectors(g,T);let F=E.dot(o[O])<0?-1:1;r.setXYZW(O,x.x,x.y,x.z,F)}for(let O=0,T=A.count;O<T;++O)c[O]&&_(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let A=this.getAttribute("normal");if(A===void 0||A.count!==t.count)A=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",A);else for(let u=0,f=A.count;u<f;u++)A.setXYZ(u,0,0,0);let i=new I,s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I;if(e)for(let u=0,f=e.count;u<f;u+=3){let d=e.getX(u+0),b=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,d),s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,m),l.subVectors(r,s),h.subVectors(i,s),l.cross(h),a.fromBufferAttribute(A,d),o.fromBufferAttribute(A,b),c.fromBufferAttribute(A,m),a.add(l),o.add(l),c.add(l),A.setXYZ(d,a.x,a.y,a.z),A.setXYZ(b,o.x,o.y,o.z),A.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),l.subVectors(r,s),h.subVectors(i,s),l.cross(h),A.setXYZ(u+0,l.x,l.y,l.z),A.setXYZ(u+1,l.x,l.y,l.z),A.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),A.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,A=e.count;t<A;t++)YA.fromBufferAttribute(e,t),YA.normalize(),e.setXYZ(t,YA.x,YA.y,YA.z)}toNonIndexed(){function e(a,o){let c=a.array,l=a.itemSize,h=a.normalized,u=new c.constructor(o.length*l),f=0,d=0;for(let b=0,m=o.length;b<m;b++){a.isInterleavedBufferAttribute?f=o[b]*a.data.stride+a.offset:f=o[b]*l;for(let p=0;p<l;p++)u[d++]=c[f++]}return new Ct(u,l,h)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,A=this.index.array,i=this.attributes;for(let a in i){let o=i[a],c=e(o,A);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let o=[],c=s[a];for(let l=0,h=c.length;l<h;l++){let u=c[l],f=e(u,A);o.push(f)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let A=this.attributes;for(let o in A){let c=A[o];e.data.attributes[o]=c.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],l=[];for(let h=0,u=c.length;h<u;h++){let f=c[h];l.push(f.toJSON(e.data))}l.length>0&&(i[o]=l,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let A=e.index;A!==null&&this.setIndex(A.clone());let i=e.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(t))}let s=e.morphAttributes;for(let c in s){let l=[],h=s[c];for(let u=0,f=h.length;u<f;u++)l.push(h[u].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,l=r.length;c<l;c++){let h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ql,this.updateRanges=[],this.version=0,this.uuid=WA()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,A){e*=this.stride,A*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[A+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let A=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(A,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let A={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return A.usage=this.usage,A}};function Lu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=WA()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var iA=new I,Vn=class n{constructor(e,t,A,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=A,this.normalized=i,this._normalizationScale=e!==void 0?lc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,A=this.data.count;t<A;t++)iA.fromBufferAttribute(this,t),iA.applyMatrix4(e),this.setXYZ(t,iA.x,iA.y,iA.z);return this}applyNormalMatrix(e){for(let t=0,A=this.count;t<A;t++)iA.fromBufferAttribute(this,t),iA.applyNormalMatrix(e),this.setXYZ(t,iA.x,iA.y,iA.z);return this}transformDirection(e){for(let t=0,A=this.count;t<A;t++)iA.fromBufferAttribute(this,t),iA.transformDirection(e),this.setXYZ(t,iA.x,iA.y,iA.z);return this}getComponent(e,t){let A=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(A=this._denormalize(A)),A}setComponent(e,t,A){return this.normalized&&(A=this._normalize(A)),this.data.array[e*this.data.stride+this.offset+t]=A,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,A){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),A=this._normalize(A)),this.data.array[e+0]=t,this.data.array[e+1]=A,this}setXYZ(e,t,A,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),A=this._normalize(A),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=A,this.data.array[e+2]=i,this}setXYZW(e,t,A,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),A=this._normalize(A),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=A,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){sr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let A=0;A<this.count;A++){let i=A*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){sr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let A=0;A<this.count;A++){let i=A*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):th(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ah(e,this.data.array)}},rl=new I,lm=new I,hm=new et,DA=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,A,i){return this.normal.set(e,t,A),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,A){let i=rl.subVectors(A,t).cross(lm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,A=!0){let i=e.delta(rl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return A===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),A=this.distanceToPoint(e.end);return t<0&&A>0||A<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let A=t||hm.getNormalMatrix(e),i=this.coplanarPoint(rl).applyMatrix4(e),s=this.normal.applyMatrix3(A).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},um=0,aA=class extends en{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=WA(),this.name="",this.type="Material",this.blending=bs,this.side=rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ul,this.blendDst=kl,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ka,this.stencilZFail=Ka,this.stencilZPass=Ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let A=e[t];if(A===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(A):i&&i.isVector2&&A&&A.isVector2||i&&i.isEuler&&A&&A.isEuler||i&&i.isVector3&&A&&A.isVector3?i.copy(A):this[t]=A}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let A={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};A.uuid=this.uuid,A.type=this.type,A.blending=this.blending,A.side=this.side,A.shadowSide=this.shadowSide,A.vertexColors=this.vertexColors,A.opacity=this.opacity,A.transparent=this.transparent,A.blendSrc=this.blendSrc,A.blendDst=this.blendDst,A.blendEquation=this.blendEquation,A.blendSrcAlpha=this.blendSrcAlpha,A.blendDstAlpha=this.blendDstAlpha,A.blendEquationAlpha=this.blendEquationAlpha,A.blendColor=this.blendColor.getHex(),A.blendAlpha=this.blendAlpha,A.depthFunc=this.depthFunc,A.depthTest=this.depthTest,A.depthWrite=this.depthWrite,A.colorWrite=this.colorWrite,A.clipIntersection=this.clipIntersection,A.clipShadows=this.clipShadows,A.stencilWriteMask=this.stencilWriteMask,A.stencilFunc=this.stencilFunc,A.stencilRef=this.stencilRef,A.stencilFuncMask=this.stencilFuncMask,A.stencilFail=this.stencilFail,A.stencilZFail=this.stencilZFail,A.stencilZPass=this.stencilZPass,A.stencilWrite=this.stencilWrite,A.polygonOffset=this.polygonOffset,A.polygonOffsetFactor=this.polygonOffsetFactor,A.polygonOffsetUnits=this.polygonOffsetUnits,A.dithering=this.dithering,A.alphaTest=this.alphaTest,A.alphaHash=this.alphaHash,A.alphaToCoverage=this.alphaToCoverage,A.premultipliedAlpha=this.premultipliedAlpha,A.forceSinglePass=this.forceSinglePass,A.allowOverride=this.allowOverride,A.visible=this.visible,A.toneMapped=this.toneMapped,A.name=this.name,this.color&&this.color.isColor&&(A.color=this.color.getHex()),this.roughness!==void 0&&(A.roughness=this.roughness),this.metalness!==void 0&&(A.metalness=this.metalness),this.sheen!==void 0&&(A.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(A.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(A.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(A.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(A.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(A.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(A.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(A.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(A.shininess=this.shininess),this.clearcoat!==void 0&&(A.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(A.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(A.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(A.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(A.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(A.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(A.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,A.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(A.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(A.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(A.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(A.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(A.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(A.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(A.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(A.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(A.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(A.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(A.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(A.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(A.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(A.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(A.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(A.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(A.lightMap=this.lightMap.toJSON(e).uuid,A.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(A.aoMap=this.aoMap.toJSON(e).uuid,A.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(A.bumpMap=this.bumpMap.toJSON(e).uuid,A.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(A.normalMap=this.normalMap.toJSON(e).uuid,A.normalMapType=this.normalMapType,A.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(A.displacementMap=this.displacementMap.toJSON(e).uuid,A.displacementScale=this.displacementScale,A.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(A.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(A.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(A.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(A.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(A.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(A.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(A.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(A.combine=this.combine)),this.envMapRotation!==void 0&&(A.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(A.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(A.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(A.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(A.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(A.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(A.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(A.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(A.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(A.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(A.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(A.size=this.size),this.sizeAttenuation!==void 0&&(A.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(A.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(A.rotation=this.rotation),this.depthPacking!==void 0&&(A.depthPacking=this.depthPacking),this.linewidth!==void 0&&(A.linewidth=this.linewidth),this.linecap!==void 0&&(A.linecap=this.linecap),this.linejoin!==void 0&&(A.linejoin=this.linejoin),this.dashSize!==void 0&&(A.dashSize=this.dashSize),this.gapSize!==void 0&&(A.gapSize=this.gapSize),this.scale!==void 0&&(A.scale=this.scale),this.wireframe!==void 0&&(A.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(A.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(A.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(A.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(A.flatShading=this.flatShading),this.fog!==void 0&&(A.fog=this.fog),Object.keys(this.userData).length>0&&(A.userData=this.userData);function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);s.length>0&&(A.textures=s),r.length>0&&(A.images=r)}return A}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(A=>new DA().fromJSON(A))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let A=e.normalScale;Array.isArray(A)===!1&&(A=[A,A]),this.normalScale=new oe().fromArray(A)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,A=null;if(t!==null){let i=t.length;A=new Array(i);for(let s=0;s!==i;++s)A[s]=t[s].clone()}return this.clippingPlanes=A,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},as=class extends aA{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zi,Ws=new I,Gi=new I,Vi=new I,Wi=new oe,qs=new oe,id=new Je,Pa=new I,Xs=new I,xa=new I,Nu=new oe,al=new oe,Bu=new oe,or=class extends Lt{constructor(e=new as){if(super(),this.isSprite=!0,this.type="Sprite",zi===void 0){zi=new vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),A=new ui(t,5);zi.setIndex([0,1,2,0,2,3]),zi.setAttribute("position",new Vn(A,3,0,!1)),zi.setAttribute("uv",new Vn(A,2,3,!1))}this.geometry=zi,this.material=e,this.center=new oe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gi.setFromMatrixScale(this.matrixWorld),id.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gi.multiplyScalar(-Vi.z);let A=this.material.rotation,i,s;A!==0&&(s=Math.cos(A),i=Math.sin(A));let r=this.center;Da(Pa.set(-.5,-.5,0),Vi,r,Gi,i,s),Da(Xs.set(.5,-.5,0),Vi,r,Gi,i,s),Da(xa.set(.5,.5,0),Vi,r,Gi,i,s),Nu.set(0,0),al.set(1,0),Bu.set(1,1);let a=e.ray.intersectTriangle(Pa,Xs,xa,!1,Ws);if(a===null&&(Da(Xs.set(-.5,.5,0),Vi,r,Gi,i,s),al.set(0,1),a=e.ray.intersectTriangle(Pa,xa,Xs,!1,Ws),a===null))return;let o=e.ray.origin.distanceTo(Ws);o<e.near||o>e.far||t.push({distance:o,point:Ws.clone(),uv:is.getInterpolation(Ws,Pa,Xs,xa,Nu,al,Bu,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Da(n,e,t,A,i,s){Wi.subVectors(n,t).addScalar(.5).multiply(A),i!==void 0?(qs.x=s*Wi.x-i*Wi.y,qs.y=i*Wi.x+s*Wi.y):qs.copy(Wi),n.copy(e),n.x+=qs.x,n.y+=qs.y,n.applyMatrix4(id)}var mn=new I,ol=new I,_a=new I,va=new I,Wn=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let A=t.dot(this.direction);return A<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,A)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mn.copy(this.origin).addScaledVector(this.direction,t),mn.distanceToSquared(e))}distanceSqToSegment(e,t,A,i){ol.copy(e).add(t).multiplyScalar(.5),_a.copy(t).sub(e).normalize(),va.copy(this.origin).sub(ol);let s=e.distanceTo(t)*.5,r=-this.direction.dot(_a),a=va.dot(this.direction),o=-va.dot(_a),c=va.lengthSq(),l=Math.abs(1-r*r),h,u,f,d;if(l>0)if(h=r*o-a,u=r*a-o,d=s*l,h>=0)if(u>=-d)if(u<=d){let b=1/l;h*=b,u*=b,f=h*(h+r*u+2*a)+u*(r*h+u+2*o)+c}else u=s,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*o)+c;else u=-s,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*o)+c;else u<=-d?(h=Math.max(0,-(-r*s+a)),u=h>0?-s:Math.min(Math.max(-s,-o),s),f=-h*h+u*(u+2*o)+c):u<=d?(h=0,u=Math.min(Math.max(-s,-o),s),f=u*(u+2*o)+c):(h=Math.max(0,-(r*s+a)),u=h>0?s:Math.min(Math.max(-s,-o),s),f=-h*h+u*(u+2*o)+c);else u=r>0?-s:s,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*o)+c;return A&&A.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(ol).addScaledVector(_a,u),f}intersectSphere(e,t){if(e.radius<0)return null;mn.subVectors(e.center,this.origin);let A=mn.dot(this.direction),i=mn.dot(mn)-A*A,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=A-r,o=A+r;return o<0?null:a<0?this.at(o,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let A=-(this.origin.dot(e.normal)+e.constant)/t;return A>=0?A:null}intersectPlane(e,t){let A=this.distanceToPlane(e);return A===null?null:this.at(A,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let A,i,s,r,a,o,c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(A=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(A=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),l>=0?(s=(e.min.y-u.y)*l,r=(e.max.y-u.y)*l):(s=(e.max.y-u.y)*l,r=(e.min.y-u.y)*l),A>r||s>i||((s>A||isNaN(A))&&(A=s),(r<i||isNaN(i))&&(i=r),h>=0?(a=(e.min.z-u.z)*h,o=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,o=(e.min.z-u.z)*h),A>o||a>i)||((a>A||A!==A)&&(A=a),(o<i||i!==i)&&(i=o),i<0)?null:this.at(A>=0?A:i,t)}intersectsBox(e){return this.intersectBox(e,mn)!==null}intersectTriangle(e,t,A,i,s){let r=this.origin,a=this.direction,o=a.x,c=a.y,l=a.z,h=e.x-r.x,u=e.y-r.y,f=e.z-r.z,d=t.x-r.x,b=t.y-r.y,m=t.z-r.z,p=A.x-r.x,D=A.y-r.y,M=A.z-r.z,x=Math.abs(o),E=Math.abs(c),v=Math.abs(l),g,_,O,T,C,F,L,U,V,j,H,ne;if(x>=E&&x>=v?(O=o,F=h,V=d,ne=p,o>=0?(g=c,_=l,T=u,C=f,L=b,U=m,j=D,H=M):(g=l,_=c,T=f,C=u,L=m,U=b,j=M,H=D)):E>=v?(O=c,F=u,V=b,ne=D,c>=0?(g=l,_=o,T=f,C=h,L=m,U=d,j=M,H=p):(g=o,_=l,T=h,C=f,L=d,U=m,j=p,H=M)):(O=l,F=f,V=m,ne=M,l>=0?(g=o,_=c,T=h,C=u,L=d,U=b,j=p,H=D):(g=c,_=o,T=u,C=h,L=b,U=d,j=D,H=p)),O===0)return null;let q=g/O,Ae=_/O,be=1/O,Te=T-q*F,Ve=C-Ae*F,K=L-q*V,de=U-Ae*V,Be=j-q*ne,Ue=H-Ae*ne,xe=Be*de-Ue*K,We=Te*Ue-Ve*Be,wt=K*Ve-de*Te;if(i){if(xe<0||We<0||wt<0)return null}else if((xe<0||We<0||wt<0)&&(xe>0||We>0||wt>0))return null;let Xe=xe+We+wt;if(Xe===0)return null;let tt=be*(xe*F+We*V+wt*ne);return(Xe>0?tt<0:tt>0)?null:this.at(tt/Xe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class extends aA{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ou=new Je,ri=new Wn,Ma=new dA,Fu=new I,ya=new I,Sa=new I,Ea=new I,Uu=new I,ku=new I,Hu=new I,Ta=new oe,Ra=new oe,Ca=new oe,cl=new ut,Ia=new ut,zu=new I,La=new I,pt=class extends Lt{constructor(e=new vt,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,A=Object.keys(t);if(A.length>0){let i=t[A[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,A){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;A.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ia.setScalar(0);for(let c=0,l=r.length;c<l;c++){let h=o[c];h!==0&&(cl.fromBufferAttribute(r[c],t),a?Ia.addScaledVector(cl,h):Ia.addScaledVector(cl.sub(A),h))}A.add(Ia)}return A}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let A=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(A.boundingSphere===null&&A.computeBoundingSphere(),Ma.copy(A.boundingSphere),Ma.applyMatrix4(s),ri.copy(e.ray).recast(e.near),!(Ma.containsPoint(ri.origin)===!1&&(ri.intersectSphere(Ma,Fu)===null||ri.origin.distanceToSquared(Fu)>(e.far-e.near)**2))&&(Ou.copy(s).invert(),ri.copy(e.ray).applyMatrix4(Ou),!(A.boundingBox!==null&&ri.intersectsBox(A.boundingBox)===!1)&&this._computeIntersections(e,t,ri)))}_computeIntersections(e,t,A){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,h=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let d=0,b=u.length;d<b;d++){let m=u[d],p=r[m.materialIndex],D=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=D,E=M;x<E;x+=3){let v=a.getX(x),g=a.getX(x+1),_=a.getX(x+2);i=Na(this,p,e,A,c,l,h,v,g,_),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let d=Math.max(0,f.start),b=Math.min(a.count,f.start+f.count);for(let m=d,p=b;m<p;m+=3){let D=a.getX(m),M=a.getX(m+1),x=a.getX(m+2);i=Na(this,r,e,A,c,l,h,D,M,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(r))for(let d=0,b=u.length;d<b;d++){let m=u[d],p=r[m.materialIndex],D=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=D,E=M;x<E;x+=3){let v=x,g=x+1,_=x+2;i=Na(this,p,e,A,c,l,h,v,g,_),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let d=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=d,p=b;m<p;m+=3){let D=m,M=m+1,x=m+2;i=Na(this,r,e,A,c,l,h,D,M,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function fm(n,e,t,A,i,s,r,a){let o;if(e.side===cA?o=A.intersectTriangle(r,s,i,!0,a):o=A.intersectTriangle(i,s,r,e.side===rn,a),o===null)return null;La.copy(a),La.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(La);return c<t.near||c>t.far?null:{distance:c,point:La.clone(),object:n}}function Na(n,e,t,A,i,s,r,a,o,c){n.getVertexAttribute("position",a,ya),n.getVertexAttribute("position",o,Sa),n.getVertexAttribute("position",c,Ea);let l=fm(n,e,t,A,ya,Sa,Ea,zu);if(l){let h=new I;is.getBarycoord(zu,ya,Sa,Ea,h),i&&(n.getVertexAttribute("uv",a,Ta),n.getVertexAttribute("uv",o,Ra),n.getVertexAttribute("uv",c,Ca),l.uv=new oe().addScaledVector(Ta,h.x).addScaledVector(Ra,h.y).addScaledVector(Ca,h.z)),s&&(n.getVertexAttribute("uv1",a,Ta),n.getVertexAttribute("uv1",o,Ra),n.getVertexAttribute("uv1",c,Ca),l.uv1=new oe().addScaledVector(Ta,h.x).addScaledVector(Ra,h.y).addScaledVector(Ca,h.z)),r&&(n.getVertexAttribute("normal",a,Uu),n.getVertexAttribute("normal",o,ku),n.getVertexAttribute("normal",c,Hu),l.normal=new I().addScaledVector(Uu,h.x).addScaledVector(ku,h.y).addScaledVector(Hu,h.z),l.normal.dot(A.direction)>0&&l.normal.multiplyScalar(-1));let u={a,b:o,c,normal:new I,materialIndex:0};is.getNormal(ya,Sa,Ea,u.normal),l.face=u,l.barycoord=h}return l}var js=new ut,Gu=new ut,Vu=new ut,Wu=new ut,Ks=new ut,Ba=new I,ll=new dA,qu=new Je,hl=new Wn,cr=class extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wl,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new rA),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let A=0;A<t.count;A++)this.getVertexPosition(A,Ba),this.boundingBox.expandByPoint(Ba)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dA),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let A=0;A<t.count;A++)this.getVertexPosition(A,Ba),this.boundingSphere.expandByPoint(Ba)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let A=this.material,i=this.matrixWorld;A!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ll.copy(this.boundingSphere),ll.applyMatrix4(i),e.ray.intersectsSphere(ll)!==!1&&(qu.copy(i).invert(),hl.copy(e.ray).applyMatrix4(qu),!(this.boundingBox!==null&&hl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hl)))}getVertexAttribute(e,t,A){return super.getVertexAttribute(e,t,A),e==="position"?this.applyBoneTransform(t,A):(e==="normal"||e==="tangent")&&(Ks.set(A.x,A.y,A.z,0),this.applyBoneTransform(t,Ks),A.x=Ks.x,A.y=Ks.y,A.z=Ks.z),A}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let A=0,i=t.count;A<i;A++){e.fromBufferAttribute(t,A);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(A,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let A=this.skeleton,i=this.geometry;Gu.fromBufferAttribute(i.attributes.skinIndex,e),Vu.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(js.copy(t),t.set(0,0,0,0)):(js.set(t.x,t.y,t.z,1),t.set(0,0,0)),js.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let r=Vu.getComponent(s);if(r!==0){let a=Gu.getComponent(s);Wu.copy(js).applyMatrix4(A.boneInverses[a]).applyMatrix4(A.bones[a].matrixWorld),t.addScaledVector(Wu,r)}}return t.isVector4&&(t.w=js.w),t.applyMatrix4(this.bindMatrixInverse)}},os=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},qn=class extends Bt{constructor(e=null,t=1,A=1,i,s,r,a,o,c=_t,l=_t,h,u){super(null,r,a,o,c,l,i,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:A},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xu=new Je,dm=new Je,lr=class n{constructor(e=[],t=[]){this.uuid=WA(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let A=0,i=this.bones.length;A<i;A++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let A=new Je;this.bones[e]&&A.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(A)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let A=this.bones[e];A&&A.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let A=this.bones[e];A&&(A.parent&&A.parent.isBone?(A.matrix.copy(A.parent.matrixWorld).invert(),A.matrix.multiply(A.matrixWorld)):A.matrix.copy(A.matrixWorld),A.matrix.decompose(A.position,A.quaternion,A.scale))}}update(){let e=this.bones,t=this.boneInverses,A=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let a=e[s]?e[s].matrixWorld:dm;Xu.multiplyMatrices(a,t[s]),Xu.toArray(A,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let A=new qn(t,e,e,IA,tA);return A.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=A,this}getBoneByName(e){for(let t=0,A=this.bones.length;t<A;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let A=0,i=e.bones.length;A<i;A++){let s=e.bones[A],r=t[s];r===void 0&&(Ge("Skeleton: No bone found with UUID:",s),r=new os),this.bones.push(r),this.boneInverses.push(new Je().fromArray(e.boneInverses[A]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,A=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let r=t[i];e.bones.push(r.uuid);let a=A[i];e.boneInverses.push(a.toArray())}return e}},Pn=class extends Ct{constructor(e,t,A,i=1){super(e,t,A),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qi=new Je,ju=new Je,Oa=[],Ku=new rA,pm=new Je,Ys=new pt,Js=new dA,fi=class extends pt{constructor(e,t,A){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pn(new Float32Array(A*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=A,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<A;i++)this.setMatrixAt(i,pm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rA),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let A=0;A<t;A++)this.getMatrixAt(A,qi),Ku.copy(e.boundingBox).applyMatrix4(qi),this.boundingBox.union(Ku)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dA),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let A=0;A<t;A++)this.getMatrixAt(A,qi),Js.copy(e.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(Js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let A=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=A.length+1,r=e*s+1;for(let a=0;a<A.length;a++)A[a]=i[r+a]}raycast(e,t){let A=this.matrixWorld,i=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(A),e.ray.intersectsSphere(Js)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,qi),ju.multiplyMatrices(A,qi),Ys.matrixWorld=ju,Ys.raycast(e,Oa);for(let r=0,a=Oa.length;r<a;r++){let o=Oa[r];o.instanceId=s,o.object=this,t.push(o)}Oa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let A=t.morphTargetInfluences,i=A.length+1;this.morphTexture===null&&(this.morphTexture=new qn(new Float32Array(i*this.count),i,this.count,To,tA));let s=this.morphTexture.source.data.data,r=0;for(let c=0;c<A.length;c++)r+=A[c];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(A,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ai=new dA,mm=new oe(.5,.5),Fa=new I,Xn=class{constructor(e=new DA,t=new DA,A=new DA,i=new DA,s=new DA,r=new DA){this.planes=[e,t,A,i,s,r]}set(e,t,A,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(A),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let A=0;A<6;A++)t[A].copy(e.planes[A]);return this}setFromProjectionMatrix(e,t=TA,A=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],b=s[9],m=s[10],p=s[11],D=s[12],M=s[13],x=s[14],E=s[15];if(i[0].setComponents(c-r,f-l,p-d,E-D).normalize(),i[1].setComponents(c+r,f+l,p+d,E+D).normalize(),i[2].setComponents(c+a,f+h,p+b,E+M).normalize(),i[3].setComponents(c-a,f-h,p-b,E-M).normalize(),A)i[4].setComponents(o,u,m,x).normalize(),i[5].setComponents(c-o,f-u,p-m,E-x).normalize();else if(i[4].setComponents(c-o,f-u,p-m,E-x).normalize(),t===TA)i[5].setComponents(c+o,f+u,p+m,E+x).normalize();else if(t===Qi)i[5].setComponents(o,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(e){ai.center.set(0,0,0);let t=mm.distanceTo(e.center);return ai.radius=.7071067811865476+t,ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(e){let t=this.planes,A=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(A)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let A=0;A<6;A++){let i=t[A];if(Fa.x=i.normal.x>0?e.max.x:e.min.x,Fa.y=i.normal.y>0?e.max.y:e.min.y,Fa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let A=0;A<6;A++)if(t[A].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yu=new Je,so=class n{constructor(){this.coordinateSystem=TA,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,A=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];Yu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),A[i]===void 0&&(A[i]=new Xn),A[i].setFromProjectionMatrix(Yu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let A=0;A<this._count;A++)if(t[A].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let A=0;A<this._count;A++)if(t[A].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let A=0;A<this._count;A++)if(t[A].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let A=0;A<this._count;A++)if(t[A].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let A=0;A<this._count;A++)if(t[A].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,A=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Xn),t[i].copy(A[i]);return this._count=e._count,this}clone(){return new n().copy(this)}};var cs=class extends aA{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ro=new I,ao=new I,Ju=new Je,Zs=new Wn,Ua=new dA,ul=new I,Zu=new I,di=class extends Lt{constructor(e=new vt,t=new cs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,A=[0];for(let i=1,s=t.count;i<s;i++)ro.fromBufferAttribute(t,i-1),ao.fromBufferAttribute(t,i),A[i]=A[i-1],A[i]+=ro.distanceTo(ao);e.setAttribute("lineDistance",new gt(A,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let A=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=A.drawRange;if(A.boundingSphere===null&&A.computeBoundingSphere(),Ua.copy(A.boundingSphere),Ua.applyMatrix4(i),Ua.radius+=s,e.ray.intersectsSphere(Ua)===!1)return;Ju.copy(i).invert(),Zs.copy(e.ray).applyMatrix4(Ju);let a=s/i.getMaxScaleOnAxis(),o=a*a,c=this.isLineSegments?2:1,l=A.index,u=A.attributes.position;if(l!==null){let f=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let b=f,m=d-1;b<m;b+=c){let p=l.getX(b),D=l.getX(b+1),M=ka(this,e,Zs,o,p,D,b);M&&t.push(M)}if(this.isLineLoop){let b=l.getX(d-1),m=l.getX(f),p=ka(this,e,Zs,o,b,m,d-1);p&&t.push(p)}}else{let f=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let b=f,m=d-1;b<m;b+=c){let p=ka(this,e,Zs,o,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=ka(this,e,Zs,o,d-1,f,d-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,A=Object.keys(t);if(A.length>0){let i=t[A[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ka(n,e,t,A,i,s,r){let a=n.geometry.attributes.position;if(ro.fromBufferAttribute(a,i),ao.fromBufferAttribute(a,s),t.distanceSqToSegment(ro,ao,ul,Zu)>A)return;ul.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ul);if(!(c<e.near||c>e.far))return{distance:c,point:Zu.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var Qu=new I,$u=new I,hr=class extends di{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,A=[];for(let i=0,s=t.count;i<s;i+=2)Qu.fromBufferAttribute(t,i),$u.fromBufferAttribute(t,i+1),A[i]=i===0?0:A[i-1],A[i+1]=A[i]+Qu.distanceTo($u);e.setAttribute("lineDistance",new gt(A,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ur=class extends di{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},jn=class extends aA{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ef=new Je,_l=new Wn,Ha=new dA,za=new I,pi=class extends Lt{constructor(e=new vt,t=new jn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let A=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=A.drawRange;if(A.boundingSphere===null&&A.computeBoundingSphere(),Ha.copy(A.boundingSphere),Ha.applyMatrix4(i),Ha.radius+=s,e.ray.intersectsSphere(Ha)===!1)return;ef.copy(i).invert(),_l.copy(e.ray).applyMatrix4(ef);let a=s/i.getMaxScaleOnAxis(),o=a*a,c=A.index,h=A.attributes.position;if(c!==null){let u=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let d=u,b=f;d<b;d++){let m=c.getX(d);za.fromBufferAttribute(h,m),tf(za,m,o,i,e,t,this)}}else{let u=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let d=u,b=f;d<b;d++)za.fromBufferAttribute(h,d),tf(za,d,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,A=Object.keys(t);if(A.length>0){let i=t[A[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function tf(n,e,t,A,i,s,r){let a=_l.distanceSqToPoint(n);if(a<t){let o=new I;_l.closestPointToPoint(n,o),o.applyMatrix4(A);let c=i.ray.origin.distanceTo(o);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var fr=class extends Bt{constructor(e=[],t=In,A,i,s,r,a,o,c,l){super(e,t,A,i,s,r,a,o,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xn=class extends Bt{constructor(e,t,A,i,s,r,a,o,c){super(e,t,A,i,s,r,a,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Dn=class extends Bt{constructor(e,t,A=VA,i,s,r,a=_t,o=_t,c,l=$A,h=1){if(l!==$A&&l!==on)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,i,s,r,a,o,l,A,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ts(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},dr=class extends Dn{constructor(e,t=VA,A=In,i,s,r=_t,a=_t,o,c=$A){let l={width:e,height:e,depth:1},h=[l,l,l,l,l,l];super(e,e,t,A,i,s,r,a,o,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pr=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ls=class n extends vt{constructor(e=1,t=1,A=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:A,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],c=[],l=[],h=[],u=0,f=0;d("z","y","x",-1,-1,A,t,e,r,s,0),d("z","y","x",1,-1,A,t,-e,r,s,1),d("x","z","y",1,1,e,A,t,i,r,2),d("x","z","y",1,-1,e,A,-t,i,r,3),d("x","y","z",1,-1,e,t,A,i,s,4),d("x","y","z",-1,-1,e,t,-A,i,s,5),this.setIndex(o),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(h,2));function d(b,m,p,D,M,x,E,v,g,_,O){let T=x/g,C=E/_,F=x/2,L=E/2,U=v/2,V=g+1,j=_+1,H=0,ne=0,q=new I;for(let Ae=0;Ae<j;Ae++){let be=Ae*C-L;for(let Te=0;Te<V;Te++){let Ve=Te*T-F;q[b]=Ve*D,q[m]=be*M,q[p]=U,c.push(q.x,q.y,q.z),q[b]=0,q[m]=0,q[p]=v>0?1:-1,l.push(q.x,q.y,q.z),h.push(Te/g),h.push(1-Ae/_),H+=1}}for(let Ae=0;Ae<_;Ae++)for(let be=0;be<g;be++){let Te=u+be+V*Ae,Ve=u+be+V*(Ae+1),K=u+(be+1)+V*(Ae+1),de=u+(be+1)+V*Ae;o.push(Te,Ve,de),o.push(Ve,K,de),ne+=6}a.addGroup(f,ne,O),f+=ne,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var mr=class n extends vt{constructor(e=1,t=32,A=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:A,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],c=new I,l=new oe;r.push(0,0,0),a.push(0,0,1),o.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){let f=A+h/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),l.x=(r[u]/e+1)/2,l.y=(r[u+1]/e+1)/2,o.push(l.x,l.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var vA=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let A=this.getUtoTmapping(e);return this.getPoint(A,t)}getPoints(e=5){let t=[];for(let A=0;A<=e;A++)t.push(this.getPoint(A/e));return t}getSpacedPoints(e=5){let t=[];for(let A=0;A<=e;A++)t.push(this.getPointAt(A/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],A,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)A=this.getPoint(r/e),s+=A.distanceTo(i),t.push(s),i=A;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let A=this.getLengths(),i=0,s=A.length,r;t?r=t:r=e*A[s-1];let a=0,o=s-1,c;for(;a<=o;)if(i=Math.floor(a+(o-a)/2),c=A[i]-r,c<0)a=i+1;else if(c>0)o=i-1;else{o=i;break}if(i=o,A[i]===r)return i/(s-1);let l=A[i],u=A[i+1]-l,f=(r-l)/u;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new oe:new I);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let A=this.getUtoTmapping(e);return this.getTangent(A,t)}computeFrenetFrames(e,t=!1){let A=new I,i=[],s=[],r=[],a=new I,o=new Je;for(let f=0;f<=e;f++){let d=f/e;i[f]=this.getTangentAt(d,new I)}s[0]=new I,r[0]=new I;let c=Number.MAX_VALUE,l=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);l<=c&&(c=l,A.set(1,0,0)),h<=c&&(c=h,A.set(0,1,0)),u<=c&&A.set(0,0,1),a.crossVectors(i[0],A).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(rt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(o.makeRotationAxis(a,d))}r[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(rt(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let d=1;d<=e;d++)s[d].applyMatrix4(o.makeRotationAxis(i[d],f*d)),r[d].crossVectors(i[d],s[d])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},hs=class extends vA{constructor(e=0,t=0,A=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=A,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new oe){let A=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=o-this.aX,f=c-this.aY;o=u*l-f*h+this.aX,c=u*h+f*l+this.aY}return A.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},oo=class extends hs{constructor(e,t,A,i,s,r){super(e,t,A,A,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function nh(){let n=0,e=0,t=0,A=0;function i(s,r,a,o){n=s,e=a,t=-3*s+3*r-2*a-o,A=2*s-2*r+a+o}return{initCatmullRom:function(s,r,a,o,c){i(r,a,c*(a-s),c*(o-r))},initNonuniformCatmullRom:function(s,r,a,o,c,l,h){let u=(r-s)/c-(a-s)/(c+l)+(a-r)/l,f=(a-r)/l-(o-r)/(l+h)+(o-a)/h;u*=l,f*=l,i(r,a,u,f)},calc:function(s){let r=s*s,a=r*s;return n+e*s+t*r+A*a}}}var Af=new I,nf=new I,fl=new nh,dl=new nh,pl=new nh,co=class extends vA{constructor(e=[],t=!1,A="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=A,this.tension=i}getPoint(e,t=new I){let A=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:o===0&&a===s-1&&(a=s-2,o=1);let c,l;this.closed||a>0?c=i[(a-1)%s]:(nf.subVectors(i[0],i[1]).add(i[0]),c=nf);let h=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?l=i[(a+2)%s]:(Af.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Af),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(h),f),b=Math.pow(h.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(l),f);b<1e-4&&(b=1),d<1e-4&&(d=b),m<1e-4&&(m=b),fl.initNonuniformCatmullRom(c.x,h.x,u.x,l.x,d,b,m),dl.initNonuniformCatmullRom(c.y,h.y,u.y,l.y,d,b,m),pl.initNonuniformCatmullRom(c.z,h.z,u.z,l.z,d,b,m)}else this.curveType==="catmullrom"&&(fl.initCatmullRom(c.x,h.x,u.x,l.x,this.tension),dl.initCatmullRom(c.y,h.y,u.y,l.y,this.tension),pl.initCatmullRom(c.z,h.z,u.z,l.z,this.tension));return A.set(fl.calc(o),dl.calc(o),pl.calc(o)),A}copy(e){super.copy(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,A=this.points.length;t<A;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sf(n,e,t,A,i){let s=(A-e)*.5,r=(i-t)*.5,a=n*n,o=n*a;return(2*t-2*A+s+r)*o+(-3*t+3*A-2*s-r)*a+s*n+t}function gm(n,e){let t=1-n;return t*t*e}function wm(n,e){return 2*(1-n)*n*e}function bm(n,e){return n*n*e}function Ar(n,e,t,A){return gm(n,e)+wm(n,t)+bm(n,A)}function Pm(n,e){let t=1-n;return t*t*t*e}function xm(n,e){let t=1-n;return 3*t*t*n*e}function Dm(n,e){return 3*(1-n)*n*n*e}function _m(n,e){return n*n*n*e}function nr(n,e,t,A,i){return Pm(n,e)+xm(n,t)+Dm(n,A)+_m(n,i)}var gr=class extends vA{constructor(e=new oe,t=new oe,A=new oe,i=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=A,this.v3=i}getPoint(e,t=new oe){let A=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return A.set(nr(e,i.x,s.x,r.x,a.x),nr(e,i.y,s.y,r.y,a.y)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lo=class extends vA{constructor(e=new I,t=new I,A=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=A,this.v3=i}getPoint(e,t=new I){let A=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return A.set(nr(e,i.x,s.x,r.x,a.x),nr(e,i.y,s.y,r.y,a.y),nr(e,i.z,s.z,r.z,a.z)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wr=class extends vA{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let A=t;return e===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(e).add(this.v1)),A}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends vA{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let A=t;return e===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(e).add(this.v1)),A}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},br=class extends vA{constructor(e=new oe,t=new oe,A=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=A}getPoint(e,t=new oe){let A=t,i=this.v0,s=this.v1,r=this.v2;return A.set(Ar(e,i.x,s.x,r.x),Ar(e,i.y,s.y,r.y)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends vA{constructor(e=new I,t=new I,A=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=A}getPoint(e,t=new I){let A=t,i=this.v0,s=this.v1,r=this.v2;return A.set(Ar(e,i.x,s.x,r.x),Ar(e,i.y,s.y,r.y),Ar(e,i.z,s.z,r.z)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pr=class extends vA{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let A=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],c=i[r],l=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return A.set(sf(a,o.x,c.x,l.x,h.x),sf(a,o.y,c.y,l.y,h.y)),A}copy(e){super.copy(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,A=this.points.length;t<A;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(new oe().fromArray(i))}return this}},vl=Object.freeze({__proto__:null,ArcCurve:oo,CatmullRomCurve3:co,CubicBezierCurve:gr,CubicBezierCurve3:lo,EllipseCurve:hs,LineCurve:wr,LineCurve3:ho,QuadraticBezierCurve:br,QuadraticBezierCurve3:uo,SplineCurve:Pr}),fo=class extends vA{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let A=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vl[A](t,e))}return this}getPoint(e,t){let A=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=A){let r=i[s]-A,a=this.curves[s],o=a.getLength(),c=o===0?0:1-r/o;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let A=0,i=this.curves.length;A<i;A++)t+=this.curves[A].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let A=0;A<=e;A++)t.push(this.getPoint(A/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],A;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let c=0;c<o.length;c++){let l=o[c];A&&A.equals(l)||(t.push(l),A=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,A=e.curves.length;t<A;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,A=this.curves.length;t<A;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,A=e.curves.length;t<A;t++){let i=e.curves[t];this.curves.push(new vl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},mi=class extends fo{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,A=e.length;t<A;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let A=new wr(this.currentPoint.clone(),new oe(e,t));return this.curves.push(A),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,A,i){let s=new br(this.currentPoint.clone(),new oe(e,t),new oe(A,i));return this.curves.push(s),this.currentPoint.set(A,i),this}bezierCurveTo(e,t,A,i,s,r){let a=new gr(this.currentPoint.clone(),new oe(e,t),new oe(A,i),new oe(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),A=new Pr(t);return this.curves.push(A),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,A,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,A,i,s,r),this}absarc(e,t,A,i,s,r){return this.absellipse(e,t,A,A,i,s,r),this}ellipse(e,t,A,i,s,r,a,o){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,A,i,s,r,a,o),this}absellipse(e,t,A,i,s,r,a,o){let c=new hs(e,t,A,i,s,r,a,o);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_n=class extends mi{constructor(e){super(e),this.uuid=WA(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let A=0,i=this.holes.length;A<i;A++)t[A]=this.holes[A].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,A=e.holes.length;t<A;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,A=this.holes.length;t<A;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,A=e.holes.length;t<A;t++){let i=e.holes[t];this.holes.push(new mi().fromJSON(i))}return this}};function vm(n,e,t=2){let A=e&&e.length,i=A?e[0]*t:n.length,s=sd(n,0,i,t,!0),r=[];if(!s||s.next===s.prev)return r;let a,o,c;if(A&&(s=Tm(n,e,s,t)),n.length>80*t){a=n[0],o=n[1];let l=a,h=o;for(let u=t;u<i;u+=t){let f=n[u],d=n[u+1];f<a&&(a=f),d<o&&(o=d),f>l&&(l=f),d>h&&(h=d)}c=Math.max(l-a,h-o),c=c!==0?32767/c:0}return xr(s,r,t,a,o,c,0),r}function sd(n,e,t,A,i){let s;if(i===Hm(n,e,t,A)>0)for(let r=e;r<t;r+=A)s=rf(r/A|0,n[r],n[r+1],s);else for(let r=t-A;r>=e;r-=A)s=rf(r/A|0,n[r],n[r+1],s);return s&&us(s,s.next)&&(_r(s),s=s.next),s}function gi(n,e){if(!n)return n;e||(e=n);let t=n,A;do if(A=!1,!t.steiner&&(us(t,t.next)||Et(t.prev,t,t.next)===0)){if(_r(t),t=e=t.prev,t===t.next)break;A=!0}else t=t.next;while(A||t!==e);return e}function xr(n,e,t,A,i,s,r){if(!n)return;!r&&s&&Nm(n,A,i,s);let a=n;for(;n.prev!==n.next;){let o=n.prev,c=n.next;if(s?ym(n,A,i,s):Mm(n)){e.push(o.i,n.i,c.i),_r(n),n=c.next,a=c.next;continue}if(n=c,n===a){r?r===1?(n=Sm(gi(n),e),xr(n,e,t,A,i,s,2)):r===2&&Em(n,e,t,A,i,s):xr(gi(n),e,t,A,i,s,1);break}}}function Mm(n){let e=n.prev,t=n,A=n.next;if(Et(e,t,A)>=0)return!1;let i=e.x,s=t.x,r=A.x,a=e.y,o=t.y,c=A.y,l=Math.min(i,s,r),h=Math.min(a,o,c),u=Math.max(i,s,r),f=Math.max(a,o,c),d=A.next;for(;d!==e;){if(d.x>=l&&d.x<=u&&d.y>=h&&d.y<=f&&Qs(i,a,s,o,r,c,d.x,d.y)&&Et(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function ym(n,e,t,A){let i=n.prev,s=n,r=n.next;if(Et(i,s,r)>=0)return!1;let a=i.x,o=s.x,c=r.x,l=i.y,h=s.y,u=r.y,f=Math.min(a,o,c),d=Math.min(l,h,u),b=Math.max(a,o,c),m=Math.max(l,h,u),p=Ml(f,d,e,t,A),D=Ml(b,m,e,t,A),M=n.prevZ,x=n.nextZ;for(;M&&M.z>=p&&x&&x.z<=D;){if(M.x>=f&&M.x<=b&&M.y>=d&&M.y<=m&&M!==i&&M!==r&&Qs(a,l,o,h,c,u,M.x,M.y)&&Et(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=f&&x.x<=b&&x.y>=d&&x.y<=m&&x!==i&&x!==r&&Qs(a,l,o,h,c,u,x.x,x.y)&&Et(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=b&&M.y>=d&&M.y<=m&&M!==i&&M!==r&&Qs(a,l,o,h,c,u,M.x,M.y)&&Et(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=D;){if(x.x>=f&&x.x<=b&&x.y>=d&&x.y<=m&&x!==i&&x!==r&&Qs(a,l,o,h,c,u,x.x,x.y)&&Et(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Sm(n,e){let t=n;do{let A=t.prev,i=t.next.next;!us(A,i)&&ad(A,t,t.next,i)&&Dr(A,i)&&Dr(i,A)&&(e.push(A.i,t.i,i.i),_r(t),_r(t.next),t=n=i),t=t.next}while(t!==n);return gi(t)}function Em(n,e,t,A,i,s){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Fm(r,a)){let o=od(r,a);r=gi(r,r.next),o=gi(o,o.next),xr(r,e,t,A,i,s,0),xr(o,e,t,A,i,s,0);return}a=a.next}r=r.next}while(r!==n)}function Tm(n,e,t,A){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s]*A,o=s<r-1?e[s+1]*A:n.length,c=sd(n,a,o,A,!1);c===c.next&&(c.steiner=!0),i.push(Om(c))}i.sort(Rm);for(let s=0;s<i.length;s++)t=Cm(i[s],t);return t}function Rm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let A=(n.next.y-n.y)/(n.next.x-n.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=A-i}return t}function Cm(n,e){let t=Im(n,e);if(!t)return e;let A=od(t,n);return gi(A,A.next),gi(t,t.next)}function Im(n,e){let t=e,A=n.x,i=n.y,s=-1/0,r;if(us(n,t))return t;do{if(us(n,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=A&&h>s&&(s=h,r=t.x<t.next.x?t:t.next,h===A))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,o=r.x,c=r.y,l=1/0;t=r;do{if(A>=t.x&&t.x>=o&&A!==t.x&&rd(i<c?A:s,i,o,c,i<c?s:A,i,t.x,t.y)){let h=Math.abs(i-t.y)/(A-t.x);Dr(t,n)&&(h<l||h===l&&(t.x>r.x||t.x===r.x&&Lm(r,t)))&&(r=t,l=h)}t=t.next}while(t!==a);return r}function Lm(n,e){return Et(n.prev,n,e.prev)<0&&Et(e.next,n,n.next)<0}function Nm(n,e,t,A){let i=n;do i.z===0&&(i.z=Ml(i.x,i.y,e,t,A)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==n);i.prevZ.nextZ=null,i.prevZ=null,Bm(i)}function Bm(n){let e,t=1;do{let A=n,i;n=null;let s=null;for(e=0;A;){e++;let r=A,a=0;for(let c=0;c<t&&(a++,r=r.nextZ,!!r);c++);let o=t;for(;a>0||o>0&&r;)a!==0&&(o===0||!r||A.z<=r.z)?(i=A,A=A.nextZ,a--):(i=r,r=r.nextZ,o--),s?s.nextZ=i:n=i,i.prevZ=s,s=i;A=r}s.nextZ=null,t*=2}while(e>1);return n}function Ml(n,e,t,A,i){return n=(n-t)*i|0,e=(e-A)*i|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Om(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function rd(n,e,t,A,i,s,r,a){return(i-r)*(e-a)>=(n-r)*(s-a)&&(n-r)*(A-a)>=(t-r)*(e-a)&&(t-r)*(s-a)>=(i-r)*(A-a)}function Qs(n,e,t,A,i,s,r,a){return!(n===r&&e===a)&&rd(n,e,t,A,i,s,r,a)}function Fm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Um(n,e)&&(Dr(n,e)&&Dr(e,n)&&km(n,e)&&(Et(n.prev,n,e.prev)||Et(n,e.prev,e))||us(n,e)&&Et(n.prev,n,n.next)>0&&Et(e.prev,e,e.next)>0)}function Et(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function us(n,e){return n.x===e.x&&n.y===e.y}function ad(n,e,t,A){let i=Va(Et(n,e,t)),s=Va(Et(n,e,A)),r=Va(Et(t,A,n)),a=Va(Et(t,A,e));return!!(i!==s&&r!==a||i===0&&Ga(n,t,e)||s===0&&Ga(n,A,e)||r===0&&Ga(t,n,A)||a===0&&Ga(t,e,A))}function Ga(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Va(n){return n>0?1:n<0?-1:0}function Um(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ad(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Dr(n,e){return Et(n.prev,n,n.next)<0?Et(n,e,n.next)>=0&&Et(n,n.prev,e)>=0:Et(n,e,n.prev)<0||Et(n,n.next,e)<0}function km(n,e){let t=n,A=!1,i=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(A=!A),t=t.next;while(t!==n);return A}function od(n,e){let t=yl(n.i,n.x,n.y),A=yl(e.i,e.x,e.y),i=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=i,i.prev=t,A.next=t,t.prev=A,s.next=A,A.prev=s,A}function rf(n,e,t,A){let i=yl(n,e,t);return A?(i.next=A.next,i.prev=A,A.next.prev=i,A.next=i):(i.prev=i,i.next=i),i}function _r(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yl(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hm(n,e,t,A){let i=0;for(let s=e,r=t-A;s<t;s+=A)i+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return i}var Sl=class{static triangulate(e,t,A=2){return vm(e,t,A)}},oi=class n{static area(e){let t=e.length,A=0;for(let i=t-1,s=0;s<t;i=s++)A+=e[i].x*e[s].y-e[s].x*e[i].y;return A*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let A=[],i=[],s=[];af(e),of(A,e);let r=e.length;t.forEach(af);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,of(A,t[o]);let a=Sl.triangulate(A,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}};function af(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function of(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var vn=class n extends vt{constructor(e=new _n([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let A=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let c=e[a];r(c)}this.setAttribute("position",new gt(i,3)),this.setAttribute("uv",new gt(s,2)),this.computeVertexNormals();function r(a){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,D=t.UVGenerator!==void 0?t.UVGenerator:zm,M,x=!1,E,v,g,_;if(p){M=p.getSpacedPoints(l),x=!0,u=!1;let se=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(l,se),v=new I,g=new I,_=new I}u||(m=0,f=0,d=0,b=0);let O=a.extractPoints(c),T=O.shape,C=O.holes;!oi.isClockWise(T)&&(T=T.reverse());for(let se=0,Pe=C.length;se<Pe;se++){let pe=C[se];oi.isClockWise(pe)&&(C[se]=pe.reverse())}function L(se){let pe=10000000000000001e-36,Le=se[0];for(let me=1;me<=se.length;me++){let $e=me%se.length,ke=se[$e],Ke=ke.x-Le.x,k=ke.y-Le.y,Q=Ke*Ke+k*k,S=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(Le.x),Math.abs(Le.y)),$=pe*S*S;if(Q<=$){se.splice($e,1),me--;continue}Le=ke}}L(T),C.forEach(L);let U=C.length,V=T;for(let se=0;se<U;se++){let Pe=C[se];T=T.concat(Pe)}function j(se,Pe,pe){return Pe||je("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(Pe,pe)}let H=T.length;function ne(se,Pe,pe){let Le,me,$e,ke=se.x-Pe.x,Ke=se.y-Pe.y,k=pe.x-se.x,Q=pe.y-se.y,S=ke*ke+Ke*Ke,$=ke*Q-Ke*k;if(Math.abs($)>Number.EPSILON){let fe=Math.sqrt(S),Re=Math.sqrt(k*k+Q*Q),Y=Pe.x-Ke/fe,Me=Pe.y+ke/fe,ae=pe.x-Q/Re,ce=pe.y+k/Re,y=((ae-Y)*Q-(ce-Me)*k)/(ke*Q-Ke*k);Le=Y+ke*y-se.x,me=Me+Ke*y-se.y;let w=Le*Le+me*me;if(w<=2)return new oe(Le,me);$e=Math.sqrt(w/2)}else{let fe=!1;ke>Number.EPSILON?k>Number.EPSILON&&(fe=!0):ke<-Number.EPSILON?k<-Number.EPSILON&&(fe=!0):Math.sign(Ke)===Math.sign(Q)&&(fe=!0),fe?(Le=-Ke,me=ke,$e=Math.sqrt(S)):(Le=ke,me=Ke,$e=Math.sqrt(S/2))}return new oe(Le/$e,me/$e)}let q=[];for(let se=0,Pe=V.length,pe=Pe-1,Le=se+1;se<Pe;se++,pe++,Le++)pe===Pe&&(pe=0),Le===Pe&&(Le=0),q[se]=ne(V[se],V[pe],V[Le]);let Ae=[],be,Te=q.concat();for(let se=0,Pe=U;se<Pe;se++){let pe=C[se];be=[];for(let Le=0,me=pe.length,$e=me-1,ke=Le+1;Le<me;Le++,$e++,ke++)$e===me&&($e=0),ke===me&&(ke=0),be[Le]=ne(pe[Le],pe[$e],pe[ke]);Ae.push(be),Te=Te.concat(be)}let Ve;if(m===0)Ve=oi.triangulateShape(V,C);else{let se=[],Pe=[];for(let pe=0;pe<m;pe++){let Le=pe/m,me=f*Math.cos(Le*Math.PI/2),$e=d*Math.sin(Le*Math.PI/2)+b;for(let ke=0,Ke=V.length;ke<Ke;ke++){let k=j(V[ke],q[ke],$e);We(k.x,k.y,-me),Le===0&&se.push(k)}for(let ke=0,Ke=U;ke<Ke;ke++){let k=C[ke];be=Ae[ke];let Q=[];for(let S=0,$=k.length;S<$;S++){let fe=j(k[S],be[S],$e);We(fe.x,fe.y,-me),Le===0&&Q.push(fe)}Le===0&&Pe.push(Q)}}Ve=oi.triangulateShape(se,Pe)}let K=Ve.length,de=d+b;for(let se=0;se<H;se++){let Pe=u?j(T[se],Te[se],de):T[se];x?(g.copy(E.normals[0]).multiplyScalar(Pe.x),v.copy(E.binormals[0]).multiplyScalar(Pe.y),_.copy(M[0]).add(g).add(v),We(_.x,_.y,_.z)):We(Pe.x,Pe.y,0)}for(let se=1;se<=l;se++)for(let Pe=0;Pe<H;Pe++){let pe=u?j(T[Pe],Te[Pe],de):T[Pe];x?(g.copy(E.normals[se]).multiplyScalar(pe.x),v.copy(E.binormals[se]).multiplyScalar(pe.y),_.copy(M[se]).add(g).add(v),We(_.x,_.y,_.z)):We(pe.x,pe.y,h/l*se)}for(let se=m-1;se>=0;se--){let Pe=se/m,pe=f*Math.cos(Pe*Math.PI/2),Le=d*Math.sin(Pe*Math.PI/2)+b;for(let me=0,$e=V.length;me<$e;me++){let ke=j(V[me],q[me],Le);We(ke.x,ke.y,h+pe)}for(let me=0,$e=C.length;me<$e;me++){let ke=C[me];be=Ae[me];for(let Ke=0,k=ke.length;Ke<k;Ke++){let Q=j(ke[Ke],be[Ke],Le);x?We(Q.x,Q.y+M[l-1].y,M[l-1].x+pe):We(Q.x,Q.y,h+pe)}}}Be(),Ue();function Be(){let se=i.length/3;if(u){let Pe=0,pe=H*Pe;for(let Le=0;Le<K;Le++){let me=Ve[Le];wt(me[2]+pe,me[1]+pe,me[0]+pe)}Pe=l+m*2,pe=H*Pe;for(let Le=0;Le<K;Le++){let me=Ve[Le];wt(me[0]+pe,me[1]+pe,me[2]+pe)}}else{for(let Pe=0;Pe<K;Pe++){let pe=Ve[Pe];wt(pe[2],pe[1],pe[0])}for(let Pe=0;Pe<K;Pe++){let pe=Ve[Pe];wt(pe[0]+H*l,pe[1]+H*l,pe[2]+H*l)}}A.addGroup(se,i.length/3-se,0)}function Ue(){let se=i.length/3,Pe=0;xe(V,Pe),Pe+=V.length;for(let pe=0,Le=C.length;pe<Le;pe++){let me=C[pe];xe(me,Pe),Pe+=me.length}A.addGroup(se,i.length/3-se,1)}function xe(se,Pe){let pe=se.length;for(;--pe>=0;){let Le=pe,me=pe-1;me<0&&(me=se.length-1);for(let $e=0,ke=l+m*2;$e<ke;$e++){let Ke=H*$e,k=H*($e+1),Q=Pe+Le+Ke,S=Pe+me+Ke,$=Pe+me+k,fe=Pe+Le+k;Xe(Q,S,$,fe)}}}function We(se,Pe,pe){o.push(se),o.push(Pe),o.push(pe)}function wt(se,Pe,pe){tt(se),tt(Pe),tt(pe);let Le=i.length/3,me=D.generateTopUV(A,i,Le-3,Le-2,Le-1);lt(me[0]),lt(me[1]),lt(me[2])}function Xe(se,Pe,pe,Le){tt(se),tt(Pe),tt(Le),tt(Pe),tt(pe),tt(Le);let me=i.length/3,$e=D.generateSideWallUV(A,i,me-6,me-3,me-2,me-1);lt($e[0]),lt($e[1]),lt($e[3]),lt($e[1]),lt($e[2]),lt($e[3])}function tt(se){i.push(o[se*3+0]),i.push(o[se*3+1]),i.push(o[se*3+2])}function lt(se){s.push(se.x),s.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,A=this.parameters.options;return Gm(t,A,e)}static fromJSON(e,t){let A=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];A.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new vl[i.type]().fromJSON(i)),new n(A,e.options)}},zm={generateTopUV:function(n,e,t,A,i){let s=e[t*3],r=e[t*3+1],a=e[A*3],o=e[A*3+1],c=e[i*3],l=e[i*3+1];return[new oe(s,r),new oe(a,o),new oe(c,l)]},generateSideWallUV:function(n,e,t,A,i,s){let r=e[t*3],a=e[t*3+1],o=e[t*3+2],c=e[A*3],l=e[A*3+1],h=e[A*3+2],u=e[i*3],f=e[i*3+1],d=e[i*3+2],b=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-l)<Math.abs(r-c)?[new oe(r,1-o),new oe(c,1-h),new oe(u,1-d),new oe(b,1-p)]:[new oe(a,1-o),new oe(l,1-h),new oe(f,1-d),new oe(m,1-p)]}};function Gm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let A=0,i=n.length;A<i;A++){let s=n[A];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var tn=class n extends vt{constructor(e=1,t=1,A=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:A,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(A),o=Math.floor(i),c=a+1,l=o+1,h=e/a,u=t/o,f=[],d=[],b=[],m=[];for(let p=0;p<l;p++){let D=p*u-r;for(let M=0;M<c;M++){let x=M*h-s;d.push(x,-D,0),b.push(0,0,1),m.push(M/a),m.push(1-p/o)}}for(let p=0;p<o;p++)for(let D=0;D<a;D++){let M=D+c*p,x=D+c*(p+1),E=D+1+c*(p+1),v=D+1+c*p;f.push(M,x,v),f.push(x,E,v)}this.setIndex(f),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(b,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function _i(n){let e={};for(let t in n){e[t]={};for(let A in n[t]){let i=n[t][A];if(cf(i))i.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][A]=null):e[t][A]=i.clone();else if(Array.isArray(i))if(cf(i[0])){let s=[];for(let r=0,a=i.length;r<a;r++)s[r]=i[r].clone();e[t][A]=s}else e[t][A]=i.slice();else e[t][A]=i}}return e}function AA(n){let e={};for(let t=0;t<n.length;t++){let A=_i(n[t]);for(let i in A)e[i]=A[i]}return e}function cf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Vm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ih(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Nn={clone:_i,merge:AA},Wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends aA{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wm,this.fragmentShader=qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_i(e.uniforms),this.uniformsGroups=Vm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let A={};for(let i in this.extensions)this.extensions[i]===!0&&(A[i]=!0);return Object.keys(A).length>0&&(t.extensions=A),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let A in e.uniforms){let i=e.uniforms[A];switch(this.uniforms[A]={},i.type){case"t":this.uniforms[A].value=t[i.value]||null;break;case"c":this.uniforms[A].value=new Ce().setHex(i.value);break;case"v2":this.uniforms[A].value=new oe().fromArray(i.value);break;case"v3":this.uniforms[A].value=new I().fromArray(i.value);break;case"v4":this.uniforms[A].value=new ut().fromArray(i.value);break;case"m3":this.uniforms[A].value=new et().fromArray(i.value);break;case"m4":this.uniforms[A].value=new Je().fromArray(i.value);break;default:this.uniforms[A].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let A in e.extensions)this.extensions[A]=e.extensions[A];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fs=class extends Nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},An=class extends aA{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cc,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oA=class extends An{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return RA('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){RA('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var po=class extends aA{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mo=class extends aA{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gn(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function $s(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Xm(n){function e(i,s){return n[i]-n[s]}let t=n.length,A=new Array(t);for(let i=0;i!==t;++i)A[i]=i;return A.sort(e),A}function lf(n,e,t){let A=n.length,i=new n.constructor(A);for(let s=0,r=0;r!==A;++s){let a=t[s]*e;for(let o=0;o!==e;++o)i[r++]=n[a+o]}return i}function jm(n,e,t,A){let i=1,s=n[0];for(;s!==void 0&&s[A]===void 0;)s=n[i++];if(s===void 0)return;let r=s[A];if(r!==void 0)if(Array.isArray(r))do r=s[A],r!==void 0&&(e.push(s.time),t.push(...r)),s=n[i++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[A],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=n[i++];while(s!==void 0);else do r=s[A],r!==void 0&&(e.push(s.time),t.push(r)),s=n[i++];while(s!==void 0)}var nn=class{constructor(e,t,A,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(A),this.sampleValues=t,this.valueSize=A,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,A=this._cachedIndex,i=t[A],s=t[A-1];A:{e:{let r;t:{n:if(!(e<i)){for(let a=A+2;;){if(i===void 0){if(e<s)break n;return A=t.length,this._cachedIndex=A,this.copySampleValue_(A-1)}if(A===a)break;if(s=i,i=t[++A],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(A=2,s=a);for(let o=A-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(A===o)break;if(i=s,s=t[--A-1],e>=s)break e}r=A,A=0;break t}break A}for(;A<r;){let a=A+r>>>1;e<t[a]?r=a:A=a+1}if(i=t[A],s=t[A-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return A=t.length,this._cachedIndex=A,this.copySampleValue_(A-1)}this._cachedIndex=A,this.intervalChanged_(A,s,i)}return this.interpolate_(A,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,A=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=A[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},go=class extends nn{constructor(e,t,A,i){super(e,t,A,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(e,t,A){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case xl:s=e,a=2*t-A;break;case Dl:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=A}if(o===void 0)switch(this.getSettings_().endingEnd){case xl:r=e,o=2*A-t;break;case Dl:r=1,o=A+i[1]-i[0];break;default:r=e-1,o=t}let c=(A-t)*.5,l=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(o-A),this._offsetPrev=s*l,this._offsetNext=r*l}interpolate_(e,t,A,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,l=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,d=(A-t)/(i-t),b=d*d,m=b*d,p=-u*m+2*u*b-u*d,D=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*d+1,M=(-1-f)*m+(1.5+f)*b+.5*d,x=f*m-f*b;for(let E=0;E!==a;++E)s[E]=p*r[l+E]+D*r[c+E]+M*r[o+E]+x*r[h+E];return s}},wo=class extends nn{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e,t,A,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,l=(A-t)/(i-t),h=1-l;for(let u=0;u!==a;++u)s[u]=r[c+u]*h+r[o+u]*l;return s}},bo=class extends nn{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Po=class extends nn{interpolate_(e,t,A,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,l=this.inTangents,h=this.outTangents;if(!l||!h){let d=(A-t)/(i-t),b=1-d;for(let m=0;m!==a;++m)s[m]=r[c+m]*b+r[o+m]*d;return s}let u=a*2,f=e-1;for(let d=0;d!==a;++d){let b=r[c+d],m=r[o+d],p=f*u+d*2,D=h[p],M=h[p+1],x=e*u+d*2,E=l[x],v=l[x+1],g=Ym(A,t,D,E,i);s[d]=cd(g,b,M,v,m)}return s}};function cd(n,e,t,A,i){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*A+n*n*n*i}function Km(n,e,t,A,i){let s=1-n;return 3*s*s*(t-e)+6*s*n*(A-t)+3*n*n*(i-A)}function Ym(n,e,t,A,i){let s=(n-e)/(i-e);for(let r=0;r<8;r++){let a=cd(s,e,t,A,i)-n;if(Math.abs(a)<1e-10)break;let o=Km(s,e,t,A,i);if(Math.abs(o)<1e-10)break;s=Math.max(0,Math.min(1,s-a/o))}return s}var pA=class{constructor(e,t,A,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gn(t,this.TimeBufferType),this.values=Gn(A,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,A;if(t.toJSON!==this.toJSON)A=t.toJSON(e);else{A={name:e.name,times:Gn(e.times,Array),values:Gn(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(A.interpolation=i),$s(e.settings)&&(A.settings={inTangents:Gn(e.settings.inTangents,Array),outTangents:Gn(e.settings.outTangents,Array)})}return A.type=e.ValueTypeName,A}InterpolantFactoryMethodDiscrete(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Po(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ci:t=this.InterpolantFactoryMethodDiscrete;break;case li:t=this.InterpolantFactoryMethodLinear;break;case ja:t=this.InterpolantFactoryMethodSmooth;break;case bl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let A="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(A);return Ge("KeyframeTrack:",A),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ci;case this.InterpolantFactoryMethodLinear:return li;case this.InterpolantFactoryMethodSmooth:return ja;case this.InterpolantFactoryMethodBezier:return bl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let A=0,i=t.length;A!==i;++A)t[A]+=e;$s(this.settings)&&(hf(this.settings.inTangents,e),hf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let A=0,i=t.length;A!==i;++A)t[A]*=e;$s(this.settings)&&(uf(this.settings.inTangents,e),uf(this.settings.outTangents,e))}return this}trim(e,t){let A=this.times,i=A.length,s=0,r=i-1;for(;s!==i&&A[s]<e;)++s;for(;r!==-1&&A[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=A.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let A=this.times,i=this.values,s=A.length;s===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==s;a++){let o=A[a];if(typeof o=="number"&&isNaN(o)){je("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){je("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0&&Np(i))for(let a=0,o=i.length;a!==o;++a){let c=i[a];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),A=this.getValueSize(),i=this.getInterpolation()===ja,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,c=e[a],l=e[a+1];if(c!==l&&(a!==1||c!==e[0]))if(i)o=!0;else{let h=a*A,u=h-A,f=h+A;for(let d=0;d!==A;++d){let b=t[h+d];if(b!==t[u+d]||b!==t[f+d]){o=!0;break}}}if(o){if(a!==r){e[r]=e[a];let h=a*A,u=r*A;for(let f=0;f!==A;++f)t[u+f]=t[h+f]}++r}}if(s>0){e[r]=e[s];for(let a=s*A,o=r*A,c=0;c!==A;++c)t[o+c]=t[a+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*A)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),A=this.constructor,i=new A(this.name,e,t);return i.createInterpolant=this.createInterpolant,$s(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function hf(n,e){for(let t=0,A=n.length;t!==A;t+=2)n[t]+=e}function uf(n,e){for(let t=0,A=n.length;t!==A;t+=2)n[t]*=e}pA.prototype.ValueTypeName="";pA.prototype.TimeBufferType=Float32Array;pA.prototype.ValueBufferType=Float32Array;pA.prototype.DefaultInterpolation=li;var Mn=class extends pA{constructor(e,t,A){super(e,t,A)}};Mn.prototype.ValueTypeName="bool";Mn.prototype.ValueBufferType=Array;Mn.prototype.DefaultInterpolation=ci;Mn.prototype.InterpolantFactoryMethodLinear=void 0;Mn.prototype.InterpolantFactoryMethodSmooth=void 0;var vr=class extends pA{constructor(e,t,A,i){super(e,t,A,i)}};vr.prototype.ValueTypeName="color";var yn=class extends pA{constructor(e,t,A,i){super(e,t,A,i)}};yn.prototype.ValueTypeName="number";var xo=class extends nn{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e,t,A,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(A-t)/(i-t),c=e*a;for(let l=c+a;c!==l;c+=4)_A.slerpFlat(s,0,r,c-a,r,c,o);return s}},Sn=class extends pA{constructor(e,t,A,i){super(e,t,A,i)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}};Sn.prototype.ValueTypeName="quaternion";Sn.prototype.InterpolantFactoryMethodSmooth=void 0;var En=class extends pA{constructor(e,t,A){super(e,t,A)}};En.prototype.ValueTypeName="string";En.prototype.ValueBufferType=Array;En.prototype.DefaultInterpolation=ci;En.prototype.InterpolantFactoryMethodLinear=void 0;En.prototype.InterpolantFactoryMethodSmooth=void 0;var Kn=class extends pA{constructor(e,t,A,i){super(e,t,A,i)}};Kn.prototype.ValueTypeName="vector";var Mr=class{constructor(e="",t=-1,A=[],i=Wf){this.name=e,this.tracks=A,this.duration=t,this.blendMode=i,this.uuid=WA(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],A=e.tracks,i=1/(e.fps||1);for(let r=0,a=A.length;r!==a;++r)t.push(Zm(A[r]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],A=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,r=A.length;s!==r;++s)t.push(pA.toJSON(A[s]));return i}static CreateFromMorphTargetSequence(e,t,A,i){let s=t.length,r=[];for(let a=0;a<s;a++){let o=[],c=[];o.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let l=Xm(o);o=lf(o,1,l),c=lf(c,1,l),!i&&o[0]===0&&(o.push(s),c.push(c[0])),r.push(new yn(".morphTargetInfluences["+t[a].name+"]",o,c).scale(1/A))}return new this(e,-1,r)}static findByName(e,t){let A=e;if(!Array.isArray(e)){let i=e;A=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<A.length;i++)if(A[i].name===t)return A[i];return null}static CreateClipsFromMorphTargetSequences(e,t,A){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,o=e.length;a<o;a++){let c=e[a],l=c.name.match(s);if(l&&l.length>1){let h=l[1],u=i[h];u||(i[h]=u=[]),u.push(c)}}let r=[];for(let a in i)r.push(this.CreateFromMorphTargetSequence(a,i[a],t,A));return r}resetDuration(){let e=this.tracks,t=0;for(let A=0,i=e.length;A!==i;++A){let s=this.tracks[A];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let A=0;A<this.tracks.length;A++)e.push(this.tracks[A].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Jm(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return yn;case"vector":case"vector2":case"vector3":case"vector4":return Kn;case"color":return vr;case"quaternion":return Sn;case"bool":case"boolean":return Mn;case"string":return En}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Zm(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Jm(n.type);if(n.times===void 0){let A=[],i=[];jm(n.keys,A,i,"value"),n.times=A,n.values=i}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),$s(n.settings)&&(t.settings={inTangents:Gn(n.settings.inTangents,Float32Array),outTangents:Gn(n.settings.outTangents,Float32Array)}),t}var ZA={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(ff(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!ff(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function ff(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Do=class{constructor(e,t,A){let i=this,s=!1,r=0,a=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=A,this._abortController=null,this.itemStart=function(l){a++,s===!1&&i.onStart!==void 0&&i.onStart(l,r,a),s=!0},this.itemEnd=function(l){r++,i.onProgress!==void 0&&i.onProgress(l,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),o?o(l):l},this.setURLModifier=function(l){return o=l,this},this.addHandler=function(l,h){return c.push(l,h),this},this.removeHandler=function(l){let h=c.indexOf(l);return h!==-1&&c.splice(h,2),this},this.getHandler=function(l){for(let h=0,u=c.length;h<u;h+=2){let f=c[h],d=c[h+1];if(f.global&&(f.lastIndex=0),f.test(l))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ld=new Do,sn=class{constructor(e){this.manager=e!==void 0?e:ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let A=this;return new Promise(function(i,s){A.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sn.DEFAULT_MATERIAL_NAME="__DEFAULT";var gn={},El=class extends Error{constructor(e,t){super(e),this.response=t}},ds=class extends sn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,A,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=ZA.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(gn[e]!==void 0){gn[e].push({onLoad:t,onProgress:A,onError:i});return}gn[e]=[],gn[e].push({onLoad:t,onProgress:A,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,o=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let l=gn[e],h=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,d=f!==0,b=0,m=new ReadableStream({start(p){D();function D(){h.read().then(({done:M,value:x})=>{if(M)p.close();else{b+=x.byteLength;let E=new ProgressEvent("progress",{lengthComputable:d,loaded:b,total:f});for(let v=0,g=l.length;v<g;v++){let _=l[v];_.onProgress&&_.onProgress(E)}p.enqueue(x),D()}},M=>{p.error(M)})}}});return new Response(m)}else throw new El(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(l=>new DOMParser().parseFromString(l,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(d=>f.decode(d))}}}).then(c=>{ZA.add(`file:${e}`,c);let l=gn[e];delete gn[e];for(let h=0,u=l.length;h<u;h++){let f=l[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let l=gn[e];if(l===void 0)throw this.manager.itemError(e),c;delete gn[e];for(let h=0,u=l.length;h<u;h++){let f=l[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Xi=new WeakMap,_o=class extends sn{constructor(e){super(e)}load(e,t,A,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=ZA.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);else{let h=Xi.get(r);h===void 0&&(h=[],Xi.set(r,h)),h.push({onLoad:t,onError:i})}return r}let a=$i("img");function o(){l(),t&&t(this);let h=Xi.get(this)||[];for(let u=0;u<h.length;u++){let f=h[u];f.onLoad&&f.onLoad(this)}Xi.delete(this),s.manager.itemEnd(e)}function c(h){l(),i&&i(h),ZA.remove(`image:${e}`);let u=Xi.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onError&&d.onError(h)}Xi.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function l(){a.removeEventListener("load",o,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",o,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ZA.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var wi=class extends sn{constructor(e){super(e)}load(e,t,A,i){let s=new Bt,r=new _o(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},A,i),s}},ps=class extends Lt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var ml=new Je,df=new I,pf=new I,ms=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=gA,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xn,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;df.setFromMatrixPosition(e.matrixWorld),t.position.copy(df),pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,A,i){ml.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),A.setFromProjectionMatrix(ml,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,c=i?i.y/s.y:0;e.coordinateSystem===Qi||e.reversedDepth?t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wa=new I,qa=new _A,JA=new I,yr=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=TA,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wa,qa,JA),JA.x===1&&JA.y===1&&JA.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,qa,JA.set(1,1,1)).invert()}updateWorldMatrix(e,t,A=!1){let i=super.updateWorldMatrix(e,t,A);return this.matrixWorld.decompose(Wa,qa,JA),JA.x===1&&JA.y===1&&JA.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,qa,JA.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},zn=new I,mf=new oe,gf=new oe,Ut=class extends yr{constructor(e=50,t=1,A=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=A,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hi*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,A){zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zn.x,zn.y).multiplyScalar(-e/zn.z),zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),A.set(zn.x,zn.y).multiplyScalar(-e/zn.z)}getViewSize(e,t){return this.getViewBounds(e,mf,gf),t.subVectors(gf,mf)}setViewOffset(e,t,A,i,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=A,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(er*.5*this.fov)/this.zoom,A=2*t,i=this.aspect*A,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let o=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/o,t-=r.offsetY*A/c,i*=r.width/o,A*=r.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-A,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tl=class extends ms{constructor(){super(new Ut(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,A=hi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(A!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=A,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Sr=class extends ps{constructor(e,t,A=0,i=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=A,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Tl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Rl=class extends ms{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0}},Er=class extends ps{constructor(e,t,A=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=A,this.decay=i,this.shadow=new Rl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Tn=class extends yr{constructor(e=-1,t=1,A=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=A,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,A,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=A,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),A=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=A-e,r=A+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=l*this.view.offsetY,o=a-l*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cl=class extends ms{constructor(){super(new Tn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tr=class extends ps{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Cl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Rn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var gl=new WeakMap,Rr=class extends sn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ge("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ge("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,A,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=ZA.get(`image-bitmap:${e}`);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(c=>{gl.has(r)===!0?(i&&i(gl.get(r)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return ZA.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),gl.set(o,c),ZA.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});ZA.add(`image-bitmap:${e}`,o),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ji=-90,Ki=1,gs=class extends Lt{constructor(e,t,A){super(),this.type="CubeCamera",this.renderTarget=A,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ut(ji,Ki,e,t);i.layers=this.layers,this.add(i);let s=new Ut(ji,Ki,e,t);s.layers=this.layers,this.add(s);let r=new Ut(ji,Ki,e,t);r.layers=this.layers,this.add(r);let a=new Ut(ji,Ki,e,t);a.layers=this.layers,this.add(a);let o=new Ut(ji,Ki,e,t);o.layers=this.layers,this.add(o);let c=new Ut(ji,Ki,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[A,i,s,r,a,o]=t;for(let c of t)this.remove(c);if(e===TA)A.up.set(0,1,0),A.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Qi)A.up.set(0,-1,0),A.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:A,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,a,o,c,l]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let b=A.texture.mipmapsAutoUpdate;A.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(A,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(A,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(A,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(A,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(A,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),A.texture.mipmapsAutoUpdate=b,e.setRenderTarget(A,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(h,u,f),e.xr.enabled=d,A.texture.needsPMREMUpdate=!0}},vo=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Cr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Qm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Qm(){this._document.hidden===!1&&this.reset()}var sh="\\[\\]\\.:\\/",$m=new RegExp("["+sh+"]","g"),rh="[^"+sh+"]",eg="[^"+sh.replace("\\.","")+"]",tg=/((?:WC+[\/:])*)/.source.replace("WC",rh),Ag=/(WCOD+)?/.source.replace("WCOD",eg),ng=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),ig=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),sg=new RegExp("^"+tg+Ag+ng+ig+"$"),rg=["material","materials","bones","map"],Xa=["__proto__","constructor","prototype"],Il=class{constructor(e,t,A){let i=A||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let A=this._targetGroup.nCachedObjects_,i=this._bindings[A];i!==void 0&&i.getValue(e,t)}setValue(e,t){let A=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=A.length;i!==s;++i)A[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,A=e.length;t!==A;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,A=e.length;t!==A;++t)e[t].unbind()}},Pt=class n{constructor(e,t,A){this.path=t,this.parsedPath=A||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,A){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,A):new n(e,t,A)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($m,"")}static parseTrackName(e){let t=sg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let A={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=A.nodeName&&A.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=A.nodeName.substring(i+1);rg.indexOf(s)!==-1&&(A.nodeName=A.nodeName.substring(0,i),A.objectName=s)}if(A.propertyName===null||A.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return A}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let A=e.skeleton.getBoneByName(t);if(A!==void 0)return A}if(e.children){let A=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=A(a.children);if(o)return o}return null},i=A(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)e[t++]=A[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,A=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(Xa.includes(A)||Xa.includes(t.objectIndex)||Xa.includes(i)||Xa.includes(s)){je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(A){let c=t.objectIndex;switch(A){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[A]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[A]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[i];if(r===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(r[s]===void 0){je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(o=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Il;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cx=new Float32Array(1);var wf=new Je,Ir=class{constructor(e,t,A=0,i=1/0){this.ray=new Wn(e,t),this.near=A,this.far=i,this.camera=null,this.layers=new As,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wf),this}intersectObject(e,t=!0,A=[]){return Ll(e,this,A,t),A.sort(bf),A}intersectObjects(e,t=!0,A=[]){for(let i=0,s=e.length;i<s;i++)Ll(e[i],this,A,t);return A.sort(bf),A}};function bf(n,e){return n.distance-e.distance}function Ll(n,e,t,A){let i=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(i=!1),i===!0&&A===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)Ll(s[r],e,t,!0)}}var Nl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,A,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,A,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let A=0;A<4;A++)this.elements[A]=e[A+t];return this}set(e,t,A,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=A,s[3]=i,this}};function ah(n,e,t,A){let i=ag(A);switch(t){case Xl:return n*e;case To:return n*e/i.components*i.byteLength;case Ro:return n*e/i.components*i.byteLength;case Jn:return n*e*2/i.components*i.byteLength;case Co:return n*e*2/i.components*i.byteLength;case jl:return n*e*3/i.components*i.byteLength;case IA:return n*e*4/i.components*i.byteLength;case Io:return n*e*4/i.components*i.byteLength;case Gr:case Vr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wr:case qr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case No:case Oo:return Math.max(n,16)*Math.max(e,8)/4;case Lo:case Bo:return Math.max(n,8)*Math.max(e,8)/2;case Fo:case Uo:case Ho:case zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ko:case Xr:case Go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case qo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case jo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case $o:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case tc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case nc:case ic:case sc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case rc:case ac:return Math.ceil(n/4)*Math.ceil(e/4)*8;case jr:case oc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ag(n){switch(n){case gA:case Gl:return{byteLength:1,components:1};case xs:case Vl:case Ht:return{byteLength:2,components:1};case So:case Eo:return{byteLength:2,components:4};case VA:case yo:case tA:return{byteLength:4,components:1};case Wl:case ql:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Id(){let n=null,e=!1,t=null,A=null;function i(s,r){A=n.requestAnimationFrame(i),t(s,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(A=n.requestAnimationFrame(i),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(A),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function cg(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function A(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort(i);let f=0;for(let d=1;d<u.length;d++){let b=u[f],m=u[d];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++f,u[f]=m)}u.length=f+1;for(let d=0,b=u.length;d<b;d++){let m=u[d];n.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o,c){return o.start-c.start}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");A(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var lg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hg=`#ifdef USE_ALPHAHASH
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
#endif`,ug=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wg=`#ifdef USE_BATCHING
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
#endif`,bg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_g=`#ifdef USE_IRIDESCENCE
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
#endif`,vg=`#ifdef USE_BUMPMAP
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lg=`#define PI 3.141592653589793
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
} // validated`,Ng=`vec3 transformedNormal = objectNormal;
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
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ew=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,tw=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Aw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rw=`PhysicalMaterial material;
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
#endif`,aw=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,ow=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cw=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hw=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,uw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ww=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bw=`#if defined( USE_POINTS_UV )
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
#endif`,Pw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_w=`#if defined( USE_MORPHCOLORS )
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
#endif`,vw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mw=`#ifdef USE_MORPHTARGETS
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
#endif`,yw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ew=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Iw=`#ifdef USE_NORMALMAP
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
#endif`,Lw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ow=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ww=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Xw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kw=`float getShadowMask() {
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
}`,Yw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jw=`#ifdef USE_SKINNING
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
#endif`,Zw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qw=`#ifdef USE_SKINNING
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
#endif`,$w=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n0=`#ifdef USE_TRANSMISSION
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
#endif`,i0=`#ifdef USE_TRANSMISSION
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l0=`uniform sampler2D t2D;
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`#include <common>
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
}`,m0=`#if DEPTH_PACKING == 3200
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
}`,g0=`#define DISTANCE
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
}`,w0=`#define DISTANCE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`uniform float scale;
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
}`,D0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,v0=`uniform vec3 diffuse;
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
}`,M0=`#define LAMBERT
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
}`,y0=`#define LAMBERT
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
}`,S0=`#define MATCAP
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
}`,E0=`#define MATCAP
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
}`,T0=`#define NORMAL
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
}`,R0=`#define NORMAL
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
}`,C0=`#define PHONG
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
}`,I0=`#define PHONG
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
}`,L0=`#define STANDARD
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
}`,N0=`#define STANDARD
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
}`,B0=`#define TOON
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
}`,O0=`#define TOON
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
}`,F0=`uniform float size;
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
}`,U0=`uniform vec3 diffuse;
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
}`,k0=`#include <common>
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
}`,H0=`uniform vec3 color;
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
}`,z0=`uniform float rotation;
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
}`,G0=`uniform vec3 diffuse;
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
}`,At={alphahash_fragment:lg,alphahash_pars_fragment:hg,alphamap_fragment:ug,alphamap_pars_fragment:fg,alphatest_fragment:dg,alphatest_pars_fragment:pg,aomap_fragment:mg,aomap_pars_fragment:gg,batching_pars_vertex:wg,batching_vertex:bg,begin_vertex:Pg,beginnormal_vertex:xg,bsdfs:Dg,iridescence_fragment:_g,bumpmap_pars_fragment:vg,clipping_planes_fragment:Mg,clipping_planes_pars_fragment:yg,clipping_planes_pars_vertex:Sg,clipping_planes_vertex:Eg,color_fragment:Tg,color_pars_fragment:Rg,color_pars_vertex:Cg,color_vertex:Ig,common:Lg,defaultnormal_vertex:Ng,displacementmap_pars_vertex:Bg,displacementmap_vertex:Og,emissivemap_fragment:Fg,emissivemap_pars_fragment:Ug,colorspace_fragment:kg,colorspace_pars_fragment:Hg,envmap_fragment:zg,envmap_common_pars_fragment:Gg,envmap_pars_fragment:Vg,envmap_pars_vertex:Wg,envmap_physical_pars_fragment:tw,envmap_vertex:qg,fog_vertex:Xg,fog_pars_vertex:jg,fog_fragment:Kg,fog_pars_fragment:Yg,gradientmap_pars_fragment:Jg,lightmap_pars_fragment:Zg,lights_lambert_fragment:Qg,lights_lambert_pars_fragment:$g,lights_pars_begin:ew,lights_toon_fragment:Aw,lights_toon_pars_fragment:nw,lights_phong_fragment:iw,lights_phong_pars_fragment:sw,lights_physical_fragment:rw,lights_physical_pars_fragment:aw,lights_fragment_begin:ow,lights_fragment_maps:cw,lights_fragment_end:lw,lightprobes_pars_fragment:hw,logdepthbuf_fragment:uw,logdepthbuf_pars_fragment:fw,logdepthbuf_pars_vertex:dw,logdepthbuf_vertex:pw,map_fragment:mw,map_pars_fragment:gw,map_particle_fragment:ww,map_particle_pars_fragment:bw,metalnessmap_fragment:Pw,metalnessmap_pars_fragment:xw,morphinstance_vertex:Dw,morphcolor_vertex:_w,morphnormal_vertex:vw,morphtarget_pars_vertex:Mw,morphtarget_vertex:yw,normal_fragment_begin:Sw,normal_fragment_maps:Ew,normal_pars_fragment:Tw,normal_pars_vertex:Rw,normal_vertex:Cw,normalmap_pars_fragment:Iw,clearcoat_normal_fragment_begin:Lw,clearcoat_normal_fragment_maps:Nw,clearcoat_pars_fragment:Bw,iridescence_pars_fragment:Ow,opaque_fragment:Fw,packing:Uw,premultiplied_alpha_fragment:kw,project_vertex:Hw,dithering_fragment:zw,dithering_pars_fragment:Gw,roughnessmap_fragment:Vw,roughnessmap_pars_fragment:Ww,shadowmap_pars_fragment:qw,shadowmap_pars_vertex:Xw,shadowmap_vertex:jw,shadowmask_pars_fragment:Kw,skinbase_vertex:Yw,skinning_pars_vertex:Jw,skinning_vertex:Zw,skinnormal_vertex:Qw,specularmap_fragment:$w,specularmap_pars_fragment:e0,tonemapping_fragment:t0,tonemapping_pars_fragment:A0,transmission_fragment:n0,transmission_pars_fragment:i0,uv_pars_fragment:s0,uv_pars_vertex:r0,uv_vertex:a0,worldpos_vertex:o0,background_vert:c0,background_frag:l0,backgroundCube_vert:h0,backgroundCube_frag:u0,cube_vert:f0,cube_frag:d0,depth_vert:p0,depth_frag:m0,distance_vert:g0,distance_frag:w0,equirect_vert:b0,equirect_frag:P0,linedashed_vert:x0,linedashed_frag:D0,meshbasic_vert:_0,meshbasic_frag:v0,meshlambert_vert:M0,meshlambert_frag:y0,meshmatcap_vert:S0,meshmatcap_frag:E0,meshnormal_vert:T0,meshnormal_frag:R0,meshphong_vert:C0,meshphong_frag:I0,meshphysical_vert:L0,meshphysical_frag:N0,meshtoon_vert:B0,meshtoon_frag:O0,points_vert:F0,points_frag:U0,shadow_vert:k0,shadow_frag:H0,sprite_vert:z0,sprite_frag:G0},Qr=class extends It{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let A={width:e,height:e,depth:1},i=[A,A,A,A,A,A];this.texture=new fr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let A={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ls(5,5,5),s=new Nt({name:"CubemapFromEquirect",uniforms:_i(A.uniforms),vertexShader:A.vertexShader,fragmentShader:A.fragmentShader,side:cA,blending:Cn});s.uniforms.tEquirect.value=t;let r=new pt(i,s),a=t.minFilter;return t.minFilter===mA&&(t.minFilter=Vt),new gs(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,A=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,A,i);e.setRenderTarget(s)}},dc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gs(1,10,null),this._boxMesh=new pt(new ls(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let A;return e.mapping===In||e.mapping===Yn?(this._cubemapMaterial===null&&(this._cubemapMaterial=ud(this._name)),A=this._cubemapMaterial,A.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hd(this._name)),A=this._equirectMaterial),A.uniforms.envMap.value=e,this.render(t,0,A),t}render(e,t,A){let i=this._boxMesh,s=this._cubeCamera;i.material=A,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ud(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pc(n,e,t){return new Qr(n,{minFilter:mA,generateMipmaps:e,type:Ht,colorSpace:sA,depthBuffer:t})}function Ms(n,e,t){return new Nt({name:n,uniforms:e,vertexShader:At.cube_vert,fragmentShader:t,side:cA,blending:Cn,depthTest:!1,depthWrite:!1})}function hd(n){return Ms(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ud(n){return Ms(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var V0=256,fd=256,W0=512,lh=class{constructor(e){this._cubeMapGenerator=new dc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,A=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Yr(6/s),16),V0),a=Math.min(2*r,fd),o=2/a,c=2/r,l=Math.max(Math.sqrt(Math.max(s*s-c*c/3-o*o/6,0)),.25*c);A!==null&&A.width!==r&&(A.dispose(),A=null),A===null&&(A=pc(r,!1,!1),A.texture.minFilter=Vt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=q0());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(l*l),u.level.value=Math.log2(h.width/a),u.sourceSize.value=a,u.radius.value=r>16?Math.ceil(4*l/o):0,this._cubeMapGenerator.render(A,0,this._blurMaterial),A}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===In||e.mapping===Yn?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Yr(i),fd),W0);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function q0(){return Ms("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ee={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},ln={basic:{uniforms:AA([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:AA([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:AA([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:AA([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:AA([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ce(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:AA([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:AA([Ee.points,Ee.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:AA([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:AA([Ee.common,Ee.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:AA([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:AA([Ee.sprite,Ee.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distance:{uniforms:AA([Ee.common,Ee.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distance_vert,fragmentShader:At.distance_frag},shadow:{uniforms:AA([Ee.lights,Ee.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};ln.physical={uniforms:AA([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};var uc={r:0,b:0,g:0},X0=new Je,Ld=new et;Ld.set(-1,0,0,0,1,0,0,0,1);function j0(n,e,t,A,i,s){let r=new Ce(0),a=i===!0?0:1,o,c,l=null,h=0,u=null,f=new WeakMap,d=null;function b(E){let v=E.isScene===!0?E.background:null;if(v&&v.isTexture){let g=v.mapping;(g===In||g===Yn||g===xi||g===Hr)&&E.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=m(E):v=e.get(v)}return v}function m(E){let v=E.background,g=f.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(E,g));let _=E.backgroundBlurriness;if(g.texture!==v||g.version!==v.pmremVersion||g.blurriness!==_){let O=v.image;if(!(O&&(v.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;d===null&&(d=new lh(n)),g.renderTarget=d.fromTexture(v,_,g.renderTarget),g.texture!==v&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),v.addEventListener("dispose",g.onTextureDispose),g.texture=v),g.version=v.pmremVersion,g.blurriness=_}return g.renderTarget.texture}function p(E){let v=!1,g=b(E);g===null?M(r,a):g&&g.isColor&&(M(g,1),v=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function D(E,v){let g=b(v);g&&g.isCubeTexture?(c===void 0&&(c=new pt(new ls(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:_i(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:cA,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,O,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),A.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(X0.makeRotationFromEuler(v.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ld),c.material.toneMapped=it.getTransfer(g.colorSpace)!==dt,(l!==g||h!==g.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,l=g,h=g.version,u=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(o===void 0&&(o=new pt(new tn(2,2),new Nt({name:"BackgroundMaterial",uniforms:_i(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),A.update(o)),o.material.uniforms.t2D.value=g,o.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,o.material.toneMapped=it.getTransfer(g.colorSpace)!==dt,g.matrixAutoUpdate===!0&&g.updateMatrix(),o.material.uniforms.uvTransform.value.copy(g.matrix),(l!==g||h!==g.version||u!==n.toneMapping)&&(o.material.needsUpdate=!0,l=g,h=g.version,u=n.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function M(E,v){E.getRGB(uc,ih(n)),t.buffers.color.setClear(uc.r,uc.g,uc.b,v,s)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),f=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return r},setClearColor:function(E,v=1){r.set(E),a=v,M(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,M(r,a)},render:p,addToRenderList:D,dispose:x}}function K0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),A={},i=u(null),s=i,r=!1;function a(C,F,L,U,V){let j=!1,H=h(C,U,L,F);s!==H&&(s=H,c(s.object)),j=f(C,U,L,V),j&&d(C,U,L,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,x(C,F,L,U),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function o(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function l(C){return n.deleteVertexArray(C)}function h(C,F,L,U){let V=U.wireframe===!0,j=A[F.id];j===void 0&&(j={},A[F.id]=j);let H=C.isInstancedMesh===!0?C.id:0,ne=j[H];ne===void 0&&(ne={},j[H]=ne);let q=ne[L.id];q===void 0&&(q={},ne[L.id]=q);let Ae=q[V];return Ae===void 0&&(Ae=u(o()),q[V]=Ae),Ae}function u(C){let F=[],L=[],U=[];for(let V=0;V<t;V++)F[V]=0,L[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:U,object:C,attributes:{},index:null}}function f(C,F,L,U){let V=s.attributes,j=F.attributes,H=0,ne=L.getAttributes();for(let q in ne)if(ne[q].location>=0){let be=V[q],Te=j[q];if(Te===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(Te=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(Te=C.instanceColor)),be===void 0||be.attribute!==Te||Te&&be.data!==Te.data)return!0;H++}return s.attributesNum!==H||s.index!==U}function d(C,F,L,U){let V={},j=F.attributes,H=0,ne=L.getAttributes();for(let q in ne)if(ne[q].location>=0){let be=j[q];be===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(be=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(be=C.instanceColor));let Te={};Te.attribute=be,be&&be.data&&(Te.data=be.data),V[q]=Te,H++}s.attributes=V,s.attributesNum=H,s.index=U}function b(){let C=s.newAttributes;for(let F=0,L=C.length;F<L;F++)C[F]=0}function m(C){p(C,0)}function p(C,F){let L=s.newAttributes,U=s.enabledAttributes,V=s.attributeDivisors;L[C]=1,U[C]===0&&(n.enableVertexAttribArray(C),U[C]=1),V[C]!==F&&(n.vertexAttribDivisor(C,F),V[C]=F)}function D(){let C=s.newAttributes,F=s.enabledAttributes;for(let L=0,U=F.length;L<U;L++)F[L]!==C[L]&&(n.disableVertexAttribArray(L),F[L]=0)}function M(C,F,L,U,V,j,H){H===!0?n.vertexAttribIPointer(C,F,L,V,j):n.vertexAttribPointer(C,F,L,U,V,j)}function x(C,F,L,U){b();let V=U.attributes,j=L.getAttributes(),H=F.defaultAttributeValues;for(let ne in j){let q=j[ne];if(q.location>=0){let Ae=V[ne];if(Ae===void 0&&(ne==="instanceMatrix"&&C.instanceMatrix&&(Ae=C.instanceMatrix),ne==="instanceColor"&&C.instanceColor&&(Ae=C.instanceColor)),Ae!==void 0){let be=Ae.normalized,Te=Ae.itemSize,Ve=e.get(Ae);if(Ve===void 0)continue;let K=Ve.buffer,de=Ve.type,Be=Ve.bytesPerElement,Ue=de===n.INT||de===n.UNSIGNED_INT||Ae.gpuType===yo;if(Ae.isInterleavedBufferAttribute){let xe=Ae.data,We=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,wt=Ae.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Xe=0;Xe<q.locationSize;Xe++)p(q.location+Xe,xe.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Xe=0;Xe<q.locationSize;Xe++)m(q.location+Xe);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Xe=0;Xe<q.locationSize;Xe++)M(q.location+Xe,Te/q.locationSize,de,be,We*Be,(wt+Te/q.locationSize*Xe)*Be,Ue)}else{if(Ae.isInstancedBufferAttribute){for(let xe=0;xe<q.locationSize;xe++)p(q.location+xe,Ae.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let xe=0;xe<q.locationSize;xe++)m(q.location+xe);n.bindBuffer(n.ARRAY_BUFFER,K);for(let xe=0;xe<q.locationSize;xe++)M(q.location+xe,Te/q.locationSize,de,be,Te*Be,Te/q.locationSize*xe*Be,Ue)}}else if(H!==void 0){let be=H[ne];if(be!==void 0)switch(be.length){case 2:n.vertexAttrib2fv(q.location,be);break;case 3:n.vertexAttrib3fv(q.location,be);break;case 4:n.vertexAttrib4fv(q.location,be);break;default:n.vertexAttrib1fv(q.location,be)}}}}D()}function E(){O();for(let C in A){let F=A[C];for(let L in F){let U=F[L];for(let V in U){let j=U[V];for(let H in j)l(j[H].object),delete j[H];delete U[V]}}delete A[C]}}function v(C){if(A[C.id]===void 0)return;let F=A[C.id];for(let L in F){let U=F[L];for(let V in U){let j=U[V];for(let H in j)l(j[H].object),delete j[H];delete U[V]}}delete A[C.id]}function g(C){for(let F in A){let L=A[F];for(let U in L){let V=L[U];if(V[C.id]===void 0)continue;let j=V[C.id];for(let H in j)l(j[H].object),delete j[H];delete V[C.id]}}}function _(C){for(let F in A){let L=A[F],U=C.isInstancedMesh===!0?C.id:0,V=L[U];if(V!==void 0){for(let j in V){let H=V[j];for(let ne in H)l(H[ne].object),delete H[ne];delete V[j]}delete L[U],Object.keys(L).length===0&&delete A[F]}}}function O(){T(),r=!0,s!==i&&(s=i,c(s.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:O,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:v,releaseStatesOfObject:_,releaseStatesOfProgram:g,initAttributes:b,enableAttribute:m,disableUnusedAttributes:D}}function Y0(n,e,t){let A;function i(o){A=o}function s(o,c){n.drawArrays(A,o,c),t.update(c,A,1)}function r(o,c,l){l!==0&&(n.drawArraysInstanced(A,o,c,l),t.update(c,A,l))}function a(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(A,o,0,c,0,l);let u=0;for(let f=0;f<l;f++)u+=c[f];t.update(u,A,1)}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a}function J0(n,e,t,A){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(g){return!(g!==IA&&A.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let _=g===Ht&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==gA&&g!==tA&&!_&&A.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",l=o(c);l!==c&&(Ge("WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),D=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:o,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:d,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:D,maxVaryings:M,maxFragmentUniforms:x,maxSamples:E,samples:v}}function Z0(n){let e=this,t=null,A=0,i=!1,s=!1,r=new DA,a=new et,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||A!==0||i;return i=u,A=h.length,f},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,f){let d=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!i||d===null||d.length===0||s&&!m)s?l(null):c();else{let D=s?0:A,M=D*4,x=p.clippingState||null;o.value=x,x=l(d,u,M,f);for(let E=0;E!==M;++E)x[E]=t[E];p.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=D}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=A>0),e.numPlanes=A,e.numIntersection=0}function l(h,u,f,d){let b=h!==null?h.length:0,m=null;if(b!==0){if(m=o.value,d!==!0||m===null){let p=f+b*4,D=u.matrixWorldInverse;a.getNormalMatrix(D),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=f;M!==b;++M,x+=4)r.copy(h[M]).applyMatrix4(D,a),r.normal.toArray(m,x),m[x+3]=r.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var dd=256,Q0=3,$0=20,Nd=256,Bd=16,eb=3,tb=new I,Ab=new Ce,vs=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,A=.1,i=100,s={}){let{size:r=256,position:a=tb}=s,o=this._renderer;this._setSize(r);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let h=o.autoClear,u=o.autoClearColor,f=o.autoClearDepth,d=o.autoClearStencil,b=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,b===null&&(e.background=o.getClearColor(Ab));let m=new gs(A,i,l);return m.position.copy(a),m.update(o,e),o.autoClear=h,o.autoClearColor=u,o.autoClearDepth=f,o.autoClearStencil=d,e.background=b,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dd,Yr(e))}_fromTexture(e,t){e.mapping===In||e.mapping===Yn?this._setSize(e.image.length===0?dd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let A=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(A),A}_allocateTarget(){let e=this._cubeSize,t=pc(e,!1,!1),A=Math.log2(e)-Q0;for(let i=0;i<=A;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,A=this._sourceTarget;return(A===null||A.width!==t||e&&A.depthBuffer===!1)&&(A!==null&&A.dispose(),this._sourceTarget=pc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=nb(),this._integrationMaterial=ib());let t=this._cubeSize,A=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Bd);for(let r=0;r<=A;r++){let a=n.lodToRoughness(r,A);if(r>A-eb)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+.5*Math.log2(6/(Nd*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sb());let A=this._blurMaterial,i=A.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,A),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,A)}};function nb(){return Ms("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ib(){return Ms("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bd}},`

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

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sb(){return Ms("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$0}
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

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function rb(n){let e=new WeakMap,t=new WeakMap,A=null;function i(u,f=!1){return u==null?null:f?r(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===xi||f===Hr)if(e.has(u)){let d=e.get(u).texture;return a(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let b=new Qr(d.height);return b.fromEquirectangularTexture(n,u),e.set(u,b),u.addEventListener("dispose",c),a(b.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,d=f===xi||f===Hr,b=f===In||f===Yn;if(d||b){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return A===null&&(A=new vs(n)),m=d?A.fromEquirectangular(u,m):A.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let D=u.image;return d&&D&&D.height>0||b&&D&&o(D)?(A===null&&(A=new vs(n)),m=d?A.fromEquirectangular(u):A.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",l),m.texture):null}}}return u}function a(u,f){return f===xi?u.mapping=In:f===Hr&&(u.mapping=Yn),u}function o(u){let f=0,d=6;for(let b=0;b<d;b++)u[b]!==void 0&&f++;return f===d}function c(u){let f=u.target;f.removeEventListener("dispose",c);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function l(u){let f=u.target;f.removeEventListener("dispose",l);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function h(){e=new WeakMap,t=new WeakMap,A!==null&&(A.dispose(),A=null)}return{get:i,dispose:h}}function ab(n){let e={};function t(A){if(e[A]!==void 0)return e[A];let i=n.getExtension(A);return e[A]=i,i}return{has:function(A){return t(A)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(A){let i=t(A);return i===null&&RA("WebGLRenderer: "+A+" extension not supported."),i}}}function ob(n,e,t,A){let i={},s=new WeakMap,r=new FinalizationRegistry(d=>delete i[d]);function a(d){o(d.target)}function o(d){d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete i[d.id],r.unregister(d);let b=s.get(d);b&&(e.remove(b),s.delete(d)),A.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,b){return i[b.id]!==void 0||(b.addEventListener("dispose",a),i[b.id]=new WeakRef(b),r.register(b,b.id,b),t.memory.geometries++),b}function l(d){let b=d.attributes;for(let m in b)e.update(b[m],n.ARRAY_BUFFER)}function h(d){let b=d.index,m=d.attributes.position,p=0;if(m===void 0)return;let D=b!==null?b.count:m.count-1,M=m.count>=65535?rs:ss,x=new M(Math.ceil(D/3)*6,1),E=x.array;if(b!==null){let g=b.array;p=b.version;for(let _=0,O=0;_<D;_+=3){let T=g[_+0],C=g[_+1],F=g[_+2];E[O++]=T,E[O++]=C,E[O++]=C,E[O++]=F,E[O++]=F,E[O++]=T}}else{p=m.version;for(let g=0,_=0;g<D;g+=3){let O=g+0,T=g+1,C=g+2;E[_++]=O,E[_++]=T,E[_++]=T,E[_++]=C,E[_++]=C,E[_++]=O}}x.version=p;let v=s.get(d);v&&e.remove(v),s.set(d,x)}function u(d){let b=s.get(d);if(b){let m=d.index;m!==null&&b.version<m.version&&h(d)}else h(d);return s.get(d)}function f(){for(let d in i){let b=i[d].deref();b!==void 0&&o(b)}}return{get:c,update:l,getWireframeAttribute:u,dispose:f}}function cb(n,e,t){let A;function i(h){A=h}let s,r;function a(h){s=h.type,r=h.bytesPerElement}function o(h,u){n.drawElements(A,u,s,h*r),t.update(u,A,1)}function c(h,u,f){f!==0&&(n.drawElementsInstanced(A,u,s,h*r,f),t.update(u,A,f))}function l(h,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(A,u,0,s,h,0,f);let b=0;for(let m=0;m<f;m++)b+=u[m];t.update(b,A,1)}this.setMode=i,this.setIndex=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function lb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function A(s,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:je("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:A}}function hb(n,e,t){let A=new WeakMap,i=new ut;function s(r,a,o){let c=r.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,u=A.get(a);if(u===void 0||u.count!==h){let O=function(){g.dispose(),A.delete(a),a.removeEventListener("dispose",O)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],D=a.morphAttributes.color||[],M=0;f===!0&&(M=1),d===!0&&(M=2),b===!0&&(M=3);let x=a.attributes.position.count*M,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let v=new Float32Array(x*E*4*h),g=new rr(v,x,E,h);g.type=tA,g.needsUpdate=!0;let _=M*4;for(let T=0;T<h;T++){let C=m[T],F=p[T],L=D[T],U=x*E*4*T;for(let V=0;V<C.count;V++){let j=V*_;f===!0&&(i.fromBufferAttribute(C,V),v[U+j+0]=i.x,v[U+j+1]=i.y,v[U+j+2]=i.z,v[U+j+3]=0),d===!0&&(i.fromBufferAttribute(F,V),v[U+j+4]=i.x,v[U+j+5]=i.y,v[U+j+6]=i.z,v[U+j+7]=0),b===!0&&(i.fromBufferAttribute(L,V),v[U+j+8]=i.x,v[U+j+9]=i.y,v[U+j+10]=i.z,v[U+j+11]=L.itemSize===4?i.w:1)}}u={count:h,texture:g,size:new oe(x,E)},A.set(a,u),a.addEventListener("dispose",O)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let d=a.morphTargetsRelative?1:1-f;o.getUniforms().setValue(n,"morphTargetBaseInfluence",d),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function ub(n,e,t,A,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),A.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var fb={[Nr]:"LINEAR_TONE_MAPPING",[Br]:"REINHARD_TONE_MAPPING",[Or]:"CINEON_TONE_MAPPING",[Pi]:"ACES_FILMIC_TONE_MAPPING",[Ur]:"AGX_TONE_MAPPING",[kr]:"NEUTRAL_TONE_MAPPING",[Fr]:"CUSTOM_TONE_MAPPING"};function db(n,e,t,A,i,s){let r=new It(e,t,{type:n,depthBuffer:i,stencilBuffer:s,samples:A?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,o=null,c=null,l=new vt;l.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new gt([0,2,0,0,2,0],2));let h=new fs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new pt(l,h),f=new Tn(-1,1,1,-1,0,1),d=null,b=null,m=!1,p,D=null,M=[],x=!1,E=performance.now();this.setSize=function(v,g){r.setSize(v,g),a!==null&&a.setSize(v,g),o!==null&&o.setSize(v,g);for(let _=0;_<M.length;_++){let O=M[_];O.setSize&&O.setSize(v,g)}},this.setEffects=function(v){M=v,x=M.length>0&&M[0].isRenderPass===!0;let g=r.width,_=r.height;M.length>0&&a===null&&(a=new It(g,_,{type:Ht,depthBuffer:!1,stencilBuffer:!1}),o=new It(g,_,{type:Ht,depthBuffer:!1,stencilBuffer:!1}));let O=i===!0&&M.some(T=>T.needsDepthTexture===!0);O!==(r.depthTexture!==null)&&(O===!0&&c===null&&(c=new Dn(g,_),s===!0&&(c.format=on,c.type=Di)),r.dispose(),r.depthTexture=O?c:null,r.resolveDepthBuffer=O,r.storeMultisampledDepthBuffer=O);for(let T=0;T<M.length;T++){let C=M[T];C.setSize&&C.setSize(g,_),O&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(v,g){if(m||v.toneMapping===CA&&M.length===0)return!1;if(D=g,g!==null){let _=g.width,O=g.height;(r.width!==_||r.height!==O)&&this.setSize(_,O)}return x===!1&&v.setRenderTarget(r),p=v.toneMapping,v.toneMapping=CA,!0},this.hasRenderPass=function(){return x},this.end=function(v){v.toneMapping=p,m=!0;let g=performance.now(),_=(g-E)/1e3;E=g;let O=r,T=a;for(let C=0;C<M.length;C++){let F=M[C];F.enabled!==!1&&(F.render(v,T,O,_),F.needsSwap!==!1&&(O=T,T=T===a?o:a))}if(d!==v.outputColorSpace||b!==v.toneMapping){d=v.outputColorSpace,b=v.toneMapping,h.defines={},it.getTransfer(d)===dt&&(h.defines.SRGB_TRANSFER="");let C=fb[b];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=O.texture,v.setRenderTarget(D),v.render(u,f),D=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}var Od=new Bt,Fd=new Dn(1,1),Ud=new dr(1),kd=new rr,Hd=new io,zd=new fr,pd=[],md=[],gd=new Float32Array(16),wd=new Float32Array(9),bd=new Float32Array(4);function ys(n,e,t){let A=n[0];if(A<=0||A>0)return n;let i=e*t,s=pd[i];if(s===void 0&&(s=new Float32Array(i),pd[i]=s),e!==0){A.toArray(s,0);for(let r=1,a=0;r!==e;++r)a+=t,n[r].toArray(s,a)}return s}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,A=n.length;t<A;t++)if(n[t]!==e[t])return!1;return!0}function Xt(n,e){for(let t=0,A=e.length;t<A;t++)n[t]=e[t]}function gc(n,e){let t=md[e];t===void 0&&(t=new Int32Array(e),md[e]=t);for(let A=0;A!==e;++A)t[A]=n.allocateTextureUnit();return t}function pb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function mb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Xt(t,e)}}function gb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Xt(t,e)}}function wb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Xt(t,e)}}function bb(n,e){let t=this.cache,A=e.elements;if(A===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,A))return;bd.set(A),n.uniformMatrix2fv(this.addr,!1,bd),Xt(t,A)}}function Pb(n,e){let t=this.cache,A=e.elements;if(A===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,A))return;wd.set(A),n.uniformMatrix3fv(this.addr,!1,wd),Xt(t,A)}}function xb(n,e){let t=this.cache,A=e.elements;if(A===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,A))return;gd.set(A),n.uniformMatrix4fv(this.addr,!1,gd),Xt(t,A)}}function Db(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function _b(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Xt(t,e)}}function vb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Xt(t,e)}}function Mb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Xt(t,e)}}function yb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Sb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Xt(t,e)}}function Eb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Xt(t,e)}}function Tb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Xt(t,e)}}function wc(n){return n.version===0&&(n.compareFunction=Zl,n.needsUpdate=!0),n}function Rb(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i);let s;this.type===n.SAMPLER_2D_SHADOW?s=wc(Fd):s=Od,t.setTexture2D(e||s,i)}function Cb(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),t.setTexture3D(e||Hd,i)}function Ib(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=wc(Ud):s=zd,t.setTextureCube(e||s,i)}function Lb(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),t.setTexture2DArray(e||kd,i)}function Nb(n){switch(n){case 5126:return pb;case 35664:return mb;case 35665:return gb;case 35666:return wb;case 35674:return bb;case 35675:return Pb;case 35676:return xb;case 5124:case 35670:return Db;case 35667:case 35671:return _b;case 35668:case 35672:return vb;case 35669:case 35673:return Mb;case 5125:return yb;case 36294:return Sb;case 36295:return Eb;case 36296:return Tb;case 35678:case 36198:case 36298:case 36306:case 35682:return Rb;case 35679:case 36299:case 36307:return Cb;case 35680:case 36300:case 36308:case 36293:return Ib;case 36289:case 36303:case 36311:case 36292:return Lb}}function Bb(n,e){n.uniform1fv(this.addr,e)}function Ob(n,e){let t=ys(e,this.size,2);n.uniform2fv(this.addr,t)}function Fb(n,e){let t=ys(e,this.size,3);n.uniform3fv(this.addr,t)}function Ub(n,e){let t=ys(e,this.size,4);n.uniform4fv(this.addr,t)}function kb(n,e){let t=ys(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Hb(n,e){let t=ys(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function zb(n,e){let t=ys(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Gb(n,e){n.uniform1iv(this.addr,e)}function Vb(n,e){n.uniform2iv(this.addr,e)}function Wb(n,e){n.uniform3iv(this.addr,e)}function qb(n,e){n.uniform4iv(this.addr,e)}function Xb(n,e){n.uniform1uiv(this.addr,e)}function jb(n,e){n.uniform2uiv(this.addr,e)}function Kb(n,e){n.uniform3uiv(this.addr,e)}function Yb(n,e){n.uniform4uiv(this.addr,e)}function Jb(n,e,t){let A=this.cache,i=e.length,s=gc(t,i);qt(A,s)||(n.uniform1iv(this.addr,s),Xt(A,s));let r;this.type===n.SAMPLER_2D_SHADOW?r=wc(Fd):r=Od;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||r,s[a])}function Zb(n,e,t){let A=this.cache,i=e.length,s=gc(t,i);qt(A,s)||(n.uniform1iv(this.addr,s),Xt(A,s));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||Hd,s[r])}function Qb(n,e,t){let A=this.cache,i=e.length,s=gc(t,i);qt(A,s)||(n.uniform1iv(this.addr,s),Xt(A,s));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=wc(Ud):r=zd;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||r,s[a])}function $b(n,e,t){let A=this.cache,i=e.length,s=gc(t,i);qt(A,s)||(n.uniform1iv(this.addr,s),Xt(A,s));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||kd,s[r])}function eP(n){switch(n){case 5126:return Bb;case 35664:return Ob;case 35665:return Fb;case 35666:return Ub;case 35674:return kb;case 35675:return Hb;case 35676:return zb;case 5124:case 35670:return Gb;case 35667:case 35671:return Vb;case 35668:case 35672:return Wb;case 35669:case 35673:return qb;case 5125:return Xb;case 36294:return jb;case 36295:return Kb;case 36296:return Yb;case 35678:case 36198:case 36298:case 36306:case 35682:return Jb;case 35679:case 36299:case 36307:return Zb;case 35680:case 36300:case 36308:case 36293:return Qb;case 36289:case 36303:case 36311:case 36292:return $b}}var hh=class{constructor(e,t,A){this.id=e,this.addr=A,this.cache=[],this.type=t.type,this.setValue=Nb(t.type)}},uh=class{constructor(e,t,A){this.id=e,this.addr=A,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=eP(t.type)}},fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,A){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],A)}}},oh=/(\w+)(\])?(\[|\.)?/g;function Pd(n,e){n.seq.push(e),n.map[e.id]=e}function tP(n,e,t){let A=n.name,i=A.length;for(oh.lastIndex=0;;){let s=oh.exec(A),r=oh.lastIndex,a=s[1],o=s[2]==="]",c=s[3];if(o&&(a=a|0),c===void 0||c==="["&&r+2===i){Pd(t,c===void 0?new hh(a,n,e):new uh(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new fh(a),Pd(t,h)),t=h}}}var _s=class{constructor(e,t){this.seq=[],this.map={};let A=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<A;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);tP(a,o,this)}let i=[],s=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):s.push(r);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,A,i){let s=this.map[t];s!==void 0&&s.setValue(e,A,i)}setOptional(e,t,A){let i=t[A];i!==void 0&&this.setValue(e,A,i)}static upload(e,t,A,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=A[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,i)}}static seqWithValue(e,t){let A=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in t&&A.push(r)}return A}};function xd(n,e,t){let A=n.createShader(e);return n.shaderSource(A,t),n.compileShader(A),A}var AP=37297,nP=0;function iP(n,e){let t=n.split(`
`),A=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=i;r<s;r++){let a=r+1;A.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return A.join(`
`)}var Dd=new et;function sP(n){it._getMatrix(Dd,it.workingColorSpace,n);let e=`mat3( ${Dd.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case ir:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function _d(n,e,t){let A=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(A&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+iP(n.getShaderSource(e),a)}else return s}function rP(n,e){let t=sP(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var aP={[Nr]:"Linear",[Br]:"Reinhard",[Or]:"Cineon",[Pi]:"ACESFilmic",[Ur]:"AgX",[kr]:"Neutral",[Fr]:"Custom"};function oP(n,e){let t=aP[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fc=new I;function cP(){it.getLuminanceCoefficients(fc);let n=fc.x.toFixed(4),e=fc.y.toFixed(4),t=fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lP(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function hP(n){let e=[];for(let t in n){let A=n[t];A!==!1&&e.push("#define "+t+" "+A)}return e.join(`
`)}function uP(n,e){let t={},A=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let i=0;i<A;i++){let s=n.getActiveAttrib(e,i),r=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:a}}return t}function Zr(n){return n!==""}function vd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Md(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fP=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(n){return n.replace(fP,dP)}function dP(n,e){let t=At[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return dh(t)}var pP=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yd(n){return n.replace(pP,mP)}function mP(n,e,t,A){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=A.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Sd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var gP={[Lr]:"SHADOWMAP_TYPE_PCF",[ws]:"SHADOWMAP_TYPE_VSM"};function wP(n){return gP[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bP={[Yn]:"ENVMAP_MODE_REFRACTION"};function PP(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":bP[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xP={[Hl]:"ENVMAP_BLENDING_MULTIPLY",[zf]:"ENVMAP_BLENDING_MIX",[Gf]:"ENVMAP_BLENDING_ADD"};function DP(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":xP[n.combine]||"ENVMAP_BLENDING_NONE"}function _P(n,e,t,A){let i=n.getContext(),s=t.defines,r=t.vertexShader,a=t.fragmentShader,o=wP(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=PP(t),h=DP(t),u=lP(t),f=hP(s),d=i.createProgram(),b,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Zr).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Zr).join(`
`),m.length>0&&(m+=`
`)):(b=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),m=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==CA?"#define TONE_MAPPING":"",t.toneMapping!==CA?At.tonemapping_pars_fragment:"",t.toneMapping!==CA?oP("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,rP("linearToOutputTexel",t.outputColorSpace),cP(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zr).join(`
`)),r=dh(r),r=vd(r,t),r=Md(r,t),a=dh(a),a=vd(a,t),a=Md(a,t),r=yd(r),a=yd(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===$l?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let D=p+b+r,M=p+m+a,x=xd(i,i.VERTEX_SHADER,D),E=xd(i,i.FRAGMENT_SHADER,M);i.attachShader(d,x),i.attachShader(d,E),t.index0AttributeName!==void 0?i.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d);function v(T){if(n.debug.checkShaderErrors){let C=i.getProgramInfoLog(d)||"",F=i.getShaderInfoLog(x)||"",L=i.getShaderInfoLog(E)||"",U=C.trim(),V=F.trim(),j=L.trim(),H=!0,ne=!0;if(i.getProgramParameter(d,i.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,d,x,E);else{let q=_d(i,x,"vertex"),Ae=_d(i,E,"fragment");je("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+q+`
`+Ae)}else U!==""?Ge("WebGLProgram: Program Info Log:",U):(V===""||j==="")&&(ne=!1);ne&&(T.diagnostics={runnable:H,programLog:U,vertexShader:{log:V,prefix:b},fragmentShader:{log:j,prefix:m}})}i.deleteShader(x),i.deleteShader(E),g=new _s(i,d),_=uP(i,d)}let g;this.getUniforms=function(){return g===void 0&&v(this),g};let _;this.getAttributes=function(){return _===void 0&&v(this),_};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=i.getProgramParameter(d,AP)),O},this.destroy=function(){A.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nP++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=E,this}var vP=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,A){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(A)===!1&&(i.add(A),A.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let A of t)A.usedTimes--,A.usedTimes===0&&this.shaderCache.delete(A.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,A=t.get(e);return A===void 0&&(A=new Set,t.set(e,A)),A}_getShaderStage(e){let t=this.shaderCache,A=t.get(e);return A===void 0&&(A=new mh(e),t.set(e,A)),A}},mh=class{constructor(e){this.id=vP++,this.code=e,this.usedTimes=0}};function MP(n){return n===Jn||n===Xr||n===jr}function yP(n,e,t,A,i,s){let r=new As,a=new ph,o=new Set,c=[],l=new Map,h=A.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return o.add(g),g===0?"uv":`uv${g}`}function d(g,_,O,T,C,F){let L=T.fog,U=C.geometry,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=e.get(g.envMap||V,j),ne=u[g.type],q=A.precision;g.precision!==null&&(q=A.getMaxPrecision(g.precision),q!==g.precision&&Ge("WebGLProgram.getParameters:",g.precision,"not supported, using",q,"instead."));let Ae=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,be=Ae!==void 0?Ae.length:0,Te=0;U.morphAttributes.position!==void 0&&(Te=1),U.morphAttributes.normal!==void 0&&(Te=2),U.morphAttributes.color!==void 0&&(Te=3);let Ve,K,de,Be;if(ne){let Se=ln[ne];Ve=Se.vertexShader,K=Se.fragmentShader}else{Ve=g.vertexShader,K=g.fragmentShader;let Se=a.getVertexShaderStage(g),st=a.getFragmentShaderStage(g);a.update(g,Se,st),de=Se.id,Be=st.id}let Ue=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),We=C.isInstancedMesh===!0,wt=C.isBatchedMesh===!0,Xe=!!g.map,tt=!!g.matcap,lt=!!H,se=lt&&H.isPMREMTexture===!0,Pe=!!g.aoMap,pe=!!g.lightMap,Le=!!g.bumpMap&&g.wireframe===!1,me=!!g.normalMap,$e=!!g.displacementMap,ke=!!g.emissiveMap,Ke=!!g.metalnessMap,k=!!g.roughnessMap,Q=g.anisotropy>0,S=g.clearcoat>0,$=g.diffuseRoughness>0,fe=g.dispersion>0,Re=g.retroreflectivity>0,Y=g.iridescence>0,Me=g.sheen>0,ae=g.transmission>0,ce=Q&&!!g.anisotropyMap,y=S&&!!g.clearcoatMap,w=S&&!!g.clearcoatNormalMap,B=S&&!!g.clearcoatRoughnessMap,ie=$&&!!g.diffuseRoughnessMap,Z=Y&&!!g.iridescenceMap,re=Y&&!!g.iridescenceThicknessMap,ue=Me&&!!g.sheenColorMap,te=Me&&!!g.sheenRoughnessMap,ee=!!g.specularMap,we=!!g.specularColorMap,Ne=!!g.specularIntensityMap,R=ae&&!!g.transmissionMap,J=ae&&!!g.thicknessMap,le=!!g.gradientMap,ge=!!g.alphaMap,ve=g.alphaTest>0,ye=!!g.alphaHash,Ye=!!g.extensions,he=CA;g.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(he=n.toneMapping);let nt=se?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ze={shaderID:ne,shaderType:g.type,shaderName:g.name,vertexShader:Ve,fragmentShader:K,defines:g.defines,customVertexShaderID:de,customFragmentShaderID:Be,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:q,batching:wt,batchingColor:wt&&C._colorsTexture!==null,instancing:We,instancingColor:We&&C.instanceColor!==null,instancingMorph:We&&C.morphTexture!==null,outputColorSpace:Ue===null?n.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Xe,matcap:tt,envMap:lt,envMapMode:lt&&H.mapping,envMapPMREM:se,envMapMaxLod:se?nt.length-1:null,envMapSize:se?nt[0].width:null,aoMap:Pe,lightMap:pe,bumpMap:Le,normalMap:me,displacementMap:$e,emissiveMap:ke,normalMapObjectSpace:me&&g.normalMapType===Xf,normalMapTangentSpace:me&&g.normalMapType===cc,packedNormalMap:me&&g.normalMapType===cc&&MP(g.normalMap.format),metalnessMap:Ke,roughnessMap:k,anisotropy:Q,anisotropyMap:ce,clearcoat:S,clearcoatMap:y,clearcoatNormalMap:w,clearcoatRoughnessMap:B,diffuseRoughness:$,diffuseRoughnessMap:ie,dispersion:fe,retroreflection:Re,iridescence:Y,iridescenceMap:Z,iridescenceThicknessMap:re,sheen:Me,sheenColorMap:ue,sheenRoughnessMap:te,specularMap:ee,specularColorMap:we,specularIntensityMap:Ne,transmission:ae,transmissionMap:R,thicknessMap:J,gradientMap:le,opaque:g.transparent===!1&&g.blending===bs&&g.alphaToCoverage===!1,alphaMap:ge,alphaTest:ve,alphaHash:ye,combine:g.combine,mapUv:Xe&&f(g.map.channel),aoMapUv:Pe&&f(g.aoMap.channel),lightMapUv:pe&&f(g.lightMap.channel),bumpMapUv:Le&&f(g.bumpMap.channel),normalMapUv:me&&f(g.normalMap.channel),displacementMapUv:$e&&f(g.displacementMap.channel),emissiveMapUv:ke&&f(g.emissiveMap.channel),metalnessMapUv:Ke&&f(g.metalnessMap.channel),roughnessMapUv:k&&f(g.roughnessMap.channel),anisotropyMapUv:ce&&f(g.anisotropyMap.channel),clearcoatMapUv:y&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:re&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:te&&f(g.sheenRoughnessMap.channel),specularMapUv:ee&&f(g.specularMap.channel),specularColorMapUv:we&&f(g.specularColorMap.channel),specularIntensityMapUv:Ne&&f(g.specularIntensityMap.channel),transmissionMapUv:R&&f(g.transmissionMap.channel),thicknessMapUv:J&&f(g.thicknessMap.channel),alphaMapUv:ge&&f(g.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(me||Q),vertexNormals:!!U.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(Xe||ge),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||U.attributes.normal===void 0&&me===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xe,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Te,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Se=>Se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:he,decodeVideoTexture:Xe&&g.map.isVideoTexture===!0&&it.getTransfer(g.map.colorSpace)===dt,decodeVideoTextureEmissive:ke&&g.emissiveMap.isVideoTexture===!0&&it.getTransfer(g.emissiveMap.colorSpace)===dt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Kt,flipSided:g.side===cA,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ye&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&g.extensions.multiDraw===!0||wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ze.vertexUv1s=o.has(1),ze.vertexUv2s=o.has(2),ze.vertexUv3s=o.has(3),o.clear(),ze}function b(g){let _=[];if(g.shaderID?_.push(g.shaderID):(_.push(g.customVertexShaderID),_.push(g.customFragmentShaderID)),g.defines!==void 0)for(let O in g.defines)_.push(O),_.push(g.defines[O]);return g.isRawShaderMaterial===!1&&(m(_,g),p(_,g)),_.push(g.customProgramCacheKey),_.join()}function m(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapPMREM),g.push(_.envMapMaxLod),g.push(_.envMapSize),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.diffuseRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.numSunLights),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numSunLightShadows),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbeGrids),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)}function p(g,_){r.disableAll(),_.instancing&&r.enable(0),_.instancingColor&&r.enable(1),_.instancingMorph&&r.enable(2),_.matcap&&r.enable(3),_.envMap&&r.enable(4),_.normalMapObjectSpace&&r.enable(5),_.normalMapTangentSpace&&r.enable(6),_.clearcoat&&r.enable(7),_.iridescence&&r.enable(8),_.alphaTest&&r.enable(9),_.vertexColors&&r.enable(10),_.vertexAlphas&&r.enable(11),_.vertexUv1s&&r.enable(12),_.vertexUv2s&&r.enable(13),_.vertexUv3s&&r.enable(14),_.vertexTangents&&r.enable(15),_.anisotropy&&r.enable(16),_.alphaHash&&r.enable(17),_.batching&&r.enable(18),_.dispersion&&r.enable(19),_.retroreflection&&r.enable(24),_.diffuseRoughness&&r.enable(25),_.batchingColor&&r.enable(20),_.gradientMap&&r.enable(21),_.packedNormalMap&&r.enable(22),_.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),_.fog&&r.enable(0),_.useFog&&r.enable(1),_.flatShading&&r.enable(2),_.logarithmicDepthBuffer&&r.enable(3),_.reversedDepthBuffer&&r.enable(4),_.skinning&&r.enable(5),_.morphTargets&&r.enable(6),_.morphNormals&&r.enable(7),_.morphColors&&r.enable(8),_.premultipliedAlpha&&r.enable(9),_.shadowMapEnabled&&r.enable(10),_.doubleSided&&r.enable(11),_.flipSided&&r.enable(12),_.useDepthPacking&&r.enable(13),_.dithering&&r.enable(14),_.transmission&&r.enable(15),_.sheen&&r.enable(16),_.opaque&&r.enable(17),_.pointsUvs&&r.enable(18),_.decodeVideoTexture&&r.enable(19),_.decodeVideoTextureEmissive&&r.enable(20),_.alphaToCoverage&&r.enable(21),_.numLightProbeGrids>0&&r.enable(22),_.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function D(g){let _=u[g.type],O;if(_){let T=ln[_];O=Nn.clone(T.uniforms)}else O=g.uniforms;return O}function M(g,_){let O=l.get(_);return O!==void 0?++O.usedTimes:(O=new _P(n,_,g,i),c.push(O),l.set(_,O)),O}function x(g){if(--g.usedTimes===0){let _=c.indexOf(g);c[_]=c[c.length-1],c.pop(),l.delete(g.cacheKey),g.destroy()}}function E(g){a.remove(g)}function v(){a.dispose()}return{getParameters:d,getProgramCacheKey:b,getUniforms:D,acquireProgram:M,releaseProgram:x,releaseShaderCache:E,programs:c,dispose:v}}function SP(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function A(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{has:e,get:t,remove:A,update:i,dispose:s}}function EP(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ed(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Td(){let n=[],e=0,t=[],A=[],i=[];function s(){e=0,t.length=0,A.length=0,i.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,d,b,m,p){let D=n[e];return D===void 0?(D={id:u.id,object:u,geometry:f,material:d,materialVariant:r(u),groupOrder:b,renderOrder:u.renderOrder,z:m,group:p},n[e]=D):(D.id=u.id,D.object=u,D.geometry=f,D.material=d,D.materialVariant=r(u),D.groupOrder=b,D.renderOrder=u.renderOrder,D.z=m,D.group=p),e++,D}function o(u,f,d,b,m,p,D){D.reversedDepth===!0&&(m=-m);let M=a(u,f,d,b,m,p);d.transmission>0?A.push(M):d.transparent===!0?i.push(M):t.push(M)}function c(u,f,d,b,m,p){let D=a(u,f,d,b,m,p);d.transmission>0?A.unshift(D):d.transparent===!0?i.unshift(D):t.unshift(D)}function l(u,f){t.length>1&&t.sort(u||EP),A.length>1&&A.sort(f||Ed),i.length>1&&i.sort(f||Ed)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:A,transparent:i,init:s,push:o,unshift:c,finish:h,sort:l}}function TP(){let n=new WeakMap;function e(A,i){let s=n.get(A),r;return s===void 0?(r=new Td,n.set(A,[r])):i>=s.length?(r=new Td,s.push(r)):r=s[i],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function RP(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ce};break;case"SpotLight":t={position:new I,direction:new I,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function CP(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var IP=0;function LP(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function NP(n){let e=new RP,t=CP(),A={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new I,s=new Je,r=new Je;function a(c){let l=0,h=0,u=0,f=0,d=0,b=0,m=0,p=0,D=0,M=0,x=0,E=0,v=0,g=0,_=0,O=0;c.sort(LP);for(let C=0,F=c.length;C<F;C++){let L=c[C],U=L.color,V=L.intensity,j=L.distance,H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Jn?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)l+=U.r*V,h+=U.g*V,u+=U.b*V;else if(L.isSunLight){let ne=e.get(L);if(ne.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,Ae=t.get(L);Ae.shadowIntensity=q.intensity,Ae.shadowBias=q.bias,Ae.shadowNormalBias=q.normalBias,Ae.shadowRadius=q.radius,Ae.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),A.sunShadow[d]=Ae,A.sunShadowMap[d]=H;let be=q.getViewportCount();for(let Te=0;Te<be;Te++)A.sunShadowMatrix[b+Te]=q.getMatrix(Te),A.sunShadowCascade[b+Te]=q._cascadeData[Te];b+=be,d++}A.sun[f]=ne,f++}else if(L.isDirectionalLight){let ne=e.get(L);if(ne.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,Ae=t.get(L);Ae.shadowIntensity=q.intensity,Ae.shadowBias=q.bias,Ae.shadowNormalBias=q.normalBias,Ae.shadowRadius=q.radius,Ae.shadowMapSize=q.mapSize,A.directionalShadow[m]=Ae,A.directionalShadowMap[m]=H,A.directionalShadowMatrix[m]=L.shadow.matrix,E++}A.directional[m]=ne,m++}else if(L.isSpotLight){let ne=e.get(L);ne.position.setFromMatrixPosition(L.matrixWorld),ne.color.copy(U).multiplyScalar(V),ne.distance=j,ne.coneCos=Math.cos(L.angle),ne.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),ne.decay=L.decay,A.spot[D]=ne;let q=L.shadow;if(L.map&&(A.spotLightMap[_]=L.map,_++,q.updateMatrices(L),L.castShadow&&O++),A.spotLightMatrix[D]=q.matrix,L.castShadow){let Ae=t.get(L);Ae.shadowIntensity=q.intensity,Ae.shadowBias=q.bias,Ae.shadowNormalBias=q.normalBias,Ae.shadowRadius=q.radius,Ae.shadowMapSize=q.mapSize,A.spotShadow[D]=Ae,A.spotShadowMap[D]=H,g++}D++}else if(L.isRectAreaLight){let ne=e.get(L);ne.color.copy(U).multiplyScalar(V),ne.halfWidth.set(L.width*.5,0,0),ne.halfHeight.set(0,L.height*.5,0),A.rectArea[M]=ne,M++}else if(L.isPointLight){let ne=e.get(L);if(ne.color.copy(L.color).multiplyScalar(L.intensity),ne.distance=L.distance,ne.decay=L.decay,L.castShadow){let q=L.shadow,Ae=t.get(L);Ae.shadowIntensity=q.intensity,Ae.shadowBias=q.bias,Ae.shadowNormalBias=q.normalBias,Ae.shadowRadius=q.radius,Ae.shadowMapSize=q.mapSize,Ae.shadowCameraNear=q.camera.near,Ae.shadowCameraFar=q.camera.far,A.pointShadow[p]=Ae,A.pointShadowMap[p]=H,A.pointShadowMatrix[p]=L.shadow.matrix,v++}A.point[p]=ne,p++}else if(L.isHemisphereLight){let ne=e.get(L);ne.skyColor.copy(L.color).multiplyScalar(V),ne.groundColor.copy(L.groundColor).multiplyScalar(V),A.hemi[x]=ne,x++}}M>0&&(n.has("OES_texture_float_linear")===!0?(A.rectAreaLTC1=Ee.LTC_FLOAT_1,A.rectAreaLTC2=Ee.LTC_FLOAT_2):(A.rectAreaLTC1=Ee.LTC_HALF_1,A.rectAreaLTC2=Ee.LTC_HALF_2)),A.ambient[0]=l,A.ambient[1]=h,A.ambient[2]=u;let T=A.hash;(T.sunLength!==f||T.directionalLength!==m||T.pointLength!==p||T.spotLength!==D||T.rectAreaLength!==M||T.hemiLength!==x||T.numSunShadows!==d||T.numDirectionalShadows!==E||T.numPointShadows!==v||T.numSpotShadows!==g||T.numSpotMaps!==_)&&(A.sun.length=f,A.directional.length=m,A.spot.length=D,A.rectArea.length=M,A.point.length=p,A.hemi.length=x,A.sunShadow.length=d,A.sunShadowMap.length=d,A.sunShadowMatrix.length=b,A.sunShadowCascade.length=b,A.directionalShadow.length=E,A.directionalShadowMap.length=E,A.directionalShadowMatrix.length=E,A.pointShadow.length=v,A.pointShadowMap.length=v,A.pointShadowMatrix.length=v,A.spotShadow.length=g,A.spotShadowMap.length=g,A.spotLightMatrix.length=g+_-O,A.spotLightMap.length=_,A.numSpotLightShadowsWithMaps=O,T.sunLength=f,T.directionalLength=m,T.pointLength=p,T.spotLength=D,T.rectAreaLength=M,T.hemiLength=x,T.numSunShadows=d,T.numDirectionalShadows=E,T.numPointShadows=v,T.numSpotShadows=g,T.numSpotMaps=_,A.version=IP++)}function o(c,l){let h=0,u=0,f=0,d=0,b=0,m=0,p=l.matrixWorldInverse;for(let D=0,M=c.length;D<M;D++){let x=c[D];if(x.isSunLight){let E=A.sun[h];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(p),h++}else if(x.isDirectionalLight){let E=A.directional[u];E.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(p),u++}else if(x.isSpotLight){let E=A.spot[d];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(p),d++}else if(x.isRectAreaLight){let E=A.rectArea[b];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),r.identity(),s.copy(x.matrixWorld),s.premultiply(p),r.extractRotation(s),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),b++}else if(x.isPointLight){let E=A.point[f];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){let E=A.hemi[m];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:a,setupView:o,state:A}}function Rd(n){let e=new NP(n),t=[],A=[],i=[];function s(h){l.camera=h,t.length=0,A.length=0,i.length=0}function r(h){h.isLightProbeGrid?i.push(h):t.push(h)}function a(h){A.push(h)}function o(){e.setup(t),i.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:A,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function BP(n){let e=new WeakMap;function t(i,s=0){let r=e.get(i),a;return r===void 0?(a=new Rd(n),e.set(i,[a])):s>=r.length?(a=new Rd(n),r.push(a)):a=r[s],a}function A(){e=new WeakMap}return{get:t,dispose:A}}var OP=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,FP=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,UP=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],kP=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Cd=new Je,Jr=new I,ch=new I;function HP(n,e,t){let A=new Xn,i=new oe,s=new oe,r=new ut,a=new po,o=new mo,c={},l=t.maxTextureSize,h={[rn]:cA,[cA]:rn,[Kt]:Kt},u=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:OP,fragmentShader:FP}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let d=new vt;d.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new pt(d,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lr;let p=this.type;this.render=function(v,g,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===Df&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lr);let O=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Cn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=p!==this.type;L&&g.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(V=>V.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,V=v.length;U<V;U++){let j=v[U],H=j.shadow;if(H===void 0){Ge("WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let ne=H.getFrameExtents();i.multiply(ne),s.copy(H.mapSize),(i.x>l||i.y>l)&&(i.x>l&&(s.x=Math.floor(l/ne.x),i.x=s.x*ne.x,H.mapSize.x=s.x),i.y>l&&(s.y=Math.floor(l/ne.y),i.y=s.y*ne.y,H.mapSize.y=s.y));let q=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||L===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ws){if(j.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new It(i.x,i.y,{format:Jn,type:Ht,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),H.map.texture.name=j.name+".shadowMap",H.map.depthTexture=new Dn(i.x,i.y,tA),H.map.depthTexture.name=j.name+".shadowMapDepth",H.map.depthTexture.format=$A,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=_t,H.map.depthTexture.magFilter=_t}else j.isPointLight?(H.map=new Qr(i.x),H.map.depthTexture=new dr(i.x,VA)):(H.map=new It(i.x,i.y),H.map.depthTexture=new Dn(i.x,i.y,VA)),H.map.depthTexture.name=j.name+".shadowMap",H.map.depthTexture.format=$A,this.type===Lr?(H.map.depthTexture.compareFunction=q?Jl:Yl,H.map.depthTexture.minFilter=Vt,H.map.depthTexture.magFilter=Vt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=_t,H.map.depthTexture.magFilter=_t);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);let Ae=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();j.isPointLight!==!0&&H.updateMatrices(j,_);let be=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:_.layers;for(let Te=0;Te<Ae;Te++){let Ve=H.getCamera(Te);if(j.isPointLight){let K=H.camera,de=H.matrix,Be=j.distance||K.far;Be!==K.far&&(K.far=Be,K.updateProjectionMatrix()),Jr.setFromMatrixPosition(j.matrixWorld),K.position.copy(Jr),ch.copy(K.position),ch.add(UP[Te]),K.up.copy(kP[Te]),K.lookAt(ch),K.updateMatrixWorld(),de.makeTranslation(-Jr.x,-Jr.y,-Jr.z),Cd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Cd,K.coordinateSystem,K.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,Te),n.clear();else{Te===0&&(n.setRenderTarget(H.map),n.clear());let K=H.getViewport(Te);r.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),F.viewport(r)}A=H.getFrustum(Te),x(g,_,Ve,j,be,this.type)}H.isPointLightShadow!==!0&&this.type===ws&&D(H,_),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(O,T,C)};function D(v,g){let _=e.update(b);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new It(i.x,i.y,{format:Jn,type:Ht}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(g,null,_,u,b,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(g,null,_,f,b,null)}function M(v,g,_,O){let T=null,C=_.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(C!==void 0)T=C;else if(T=_.isPointLight===!0?o:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=T.uuid,L=g.uuid,U=c[F];U===void 0&&(U={},c[F]=U);let V=U[L];V===void 0&&(V=T.clone(),U[L]=V,g.addEventListener("dispose",E)),T=V}if(T.visible=g.visible,T.wireframe=g.wireframe,O===ws?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:h[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,_.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let F=n.properties.get(T);F.light=_}return T}function x(v,g,_,O,T,C){if(v.visible===!1)return;if(v.layers.test(T)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&C===ws)&&(!v.frustumCulled||v.intersectsFrustum(A))){v.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,v.matrixWorld);let U=e.update(v),V=v.material;if(Array.isArray(V)){let j=U.groups;for(let H=0,ne=j.length;H<ne;H++){let q=j[H],Ae=V[q.materialIndex];if(Ae&&Ae.visible){let be=M(v,Ae,O,C);v.onBeforeShadow(n,v,g,_,U,be,q),n.renderBufferDirect(_,null,U,be,v,q),v.onAfterShadow(n,v,g,_,U,be,q)}}}else if(V.visible){let j=M(v,V,O,C);v.onBeforeShadow(n,v,g,_,U,j,null),n.renderBufferDirect(_,null,U,j,v,null),v.onAfterShadow(n,v,g,_,U,j,null)}}let L=v.children;for(let U=0,V=L.length;U<V;U++)x(L[U],g,_,O,T,C)}function E(v){v.target.removeEventListener("dispose",E);for(let _ in c){let O=c[_],T=v.target.uuid;T in O&&(O[T].dispose(),delete O[T])}}}function zP(n,e){function t(){let R=!1,J=new ut,le=null,ge=new ut(0,0,0,0);return{setMask:function(ve){le!==ve&&!R&&(n.colorMask(ve,ve,ve,ve),le=ve)},setLocked:function(ve){R=ve},setClear:function(ve,ye,Ye,he,nt){nt===!0&&(ve*=he,ye*=he,Ye*=he),J.set(ve,ye,Ye,he),ge.equals(J)===!1&&(n.clearColor(ve,ye,Ye,he),ge.copy(J))},reset:function(){R=!1,le=null,ge.set(-1,0,0,0)}}}function A(){let R=!1,J=!1,le=null,ge=null,ve=null;return{setReversed:function(ye){if(J!==ye){let Ye=e.get("EXT_clip_control");ye?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),J=ye;let he=ve;ve=null,this.setClear(he)}},getReversed:function(){return J},setTest:function(ye){ye?xe(n.DEPTH_TEST):We(n.DEPTH_TEST)},setMask:function(ye){le!==ye&&!R&&(n.depthMask(ye),le=ye)},setFunc:function(ye){if(J&&(ye=Ad[ye]),ge!==ye){switch(ye){case Ya:n.depthFunc(n.NEVER);break;case Ja:n.depthFunc(n.ALWAYS);break;case Za:n.depthFunc(n.LESS);break;case Ji:n.depthFunc(n.LEQUAL);break;case Qa:n.depthFunc(n.EQUAL);break;case $a:n.depthFunc(n.GEQUAL);break;case eo:n.depthFunc(n.GREATER);break;case to:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=ye}},setLocked:function(ye){R=ye},setClear:function(ye){ve!==ye&&(ve=ye,J&&(ye=1-ye),n.clearDepth(ye))},reset:function(){R=!1,le=null,ge=null,ve=null,J=!1}}}function i(){let R=!1,J=null,le=null,ge=null,ve=null,ye=null,Ye=null,he=null,nt=null;return{setTest:function(ze){R||(ze?xe(n.STENCIL_TEST):We(n.STENCIL_TEST))},setMask:function(ze){J!==ze&&!R&&(n.stencilMask(ze),J=ze)},setFunc:function(ze,Se,st){(le!==ze||ge!==Se||ve!==st)&&(n.stencilFunc(ze,Se,st),le=ze,ge=Se,ve=st)},setOp:function(ze,Se,st){(ye!==ze||Ye!==Se||he!==st)&&(n.stencilOp(ze,Se,st),ye=ze,Ye=Se,he=st)},setLocked:function(ze){R=ze},setClear:function(ze){nt!==ze&&(n.clearStencil(ze),nt=ze)},reset:function(){R=!1,J=null,le=null,ge=null,ve=null,ye=null,Ye=null,he=null,nt=null}}}let s=new t,r=new A,a=new i,o={},c=new WeakMap,l={},h={},u={},f=new WeakMap,d=[],b=null,m=!1,p=null,D=null,M=null,x=null,E=null,v=null,g=null,_=new Ce(0,0,0),O=0,T=!1,C=null,F=null,L=null,U=null,V=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ne=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=ne>=1):q.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=ne>=2);let Ae=null,be={},Te=n.getParameter(n.SCISSOR_BOX),Ve=n.getParameter(n.VIEWPORT),K=new ut().fromArray(Te),de=new ut().fromArray(Ve);function Be(R,J,le,ge){let ve=new Uint8Array(4),ye=n.createTexture();n.bindTexture(R,ye),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ye=0;Ye<le;Ye++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(J+Ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return ye}let Ue={};Ue[n.TEXTURE_2D]=Be(n.TEXTURE_2D,n.TEXTURE_2D,1),Ue[n.TEXTURE_CUBE_MAP]=Be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[n.TEXTURE_2D_ARRAY]=Be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ue[n.TEXTURE_3D]=Be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),xe(n.DEPTH_TEST),r.setFunc(Ji),me(!1),$e(Bl),xe(n.CULL_FACE),pe(Cn);function xe(R){l[R]!==!0&&(n.enable(R),l[R]=!0)}function We(R){l[R]!==!1&&(n.disable(R),l[R]=!1)}function wt(R,J){return R===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===J&&u[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),u[n.DRAW_FRAMEBUFFER]=J,u[n.READ_FRAMEBUFFER]=J,!0):u[R]===J?!1:(n.bindFramebuffer(R,J),u[R]=J,!0)}function Xe(R){return R===n.FRAMEBUFFER&&(R=n.DRAW_FRAMEBUFFER),u[R]||null}function tt(R,J){let le=d,ge=!1;if(R){le=f.get(J),le===void 0&&(le=[],f.set(J,le));let ve=R.textures;if(le.length!==ve.length||le[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,Ye=ve.length;ye<Ye;ye++)le[ye]=n.COLOR_ATTACHMENT0+ye;le.length=ve.length,ge=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,ge=!0);ge&&n.drawBuffers(le)}function lt(R){return b!==R?(n.useProgram(R),b=R,!0):!1}let se={[bi]:n.FUNC_ADD,[vf]:n.FUNC_SUBTRACT,[Mf]:n.FUNC_REVERSE_SUBTRACT};se[yf]=n.MIN,se[Sf]=n.MAX;let Pe={[Ef]:n.ZERO,[Tf]:n.ONE,[Rf]:n.SRC_COLOR,[Ul]:n.SRC_ALPHA,[Of]:n.SRC_ALPHA_SATURATE,[Nf]:n.DST_COLOR,[If]:n.DST_ALPHA,[Cf]:n.ONE_MINUS_SRC_COLOR,[kl]:n.ONE_MINUS_SRC_ALPHA,[Bf]:n.ONE_MINUS_DST_COLOR,[Lf]:n.ONE_MINUS_DST_ALPHA,[Ff]:n.CONSTANT_COLOR,[Uf]:n.ONE_MINUS_CONSTANT_COLOR,[kf]:n.CONSTANT_ALPHA,[Hf]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(R,J,le,ge,ve,ye,Ye,he,nt,ze){if(R===Cn){m===!0&&(We(n.BLEND),m=!1);return}if(m===!1&&(xe(n.BLEND),m=!0),R!==_f){if(R!==p||ze!==T){if((D!==bi||E!==bi)&&(n.blendEquation(n.FUNC_ADD),D=bi,E=bi),ze)switch(R){case bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case an:n.blendFunc(n.ONE,n.ONE);break;case Ol:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:je("WebGLState: Invalid blending: ",R);break}else switch(R){case bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case an:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ol:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fl:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",R);break}M=null,x=null,v=null,g=null,_.set(0,0,0),O=0,p=R,T=ze}return}ve=ve||J,ye=ye||le,Ye=Ye||ge,(J!==D||ve!==E)&&(n.blendEquationSeparate(se[J],se[ve]),D=J,E=ve),(le!==M||ge!==x||ye!==v||Ye!==g)&&(n.blendFuncSeparate(Pe[le],Pe[ge],Pe[ye],Pe[Ye]),M=le,x=ge,v=ye,g=Ye),(he.equals(_)===!1||nt!==O)&&(n.blendColor(he.r,he.g,he.b,nt),_.copy(he),O=nt),p=R,T=!1}function Le(R,J){R.side===Kt?We(n.CULL_FACE):xe(n.CULL_FACE);let le=R.side===cA;J&&(le=!le),me(le),R.blending===bs&&R.transparent===!1?pe(Cn):pe(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),r.setFunc(R.depthFunc),r.setTest(R.depthTest),r.setMask(R.depthWrite),s.setMask(R.colorWrite);let ge=R.stencilWrite;a.setTest(ge),ge&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Ke(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?xe(n.SAMPLE_ALPHA_TO_COVERAGE):We(n.SAMPLE_ALPHA_TO_COVERAGE)}function me(R){C!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),C=R)}function $e(R){R!==Pf?(xe(n.CULL_FACE),R!==F&&(R===Bl?n.cullFace(n.BACK):R===xf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):We(n.CULL_FACE),F=R}function ke(R){R!==L&&(H&&n.lineWidth(R),L=R)}function Ke(R,J,le){R?(xe(n.POLYGON_OFFSET_FILL),(U!==J||V!==le)&&(U=J,V=le,r.getReversed()&&(J=-J,le=-le),n.polygonOffset(J,le))):We(n.POLYGON_OFFSET_FILL)}function k(R){R?xe(n.SCISSOR_TEST):We(n.SCISSOR_TEST)}function Q(R){R===void 0&&(R=n.TEXTURE0+j-1),Ae!==R&&(n.activeTexture(R),Ae=R)}function S(R,J,le){le===void 0&&(Ae===null?le=n.TEXTURE0+j-1:le=Ae);let ge=be[le];ge===void 0&&(ge={type:void 0,texture:void 0},be[le]=ge),(ge.type!==R||ge.texture!==J)&&(Ae!==le&&(n.activeTexture(le),Ae=le),n.bindTexture(R,J||Ue[R]),ge.type=R,ge.texture=J)}function $(){let R=be[Ae];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function fe(){try{n.compressedTexImage2D(...arguments)}catch(R){je("WebGLState:",R)}}function Re(){try{n.compressedTexImage3D(...arguments)}catch(R){je("WebGLState:",R)}}function Y(){try{n.texSubImage2D(...arguments)}catch(R){je("WebGLState:",R)}}function Me(){try{n.texSubImage3D(...arguments)}catch(R){je("WebGLState:",R)}}function ae(){try{n.compressedTexSubImage2D(...arguments)}catch(R){je("WebGLState:",R)}}function ce(){try{n.compressedTexSubImage3D(...arguments)}catch(R){je("WebGLState:",R)}}function y(){try{n.texStorage2D(...arguments)}catch(R){je("WebGLState:",R)}}function w(){try{n.texStorage3D(...arguments)}catch(R){je("WebGLState:",R)}}function B(){try{n.texImage2D(...arguments)}catch(R){je("WebGLState:",R)}}function ie(){try{n.texImage3D(...arguments)}catch(R){je("WebGLState:",R)}}function Z(R){return h[R]!==void 0?h[R]:n.getParameter(R)}function re(R,J){h[R]!==J&&(n.pixelStorei(R,J),h[R]=J)}function ue(R){K.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),K.copy(R))}function te(R){de.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),de.copy(R))}function ee(R,J){let le=c.get(J);le===void 0&&(le=new WeakMap,c.set(J,le));let ge=le.get(R);ge===void 0&&(ge=n.getUniformBlockIndex(J,R.name),n.uniformBlockBinding(J,ge,ge),le.set(R,ge))}function we(R,J,le){let ve=c.get(J).get(R);o[ve]!==le&&(n.bindBufferBase(n.UNIFORM_BUFFER,ve,le),o[ve]=le)}function Ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),l={},h={},Ae=null,be={},u={},o={},f=new WeakMap,d=[],b=null,m=!1,p=null,D=null,M=null,x=null,E=null,v=null,g=null,_=new Ce(0,0,0),O=0,T=!1,C=null,F=null,L=null,U=null,V=null,K.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:xe,disable:We,bindFramebuffer:wt,getBoundFramebuffer:Xe,drawBuffers:tt,useProgram:lt,setBlending:pe,setMaterial:Le,setFlipSided:me,setCullFace:$e,setLineWidth:ke,setPolygonOffset:Ke,setScissorTest:k,activeTexture:Q,bindTexture:S,unbindTexture:$,compressedTexImage2D:fe,compressedTexImage3D:Re,texImage2D:B,texImage3D:ie,pixelStorei:re,getParameter:Z,updateUBOMapping:ee,uniformBlockBinding:we,texStorage2D:y,texStorage3D:w,texSubImage2D:Y,texSubImage3D:Me,compressedTexSubImage2D:ae,compressedTexSubImage3D:ce,scissor:ue,viewport:te,reset:Ne}}function GP(n,e,t,A,i,s,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,l=new WeakMap,h=new Set,u,f=new WeakMap,d=new Set,b=new FinalizationRegistry(y=>d.delete(y)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(y,w){return m?new OffscreenCanvas(y,w):$i("canvas")}function D(y,w,B){let ie=1,Z=ce(y);if((Z.width>B||Z.height>B)&&(ie=B/Math.max(Z.width,Z.height)),ie<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let re=Math.floor(ie*Z.width),ue=Math.floor(ie*Z.height);u===void 0&&(u=p(re,ue));let te=w?p(re,ue):u;return te.width=re,te.height=ue,te.getContext("2d").drawImage(y,0,0,re,ue),Ge("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+re+"x"+ue+")."),te}else return"data"in y&&Ge("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),y;return y}function M(y){return y.type===tA&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function x(y){n.generateMipmap(y)}function E(y){return y.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?n.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(y,w,B,ie,Z,re=!1){if(y!==null){if(n[y]!==void 0)return n[y];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let ue;ie&&(ue=e.get("EXT_texture_norm16"),ue||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=w;if(w===n.RED&&(B===n.FLOAT&&(te=n.R32F),B===n.HALF_FLOAT&&(te=n.R16F),B===n.UNSIGNED_BYTE&&(te=n.R8),B===n.UNSIGNED_SHORT&&ue&&(te=ue.R16_EXT),B===n.SHORT&&ue&&(te=ue.R16_SNORM_EXT)),w===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(te=n.R8UI),B===n.UNSIGNED_SHORT&&(te=n.R16UI),B===n.UNSIGNED_INT&&(te=n.R32UI),B===n.BYTE&&(te=n.R8I),B===n.SHORT&&(te=n.R16I),B===n.INT&&(te=n.R32I)),w===n.RG&&(B===n.FLOAT&&(te=n.RG32F),B===n.HALF_FLOAT&&(te=n.RG16F),B===n.UNSIGNED_BYTE&&(te=n.RG8),B===n.UNSIGNED_SHORT&&ue&&(te=ue.RG16_EXT),B===n.SHORT&&ue&&(te=ue.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(te=n.RG8UI),B===n.UNSIGNED_SHORT&&(te=n.RG16UI),B===n.UNSIGNED_INT&&(te=n.RG32UI),B===n.BYTE&&(te=n.RG8I),B===n.SHORT&&(te=n.RG16I),B===n.INT&&(te=n.RG32I)),w===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(te=n.RGB8UI),B===n.UNSIGNED_SHORT&&(te=n.RGB16UI),B===n.UNSIGNED_INT&&(te=n.RGB32UI),B===n.BYTE&&(te=n.RGB8I),B===n.SHORT&&(te=n.RGB16I),B===n.INT&&(te=n.RGB32I)),w===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),B===n.UNSIGNED_INT&&(te=n.RGBA32UI),B===n.BYTE&&(te=n.RGBA8I),B===n.SHORT&&(te=n.RGBA16I),B===n.INT&&(te=n.RGBA32I)),w===n.RGB&&(B===n.UNSIGNED_SHORT&&ue&&(te=ue.RGB16_EXT),B===n.SHORT&&ue&&(te=ue.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),w===n.RGBA){let ee=re?ir:it.getTransfer(Z);B===n.FLOAT&&(te=n.RGBA32F),B===n.HALF_FLOAT&&(te=n.RGBA16F),B===n.UNSIGNED_BYTE&&(te=ee===dt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&ue&&(te=ue.RGBA16_EXT),B===n.SHORT&&ue&&(te=ue.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function g(y,w){let B;return y?w===null||w===VA||w===Di?B=n.DEPTH24_STENCIL8:w===tA?B=n.DEPTH32F_STENCIL8:w===xs&&(B=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===VA||w===Di?B=n.DEPTH_COMPONENT24:w===tA?B=n.DEPTH_COMPONENT32F:w===xs&&(B=n.DEPTH_COMPONENT16),B}function _(y,w){return M(y)===!0||y.isFramebufferTexture&&y.minFilter!==_t&&y.minFilter!==Vt?Math.log2(Math.max(w.width,w.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?w.mipmaps.length:1}function O(y){let w=new WeakRef(y);A.get(y).__ref=w,d.add(w),b.register(y,w,w)}function T(y){let w=A.get(y).__ref;w!==void 0&&(d.delete(w),b.unregister(w))}function C(y){L(y.target)}function F(y){U(y.target)}function L(y){y.removeEventListener("dispose",C),T(y),j(y),y.isVideoTexture&&l.delete(y),y.isHTMLTexture&&h.delete(y)}function U(y){y.removeEventListener("dispose",F),T(y),ne(y)}function V(){for(let y of d){let w=y.deref();w!==void 0&&(w.isRenderTarget===!0?U(w):L(w))}d.clear(),h.clear()}function j(y){let w=A.get(y);if(w.__webglInit===void 0)return;let B=y.source,ie=f.get(B);if(ie){let Z=ie[w.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&H(y),Object.keys(ie).length===0&&f.delete(B)}A.remove(y)}function H(y){let w=A.get(y);n.deleteTexture(w.__webglTexture);let B=y.source,ie=f.get(B);delete ie[w.__cacheKey],r.memory.textures--}function ne(y){let w=A.get(y);w.__depthDisposeCallback&&w.__depthDisposeCallback();let B=y.depthTexture;if(B&&B.renderTarget===y&&L(B),y.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(w.__webglFramebuffer[Z]))for(let re=0;re<w.__webglFramebuffer[Z].length;re++)n.deleteFramebuffer(w.__webglFramebuffer[Z][re]);else n.deleteFramebuffer(w.__webglFramebuffer[Z]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[Z])}else{if(Array.isArray(w.__webglFramebuffer))for(let Z=0;Z<w.__webglFramebuffer.length;Z++)n.deleteFramebuffer(w.__webglFramebuffer[Z]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Z=0;Z<w.__webglColorRenderbuffer.length;Z++)w.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[Z]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ie=y.textures;for(let Z=0,re=ie.length;Z<re;Z++){let ue=A.get(ie[Z]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),r.memory.textures--),A.remove(ie[Z])}A.remove(y)}let q=0;function Ae(){q=0}function be(){return q}function Te(y){q=y}function Ve(){let y=q;return y>=i.maxTextures&&Ge("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,y}function K(y){let w=[];return w.push(y.wrapS),w.push(y.wrapT),w.push(y.wrapR||0),w.push(y.magFilter),w.push(y.minFilter),w.push(y.anisotropy),w.push(y.internalFormat),w.push(y.format),w.push(y.type),w.push(y.generateMipmaps),w.push(y.mipmapsAutoUpdate),w.push(y.premultiplyAlpha),w.push(y.flipY),w.push(y.unpackAlignment),w.push(y.colorSpace),w.join()}function de(y,w){let B=A.get(y);if(y.isVideoTexture&&Me(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&B.__version!==y.version){let ie=y.image;if(ie===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(B,y,w);return}}else y.isExternalTexture&&(B.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+w)}function Be(y,w){let B=A.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&B.__version!==y.version){pe(B,y,w);return}else y.isExternalTexture&&(B.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+w)}function Ue(y,w){let B=A.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&B.__version!==y.version){pe(B,y,w);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+w)}function xe(y,w){let B=A.get(y);if(y.version>0&&B.__version!==y.version){Le(B,y,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+w)}let We={[QA]:n.REPEAT,[fA]:n.CLAMP_TO_EDGE,[Zi]:n.MIRRORED_REPEAT},wt={[_t]:n.NEAREST,[Ps]:n.NEAREST_MIPMAP_NEAREST,[zr]:n.NEAREST_MIPMAP_LINEAR,[Vt]:n.LINEAR,[Mo]:n.LINEAR_MIPMAP_NEAREST,[mA]:n.LINEAR_MIPMAP_LINEAR},Xe={[Kf]:n.NEVER,[Zl]:n.ALWAYS,[Yf]:n.LESS,[Yl]:n.LEQUAL,[Jf]:n.EQUAL,[Jl]:n.GEQUAL,[Zf]:n.GREATER,[Qf]:n.NOTEQUAL};function tt(y,w){let B=w.magFilter,ie=w.minFilter;if(w.type===tA&&w.format!==$A&&w.format!==on&&e.has("OES_texture_float_linear")===!1&&((B!==_t||ie!==_t&&ie!==Ps)&&RA("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=_t,ie=ie!==_t&&ie!==Vt&&w.mipmaps.length>0?Ps:_t),n.texParameteri(y,n.TEXTURE_WRAP_S,We[w.wrapS]),n.texParameteri(y,n.TEXTURE_WRAP_T,We[w.wrapT]),(y===n.TEXTURE_3D||y===n.TEXTURE_2D_ARRAY)&&n.texParameteri(y,n.TEXTURE_WRAP_R,We[w.wrapR]),n.texParameteri(y,n.TEXTURE_MAG_FILTER,wt[B]),n.texParameteri(y,n.TEXTURE_MIN_FILTER,wt[ie]),w.compareFunction&&(n.texParameteri(y,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(y,n.TEXTURE_COMPARE_FUNC,Xe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===_t||w.minFilter!==zr&&w.minFilter!==mA||w.type===tA&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||A.get(w).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(y,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),A.get(w).__currentAnisotropy=w.anisotropy}}}function lt(y,w){let B=!1;y.__webglInit===void 0&&(y.__webglInit=!0,w.addEventListener("dispose",C),O(w));let ie=w.source,Z=f.get(ie);Z===void 0&&(Z={},f.set(ie,Z));let re=K(w);if(re!==y.__cacheKey){Z[re]===void 0&&(Z[re]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,B=!0),Z[re].usedTimes++;let ue=Z[y.__cacheKey];ue!==void 0&&(Z[y.__cacheKey].usedTimes--,ue.usedTimes===0&&H(w)),y.__cacheKey=re,y.__webglTexture=Z[re].texture}return B}function se(y,w,B){return Math.floor(Math.floor(y/B)/w)}function Pe(y,w,B,ie){let re=y.updateRanges;if(re.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,B,ie,w.data);else{re.sort((Ne,R)=>Ne.start-R.start);let ue=0;for(let Ne=1;Ne<re.length;Ne++){let R=re[ue],J=re[Ne],le=R.start+R.count,ge=se(J.start,w.width,4),ve=se(R.start,w.width,4);J.start<=le+1&&ge===ve&&se(J.start+J.count-1,w.width,4)===ge?R.count=Math.max(R.count,J.start+J.count-R.start):(++ue,re[ue]=J)}re.length=ue+1;let te=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),we=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let Ne=0,R=re.length;Ne<R;Ne++){let J=re[Ne],le=Math.floor(J.start/4),ge=Math.ceil(J.count/4),ve=le%w.width,ye=Math.floor(le/w.width),Ye=ge,he=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(n.TEXTURE_2D,0,ve,ye,Ye,he,B,ie,w.data)}y.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function pe(y,w,B){let ie=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ie=n.TEXTURE_3D);let Z=lt(y,w),re=w.source;t.bindTexture(ie,y.__webglTexture,n.TEXTURE0+B);let ue=A.get(re);if(re.version!==ue.__version||Z===!0){if(t.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let he=it.getPrimaries(it.workingColorSpace),nt=w.colorSpace===Ln?null:it.getPrimaries(w.colorSpace),ze=w.colorSpace===Ln||he===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let ee=D(w.image,!1,i.maxTextureSize);ee=ae(w,ee);let we=s.convert(w.format,w.colorSpace),Ne=s.convert(w.type),R=v(w.internalFormat,we,Ne,w.normalized,w.colorSpace,w.isVideoTexture);tt(ie,w);let J,le=w.mipmaps,ge=w.isVideoTexture!==!0,ve=ue.__version===void 0||Z===!0,ye=re.dataReady,Ye=_(w,ee);if(w.isDepthTexture)R=g(w.format===on,w.type),ve&&(ge?t.texStorage2D(n.TEXTURE_2D,1,R,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,R,ee.width,ee.height,0,we,Ne,null));else if(w.isDataTexture)if(le.length>0){ge&&ve&&t.texStorage2D(n.TEXTURE_2D,Ye,R,le[0].width,le[0].height);for(let he=0,nt=le.length;he<nt;he++)J=le[he],ge?ye&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,J.width,J.height,we,Ne,J.data):t.texImage2D(n.TEXTURE_2D,he,R,J.width,J.height,0,we,Ne,J.data);w.generateMipmaps=!1}else ge?(ve&&t.texStorage2D(n.TEXTURE_2D,Ye,R,ee.width,ee.height),ye&&Pe(w,ee,we,Ne)):t.texImage2D(n.TEXTURE_2D,0,R,ee.width,ee.height,0,we,Ne,ee.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ge&&ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,R,le[0].width,le[0].height,ee.depth);for(let he=0,nt=le.length;he<nt;he++)if(J=le[he],w.format!==IA)if(we!==null)if(ge){if(ye)if(w.layerUpdates.size>0){let ze=ah(J.width,J.height,w.format,w.type);for(let Se of w.layerUpdates){let st=J.data.subarray(Se*ze/J.data.BYTES_PER_ELEMENT,(Se+1)*ze/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,Se,J.width,J.height,1,we,st)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,ee.depth,we,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,R,J.width,J.height,ee.depth,0,J.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,ee.depth,we,Ne,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,R,J.width,J.height,ee.depth,0,we,Ne,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ge&&ve&&t.texStorage2D(n.TEXTURE_2D,Ye,R,le[0].width,le[0].height);for(let he=0,nt=le.length;he<nt;he++)J=le[he],w.format!==IA?we!==null?ge?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,J.width,J.height,we,J.data):t.compressedTexImage2D(n.TEXTURE_2D,he,R,J.width,J.height,0,J.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?ye&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,J.width,J.height,we,Ne,J.data):t.texImage2D(n.TEXTURE_2D,he,R,J.width,J.height,0,we,Ne,J.data)}else if(w.isDataArrayTexture)if(ge){if(ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,R,ee.width,ee.height,ee.depth),ye)if(w.layerUpdates.size>0){let he=ah(ee.width,ee.height,w.format,w.type);for(let nt of w.layerUpdates){let ze=ee.data.subarray(nt*he/ee.data.BYTES_PER_ELEMENT,(nt+1)*he/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,ee.width,ee.height,1,we,Ne,ze)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,we,Ne,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,R,ee.width,ee.height,ee.depth,0,we,Ne,ee.data);else if(w.isData3DTexture)ge?(ve&&t.texStorage3D(n.TEXTURE_3D,Ye,R,ee.width,ee.height,ee.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,we,Ne,ee.data)):t.texImage3D(n.TEXTURE_3D,0,R,ee.width,ee.height,ee.depth,0,we,Ne,ee.data);else if(w.isFramebufferTexture){if(ve)if(ge)t.texStorage2D(n.TEXTURE_2D,Ye,R,ee.width,ee.height);else{let he=ee.width,nt=ee.height;for(let ze=0;ze<Ye;ze++)t.texImage2D(n.TEXTURE_2D,ze,R,he,nt,0,we,Ne,null),he>>=1,nt>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let he=n.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==he){he.appendChild(ee),h.add(w),he.onpaint=st=>{let Ot=st.changedElements;for(let FA of h)Ot.includes(FA.image)&&(FA.needsUpdate=!0)},he.requestPaint();return}let nt;try{nt=he.getElementImageDefaultSize(ee)}catch(st){if(st.name!=="InvalidStateError")throw st;he.requestPaint();return}let ze=Math.ceil(nt.width),Se=Math.ceil(nt.height);if(ze===0||Se===0)return;(ve||y.__width!==ze||y.__height!==Se)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ze,Se,0,n.RGBA,n.UNSIGNED_BYTE,null),y.__width=ze,y.__height=Se),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ee,{width:ze,height:Se}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(le.length>0){if(ge&&ve){let he=ce(le[0]);t.texStorage2D(n.TEXTURE_2D,Ye,R,he.width,he.height)}for(let he=0,nt=le.length;he<nt;he++)J=le[he],ge?ye&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,we,Ne,J):t.texImage2D(n.TEXTURE_2D,he,R,we,Ne,J);w.generateMipmaps=!1}else if(ge){if(ve){let he=ce(ee);t.texStorage2D(n.TEXTURE_2D,Ye,R,he.width,he.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,Ne,ee)}else t.texImage2D(n.TEXTURE_2D,0,R,we,Ne,ee);M(w)&&w.mipmapsAutoUpdate===!0&&x(ie),ue.__version=re.version,w.onUpdate&&w.onUpdate(w)}y.__version=w.version}function Le(y,w,B){if(w.image.length!==6)return;let ie=lt(y,w),Z=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,y.__webglTexture,n.TEXTURE0+B);let re=A.get(Z);if(Z.version!==re.__version||ie===!0){t.activeTexture(n.TEXTURE0+B);let ue=it.getPrimaries(it.workingColorSpace),te=w.colorSpace===Ln?null:it.getPrimaries(w.colorSpace),ee=w.colorSpace===Ln||ue===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let we=w.isCompressedTexture||w.image[0].isCompressedTexture,Ne=w.image[0]&&w.image[0].isDataTexture,R=[];for(let Se=0;Se<6;Se++)!we&&!Ne?R[Se]=D(w.image[Se],!0,i.maxCubemapSize):R[Se]=Ne?w.image[Se].image:w.image[Se],R[Se]=ae(w,R[Se]);let J=R[0],le=s.convert(w.format,w.colorSpace),ge=s.convert(w.type),ve=v(w.internalFormat,le,ge,w.normalized,w.colorSpace),ye=w.isVideoTexture!==!0,Ye=re.__version===void 0||ie===!0,he=Z.dataReady,nt=_(w,J);tt(n.TEXTURE_CUBE_MAP,w);let ze;if(w.isDepthTexture){if(ve=g(w.format===on,w.type),Ye)if(ye)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ve,J.width,J.height);else for(let Se=0;Se<6;Se++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ve,J.width,J.height,0,le,ge,null)}else if(we){ye&&Ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,nt,ve,J.width,J.height);for(let Se=0;Se<6;Se++){ze=R[Se].mipmaps;for(let st=0;st<ze.length;st++){let Ot=ze[st];w.format!==IA?le!==null?ye?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st,0,0,Ot.width,Ot.height,le,Ot.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st,ve,Ot.width,Ot.height,0,Ot.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st,0,0,Ot.width,Ot.height,le,ge,Ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st,ve,Ot.width,Ot.height,0,le,ge,Ot.data)}}}else{if(ze=w.mipmaps,ye&&Ye){ze.length>0&&nt++;let Se=ce(R[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,nt,ve,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Ne){ye?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,R[Se].width,R[Se].height,le,ge,R[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ve,R[Se].width,R[Se].height,0,le,ge,R[Se].data);for(let st=0;st<ze.length;st++){let FA=ze[st].image[Se].image;ye?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st+1,0,0,FA.width,FA.height,le,ge,FA.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st+1,ve,FA.width,FA.height,0,le,ge,FA.data)}}else{ye?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,le,ge,R[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ve,le,ge,R[Se]);for(let st=0;st<ze.length;st++){let Ot=ze[st];ye?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st+1,0,0,le,ge,Ot.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st+1,ve,le,ge,Ot.image[Se])}}}M(w)&&w.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),re.__version=Z.version,w.onUpdate&&w.onUpdate(w)}y.__version=w.version}function me(y,w,B,ie,Z,re){let ue=s.convert(B.format,B.colorSpace),te=s.convert(B.type),ee=v(B.internalFormat,ue,te,B.normalized,B.colorSpace),we=A.get(w),Ne=A.get(B);if(Ne.__renderTarget=w,!we.__hasExternalTextures){let R=Math.max(1,w.width>>re),J=Math.max(1,w.height>>re);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,re,ee,R,J,w.depth,0,ue,te,null):t.texImage2D(Z,re,ee,R,J,0,ue,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,y),Y(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,Z,Ne.__webglTexture,0,Re(w)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,Z,Ne.__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(y,w,B){if(n.bindRenderbuffer(n.RENDERBUFFER,y),w.depthBuffer){let ie=w.depthTexture,Z=ie&&ie.isDepthTexture?ie.type:null,re=g(w.stencilBuffer,Z),ue=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Y(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re(w),re,w.width,w.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re(w),re,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,re,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,y)}else{let ie=w.textures;for(let Z=0;Z<ie.length;Z++){let re=ie[Z],ue=s.convert(re.format,re.colorSpace),te=s.convert(re.type),ee=v(re.internalFormat,ue,te,re.normalized,re.colorSpace);Y(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re(w),ee,w.width,w.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re(w),ee,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ee,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(y,w,B){let ie=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,y),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=A.get(w.depthTexture);Z.__renderTarget=w;let re=ie?w.depthTexture.image[0]:w.depthTexture.image;(!Z.__webglTexture||re.width!==w.width||re.height!==w.height)&&(re.width=w.width,re.height=w.height,w.depthTexture.needsUpdate=!0),ie?xe(w.depthTexture,0):de(w.depthTexture,0);let ue=Z.__webglTexture,te=Re(w),ee=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,we=w.depthTexture.format===on?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===$A)Y(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,ee,ue,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,we,ee,ue,0);else if(w.depthTexture.format===on)Y(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,ee,ue,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,we,ee,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(y){let w=A.get(y),B=y.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==y.depthTexture){let ie=y.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ie){let Z=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ie.removeEventListener("dispose",Z)};ie.addEventListener("dispose",Z),w.__depthDisposeCallback=Z}w.__boundDepthTexture=ie}if(y.depthTexture&&!w.__autoAllocateDepthBuffer)if(B)for(let ie=0;ie<6;ie++)ke(w.__webglFramebuffer[ie],y,ie);else y.texture.mipmaps.length>0?ke(w.__webglFramebuffer[0],y,0):ke(w.__webglFramebuffer,y,0);else if(B){w.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ie]),w.__webglDepthbuffer[ie]===void 0)w.__webglDepthbuffer[ie]=n.createRenderbuffer(),$e(w.__webglDepthbuffer[ie],y,!1);else{let Z=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=w.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,re)}}else if(y.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),$e(w.__webglDepthbuffer,y,!1);else{let Z=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function k(y,w,B){let ie=A.get(y);w!==void 0&&me(ie.__webglFramebuffer,y,y.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Ke(y)}function Q(y){let w=y.texture,B=A.get(y),ie=A.get(w);y.addEventListener("dispose",F),O(y);let Z=y.textures,re=y.isWebGLCubeRenderTarget===!0,ue=Z.length>1;if(ue||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=w.version,r.memory.textures++),re){B.__webglFramebuffer=[];for(let te=0;te<6;te++)if(w.mipmaps.length>0){B.__webglFramebuffer[te]=[];for(let ee=0;ee<w.mipmaps.length;ee++)B.__webglFramebuffer[te][ee]=n.createFramebuffer()}else B.__webglFramebuffer[te]=n.createFramebuffer()}else{if(w.mipmaps.length>0){B.__webglFramebuffer=[];for(let te=0;te<w.mipmaps.length;te++)B.__webglFramebuffer[te]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(ue)for(let te=0,ee=Z.length;te<ee;te++){let we=A.get(Z[te]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),r.memory.textures++)}if(y.samples>0&&Y(y)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let te=0;te<Z.length;te++){let ee=Z[te];B.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[te]);let we=s.convert(ee.format,ee.colorSpace),Ne=s.convert(ee.type),R=v(ee.internalFormat,we,Ne,ee.normalized,ee.colorSpace,y.isXRRenderTarget===!0),J=Re(y);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,R,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,B.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),y.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),$e(B.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),tt(n.TEXTURE_CUBE_MAP,w);for(let te=0;te<6;te++)if(w.mipmaps.length>0)for(let ee=0;ee<w.mipmaps.length;ee++)me(B.__webglFramebuffer[te][ee],y,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ee);else me(B.__webglFramebuffer[te],y,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);M(w)?x(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let te=0,ee=Z.length;te<ee;te++){let we=Z[te],Ne=A.get(we),R=n.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(R=y.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(R,Ne.__webglTexture),tt(R,we),me(B.__webglFramebuffer,y,we,n.COLOR_ATTACHMENT0+te,R,0),M(we)&&x(R)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(te=y.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,ie.__webglTexture),tt(te,w),w.mipmaps.length>0)for(let ee=0;ee<w.mipmaps.length;ee++)me(B.__webglFramebuffer[ee],y,w,n.COLOR_ATTACHMENT0,te,ee);else me(B.__webglFramebuffer,y,w,n.COLOR_ATTACHMENT0,te,0);M(w)?x(te):w.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}y.depthBuffer&&Ke(y)}function S(y){let w=y.textures;for(let B=0,ie=w.length;B<ie;B++){let Z=w[B];if(M(Z)&&Z.mipmapsAutoUpdate===!0){let re=E(y),ue=A.get(Z).__webglTexture;t.bindTexture(re,ue),x(re),t.unbindTexture()}}}let $=[];function fe(y){if(y.samples>0){if(Y(y)===!1){let w=y.textures,B=y.width,ie=y.height,Z=n.COLOR_BUFFER_BIT,re=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=A.get(y),te=w.length>1;if(te)for(let we=0;we<w.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let we=0;we<w.length;we++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[we]);let Ne=A.get(w[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ne,0)}n.blitFramebuffer(0,0,B,ie,0,0,B,ie,Z,n.NEAREST),o===!0&&($.length=0,$.push(n.COLOR_ATTACHMENT0+we),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&$.push(re),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let we=0;we<w.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,ue.__webglColorRenderbuffer[we]);let Ne=A.get(w[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,Ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&o){let w=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Re(y){return Math.min(i.maxSamples,y.samples)}function Y(y){let w=A.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Me(y){let w=r.render.frame;l.get(y)!==w&&(l.set(y,w),y.update())}function ae(y,w){let B=y.colorSpace,ie=y.format,Z=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||B!==sA&&B!==Ln&&(it.getTransfer(B)===dt?(ie!==IA||Z!==gA)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",B)),w}function ce(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=Ve,this.resetTextureUnits=Ae,this.getTextureUnits=be,this.setTextureUnits=Te,this.setTexture2D=de,this.setTexture2DArray=Be,this.setTexture3D=Ue,this.setTextureCube=xe,this.rebindTextures=k,this.setupRenderTarget=Q,this.updateRenderTargetMipmap=S,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Y,this.dispose=V}function VP(n,e){function t(A,i=Ln){let s,r=it.getTransfer(i);if(A===gA)return n.UNSIGNED_BYTE;if(A===So)return n.UNSIGNED_SHORT_4_4_4_4;if(A===Eo)return n.UNSIGNED_SHORT_5_5_5_1;if(A===Wl)return n.UNSIGNED_INT_5_9_9_9_REV;if(A===ql)return n.UNSIGNED_INT_10F_11F_11F_REV;if(A===Gl)return n.BYTE;if(A===Vl)return n.SHORT;if(A===xs)return n.UNSIGNED_SHORT;if(A===yo)return n.INT;if(A===VA)return n.UNSIGNED_INT;if(A===tA)return n.FLOAT;if(A===Ht)return n.HALF_FLOAT;if(A===Xl)return n.ALPHA;if(A===jl)return n.RGB;if(A===IA)return n.RGBA;if(A===$A)return n.DEPTH_COMPONENT;if(A===on)return n.DEPTH_STENCIL;if(A===To)return n.RED;if(A===Ro)return n.RED_INTEGER;if(A===Jn)return n.RG;if(A===Co)return n.RG_INTEGER;if(A===Io)return n.RGBA_INTEGER;if(A===Gr||A===Vr||A===Wr||A===qr)if(r===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(A===Gr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(A===Vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(A===Wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(A===qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(A===Gr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(A===Vr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(A===Wr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(A===qr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(A===Lo||A===No||A===Bo||A===Oo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(A===Lo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(A===No)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(A===Bo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(A===Oo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(A===Fo||A===Uo||A===ko||A===Ho||A===zo||A===Xr||A===Go)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(A===Fo||A===Uo)return r===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(A===ko)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(A===Ho)return s.COMPRESSED_R11_EAC;if(A===zo)return s.COMPRESSED_SIGNED_R11_EAC;if(A===Xr)return s.COMPRESSED_RG11_EAC;if(A===Go)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(A===Vo||A===Wo||A===qo||A===Xo||A===jo||A===Ko||A===Yo||A===Jo||A===Zo||A===Qo||A===$o||A===ec||A===tc||A===Ac)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(A===Vo)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(A===Wo)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(A===qo)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(A===Xo)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(A===jo)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(A===Ko)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(A===Yo)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(A===Jo)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(A===Zo)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(A===Qo)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(A===$o)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(A===ec)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(A===tc)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(A===Ac)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(A===nc||A===ic||A===sc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(A===nc)return r===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(A===ic)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(A===sc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(A===rc||A===ac||A===jr||A===oc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(A===rc)return s.COMPRESSED_RED_RGTC1_EXT;if(A===ac)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(A===jr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(A===oc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return A===Di?n.UNSIGNED_INT_24_8:n[A]!==void 0?n[A]:null}return{convert:t}}var WP=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qP=`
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

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let A=new pr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=A}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,A=new Nt({vertexShader:WP,fragmentShader:qP,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new tn(20,20),A)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends en{constructor(e,t){super();let A=this,i=null,s=1,r=null,a="local-floor",o=1,c=null,l=null,h=null,u=null,f=null,d=null,b=typeof XRWebGLBinding<"u",m=new gh,p={},D=t.getContextAttributes(),M=null,x=null,E=[],v=[],g=new oe,_=null,O=null,T=new Ut;T.viewport=new ut;let C=new Ut;C.viewport=new ut;let F=[T,C],L=new vo,U=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let de=E[K];return de===void 0&&(de=new ns,E[K]=de),de.getTargetRaySpace()},this.getControllerGrip=function(K){let de=E[K];return de===void 0&&(de=new ns,E[K]=de),de.getGripSpace()},this.getHand=function(K){let de=E[K];return de===void 0&&(de=new ns,E[K]=de),de.getHandSpace()};function j(K){let de=v.indexOf(K.inputSource);if(de===-1)return;let Be=E[de];Be!==void 0&&(Be.update(K.inputSource,K.frame,c||r),Be.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",ne);for(let K=0;K<E.length;K++){let de=v[K];de!==null&&(v[K]=null,E[K].disconnect(de))}U=null,V=null,m.reset();for(let K in p)delete p[K];if(e.setRenderTarget(M),f=null,u=null,h=null,i=null,x=null,Ve.stop(),A.isPresenting=!1,e.setPixelRatio(_),e.setSize(g.width,g.height,!1),O!==null){let K=O.camera;K.fov=O.fov,K.zoom=O.zoom,K.updateProjectionMatrix(),O=null}A.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,A.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,A.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",H),i.addEventListener("inputsourceschange",ne),D.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(g),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Be=null,Ue=null,xe=null;D.depth&&(xe=D.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Be=D.stencil?on:$A,Ue=D.stencil?Di:VA);let We={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(We),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new It(u.textureWidth,u.textureHeight,{format:IA,type:gA,depthTexture:new Dn(u.textureWidth,u.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Be),stencilBuffer:D.stencil,colorSpace:e.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Be={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,Be),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new It(f.framebufferWidth,f.framebufferHeight,{format:IA,type:gA,colorSpace:e.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),c=null,r=await i.requestReferenceSpace(a),Ve.setContext(i),Ve.start(),A.isPresenting=!0,A.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(K){for(let de=0;de<K.removed.length;de++){let Be=K.removed[de],Ue=v.indexOf(Be);Ue>=0&&(v[Ue]=null,E[Ue].disconnect(Be))}for(let de=0;de<K.added.length;de++){let Be=K.added[de],Ue=v.indexOf(Be);if(Ue===-1){for(let We=0;We<E.length;We++)if(We>=v.length){v.push(Be),Ue=We;break}else if(v[We]===null){v[We]=Be,Ue=We;break}if(Ue===-1)break}let xe=E[Ue];xe&&xe.connect(Be)}}function q(K,de){de===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(de.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let de=K.near,Be=K.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(Be=m.depthFar)),L.near=C.near=T.near=de,L.far=C.far=T.far=Be,(U!==L.near||V!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,V=L.far),L.layers.mask=K.layers.mask|6,T.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let Ue=K.parent,xe=L.cameras;q(L,Ue);for(let We=0;We<xe.length;We++)q(xe[We],Ue);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),O===null&&K.isPerspectiveCamera&&(O={camera:K,fov:K.fov,zoom:K.zoom}),Ae(K,L,Ue)};function Ae(K,de,Be){Be===null?K.matrix.copy(de.matrixWorld):(K.matrix.copy(Be.matrixWorld),K.matrix.invert(),K.matrix.multiply(de.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(de.projectionMatrix),K.projectionMatrixInverse.copy(de.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=hi*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return o},this.setFoveation=function(K){o=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(K){return p[K]};let be=null;function Te(K,de){if(l=de.getViewerPose(c||r),d=de,l!==null){let Be=l.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Ue=!1;Be.length!==L.cameras.length&&(L.cameras.length=0,Ue=!0);for(let Xe=0;Xe<Be.length;Xe++){let tt=Be[Xe],lt=null;if(f!==null)lt=f.getViewport(tt);else{let Pe=h.getViewSubImage(u,tt);lt=Pe.viewport,Xe===0&&(e.setRenderTargetTextures(x,Pe.colorTexture,Pe.depthStencilTexture),e.setRenderTarget(x))}let se=F[Xe];se===void 0&&(se=new Ut,se.layers.enable(Xe),se.viewport=new ut,F[Xe]=se),se.matrix.fromArray(tt.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(tt.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(lt.x,lt.y,lt.width,lt.height),Xe===0&&(L.matrix.copy(se.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ue===!0&&L.cameras.push(se)}let xe=i.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){h=A.getBinding();let Xe=h.getDepthInformation(Be[0]);Xe&&Xe.isValid&&Xe.texture&&m.init(Xe,i.renderState)}if(xe&&xe.includes("camera-access")&&b){e.state.unbindTexture(),h=A.getBinding();for(let Xe=0;Xe<Be.length;Xe++){let tt=Be[Xe].camera;if(tt){let lt=p[tt];lt||(lt=new pr,p[tt]=lt);let se=h.getCameraImage(tt);lt.sourceTexture=se}}}}for(let Be=0;Be<E.length;Be++){let Ue=v[Be],xe=E[Be];Ue!==null&&xe!==void 0&&xe.update(Ue,de,c||r)}be&&be(K,de),de.detectedPlanes&&A.dispatchEvent({type:"planesdetected",data:de}),d=null}let Ve=new Id;Ve.setAnimationLoop(Te),this.setAnimationLoop=function(K){be=K},this.dispose=function(){}}},XP=new Je,Gd=new et;Gd.set(-1,0,0,0,1,0,0,0,1);function jP(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function A(m,p){p.color.getRGB(m.fogColor.value,ih(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,D,M,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),l(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),d(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),b(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?o(m,p,D,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cA&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cA&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let D=e.get(p),M=D.envMap,x=D.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(XP.makeRotationFromEuler(x)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function o(m,p,D,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*D,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,D){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cA&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=D.texture,m.transmissionSamplerSize.value.set(D.width,D.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){let D=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(D.matrixWorld),m.nearDistance.value=D.shadow.camera.near,m.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:A,refreshMaterialUniforms:i}}function KP(n,e,t,A){let i={},s={};function r(D,M){let x=M.program;A.uniformBlockBinding(D,x,i[D.id])}function a(D,M){let x=i[D.id];x===void 0&&(d(D),x=o(D),i[D.id]=x,D.addEventListener("dispose",m));let E=M.program;A.updateUBOMapping(D,E);let v=e.render.frame;s[D.id]!==v&&(c(D),s[D.id]=v)}function o(D){let M=n.createBuffer(),x=D.__size,E=D.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,x,E),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(D){let M=i[D.id],x=D.uniforms,E=D.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let v=0,g=x.length;v<g;v++){let _=x[v];if(Array.isArray(_))for(let O=0,T=_.length;O<T;O++)l(_[O],v,O,E);else l(_,v,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function l(D,M,x,E){if(u(D,M,x,E)===!0){let v=D.__offset,g=D.value;if(Array.isArray(g)){let _=0;for(let O=0;O<g.length;O++){let T=g[O],C=b(T,!0);h(T,D.__data,_),_+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,D.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,D.__data)}}function h(D,M,x){typeof D=="number"||typeof D=="boolean"?M[x]=D:D.isMatrix3?(M[x]=D.elements[0],M[x+1]=D.elements[1],M[x+2]=D.elements[2],M[x+3]=0,M[x+4]=D.elements[3],M[x+5]=D.elements[4],M[x+6]=D.elements[5],M[x+7]=0,M[x+8]=D.elements[6],M[x+9]=D.elements[7],M[x+10]=D.elements[8],M[x+11]=0):ArrayBuffer.isView(D)?M.set(D.subarray(0,M.length-x),x):D.toArray(M,x)}function u(D,M,x,E){let v=D.value,g=M+"_"+x;if(Array.isArray(v)){E[g]===void 0&&(E[g]=[]);let _=E[g],O=!1;for(let T=0;T<v.length;T++)f(v[T],_,T)===!0&&(O=!0);return O}return f(v,E,g)}function f(D,M,x){if(M[x]===void 0)return typeof D=="number"||typeof D=="boolean"?M[x]=D:ArrayBuffer.isView(D)?M[x]=D.slice():M[x]=D.clone(),!0;{let E=M[x];if(typeof D=="number"||typeof D=="boolean"){if(E!==D)return M[x]=D,!0}else{if(ArrayBuffer.isView(D))return!0;if(E.equals(D)===!1)return E.copy(D),!0}}return!1}function d(D){let M=D.uniforms,x=0,E=16;for(let g=0,_=M.length;g<_;g++){let O=Array.isArray(M[g])?M[g]:[M[g]];for(let T=0,C=O.length;T<C;T++){let F=O[T],L=Array.isArray(F.value)?F.value:[F.value],U=Array.isArray(M[g])||Array.isArray(F.value),V=x;for(let H=0,ne=L.length;H<ne;H++){let q=L[H],Ae=b(q,U),be=x%E,Te=be%Ae.boundary,Ve=be+Te;x+=Te,Ve!==0&&E-Ve<Ae.storage&&(x+=E-Ve),H===0&&(V=x),x+=Ae.storage}let j=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new j((x-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}let v=x%E;return v>0&&(x+=E-v),D.__size=x,D.__cache={},this}function b(D,M){let x={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(x.boundary=4,x.storage=4):D.isVector2?(x.boundary=8,x.storage=8):D.isVector3||D.isColor?(x.boundary=16,x.storage=12):D.isVector4?(x.boundary=16,x.storage=16):D.isMatrix3?(x.boundary=16,x.storage=48):D.isMatrix4?(x.boundary=16,x.storage=64):D.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(D)?(x.boundary=16,x.storage=D.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",D),M===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(D){let M=D.target;M.removeEventListener("dispose",m),n.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function p(){for(let D in i)n.deleteBuffer(i[D]);i={},s={}}return{bind:r,update:a,dispose:p}}var YP=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cn=null;function JP(){return cn===null&&(cn=new qn(YP,16,16,Jn,Ht),cn.name="DFG_LUT",cn.minFilter=Vt,cn.magFilter=Vt,cn.wrapS=fA,cn.wrapT=fA,cn.generateMipmaps=!1,cn.needsUpdate=!0),cn}var mc=class{constructor(e={}){let{canvas:t=$f(),context:A=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=gA}=e;this.isWebGLRenderer=!0;let d;if(A!==null){if(typeof WebGLRenderingContext<"u"&&A instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=A.getContextAttributes().alpha}else d=r;let b=f,m=new Set([Io,Co,Ro]),p=new Set([gA,VA,xs,Di,So,Eo]),D=new Uint32Array(4),M=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,v=null,g=[],_=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=CA,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,F=null,L=null,U=null,V=null;this._outputColorSpace=Dt;let j=0,H=0,ne=null,q=-1,Ae=null,be=new ut,Te=new ut,Ve=null,K=new Ce(0),de=0,Be=t.width,Ue=t.height,xe=1,We=null,wt=null,Xe=new ut(0,0,Be,Ue),tt=new ut(0,0,Be,Ue),lt=!1,se=new Xn,Pe=new so,pe=!1,Le=!1,me=new Je,$e=new I,ke=new ut,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},k=!1;function Q(){return ne===null?xe:1}let S=A;function $(P,N){return t.getContext(P,N)}let fe,Re,Y,Me,ae,ce,y,w,B,ie,Z,re,ue,te,ee,we,Ne,R,J,le,ge,ve,ye;try{let P={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Se,!1),S===null){let N="webgl2";if(S=$(N,P),S===null)throw $(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(P){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),je("WebGLRenderer: "+P.message),P}function Ye(){fe=new ab(S),fe.init(),ge=new VP(S,fe),Re=new J0(S,fe,e,ge),Y=new zP(S,fe),Re.reversedDepthBuffer&&u&&Y.buffers.depth.setReversed(!0),L=S.createFramebuffer(),U=S.createFramebuffer(),V=S.createFramebuffer(),Me=new lb(S),ae=new SP,ce=new GP(S,fe,Y,ae,Re,ge,Me),y=new rb(T),w=new cg(S),ve=new K0(S,w),B=new ob(S,w,Me,ve),ie=new ub(S,B,w,ve,Me),R=new hb(S,Re,ce),ee=new Z0(ae),Z=new yP(T,y,fe,Re,ve,ee),re=new jP(T,ae),ue=new TP,te=new BP(fe),Ne=new j0(T,y,Y,ie,d,o),we=new HP(T,ie,Re),ye=new KP(S,Me,Re,Y),J=new Y0(S,fe,Me),le=new cb(S,fe,Me),Me.programs=Z.programs,T.capabilities=Re,T.extensions=fe,T.properties=ae,T.renderLists=ue,T.shadowMap=we,T.state=Y,T.info=Me}b!==gA&&(O=new db(b,t.width,t.height,a,i,s));let he=new wh(T,S);this.xr=he,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let P=fe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=fe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(P){P===void 0||P===xe||(xe=P,this.setSize(Be,Ue,!1))},this.getSize=function(P){return P.set(Be,Ue)},this.setSize=function(P,N,W=!0){if(he.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=P,Ue=N,t.width=Math.floor(P*xe),t.height=Math.floor(N*xe),W===!0&&(t.style.width=P+"px",t.style.height=N+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,P,N)},this.getDrawingBufferSize=function(P){return P.set(Be*xe,Ue*xe).floor()},this.setDrawingBufferSize=function(P,N,W){Be=P,Ue=N,xe=W,t.width=Math.floor(P*W),t.height=Math.floor(N*W),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,P,N)},this.setEffects=function(P){if(b===gA){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let N=0;N<P.length;N++)if(P[N].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(be)},this.getViewport=function(P){return P.copy(Xe)},this.setViewport=function(P,N,W,z){P.isVector4?Xe.set(P.x,P.y,P.z,P.w):Xe.set(P,N,W,z),Y.viewport(be.copy(Xe).multiplyScalar(Q()).round())},this.getScissor=function(P){return P.copy(tt)},this.setScissor=function(P,N,W,z){P.isVector4?tt.set(P.x,P.y,P.z,P.w):tt.set(P,N,W,z),Y.scissor(Te.copy(tt).multiplyScalar(Q()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(P){Y.setScissorTest(lt=P)},this.setOpaqueSort=function(P){We=P},this.setTransparentSort=function(P){wt=P},this.getClearColor=function(P){return P.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(P=!0,N=!0,W=!0){let z=0;if(P){let G=!1;if(ne!==null){let De=ne.texture.format;G=m.has(De)}if(G){let De=ne.texture.type,Oe=p.has(De),_e=Ne.getClearColor(),Ie=Ne.getClearAlpha(),qe=_e.r,Ze=_e.g,ht=_e.b;Oe?(D[0]=qe,D[1]=Ze,D[2]=ht,D[3]=Ie,S.clearBufferuiv(S.COLOR,0,D)):(M[0]=qe,M[1]=Ze,M[2]=ht,M[3]=Ie,S.clearBufferiv(S.COLOR,0,M))}else z|=S.COLOR_BUFFER_BIT}N&&(z|=S.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&S.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),F=P},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),O!==null&&O.dispose(),Ne.dispose(),ue.dispose(),te.dispose(),ce.dispose(),ae.dispose(),y.dispose(),ie.dispose(),B.dispose(),ve.dispose(),ye.dispose(),Z.dispose(),he.dispose(),he.removeEventListener("sessionstart",lu),he.removeEventListener("sessionend",hu),ei.stop()};function nt(P){P.preventDefault(),sr("WebGLRenderer: Context Lost."),C=!0}function ze(){sr("WebGLRenderer: Context Restored."),C=!1;let P=Me.autoReset,N=we.enabled,W=we.autoUpdate,z=we.needsUpdate,G=we.type;Ye(),Me.autoReset=P,we.enabled=N,we.autoUpdate=W,we.needsUpdate=z,we.type=G}function Se(P){je("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function st(P){let N=P.target;N.removeEventListener("dispose",st),Ot(N)}function Ot(P){FA(P),ae.remove(P)}function FA(P){let N=ae.get(P).programs;N!==void 0&&(N.forEach(function(W){Z.releaseProgram(W)}),(P.isShaderMaterial||P.isNodeMaterial)&&Z.releaseShaderCache(P))}this.renderBufferDirect=function(P,N,W,z,G,De){N===null&&(N=Ke);let Oe=G.isMesh&&G.matrixWorld.determinantAffine()<0,_e=Tp(P,N,W,z,G);Y.setMaterial(z,Oe);let Ie=W.index,qe=1;if(z.wireframe===!0){if(Ie=B.getWireframeAttribute(W),Ie===void 0)return;qe=2}let Ze=W.drawRange,ht=W.attributes.position,He=Ze.start*qe,ot=(Ze.start+Ze.count)*qe;De!==null&&(He=Math.max(He,De.start*qe),ot=Math.min(ot,(De.start+De.count)*qe)),Ie!==null?(He=Math.max(He,0),ot=Math.min(ot,Ie.count)):ht!=null&&(He=Math.max(He,0),ot=Math.min(ot,ht.count));let Rt=ot-He;if(Rt<0||Rt===1/0)return;ve.setup(G,z,_e,W,Ie);let xt,bt=J;if(Ie!==null&&(xt=w.get(Ie),bt=le,bt.setIndex(xt)),G.isMesh)z.wireframe===!0?(Y.setLineWidth(z.wireframeLinewidth*Q()),bt.setMode(S.LINES)):bt.setMode(S.TRIANGLES);else if(G.isLine){let Zt=z.linewidth;Zt===void 0&&(Zt=1),Y.setLineWidth(Zt*Q()),G.isLineSegments?bt.setMode(S.LINES):G.isLineLoop?bt.setMode(S.LINE_LOOP):bt.setMode(S.LINE_STRIP)}else G.isPoints?bt.setMode(S.POINTS):G.isSprite&&bt.setMode(S.TRIANGLES);if(G.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))bt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Zt=G._multiDrawStarts,Fe=G._multiDrawCounts,nA=G._multiDrawCount,mt=Ie?w.get(Ie).bytesPerElement:1,ti=ae.get(z).currentProgram.getUniforms();for(let Qt=0;Qt<nA;Qt++)ti.setValue(S,"_gl_DrawID",Qt),bt.render(Zt[Qt]/mt,Fe[Qt])}else if(G.isInstancedMesh)bt.renderInstances(He,Rt,G.count);else if(W.isInstancedBufferGeometry){let Zt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Fe=Math.min(W.instanceCount,Zt);bt.renderInstances(He,Rt,Fe)}else bt.render(He,Rt)};function cu(P,N,W,z){F!==null&&P.isNodeMaterial&&F.setObject(z,P),pe===!0&&ee.setState(P,W,!1),P.transparent===!0&&P.side===Kt&&P.forceSinglePass===!1?(P.side=cA,P.needsUpdate=!0,ks(P,N,z),P.side=rn,P.needsUpdate=!0,ks(P,N,z),P.side=Kt):ks(P,N,z)}this.compile=function(P,N,W=null){W===null&&(W=P),F!==null&&F.renderStart(P,N,W),v=te.get(W),v.init(N),_.push(v),W.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(v.pushLight(G),G.castShadow&&v.pushShadow(G))}),P!==W&&P.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(v.pushLight(G),G.castShadow&&v.pushShadow(G))}),v.setupLights(),F!==null&&F.updateLights(v.state.lightsArray),Le=this.localClippingEnabled,pe=ee.init(this.clippingPlanes,Le),pe===!0&&ee.setGlobalState(this.clippingPlanes,N),F!==null&&we.render(v.state.shadowsArray,W,N);let z=new Set;return P.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let De=G.material;if(De)if(Array.isArray(De))for(let Oe=0;Oe<De.length;Oe++){let _e=De[Oe];cu(_e,W,N,G),z.add(_e)}else cu(De,W,N,G),z.add(De)}),v=_.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(P,N,W=null){let z=this.compile(P,N,W);return new Promise(G=>{function De(){if(z.forEach(function(Oe){let Ie=ae.get(Oe).currentProgram;(Ie===void 0||Ie.isReady())&&z.delete(Oe)}),z.size===0){G(P);return}setTimeout(De,10)}fe.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let Hc=null;function Sp(P){Hc&&Hc(P)}function lu(){ei.stop()}function hu(){ei.start()}let ei=new Id;ei.setAnimationLoop(Sp),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(P){Hc=P,he.setAnimationLoop(P),P===null?ei.stop():ei.start()},he.addEventListener("sessionstart",lu),he.addEventListener("sessionend",hu),this.render=function(P,N){if(N!==void 0&&N.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;F!==null&&F.renderStart(P,N);let W=he.enabled===!0&&he.isPresenting===!0,z=O!==null&&(ne===null||W)&&O.begin(T,ne);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(N),N=he.getCamera()),P.isScene===!0&&P.onBeforeRender(T,P,N,ne),v=te.get(P,_.length),v.init(N),v.state.textureUnits=ce.getTextureUnits(),_.push(v),me.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Pe.setFromArrayCamera(N):se.setFromProjectionMatrix(me,TA,N.reversedDepth),Le=this.localClippingEnabled,pe=ee.init(this.clippingPlanes,Le),E=ue.get(P,g.length),E.init(),g.push(E),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Oe=T.xr.getDepthSensingMesh();Oe!==null&&zc(Oe,N,-1/0,T.sortObjects)}zc(P,N,0,T.sortObjects),E.finish(),F!==null&&F.updateLights(v.state.lightsArray),T.sortObjects===!0&&E.sort(We,wt),k=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,k&&Ne.addToRenderList(E,P),this.info.autoReset===!0&&this.info.reset(),pe===!0&&ee.beginShadows();let G=v.state.shadowsArray;if(we.render(G,P,N),pe===!0&&ee.endShadows(),(z&&O.hasRenderPass())===!1){let Oe=E.opaque,_e=E.transmissive;if(v.setupLights(),N.isArrayCamera){let Ie=N.cameras;if(_e.length>0)for(let qe=0,Ze=Ie.length;qe<Ze;qe++){let ht=Ie[qe];fu(Oe,_e,P,ht)}k&&Ne.render(P);for(let qe=0,Ze=Ie.length;qe<Ze;qe++){let ht=Ie[qe];uu(E,P,ht,ht.viewport)}}else _e.length>0&&fu(Oe,_e,P,N),k&&Ne.render(P),uu(E,P,N)}ne!==null&&H===0&&(ce.updateMultisampleRenderTarget(ne),ce.updateRenderTargetMipmap(ne)),z&&O.end(T),P.isScene===!0&&P.onAfterRender(T,P,N),ve.resetDefaultState(),q=-1,Ae=null,_.pop(),_.length>0?(v=_[_.length-1],ce.setTextureUnits(v.state.textureUnits),pe===!0&&ee.setGlobalState(T.clippingPlanes,v.state.camera)):v=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,F!==null&&F.renderEnd()};function zc(P,N,W,z){if(P.visible===!1)return;if(P.layers.test(N.layers)){if(P.isGroup)W=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(N);else if(P.isLight)v.pushLight(P),P.castShadow&&v.pushShadow(P);else if(P.isSprite){let Oe=N.isArrayCamera?Pe:se;if(!P.frustumCulled||P.intersectsFrustum(Oe)){z&&ke.setFromMatrixPosition(P.matrixWorld).applyMatrix4(me);let _e=ie.update(P),Ie=P.material;Ie.visible&&E.push(P,_e,Ie,W,ke.z,null,N)}}else if(P.isMesh||P.isLine||P.isPoints){let Oe=N.isArrayCamera?Pe:se;if(!P.frustumCulled||P.intersectsFrustum(Oe)){let _e=ie.update(P),Ie=P.material;if(z&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ke.copy(P.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),ke.copy(_e.boundingSphere.center)),ke.applyMatrix4(P.matrixWorld).applyMatrix4(me)),Array.isArray(Ie)){let qe=_e.groups;for(let Ze=0,ht=qe.length;Ze<ht;Ze++){let He=qe[Ze],ot=Ie[He.materialIndex];ot&&ot.visible&&E.push(P,_e,ot,W,ke.z,He,N)}}else Ie.visible&&E.push(P,_e,Ie,W,ke.z,null,N)}}}let De=P.children;for(let Oe=0,_e=De.length;Oe<_e;Oe++)zc(De[Oe],N,W,z)}function uu(P,N,W,z){let{opaque:G,transmissive:De,transparent:Oe}=P;v.setupLightsView(W),pe===!0&&ee.setGlobalState(T.clippingPlanes,W),z&&Y.viewport(be.copy(z)),G.length>0&&la(G,N,W),De.length>0&&la(De,N,W),Oe.length>0&&la(Oe,N,W),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function fu(P,N,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[z.id]===void 0){let He=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[z.id]=new It(1,1,{generateMipmaps:!0,type:He?Ht:gA,minFilter:mA,samples:Math.max(4,Re.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let De=v.state.transmissionRenderTarget[z.id],Oe=z.viewport||be;De.setSize(Oe.z*T.transmissionResolutionScale,Oe.w*T.transmissionResolutionScale);let _e=T.getRenderTarget(),Ie=T.getActiveCubeFace(),qe=T.getActiveMipmapLevel();T.setRenderTarget(De),T.getClearColor(K),de=T.getClearAlpha(),de<1&&T.setClearColor(16777215,.5),T.clear(),k&&Ne.render(W);let Ze=T.toneMapping;T.toneMapping=CA;let ht=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),v.setupLightsView(z),pe===!0&&ee.setGlobalState(T.clippingPlanes,z),la(P,W,z),ce.updateMultisampleRenderTarget(De),ce.updateRenderTargetMipmap(De),fe.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let ot=0,Rt=N.length;ot<Rt;ot++){let xt=N[ot],{object:bt,geometry:Zt,material:Fe,group:nA}=xt;if(Fe.side===Kt&&bt.layers.test(z.layers)){let mt=Fe.side;Fe.side=cA,Fe.needsUpdate=!0,du(bt,W,z,Zt,Fe,nA),Fe.side=mt,Fe.needsUpdate=!0,He=!0}}He===!0&&(ce.updateMultisampleRenderTarget(De),ce.updateRenderTargetMipmap(De))}T.setRenderTarget(_e,Ie,qe),T.setClearColor(K,de),ht!==void 0&&(z.viewport=ht),T.toneMapping=Ze}function la(P,N,W){let z=N.isScene===!0?N.overrideMaterial:null;for(let G=0,De=P.length;G<De;G++){let Oe=P[G],{object:_e,geometry:Ie,group:qe}=Oe,Ze=Oe.material;Ze.allowOverride===!0&&z!==null&&(Ze=z),_e.layers.test(W.layers)&&du(_e,N,W,Ie,Ze,qe)}}function du(P,N,W,z,G,De){F!==null&&G.isNodeMaterial&&F.setObject(P,G),P.onBeforeRender(T,N,W,z,G,De),P.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),G.onBeforeRender(T,N,W,z,P,De),G.transparent===!0&&G.side===Kt&&G.forceSinglePass===!1?(G.side=cA,G.needsUpdate=!0,T.renderBufferDirect(W,N,z,G,P,De),G.side=rn,G.needsUpdate=!0,T.renderBufferDirect(W,N,z,G,P,De),G.side=Kt):T.renderBufferDirect(W,N,z,G,P,De),P.onAfterRender(T,N,W,z,G,De)}function pu(P){let N=0;for(let W of P)W.texture!==null&&N++;return N}function ks(P,N,W){N.isScene!==!0&&(N=Ke);let z=ae.get(P),G=v.state.lights,De=v.state.shadowsArray,Oe=G.state.version,_e=Z.getParameters(P,G.state,De,N,W,v.state.lightProbeGridArray),Ie=Z.getProgramCacheKey(_e),qe=z.programs;z.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let Ze=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;z.envMap=y.get(P.envMap||z.environment,Ze),z.envMapRotation=z.environment!==null&&P.envMap===null?N.environmentRotation:P.envMapRotation,qe===void 0&&(P.addEventListener("dispose",st),qe=new Map,z.programs=qe,z.programVariants=new Map);let ht=qe.get(Ie);if(ht!==void 0){if(z.currentProgram===ht&&z.lightsStateVersion===Oe)return gu(P,_e),ht}else _e.uniforms=Z.getUniforms(P),F!==null&&P.isNodeMaterial&&F.build(P,W,_e),P.onBeforeCompile(_e,T),ht=Z.acquireProgram(_e,Ie),qe.set(Ie,ht),z.uniforms=_e.uniforms;let He=z.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(He.clippingPlanes=ee.uniform),gu(P,_e),z.needsLights=Cp(P),z.lightsStateVersion=Oe,z.needsLights&&(He.ambientLightColor.value=G.state.ambient,He.sunLights.value=G.state.sun,He.sunLightShadows.value=G.state.sunShadow,He.directionalLights.value=G.state.directional,He.directionalLightShadows.value=G.state.directionalShadow,He.spotLights.value=G.state.spot,He.spotLightShadows.value=G.state.spotShadow,He.rectAreaLights.value=G.state.rectArea,He.ltc_1.value=G.state.rectAreaLTC1,He.ltc_2.value=G.state.rectAreaLTC2,He.pointLights.value=G.state.point,He.pointLightShadows.value=G.state.pointShadow,He.hemisphereLights.value=G.state.hemi,He.sunShadowMatrix.value=G.state.sunShadowMatrix,He.sunShadowCascade.value=G.state.sunShadowCascade,He.directionalShadowMatrix.value=G.state.directionalShadowMatrix,He.spotLightMatrix.value=G.state.spotLightMatrix,He.spotLightMap.value=G.state.spotLightMap,He.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=pu(v.state.lightProbeGridArray),z.currentProgram=ht,z.uniformsList=null,ht}function Ep(P,N,W,z,G){let De=ae.get(P),Oe=De.currentProgram.id+","+z+","+G,_e=De.programVariants.get(Oe);return _e===void 0?(_e=ks(P,N,W),De.programVariants.set(Oe,_e)):(De.currentProgram=_e,De.uniformsList=null,De.outputColorSpace=z,De.toneMapping=G),_e}function mu(P){if(P.uniformsList===null){let N=P.currentProgram.getUniforms();P.uniformsList=_s.seqWithValue(N.seq,P.uniforms)}return P.uniformsList}function gu(P,N){let W=ae.get(P);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Tp(P,N,W,z,G){N.isScene!==!0&&(N=Ke),ce.resetTextureUnits();let De=N.fog,Oe=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,_e=ne===null?T.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:it.workingColorSpace,Ie=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,qe=y.get(z.envMap||Oe,Ie),Ze=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ht=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),He=!!W.morphAttributes.position,ot=!!W.morphAttributes.normal,Rt=!!W.morphAttributes.color,xt=CA;z.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(xt=T.toneMapping);let bt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Zt=bt!==void 0?bt.length:0,Fe=ae.get(z),nA=v.state.lights;if(pe===!0&&(Le===!0||P!==Ae)){let St=P===Ae&&z.id===q;ee.setState(z,P,St)}let mt=!1,ti=!1;z.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==nA.state.version||G.isBatchedMesh&&Fe.batching===!1||!G.isBatchedMesh&&Fe.batching===!0||G.isBatchedMesh&&Fe.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Fe.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Fe.instancing===!1||!G.isInstancedMesh&&Fe.instancing===!0||G.isSkinnedMesh&&Fe.skinning===!1||!G.isSkinnedMesh&&Fe.skinning===!0||G.isInstancedMesh&&Fe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Fe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Fe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Fe.instancingMorph===!1&&G.morphTexture!==null||Fe.envMap!==qe||z.fog===!0&&Fe.fog!==De||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ee.numPlanes||Fe.numIntersection!==ee.numIntersection)||Fe.vertexAlphas!==Ze||Fe.vertexTangents!==ht||Fe.morphTargets!==He||Fe.morphNormals!==ot||Fe.morphColors!==Rt||Fe.morphTargetsCount!==Zt||Fe.numLightProbeGrids!==pu(v.state.lightProbeGridArray)?mt=!0:(Fe.outputColorSpace!==_e||Fe.toneMapping!==xt)&&(ti=!0):(mt=!0,Fe.__version=z.version);let Qt=Fe.currentProgram;(mt===!0||ti===!0)&&(Qt=ti===!0?Ep(z,N,G,_e,xt):ks(z,N,G),F&&z.isNodeMaterial&&F.onUpdateProgram(z,Qt,Fe));let ha=!1,Fn=!1,Ai=!1,ft=Qt.getUniforms(),jt=Fe.uniforms;if(Y.useProgram(Qt.program)&&(ha=!0,Fn=!0,Ai=!0),z.id!==q&&(q=z.id,Fn=!0),ha||Ae!==P){Y.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ft.setValue(S,"projectionMatrix",P.projectionMatrix),ft.setValue(S,"viewMatrix",P.matrixWorldInverse);let Gt=ft.map.cameraPosition;Gt!==void 0&&Gt.setValue(S,$e.setFromMatrixPosition(P.matrixWorld)),Re.logarithmicDepthBuffer&&ft.setValue(S,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ft.setValue(S,"isOrthographic",P.isOrthographicCamera===!0),Ae!==P&&(Ae=P,Fn=!0,Ai=!0)}if(Fe.needsLights&&(nA.state.sunShadowMap.length>0&&ft.setValue(S,"sunShadowMap",nA.state.sunShadowMap,ce),nA.state.directionalShadowMap.length>0&&ft.setValue(S,"directionalShadowMap",nA.state.directionalShadowMap,ce),nA.state.spotShadowMap.length>0&&ft.setValue(S,"spotShadowMap",nA.state.spotShadowMap,ce),nA.state.pointShadowMap.length>0&&ft.setValue(S,"pointShadowMap",nA.state.pointShadowMap,ce)),G.isSkinnedMesh){ft.setOptional(S,G,"bindMatrix"),ft.setOptional(S,G,"bindMatrixInverse");let St=G.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),ft.setValue(S,"boneTexture",St.boneTexture,ce))}G.isBatchedMesh&&(ft.setOptional(S,G,"batchingTexture"),ft.setValue(S,"batchingTexture",G._matricesTexture,ce),ft.setOptional(S,G,"batchingIdTexture"),ft.setValue(S,"batchingIdTexture",G._indirectTexture,ce),ft.setOptional(S,G,"batchingColorTexture"),G._colorsTexture!==null&&ft.setValue(S,"batchingColorTexture",G._colorsTexture,ce));let UA=W.morphAttributes;if((UA.position!==void 0||UA.normal!==void 0||UA.color!==void 0)&&R.update(G,W,Qt),(Fn||Fe.receiveShadow!==G.receiveShadow)&&(Fe.receiveShadow=G.receiveShadow,ft.setValue(S,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(jt.envMapIntensity.value=N.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=JP()),Fn){if(ft.setValue(S,"toneMappingExposure",T.toneMappingExposure),Fe.needsLights&&Rp(jt,Ai),De&&z.fog===!0&&re.refreshFogUniforms(jt,De),re.refreshMaterialUniforms(jt,z,xe,Ue,v.state.transmissionRenderTarget[P.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let St=x,Gt=0;for(let KA of v.state.lightProbeGridArray)KA.texture!==null&&(St.textures[Gt]=KA.texture,St.min[Gt]=KA.boundingBox.min,St.max[Gt]=KA.boundingBox.max,St.resolution[Gt]=KA.resolution,St.intensity[Gt]=KA.intensity,Gt++);for(let KA in St)St[KA].length=Gt;jt.probesSH.value=St.textures,jt.probesMin.value=St.min,jt.probesMax.value=St.max,jt.probesResolution.value=St.resolution,jt.probesIntensity.value=St.intensity}_s.upload(S,mu(Fe),jt,ce)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(_s.upload(S,mu(Fe),jt,ce),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ft.setValue(S,"center",G.center),ft.setValue(S,"modelViewMatrix",G.modelViewMatrix),ft.setValue(S,"normalMatrix",G.normalMatrix),ft.setValue(S,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let St=z.uniformsGroups;for(let Gt=0,KA=St.length;Gt<KA;Gt++){let bu=St[Gt];ye.update(bu,Qt),ye.bind(bu,Qt)}}return Qt}function Rp(P,N){P.ambientLightColor.needsUpdate=N,P.sunLights.needsUpdate=N,P.sunLightShadows.needsUpdate=N,P.directionalLights.needsUpdate=N,P.directionalLightShadows.needsUpdate=N,P.pointLights.needsUpdate=N,P.pointLightShadows.needsUpdate=N,P.spotLights.needsUpdate=N,P.spotLightShadows.needsUpdate=N,P.rectAreaLights.needsUpdate=N,P.hemisphereLights.needsUpdate=N}function Cp(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(P,N,W){let z=ae.get(P);z.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),ae.get(P.texture).__webglTexture=N,ae.get(P.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,N){let W=ae.get(P);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(P,N=0,W=0){ne=P,j=N,H=W;let z=null,G=!1,De=!1;if(P){let _e=ae.get(P);if(_e.__useDefaultFramebuffer!==void 0){Y.bindFramebuffer(S.FRAMEBUFFER,_e.__webglFramebuffer),be.copy(P.viewport),Te.copy(P.scissor),Ve=P.scissorTest,Y.viewport(be),Y.scissor(Te),Y.setScissorTest(Ve),q=-1;return}else if(_e.__webglFramebuffer===void 0)ce.setupRenderTarget(P);else if(_e.__hasExternalTextures)ce.rebindTextures(P,ae.get(P.texture).__webglTexture,ae.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Ze=P.depthTexture;if(_e.__boundDepthTexture!==Ze){if(Ze!==null&&ae.has(Ze)&&(P.width!==Ze.image.width||P.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(P)}}let Ie=P.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(De=!0);let qe=ae.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(qe[N])?z=qe[N][W]:z=qe[N],G=!0):P.samples>0&&ce.useMultisampledRTT(P)===!1?z=ae.get(P).__webglMultisampledFramebuffer:Array.isArray(qe)?z=qe[W]:z=qe,be.copy(P.viewport),Te.copy(P.scissor),Ve=P.scissorTest}else be.copy(Xe).multiplyScalar(xe).round(),Te.copy(tt).multiplyScalar(xe).round(),Ve=lt;if(W!==0&&(z=L),Y.bindFramebuffer(S.FRAMEBUFFER,z)&&Y.drawBuffers(P,z),Y.viewport(be),Y.scissor(Te),Y.setScissorTest(Ve),G){let _e=ae.get(P.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+N,_e.__webglTexture,W)}else if(De){let _e=N;for(let Ie=0;Ie<P.textures.length;Ie++){let qe=ae.get(P.textures[Ie]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+Ie,qe.__webglTexture,W,_e)}}else if(P!==null&&W!==0){let _e=ae.get(P.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,_e.__webglTexture,W)}q=-1};function wu(P){let N=ae.get(P);return(N.__readFormat!==P.format||N.__readType!==P.type)&&(N.__readFormat=P.format,N.__readType=P.type,N.__formatReadable=Re.textureFormatReadable(P.format),N.__typeReadable=Re.textureTypeReadable(P.type)),N}this.readRenderTargetPixels=function(P,N,W,z,G,De,Oe,_e=0){if(!(P&&P.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=ae.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ie=Ie[Oe]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let qe=Y.getBoundFramebuffer(S.READ_FRAMEBUFFER);Y.bindFramebuffer(S.READ_FRAMEBUFFER,Ie);try{let Ze=P.textures[_e],ht=Ze.format,He=Ze.type;P.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+_e);let ot=wu(Ze);if(ot.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=P.width-z&&W>=0&&W<=P.height-G&&S.readPixels(N,W,z,G,ge.convert(ht),ge.convert(He),De)}finally{Y.bindFramebuffer(S.READ_FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(P,N,W,z,G,De,Oe,_e=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=ae.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ie=Ie[Oe]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(N>=0&&N<=P.width-z&&W>=0&&W<=P.height-G){let qe=Y.getBoundFramebuffer(S.READ_FRAMEBUFFER);Y.bindFramebuffer(S.READ_FRAMEBUFFER,Ie);let Ze=P.textures[_e],ht=Ze.format,He=Ze.type;P.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+_e);let ot=wu(Ze);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,Rt),S.bufferData(S.PIXEL_PACK_BUFFER,De.byteLength,S.STREAM_READ),S.readPixels(N,W,z,G,ge.convert(ht),ge.convert(He),0),S.bindBuffer(S.PIXEL_PACK_BUFFER,null),Y.bindFramebuffer(S.READ_FRAMEBUFFER,qe);let xt=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await td(S,xt,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,Rt),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,De),S.bindBuffer(S.PIXEL_PACK_BUFFER,null),S.deleteBuffer(Rt),S.deleteSync(xt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,N=null,W=0){let z=Math.pow(2,-W),G=Math.floor(P.image.width*z),De=Math.floor(P.image.height*z),Oe=N!==null?N.x:0,_e=N!==null?N.y:0;ce.setTexture2D(P,0),Y.activeTexture(S.TEXTURE0),S.copyTexSubImage2D(S.TEXTURE_2D,W,0,0,Oe,_e,G,De),Y.unbindTexture()},this.copyTextureToTexture=function(P,N,W=null,z=null,G=0,De=0){let Oe,_e,Ie,qe,Ze,ht,He,ot,Rt,xt=P.isCompressedTexture?P.mipmaps[De]:P.image;if(W!==null)Oe=W.max.x-W.min.x,_e=W.max.y-W.min.y,Ie=W.isBox3?W.max.z-W.min.z:1,qe=W.min.x,Ze=W.min.y,ht=W.isBox3?W.min.z:0;else{let ft=Math.pow(2,-G);Oe=Math.floor(P.width*ft),_e=Math.floor(P.height*ft),P.isDataArrayTexture?Ie=xt.depth:P.isData3DTexture?Ie=Math.floor(xt.depth*ft):Ie=1,qe=0,Ze=0,ht=0}z!==null?(He=z.x,ot=z.y,Rt=z.z):(He=0,ot=0,Rt=0);let bt=ge.convert(N.format),Zt=ge.convert(N.type),Fe;N.isData3DTexture?(ce.setTexture3D(N,0),Fe=S.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(ce.setTexture2DArray(N,0),Fe=S.TEXTURE_2D_ARRAY):(ce.setTexture2D(N,0),Fe=S.TEXTURE_2D),Y.activeTexture(S.TEXTURE0),Y.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,N.flipY),Y.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),Y.pixelStorei(S.UNPACK_ALIGNMENT,N.unpackAlignment);let nA=Y.getParameter(S.UNPACK_ROW_LENGTH),mt=Y.getParameter(S.UNPACK_IMAGE_HEIGHT),ti=Y.getParameter(S.UNPACK_SKIP_PIXELS),Qt=Y.getParameter(S.UNPACK_SKIP_ROWS),ha=Y.getParameter(S.UNPACK_SKIP_IMAGES);Y.pixelStorei(S.UNPACK_ROW_LENGTH,xt.width),Y.pixelStorei(S.UNPACK_IMAGE_HEIGHT,xt.height),Y.pixelStorei(S.UNPACK_SKIP_PIXELS,qe),Y.pixelStorei(S.UNPACK_SKIP_ROWS,Ze),Y.pixelStorei(S.UNPACK_SKIP_IMAGES,ht);let Fn=P.isDataArrayTexture||P.isData3DTexture,Ai=N.isDataArrayTexture||N.isData3DTexture;if(P.isDepthTexture){let ft=ae.get(P),jt=ae.get(N),UA=ae.get(ft.__renderTarget),St=ae.get(jt.__renderTarget);Y.bindFramebuffer(S.READ_FRAMEBUFFER,UA.__webglFramebuffer),Y.bindFramebuffer(S.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Gt=0;Gt<Ie;Gt++)Fn&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ae.get(P).__webglTexture,G,ht+Gt),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ae.get(N).__webglTexture,De,Rt+Gt)),S.blitFramebuffer(qe,Ze,qe+Oe,Ze+_e,He,ot,He+Oe,ot+_e,S.DEPTH_BUFFER_BIT,S.NEAREST);Y.bindFramebuffer(S.READ_FRAMEBUFFER,null),Y.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(G!==0||P.isRenderTargetTexture||ae.has(P)){let ft=ae.get(P),jt=ae.get(N);Y.bindFramebuffer(S.READ_FRAMEBUFFER,U),Y.bindFramebuffer(S.DRAW_FRAMEBUFFER,V);for(let UA=0;UA<Ie;UA++)Fn?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ft.__webglTexture,G,ht+UA):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,ft.__webglTexture,G),Ai?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,jt.__webglTexture,De,Rt+UA):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,jt.__webglTexture,De),G!==0?S.blitFramebuffer(qe,Ze,qe+Oe,Ze+_e,He,ot,He+Oe,ot+_e,S.COLOR_BUFFER_BIT,S.NEAREST):Ai?S.copyTexSubImage3D(Fe,De,He,ot,Rt+UA,qe,Ze,Oe,_e):S.copyTexSubImage2D(Fe,De,He,ot,qe,Ze,Oe,_e);Y.bindFramebuffer(S.READ_FRAMEBUFFER,null),Y.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else Ai?P.isDataTexture||P.isData3DTexture?S.texSubImage3D(Fe,De,He,ot,Rt,Oe,_e,Ie,bt,Zt,xt.data):N.isCompressedArrayTexture?S.compressedTexSubImage3D(Fe,De,He,ot,Rt,xt.width,xt.height,Ie,bt,xt.data):S.texSubImage3D(Fe,De,He,ot,Rt,Oe,_e,Ie,bt,Zt,xt):P.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,De,He,ot,Oe,_e,bt,Zt,xt.data):P.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,De,He,ot,xt.width,xt.height,bt,xt.data):S.texSubImage2D(S.TEXTURE_2D,De,He,ot,Oe,_e,bt,Zt,xt);Y.pixelStorei(S.UNPACK_ROW_LENGTH,nA),Y.pixelStorei(S.UNPACK_IMAGE_HEIGHT,mt),Y.pixelStorei(S.UNPACK_SKIP_PIXELS,ti),Y.pixelStorei(S.UNPACK_SKIP_ROWS,Qt),Y.pixelStorei(S.UNPACK_SKIP_IMAGES,ha),De===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&S.generateMipmap(Fe),Y.unbindTexture()},this.initRenderTarget=function(P){ae.get(P).__webglFramebuffer===void 0&&ce.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ce.setTextureCube(P,0):P.isData3DTexture?ce.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ce.setTexture2DArray(P,0):ce.setTexture2D(P,0),Y.unbindTexture()},this.resetState=function(){j=0,H=0,ne=null,Y.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return TA}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};function qd(n,e=!1){let t=n[0].index!==null,A=new Set(Object.keys(n[0].attributes)),i=new Set(Object.keys(n[0].morphAttributes)),s={},r={},a=n[0].morphTargetsRelative,o=new vt;o.morphTargetsRelative=a;let c=0;for(let l=0;l<n.length;++l){let h=n[l],u=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!A.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),u++}if(u!==A.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[d].length!==n[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.morphAttributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of morph attributes."),null;if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,d,l),c+=d}}if(t){let l=0,h=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let d=0;d<f.count;++d)h.push(f.getX(d)+l);l+=n[u].attributes.position.count}o.setIndex(h)}for(let l in s){let h=Wd(s[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;o.setAttribute(l,h)}for(let l in r){let h=r[l][0].length;if(h!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[l]=[];for(let u=0;u<h;++u){let f=[];for(let b=0;b<r[l].length;++b)f.push(r[l][b][u]);let d=Wd(f);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;o.morphAttributes[l].push(d)}}}return o}function Wd(n){let e,t,A,i=-1,s=0;for(let c=0;c<n.length;++c){let l=n[c];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(A===void 0&&(A=l.normalized),A!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=l.isInterleavedBufferAttribute?tA:l.gpuType;if(i===-1&&(i=h),i!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=l.count*t}let r=new e(s),a=new Ct(r,t,A),o=0;for(let c=0;c<n.length;++c){let l=n[c];if(l.isInterleavedBufferAttribute){let h=o/t;for(let u=0,f=l.count;u<f;u++)for(let d=0;d<t;d++){let b=l.getComponent(u,d);a.setComponent(u+h,d,b)}}else r.set(l.array,o);o+=l.count*t}return i!==void 0&&(a.gpuType=i),a}var ZP=new Float64Array(1),Pv=new Int32Array(ZP.buffer);function bh(n,e){if(e===Kl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ds||e===Kr){let t=n.getIndex();if(t===null){let s=[],r=n.getAttribute("position");if(r!==void 0){for(let a=0;a<r.count;a++)s.push(a);n.setIndex(s),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let A=t.count-2,i=[];if(e===Ds)for(let s=1;s<=A;s++)i.push(t.getX(0)),i.push(t.getX(s)),i.push(t.getX(s+1));else for(let s=0;s<A;s++)s%2===0?(i.push(t.getX(s)),i.push(t.getX(s+1)),i.push(t.getX(s+2))):(i.push(t.getX(s+2)),i.push(t.getX(s+1)),i.push(t.getX(s)));return i.length/3!==A&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(i),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function Xd(n){let e=new Map,t=new Map,A=n.clone();return jd(n,A,function(i,s){e.set(s,i),t.set(i,s)}),A.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,r=e.get(i),a=r.skeleton.bones;s.skeleton=r.skeleton.clone(),s.bindMatrix.copy(r.bindMatrix),s.skeleton.bones=a.map(function(o){return t.get(o)}),s.bind(s.skeleton,s.bindMatrix)}),A}function jd(n,e,t){t(n,e);for(let A=0;A<n.children.length;A++)jd(n.children[A],e.children[A],t)}var bc=class extends sn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new yh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new Pc(t,at.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Pc(t,at.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Hh(t)})}load(e,t,A,i){let s=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let c=Rn.extractUrlBase(e);r=Rn.resolveURL(c,this.path)}else r=Rn.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},o=new ds(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{s.parse(c,r,function(l){t(l),s.manager.itemEnd(e)},a)}catch(l){a(l)}},A,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,A,i){let s,r={},a={},o=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===Qd){try{r[at.KHR_BINARY_GLTF]=new zh(e)}catch(h){i&&i(h);return}s=JSON.parse(r[at.KHR_BINARY_GLTF].content)}else s=JSON.parse(o.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Kh(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let l=0;l<this.pluginCallbacks.length;l++){let h=this.pluginCallbacks[l](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,r[h.name]=!0}if(s.extensionsUsed)for(let l=0;l<s.extensionsUsed.length;++l){let h=s.extensionsUsed[l],u=s.extensionsRequired||[];switch(h){case at.KHR_MATERIALS_UNLIT:r[h]=new vh;break;case at.KHR_DRACO_MESH_COMPRESSION:r[h]=new Gh(s,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:r[h]=new Vh;break;case at.KHR_MESH_QUANTIZATION:r[h]=new Wh;break;default:u.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(A,i)}parseAsync(e,t){let A=this;return new Promise(function(i,s){A.parse(e,t,i,s)})}};function QP(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Tt(n,e,t){let A=n.json.materials[e];return A.extensions&&A.extensions[t]?A.extensions[t]:null}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},_h=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let A=0,i=t.length;A<i;A++){let s=t[A];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,A="light:"+e,i=t.cache.get(A);if(i)return i;let s=t.json,o=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,l=new Ce(16777215);o.color!==void 0&&l.setRGB(o.color[0],o.color[1],o.color[2],sA);let h=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new Tr(l),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Er(l),c.distance=h;break;case"spot":c=new Sr(l),c.distance=h,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return c.position.set(0,0,0),hn(c,o),o.intensity!==void 0&&(c.intensity=o.intensity),c.name=t.createUniqueName(o.name||"light_"+e),i=Promise.resolve(c),t.cache.add(A,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,A=this.parser,s=A.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(o){return A._getNodeRef(t.cache,a,o)})}},vh=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return Wt}extendParams(e,t,A){let i=[];e.color=new Ce(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],sA),e.opacity=r[3]}s.baseColorTexture!==void 0&&i.push(A.assignTexture(e,"map",s.baseColorTexture,Dt))}return Promise.all(i)}},Mh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let A=Tt(this.parser,e,this.name);return A===null||A.emissiveStrength!==void 0&&(t.emissiveIntensity=A.emissiveStrength),Promise.resolve()}},yh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?oA:null}extendMaterialParams(e,t){let A=Tt(this.parser,e,this.name);if(A===null)return Promise.resolve();let i=[];if(A.clearcoatFactor!==void 0&&(t.clearcoat=A.clearcoatFactor),A.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",A.clearcoatTexture)),A.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=A.clearcoatRoughnessFactor),A.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",A.clearcoatRoughnessTexture)),A.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",A.clearcoatNormalTexture)),A.clearcoatNormalTexture.scale!==void 0)){let s=A.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new oe(s,s)}return Promise.all(i)}},Sh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?oA:null}extendMaterialParams(e,t){let A=Tt(this.parser,e,this.name);if(A===null)return Promise.resolve();let i=[];return t.diffuseRoughness=A.diffuseRoughnessFactor!==void 0?A.diffuseRoughnessFactor:0,A.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",A.diffuseRoughnessTexture)),Promise.all(i)}},Eh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?oA:null}extendMaterialParams(e,t){let A=Tt(this.parser,e,this.name);return A===null||(t.dispersion=A.dispersion!==void 0?A.dispersion:0),Promise.resolve()}},Th=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?oA:null}extendMaterialParams(e,t){let A=Tt(this.parser,e,this.name);if(A===null)return Promise.resolve();let i=[];return A.iridescenceFactor!==void 0&&(t.iridescence=A.iridescenceFactor),A.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",A.iridescenceTexture)),A.iridescenceIor!==void 0&&(t.iridescenceIOR=A.iridescenceIor),A.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=A.iridescenceThicknessMinimum),A.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=A.iridescenceThicknessMaximum),A.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",A.iridescenceThicknessTexture)),Promise.all(i)}},Rh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?oA:null}extendMaterialParams(e,t){let A=Tt(this.parser,e,this.name);if(A===null)return Promise.resolve();let i=[];if(t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1,A.sheenColorFactor!==void 0){let s=A.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],sA)}return A.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=A.sheenRoughnessFactor),A.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",A.sheenColorTexture,Dt)),A.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",A.sheenRoughnessTexture)),Promise.all(i)}},Ch=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?oA:null}extendMaterialParams(e,t){let A=Tt(this.parser,e,this.name);if(A===null)return Promise.resolve();let i=[];return A.transmissionFactor!==void 0&&(t.transmission=A.transmissionFactor),A.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",A.transmissionTexture)),Promise.all(i)}},Ih=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?oA:null}extendMaterialParams(e,t){let A=Tt(this.parser,e,this.name);if(A===null)return Promise.resolve();let i=[];t.thickness=A.thicknessFactor!==void 0?A.thicknessFactor:0,A.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",A.thicknessTexture)),t.attenuationDistance=A.attenuationDistance||1/0;let s=A.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(s[0],s[1],s[2],sA),Promise.all(i)}},Lh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?oA:null}extendMaterialParams(e,t){let A=Tt(this.parser,e,this.name);return A===null||(t.ior=A.ior!==void 0?A.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Nh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?oA:null}extendMaterialParams(e,t){let A=Tt(this.parser,e,this.name);if(A===null)return Promise.resolve();let i=[];t.specularIntensity=A.specularFactor!==void 0?A.specularFactor:1,A.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",A.specularTexture));let s=A.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(s[0],s[1],s[2],sA),A.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",A.specularColorTexture,Dt)),Promise.all(i)}},Bh=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?oA:null}extendMaterialParams(e,t){let A=Tt(this.parser,e,this.name);if(A===null)return Promise.resolve();let i=[];return t.bumpScale=A.bumpFactor!==void 0?A.bumpFactor:1,A.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",A.bumpTexture)),Promise.all(i)}},Oh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?oA:null}extendMaterialParams(e,t){let A=Tt(this.parser,e,this.name);if(A===null)return Promise.resolve();let i=[];return A.anisotropyStrength!==void 0&&(t.anisotropy=A.anisotropyStrength),A.anisotropyRotation!==void 0&&(t.anisotropyRotation=A.anisotropyRotation),A.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",A.anisotropyTexture)),Promise.all(i)}},Fh=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,A=t.json,i=A.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(A.extensionsRequired&&A.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}},Uh=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,A=this.parser,i=A.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],a=i.images[r.source],o=A.textureLoader;if(a.uri){let c=A.options.manager.getHandler(a.uri);c!==null&&(o=c)}return A.loadTextureImage(e,r.source,o)}},kh=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,A=this.parser,i=A.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],a=i.images[r.source],o=A.textureLoader;if(a.uri){let c=A.options.manager.getHandler(a.uri);c!==null&&(o=c)}return A.loadTextureImage(e,r.source,o)}},Pc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,A=t.bufferViews[e];if(A.extensions&&A.extensions[this.name]){let i=A.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let o=i.byteOffset||0,c=i.byteLength||0,l=i.count,h=i.byteStride,u=new Uint8Array(a,o,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(l,h,u,i.mode,i.filter).then(function(f){return f.buffer}):r.ready.then(function(){let f=new ArrayBuffer(l*h);return r.decodeGltfBuffer(new Uint8Array(f),l,h,u,i.mode,i.filter),f})})}else return null}},Hh=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,A=t.nodes[e];if(!A.extensions||!A.extensions[this.name]||A.mesh===void 0)return null;let i=t.meshes[A.mesh];for(let c of i.primitives)if(c.mode!==LA.TRIANGLES&&c.mode!==LA.TRIANGLE_STRIP&&c.mode!==LA.TRIANGLE_FAN&&c.mode!==void 0)return null;let r=A.extensions[this.name].attributes,a=[],o={};for(let c in r)a.push(this.parser.getDependency("accessor",r[c]).then(l=>(o[c]=l,o[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let l=c.pop(),h=l.isGroup?l.children:[l],u=c[0].count,f=[];for(let d of h){let b=new Je,m=new I,p=new _A,D=new I(1,1,1),M=new fi(d.geometry,d.material,u);for(let E=0;E<u;E++)o.TRANSLATION&&m.fromBufferAttribute(o.TRANSLATION,E),o.ROTATION&&p.fromBufferAttribute(o.ROTATION,E),o.SCALE&&D.fromBufferAttribute(o.SCALE,E),M.setMatrixAt(E,b.compose(m,p,D));let x=null;for(let E in o)if(E==="_COLOR_0"){let v=o[E];M.instanceColor=new Pn(v.array,v.itemSize,v.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(x===null){let g=M.geometry;x=new vt,x.name=g.name;for(let _ in g.attributes)x.setAttribute(_,g.attributes[_]);for(let _ in g.morphAttributes)x.morphAttributes[_]=g.morphAttributes[_];g.index!==null&&x.setIndex(g.index),x.morphTargetsRelative=g.morphTargetsRelative;for(let _ of g.groups)x.addGroup(_.start,_.count,_.materialIndex);g.boundingBox!==null&&(x.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(x.boundingSphere=g.boundingSphere.clone()),x.drawRange.start=g.drawRange.start,x.drawRange.count=g.drawRange.count,x.userData=Object.assign({},g.userData),M.geometry=x}let v=o[E];x.setAttribute(E,new Pn(v.array,v.itemSize,v.normalized))}Lt.prototype.copy.call(M,d),this.parser.assignFinalMaterial(M),f.push(M)}return l.isGroup?(l.clear(),l.add(...f),l):f[0]}))}},Qd="glTF",$r=12,Kd={JSON:1313821514,BIN:5130562},zh=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,$r),A=new TextDecoder;if(this.header={magic:A.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Qd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-$r,s=new DataView(e,$r),r=0;for(;r<i;){let a=s.getUint32(r,!0);r+=4;let o=s.getUint32(r,!0);if(r+=4,o===Kd.JSON){let c=new Uint8Array(e,$r+r,a);this.content=A.decode(c)}else if(o===Kd.BIN){let c=$r+r;this.body=e.slice(c,c+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Gh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let A=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},o={},c={};for(let l in r){let h=Xh[l]||l.toLowerCase();a[h]=r[l]}for(let l in e.attributes){let h=Xh[l]||l.toLowerCase();if(r[l]!==void 0){let u=A.accessors[e.attributes[l]],f=Ss[u.componentType];c[h]=f.name,o[h]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(l){return new Promise(function(h,u){i.decodeDracoFile(l,function(f){for(let d in f.attributes){let b=f.attributes[d],m=o[d];m!==void 0&&(b.normalized=m)}h(f)},a,c,sA,u)})})}},Vh=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let A=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*A,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*A,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Wh=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},xc=class extends nn{constructor(e,t,A,i){super(e,t,A,i)}copySampleValue_(e){let t=this.resultBuffer,A=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let r=0;r!==i;r++)t[r]=A[s+r];return t}interpolate_(e,t,A,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=a*2,c=a*3,l=i-t,h=(A-t)/l,u=h*h,f=u*h,d=e*c,b=d-c,m=-2*f+3*u,p=f-u,D=1-m,M=p-u+h;for(let x=0;x!==a;x++){let E=r[b+x+a],v=r[b+x+o]*l,g=r[d+x+a],_=r[d+x]*l;s[x]=D*E+M*v+m*g+p*_}return s}},$P=new _A,qh=class extends xc{interpolate_(e,t,A,i){let s=super.interpolate_(e,t,A,i);return $P.fromArray(s).normalize().toArray(s),s}},LA={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ss={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Yd={9728:_t,9729:Vt,9984:Ps,9985:Mo,9986:zr,9987:mA},Jd={33071:fA,33648:Zi,10497:QA},Ph={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ex={CUBICSPLINE:void 0,LINEAR:li,STEP:ci},xh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function tx(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new An({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:rn})),n.DefaultMaterial}function vi(n,e,t){for(let A in t.extensions)n[A]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[A]=t.extensions[A])}function hn(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ax(n,e,t){let A=!1,i=!1,s=!1;for(let c=0,l=e.length;c<l;c++){let h=e[c];if(h.POSITION!==void 0&&(A=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(s=!0),A&&i&&s)break}if(!A&&!i&&!s)return Promise.resolve(n);let r=[],a=[],o=[];for(let c=0,l=e.length;c<l;c++){let h=e[c];if(A){let u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;r.push(u)}if(i){let u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(u)}if(s){let u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;o.push(u)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(o)]).then(function(c){let l=c[0],h=c[1],u=c[2];return A&&(n.morphAttributes.position=l),i&&(n.morphAttributes.normal=h),s&&(n.morphAttributes.color=u),n.morphTargetsRelative=!0,n})}function nx(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,A=e.weights.length;t<A;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let A=0,i=t.length;A<i;A++)n.morphTargetDictionary[t[A]]=A}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ix(n){let e,t=n.extensions&&n.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Dh(t.attributes):e=n.indices+":"+Dh(n.attributes)+":"+n.mode,n.targets!==void 0)for(let A=0,i=n.targets.length;A<i;A++)e+=":"+Dh(n.targets[A]);return e}function Dh(n){let e="",t=Object.keys(n).sort();for(let A=0,i=t.length;A<i;A++)e+=t[A]+":"+n[t[A]]+";";return e}function jh(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function sx(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var rx=new Je,Kh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new QP,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let A=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;A=/^((?!chrome|android).)*safari/i.test(a)===!0;let o=a.match(/Version\/(\d+)/);i=A&&o?parseInt(o[1],10):-1,s=a.indexOf("Firefox")>-1,r=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||A&&i<17||s&&r<98?(this.textureLoader=new wi(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Rr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ds(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let A=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([A.getDependencies("scene"),A.getDependencies("animation"),A.getDependencies("camera")])}).then(function(r){let a={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:A,userData:{}};return vi(s,a,i),hn(a,i),Promise.all(A._invokeAll(function(o){return o.afterRoot&&o.afterRoot(a)})).then(function(){for(let o of a.scenes)o.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],A=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i].joints;for(let a=0,o=r.length;a<o;a++)e[r[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(A[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,A){if(e.refs[t]<=1)return A;let i=A.clone(),s=(r,a)=>{let o=this.associations.get(r);o!=null&&this.associations.set(a,o);for(let[c,l]of r.children.entries())s(l,a.children[c])};return s(A,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let A=0;A<t.length;A++){let i=e(t[A]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let A=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&A.push(s)}return A}getDependency(e,t){let A=e+":"+t,i=this.cache.get(A);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(A,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let A=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,r){return A.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],A=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,r){A.load(Rn.resolveURL(t.uri,i.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(A){let i=t.byteLength||0,s=t.byteOffset||0;return A.slice(s,s+i)})}loadAccessor(e){let t=this,A=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let r=Ph[i.type],a=Ss[i.componentType],o=i.normalized===!0,c=new a(i.count*r);return Promise.resolve(new Ct(c,r,o))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(r){let a=r[0],o=Ph[i.type],c=Ss[i.componentType],l=c.BYTES_PER_ELEMENT,h=l*o,u=i.byteOffset||0,f=i.bufferView!==void 0?A.bufferViews[i.bufferView].byteStride:void 0,d=i.normalized===!0,b,m;if(f&&f!==h){let p=Math.floor(u/f),D="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,M=t.cache.get(D);M||(b=new c(a,p*f,i.count*f/l),M=new ui(b,f/l),t.cache.add(D,M)),m=new Vn(M,o,u%f/l,d)}else a===null?b=new c(i.count*o):b=new c(a,u,i.count*o),m=new Ct(b,o,d);if(i.sparse!==void 0){let p=Ph.SCALAR,D=Ss[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,E=new D(r[1],M,i.sparse.count*p),v=new c(r[2],x,i.sparse.count*o);a!==null&&(m=new Ct(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let g=0,_=E.length;g<_;g++){let O=E[g];if(m.setX(O,v[g*o]),o>=2&&m.setY(O,v[g*o+1]),o>=3&&m.setZ(O,v[g*o+2]),o>=4&&m.setW(O,v[g*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=d}return m})}loadTexture(e){let t=this.json,A=this.options,s=t.textures[e].source,r=t.images[s],a=this.textureLoader;if(r.uri){let o=A.manager.getHandler(r.uri);o!==null&&(a=o)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,A){let i=this,s=this.json,r=s.textures[e],a=s.images[t],o=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(t,A).then(function(l){l.flipY=!1,l.name=r.name||a.name||"",l.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(l.name=a.uri);let u=(s.samplers||{})[r.sampler]||{};return l.magFilter=Yd[u.magFilter]||Vt,l.minFilter=Yd[u.minFilter]||mA,l.wrapS=Jd[u.wrapS]||QA,l.wrapT=Jd[u.wrapT]||QA,l.generateMipmaps=!l.isCompressedTexture&&l.minFilter!==_t&&l.minFilter!==Vt,i.associations.set(l,{textures:e}),l}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(e,t){let A=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let r=i.images[e],a=self.URL||self.webkitURL,o=r.uri||"",c=!1,l;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)l=A.getDependency("bufferView",r.bufferView).then(function(u){return new Promise(function(f,d){t.parse(u,f,d)})});else{if(r.bufferView!==void 0)o=A.getDependency("bufferView",r.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:r.mimeType});return o=a.createObjectURL(f),o});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");l=Promise.resolve(o).then(function(u){return new Promise(function(f,d){let b=f;t.isImageBitmapLoader===!0&&(b=function(m){let p=new Bt(m);p.needsUpdate=!0,f(p)}),t.load(Rn.resolveURL(u,s.path),b,void 0,d)})})}let h=l.then(function(u){return c===!0&&a.revokeObjectURL(o),hn(u,r),u.userData.mimeType=r.mimeType||sx(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),u});return this.sourceCache[e]=h,h}assignTexture(e,t,A,i){let s=this;return this.getDependency("texture",A.index).then(function(r){if(!r)return null;if(A.texCoord!==void 0&&A.texCoord>0&&(r=r.clone(),r.channel=A.texCoord),s.extensions[at.KHR_TEXTURE_TRANSFORM]){let a=A.extensions!==void 0?A.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let o=s.associations.get(r);r=s.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),s.associations.set(r,o)}}return i!==void 0&&(r.colorSpace=i),e[t]=r,r})}assignFinalMaterial(e){let t=e.geometry,A=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+A.uuid,o=this.cache.get(a);o||(o=new jn,aA.prototype.copy.call(o,A),o.color.copy(A.color),o.map=A.map,o.sizeAttenuation=!1,this.cache.add(a,o)),A=o}else if(e.isLine){let a="LineBasicMaterial:"+A.uuid,o=this.cache.get(a);o||(o=new cs,aA.prototype.copy.call(o,A),o.color.copy(A.color),o.map=A.map,this.cache.add(a,o)),A=o}if(i||s||r){let a="ClonedMaterial:"+A.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let o=this.cache.get(a);o||(o=A.clone(),s&&(o.vertexColors=!0),r&&(o.flatShading=!0),i&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(a,o),this.associations.set(o,this.associations.get(A))),A=o}e.material=A}getMaterialType(){return An}loadMaterial(e){let t=this,A=this.json,i=this.extensions,s=A.materials[e],r,a={},o=s.extensions||{},c=[];if(o[at.KHR_MATERIALS_UNLIT]){let h=i[at.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),c.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new Ce(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let u=h.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],sA),a.opacity=u[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Dt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Kt);let l=s.alphaMode||xh.OPAQUE;if(l===xh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,l===xh.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==Wt&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new oe(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&r!==Wt&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==Wt){let h=s.emissiveFactor;a.emissive=new Ce().setRGB(h[0],h[1],h[2],sA)}return s.emissiveTexture!==void 0&&r!==Wt&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Dt)),Promise.all(c).then(function(){let h=new r(a);return s.name&&(h.name=s.name),hn(h,s),t.associations.set(h,{materials:e}),s.extensions&&vi(i,h,s),h})}createUniqueName(e){let t=Pt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let A=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,A),t+"_"+A}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,A=this.extensions,i=this.primitiveCache;function s(a){return A[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(o){return Zd(o,a,t)})}let r=[];for(let a=0,o=e.length;a<o;a++){let c=e[a],l=ix(c),h=i[l];if(h)r.push(h.promise);else{let u;c.extensions&&c.extensions[at.KHR_DRACO_MESH_COMPRESSION]?u=s(c):u=Zd(new vt,c,t),c.mode===LA.TRIANGLE_STRIP?u=u.then(f=>bh(f,Kr)):c.mode===LA.TRIANGLE_FAN&&(u=u.then(f=>bh(f,Ds))),i[l]={primitive:c,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(e){let t=this,A=this.json,i=this.extensions,s=A.meshes[e],r=s.primitives,a=[];for(let o=0,c=r.length;o<c;o++){let l=r[o].material===void 0?tx(this.cache):this.getDependency("material",r[o].material);a.push(l)}return a.push(t.loadGeometries(r)),Promise.all(a).then(async function(o){let c=o.slice(0,o.length-1),l=o[o.length-1],h=[];for(let f=0,d=l.length;f<d;f++){let b=l[f],m=r[f],p,D=c[f];if(m.mode===LA.TRIANGLES||m.mode===LA.TRIANGLE_STRIP||m.mode===LA.TRIANGLE_FAN||m.mode===void 0){let M=s.isSkinnedMesh===!0,x=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");M&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=M&&x?new cr(b,D):new pt(b,D),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===LA.LINES)p=new hr(b,D);else if(m.mode===LA.LINE_STRIP)p=new di(b,D);else if(m.mode===LA.LINE_LOOP)p=new ur(b,D);else if(m.mode===LA.POINTS)p=new pi(b,D);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&nx(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),hn(p,s),m.extensions&&vi(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,d=h.length;f<d;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return s.extensions&&vi(i,h[0],s),h[0];let u=new kt;s.extensions&&vi(i,u,s),t.associations.set(u,{meshes:e});for(let f=0,d=h.length;f<d;f++)u.add(h[f]);return u})}loadCamera(e){let t,A=this.json.cameras[e],i=A[A.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return A.type==="perspective"?t=new Ut(hc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):A.type==="orthographic"&&(t=new Tn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),A.name&&(t.name=this.createUniqueName(A.name)),hn(t,A),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],A=[];for(let i=0,s=t.joints.length;i<s;i++)A.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?A.push(this.getDependency("accessor",t.inverseBindMatrices)):A.push(null),Promise.all(A).then(function(i){let s=i.pop(),r=i,a=[],o=[];for(let c=0,l=r.length;c<l;c++){let h=r[c];if(h){a.push(h);let u=new Je;s!==null&&u.fromArray(s.array,c*16),o.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new lr(a,o)})}loadAnimation(e){let t=this.json,A=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,r=[],a=[],o=[],c=[],l=[];for(let h=0,u=i.channels.length;h<u;h++){let f=i.channels[h],d=i.samplers[f.sampler],b=f.target,m=b.node,p=i.parameters!==void 0?i.parameters[d.input]:d.input,D=i.parameters!==void 0?i.parameters[d.output]:d.output;b.node!==void 0&&(r.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),o.push(this.getDependency("accessor",D)),c.push(d),l.push(b))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l)]).then(function(h){let u=h[0],f=h[1],d=h[2],b=h[3],m=h[4],p=[];for(let M=0,x=u.length;M<x;M++){let E=u[M],v=f[M],g=d[M],_=b[M],O=m[M];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let T=A._createAnimationTracks(E,v,g,_,O);if(T)for(let C=0;C<T.length;C++)p.push(T[C])}let D=new Mr(s,void 0,p);return hn(D,i),D})}createNodeMesh(e){let t=this.json,A=this,i=t.nodes[e];return i.mesh===void 0?null:A.getDependency("mesh",i.mesh).then(function(s){let r=A._getNodeRef(A.meshCache,i.mesh,s);return i.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let o=0,c=i.weights.length;o<c;o++)a.morphTargetInfluences[o]=i.weights[o]}),r})}loadNode(e){let t=this.json,A=this,i=t.nodes[e],s=A._loadNodeShallow(e),r=[],a=i.children||[];for(let c=0,l=a.length;c<l;c++)r.push(A.getDependency("node",a[c]));let o=i.skin===void 0?Promise.resolve(null):A.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),o]).then(function(c){let l=c[0],h=c[1],u=c[2];u!==null&&l.traverse(function(f){f.isSkinnedMesh&&f.bind(u,rx)});for(let f=0,d=h.length;f<d;f++)l.add(h[f]);if(l.userData.pivot!==void 0&&h.length>0){let f=l.userData.pivot,d=h[0];l.pivot=new I().fromArray(f),l.position.x-=f[0],l.position.y-=f[1],l.position.z-=f[2],d.position.set(0,0,0),delete l.userData.pivot}return l})}_loadNodeShallow(e){let t=this.json,A=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],r=s.name?i.createUniqueName(s.name):"",a=[],o=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return o&&a.push(o),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let l;if(s.isBone===!0?l=new os:c.length>1?l=new kt:c.length===1?l=c[0]:l=new Lt,l!==c[0])for(let h=0,u=c.length;h<u;h++)l.add(c[h]);if(s.name&&(l.userData.name=s.name,l.name=r),hn(l,s),s.extensions&&vi(A,l,s),s.matrix!==void 0){let h=new Je;h.fromArray(s.matrix),l.applyMatrix4(h)}else s.translation!==void 0&&l.position.fromArray(s.translation),s.rotation!==void 0&&l.quaternion.fromArray(s.rotation),s.scale!==void 0&&l.scale.fromArray(s.scale);if(!i.associations.has(l))i.associations.set(l,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let h=i.associations.get(l);i.associations.set(l,{...h})}return i.associations.get(l).nodes=e,l}),this.nodeCache[e]}loadScene(e){let t=this.extensions,A=this.json.scenes[e],i=this,s=new kt;A.name&&(s.name=i.createUniqueName(A.name)),hn(s,A),A.extensions&&vi(t,s,A);let r=A.nodes||[],a=[];for(let o=0,c=r.length;o<c;o++)a.push(i.getDependency("node",r[o]));return Promise.all(a).then(function(o){for(let l=0,h=o.length;l<h;l++){let u=o[l];u.parent!==null?s.add(Xd(u)):s.add(u)}let c=l=>{let h=new Map;for(let[u,f]of i.associations)(u instanceof aA||u instanceof Bt)&&h.set(u,f);return l.traverse(u=>{let f=i.associations.get(u);f!=null&&h.set(u,f)}),h};return i.associations=c(s),s})}_createAnimationTracks(e,t,A,i,s){let r=[],a=e.name?e.name:e.uuid,o=[];function c(f){f.morphTargetInfluences&&o.push(f.name?f.name:f.uuid)}Zn[s.path]===Zn.weights?(c(e),e.isGroup&&e.children.forEach(c)):o.push(a);let l;switch(Zn[s.path]){case Zn.weights:l=yn;break;case Zn.rotation:l=Sn;break;case Zn.translation:case Zn.scale:l=Kn;break;default:A.itemSize===1?l=yn:l=Kn;break}let h=i.interpolation!==void 0?ex[i.interpolation]:li,u=this._getArrayFromAccessor(A);for(let f=0,d=o.length;f<d;f++){let b=new l(o[f]+"."+Zn[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),r.push(b)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let A=jh(t.constructor),i=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)i[s]=t[s]*A;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(A){let i=this instanceof Sn?qh:xc;return new i(this.times,this.values,this.getValueSize()/3,A)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ax(n,e,t){let A=e.attributes,i=new rA;if(A.POSITION!==void 0){let a=t.json.accessors[A.POSITION],o=a.min,c=a.max;if(o!==void 0&&c!==void 0){if(i.set(new I(o[0],o[1],o[2]),new I(c[0],c[1],c[2])),a.normalized){let l=jh(Ss[a.componentType]);i.min.multiplyScalar(l),i.max.multiplyScalar(l)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new I,o=new I;for(let c=0,l=s.length;c<l;c++){let h=s[c];if(h.POSITION!==void 0){let u=t.json.accessors[h.POSITION],f=u.min,d=u.max;if(f!==void 0&&d!==void 0){if(o.setX(Math.max(Math.abs(f[0]),Math.abs(d[0]))),o.setY(Math.max(Math.abs(f[1]),Math.abs(d[1]))),o.setZ(Math.max(Math.abs(f[2]),Math.abs(d[2]))),u.normalized){let b=jh(Ss[u.componentType]);o.multiplyScalar(b)}a.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}n.boundingBox=i;let r=new dA;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,n.boundingSphere=r}function Zd(n,e,t){let A=e.attributes,i=[];function s(r,a){return t.getDependency("accessor",r).then(function(o){n.setAttribute(a,o)})}for(let r in A){let a=Xh[r]||r.toLowerCase();a in n.attributes||i.push(s(A[r],a))}if(e.indices!==void 0&&!n.index){let r=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});i.push(r)}return it.workingColorSpace!==sA&&"COLOR_0"in A&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),hn(n,e),ax(n,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Ax(n,e.targets,t):n})}var $d=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),A=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?a(e):a(n),s,r=WebAssembly.instantiate(i,{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function a(p){for(var D=new Uint8Array(p.length),M=0;M<p.length;++M){var x=p.charCodeAt(M);D[M]=x>96?x-97:x>64?x-39:x+4}for(var E=0,M=0;M<p.length;++M)D[E++]=D[M]<60?A[D[M]]:(D[M]-60)*64+D[++M];return D.buffer.slice(0,E)}function o(p,D,M,x,E,v,g){var _=p.exports.sbrk,O=x+3&-4,T=_(O*E),C=_(v.length),F=new Uint8Array(p.exports.memory.buffer);F.set(v,C);var L=D(T,x,E,C,v.length);if(L==0&&g&&g(T,O,E),M.set(F.subarray(T,T+x*E)),_(T-_(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},l={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],u=0;function f(p){var D={object:new Worker(p),pending:0,requests:{}};return D.object.onmessage=function(M){var x=M.data;D.pending-=x.count,D.requests[x.id][x.action](x.value),delete D.requests[x.id]},D}function d(p){for(var D="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+o.toString()+m.toString(),M=new Blob([D],{type:"text/javascript"}),x=URL.createObjectURL(M),E=h.length;E<p;++E)h[E]=f(x);for(var E=p;E<h.length;++E)h[E].object.postMessage({});h.length=p,URL.revokeObjectURL(x)}function b(p,D,M,x,E){for(var v=h[0],g=1;g<h.length;++g)h[g].pending<v.pending&&(v=h[g]);return new Promise(function(_,O){var T=new Uint8Array(M),C=++u;v.pending+=p,v.requests[C]={resolve:_,reject:O},v.object.postMessage({id:C,count:p,size:D,source:T,mode:x,filter:E},[T.buffer])})}function m(p){var D=p.data;self.ready.then(function(M){if(!D.id)return self.close();try{var x=new Uint8Array(D.count*D.size);o(M,M.exports[D.mode],x,D.count,D.size,D.source,M.exports[D.filter]),self.postMessage({id:D.id,count:D.count,action:"resolve",value:x},[x.buffer])}catch(E){self.postMessage({id:D.id,count:D.count,action:"reject",value:E})}})}return{ready:r,supported:!0,useWorkers:function(p){d(p)},decodeVertexBuffer:function(p,D,M,x,E){o(s,s.exports.meshopt_decodeVertexBuffer,p,D,M,x,s.exports[c[E]])},decodeIndexBuffer:function(p,D,M,x){o(s,s.exports.meshopt_decodeIndexBuffer,p,D,M,x)},decodeIndexSequence:function(p,D,M,x){o(s,s.exports.meshopt_decodeIndexSequence,p,D,M,x)},decodeGltfBuffer:function(p,D,M,x,E,v){o(s,s.exports[l[E]],p,D,M,x,s.exports[c[v]])},decodeGltfBufferAsync:function(p,D,M,x,E){return h.length>0?b(p,D,M,l[x],c[E]):r.then(function(){var v=new Uint8Array(p*D);return o(s,s.exports[l[x]],v,p,D,M,s.exports[c[E]]),v})}}})();var Es={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var MA=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ox=new Tn(-1,1,1,-1,0,1),Yh=class extends vt{constructor(){super(),this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}},cx=new Yh,Qn=class{constructor(e){this._mesh=new pt(cx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ox)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Dc=class extends MA{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Nt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Nn.clone(e.uniforms),this.material=new Nt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Qn(this.material)}render(e,t,A){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=A.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ea=class extends MA{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,A){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(A),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},_c=class extends MA{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var vc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let A=e.getSize(new oe);this._width=A.width,this._height=A.height,t=new It(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ht}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Dc(Es),this.copyPass.material.blending=Cn,this.timer=new Cr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),A=!1;for(let i=0,s=this.passes.length;i<s;i++){let r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,A),r.needsSwap){if(A){let a=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ea!==void 0&&(r instanceof ea?A=!0:r instanceof _c&&(A=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let A=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(A,i),this.renderTarget2.setSize(A,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(A,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Mc=class extends MA{constructor(e,t,A=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=A,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ce}render(e,t,A){let i=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:A),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=i}};var ep={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ce(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ts=class n extends MA{constructor(e,t=1,A,i){super(),this.strength=t,this.radius=A,this.threshold=i,this.resolution=e!==void 0?new oe(e.x,e.y):new oe(256,256),this.clearColor=new Ce(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new It(s,r,{type:Ht,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){let h=new It(s,r,{type:Ht,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+l,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let u=new It(s,r,{type:Ht,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+l,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),r=Math.round(r/2)}let a=ep;this.highPassUniforms=Nn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Nt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new oe(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Nn.clone(Es.uniforms),this.blendMaterial=new Nt({uniforms:this.copyUniforms,vertexShader:Es.vertexShader,fragmentShader:Es.fragmentShader,premultipliedAlpha:!0,blending:an,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ce,this._oldClearAlpha=1,this._basic=new Wt,this._fsQuad=new Qn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let A=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(A,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(A,i),this.renderTargetsVertical[s].setSize(A,i),this.separableBlurMaterials[s].uniforms.invSize.value=new oe(1/A,1/i),A=Math.round(A/2),i=Math.round(i/2)}render(e,t,A,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=A.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=A.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[o].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[o];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(A),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],A=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(A*A))/A);let i=[],s=[];for(let r=1;r<e;r+=2){let a=t[r],o=r+1<e?t[r+1]:0,c=a+o;i.push((r*a+(r+1)*o)/c),s.push(c)}return new Nt({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new oe(.5,.5)},direction:{value:new oe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Nt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Ts.BlurDirectionX=new oe(1,0);Ts.BlurDirectionY=new oe(0,1);var ta={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var yc=class extends MA{constructor(){super(),this.isOutputPass=!0,this.uniforms=Nn.clone(ta.uniforms),this.material=new fs({name:ta.name,uniforms:this.uniforms,vertexShader:ta.vertexShader,fragmentShader:ta.fragmentShader}),this._fsQuad=new Qn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,A){this.uniforms.tDiffuse.value=A.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},it.getTransfer(this._outputColorSpace)===dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Nr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Br?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Or?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Pi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ur?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===kr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Fr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var qA={lobby:{top:7.7,h:8,rooms:[["GRAND LOBBY",0,0,40,20,.892,.727,.536],["LIFT LOBBY",12,20,28,24,.81,.652,.465],["LIFT A",12,24,16,28,.184,.145,.103],["STAIRS",16,24,24,28,.067,.052,.036],["LIFT B",24,24,28,28,.18,.142,.101],["SECURITY",0,20,8,28,.323,.263,.199],["CAFE",32,20,40,28,.262,.21,.155],["LINK",8,20,12,28,.383,.299,.206],["LINK",28,20,32,28,.374,.293,.202],["REAR HALLWAY",0,28,40,32,.65,.504,.341],["MAIL ROOM",0,32,8,40,.338,.275,.206],["STAFF LOUNGE",8,32,16,40,.32,.257,.189],["WC",16,32,20,40,.202,.162,.117],["STORE",20,32,24,40,.282,.223,.158],["KITCHEN",24,32,32,40,.316,.251,.182],["DELIVERIES",32,32,40,40,.393,.318,.238]],fur:[["reception",29.4,16.4,180],["sofa",5.2,8,270],["sofa",11,8,90],["ctable",8.1,8,90],["sofa",29,8,270],["sofa",34.8,8,90],["ctable",31.9,8,90],["planter",1.3,1.3,0],["planter",1.3,18.7,0],["planter",38.7,1.3,0],["planter",38.7,18.7,0],["planter",16.6,1.2,0],["planter",23.4,1.2,0],["console",4,25.6,0],["screen7",4,27.8,180],["shelf",7.58,22.6,90],["shelf",7.58,25.2,90],["bar",36,26.9,180],["cafetable",33.9,22.2,0],["cafetable",38.1,22.2,0],["cafetable",33.9,24.6,0],["cafetable",38.1,24.6,0],["island",4,36.2,90],["shelf",7.58,34.4,90],["shelf",7.58,37,90],["shelf",.45,34.4,270],["shelf",.45,37,270],["sofa",12,38.5,180],["ctable",12,36.7,0],["armchair",9.7,36.7,270],["armchair",14.3,36.7,90],["planter",8.8,39.2,0],["planter",15.2,39.2,0],["sinks",16.48,34.7,270],["stall",16.8,38.9,180],["stall",18,38.9,180],["stall",19.2,38.9,180],["shelf",20.42,35,270],["shelf",20.42,37.6,270],["shelf",23.58,35,90],["shelf",23.58,37.6,90],["kitchen",28,39.35,180],["island",28,36.3,0],["fridge",31.35,34.6,90],["crate",34,37.6,8],["crate",35.5,38.7,0],["crate",37.8,38.2,90],["crate",38.4,36.2,90],["shelf",32.42,35.4,270],["shelf",39.5,34.2,90]],doors:[[20,0,"h",4,"main"],[14,24,"h",1.2,"lift"],[26,24,"h",1.2,"lift"],[20,24,"h",1,"door"],[4,20,"h",1,"door"],[36,20,"h",1,"door"],[4,32,"h",1,"door"],[12,32,"h",1,"door"],[18,32,"h",1,"door"],[22,32,"h",1,"door"],[28,32,"h",1,"door"],[36,32,"h",1,"door"]],walk:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//////////////////////////8DAAAAAAAAwP//////////////////////////D/D/////////////////////////AQAAAAAAAAAAwP////////////////////////8P8AD+//////////////////////8A8P///////w8A//////////////////////8/AA9wAPj//////////////////////wDg////////BwD//////////////////////x8ADjAA+P//////////////////////AOD///////8HAP//////////////////////DwAMMAD4//////////////////////8A4P///////wcA//////////////////////8PAAwwAPj//////////////////////wDg////////BwD//////////////////////w8ADDAA+P//////////////////////AOD///////8HAP//////////////////////DwAMMAD4//////////////////////8A4P///////wcA//////////////////////8PAAwwAPj//////////////////////wDg////////BwD//////////////////////w8ADDAA+P//////////////////////AOD///////8HAP//////////////////////DwAMMAD4//////////////////////8A4P///////wcA//////////////////////8PAAwwAPj//////////////////////wDw////////BwD//////////////////////w8ADHAA+P//////////////////////APD///////8PAP//////////////////////HwAMcAD4//////////////////////////////////////////////////////////8fAA7w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D//////////w/w//////////8P8P//////////D/D//////////w/w//////////8P8P//////////B+D//////////wfg//////////8H4P//////////B+D//////////w/w//////////8DwP//////////A8D//////////wPA//////////8DwP//////////D/D//////////wGA//////////8BgP//////////AYD//////////wGA//////////8P8P//////////AAD//////////wAA//////////8AAP//////////AAD//////////w/w//////////8AAP//////////AAD//////////wAA//////////8AAP//////////D/D//////////wAA//////////8AAP//////////AAD//////////wAA//////////8P8P//////////AAD//////////wAA//////////8AAP//////////AAD//////////w/w//////////8AAP//////////AAD//////////wAA//////////8AAP//////////D/D//////////wAA//////////8AAP//////////AAD//////////wAA//////////8P8P//////////AAD//////////wAA//////////8AAP//////////AAD//////////w/w//////////8AAP//////////AAD//////////wAA//////////8AAP//////////D/D//////////wGA//////////8BgP//////////AYD//////////wGA//////////8P8P//////////A8D//////////wPA//////////8DwP//////////A8D//////////w/w//////////8H4P//////////B+D//////////wfg//////////8H4P//////////D/D//////////w/w//////////8P8P//////////D/D//////////w/w//////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P////9/AP7//////wH4//////////////////////////8fgP//////fwD+/////w/w/////z8A/P//////APD//////////////////////////w8A//////8/APz/////D/D/////HwD4/////38A4P//////////////////////////BwD+/////x8A+P////8P8P////8fAPj/////fwDg//////////////////////////8HAP7/////HwD4/////w/w/////x8A+P8f4P9/AOD//////////////////////////wcA/v8H+P8fAPj/////D/D/////HwD4/weA/38A4P//////////////////////////BwD+/wHg/x8A+P////8P8P////8fAPj/B4D/fwDg//////////////////////////8HAP7/AeD/HwD4/////w/w/////x8A+P8HgP9/AOD//////////////////////////wcA/v8B4P8fAPj/////D/D/////HwD4/weA/38A4P//////////////////////////BwD+/wHg/x8A+P////8P8P////8fAPj/B4D/fwDg//////////////////////////8HAP7/AeD/HwD4/////w/w/////x8A+P8HgP9/AOD//////////////////////////wcA/v8B4P8fAPj/////D/D/////HwD4/weA/38A4P//////////////////////////BwD+/wHg/x8A+P////8P8P////8fAPj/B4D/fwDg//////////////////////////8HAP7/AeD/HwD4/////w/w/////x8A+P8HgP9/AOD//////////////////////////wcA/v8B4P8fAPj/////D/D/////HwD4/weA/38A4P//////////////////////////BwD+/wHg/x8A+P////8P8P////8fAPj/B4D/fwDg//////////////////////////8HAP7/AeD/HwD4/////w/w/////x8A+P8HgP9/AOD//////////////////////////wcA/v8B4P8fAPj/////D/D/////HwD4/weA/38A4P//////////////////////////BwD+/wHg/x8A+P////8P8P////8fAPj/B4D/fwDg//////////////////////////8HAP7/AeD/HwD4/////w/w/////x8A+P8HgP9/AOD//////////////////////////wcA/v8B4P8fAPj/////D/D/////HwD4/weA/38A4P//////////////////////////BwD+/wHg/x8A+P////8P8P////8fAPj/B4D/fwDg//////////////////////////8HAP7/AeD/HwD4/////w/w/////x8A+P8HgP9/AOD//////////////////////////wcA/v8B4P8fAPj/////D/D/////HwD4/////38A4P//////////////////////////BwD+/////x8A+P////8P8P////8fAPj/////fwDg//////////////////////////8HAP7/////HwD4/////w/w/////x8A+P////9/AOD//////////////////////////wcA/v////8fAPj/////D/D/////PwD8//////8A8P//////////////////////////DwD//////z8A/P////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w//////////8P8P//////////D/D//////////w/w//////////8P8P//////////D/D//////////wfg//////////8H4P//////////B+D//////////wfg//////////8P8P//////////A8D//////////wPA//////////8DwP//////////A8D//////////w/w//////////8BgP//////////AYD//////////wGA//////////8BgP//////////D/D//////////wAA//////////8AAP//////////AAD//////////wAA//////////8P8P//////////AAD//////////wAA//////////8AAP//////////AAD//////////w/w//////////8AAP//////////AAD//////////wAA//////////8AAP//////////D/D//////////wAA//////////8AAP//////////AAD//////////wAA//////////8P8P//////////AAD//////////wAA//////////8AAP//////////AAD//////////w/w//////////8AAP//////////AAD//////////wAA//////////8AAP//////////D/D//////////wAA//////////8AAP//////////AAD//////////wAA//////////8P8P//////////AAD//////////wAA//////////8AAP//////////AAD//////////w/w//////////8BgP//////////AYD//////////wGA//////////8BgP//////////D/D//////////wPA//////////8DwP//////////A8D//////////wPA//////////8P8P//////////B+D//////////wfg//////////8H4P//////////B+D//////////w/w//////////8P8P//////////D/D//////////w/w//////////8P8P//////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w//////////////////////////////////////////8PAAAAAAAA////////////D/D//////////////////////////////////////////wMAAAAAAAD8//////////8P8P//////////////////////////////////////////AwAAAAAAAPz//////////w/w//////////////////////////////////////////8DAAAAAAAA/P//////////D/D//////////////////////////////////////////wMAAAAAAAD8//////////8P8P//////////////////////////////////////////AwAAAAAAAPz//////////w/w//////////////////////////////////////////8DAAAAAAAA/P//////////D/D//////////////////////////////////////////wMAAAAAAAD8//////////8P8P//////////////////////////////////////////AwAAAAAAAPz//////////w/w//////////////////////////////////////////8DAAAAAAAA/P//////////D/D//////////////////////////////////////////wMAAAAAAAD8//////////8P8P//////////////////////////////////////////AwAAAAAAAPz//////////w/w//////////////////////////////////////////8DAAAAAAAA/P//////////D/D//////////////////////////////////////////wMAAAAAAAD8//////////8P8P//////////////////////////////////////////AwAAAAAAAPz//////////w/w//////////////////////////////////////////8DAAAAAAAA/P//////////D/D//////////////////////////////////////////wMAAAAAAAD8//////////8P8P//////////////////////////////////////////AwAAAAAAAPz//////////w/w//////////////////////////////////////////8DAAAAAAAA/P//////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8AD+//////////////////////////////////////////////////////////8/AA9wAPj//////////////////////////////////////////////////////////x8ADjAA+P//////////////////////////////////////////////////////////DwAMMAD4//////////////////////////////////////////////////////////8PAAwwAPj//////////////////////////////////////////////////////////w8ADDAA+P//////////////////////////////////////////////////////////DwAMMAD4//////////////////////////////////////////////////////////8PAAwwAPj//////////////////////////////////////////////////////////w8ADDAA+P//////////////////////////////////////////////////////////DwAMMAD4//////////////////////////////////////////////////////////8PAAwwAPj//////////////////////////////////////////////////////////w8ADHAA+P//////////////////////////////////////////////////////////HwAMcAD4//////////////////////////////////////////////////////////8fAA7w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w8AAAAA8A8AAAAA+P///x/4////////////////////////H/j///8fAAAAAPAPAAAAAAAAAADgBwAAAADw////D/D///////////////////////8P8P///w8AAAAA4AcAAAAAAAAAAOAHAAAAAPD///8P8P///////////////////////w/w////DwAAAADgBwAAAAAAAAAA4AcAAAAA8P///w/w////////////////////////D/D///8PAAAAAOAHAAAAAAAAAADgBwAAAADw////D/D///////////////////////8P8P///w8AAAAA4AcAAAAAAAAAAOAHAAAAAPD///8P8P///////////////////////w/w////DwAAAADgBwAAAAAAAAAA4AcAAAAA8P///w/w////////////////////////D/D///8PAAAAAOAHAAAAAAAAAADwDwAAAADw////D/D///////////////////////8P8P///w8AAAAA8A8AAAAA8P//////////D/D///8P8P///////////////////////w/w////D/D//////////w/w//////////8P8P///w/w////////////////////////D/D///8P8P//////////D/D//////////w/w////D/D///////////////////////8P8P///w/w//////////8P8P//////////D/D///8P8P///////////////////////w/w////D/D//////////w/w//////////8P8P///w/w////////////////////////D/D///8P8P//////////D/D//////////w/w////D/D///////////////////////8P8P///w/w//////////8P8P//////////D/D///8P8P///////////////////////w/w////D/D//////////w/w//////////8P8P///w/w////////////////////////D/D///8P8P//////////D/D//////////wDw////D/D///////////////////////8P8P///w/wBwD4//8fAOAP8P////////9/APD///8P8P///////////////////////w/w////D/ADAPD//w8AwA/w/////////38A8P///w/w////////////////////////D/D///8P8AEA4P//BwCAD/D/////////fwDw////D/D///////////////////////8P8P///w/wAQDg//8HAIAP8P////////9/APD///8P8P///////////////////////w/w////D/ABAOD//wcAgA/w/////////38A8P///w/w////////////////////////D/D///8P8AEA4P//BwCAD/D/////////fwDw////D/D///////////////////////8P8P///w/wAQDg//8HAIAP8P////////9/APD///8P8P///////////////////////w/w////D/ABAOD//wcAgA/w/////////38A8P///w/w////////////////////////D/D///8P8AEA4P//BwCAD/D/////////fwDw////D/D///////////////////////8P8P///w/wAQDg//8HAIAP8P////////9/APD///8P8P///////////////////////w/w////D/ABAOD//wcAgA/w/////////38A8P///w/w////////////////////////D/D///8P8AEA4P//BwCAD/D/////////fwDw////D/D///////////////////////8P8P///w/wAQDg//8HAIAP8P////////9/APD///8P8P///////////////////////w/w////D/ABAOD//wcAgA/w/////////38A8P///w/w////////////////////////D/D///8P8AEA4P//BwCAD/D/////////fwDw////D/D///////////////////////8P8P///w/wAQDg//8HAIAP8P////////9/APD///8P8P///////////////////////w/w////D/ABAOD//wcAgA/w/////////38A8P///w/w////////////////////////D/D///8P8AMA8P//DwCAD/D/////////fwDw////D/D///////////////////////8P8P///w/wAwDw//8PAMAP8P////////9/APD///8P8P///////////////////////w/w////D/D//////////w/w/////////38A8P///w/w////////////////////////D/D///8P8P//////////D/D/////////fwDw////D/D///////////////////////8P8P///w/w//////////8P8P////////9/APD///8P8P///////////////////////w/w////D/D//////////w/w/////////38A8P///w/w////////////////////////D/D///8P8P//////////D/D/////////fwDw////DwCA/wEAAAAAAPAPAAAAAACA/wEA8P///w/wBwD4//8fAOAP8P////////9/APD///8PAAD/AAAAAAAA4AcAAAAAAAD/AADw////D/ADAPD//w8AwA/w/////////38A8P///w8AAP8AAAAAAADgBwAAAAAAAP8AAPD///8P8AEA4P//BwCAD/D/////////fwDw////DwAA/wAAAAAAAOAHAAAAAAAA/wAA8P///w/wAQDg//8HAIAP8P////////9/APD///8PAAD/AAAAAAAA4AcAAAAAAAD/AADw////D/ABAOD//wcAgA/w/////////38A8P///w8AAP8AAAAAAAAAAAAAAAAAAP8AAPD///8P8AEA4P//BwCAD/D/////////fwDw////DwAA/wAAAAAAAAAAAAAAAAAA/wAA8P///w/wAQDg//8HAIAP8P8HAAAAAOB/APD///8PAID/AQAAAAAAAAAAAAAAAID/AQDw////D/ABAOD//wcAgA/w/wMAAAAAwH8A8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8AEA4P//BwCAD/D/AwAAAADAfwDw////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/wAQDg//8HAIAP8P8DAAAAAMB/APD///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/ABAOD//wcAgA/w/wMAAAAAwH8A8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8AEA4P//BwCAD/D/AwAAAADAfwDw////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/wAQDg//8HAIAP8P8DAAAAAMB/APD///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/ABAOD//wcAgA/w/wMAAAAAwH8A8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8AEA4P//BwCAD/D/AwAAAADAfwDw////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/wAQDg//8HAIAP8P8DAAAAAMB/APD///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/ABAOD//wcAgA/w/wMAAAAAwH8A8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8AEA4P//BwCAD/D/AwAAAADAfwDw////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/wAwDw//8PAMAP8P8DAAAAAMB/APD///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/AHAPj//x8A4A/w/wMAAAAAwH8A8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8P//////////D/D/AwAAAADAfwDw////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/wDwAAAAAAAPAP8P8DAAAAAMB/APD///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/AHAAAAAAAA4A/w/wMAAAAAwH8A8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8AcAAAAAAADgD/D/AwAAAADAfwDw////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/wBwAAAAAAAOAP8P8HAAAAAOB/APD///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/AHAAAAAAAA4A/w/////////38A8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8AcAAAAAAADgD/D/////////fwDw////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/wBwAAAAAAAOAP8P////////9/APD///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/AHAAAAAAAA4A/w//////////8A8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8AcAAAAAAADgD/D//////////w/w////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/wBwAAAAAAAOAP8P//////////D/D///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/AHAAAAAAAA4A/w//////////8P8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8AcAAAAAAADgD/D//////////w/w////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/wBwAAAAAAAOAP8P//////////D/D///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/AHAAAAAAAA4A/w//////////8P8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8AcAAAAAAADgD/D//////////w/w////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/wBwAAAAAAAOAP8P//////////D/D///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/AHAAAAAAAA4A/w//////////8P8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8AcAAAAAAADgD/AfAAAAAAAA+A/w////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/wDwAAAAAAAPAPAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAA+P///x8AAAAAAAAAAAAAAAAAAAAAAAAAAPj///8fAAAAAAAAAAAAAPD///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w8AAAAA8A8AAAAAAAAAAPAPAAAAAAAA/wAAAAD/AAAAAAAA8A8AAAAAAAAAAPAPAAAAAAAAAADgBwAAAAAAAAAA4AcAAAAAAAB+AAAAAH4AAAAAAADgBwAAAAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAAADgBwAAAAAAAH4AAAAAfgAAAAAAAOAHAAAAAAAAAADgBwAAAAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAfgAAAAB+AAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAAADgBwAAAAAAAAAA4AcAAAAAAAB+AAAAAH4AAAAAAADgBwAAAAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAAADgBwAAAAAAAH4AAAAAfgAAAAAAAOAHAAAAAAAAAADgBwAAAAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAfgAAAAB+AAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAAADwDwAAAAAAAAAA8A8AAAAAAAD/AAAAAP8AAAAAAADwDwAAAAAAAAAA8A8AAAAA8P//////////D/D//////////w/w////D/D///8P8P//////////D/D//////////w/w//////////8P8P//////////D/D///8P8P///w/w//////////8P8P//////////D/D//////////w/w//////////8P8P///w/w////D/D//////////w/w//////////8P8P//////////D/D//////////w/w////D/D///8P8P//////////D/D//////////w/w//////////8P8P//////////D/D///8P8P///w/w//////////8P8P////////9/APD//////////w/w//////////8P8P///w/w////D/D//////////w/w/////////38AAP//////////APD//////////w8A/v//D/D///8P8P//////////D/D/////////PwAA/v///////38A8P//////////DwD8//8P8P///w/w//////////8P8P////////8/AAD+////////fwDw//////////8PAPz//w/w////D/D//////////w/w/////////z8AAP7///////9/APD//////////w8A/P//D/D///8P8P//////////D/D/////////PwAA/v///////38A8P//////////DwD8//8P8P///w/w//////////8P8P////////8/AAD+////////fwDw//////////8PAPz//w/w////D/D//////////w/w/////////z8AAP7///////9/APD//////////w8A/P//DwD///8A8P//////////D/D/////////PwAA/v///////38A8P//////////DwD8//8PAP7/fwDw//////////8P8P////////8/AAD+////////fwDw//////////8PAPz//w8A/v9/APD/////////HwDw/////////z8AAP7///////9/APD//////////w8A/P//DwD+/38A8P////////8PAPD/////////PwAA/v///////38A8P//////////DwD8//8PAP7/fwDw/////////w8AAP////////8/AAD+////////fwDw//////////8PAPz//w8A/v9/APD/////////BwAA/v///////z8AAP7///////9/APD//////////w8A/P//DwD+/38A8P////////8HAAD+////////PwAA/v///////38A8P//////////DwD8//8PAP7/fwDw/////////wcAAP7///////8/AAD+////////fwDw//////////8PAPz//w8A/v9/APD/////////BwAA/v///////z8AAP7///////9/APD//////////w8A/P//DwD+/38A8P////////8HAAD+////////PwAA/v///////38A8P//////////DwD8//8PAP7/fwDw/////////wcAAP7///////8/AAD+//8DwP//fwDw//////////8PAPz//w8A/v9/APD/////////BwAA/v///////z8AAP7//wGA//9/APD//////////w8A/P//DwD+/38A8P////////8HAAD+////////PwAA/v//AYD//38A8P//////////DwD8//8PAP7/fwDw/////////wcAAP7///////8/AAD+//8BgP//fwDw//////////8PAPz//w8A/v9/APD/////////BwAA/v///////z8AAP7//wGA//9/APD//////////w8A/P//DwD+/38A8P////////8HAAD+////////PwAA/v//AYD//38A8P//////////DwD8//8PAP7/fwDw/////////w8AAP7///////8/AAD+//8BgP//fwDw//////////8PAPz//w8A/v9/APD/////////HwAA/v///////z8AAP7//wGA//9/APD//////////w8A/P//DwD+/38A8P//////////DwD+////////fwAA/v//AYD//38A8P//////////DwD8//8PAP7/fwDw//////////8PAP7//////wEAAAD+//8BgP//fwDw//////////8PAPz//w8A/v9/APD//wMAAMD//w8A/v//////AYAPAP7//wGA//9/APD//////////w8A/P//DwD+/38A8P//AQAAgP//DwD+//////8AAA8A/v//AYD//38A8P//////////DwD8//8PAP7/fwDw//8BAACA//8PAP7//////wAADwD+//8BgP//fwDw//////////8PAPz//w8A/v9/APD//wEAAID//w8A/v//////AAAPAP7//wGA//9/APAP4P////8D+A8A/P//DwD+/38A8P//AQAAgP//DwD+//////8AAA8A/v//AYD//38A8AeAfwAA/gHgDwD8//8PAP7/fwDw//8BAACA//8PAP7//////wAADwD+//8BgP//fwDwA4B/AAD+AOAPAPz//w8A/v9/APD//wEAAID//w8A/v//////AAAPAP7//wGA//9/APADgD8AAP4A4A8A/v//DwD+/38A8P//AQAAgP//DwD+//////8AAA8A/v//AYD//38A8AOAPwAA/gDgD/D///8PAP7/fwDw//8BAACA//8PAP7//////wAADwD+//8BgP//fwDwA4A/AAD+AOAP8P///w8A/v9/APD//wEAAID//w8A/v//////AAAPAP7//wGA//9/APADgD8AAP4A4A/w////DwD+/38A8P//AQAAgP//DwD+//////8AAA8A/v//AYD//38A8AOAPwAA/gDgD/D///8PAP7/fwDw//8BAACA//8PAP///////wAADwD+//8BgP//fwDwA4A/AAD+AOAP8P///w8A/v9/APD//wEAAID//w/wP+D/////AYAPAP7//wGA//9/APADgD8AAP4A4A/w////DwD+/38A8P//AwAAwP//D/AfAPj///8DwA8A/v//AYD//38A8AOAPwAA/gDgD/D///8PAP7/fwDw//////////8P8B8A8P//////DwD+//8BgP//fwDwA4B/AAD+AOAP8P///w8A/v9/APD//////////w/wHwDw//////8PAP7//wGA//9/APAHgH8AAP4B4A/w////DwD+/38A8P//////////D/AfAPD//////w8A/v//AYD//38A8A/A/////wPwD/D///8PAP7/fwDw//////////8P8B8A8P//////DwD+//8BgP//fwDw//////////8P8P///w8A/v9/APD//////////w/wHwDw//////8PAP7//wGA//9/APD//////////w/w////DwD+/38A8P//////////D/APAPD//wcA/g8A/v//A8D//38A8P//////////D/D///8PAP7/fwDw//////////8P8A8A8P//BwD+DwD+////////fwDw//////////8P8P///w8A/v9/APD//////////w/wDwD4//8DAPwPAP7///////9/APD//w8AAPD//w8AAAAAAAD+/38A8P//////////D/APAPj//wMA/A8A/v///////38A8P//BwAA4P//DwAAAAAAAP7/fwDw//////////8P8A8A+P//AwD8DwD+////////fwDw//8DAADg//8PAAAAAAAA/v9/APD//////////w/wDwAIAPwDAPwPAP7///////9/APD//wMAAOD//w8AAAAAAAD+/38A8P//////////D/APAAgA/AMA/A8A/v///////38A8P//AwAA4P//DwAAAAAAAP7/fwDw//////////8P8B8AAAD4AwD8DwD//////////wDw//8DAADg//8PAAAAAAAA/v9/APD//////////w/w/wcEAPgDAPwP8P//////////D/D//wMAAOD//w8AAAAAAAD+/38A8P//////////D/D//wcA+AMA/A/w//////////8PAPD/AwAA4P8HAAAAAAAAAP7/fwDw//////////8P8P//BwD4AwD8D/D//////////w8AwP8DAADg/wMAAAAAAAAA/v9/APD//////////w/w//8HAPgDAPwP8P//////////DwDA/wMAAOD/AQAAAAAAAAD+/38A8P//////////D/D//wcA+AMA/A/w//////////8PAMD/AwAA4P8BAAAAAAAAAP7/fwAwAAAAAAAAAAAM8P//BwD4BwD+D/D//////////w8AwP8DAADg/wEAAAAAAAAA////ADAAAAAAAAAAAAzw//8HAPgPgP8P8P//////////DwDA/wcAAOD/AQAAAAAAAPD///8PMAAAAAAAAAAADPD//wcA+P///w/w//////////8PAMD/DwAA8P8BAAAAAAAA8P///w8wAAAAAAAAAAAM8P//BwD4////D/D//////////w8AwP///////wEAAAAAAADw////DzAAAAAAAAAAAAzw//8HAPj///8P8P//////////DwDA////////AQAAAAAAAPD///8PMAAAAAAAAAAADPD//w8A/P///w/w//////////8PAMD///////8BAAAAAAAA8P///w8wAAAAAAAAAAAM8P//PwD+////D/D//////////w8AwP///////wEAAAAAAADw////DzAAAAAAAAAAAAzw//////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=",pillars:[[8,4],[8,12],[16,4],[16,12],[24,4],[24,12],[32,4],[32,12]]},show:{top:3.7,h:4,rooms:[["SHOWCASE HALL",8,0,32,16,.722,.585,.42],["BAY 1",0,8,8,16,.579,.466,.335],["BAY 2",0,0,8,8,.58,.472,.344],["BAY 3",32,8,40,16,.58,.465,.332],["BAY 4",32,0,40,8,.608,.496,.369],["HALLWAY",0,16,40,20,.868,.671,.444],["LIFT LOBBY",12,20,28,24,.782,.613,.413],["LIFT A",12,24,16,28,.393,.304,.208],["STAIRS",16,24,24,28,.614,.491,.351],["LIFT B",24,24,28,28,.384,.3,.205],["SCREENING",0,20,8,28,.242,.195,.147],["LOUNGE",32,20,40,28,.43,.342,.243],["LINK",8,20,12,28,.547,.426,.289],["LINK",28,20,32,28,.566,.44,.298],["REAR HALLWAY",0,28,40,32,.825,.632,.414],["ARCADE",0,32,8,40,.33,.291,.261],["PHOTO STUDIO",8,32,16,40,.59,.464,.318],["WC",16,32,20,40,.377,.298,.206],["STORE",20,32,24,40,.443,.348,.239],["SHOP",24,32,32,40,.491,.388,.271],["SNACK BAR",32,32,40,40,.398,.317,.227]],fur:[["planter",9,1.1,0],["planter",9,14.9,0],["planter",31,1.1,0],["planter",31,14.9,0],["bench",12,1.6,0],["bench",28,1.6,0],["screen0",4,15.8,180],["stand",4,12,0],["screen1",4,7.8,180],["stand",4,4,0],["screen2",36,15.8,180],["stand",36,12,0],["screen3",36,7.8,180],["stand",36,4,0],["screen4",4,27.8,180],["theater",1,22.7,0],["theater",1.75,22.7,0],["theater",2.5,22.7,0],["theater",5.5,22.7,0],["theater",6.25,22.7,0],["theater",7,22.7,0],["theater",1,24.1,0],["theater",1.75,24.1,0],["theater",2.5,24.1,0],["theater",5.5,24.1,0],["theater",6.25,24.1,0],["theater",7,24.1,0],["theater",1,25.5,0],["theater",1.75,25.5,0],["theater",2.5,25.5,0],["theater",5.5,25.5,0],["theater",6.25,25.5,0],["theater",7,25.5,0],["sofa",36,26.4,180],["ctable",36,24.6,0],["armchair",33.7,24.6,270],["armchair",38.3,24.6,90],["planter",32.9,27.1,0],["planter",39.1,27.1,0],["barcab",36,21,0],["arcade11",7.35,33.5,90],["arcade9",7.35,34.6,90],["arcade8",7.35,35.7,90],["arcade13",7.35,36.8,90],["arcade10",7.35,37.9,90],["arcade5",7.35,39,90],["arcade3",2.5,35.4,90],["arcade2",2.5,36.5,90],["arcade0",2.5,37.6,90],["arcade9",3.4,35.4,270],["arcade11",3.4,36.5,270],["arcade8",3.4,37.6,270],["backdrop",12,38.9,180],["softbox",9.5,36.6,330],["softbox",14.5,36.6,30],["tripod",12,35,0],["sinks",16.48,34.7,270],["stall",16.8,38.9,180],["stall",18,38.9,180],["stall",19.2,38.9,180],["shelf",20.42,35,270],["shelf",20.42,37.6,270],["shelf",23.58,35,90],["shelf",23.58,37.6,90],["till",30.9,34.6,90],["stand",26.2,35.2,0],["stand",26.2,37.8,0],["stand",28.9,37.8,0],["shelf",24.42,34.4,270],["shelf",24.42,37,270],["shelf",31.58,37.6,90],["bar",36,38.8,180],["cafetable",33.9,34.2,0],["cafetable",38.1,34.2,0],["cafetable",33.9,36.4,0],["cafetable",38.1,36.4,0]],doors:[[14,24,"h",1.2,"lift"],[26,24,"h",1.2,"lift"],[20,24,"h",1,"door"],[4,20,"h",1,"door"],[36,20,"h",1,"door"],[4,32,"h",1,"door"],[12,32,"h",1,"door"],[18,32,"h",1,"door"],[22,32,"h",1,"door"],[28,32,"h",1,"door"],[36,32,"h",1,"door"]],walk:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//////////8P8P////////////8DAAAAAAAAwP////////////8P8P//////////D/D//////////w8AAP///////////wMAAAAAAADA////////////AADw//////////8P8P//////////DwAA/////////////////////////////////38AAPD//////////w/w//////////8PAAD/////////////////////////////////fwAA8P//////////D/D//////////w8AAP////////////////////////////////9/AADw//////////8P8P//////////DwAA/////////////////////////////////38AAPD//////////w/w//////////8PAAD/////////////////////////////////fwAA8P//////////D/D//////////w8AAP8/AAD8/////////////////////z8AAPx/AADw//////////8P8P//////////DwAA/w8AAPD/////////////////////DwAA8H8AAPD//////////w/w//////////8PAAD/DwAA8P////////////////////8PAADwfwAA8P//////////D/D//////////w8AAP8PAADw/////////////////////w8AAPB/AADw//////////8P8P//////////DwAA/w8AAPD/////////////////////DwAA8H8AAPD//////////w/w//////////8PAAD/DwAA8P////////////////////8PAADw/wAA8P//////////D/D//////////w/w//8PAADw/////////////////////w8AAPD//w/w//////////8P8P//////////D/D//w8AAPD/////////////////////DwAA8P//D/D//////////w/w//////////8P8P//DwAA8P////////////////////8PAADw//8P8P//////////D/D//////////w/w//8/AAD8/////////////////////z8AAPz//w/w//////////8P8P//////////H/j/////////////////////////////////////H/j//////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///8DwP//////////////////////////////////////////////////B8D///8P8P///wGA//////////////////////////////////////////////////8BgP///w/w////AAD//////////////////////////////////////////////////wAA////D/D///8AAP//////////////////////////////////////////////////AAD///8P8P///wAA//////////////////////////////////////////////////8AAP///w/w////AAD/////////////////HwAAAAAAAAAAAAD4/////////////////wAA////D/D///8AAP////////////////8fAAAAAAAAAAAAAPj/////////////////AAD///8P8P///wAA/////////////////x8AAAAAAAAAAAAA+P////////////////8AAP///w/w////AAD/////////////////HwAAAAAAAAAAAAD4/////////////////wAA////D/D///8AAP////////////////8fAAAAAAAAAAAAAPj/////////////////AAD///8P8P///wAA/////////////////x8AAAAAAAAAAAAA+P////////////////8AAP///w/w////AAD/////////////////HwAAAAAAAAAAAAD4/////////////////wAA////D/D///8AAP////////////////8fAAAAAAAAAAAAAPj/////////////////AAD///8P8P///wAA/////////////////x8AAAAAAAAAAAAA+P////////////////8AAP///w/w////AYD/////////////////HwAAAAAAAAAAAAD4/////////////////wGA////D/D///8DwP////////////////8fAAAAAAAAAAAAAPj/////////////////B8D///8P8P///////////////////////x8AAAAAAAAAAAAA+P///////////////////////w/w////////////////////////HwAAAAAAAAAAAAD4////////////////////////D/D///////////////////////8fAAAAAAAAAAAAAPj///////////////////////8P8P///////////////////////x8AAAAAAAAAAAAA+P///////////////////////w/w////////////////////////HwAAAAAAAAAAAAD4////////////////////////D/D///////////////////////8fAAAAAAAAAAAAAPj///////////////////////8P8P///////////////////////x8AAAAAAAAAAAAA+P///////////////////////w/w////////////////////////HwAAAAAAAAAAAAD4////////////////////////D/D///////////////////////8fAAAAAAAAAAAAAPj///////////////////////8P8P///////////////////////x8AAAAAAAAAAAAA+P///////////////////////w/w//////////8f+P//////////HwAAAAAAAAAAAAD4//////////8f+P//////////D/D//////////w/w//////////8fAAAAAAAAAAAAAPj//////////w/w//////////8P8P//////////D/D//////////x8AAAAAAAAAAAAA+P//////////D/D//////////w/w//////////8P8P//////////HwAAAAAAAAAAAAD4//////////8P8P//////////D/D//////////w/w//////////8fAAAAAAAAAAAAAPj//////////w/w//////////8P8P//////////D/D//////////x8AAAAAAAAAAAAA+P//////////D/D//////////w/w//////////8P8P//////////HwAAAAAAAAAAAAD4//////////8P8P//////////D/D//////////w/w//////////8fAAAAAAAAAAAAAPj//////////w/w//////////8P8P//////////D/D//////////x8AAAAAAAAAAAAA+P//////////D/D//////////w/w//////////8P8P//////////HwAAAAAAAAAAAAD4//////////8P8P//////////D/D//////////w/w//////////8fAAAAAAAAAAAAAPj//////////w/w//////////8P8P//////////D/D//////////x8AAAAAAAAAAAAA+P//////////D/D//////////w/w//////////8P8P//////////HwAAAAAAAAAAAAD4//////////8P8P//////////D/D//////////w/w//////////8fAAAAAAAAAAAAAPj//////////w/w//////////8P8P//////////D/D//////////x8AAAAAAAAAAAAA+P//////////D/D//////////w/w//////////8P8P//////////HwAAAAAAAAAAAAD4//////////8P8P//////////D/D//////////w/w//////////8fAAAAAAAAAAAAAPj//////////w/w//////////8P8B8AAAAAAAD4D/D//////////x8AAAAAAAAAAAAA+P//////////D/AfAAAAAAAA+A8AAAAAAAAAAAAA8P//////////HwAAAAAAAAAAAAD4//////////8PAAAAAAAAAAAAAAAAAAAAAAAAAADw//////////8fAAAAAAAAAAAAAPj//////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAPD//////////x8AAAAAAAAAAAAA+P//////////DwAAAAAAAAAAAAAAAAAAAAAAAAAA8P//////////HwAAAAAAAAAAAAD4//////////8PAAAAAAAAAAAAAAAAAAAAAAAAAADw//////////8fAAAAAAAAAAAAAPj//////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAPD//////////x8AAAAAAAAAAAAA+P//////////DwAAAAAAAAAAAAAAAAAAAAAAAAAA8P//////////HwAAAAAAAAAAAAD4//////////8PAAAAAAAAAAAAAAAAAAAAAAAAAADw//////////8fAAAAAAAAAAAAAPj//////////w8AAAAAAAAAAAAA8P//////////D/D//////////x8AAAAAAAAAAAAA+P//////////D/D//////////w/w//////////8P8P//////////HwAAAAAAAAAAAAD4//////////8P8P//////////D/D//////////w/w//////////8fAAAAAAAAAAAAAPj//////////w/w//////////8P8P//////////D/D//////////x8AAAAAAAAAAAAA+P//////////D/D//////////w/w//////////8P8P//////////HwAAAAAAAAAAAAD4//////////8P8P//////////D/D//////////w/w//////////8fAAAAAAAAAAAAAPj//////////w/w//////////8P8P//////////D/D//////////x8AAAAAAAAAAAAA+P//////////D/D//////////w/w//////////8P8P//////////HwAAAAAAAAAAAAD4//////////8P8P//////////D/D//////////w/w//////////8fAAAAAAAAAAAAAPj//////////w/w//////////8P8P//////////D/D//////////x8AAAAAAAAAAAAA+P//////////D/D//////////w/w//////////8P8P//////////HwAAAAAAAAAAAAD4//////////8P8P//////////D/D//////////w/w//////////8fAAAAAAAAAAAAAPj//////////w/w//////////8P8P//////////D/D//////////x8AAAAAAAAAAAAA+P//////////D/D//////////w/w//////////8P8P//////////HwAAAAAAAAAAAAD4//////////8P8P//////////D/D//////////w/w//////////8fAAAAAAAAAAAAAPj//////////w/w//////////8P8P//////////D/D//////////x8AAAAAAAAAAAAA+P//////////D/D//////////w/w//////////8P8P//////////HwAAAAAAAAAAAAD4//////////8P8P//////////D/D//////////x/4//////////8fAAAAAAAAAAAAAPj//////////x/4//////////8P8P///////////////////////x8AAAAAAAAAAAAA+P///////////////////////w/w////////////////////////HwAAAAAAAAAAAAD4////////////////////////D/D///////////////////////8fAAAAAAAAAAAAAPj///////////////////////8P8P///////////////////////x8AAAAAAAAAAAAA+P///////////////////////w/w////////////////////////HwAAAAAAAAAAAAD4////////////////////////D/D///////////////////////8fAAAAAAAAAAAAAPj///////////////////////8P8P///////////////////////x8AAAAAAAAAAAAA+P///////////////////////w/w////////////////////////HwAAAAAAAAAAAAD4////////////////////////D/D///////////////////////8fAAAAAAAAAAAAAPj///////////////////////8P8P///////////////////////x8AAAAAAAAAAAAA+P///////////////////////w/w////A8D/////////////////HwAAAAAAAAAAAAD4/////////////////wPA////D/D///8BgP////////////////8fAAAAAAAAAAAAAPj/////////////////AYD///8P8P///wAA/////////////////x8AAAAAAAAAAAAA+P////////////////8AAP///w/w////AAD/////////////////HwAAAAAAAAAAAAD4/////////////////wAA////D/D///8AAP////////////////8fAAAAAAAAAAAAAPj/////////////////AAD///8P8P///wAA/////////////////x8AAAAAAAAAAAAA+P////////////////8AAP///w/w////AAD/////////////////HwAAAAAAAAAAAAD4/////////////////wAA////D/D///8AAP////////////////8fAAAAAAAAAAAAAPj/////////////////AAD///8P8P///wAA/////////////////x8AAAAAAAAAAAAA+P////////////////8AAP///w/w////AAD/////////////////HwAAAAAAAAAAAAD4/////////////////wAA////D/D///8AAP////////////////8fAAAAAAAAAAAAAPj/////////////////AAD///8P8P///wAA//////////////////////////////////////////////////8AAP///w/w////AAD//////////////////////////////////////////////////wAA////D/D///8AAP//////////////////////////////////////////////////AAD///8P8P///wGA//////////////////////////////////////////////////8BgP///w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P//////////H/j/////////////////////////////////////H/j//////////w/w//////////8P8P////////////////////////////////////8P8P//////////D/D//////////w/w/////////////////////////////////////w/w//////////8P8P//////////D/D/////////////////////////////////////D/D//////////w/w//////////8PEMD//////////////////////////////////wEM8P//////////D/D//////////w8AAP//////////////////////////////////AADw//////////8P8P//////////DwAA/////////////////////////////////38AAPD//////////w/w//////////8PAAD/////////////////////////////////fwAA8P//////////D/D//////////w8AAP////////////////////////////////9/AADw//////////8P8P//////////DwAA/////////////////////////////////38AAPD//////////w/w//////////8PAAD/////////////////////////////////fwAA8P//////////D/D//////////w8AAP////////////////////////////////9/AADw//////////8P8P//////////DwAA/////////////////////////////////38AAPD//////////w/w//////////8PAAD/////////////////////////////////fwAA8P//////////D/D//////////w8AAP////////////////////////////////9/AADw//////////8P8P//////////DwAA//////////////////////////////////8AAPD//////////w/w//////////8PAAD//////////////////////////////////wAA8P//////////D/AfAAAAAAAA+A/w/////////////////////////////////////w/wHwAAAAAAAPgPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/////BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD/////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD/////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w8AAAAA8A8AAAAA+P///x/4////////////////////////H/j///8fAAAAAPAPAAAAAAAAAADgBwAAAADw////D/D///////////////////////8P8P///w8AAAAA4AcAAAAAAAAAAOAHAAAAAPD///8P8P///////////////////////w/w////DwAAAADgBwAAAAAAAAAA4AcAAAAA8P///w/w////////////////////////D/D///8PAAAAAOAHAAAAAAAAAADgBwAAAADw////D/D///////////////////////8P8P///w8AAAAA4AcAAAAAAAAAAOAHAAAAAPD///8P8P///////////////////////w/w////DwAAAADgBwAAAAAAAAAA4AcAAAAA8P///w/w////////////////////////D/D///8PAAAAAOAHAAAAAAAAAADwDwAAAADw////D/D///////////////////////8P8P///w8AAAAA8A8AAAAA8P//////////D/D///8P8P///////////////////////w/w////D/D//////////w/w//////////8P8P///w/w////////////////////////D/D///8P8P//BwAA4P//D/D//////////w/w////D/D///////////////////////8P8P///w/w//8DAADA//8P8P//////////D/D///8P8P///////////////////////w/w////D/D//wMAAMD//w/w//////////8P8P///w/w////////////////////////D/D///8P8P//AwAAwP//D/D//////////w/w////D/D///////////////////////8P8P///w/w//8DAADA//8P8P//////////D/D///8P8P///////////////////////w/w////D/D//wMAAMD//w/w//////////8P8P///w/w////////////////////////D/D///8P8P//AwAAwP//D/D//////////w/w////D/D///////////////////////8P8P///w/w//8DAADA//8P8P//////////D/D///8P8P///////////////////////w/w////D/D//wMAAMD//w/w//////////8P8P///w/w////////////////////////D/D///8P8P//BwAA4P//D/D//////////w/w////D/D///////////////////////8P8P///w/w//////////8P8P//////////D/D///8P8P///////////////////////w/w////D/D//////////w/w//////////8P8P///w/w////////////////////////D/D///8P8P//////////D/D//////////w/w////D/D///////////////////////8P8P///w/w//////////8P8P//////////D/D///8P8P///////////////////////w/w////D/D//////////w/w//////////8P8P///w/w////////////////////////D/D///8P8P//////////DxAAAMD//wMAAAjw////D/D///////////////////////8P8P///w/w//////////8PAAAAgP//AQAAAPD///8P8P///////////////////////w/w////D/D//////////w8AAACA//8BAAAA8P///w/w////////////////////////D/D///8P8P//////////DwAAAID//wEAAADw////D/D///////////////////////8P8P///w/w//////////8PAAAAgP//AQAAAPD///8P8P///////////////////////w/w////D/D//////////w8AAACA//8BAAAA8P///w/w////////////////////////D/D///8P8P//////////DwAAAID//wEAAADw////D/D///////////////////////8P8P///w/w//////////8PAAAAgP//AQAAAPD///8P8P///////////////////////w/w////D/D//////////w8AAACA//8BAAAA8P///w/w////////////////////////D/D///8P8P//////////DwAAAID//wEAAADw////D/D///////////////////////8P8P///w/w//////////8PAAAAgP//AQAAAPD///8P8P///////////////////////w/w////D/D//////////w8QAADA//8DAAAI8P///w/w////////////////////////D/D///8P8P//////////D/D//////////w/w////D/D///////////////////////8P8P///w/w//////////8P8P//////////D/D///8P8P///////////////////////w/w////D/D//////////w8QAADA//8DAAAI8P///w/w////////////////////////D/D///8P8P//////////DwAAAID//wEAAADw////DwCA/wEAAAAAAPAPAAAAAACA/wEA8P///w/w//////////8PAAAAgP//AQAAAPD///8PAAD/AAAAAAAA4AcAAAAAAAD/AADw////D/D//////////w8AAACA//8BAAAA8P///w8AAP8AAAAAAADgBwAAAAAAAP8AAPD///8P8P//////////DwAAAID//wEAAADw////DwAA/wAAAAAAAOAHAAAAAAAA/wAA8P///w/wD8D/////A/APAAAAgP//AQAAAPD///8PAAD/AAAAAAAA4AcAAAAAAAD/AADw////D/AHgH8AAP4B4A8AAACA//8BAAAA8P///w8AAP8AAAAAAAAAAAAAAAAAAP8AAPD///8P8AMAfwAA/gDADwAAAID//wEAAADw////DwAA/wAAAAAAAAAAAAAAAAAA/wAA8P///w/wAwA/AAD8AMAPAAAAgP//AQAAAPD///8PAID/AQAAAAAAAAAAAAAAAID/AQDw////D/ADAD8AAPwAwA8AAACA//8BAAAA8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8AMAPwAA/ADADwAAAID//wEAAADw////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/wAwA/AAD8AMAPEAAAwP//AwAACPD///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/ADAD8AAPwAwA/w//////////8P8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8AMAPwAA/ADAD/D//////////w/w////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/wAwA/AAD8AMAPEAAAwP//AwAACPD///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/ADAD8AAPwAwA8AAACA//8BAAAA8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8AMAfwAA/gDADwAAAID//wEAAADw////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/wB4B/AAD+AeAPAAAAgP//AQAAAPD///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/D//////////w8AAACA//8BAAAA8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8P//////////DwAAAID//wEAAADw////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/w//////////8PAAAAgP//AQAAAPD///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/D//////////w8AAACA//8BAAAA8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8P//////////DwAAAID//wEAAADw////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/w//8PAADw//8PAAAAgP//AQAAAPD///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/D//wcAAOD//w8AAACA//8BAAAA8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8P//AwAAwP//DxAAAMD//wMAAAjw////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/w//8DAADA//8P8P//////////D/D///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/D//wMAAMD//w/w//////////8P8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8P//AwAAwP//D/D//////////w/w////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/w//8DAADA//8P8P//////////D/D///8P8P///w8AAAAAAAAAAAAA8P///w/w////DwDA/wMAAMD/AwDw//////////8P8P///w/w////DwAAAAAAAAAAAADw////D/D///8PAID/AwAAwP8BAPD//////////w/w////D/D///8PAAAAAAAAAAAAAPD///8P8P///w8AAP8DAADA/wAA8P//////////D/D///8P8P///w8AAAAAAAAAAAAA8P///w/w////DwAA/wMAAMD/AADw//////////8P8P///w/w////DwAAAAAAAAAAAADw////D/D///8PAAD/AwAAwP8AAPD//////////w/w////D/D///8PAAAAAAAAAAAAAPD///8P8P///w8AAP8HAADg/wAA8P//////////D/D///8P8P///w8AAAAAAAAAAAAA8P///w/w////DwAA/w8AAPD/AADw//////////8P8P///w/w////DwAAAAAAAAAAAADw////D/D///8PAAD///////8AAPD//////////w/w////D/D///8PAAAAAAAAAAAAAPD///8P8P///w8AAP///////wAA8P//////////D/D///8P8P///w8AAAAAAAAAAAAA8P///w/w////DwAA////////AADw//////////8P8P///w/w////DwAAAAAAAAAAAADw////D/D///8PAAD///////8AAPAfAAAAAAAA+A/w////D/D///8PAAAAAAAAAAAAAPD///8P8P///w8AAP///////wAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAA+P///x8AAAAAAAAAAAAAAAAAAAAAAAAAAPj///8fAAAAAAAAAAAAAPD///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w8AAAAA8A8AAAAAAAAAAPAPAAAAAAAA/wAAAAD/AAAAAAAA8A8AAAAAAAAAAPAPAAAAAAAAAADgBwAAAAAAAAAA4AcAAAAAAAB+AAAAAH4AAAAAAADgBwAAAAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAAADgBwAAAAAAAH4AAAAAfgAAAAAAAOAHAAAAAAAAAADgBwAAAAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAfgAAAAB+AAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAAADgBwAAAAAAAAAA4AcAAAAAAAB+AAAAAH4AAAAAAADgBwAAAAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAAADgBwAAAAAAAH4AAAAAfgAAAAAAAOAHAAAAAAAAAADgBwAAAAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAfgAAAAB+AAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAAADwDwAAAAAAAAAA8A8AAAAAAAD/AAAAAP8AAAAAAADwDwAAAAAAAAAA8A8AAAAA8P//////////D/D//////////w/w////D/D///8P8P//////////D/D//////////w/w//////////8P8P//////////D/D///8P8P///w/w//////////8P8P//////////D/D//////////w/w//////////8P8P///w/w////D/D//////////w/w//////////8P8P//////////D/D//////////w/w////D/D///8P8P//////////D/D//////////w/w//////////8P8P//////////D/D///8P8P///w/w//////////8P8P//////////D/D/////////BwDw//////////8P8P///w/w////D/D//////////w/w//////////8P8P////////8HAPD//////////w8A/v//D/D///8PAP//////////D/D//////////w/w/////////wcA8P//////////DwD8//8P8P///w8A/v///////wAM8P//////////D/D/////////BwDw//////////8PAPz//w/w////DwD+//////9/AAjwBwD4//8fAOAP8P////////8HAPD//////////w8A/P//D/D///8PAP7//////38ACPADAPD//w8AwA/w/////////wcA8P//////////DwD8//8P8P///w8A/v//////fwAI8AMA8P//DwCAD/D/////////BwDw//////////8PAPz//w/w////DwD+//////9/AAjwAQDg//8HAIAP8P////////8HAPD//////////w8A/P//DwD///8AAP7//////38ACPABAOD//wcAgA/w/////////wcA8P//////////DwD8//8PAP7/fwAA/v//////fwAI8AEA4P//BwCAD/D/////////BwDw//////////8PAPz//w8A/v9/AAD+//////9/AAjwAQDg//8HAIAP8P////////8HAPD//////////w8A/P//DwD+/38AAP7//////38ACPABAOD//wcAgA/w/////////wcA8P//////////DwD8//8PAP7/fwAA/v//////fwAI8AEA4P//BwCAD/D/////////BwDw//////////8PAPz//w8A/v9/AAD+//////9/AAjwAQDg//8HAIAP8P////////8HAPD//////////w8A/P//DwD+/38AAP7//////38ACPABAOD//wcAgA/w/////////wcA8P//////////DwD8//8PAP7/fwAA/v//////fwAI8AEA4P//BwCAD/D/////////BwDw////B+D///8PAPz//w8A/v9/AAD+//////9/AAjwAQDg//8HAIAP8P////////8HAPD///8DwP///w8A/P//DwD+/38AAH4A4P///38ACPABAOD//wcAgA/w/////////wcA8P///wPA////DwD8//8PAP7/fwAAPgDg////fwAI8AEA4P//BwCAD/D/////////BwDw////A8D///8PAPz//w8A/v9/AAA+AOD///9/AAjwAQDg//8HAIAP8P8HAAD///8HAPD///8DwP///w8A/P//DwD+/38AAD4A4P///38ACPABAOD//wcAgA/w/wMAAP7//wcA8P///wPA////DwD8//8PAP7/fwAAPgDg////fwAI8AEA4P//BwCAD/D/AwAA/v//BwDw////A8D///8PAPz//w8A/v9/AAA+AOD///9/AAjwAwDw//8PAMAP8P8DAAD+//8HAPD///8DwP///w8A/P//DwD+/38AAD4A4P///38ACPAHAPj//x8A4A/w/wMAAP7//wcA8P///wPA////DwD8//8PAP7/fwAAPgDg////fwAI8P//////////D/D/AwAA/v//BwDw////A8D///8PAPz//w8A/v9/AAA+AOD///9/AAjw//////////8P8P8DAAD+//8HAPD///8DwP///w8A/P//DwD+/38AAD4A4P///38ACPAHAPj//x8A4A/w/wMAAP7//wcA8P///wfg////DwD8//8PAP7/fwAAPgDg////fwAI8AMA8P//DwDAD/D/AwAA/v//BwDw//////////8PAPz//w8A/v9/AAA+AOD///9/AAjwAQDg//8HAIAP8P8DAAD+//8HAPD//////////w8A/P//DwD+/38AAD4A4P///38ACPABAOD//wcAgA/w/wMAAP7//wcA8H/8/////z/+DwD8//8PAP7/fwAAfgDg////fwAI8AEA4P//BwCAD/D/BwAA////BwDwH/j/////H/gPAPz//w8A/v9/AAD+APD///9/AAjwAQDg//8HAIAP8P8DAAD+//8HAPAP+P////8f8A8A/P//DwD+/38AAP7///////8ADPABAOD//wcAgA/w/wMAAP7//wcA8APw/////w/ADwD8//8PAP7/fwAA/v////////8P8AEA4P//BwCAD/D/AwAA/v//BwDwAPD/////DwAPAPz//w8A/v9/AAD+/////////wDwAQDg//8HAIAP8P8DAAD+//8HAHAA4P////8HAA4A/v//DwD+/38AAP7///////9/APABAOD//wcAgA/w/wMAAP7//wcAcADA/////wMADvD///8PAP7/fwAA/v///////38A8AEA4P//BwCAD/D/AwAA/v//BwBwAMD/////AwAO8P///w8A/v9/AAD+////////fwDwAQDg//8HAIAP8P8DAAD+//8HAPAAgP////8BAA/w////DwD+/38AAP7///////9/APABAOD//wcAgA/w/wMAAP7//wcA8ACA/////wEAD/D///8PAP7/fwAA/v///////38A8AEA4P//BwCAD/D/AwAA/v//BwDwAYD/////AYAP8P///w8A/v9/AAD+////////fwDwAQDg//8HAIAP8P8DAAD+//8HAPADwP////8DwA/w////DwD+/38AAP7///////9/APABAOD//wcAgA/w/wcAAP///wcA8APw/////w/AD/D///8PAP7/fwAA/gD4/wfA/38A8AEA4P//BwCAD/D/AwAA/v//BwDwB/z/////P+AP8P///w8A/v9/AAB+AOD/AwD/fwDwAQDg//8HAIAP8P8DAAD+//8HAPAH/v////9/4A/w////DwD+/38AAD4A4P8BAP9/APADAPD//w8AwA/w/wMAAP7//wcA8I/////////xD/D///8PAP7/fwAAPgDg/wEA/38A8AcA+P//HwDgD/D/AwAA/v//BwDw//////////8P8P///w8A/v9/AAA+AOD/AQD/fwDw//////////8P8P8DAAD+//8HAPD//////////w/w////DwD+/38AAD4A4P8BAP9/APD//////////w/w/wMAAP7//wcA8P//////////D/D///8PAP7/fwAAPgDg/wEA/38A8A8AAAAAAADwD/D/AwAA/v//BwDw//////////8P8P///w8A/v9/AAA+AOD/AQD/fwDwBwAAAAAAAOAP8P8DAAD+//8HAPD//////////w8AAAAAAAD+/38AAD4A4P8BAP9/APAHAAAAAAAA4A/w/wMAAP7//wcA8A8AAAAAAADwDwAAAAAAAP7/fwAAPgDg/wEA/38A8AcAAAAAAADgD/D/AwAA/v//BwDwBwAAAAAAAOAPAAAAAAAA/v9/AAA+AOD/AQD/fwDwBwAAAAAAAOAP8P8HAAD///8HAPAHAAAAAAAA4A8AAAAAAAD+/38AAD4A4P8BAP9/APAHAAAAAAAA4A/w/////////wcA8AcAAAAAAADgDwAAAAAAAP7/fwAAPgDg/wEA/38A8AcAAAAAAADgD/D/////////BwDwBwAAAAAAAOAPAAAAAAAA/v9/AAA/AOD/AQD/fwDwBwAAAAAAAOAP8P////////8HAPAHAAAAAAAA4A8AAAAAAAD+/38A8H8A4P8DAP9/APAHAAAAAAAA4A/w/////////wcA8AcAAAAAAADgDwAAAAAAAP7/fwDw/wD4/wfA/38A8AcAAAAAAADgD/D/////////BwDwBwAAAAAAAOAPAAAAAAAA/v9/APD/////////fwDwBwAAAAAAAOAP8P////////8HAPAHAAAAAAAA4A8AAAAAAAD+/38A8P////////9/APAHAAAAAAAA4A/w/////////wcA8AcAAAAAAADgDwAAAAAAAP7/fwDw/////////38A8AcAAAAAAADgD/D/////////BwDwBwAAAAAAAOAPAAAAAAAA////APD//////////wDwBwAAAAAAAOAP8P////////8HAPAHAAAAAAAA4A8AAAAAAPD///8P8P//////////D/AHAAAAAAAA4A/w/////////wcA8AcAAAAAAADgDwAAAAAA8P///w/w//////////8P8AcAAAAAAADgD/D/////////BwDwBwAAAAAAAOAPAAAAAADw////D/D//////////w/wBwAAAAAAAOAP8P////////8HAPAHAAAAAAAA4A8AAAAAAPD///8P8P//////////D/AHAAAAAAAA4A/w/////////wcA8AcAAAAAAADgDwAAAAAA8P///w/w//////////8P8A8AAAAAAADwD/D/////////BwDwBwAAAAAAAOAPAAAAAADw////D/D//////////w/w//////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=",pillars:[]},game:{top:3.7,h:4,rooms:[["WORK FLOOR",8,0,32,16,.647,.51,.349],["MEETING",0,8,8,16,.43,.346,.251],["REVIEW",0,0,8,8,.472,.381,.277],["MEETING",32,8,40,16,.415,.335,.24],["SOUND",32,0,40,8,.48,.389,.29],["HALLWAY",0,16,40,20,.94,.721,.472],["LIFT LOBBY",12,20,28,24,.841,.655,.438],["LIFT A",12,24,16,28,.391,.303,.207],["STAIRS",16,24,24,28,.628,.499,.354],["LIFT B",24,24,28,28,.375,.291,.2],["SERVERS",0,20,8,28,.186,.152,.115],["LOUNGE",32,20,40,28,.436,.347,.249],["LINK",8,20,12,28,.56,.435,.294],["LINK",28,20,32,28,.568,.443,.298],["REAR HALLWAY",0,28,40,32,.876,.665,.433],["ART STUDIO",0,32,8,40,.452,.363,.264],["TEST LAB",8,32,16,40,.416,.331,.236],["WC",16,32,20,40,.356,.281,.194],["STORE",20,32,24,40,.441,.348,.24],["MOCAP",24,32,32,40,.393,.312,.224],["KITCHEN",32,32,40,40,.478,.38,.27]],fur:[["work0",11.2,2.5,270],["work1",12,2.5,90],["work2",28,2.5,270],["work0",28.8,2.5,90],["work1",11.2,4.3,270],["work2",12,4.3,90],["work0",28,4.3,270],["work1",28.8,4.3,90],["work2",11.2,6.1,270],["work0",12,6.1,90],["work1",28,6.1,270],["work2",28.8,6.1,90],["work0",11.2,8.7,270],["work1",12,8.7,90],["work2",28,8.7,270],["work0",28.8,8.7,90],["work1",11.2,10.5,270],["work2",12,10.5,90],["work0",28,10.5,270],["work1",28.8,10.5,90],["work2",11.2,12.3,270],["work0",12,12.3,90],["work1",28,12.3,270],["work2",28.8,12.3,90],["planter",9,.9,0],["planter",9,15.1,0],["planter",31,.9,0],["planter",31,15.1,0],["conf",4,11.9,0],["screen0",4,8.2,0],["conf",36,11.9,0],["screen1",36,8.2,0],["screen2",4,7.8,180],["sofa",4,3.4,0],["armchair",1.9,4.4,315],["armchair",6.1,4.4,45],["ctable",4,5,0],["planter",1,1,0],["mixer",36,5.4,0],["screen14",36,7.8,180],["speaker",33.6,7,180],["speaker",38.4,7,180],["sofa",36,1.3,0],["planter",39,1,0],["rack",1,22.4,270],["rack",1,23.3,270],["rack",1,24.2,270],["rack",1,25.1,270],["rack",1,26,270],["rack",1,26.9,270],["rack",7,22.4,90],["rack",7,23.3,90],["rack",7,24.2,90],["rack",7,25.1,90],["rack",7,26,90],["rack",7,26.9,90],["rack",3.45,24.2,90],["rack",3.45,25.1,90],["rack",3.45,26,90],["rack",4.55,24.2,270],["rack",4.55,25.1,270],["rack",4.55,26,270],["sofa",36,26.4,180],["ctable",36,24.6,0],["armchair",33.7,24.6,270],["armchair",38.3,24.6,90],["planter",32.9,27.1,0],["planter",39.1,27.1,0],["barcab",36,21,0],["easel",1.4,38.4,150],["easel",3.2,38.9,175],["easel",5,38.7,200],["work2",6.6,35.6,90],["work0",6.6,37.6,90],["island",2.6,35.6,90],["work1",9.6,38.7,0],["work0",11.6,38.7,0],["work2",13.6,38.7,0],["screen6",15.8,35.6,90],["sofa",12.6,35.6,270],["sinks",16.48,34.7,270],["stall",16.8,38.9,180],["stall",18,38.9,180],["stall",19.2,38.9,180],["shelf",20.42,35,270],["shelf",20.42,37.6,270],["shelf",23.58,35,90],["shelf",23.58,37.6,90],["truss",28,36.2,0],["work0",25.4,34.2,270],["tripod",30.9,33.4,200],["kitchen",36,39.35,180],["island",36,36.3,0],["fridge",39.35,34.6,90],["cafetable",33.6,34.3,0]],doors:[[4,16,"h",1,"door"],[36,16,"h",1,"door"],[8,4,"v",1,"door"],[32,4,"v",1,"door"],[14,24,"h",1.2,"lift"],[26,24,"h",1.2,"lift"],[20,24,"h",1,"door"],[4,20,"h",1,"door"],[36,20,"h",1,"door"],[4,32,"h",1,"door"],[12,32,"h",1,"door"],[18,32,"h",1,"door"],[22,32,"h",1,"door"],[28,32,"h",1,"door"],[36,32,"h",1,"door"]],walk:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////8PAAD///////////8DAAAAAAAAwP//////////fwAA8P////////8AAAAA/////////w8AAP///////////wMAAAAAAADA//////////9/AADw////////fwAAAAD/////////DwAA/////////////////////////////////38AAPD//w8AAPB/AAAAAP////////8PAAD/////////////////////////////////fwAA8P//BwAA4H8AAAAA/////////w8AAP////////////////////////////////9/AADw//8DAADAfwAAAAD/////////DwAA/////////////////////////////////38AAPD//wMAAMB/AAAAAP////////8PAAD/////////////////////////////////fwAA8P//AwAAwH8AAAAA/////////w8AAP////////////////////////////////9/AADw//8DAADAfwAAAAD/////////DwAA/////////////////////////////////38AAPD//wMAAMB/AAAAAP////////8PAAD/////////////////////////////////fwAA8P//AwAAwH8AAAAA/////////w8AAP//////////////////////////////////AADw//8DAADAfwAAAAD/////////DxDAAwAAAMD/////////////////////AwAAAMABDPD//wMAAMD/AADw//////////8P8P8DAAAAwP////////////////////8DAAAAwP8P8P//AwAAwP//D/D//////////w/w/wEAAADA/////////////////////wEAAADA/w/w//8DAADA//8P8P//////////D/D/AQAAAMD/////////////////////AQAAAMD/D/D//wcAAOD//w/w//////////8P8P8BAAAAwP////////////////////8BAAAAwP8P8P//DwAA8P//D/D//////////w/w/wEAAADA/////////////////////wEAAADA/w/w//////////8P8P//////////D/D/AQAAAMD/////////////////////AQAAAMD/D/D//////////w/w//////////8P8P8BAAAAwP////////////////////8BAAAAwP8P8P//////////D/D//////////w/w/wEAAADA/////////////////////wEAAADA/w/w//////////8P8P//////////D/D/AQAAAMD/////////////////////AQAAAMD/D/D//////////w/w//////////8P8P8BAAAAwP////////////////////8BAAAAwP8P8P//////////D/D//////////w/w/wEAAADA/////////////////////wEAAADA/w/w//////////8P8P//DwAA8P//D/D/AQAAAMD/////////////////////AQAAAMD/D/D//////////w/w//8HAADg//8P8P8BAAAAwP////////////////////8BAAAAwP8P8P//////////D/D//wMAAMD//w/w/wEAAADA/////////////////////wEAAADA/w/w//////////8P8P//AwAAwP//D/D/AQAAAMD/////////////////////AQAAAMD/D/D//////////w/w//8DAADA//8P8P8BAAAAwP////////////////////8BAAAAwP8P8P//////////D/D//wMAAMD//w/w/wEAAADA/////////////////////wEAAADA/w/w//////////8P8P//AwAAwP//D/D/AwAAAMD/////////////////////AwAAAMD/D/D//////////w/w//8DAADA//8P8P8DAAAAwP////////////////////8DAAAAwP8P8P//////////D/D//wMAAMD//w/w/wEAAADA/////////////////////wEAAADA/w/w//////////8P8P/hAwAAwIf/H/j/AQAAAMD/////////////////////AQAAAMD/H/j//////////w/w/8ADAADAA/////8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP//////////////D/B/gAMAAMAB/v///wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA//////////////8P8D8ABwAA4AD8////AQAAAMD//x8AAAAAAAAAAAAA+P//AQAAAMD//////////////w/wHwAOAABwAPj///8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP//////////////D/APAPz//z8A8P///wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA//////8BAACA//8P8AcA+P//HwDg////AQAAAMD//x8AAAAAAAAAAAAA+P//AQAAAMD//////wAAAAD//w/wBwD4//8fAOAf+P8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP8f+P//AAAAAP//D/AHAHgAAB4A4A/w/wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA/w/w//8AAAAA//8P8AcAeAAAHgDgD/D/AQAAAMD//x8AAAAAAAAAAAAA+P//AQAAAMD/D/D//wAAAAD//w/wDwA8AAA8APAP8P8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP8P8P//AAAAAP//D/AfAD4AAHwA+A/w/wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA/w/w//8AAAAA//8P8D8APwAA/AD8D/D/AQAAAMD//x8AAAAAAAAAAAAA+P//AQAAAMD/D/D//wAAAAD//w/wf4A/AAD8Af4P8P8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP8P8P//AAAAAP//D/D/wD8AAPwD/w/w/wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA/w/w//8AAAAA//8P8P/hPwAA/If/D/D/AwAAAMD//x8AAAAAAAAAAAAA+P//AwAAAMD/D/D//wAAAAD//w/w//8/AAD8//8P8P8DAAAAwP//HwAAAAAAAAAAAAD4//8DAAAAwP8P8P//AAAAAP//D/D//z8AAPz//w/w/wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA/w/w//8AAAAA//8P8P//fwAA/v//D/D/AQAAAMD//x8AAAAAAAAAAAAA+P//AQAAAMD/D/D//wAAAAD//w/w//9/AAD+//8P8P8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP8P8P//AAAAAP//D/D//////////w/w/wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA/w/w//8AAAAA//8P8P//////////D/D/AQAAAMD//x8AAAAAAAAAAAAA+P//AQAAAMD/D/D//wAAAAD//w/w//////////8P8P8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP8P8P//AAAAAP//D/D//////////w/w/wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA/w/w//8BAACA//8P8P//////////D/D/AQAAAMD//x8AAAAAAAAAAAAA+P//AQAAAMD/D/D//////////w/w//////////8P8P8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP8P8P//////////D/D//////////w/w/wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA/w/w//////////8P8P//////////D/D/AQAAAMD//x8AAAAAAAAAAAAA+P//AQAAAMD/D/D//////////w/w//////////8P8P8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP8P8P//////////D/D//////////w/w/wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA/w/wD/D/////D/AP8P//////////D/D/AQAAAMD//x8AAAAAAAAAAAAA+P//AQAAAMD/D/AH4P////8H4A/w//////////8P8P8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP8P8Afg/////wfgD/D//////////w/w/wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA/w/wB+D/////B+AP8P//////////D/D/AwAAAMD//x8AAAAAAAAAAAAA+P//AwAAAMD/D/AH4P////8H4A/w//////////8P8P8DAAAAwP//HwAAAAAAAAAAAAD4//8DAAAAwP8P8Afg/////wfgD/D//////////w/w//////////8fAAAAAAAAAAAAAPj//////////w/wB+D/////B+AP8P//////////D/D//////////x8AAAAAAAAAAAAA+P//////////D/AH4P////8H4A/w//////////8P8P//////////HwAAAAAAAAAAAAD4//////////8P8Afg/////wfgD/D//////////w/w//////////8fAAAAAAAAAAAAAPj//////////w/wD/D/////D/AP8B8AAAAAAAD4D/D//////////x8AAAAAAAAAAAAA+P//////////D/AfAAAAAAAA+A8AAAAAAAAAAAAA8P//////////HwAAAAAAAAAAAAD4//////////8PAAAAAAAAAAAAAAAAAAAAAAAAAADw/wMAAADA//8fAAAAAAAAAAAAAPj//wMAAADA/w8AAAAAAAAAAAAAAAAAAAAAAAAAAPD/AwAAAMD//x8AAAAAAAAAAAAA+P//AwAAAMD/DwAAAAAAAAAAAAAAAAAAAAAAAAAA8P8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP8PAAAAAAAAAAAAAAAAAAAAAAAAAADw/wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA/w8AAAAAAAAAAAAAAAAAAAAAAAAAAPD/AQAAAMD//x8AAAAAAAAAAAAA+P//AQAAAMD/DwAAAAAAAAAAAAAAAAAAAAAAAAAA8P8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP8PAAAAAAAAAAAAAAAAAAAAAAAAAADw/wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA/w8AAAAAAAAAAAAA8B8AAAAAAAD4D/D/AQAAAMD//x8AAAAAAAAAAAAA+P//AQAAAMD/D/AfAAAAAAAA+A/w//////////8P8P8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP8P8P//////////D/D//////////w/w/wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA/w/w//////////8P8P//////////D/D/AQAAAMD//x8AAAAAAAAAAAAA+P//AQAAAMD/D/D//////////w/w//////////8P8P8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP8P8P//////////D/D//////////w/w/wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA/w/w//////////8P8P//AAAAAP//D/D/AQAAAMD//x8AAAAAAAAAAAAA+P//AQAAAMD/D/D//wAAAAD//w/w//8AAAAA//8P8P8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP8P8P//AAAAAP//D/D/fwAAAAD+/w/w/wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA/w/w/38AAAAA/v8P8P9/AAAAAP7/D/D/AQAAAMD//x8AAAAAAAAAAAAA+P//AQAAAMD/D/D/fwAAAAD+/w/w/38AAAAA/v8P8P8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP8P8P9/AAAAAP7/D/D/fwAAAAD+/w/w/wMAAADA//8fAAAAAAAAAAAAAPj//wMAAADA/w/w/38AAAAA/v8P8P9/AAAAAP7/D/D/AwAAAMD//x8AAAAAAAAAAAAA+P//AwAAAMD/D/D/fwAAAAD+/w/w/38AAAAA/v8P8P8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP8P8P9/AAAAAP7/D/D/fwAAAAD+/w/w/wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA/w/w/38AAAAA/v8P8P9/AAAAAP7/D/D/AQAAAMD//x8AAAAAAAAAAAAA+P//AQAAAMD/D/D/fwAAAAD+/w/w/38AAAAA/v8P8P8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP8P8P9/AAAAAP7/D/D/fwAAAAD+/w/w/wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA/w/w/38AAAAA/v8P8P9/AAAAAP7/D/D/AQAAAMD//x8AAAAAAAAAAAAA+P//AQAAAMD/D/D/fwAAAAD+/w/w/38AAAAA/v8P8P8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP8P8P9/AAAAAP7/D/D/fwAAAAD+/w/w/wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA/w/w/38AAAAA/v8P8P9/AAAAAP7/D/D/AQAAAMD//x8AAAAAAAAAAAAA+P//AQAAAMD/D/D/fwAAAAD+/w/w/38AAAAA/v8P8P8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP8P8P9/AAAAAP7/D/D/fwAAAAD+/w/w/wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA/w/w/38AAAAA/v8P8P9/AAAAAP7/D/D/AQAAAMD//x8AAAAAAAAAAAAA+P//AQAAAMD/D/D/fwAAAAD+/w/w/38AAAAA/v8P8P8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP8P8P9/AAAAAP7/D/D/fwAAAAD+/w/w/wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA/w/w/38AAAAA/v8P8P9/AAAAAP7/D/D/AQAAAMD//x8AAAAAAAAAAAAA+P//AQAAAMD/D/D/fwAAAAD+/w/w/38AAAAA/v8P8P8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP8P8P9/AAAAAP7/D/D/fwAAAAD+/w/w/wMAAADA//8fAAAAAAAAAAAAAPj//wMAAADA/w/w/38AAAAA/v8P8P9/AAAAAP7/D/D/AwAAAMD//x8AAAAAAAAAAAAA+P//AwAAAMD/D/D/fwAAAAD+/w/w/38AAAAA/v8P8P8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP8P8P9/AAAAAP7/D/D/fwAAAAD+/w/w/wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA/w/w/38AAAAA/v8P8P9/AAAAAP7/D/D/AQAAAMD//x8AAAAAAAAAAAAA+P//AQAAAMD/D/D/fwAAAAD+/w/w/38AAAAA/v8P8P8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP8P8P9/AAAAAP7/D/D/fwAAAAD+/w/w/wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA/w/w/38AAAAA/v8P8P9/AAAAAP7/D/D/AQAAAMD//x8AAAAAAAAAAAAA+P//AQAAAMD/D/D/fwAAAAD+/w/w/38AAAAA/v8P8P8BAAAAwP//HwAAAAAAAAAAAAD4//8BAAAAwP8P8P9/AAAAAP7/D/D/fwAAAAD+/w/w/wEAAADA//8fAAAAAAAAAAAAAPj//wEAAADA/w/w/38AAAAA/v8P8P9/AAAAAP7/D/D/AQAAAMD/////////////////////AQAAAMD/D/D/fwAAAAD+/w/w/38AAAAA/v8P8P8BAAAAwP////////////////////8BAAAAwP8P8P9/AAAAAP7/D/D/fwAAAAD+/w/w/wEAAADA/////////////////////wEAAADA/w/w/38AAAAA/v8P8P9/AAAAAP7/D/D/AQAAAMD/////////////////////AQAAAMD/D/D/fwAAAAD+/w/w/38AAAAA/v8P8P8BAAAAwP////////////////////8BAAAAwP8P8P9/AAAAAP7/D/D/fwAAAAD+/w/w/wEAAADA/////////////////////wEAAADA/w/w/38AAAAA/v8P8P9/AAAAAP7/D/D/AQAAAMD/////////////////////AQAAAMD/D/D/fwAAAAD+/w/w/38AAAAA/v8P8P8BAAAAwP////////////////////8BAAAAwP8P8P9/AAAAAP7/D/D/fwAAAAD+/w/w/wMAAADA/////////////////////wMAAADA/w/w/38AAAAA/v8P8P9/AAAAAP7/D/D/AwAAAMD/////////////////////AwAAAMD/D/D/fwAAAAD+/w/w/38AAAAA/v8P8P////////////////////////////////////8P8P9/AAAAAP7/D/D/fwAAAAD+/w/w/////////////////////////////////////w/w/38AAAAA/v8P8P9/AAAAAP7/D/D/////////////////////////////////////D/D/fwAAAAD+/w/w/38AAAAA/v8P8P////////////////////////////////////8P8P9/AAAAAP7/D/D/fwAAAAD+/w/w/////////////////////////////////////w/w/38AAAAA/v8P8P9/AAAAAP7/D/D/////////////////////////////////////D/D/fwAAAAD+/w/w/38AAAAA/v8P8P////////////////////////////////////8P8P9/AAAAAP7/D/D/fwAAAAD+/w/w/////////////////////////////////////w/w/38AAAAA/v8P8P9/AAAAAP7/D/D/////////////////////////////////////D/D/fwAAAAD+/w/w/38AAAAA/v8P8P////////////////////////////////////8P8P9/AAAAAP7/D/D/fwAAAAD+/w/w/////////////////////////////////////w/w/38AAAAA/v8P8P9/AAAAAP7/DxDA//////////////////////////////////8BDPD/fwAAAAD+/w/w/38AAAAA/v8PAAD//////////////////////////////////wAA8P9/AAAAAP7/D/D//wAAAAD//w8AAP////////////////////////////////9/AADw//8AAAAA//8P8P//AAAAAP//DwAA/////////////////////////////////38AAPD//wAAAAD//w/w//////////8PAAD/////////////////////////////////fwAA8P//////////D/D//////////w8AAP////////////////////////////////9/AADw//////////8P8P//////////DwAA/////////////////////////////////38AAPD//////////w/w//////////8PAAD/////////////////////////////////fwAA8P//////////D/D//////////w8AAP////////////////////////////////9/AADw//////////8P8P//////////DwAA/////////////////////////////////38AAPD//////////w/w//////////8PAAD/////////////////////////////////fwAA8P//////////D/D//////////w8AAP//////////////////////////////////AADw//////////8PAAAAAPAPAAAAAAAAAAAAAAAAAAAAAOD/////BwAAAAAAAAAAAAAAAAAAAADwDwAAAAAAAAAA4AcAAAAAAAAAAAAAAAAAAAAAwP////8DAAAAAAAAAAAAAAAAAAAAAOAHAAAAAAAAAADgBwAAAAAAAAAAAAAAAAAAAADA/////wMAAAAAAAAAAAAAAAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAAAAAAAAAAAAAAMD/////AwAAAAAAAAAAAAAAAAAAAADgBwAAAAAAAAAA4AcAAAAAAAAAAAAAAAAAAAAAwP////8DAAAAAAAAAAAAAAAAAAAAAOAHAAAAAAAAAADgBwAAAAAAAAAAAAAAAAAAAADA/////wMAAAAAAAAAAAAAAAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAAAAAAAAAAAAAAMD/////AwAAAAAAAAAAAAAAAAAAAADgBwAAAAAAAAAA8A8AAAAAAAAAAAAAAAAAAAAA4P////8HAAAAAAAAAAAAAAAAAAAAAPAPAAAAAPD///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w8AAAAA8A8AAAAA+P///x/4////////////////////////H/j///8fAAAAAPAPAAAAAAAAAADgBwAAAADw////D/D///////////////////////8P8P///w8AAAAA4AcAAAAAAAAAAOAHAAAAAPD///8P8P///////////////////////w/w////DwAAAADgBwAAAAAAAAAA4AcAAAAA8P///w/w////////////////////////D/D///8PAAAAAOAHAAAAAAAAAADgBwAAAADw////D/D///////////////////////8P8P///w8AAAAA4AcAAAAAAAAAAOAHAAAAAPD///8P8P///////////////////////w/w////DwAAAADgBwAAAAAAAAAA4AcAAAAA8P///w/w////////////////////////D/D///8PAAAAAOAHAAAAAAAAAADwDwAAAADw////D/D///////////////////////8P8P///w8AAAAA8A8AAAAA8P//////////D/D///8P8P///////////////////////w/w////D/D//////////w/w//////////8P8P///w/w////////////////////////D/D///8P8P//BwAA4P//D/D//////////w/w////D/D///////////////////////8P8P///w/w//8DAADA//8P8P//////////D/D///8P8P///////////////////////w/w////D/D//wMAAMD//w/w//////////8P8P///w/w////////////////////////D/D///8P8P//AwAAwP//D/D//////////w/w////D/D///////////////////////8P8P///w/w//8DAADA//8P8P//////////D/D///8P8P///////////////////////w/w////D/D//wMAAMD//w/w//////////8P8P///w/w////////////////////////D/D///8P8P//AwAAwP//D/D//////////w/w////D/D///////////////////////8P8P///w/w//8DAADA//8P8P//////////D/D///8P8P///////////////////////w/w////D/D//wMAAMD//w/w//////////8P8P///w/w////////////////////////D/D///8P8P//BwAA4P//D/D//////////w/w////D/D///////////////////////8P8P///w/w//////////8P8P//////////D/D///8P8P///////////////////////w/w////D/D//////////w/w//////////8P8P///w/w////////////////////////D/D///8P8P//////////DwAA/v////9/AADw////D/D///////////////////////8P8P///w/w//////////8PAAD+/////38AAPD///8P8P///////////////////////w/w////D/D//////////w8AAP7/////fwAA8P///w/w////////////////////////D/D///8P8P//////////DwAA/v////9/AADw////D/D///////////////////////8P8P///w/w//////////8PAAD+/////38AAPD///8P8P///////////////////////w/w////D/D//////////w8AAP7/////fwAA8P///w/w////////////////////////D/D///8P8P//////////DwAA/v////9/AADw////D/D///////////////////////8P8P///w/w//////////8PAAD+/////38AAPD///8P8P///////////////////////w/w////D/D//////////w8AAP7/////fwAA8P///w/w////////////////////////D/D///8P8P//////////DwAA/v////9/AADw////D/D///////////////////////8P8P///w/w//////////8PAAD+/////38AAPD///8P8P///////////////////////w/w////D/D//////////w8AAP7/////fwAA8P///w/w////////////////////////D/D///8P8P//////////DwAA/v////9/AADw////D/D///////////////////////8P8P///w/w//////////8PAAD+/////38AAPD///8P8P///////////////////////w/w////D/D//////////w8AAP7/////fwAA8P///w/w////////////////////////D/D///8P8P//////////DwAA/v////9/AADw////D/D///////////////////////8P8P///w/w//////////8PAAD+/////38AAPD///8P8P///////////////////////w/w////D/D//////////w8AAP7/////fwAA8P///w/w////////////////////////D/D///8P8P//////////DwAA/g8AAPB/AADw////DwCA/wEAAAAAAPAPAAAAAACA/wEA8P///w/w//////////8PAAD+DwAA8H8AAPD///8PAAD/AAAAAAAA4AcAAAAAAAD/AADw////D/D//////////w8AAP4HAADgfwAA8P///w8AAP8AAAAAAADgBwAAAAAAAP8AAPD///8P8P//////////DwAA/gcAAOB/AADw////DwAA/wAAAAAAAOAHAAAAAAAA/wAA8P///w/wD8D/////A/APAAD+BwAA4H8AAPD///8PAAD/AAAAAAAA4AcAAAAAAAD/AADw////D/AHgH8AAP4B4A8AAP4HAADgfwAA8P///w8AAP8AAAAAAAAAAAAAAAAAAP8AAPD///8P8AMAfwAA/gDADwAA/gcAAOB/AADw////DwAA/wAAAAAAAAAAAAAAAAAA/wAA8P///w/wAwA/AAD8AMAPAAD+BwAA4H8AAPD///8PAID/AQAAAAAAAAAAAAAAAID/AQDw////D/ADAD8AAPwAwA8AAP4HAADgfwAA8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8AMAPwAA/ADADwAA/gcAAOB/AADw////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/wAwA/AAD8AMAPAAD+DwAA8H8AAPD///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/ADAD8AAPwAwA8AAP4HAADgfwAA8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8AMAPwAA/ADADwAA/gcAAOB/AADw////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/wAwA/AAD8AMAPAAD+BwAA4H8AAPD///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/ADAD8AAPwAwA8AAP4HAADgfwAA8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8AMAfwAA/gDADwAA/gcAAOB/AADw////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/wB4B/AAD+AeAPAAD+BwAA4H8AAPD///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/D//////////w8AAP4HAADgfwAA8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8P//////////DwAA/gcAAOB/AADw////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/w//////////8PAAD+DwAA8H8AAPD///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/D//////////w8AAP4HAADgfwAA8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8P//////////DwAA/gcAAOB/AADw////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/w//8PAADw//8PAAD+BwAA4H8AAPD///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/D//wcAAOD//w8AAP4HAADgfwAA8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8P//AwAAwP//DwAA/gcAAOB/AADw////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/w//8DAADA//8PAAD+BwAA4H8AAPD///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/D//wMAAMD//w8AAP4HAADgfwAA8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8P//AwAAwP//DwAA/gcAAOB/AADw////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/w//8DAADA//8PAAD+DwAA8H8AAPD///8P8P///w8AAAAAAAAAAAAA8P///w/w////DwDA/wMAAMD/AwAAAP4PAADwfwAA8P///w/w////DwAAAAAAAAAAAADw////D/D///8PAID/AwAAwP8BAAAA/v////9/AADw////D/D///8PAAAAAAAAAAAAAPD///8P8P///w8AAP8DAADA/wAAAAD+/////38AAPD///8P8P///w8AAAAAAAAAAAAA8P///w/w////DwAA/wMAAMD/AAAAAP7/////fwAA8P///w/w////DwAAAAAAAAAAAADw////D/D///8PAAD/AwAAwP8AAAAA/v////9/AADw////D/D///8PAAAAAAAAAAAAAPD///8P8P///w8AAP8HAADg/wAAAAD+/////38AAPD///8P8P///w8AAAAAAAAAAAAA8P///w/w////DwAA/w8AAPD/AAAAAP7/////fwAA8P///w/w////DwAAAAAAAAAAAADw////D/D///8PAAD///////8AAAAA/v////9/AADw////D/D///8PAAAAAAAAAAAAAPD///8P8P///w8AAP///////wAAAAD+/////38AAPD///8P8P///w8AAAAAAAAAAAAA8P///w/w////DwAA////////AAAAAP7/////fwAA8P///w/w////DwAAAAAAAAAAAADw////D/D///8PAAD///////8AAPD//////////w/w////D/D///8PAAAAAAAAAAAAAPD///8P8P///w8AAP///////wAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAA+P///x8AAAAAAAAAAAAAAAAAAAAAAAAAAPj///8fAAAAAAAAAAAAAPD///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w8AAAAA8A8AAAAAAAAAAPAPAAAAAAAA/wAAAAD/AAAAAAAA8A8AAAAAAAAAAPAPAAAAAAAAAADgBwAAAAAAAAAA4AcAAAAAAAB+AAAAAH4AAAAAAADgBwAAAAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAAADgBwAAAAAAAH4AAAAAfgAAAAAAAOAHAAAAAAAAAADgBwAAAAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAfgAAAAB+AAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAAADgBwAAAAAAAAAA4AcAAAAAAAB+AAAAAH4AAAAAAADgBwAAAAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAAADgBwAAAAAAAH4AAAAAfgAAAAAAAOAHAAAAAAAAAADgBwAAAAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAfgAAAAB+AAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAAADwDwAAAAAAAAAA8A8AAAAAAAD/AAAAAP8AAAAAAADwDwAAAAAAAAAA8A8AAAAA8P//////////D/D//////////w/w////D/D///8P8P//////////D/D//////////w/w//////////8P8P//////////D/D///8P8P///w/w//////////8P8P//////////D/D//////////w/w//////////8P8P///w/w////D/D//////////w/w//////////8P8P//////////D/D//////////w/w////D/D///8P8P/////////hD/D//////////w/w//////////8P8P//////////D/D///8P8P///w/w/////////4EP8P//////////D/D//////////w/w//////////8H8P///w/w////D/Dh////////AAzw//////////8P8P//////////D/D//////////wcA/v//D/D///8P8MD///////8AAPD//////////w/w//////////8P8P//////////BwD8//8P8P///w9wgP///////wAA8P//////////D/D//////////w/w//////////8HAPz//w/w////DwAA8P////9/AADw//////////8P8P//////////D/D//////////wcA/P//D/D///8PAADw/////38AAPAAAP///////w/w//////////8P8P//////////BwD8//8P8P///w8AAPD/////PwAIcAAA/v//////D/D//////////w/w//////////8HAPz//w/w////DwAA8P////8/AAgwAAD8//////8P8P//////////D/D//////////wcA/P//DwD///8AAADw/////z8ADDAAAPz//////w/w//////////8P8P//////////BwD8//8PAP7/fwAAAPD/////PwAMMAAA/P//////D/D//////////w/w//////////8HAPz//w8A/v9/AAAA8P//////AAwwAAD8/////x8A8P//////////D/D//////////wcA/P//DwD+/38AAADw//////8HDjAAAPz/////DwDw//////////8P8P//////////BwD8//8PAP7/fwAAAPD//////x8OMAAA/P////8PAPD/DwD//////w/w//////////8HAPz//w8A/v9/AAAA8P///////w8wAAD8/////wcA8P8HAP7/////D/D/////Afj//wcA/P//DwD+/38AAADw////////DzAAAPz/////BwDw/wcA/v////8P8P////8A8P//BwD8//8PAP7/fwAAAPD///////8PMAAA/P////8HAPD/BwD+/////w/w////fwDg//8HAPz//w8A/v9/AAAA8P///////w8wAAD8/////wcA8P8HAP7/////D/D///9/AOD//wcA/P//DwD+/38AAADw////////DzAAAPz/////BwDw/wcA/v//DwAA8P///38A4P//BwD8//8PAP7/fwAAAPD///////8PMAAA/P////8HAPD/BwD+//8PAADw////fwDg//8HAPz//w8A/v9/AAAA8P///////w8wAAD8/////wcA8P8HAP7//wcAAPD///9/AOD//wcA/P//DwD+/38AAADw////////DzAAAPz/////BwDw/wcA/v//BwAA8P///38A4P//BwD8//8PAP7/fwAAAPD///////8PMAAA/P////8HAPD/BwD+//8HAADw////fwDg//8HAPz//w8A/v9/AAAA8P///////w8wAAD8/////wcA8P8HAP7//wcAAPD///9/AOD//wcA/P//DwD+/38AAADw////////D3AAAP7/////BwDw/wcA/v//BwAA8P///38A4P//BwD8//8PAP7/fwDw//////////8P8AAA//////8PAPD/BwD+//8HAADw////fwDg//8HAPz//w8A/v9/APD//////////w/w/////////x8A8P8HAP7//wcAAPD///9/AOD//wcA/P//DwD+/38A8P//////////D/D//////////w/w/wcA/v//BwAA8P///38A4P//BwD8//8PAP7/fwDw//////////8P8P//////////D/D/BwD+//8HAADw////fwDg//8HAPz//w8A/v9/APD//////////w/w//8DAADA//8P8P8HAP7//wcAAPD///9/AOD//wcA/P//DwD+/38A8P//////////D/D//wEAAID//w/w/wcA/v//BwAA8P///38A4P//BwD8//8PAP7/fwDw//////////8P8P//AQAAgP//D/D/BwD+//8HAADw////fwDg//8HAPz//w8A/v9/APD//////////w/w//8BAACA//8P8P8HAP7//wcAAPD///9/AOD//wcA/P//DwD+/38A8P//////////D/D//wEAAID//w/w/wcA/v//BwAA8P///38A4P//BwD8//8PAP7/fwDw//////////8P8P//AQAAgP//D/D/BwD+//8HAADw////fwDg//8HAPz//w8A/v9/APD//////////w/w//8BAACA//8P8P8HAP7//wcAAPD///9/AOD//wcA/v//DwD+/38A8P//////////D/D//wEAAID//w/w/wcA/v//DwAA8P///38A4P//B/D///8PAP7/fwDw//////////8P8P//AQAAgP//D/D/BwD+//8PAADw////fwDg//8H8P///w8A/v9/APD//////////w/w//8BAACA//8P8P8HAP7//w8AAPD///9/AOD//wfw////DwD+/38A8P//////////D/D//wEAAID//w/w/wcA/v//DwAA8P///38A4P//B/D///8PAP7/fwDw//////////8P8P//AQAAgP//D/D/BwD+//8HAADw/////wDw//8H8P///w8A/v9/APD//////////w/w//8BAACA//8P8P8HAP7//wcAAPD/////Afj//wfw////DwD+/38A8P//////////D/D//wMAAMD//w/w/w8A////BwAA8P//////////B/D///8PAP7/fwDw//////////8P8P//////////D/D///////8HAADw//////////8H8P///w8A/v9/APD//////////w/w//////////8P8P///////wcAAPAAAA8A8AAA/wfw////DwD+/38A8P//////////D/D//////////w/w////////BwAAMAAAAAAAAAD8B/D///8PAP7/fwDw//////////8P8P//////////D/D///////8HAAAwAAAAAAAAAPwH8P///w8A/v9/APD//////////w/w//////////8P8P///////wcAADAAAAAAAAAA/Afw////DwD+/38A8P//////////D/D//////////w/wf/7/////BwAAMAAAAAAAAAD8B/D///8PAP7/fwDw//////////8P8P//////////D/Af/P////8HAAAwAAAAAAAAAPwH8P///w8A/v9/APD//////////w/w//////////8P8A/8/////wcAADAAAAAAAAAA/AcAAAAAAAD+/38A8P//////////D/D//////////w/wA/j/////BwAAMAAAAAAAAAD8BwAAAAAAAP7/fwDw//////////8P8P//////////D/AA+P//P/wHAAAwAAAAAAAAAPwHAAAAAAAA/v9/APD//////////w/w//////////8PcADw//8f8AcAADAAAAAAAAAA/AcAAAAAAAD+/38A8P//////////D/D//////////w8wAOD//x+ABwAAMAAAAAAAAAD8BwAAAAAAAP7/fwDw//////////8P8P//////////DzAA4AfADwAGAAAwAAAAAAAAAPwPAAAAAAAA/v9/APD//////////w/w//////////8PcADAAcAPAAwAADAAAAAAAAAA/A8AAAAAAAD+/38A8P//////////D/D//////////w9wAMABwA8ADgAAMAAAAAAAAAD8DwAAAAAAAP7/fwDw//////////8P8P//////////D/AA4AHABwD+/w8wAAAAAAAAAPwPAAAAAAAA/v9/APD//////////w/w//////////8P8AHwAcAHAP7/DzAAAAAAAAAA/A8AAAAAAAD+/38A8OH///////+HD/D//////////w/wAfwBwAcA//8PMAAAAAAAAAD8DwAAAAAAAP7/fwDwwP///////wMPMAAAAAAAAAAADPAD/wOAAwD//w8wAAAAAAAAAPwPAAAAAAAA////AHCA////////AQ4wAAAAAAAAAAAM8IP/A4AHAP//DzAAAAAAAAAA/A8AAAAAAPD///8PcID///////8BDjAAAAAAAAAAAAzw5/8DgB+A//8PMAAAAAAAAAD8DwAAAAAA8P///w9wgP///////wEOMAAAAAAAAAAADPD//wOA/4D//w8wAAAAAAAAAPwPAAAAAADw////D3CA////////AQ4wAAAAAAAAAAAM8P//A4D/w///D/AAAA8A8AAA/w8AAAAAAPD///8P8MD///////8DDzAAAAAAAAAAAAzw//8D4P////8P8P//////////DwAAAAAA8P///w/w4f///////4cPMAAAAAAAAAAADPD//////////w/w//////////8PAAAAAADw////D/D//////////w8wAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=",pillars:[]},vault:{top:3.7,h:4,rooms:[["LIFT LOBBY",12,20,28,24,.531,.421,.29],["LIFT A",12,24,16,28,.363,.286,.194],["STAIRS",16,24,24,28,.652,.518,.363],["LIFT B",24,24,28,28,.363,.286,.194],["HIDDEN VAULT",4,4,36,20,.257,.254,.293]],fur:[["goldrack",5,6,270],["goldrack",5,8.4,270],["goldrack",5,10.8,270],["goldrack",5,13.2,270],["goldrack",5,15.6,270],["goldrack",5,18,270],["goldrack",35,6,90],["goldrack",35,8.4,90],["goldrack",35,10.8,90],["goldrack",35,13.2,90],["goldrack",35,15.6,90],["goldrack",35,18,90],["stand",11,11.5,0],["stand",29,11.5,0],["stand",11,16,0],["stand",29,16,0]],doors:[[14,24,"h",1.2,"lift"],[26,24,"h",1.2,"lift"],[20,24,"h",1,"door"],[20,20,"h",4,"main"]],walk:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P///////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P//////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+//////////9/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P////////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/////////////z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg////////////////BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz///////////////8/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD//////////////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P//////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+//////////////////9/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/////////////////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD/////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P////////////////////8/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP///////////////////////wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg////////////////////////BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj///////////////////////8fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P///////////////////////z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP//////////////////////////AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA//////////////////////////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD//////////////////////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P//////////////////////////HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8//////////////////////////8/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/////////////////////////////wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD/////////////////////////////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P////////////////////////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/////////////////////////////x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz/////////////////////////////PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v////////////////////////////9/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP///////////////////////////////wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA////////////////////////////////AwAAAAAAAAAAAAAAAAAAAAAA8P//////////////////////////////////////////////////DwAAAAAAAAAAAADw//////////////////////////////////////////////////8PAAAAAAAAAAAAAPD//////////////////////////////////////////////////w8AAAAAAAAAAAAAMOD///////////////////////////////////////////////8DDAAAAAAAAAAAAAAQgP///////////////////////////////////////////////wEIAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAID///////////////////////////////////////////////8BAAAAAAAAAAAAAAAAgP///////////////////////////////////////////////wEAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAID///////////////////////////////////////////////8BAAAAAAAAAAAAAAAAgP///////////////////////////////////////////////wEAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA//////////////////8/AAAAAAAA/P//////////////////AAAAAAAAAAAAAAAAAAD//////////////////z8AAAAAAAD8//////////////////8AAAAAAAAAAAAAAAAAAP//////////////////PwAAAAAAAPz//////////////////wAAAAAAAAAAAAAAAAAA//////////////////8/AAAAAAAA/P//////////////////AAAAAAAAAAAAAAAAAAD//////////////////z8AAAAAAAD8//////////////////8AAAAAAAAAAAAAAAAAAP//////////////////PwAAAAAAAPz//////////////////wAAAAAAAAAAAAAAAAAA//////////////////8/AAAAAAAA/P//////////////////AAAAAAAAAAAAAAAAAAD///////8A8P///////z8AAAAAAAD8////////DwD///////8AAAAAAAAAAAAAAAAAAP//////fwDg////////PwAAAAAAAPz///////8HAP7//////wAAAAAAAAAAAAAAAAAA//////8/AOD///////8/AAAAAAAA/P///////wMA/v//////AAAAAAAAAAAAAAAAAAD//////z8A4P///////z8AAAAAAAD8////////AwD+//////8AAAAAAAAAAAAAAAAAAP//////PwDg////////PwAAAAAAAPz///////8DAP7//////wAAAAAAAAAAAAAAAAAA//////8/AOD///////8/AAAAAAAA/P///////wMA/v//////AAAAAAAAAAAAAAAAAAD//////z8A4P///////z8AAAAAAAD8////////AwD+//////8AAAAAAAAAAAAAAAAAAP//////PwDg////////PwAAAAAAAPz///////8DAP7//////wAAAAAAAAAAAAAAAAAA//////8/AOD///////8/AAAAAAAA/P///////wMA/v//////AAAAAAAAAAAAAAAAAAD//////z8A4P///////z8AAAAAAAD8////////AwD+//////8AAAAAAAAAAAAAAAAAAP//////PwDg////////PwAAAAAAAPz///////8DAP7//////wAAAAAAAAAAAAAAAAAA//////8/AOD///////8/AAAAAAAA/P///////wMA/v//////AAAAAAAAAAAAAAAAAID//////z8A4P///////z8AAAAAAAD8////////AwD+//////8BAAAAAAAAAAAAAAAAgP//////PwDg////////PwAAAAAAAPz///////8DAP7//////wEAAAAAAAAAAAAAAAAA//////9/AOD///////8/AAAAAAAA/P///////wcA/v//////AAAAAAAAAAAAAAAAAAD//////////////////z8AAAAAAAD8//////////////////8AAAAAAAAAAAAAAAAAAP//////////////////PwAAAAAAAPz//////////////////wAAAAAAAAAAAAAAAAAA//////////////////8/AAAAAAAA/P//////////////////AAAAAAAAAAAAAAAAAAD//////////////////z8AAAAAAAD8//////////////////8AAAAAAAAAAAAAAAAAAP//////////////////PwAAAAAAAPz//////////////////wAAAAAAAAAAAAAAAAAA//////////////////8/AAAAAAAA/P//////////////////AAAAAAAAAAAAAAAAAAD//////////////////z8AAAAAAAD8//////////////////8AAAAAAAAAAAAAAAAAAP//////////////////PwAAAAAAAPz//////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAACA////////////////////////////////////////////////AQAAAAAAAAAAAAAAAID///////////////////////////////////////////////8BAAAAAAAAAAAAAAAAgP///////////////////////////////////////////////wEAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////8A8P//////////////////////////DwD///////8AAAAAAAAAAAAAAAAAAP//////fwDg//////////////////////////8HAP7//////wAAAAAAAAAAAAAAAAAA//////8/AOD//////////////////////////wMA/v//////AAAAAAAAAAAAAAAAAAD//////z8A4P//////////////////////////AwD+//////8AAAAAAAAAAAAAAAAAAP//////PwDg//////////////////////////8DAP7//////wAAAAAAAAAAAAAAAAAA//////8/AOD//////////////////////////wMA/v//////AAAAAAAAAAAAAAAAAAD//////z8A4P//////////////////////////AwD+//////8AAAAAAAAAAAAAAAAAAP//////PwDg//////////////////////////8DAP7//////wAAAAAAAAAAAAAAAAAA//////8/AOD//////////////////////////wMA/v//////AAAAAAAAAAAAAAAAAAD//////z8A4P//////////////////////////AwD+//////8AAAAAAAAAAAAAAAAAAP//////PwDg//////////////////////////8DAP7//////wAAAAAAAAAAAAAAAAAA//////8/AOD//////////////////////////wMA/v//////AAAAAAAAAAAAAAAAAAD//////z8A4P//////////////////////////AwD+//////8AAAAAAAAAAAAAAAAAAP//////PwDg//////////////////////////8DAP7//////wAAAAAAAAAAAAAAAACA//////9/AOD//////////////////////////wcA/v//////AQAAAAAAAAAAAAAAAID///////8A8P//////////////////////////DwD///////8BAAAAAAAAAAAAAAAAgP///////////////////////////////////////////////wEAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////AAAAAAAAAAAAAAAAEID///////////////////////////////////////////////8BCAAAAAAAAAAAAADw//////////////////////////////////////////////////8PAAAAAAAAAAAAAPD//////////////////////////////////////////////////w8AAAAAAAAAAAAA8P//////////////////////////////////////////////////DwAAAAAAAAAAAADw//////////////////////////////////////////////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD/////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD/////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg/////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///////////////////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////////////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///////////////////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////////////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///////////////////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////////////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///////////////////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////////////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///////////////////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////////////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///////////////////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////////////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///////////////////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////////////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///////////////////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////////////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///////////////////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////////////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///////////////////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////////////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///////////////////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/wEAAAAAAPAPAAAAAACA/wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAAAA4AcAAAAAAAD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAAAADgBwAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wAAAAAAAOAHAAAAAAAA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAAAA4AcAAAAAAAD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wAAAAAAAAAAAAAAAAAA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/AQAAAAAAAAAAAAAAAID/AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=",pillars:[]},boss:{top:8,h:8,rooms:[["LIFT LOBBY",12,20,28,24,.311,.251,.179],["LIFT A",12,24,16,28,.139,.109,.076],["STAIRS",16,24,24,28,.614,.486,.345],["LIFT B",24,24,28,28,.136,.107,.075],["ASSISTANT",0,20,8,28,.324,.261,.192],["PRIVATE LOUNGE",32,20,40,28,.291,.235,.175],["LINK",8,20,12,28,.378,.296,.206],["LINK",28,20,32,28,.365,.286,.199],["REAR HALLWAY",0,28,40,32,.619,.479,.325],["TROPHY ROOM",0,32,8,40,.272,.222,.171],["MEETING",8,32,16,40,.28,.23,.181],["WC",16,32,20,40,.187,.151,.108],["STORE",20,32,24,40,.28,.219,.152],["DINING",24,32,32,40,.231,.186,.138],["VAULT",32,32,40,40,.399,.316,.224],["PRIVATE ROOM",0,4,4,8,.064,.055,.05],["PRIVATE ROOM",0,8,4,12,.066,.057,.05],["PRIVATE ROOM",0,12,4,16,.061,.052,.047],["PRIVATE ROOM",0,16,4,20,.064,.055,.049],["PRIVATE ROOM",36,4,40,8,.059,.051,.047],["PRIVATE ROOM",36,8,40,12,.065,.057,.053],["PRIVATE ROOM",36,12,40,16,.062,.054,.049],["PRIVATE ROOM",36,16,40,20,.064,.055,.049]],fur:[["execdesk",3.6,24,270],["shelf",4,27.58,180],["shelf",1.4,27.58,180],["armchair",5.9,22.6,60],["armchair",5.9,25.4,120],["planter",1,21,0],["sofa",36,26.9,180],["ctable",36,25.1,0],["armchair",34,24,315],["armchair",38,24,45],["barcab",36,20.6,0],["planter",39,27.1,0],["planter",33,27.1,0],["case",2.4,34.6,0],["case",2.4,36.6,0],["case",5.2,34.9,0],["case",5.2,36.6,0],["shelf",7.58,34.6,90],["shelf",7.58,37.2,90],["armchair",2.8,38.8,0],["armchair",5,38.8,0],["conf",12,36.3,0],["screen4",15.8,36.3,90],["planter",9,39,0],["planter",15,39,0],["sinks",16.48,34.7,270],["stall",16.8,38.9,180],["stall",18,38.9,180],["stall",19.2,38.9,180],["shelf",20.42,35,270],["shelf",20.42,37.6,270],["shelf",23.58,35,90],["shelf",23.58,37.6,90],["conf",28,36.4,0],["planter",25,39,0],["planter",31,39,0],["barcab",31.4,34.6,90],["goldrack",32.7,34.4,270],["goldrack",32.7,36.6,270],["goldrack",32.7,38.8,270],["goldrack",39.3,34.4,90],["goldrack",39.3,36.6,90],["goldrack",39.3,38.8,90],["stand",36,36.4,0],["stand",1.3,6,0],["bench",2,7.35,0],["stand",38.7,6,0],["bench",38,7.35,0],["stand",1.3,10,0],["bench",2,11.35,0],["stand",38.7,10,0],["bench",38,11.35,0],["stand",1.3,14,0],["bench",2,15.35,0],["stand",38.7,14,0],["bench",38,15.35,0],["stand",1.3,18,0],["bench",2,19.35,0],["stand",38.7,18,0],["bench",38,19.35,0]],doors:[[20,20,"h",4,"main"],[10,20,"h",1,"door"],[30,20,"h",1,"door"],[12,22,"v",1,"door"],[28,22,"v",1,"door"],[8,24,"v",1,"door"],[32,24,"v",1,"door"],[4,6,"v",1,"door"],[4,10,"v",1,"door"],[4,14,"v",1,"door"],[4,18,"v",1,"door"],[36,6,"v",1,"door"],[36,10,"v",1,"door"],[36,14,"v",1,"door"],[36,18,"v",1,"door"],[14,24,"h",1.2,"lift"],[26,24,"h",1.2,"lift"],[20,24,"h",1,"door"],[4,32,"h",1,"door"],[12,32,"h",1,"door"],[18,32,"h",1,"door"],[22,32,"h",1,"door"],[28,32,"h",1,"door"],[36,32,"h",1,"door"]],walk:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAPD///8P8P///w8AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAA8P///w/w////DwADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwADw////D/D///8PAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAPD///8P8P///w8AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAA8P///w/w////DwADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwADw////D/D///8PAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAPD///8P8P///w8AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAA8P///w9wAPj/DwADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwADw/z8ADjAA8P8PAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAPD/DwAMEADg/w8AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAA8P8PAAgQAOD/D/ADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwA/w/w8ACBAA4P8f+AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAH/j/DwAIEADg////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD///8PAAgQAOD///8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP///w8ACBAA4P///wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA////DwAIEADg////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD///8PAAgQAOD///8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP///w8ACBAA4P///wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA////DwAIEADg/x/4AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAf+P8PAAgQAOD/D/ADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwA/w/w8ACBAA4P8P8AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAD/D/DwAIMADw/w/wAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAP8P8PAAxwAPj/D/ADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwA/w/z8ADvD///8P8AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAD/D///8P8AEAgA/wAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAP8AEAgA/wAAAAD/ADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwA/wAAAAD/AAAAAP8AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAD/AAAAAP8AAAAA8AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAA8AAAAA/wAAAADwADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwADwAAAAD/AAAAAPAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAPAAAAAP8AAAAA8AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAA8AAAAA8AAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAA8P///w8AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAA8P///w/w////DwADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwADw////D/D///8PAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAPD///8P8P///w8AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAA8P///w/w////D/ADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwA/w////D/D///8P8AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAD/D///8P8P///w/wAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAP8P///w/w////D/ADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwA/w////D3AA+P8P8AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAD/D/HwAOMADw/w/wAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAP8P8PAAwQAOD/D/ADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwA/w/w8ACBAA4P8P8AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAD/D/DwAIEADg/x/4AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAf+P8PAAgQAOD///8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP///w8ACBAA4P///wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA////DwAIEADg////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD///8PAAgQAOD///8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP///w8ACBAA4P///wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA////DwAIEADg////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD///8PAAgQAOD/H/gDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwB/4/w8ACBAA4P8P8AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAD/D/DwAIEADg/w/wAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAP8P8PAAgwAPD/D/ADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwA/w/w8ADPD///8P8AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAD/D///8P8P///w/wAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAP8P///w/wAQCAD/ADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwA/wAQCAD/AAAAAP8AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAD/AAAAAP8AAAAA/wAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAP8AAAAA/wAAAADwADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwADwAAAAD/AAAAAPAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAPAAAAAP8AAAAA8AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAA8AAAAA/wAAAADwADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwADwAAAADwAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAADw////DwADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwADw////D/D///8PAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAPD///8P8P///w8AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAA8P///w/w////DwADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwADw////D/D///8P8AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAD/D///8P8P///w/wAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAP8P///w/w////D/ADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwA/w////D/D///8P8AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAD/D///8PcAD4/w/wAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAP8P8fAA4wAPD/D/ADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwA/w/w8ADBAA4P8P8AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAD/D/DwAIEADg/w/wAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAP8P8PAAgQAOD/H/gDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwB/4/w8ACBAA4P///wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA////DwAIEADg////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD///8PAAgQAOD///8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP///w8ACBAA4P///wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA////DwAIEADg////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD///8PAAgQAOD///8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP///w8ACBAA4P8f+AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAH/j/DwAIEADg/w/wAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAP8P8PAAgQAOD/D/ADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwA/w/w8ACDAA8P8P8AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAD/D/DwAM8P///w/wAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAP8P///w/w////D/ADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwA/w////D/ABAIAP8AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAD/ABAIAP8AAAAA/wAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAP8AAAAA/wAAAAD/ADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwA/wAAAAD/AAAAAPAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAPAAAAAP8AAAAA8AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAA8AAAAA/wAAAADwADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwADwAAAAD/AAAAAPAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAPAAAAAPAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAPD///8PAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAPD///8P8P///w8AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAA8P///w/w////DwADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwADw////D/D///8PAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAPD///8P8P///w/wAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAP8P///w/w////D/ADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwA/w////D/D///8P8AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAD/D///8P8P///w/wAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAP8P///w9wAPj/D/ADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwA/w/z8ADjAA8P8P8AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAD/D/DwAMEADg/w/wAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAP8P8PAAgQAOD/D/ADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwA/w/w8ACBAA4P8f+AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAH/j/DwAIEADg////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD///8PAAgQAOD///8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP///w8ACBAA4P///wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA////DwAIEADg////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD///8PAAgQAOD///8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP///w8ACBAA4P///wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA////DwAIEADg/x/4AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAf+P8PAAgQAOD/D/ADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwA/w/w8ACBAA4P8PAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAPD/DwAIMADw/w8AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAA8P8PAAxwAPj/DwADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwADw/z8ADvD///8PAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAPD///8P8AEAgA8AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAA8AEAgA/wAAAADwD//////////////////////////////////////////////////wDwAAAAD/AAAAAPAP//////////////////////////////////////////////////APAAAAAP8AAAAA8A//////////////////////////////////////////////////8A8AAAAA/wAAAADwD//////////////////////////////////////////////////wDwAAAAD/AAAAAPAP//////////////////////////////////////////////////APAAAAAP8AAAAA8A//////////////////////////////////////////////////8A8AAAAA8AAAAAAAAAAAAAAAD/AAAAAAAAAAAA4P////8HAAAAAAAAAAAA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAADA/////wMAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAAAAAAAMD/////AwAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+AAAAAAAAAAAAwP////8DAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAADA/////wMAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAAAAAAAMD/////AwAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+AAAAAAAAAAAAwP////8DAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAAAAAAAADg/////wcAAAAAAAAAAAD/AAAAAAAAAAAAAAAAAAD/////////D/D///8P8P///////////////////////w/w////D/D//wMAAMD//w8AAP////////8P8P///w/w////////////////////////D/D///8P8P//AwAAwP//DwAA/////////w/w////D/D///////////////////////8P8P///w/w//8DAADA//8PAAD/////////D/D///8P8P///////////////////////w/w////D/D//wMAAMD//w8AAP////////8P8P///w/w////////////////////////D/D///8P8P//AwAAwP//DwAA/////////w/w////D/D///////////////////////8P8P///w/w//8DAADA//8PAAD/////////D/D///8P8P///////////////////////w/w////D/D//wcAAOD//w8AAP////////8P8P///w/w////////////////////////D/D///8P8P//////////DwAA/////////w/w////D/D///////////////////////8P8P///w/w//////////8PAAD/////////D/D///8P8P///////////////////////w/w////D/D//////////w8AAP////////8P8P///w/w////////////////////////D/D///8P8P//////////DwAA/////////w/w////D/D///////////////////////8P8P///w/w//////////8P8P//////////D/D///8f+P///////////////////////x/4////D/D//////////w/w//////////8P8P////////////////////////////////////8P8P//////////D/D////////H/w/w/////////////////////////////////////w/w//////////8P8P///////4H/D/D/////////////////////////////////////D/D//////////w/w////////gP8P8P////////////////////////////////////8P8P//////////D/D//////z8A/w/w/////////////////////////////////////w/w//////////8P8P//////DwD/D/D/////////////////////////////////////D/D//////////w/w//////8HAP4P8P///x/4////////////////////////H/j///8P8P//////////D/D//////wcA/A/w////D/D///////////////////////8P8P///w/w//////////8P8P//////BwD8D/D///8P8P///////////////////////w/w////D/D//////////w/w/x8AAPwPAPgP8P///w/w////////////////////////D/D///8P8P//////////D/D/DwAA+A8A+A/w////D/D///////////////////////8P8P///w/w//////////8P8P8PAAD4HwD4D/D///8P8P///////////////////////w/w////D/D//////////w/w/w8AAPg/APwP8P///w/w////////////////////////D/D///8P8P//////////D/D/DwAA+D8A/w/w////D/D///////////////////////8P8P///w/w//////////8P8P8PAAD4f8D/D/D///8P8P///////////////////////w/w////D/D//////////w/w/w8AAPh/4P8P8P///w/w////////////////////////D/D///8P8P/D/////8P/D/D/DwAA+P/4/w/w////D/D///////////////////////8P8P///w/w/4H/////gf8P8P8PAAD4////D/D///8P8P///////////////////////w/w////D/D/AP////8A/w/w/w8AAPj///8P8P///w/w////////////////////////D/D///8P8H8A/v//fwD+D/D/DwAA+P///x/4////DwCA/wEAAAAAAPAPAAAAAACA/wEA8P///x/4PwD8//8/APwP8P8PAAD4//////////8PAAD/AAAAAAAA4AcAAAAAAAD/AADw//////8fAPj//x8A+A/w/w8AAPj//////////w8AAP8AAAAAAADgBwAAAAAAAP8AAPD//////w8A8P//DwDwD/D/DwAA+P//////////DwAA/wAAAAAAAOAHAAAAAAAA/wAA8P//////DwDw//8PAPAP8P8PAAD4//////////8PAAD/AAAAAAAA4AcAAAAAAAD/AADw//////8PAPD//w8A8A/w/w8AAPj//////////w8AAP8AAAAAAAAAAAAAAAAAAP8AAPD//////w8A8P//DwDwD/D/DwAA+P//////////DwAA/wAAAAAAAAAAAAAAAAAA/wAA8P//////HwD4//8fAPgP8P8PAAD4////H/j///8PAID/AQAAAAAAAAAAAAAAAID/AQDw////H/g/APz//z8A/A/w/w8AAPj///8P8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8H8A/v//fwD+D/D/DwAA+P///w/w////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/w/wB/AAD+AP8P8P8PAAD4//j/D/D///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/D/gX8AAP6B/w/w/w8AAPh/4P8P8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8P/DPwAA/MP/D/D/DwAA+H/A/w/w////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/w//8/AAD8//8P8P8PAAD4PwD/D/D///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/D//z8AAPz//w/w/w8AAPg/APwP8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8P//PwAA/P//D/D/DwAA+B8A+A/w////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/w//8/AAD8//8P8P8PAAD4DwD4D/D///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/D//z8AAPz//w/w/x8AAPwPAPgP8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8P//PwAA/P//D/D//////wcA/A/w////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/w//8/AAD8//8P8P//////BwD8D/D///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/D//38AAP7//w/w//////8HAP4P8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8P//fwAA/v//D/D//////w8A/w/w////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/w//////////8P8P//////PwD/D/D///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/D//////////w/w////////gP8P8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8P//////////D/D///////+B/w/w////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/w//////////8P8P///////8f/D/D///8P8P///w8AAAAAAAAAAAAA8P///w/w////D/D//////////w/w//////////8P8P///w/w////DwAAAAAAAAAAAADw////D/D///8P8P//DwAA8P//D/D//////////w/w////D/D///8PAAAAAAAAAAAAAPD///8P8P///w/w//8HAADg//8P8P//////////D/D///8P8P///w8AAAAAAAAAAAAA8P///w/w////DxCA/wMAAMD/AQjw//////////8P8P///w/w////DwAAAAAAAAAAAADw////D/D///8PAAD/AwAAwP8AAPD//////////w/w////D/D///8PAAAAAAAAAAAAAPD///8P8P///w8AAP4DAADAfwAA8P//////////D/D///8P8P///w8AAAAAAAAAAAAA8P///w/w////DwAA/gMAAMB/AADw//////////8P8P///w/w////DwAAAAAAAAAAAADw////D/D///8PAAD+AwAAwH8AAPD//////////w/w////D/D///8PAAAAAAAAAAAAAPD///8P8P///w8AAP4DAADAfwAA8P//////////D/D///8P8P///w8AAAAAAAAAAAAA8P///w/w////DwAA/gMAAMB/AAAAAAAAAADg//8P8P///w/w////DwAAAAAAAAAAAADw////D/D///8PAAD+AwAAwH8AAAAAAAAAAMD//w/w////D/D///8PAAAAAAAAAAAAAPD///8P8P///w8AAP4DAADAfwAAAAAAAAAAwP//D/D///8P8P///w8AAAAAAAAAAAAA8P///w/w////DwAA/gMAAMB/AAAAAAAAAADA//8P8P///w/w////DwAAAAAAAAAAAADw////D/D///8PAAD+BwAA4H8AAAAAAAAAAMD//w/w////D/D///8PAAAAAAAAAAAAAPD///8P8P///w8AAP4PAADwfwAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAAAAAAAAAAAAAAAAAAAAAPD///8PAAAAAAAAAAAAAAAAAAAAAAAAAADw////DwAAAAAAAAAAAAAAAAAAAAAAAAAA+P///x8AAAAAAAAAAAAAAAAAAAAAAAAAAPj///8fAAAAAAAAAAAAAPD///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w/w////////////////////////////////////////////////////////////////D/D///////////////////////////////////////////////////////////////8P8P///////////////////////////////////////////////////////////////w8AAAAA8A8AAAAAAAAAAPAPAAAAAAAA/wAAAAD/AAAAAAAA8A8AAAAAAAAAAPAPAAAAAAAAAADgBwAAAAAAAAAA4AcAAAAAAAB+AAAAAH4AAAAAAADgBwAAAAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAAADgBwAAAAAAAH4AAAAAfgAAAAAAAOAHAAAAAAAAAADgBwAAAAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAfgAAAAB+AAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAAADgBwAAAAAAAAAA4AcAAAAAAAB+AAAAAH4AAAAAAADgBwAAAAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAAADgBwAAAAAAAH4AAAAAfgAAAAAAAOAHAAAAAAAAAADgBwAAAAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAfgAAAAB+AAAAAAAA4AcAAAAAAAAAAOAHAAAAAAAAAADwDwAAAAAAAAAA8A8AAAAAAAD/AAAAAP8AAAAAAADwDwAAAAAAAAAA8A8AAAAA8P//////////D/D//////////w/w////D/D///8P8P//////////D/D//////////w/w//////////8P8P//////////D/D///8P8P///w/w//////////8P8P//////////D/D//////////w/w//////////8P8P///w/w////D/D//////////w/w//////////8P8P//////////D/D//////////w/w////D/D///8P8P//////////D/D//////////w/w//////////8P8P//////////D/D///8P8P///w/w//////////8P8P//////////D/D//////////w/w//////////8P8P///w/w////D/D//////////w/w//////////8P8P//////////D/D//////////w8A/v//D/D///8P8P//////////D/D//////////w/w//////////8P8P//////////DwD8//8P8P///w/w//////////8PAPj///////8fAPD//////////wDw//////////8PAPz//w/w////D/D/////////PwAA8P///////w8A8P////////9/APD//////////w8A/P//D/D///8P8P////////8fAADg////////BwDw/////////38A8P//AAAAAP//DwD8//8P8P///w/w/////////x8AAOD///////8HAPD/////////fwDw//8AAAAA//8PAPz//w/w////D/D//wAAAAD/HwAA4P///////wcA8P////////9/APD/fwAAAAD//wcA/P//DwD///8A8P//AAAAAP8fAADg////////BwDw/////////38A8P9/AAAAAP//BwD8//8PAP7/fwDw/38AAAAA/x8AAOD///////8HAPD/////////fwDw/38AAAAA//8HAPz//w8A/v9/APD/fwAAAAD/HwAA4P///////wcA8P////////9/APD/fwAAAAD//wcA/P//DwD+/38A8P9/AAAAAP8fAADg////////BwDwfwAA/v///38A8P9/AAAAAP//BwD8//8PAP7/fwDw/38AAAAA/x8AAOD///////8HAPB/AAD+////fwDw/38AAAAA//8HAPz//w8A/v9/APD/fwAAAAD/HwAA4P///////wcA8D8AAPz///9/APD/fwAAAAD//wcA/P//DwD+/38A8P9/AAAAAP8fAADg////////BwDwPwAA/AcA4H8A8P9/AAAAAP//BwD8//8PAP7/fwDw/38AAAAA/x8AAOD///////8HAPA/AAD8BwDgfwDw/38AAAAA//8HAPz//w8A/v9/APD/fwAAAAD/HwAA4P///////wcA8D8AAPwDAMB/APD/fwAAAAD//wcA/P//DwD+/38A8P9/AAAAAP8fAADg////////BwDwPwAA/AMAwH8A8P9/AAAAAP//BwD8//8PAP7/fwDw/38AAAAA/x8AAOD///////8HAPA/AAD8AwDAfwDw/38AAAAA//8HAPz//w8A/v9/APD/fwAAAAD/HwAA4P///////wcA8D8AAPwDAMB/APD/fwAAAAD//wcA/P//DwD+/38A8P9/AAAAAP8fAADg////////BwDwPwAA/AMAwH8A8P9/AAAAAP//BwD8//8PAP7/fwDw/38AAAAA/x8AAOD///////8HAPB/AAD+AwDAfwDw/38AAAAA//8HAPz//w8A/v9/APD/fwAAAAD/HwAA4P///////wcA8H8AAP4DAMB/APD/fwAAAAD//wcA/P//DwD+/38A8P9/AAAAAP8fAADg////////BwDw/////wMAwH8A8P9/AAAAAP//BwD8//8PAP7/fwDw/38AAAAA/x8AAOD///////8HAPD/////BwDgfwDw/38AAAAA//8HAPz//w8A/v9/APD/fwAAAAD/HwAA4P///////wcA8P////8HAOB/APD/fwAAAAD//wcA/P//DwD+/38A8P9/AAAAAP8fAADg////////BwDw/////////38A8P9/AAAAAP//BwD8//8PAP7/fwDw/38AAAAA/x8AAOD///////8HAPD/////////fwDw/38AAAAA//8HAPz//w8A/v9/APD/fwAAAAD/HwAA4P//B8D//wcA8P////////9/APD/fwAAAAD//wcA/P//DwD+/38A8P9/AAAAAP8fAADg//8BgP//BwDw/////////38A8P9/AAAAAP//BwD8//8PAP7/fwDw/38AAAAA/x8AAOD//wAA//8HAPD/////////fwDw/38AAAAA//8HAPz//w8A/v9/APD/fwAAAAD/PwAA4P//AAD//wcA8H8AAP4HAOB/APD/fwAAAAD//wcA/P//DwD+/38A8P9/AAAAAP//DwDg//8AAP//BwDwfwAA/gcA4H8A8P9/AAAAAP//BwD8//8PAP7/fwDw/38AAAAA//8PAOD//wAA//8HAPA/AAD8AwDAfwDw/38AAAAA//8HAPz//w8A/v9/APD/fwAAAAD//w8A4P//AAD//wcA8D8AAPwDAMB/APD/fwAAAAD//wcA/v//DwD+/38A8P9/AAAAAP//DwDg//8AAP//BwDwPwAA/AMAwH8A8P9/AAAAAP//B/D///8PAP7/fwDw/38AAAAA//8PAOD//wAA//8HAPA/AAD8AwDAfwDw/38AAAAA//8H8P///w8A/v9/APD/fwAAAAD//w8A4P//AAD//wcA8D8AAPwDAMB/APD/fwAAAAD//wfw////DwD+/38A8P9/AAAAAP//DwDg//8AAP//BwDwPwAA/AMAwH8A8P9/AAAAAP//B/D///8PAP7/fwDw/38AAAAA//8PAOD//wAA//8HAPA/AAD8AwDAfwDw/38AAAAA//8H8P///w8A/v9/APD/fwAAAAD//w8A4P//AAD//wcA8D8AAPwDAMB/APD/fwAAAAD//wfw////DwD+/38A8P9/AAAAAP//DwDg//8AAP//BwDwfwAA/gcA4H8A8P9/AAAAAP//B/D///8PAP7/fwDw/38AAAAA//8PAOD//wGA//8HAPB/AAD+BwDgfwDw/38AAAAA//8H8P///w8A/v9/APD/fwAAAAD//w8A4P//B8D//wcA8P////////9/APD/fwAAAAD//wfw////DwD+/38A8P9/AAAAAP//DwDg////////BwDw/////////38A8P9/AAAAAP//B/D///8PAP7/fwDw/38AAAAA//8PAOD///////8HAPD/////////fwDw/38AAAAA//8H8P///w8A/v9/APD/fwAAAAD//w8A4P///////wcA8P////////9/APD/fwAAAAD//wfw////DwD+/38A8P9/AAAAAP//DwDg////////BwDw/////////38A8P9/AAAAAP//B/D///8PAP7/fwDw/38AAAAA//8PAOD///////8HAPD/////////fwDw/38AAAAA//8H8P///w8A/v9/APD/fwAAAAD//w8A4P///////wcA8P////////9/APD/fwAAAAD//wcAAAAAAAD+/38A8P9/AAAAAP//DwDg////////BwDw/////////38A8P9/AAAAAP//BwAAAAAAAP7/fwDw/38AAAAA//8PAOD///////8HAPD/////////fwDw/38AAAAA//8HAAAAAAAA/v9/APD/fwAAAAD//w8A4P///////wcA8P9/AP4fgP9/APD/fwAAAAD//wcAAAAAAAD+/38A8P9/AAAAAP//DwDg////////BwDw/z8A/A8A/38A8P9/AAAAAP//BwAAAAAAAP7/fwDw/38AAAAA//8PAOD///////8HAPD/HwD4BwD+fwAQgH8AAAAA/wEAAAAAAAAA/v9/ABCAfwAAAAD/AQgA4P///////wcA8P8fAPgHAP5/AAAAfwAAAAD/AAAAAAAAAAD+/38AAAB/AAAAAP8AAADg////////BwDw/x8A+AcA/v8AAAB/AAAAAH8AAAAAAAAAAP7/fwAAAH8AAAAAfwAAAOD///////8HAPD/HwD4BwD+/w8AAH8AAAAAfwAAAAAAAAAA/v9/AAAAfwAAAAB/AAAA4P///////wcA8P8fAPgHAP7/DwAAfwAAAAB/AAAAAAAAAAD+/38AAAB/AAAAAH8AAADg////////BwDw/x8A+AcA/v8PAAB/AAAAAH8AAAAAAAAAAP7/fwAAAH8AAAAAfwAAAOD///////8HAPD/HwD4BwD+/w8AAH8AAAAAfwAAAAAAAAAA////AAAAfwAAAAB/AAAA4P///////wcA8P8fAPgHAP7/DwAA/wAAAAB/AAAAAAAAAPD///8PAAB/AAAAAH8AAADg////////BwDw/x8A+AcA/v8PAAD/AAAAAH8AAAAAAAAA8P///w8AAP8AAAAAfwAAAOD///////8HAPD/HwD4BwD+/w8AAP//////fwAAAAAAAADw////DwAA/wAAAAB/AAAA4P///////wcA8P8/APwPAP//DwAA//////9/AAAAAAAAAPD///8PAAD//////38AAADg////////BwDw/38A/h+A//8PAAD//////38AAAAAAAAA8P///w8AAP//////fwAAAOD///////8HAPD//////////w8AAP///////wAAAAAAAADw////DwAA////////AAAA4P///////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=",pillars:[]}};var wA="https://houawanych-pixel.github.io/",Aa={evertail:{n:"Evertail",f:"m1",u:wA+"hova-matrix/evertail/play/"},"aurora-intel":{n:"Aurora Intel",f:"m1",u:wA+"hova-matrix/aurora-intel/"},"co-realm":{n:"Co Realm",f:"m1",u:wA+"hova-matrix/co-realm/play/"},"hova-arena":{n:"Hova Arena",f:"m1",u:wA+"hova-matrix/hova-arena/play/"},terraform:{n:"Terraform Terrain Staging",f:"m1",u:wA+"hova-matrix/terraform-terrain-staging/play/"},"cobra-remission":{n:"Cobra Remission",f:"m1",u:wA+"hova-matrix/cobra-remission/play/"},tabletop:{n:"Homelancer Tabletop",f:"m2",u:wA+"hova-matrix-2/homelancer-tabletop/play/"},campaign:{n:"The Campaign",f:"m2",u:wA+"hova-matrix-2/homelancer-tabletop/campaign/"},"rage-impact":{n:"Rage Impact",f:"m3",u:wA+"hova-matrix-3/rage-impact/"},"cross-collision":{n:"Cross Collision",f:"m3",u:wA+"hova-matrix-3/cross-collision/play/"},"global-mecha-strike":{n:"Global Mecha Strike",f:"m3",u:wA+"hova-matrix-3/global-mecha-strike/play/"},chanobi:{n:"Chanobi",f:"m3",u:wA+"hova-matrix-3/chanobi/play/"},"ai-race":{n:"AI Race",f:"m3",u:wA+"hova-matrix-3/ai-race/"},"echo-vision":{n:"My Echo Vision",f:"ev",u:"https://myechovision.com/app/"},"chronicle-clash":{n:"Chronicle Clash",f:"cc",u:"https://chronicleclashgame.com/play/"},homelancer:{n:"Homelancer",f:"hl",u:wA+"homelancer-digital/"}};var Mt=[{k:"lobby",n:"Lobby",d:"The grand lobby. The lifts and stairs are at the back."},{k:"show",n:"Showcase",d:"The showcase floor: game bays, arcade, screening room and shop."},{k:"game",n:"Hova Matrix 1",d:"The Hova Matrix 1 floor. Walk into a screen to play that game.",g:"m1"},{k:"game",n:"Hova Matrix 2",d:"The Hova Matrix 2 floor. Walk into a screen to play that game.",g:"m2"},{k:"game",n:"Hova Matrix 3",d:"The Hova Matrix 3 floor. Walk into a screen to play that game.",g:"m3"},{k:"game",n:"Echo Vision",d:"The Echo Vision floor. Walk into the screen to go in.",g:"ev",set:[14,14,15]},{k:"game",n:"Chronicle Clash",d:"The Chronicle Clash floor. Walk into the screen to play.",g:"cc",set:[1,5]},{k:"game",n:"Homelancer",d:"The Homelancer floor. Walk into the screen to play.",g:"hl",set:[0,4,3,6]},{k:"vault",n:"Hidden vault",d:"The hidden vault, right under the office. The tablet waits here."},{k:"boss",n:"Boss floor",d:"The boss floor. Hova\u2019s office is through the big doors."}],SA=Mt.length-1,yA=SA-1,Sc=-4*SA-4;Mt.forEach((n,e)=>n.z=e?(e-SA)*4:Sc);var hx=n=>n.toLowerCase().replace(/(^|\s)\w/g,e=>e.toUpperCase()).replace("Wc","Washrooms").replace("Link","Side Hallway"),tp={boss:1.55,lobby:1.2,vault:1.15};function Ap({scene:n,T:e,M:t,lit:A,patch:i,std:s,led:r,LM_MAX:a,kit:o,boss:c,loadGlb:l,tex:h}){for(let k in qA)qA[k].gain=tp[k]??1;let u={};for(let k in qA){let Q=atob(qA[k].walk),S=new Uint8Array(Q.length);for(let $=0;$<Q.length;$++)S[$]=Q.charCodeAt($);u[k]=S}let f=k=>{let Q=0;for(let S=0;S<Mt.length;S++)k>Mt[S].z-.6&&(Q=S);return Q},d=(k,Q,S)=>{let $=Math.floor(Q*10),fe=Math.floor(S*10);if($<0||fe<0||$>399||fe>399)return!1;let Re=fe*400+$;return!!(u[k][Re>>3]>>(Re&7)&1)},b=k=>i(s(k),{vl:!0}),m=(k,Q,S)=>new Ce(k,Q,S),p={gold:t.gold,bronze:t.bronze,steel:t.steel,glass_black:t.glass_black,window:t.window,led_warm:t.led_warm,led_soft:t.led_soft,led_blue:r(.5,2,5),clear:s({color:m(.55,.7,.8),roughness:.04,transparent:!0,opacity:.13,depthWrite:!1,envMapIntensity:1.4}),mirror:s({color:m(.7,.72,.75),roughness:.06,metalness:1,envMapIntensity:1.2})},D={...p,dark:b({color:m(.024,.025,.03),roughness:.42}),leather:b({color:m(.05,.046,.05),roughness:.4,envMapIntensity:.8}),marble_black:b({map:e.black,roughness:.14,envMapIntensity:.7}),marble_wall:b({map:e.wall,roughness:.22,envMapIntensity:.7}),walnut:b({map:e.walnut,roughness:.34}),fabric:b({color:m(.16,.145,.13),roughness:.9}),velvet:b({color:m(.22,.012,.03),roughness:.8}),plant:b({color:m(.035,.115,.03),roughness:.55,side:Kt}),white:b({color:m(.72,.7,.67),roughness:.35}),cardboard:b({color:m(.36,.24,.13),roughness:.85}),parquet:b({map:e.parquet,roughness:.3})},M=k=>s({color:0,roughness:.18,emissive:16777215,emissiveMap:k,emissiveIntensity:1.5,envMapIntensity:.22}),x={all:M(e.screens)},E=k=>{let Q=e.screens.image,S=320,$=180,fe=document.createElement("canvas");fe.width=S*4,fe.height=$*4;let Re=fe.getContext("2d"),Y=Q.width/4,Me=Q.height/4;for(let ce=0;ce<16;ce++){let y=k[ce%k.length];Re.drawImage(Q,y%4*Y,(y>>2)*Me,Y,Me,ce%4*S,(ce>>2)*$,S,$)}let ae=new xn(fe);return ae.flipY=!1,ae.colorSpace=Dt,ae.anisotropy=4,M(ae)},v=k=>k.name.replace(/^E_HM_/,"").replace(/\.\d+$/,""),g={};o.scene.updateMatrixWorld(!0),o.scene.traverse(k=>{if(!k.isMesh)return;let Q=k;for(;Q&&!Q.name.startsWith("K_");)Q=Q.parent;let S=Q.name.slice(2),$=k.geometry,fe=new vt;for(let[Re,Y]of[["position",3],["normal",3],["uv",2],["color",3]]){let Me=$.attributes[Re],ae=new Float32Array($.attributes.position.count*Y);if(Me)for(let ce=0;ce<Me.count;ce++)for(let y=0;y<Y;y++)ae[ce*Y+y]=Me.getComponent(ce,y);else ae.fill(Re==="color"?.7:0);fe.setAttribute(Re,new Ct(ae,Y))}fe.setIndex([...$.index.array]),fe.applyMatrix4(k.matrixWorld),(g[S]??=[]).push([v(k.material),fe])});let _=(k,Q,S)=>k.rooms.find($=>Q>=$[1]&&S>=$[2]&&Q<=$[3]&&S<=$[4]),O=(k,Q,S,$)=>{let fe=_(Q,S,$)??Q.rooms[0],Re=[5,6,7].map(Me=>Math.sqrt(1.6*Math.max(fe[Me]*Q.gain,.2)/a)),Y=k.attributes.color;for(let Me=0;Me<Y.count;Me++)Y.setXYZ(Me,Y.getX(Me)*Re[0],Y.getY(Me)*Re[1],Y.getZ(Me)*Re[2])},T=k=>{let Q=k.attributes.color,S=new Uint8Array(Q.count*4);for(let $=0;$<Q.count;$++){for(let fe=0;fe<3;fe++)S[$*4+fe]=Math.min(255,Q.getComponent($,fe)*255);S[$*4+3]=255}return k.setAttribute("color",new Ct(S,4,!0)),k},C=(k,Q,S)=>new Je().makeRotationY(S).setPosition(k,0,-Q),F=k=>{let Q={};for(let[S,$,fe,Re]of k.fur)for(let[Y,Me]of g[S]??(console.error("no piece",S),[])){let ae=Me.clone();ae.applyMatrix4(C($,fe,Re*Math.PI/180));let ce=Math.abs($-20)>10||fe>20?[$+1.2*Math.sign(20-$)*0,fe]:[$,fe];O(ae,k,...ce),(Q[Y]??=[]).push(ae)}return Object.entries(Q).map(([S,$])=>[S,T(qd($))])},L={door:["door_wood",.97],main:["door_main",1.9],lift:["door_lift",.585]},U=k=>{let Q=[];for(let[S,$,fe,Re,Y]of qA[k].doors){if(Y==="main"&&k==="lobby")continue;let Me=fe==="h"?0:Math.PI/2,ae=k==="boss"&&(S===4||S===36)&&$<20;for(let ce of Y==="door"?[0]:[0,Math.PI])Q.push({x:S,y:$,a:Me+ce,t:Y,p:ae?"door_glass":L[Y][0],s:L[Y][1],v:0})}return Q},V=(k,Q)=>{let S=document.createElement("canvas");S.width=640,S.height=200;let $=S.getContext("2d");$.fillStyle="#0a090b",$.fillRect(0,0,640,200),$.strokeStyle="#c9964a",$.lineWidth=6,$.strokeRect(9,9,622,182),$.fillStyle="#e8bd72",$.textAlign="center",$.textBaseline="middle",$.font="96px Georgia,serif",k&&$.fillText(k,88,104);let fe=62;do $.font=fe--+"px Georgia,serif";while($.measureText(Q).width>(k?430:580));$.fillText(Q,k?390:320,104);let Re=new xn(S);return Re.colorSpace=Dt,Re.anisotropy=8,Re},j=(k,Q)=>{let S=V(k,Q);return s({map:S,roughness:.5,emissive:16777215,emissiveMap:S,emissiveIntensity:.75})},H=new tn(1,1),ne=j("","Stairs"),q={},Ae=Mt.map(()=>null);function be(k,Q,S){S.channel=1;let $={lightMap:S,lightMapIntensity:a*Math.PI*(tp[k]??1)},fe={},Re=Me=>A({...$,...Me}),Y={marble_floor:()=>A({...$,map:e.floor,roughness:.14},{mir:!0}),marble_wall:()=>Re({map:e.wall,roughness:.28}),marble_black:()=>A({...$,map:e.black,roughness:.14,envMapIntensity:1.15},{mir:!0}),walnut:()=>Re({map:e.walnut,roughness:.34}),parquet:()=>A({...$,map:e.parquet,roughness:.22},{mir:!0}),carpet:()=>Re({map:e.carpet,roughness:.95,envMapIntensity:.2}),plaster:()=>Re({color:m(.62,.59,.55),roughness:.9}),concrete:()=>Re({color:m(.12,.125,.15),roughness:.7})};return Q.scene.traverse(Me=>{if(!Me.isMesh)return;let ae=v(Me.material);Me.material=fe[ae]??=Y[ae]?.()??p[ae]??D[ae],Me.material||console.error("no material",k,ae)}),k==="lobby"&&Te(Q.scene),q[k]={g:Q.scene,fur:F(qA[k])}}function Te(k){let Q=qA.lobby.pillars,S=new I;k.traverse($=>{if(!$.isMesh||$.material.map!==e.wall)return;let fe=$.geometry,Re=fe.attributes.position,Y=fe.index,Me=fe.attributes.uv,ae=new Ct(new Float32Array(Me.count*2),2);for(let ce=0;ce<Me.count;ce++)ae.setXY(ce,Me.getX(ce),Me.getY(ce));fe.setAttribute("uv",ae),$.updateWorldMatrix(!0,!1);for(let ce=0;ce<Y.count;ce+=3){let y=[Y.getX(ce),Y.getX(ce+1),Y.getX(ce+2)],w=y.map(re=>S.fromBufferAttribute(Re,re).applyMatrix4($.matrixWorld).toArray()),B=Q.find(re=>w.every(ue=>Math.hypot(ue[0]-re[0],-ue[2]-re[1])<.75));if(!B||w.every(re=>re[1]<.2))continue;let ie=w.map(re=>Math.atan2(-re[2]-B[1],re[0]-B[0])/Math.PI/2+.5),Z=Math.max(...ie)>.75;y.forEach((re,ue)=>ae.setXY(re,(Z&&ie[ue]<.25?ie[ue]+1:ie[ue])+B[0]*.13,w[ue][1]/3.77+B[1]*.07))}})}let Ve=3.5,K=Ve*9/16,de=(k,Q,S,$)=>{let fe=(Y,Me,ae,ce)=>(Y.moveTo(-Me+ce,-ae),Y.lineTo(Me-ce,-ae),Y.lineTo(Me,-ae+ce),Y.lineTo(Me,ae-ce),Y.lineTo(Me-ce,ae),Y.lineTo(-Me+ce,ae),Y.lineTo(-Me,ae-ce),Y.lineTo(-Me,-ae+ce),Y.closePath(),Y),Re=fe(new _n,k/2+S,Q/2+S,$);return Re.holes.push(fe(new mi,k/2,Q/2,.001)),Re},Be=new vn(de(Ve,K,.13,.16),{depth:.07,bevelThickness:.025,bevelSize:.02,bevelSegments:2}),Ue=new vn(de(Ve-.05,K-.05,.025,.001),{depth:.03,bevelEnabled:!1}),xe=new tn(Ve,K),We=new qn(new Uint8Array([8,12,24,255]),1,1);We.needsUpdate=!0;let wt=()=>new Nt({uniforms:{map:{value:We},t:{value:0},amp:{value:0},hit:{value:new oe(.5,.5)},go:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D map;uniform float t,amp,go;uniform vec2 hit;varying vec2 u;
      float wave(vec2 p){float d=length(p);return (sin(d*30.-t*6.)*exp(-d*2.2)+.35*sin(d*52.-t*9.+1.)*exp(-d*3.5));}
      void main(){vec2 p=(u-hit)*vec2(1.7778,1.);float e=.006,w=wave(p);vec2 g=vec2(wave(p+vec2(e,0.))-w,wave(p+vec2(0.,e))-w)/e;
      vec2 q=clamp(u-g*amp*.0011-p*go*.25*(1.+w),.002,.998);vec3 c=texture2D(map,q).rgb;
      float s=pow(max(0.,dot(normalize(vec3(-g*amp*.05,1.)),normalize(vec3(.45,.6,.75)))),24.);c=c*(1.15+.18*w*amp)+vec3(.35,.7,1.)*s*amp*.8;
      vec2 b=min(u,1.-u);c+=vec3(.15,.45,1.)*amp*.9*exp(-min(b.x*1.78,b.y)*14.);c=mix(c,vec3(.75,1.15,1.7),go*go*go*.85);
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});function Xe(k,Q){return k.g?Object.entries(Aa).filter(([,S])=>S.f===k.g).map(([S,$],fe,Re)=>{let Y=(Re.length===1?[15.3]:[15.3,24.7,11.1,28.9,6.9,33.1])[fe],Me=new kt,ae=wt(),ce=new pt(xe,ae);Me.add(new pt(Be,t.gold),new pt(Ue,r(.6,1.9,4.6)),ce),ce.position.z=.035;let y=new pt(H,j("",$.n));return y.scale.set(1.9,.36,1),y.position.set(0,K/2+.36,.03),Me.add(y),Me.position.set(Y,.17+K/2,-16.2),Me.rotation.y=Math.PI,Q.add(Me),{id:S,n:$.n,x:Y,y:16.2,m:ae,amp:0}}):[]}function tt(k){let Q=Mt[k],S=q[Q.k],$=new kt;$.position.y=Q.z;let fe=S.used?S.g.clone():S.g;S.used=!0,$.add(fe);let Re;if(fe.traverse(re=>{re.name.startsWith("T_cap")&&(Re=re)}),Re&&!Re.userData.t){Re.userData.t=1;let re=Re.parent,ue=new kt;re.add(ue),ue.position.z=-16,ue.scale.z=-1,ue.add(Re)}let Y=Q.k==="game"?E(Q.set??[15]):x.all,Me=new kt;for(let[re,ue]of S.fur)Me.add(new pt(ue,re==="screens"?Y:D[re]));$.add(Me);let ae=U(Q.k),ce={};for(let re of ae)(ce[re.p]??=[]).push(re);let y=[];for(let re in ce)for(let[ue,te]of g[re]){let ee=te.clone();{let Ne=ee.attributes.color;for(let R=0;R<Ne.count;R++){let J=Math.sqrt(.8/a);Ne.setXYZ(R,Ne.getX(R)*J,Ne.getY(R)*J*.92,Ne.getZ(R)*J*.82)}T(ee)}let we=new fi(ee,D[ue],ce[re].length);we.frustumCulled=!1,we.userData.d=ce[re],y.push(we),$.add(we)}let w=new pt(H,j(String(k+1),Q.n));w.scale.set(1.7,.53,1),w.position.set(17.2,1.75,-23.8);let B=new pt(H,ne);B.scale.set(.62,.194,1),B.position.set(20,2.38,-23.79);let ie=w.clone();ie.position.x=22.8,$.add(w,B,ie);let Z=Xe(Q,$);$.visible=!1,n.add($),Ae[k]={def:Q,G:$,doors:ae,inst:y,fur:Me,cap:Re,portals:Z,sm:Y,dirty:!0}}let lt=k=>{if(k.dressed)return;k.dressed=1;let Q=!k.def.set;Promise.all(k.portals.map(S=>h("games/"+S.id+".webp",{rep:!1}).then($=>($.flipY=!1,S.m.uniforms.map.value=se($),$.image)))).then(S=>{if(!Q||!S.length)return;let $=k.sm.emissiveMap,fe=$.image,Re=fe.getContext("2d"),Y=fe.width/4,Me=fe.height/4;for(let ae=0;ae<16;ae++)Re.drawImage(S[ae%S.length],ae%4*Y,(ae>>2)*Me,Y,Me);$.needsUpdate=!0}).catch(S=>{k.dressed=0,console.error(S)})},se=k=>{let Q=new Bt(k.image);return Q.colorSpace=Dt,Q.anisotropy=8,Q.generateMipmaps=!0,Q.minFilter=mA,Q.needsUpdate=!0,k.dispose(),Q},Pe={},pe=k=>{let Q=Mt[k].k;return Pe[Q]??=Promise.all([l(Q),h("lm_"+Q+".webp",{rep:!1})]).then(([S,$])=>{be(Q,S,$),Mt.forEach((fe,Re)=>fe.k===Q&&tt(Re))}).catch(S=>{throw delete Pe[Q],S})};be("boss",c,e.lm_boss),tt(SA),Pe.boss=Promise.resolve();let Le=document.createElement("canvas");Le.width=Le.height=512;let me=Le.getContext("2d");me.fillStyle="#0b0e18",me.fillRect(0,0,512,512);for(let k=0;k<512;k+=32)me.fillStyle="#141a2b",me.fillRect(k,0,1,512),me.fillRect(0,k,512,1);me.globalCompositeOperation="lighter";for(let k=0;k<40;k++){let Q=k/40*Math.PI*2,S=256+105*Math.cos(Q),$=256+105*Math.sin(Q),fe=me.createRadialGradient(S,$,0,S,$,16);fe.addColorStop(0,"rgba(255,190,110,.8)"),fe.addColorStop(1,"rgba(255,160,80,0)"),me.fillStyle=fe,me.fillRect(S-16,$-16,32,32)}let $e=new xn(Le);$e.colorSpace=Dt;let ke=new pt(new mr(109,64).rotateX(-Math.PI/2),new Wt({map:$e}));ke.position.set(20,Sc-.12,-20),n.add(ke);let Ke={data:k=>qA[Mt[k].k],at:f,shut:!1,v:new oe,calm:matchMedia("(prefers-reduced-motion:reduce)").matches,portal:(k,Q)=>Ae[k]?.portals.find(S=>S.id===Q),need:pe,floor:Ae,walk:(k,Q,S)=>!!Ae[k]&&d(Mt[k].k,Q,S)&&!(Ke.shut&&S>23.8&&S<24.4),room(k){let Q=qA[Mt[k.fl].k],S=_(Q,k.x,k.y);return S?hx(S[0]):""},soft:k=>["ARCADE","SCREENING","LOUNGE","MEETING","REVIEW","SOUND"].includes(_(qA[Mt[k.fl].k],k.x,k.y)?.[0]),cab:k=>k.y>24.35&&k.y<27.9&&(k.x>12.1&&k.x<15.9||k.x>24.1&&k.x<27.9),alone(k,Q){if(Q){Ke.hid=Ae.filter((S,$)=>S&&S.G.visible&&$!==k.fl&&$<yA);for(let S of Ke.hid)S.G.visible=!1}else for(let S of Ke.hid)S.G.visible=!0},snap(k){Ke.update(k,9,!1)},async rest(){for(let k of[0,1,2,yA])try{await pe(k)}catch(Q){console.error(Q)}},update(k,Q,S){let $=k.fl,fe=yA-1,Re=performance.now()/1e3,Y=k.y>24.15&&k.y<27.85&&k.x>16.15&&k.x<23.85,Me=$<yA&&k.y<24&&k.y>-1;Ae.forEach((ae,ce)=>{if(!ae)return;let y=ce===$||Me&&ce<yA&&ce-$<3&&$-ce<3||Y&&Math.abs(ce-$)===1||ce===yA&&S;if(ae.G.visible=y,ae.fur.visible=y&&(ce===$||!Y&&(ce===$-1&&k.y<15.9||ce===yA)),!!y){ae.cap&&(ae.cap.visible=ce===fe||ce===$+2),ce===$&&lt(ae);for(let w of ae.portals){let B=ce===$?Math.hypot(Math.max(0,Math.abs(k.x-w.x)-1.4),k.y-w.y):9,ie=w.diving?2.2:Math.max(0,1-Math.max(0,B-.5)/2.6);w.amp+=(ie-w.amp)*Math.min(1,Q*3);let Z=w.m.uniforms;Z.t.value=Re%1e3,Z.amp.value=Ke.calm?w.amp*.3:w.amp,Z.go.value=w.diving??0,ce===$&&!w.diving&&Z.hit.value.lerp(Ke.v.set(Math.min(.9,Math.max(.1,.5-(k.x-w.x)/Ve)),.55),Math.min(1,Q*5))}for(let w of ae.doors){let B=w.near,ie=w.near=ce===$&&Math.hypot(k.x-w.x,k.y-w.y)<(w.t==="main"?3.4:w.t==="lift"?2.1:1.9)&&Math.abs(k.z-Mt[ce].z)<1&&!(Ke.shut&&w.t==="lift"),Z=Math.min(1,Math.max(0,w.v+(ie?1:-1)*Q*2.4));ie&&!B&&w.v<.1&&Q<1&&!(w.a>=Math.PI)&&Ke.onDoor?.(w.t),Z!==w.v&&(w.v=Z,ae.dirty=!0)}if(ae.dirty){ae.dirty=!1;for(let w of ae.inst)w.userData.d.forEach((B,ie)=>{let Z=B.v*B.v*(3-2*B.v)*B.s;w.setMatrixAt(ie,C(B.x+Math.cos(B.a)*Z,B.y+Math.sin(B.a)*Z,B.a))}),w.instanceMatrix.needsUpdate=!0}}}),ke.visible=$<yA}};return Ke}var np=n=>new URL("./assets/snd/"+n+".mp3",import.meta.url).href,Jh={},XA,Rs,Bn,NA=!0;try{NA=localStorage.getItem("tower-sound")!=="off"}catch{}var ux=["door","chime","ride","vault","portal","step","click"],lA={get on(){return NA},start(){if(XA){XA.state==="suspended"&&XA.resume();return}try{XA=new(window.AudioContext||window.webkitAudioContext),Rs=XA.createGain(),Rs.gain.value=NA?1:0,Rs.connect(XA.destination);for(let n of ux)fetch(np(n)).then(e=>e.arrayBuffer()).then(e=>XA.decodeAudioData(e)).then(e=>Jh[n]=e).catch(()=>{});Bn=new Audio(np("lobby")),Bn.loop=!0,Bn.volume=.2,NA&&Bn.play().catch(()=>{})}catch{}},play(n,e=1,t=1,A=0){if(!XA||!NA||!Jh[n])return;let i=XA.createBufferSource(),s=XA.createGain();i.buffer=Jh[n],i.playbackRate.value=t,s.gain.value=e,i.connect(s).connect(Rs),i.start(XA.currentTime+A)},toggle(){NA=!NA;try{localStorage.setItem("tower-sound",NA?"on":"off")}catch{}return Rs&&(Rs.gain.value=NA?1:0),Bn&&(NA?Bn.play().catch(()=>{}):Bn.pause()),NA},hush(){Bn?.pause()},back(){NA&&Bn?.play().catch(()=>{})}};for(let n of["pointerup","keydown","touchend"])addEventListener(n,()=>lA.start(),{passive:!0});var Qe=n=>document.getElementById(n),Ic=5,fx=4.3617,dx=8,sa=matchMedia("(pointer:coarse)").matches,Lc=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),BA=(n,e,t)=>{let A=Lc((t-n)/(e-n));return A*A*(3-2*A)},Ls=Qe("view"),uA=new mc({canvas:Ls,antialias:!1,powerPreference:"high-performance"});uA.toneMapping=Pi;uA.toneMappingExposure=.52;var bA=new ar;bA.background=new Ce(198159);var Jt=new Ut(70,1,.05,900);Jt.rotation.order="YXZ";var iu=0,ip=0,su=()=>{ip++;let n=Qe("bar");n&&(n.style.width=Math.min(100,100*ip/iu)+"%")},px=new wi,zt=(n,{srgb:e=!0,rep:t=!0,flip:A=!1}={})=>(iu++,px.loadAsync("assets/"+n).then(i=>(i.flipY=A,e&&(i.colorSpace=Dt),i.wrapS=i.wrapT=t?QA:fA,i.anisotropy=8,su(),i))),mx={floor:zt("marble_floor.webp"),wall:zt("marble_wall.webp"),black:zt("marble_black.webp"),walnut:zt("walnut.webp"),banner:zt("banner.webp",{rep:!1}),screen:zt("screen.webp",{rep:!1}),tablet:zt("tablet.webp",{rep:!1}),tabletE:zt("tablet_e.webp",{rep:!1}),parquet:zt("parquet.webp"),carpet:zt("carpet.webp"),screens:zt("screens.webp",{rep:!1}),lm_boss:zt("lm_boss.webp",{rep:!1}),lm:zt("lm_room.webp",{rep:!1}),lt:zt("lm_tablet.webp",{rep:!1}),env:zt("env.webp",{flip:!0}),sky:zt("sky.webp",{rep:!1,flip:!0}),far:zt("city_far.webp",{rep:!1,flip:!0}),mid:zt("city_mid.webp",{rep:!1,flip:!0}),near:zt("city_near.webp",{rep:!1,flip:!0})},gx=new bc().setMeshoptDecoder($d),lp=n=>import(new URL("./assets/"+n+".js",import.meta.url).href).then(e=>{let t=atob(e.default),A=new Uint8Array(t.length);for(let i=0;i<t.length;i++)A[i]=t.charCodeAt(i);return gx.parseAsync(A.buffer,"")});iu+=6;var[wx,bx,Px]=["model","kit","boss"].map(n=>lp(n).then(e=>(su(),e))),Yt={rt:new It(512,512,{type:Ht,generateMipmaps:!0,minFilter:mA,samples:4}),cam:new Ut,mat:{value:new Je},tex:{value:null},on:{value:1},y:{value:0}};Yt.tex.value=Yt.rt.texture;function xx(){let n=Yt.cam,e=new I(0,1,0),t=Jt.position,A=Yt.y.value;n.position.set(t.x,2*A-t.y,t.z);let i=new I(0,0,-1).applyQuaternion(Jt.quaternion).add(t);i.y=2*A-i.y,n.up.set(0,1,0).applyQuaternion(Jt.quaternion).reflect(e),n.lookAt(i),n.near=Jt.near,n.far=Jt.far,n.updateMatrixWorld(),n.projectionMatrix.copy(Jt.projectionMatrix),Yt.mat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse);let s=new DA(e,-A-.004).applyMatrix4(n.matrixWorldInverse),r=new ut(s.normal.x,s.normal.y,s.normal.z,s.constant),a=n.projectionMatrix,o=a.elements,c=new ut((Math.sign(r.x)+o[8])/o[0],(Math.sign(r.y)+o[9])/o[5],-1,(1+o[10])/o[14]);r.multiplyScalar(2/r.dot(c)),o[2]=r.x,o[6]=r.y,o[10]=r.z+1,o[14]=r.w,Yt.on.value=0,Yt.tex.value=null;let l=uA.toneMapping;uA.toneMapping=CA,uA.setRenderTarget(Yt.rt),uA.clear(),yt.alone(X,!0),uA.render(bA,n),yt.alone(X,!1),uA.setRenderTarget(null),uA.toneMapping=l,Yt.on.value=1,Yt.tex.value=Yt.rt.texture}var Dx=At.lights_fragment_maps;function $n(n,{lm:e=!1,mir:t=!1,vl:A=!1}={}){return n.onBeforeCompile=i=>{Object.assign(i.uniforms,{mTex:Yt.tex,mMat:Yt.mat,mOn:Yt.on,mY:Yt.y}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <project_vertex>",`#include <project_vertex>
vWP=(modelMatrix*vec4(transformed,1.)).xyz;`);let s=Dx;e&&(s=s.replace(/iblIrradiance \+= getIBLIrradiance\([^;]*;/,"")),s+=e?`
radiance*=clamp(dot(texture2D(lightMap,vLightMapUv).rgb,vec3(.33))*lightMapIntensity*.55+.06,0.,1.);`:"",A&&(s=s.replace(/iblIrradiance \+= getIBLIrradiance\([^;]*;/,"irradiance+=vLit*vLit*"+(Ic*Math.PI).toFixed(4)+";")+`
radiance*=clamp(dot(vLit*vLit,vec3(.33))*`+(Ic*1.6).toFixed(3)+"+.30,0.,1.);",i.vertexShader=i.vertexShader.replace("varying vec3 vWP;","varying vec3 vWP;attribute vec4 color;varying vec3 vLit;").replace("vWP=(","vLit=color.rgb;vWP=("),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLit;`)),t&&(s+=`
      if(mOn>.5 && abs(vWP.y-mY)<.03){
        vec4 q=mMat*vec4(vWP,1.); vec2 u=q.xy/q.w; float d=length(vWP-cameraPosition);
        vec3 r=texture2D(mTex,u,.6).rgb*.5; vec2 o=vec2(.0016,.0045);
        r+=texture2D(mTex,u+vec2(0.,o.y),1.6).rgb*.17+texture2D(mTex,u-vec2(0.,o.y),1.6).rgb*.17+texture2D(mTex,u+vec2(o.x,0.),1.6).rgb*.08+texture2D(mTex,u-vec2(o.x,0.),1.6).rgb*.08;
        radiance=mix(min(r,vec3(12.))*1.9,radiance*1.5+vec3(.55,.5,.42),metalnessFactor*.72);
      }`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;uniform sampler2D mTex;uniform mat4 mMat;uniform float mOn,mY;`).replace("#include <lights_fragment_maps>",s)},n.customProgramCacheKey=()=>"hm"+e+t+A,n}var OA=n=>new An(n),On={},Tc=new kt,yt,eu,Nc,tu,sp,na,ia,yi,hp=[];async function _x(){let n={};await Promise.all(Object.entries(mx).map(async([C,F])=>n[C]=await F));let e=await wx;n.env.mapping=xi;let t=new vs(uA);bA.environment=t.fromEquirectangular(n.env).texture,bA.environmentIntensity=dx,n.lm.channel=n.lm_boss.channel=n.lt.channel=1;let A={lightMap:n.lm,lightMapIntensity:Ic*Math.PI},i=(C,F={})=>$n(OA({...A,...C}),{lm:!0,...F}),s=(C,F,L)=>new Wt({color:new Ce(C,F,L)});sp=s(.5,2,5),eu=new An({color:776,roughness:.12,emissive:16777215,emissiveMap:n.screen,emissiveIntensity:.7,envMapIntensity:.22}),Nc=$n(OA({map:n.tablet,roughness:.85,envMapIntensity:.25,lightMap:n.lt,lightMapIntensity:0,emissive:16777215,emissiveMap:n.tabletE,emissiveIntensity:0}),{lm:!0}),tu=$n(OA({color:new Ce(.36,.28,.17),roughness:.9,envMapIntensity:.2,lightMap:n.lt,lightMapIntensity:0}),{lm:!0});let r=$n(OA({color:new Ce(.9,.6,.25),roughness:.26,metalness:1,envMapIntensity:1.15}),{mir:!0}),a={marble_floor:i({map:n.floor,roughness:.14},{mir:!0}),marble_wall:i({map:n.wall,roughness:.28}),marble_black:i({map:n.black,roughness:.14,envMapIntensity:.7},{mir:!0}),walnut:i({map:n.walnut,roughness:.34}),plaster:i({color:new Ce(.62,.59,.55),roughness:.9}),concrete:i({color:new Ce(.05,.055,.075),roughness:.8}),leather:$n(OA({color:new Ce(.05,.046,.05),roughness:.36,envMapIntensity:1.6}),{vl:!0}),statue:$n(OA({color:new Ce(.5,.37,.25),roughness:.3,metalness:.86,envMapIntensity:1.25}),{vl:!0}),banner:i({map:n.banner,roughness:.95,side:Kt}),gold:r,bronze:OA({color:new Ce(.035,.03,.028),roughness:.35,metalness:.6}),steel:OA({color:new Ce(.16,.17,.2),roughness:.35,metalness:.9}),glass_black:OA({color:131844,roughness:.05,envMapIntensity:.7}),window:OA({color:0,roughness:.02,transparent:!0,opacity:.1,depthWrite:!1}),led_warm:s(4.6,3,1.5),led_soft:s(2.2,1.35,.62),led_ring:s(5.2,3.7,2.1),led_blue:sp,screen:eu,stone:Nc,stone_side:tu},o=$n(OA({map:n.black,roughness:.14}),{mir:!0});e.scene.traverse(C=>{if(C.name.startsWith("W_")&&(On[C.name.slice(2)]=C),!C.isMesh)return;let F=C.material.name.replace(/^E_HM_/,"").replace(/\.\d+$/,""),L=!1;for(let U=C;U;U=U.parent)/hatch|lift/.test(U.name)&&(L=!0);C.material=L&&F==="marble_black"?o:a[F],C.material||console.error("no material",F)}),bA.add(Tc),Tc.add(e.scene);for(let C of["hatch_L","hatch_R","tablet","lift"]){let F=new kt;F.add(On[C]),(C==="tablet"||C==="lift"?bA:Tc).add(F),On[C]=F}yt=Ap({scene:bA,T:n,M:a,lit:i,patch:$n,std:OA,led:s,LM_MAX:Ic,kit:await bx,boss:await Px,loadGlb:lp,tex:zt,arcTex:[n.sky,n.far,n.mid,n.near]});let c=(C,F,L,U,V,j)=>{for(let H of[0,1]){let q=H?Math.PI-V:V,Ae=[],be=[],Te=[];for(let[de,Be]of[[L,0],[U,1]])for(let Ue=0;Ue<=48;Ue++){let xe=(H?Math.PI:0)-q+2*q*Ue/48;Ae.push(20+F*Math.sin(xe),de,-(8-F*Math.cos(xe))),be.push(H?Ue/48:1-Ue/48,Be)}for(let de=0;de<48;de++)Te.push(de,de+1,de+48+1,de+1,de+48+2,de+48+1);let Ve=new vt;Ve.setAttribute("position",new gt(Ae,3)),Ve.setAttribute("uv",new gt(be,2)),Ve.setIndex(Te);let K=new pt(Ve,new Wt({map:C,color:new Ce(j,j,j),side:Kt,transparent:U<200,alphaTest:U<200?.02:0,depthWrite:U>200}));K.renderOrder=-F,bA.add(K)}};c(n.sky,420,-160,330,1.75,1.15),c(n.far,300,-75,150,1.35,2.3),c(n.mid,190,-58,72,1.35,2.2),c(n.near,110,-40,27,1.35,1.8);let l=new _n;l.moveTo(-2.6,0),l.lineTo(-1.6,.5),l.lineTo(.6,.62),l.lineTo(1.5,.3),l.lineTo(2.9,.05),l.lineTo(1.2,-.3),l.lineTo(-1.8,-.35),l.closePath();let h=new vn(l,{depth:.7,bevelEnabled:!0,bevelSize:.25,bevelThickness:.4,bevelSegments:1}),u=new _n;u.moveTo(.6,0),u.lineTo(-1.6,2.4),u.lineTo(-2.2,2.3),u.lineTo(-1.5,0),u.lineTo(-2.2,-2.3),u.lineTo(-1.6,-2.4),u.closePath();let f=new vn(u,{depth:.12,bevelEnabled:!1}),d=new Wt({color:791600}),b=document.createElement("canvas");b.width=b.height=64;let m=b.getContext("2d"),p=m.createRadialGradient(32,32,0,32,32,32);p.addColorStop(0,"#fff"),p.addColorStop(.25,"rgba(255,255,255,.55)"),p.addColorStop(1,"rgba(255,255,255,0)"),m.fillStyle=p,m.fillRect(0,0,64,64);let D=new xn(b),M=(C,F)=>{let L=new or(new as({map:D,color:C,blending:an,depthWrite:!1,transparent:!0}));return L.scale.setScalar(F),L};for(let C=0;C<5;C++){let F=new kt,L=new pt(h,d),U=new pt(f,d);L.position.z=-.35,U.rotation.x=-Math.PI/2;let V=M(new Ce(1,2.6,5),2),j=M(new Ce(4,1.2,.5),1.3);V.position.set(-3.6,.1,0),j.position.set(1.4,.6,0),F.add(L,U,V,j),F.userData={R:62+C*17,h:5+C*5.2,v:(C%2?-1:1)*(.022+.006*C),o:C*.47},bA.add(F),hp.push(F)}let x=new vt,E=[],v=[],g=[[-2.45,-1.2],[2.45,-1.2],[2.45,1.2],[-2.45,1.2]];for(let C=0;C<4;C++){let[F,L]=[g[C],g[(C+1)%4]],U=(V,j,H,ne)=>{E.push(20+V[0]*(1+j*.035),j,-(11.5+V[1]*(1+j*.07))),v.push(H,ne)};U(F,-.3,1,0),U(L,-.3,1,1),U(L,4.6,0,1),U(F,-.3,1,0),U(L,4.6,0,1),U(F,4.6,0,0)}x.setAttribute("position",new gt(E,3)),x.setAttribute("k",new gt(v,2)),na=new pt(x,new Nt({uniforms:{a:{value:0}},transparent:!0,depthWrite:!1,side:Kt,blending:an,vertexShader:"attribute vec2 k;varying vec2 v;void main(){v=k;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float a;varying vec2 v;void main(){float e=smoothstep(0.,.3,v.y)*smoothstep(1.,.7,v.y);gl_FragColor=vec4(vec3(.22,.62,1.5)*v.x*v.x*v.x*e*a,1.);}"})),na.visible=!1,bA.add(na);let _=new tn(.05,2.5);_.rotateX(-Math.PI/2),ia=new pt(_,new Wt({color:0,blending:an,transparent:!0,depthWrite:!1})),ia.position.set(20,.006,-11.5),bA.add(ia);let O=[];for(let C=0;C<160;C++)O.push((Math.random()-.5)*4.6,Math.random()*4.2,(Math.random()-.5)*2.4);let T=new vt;T.setAttribute("position",new gt(O,3)),yi=new pi(T,new jn({map:D,color:new Ce(.8,1.7,3),size:.05,transparent:!0,opacity:0,depthWrite:!1,blending:an})),yi.position.set(20,0,-11.5),bA.add(yi)}var Au=9,ct={t:0,dir:0,lit:0,shake:0,up:0};function up(){let n=ct.t,e=BA(1,1.7,n),t=BA(1.6,3.6,n),A=BA(3,8.3,n);for(let[o,c]of[["hatch_L",-1],["hatch_R",1]])On[o].position.set(c*2.55*t,-.34*e,0);let i=-3.95*(1-A);On.tablet.position.y=On.lift.position.y=i,On.tablet.visible=On.lift.visible=n>.9||X.fl===yA;let s=BA(-3.4,-.4,i);Nc.lightMapIntensity=tu.lightMapIntensity=fx*Math.PI*(.1+.9*s),Nc.emissiveIntensity=.5*A+2.2*BA(7.6,9,n);let r=BA(.9,2.4,n)*(1-.72*BA(7.6,9,n));na.material.uniforms.a.value=r*.4,na.visible=r>.01,yi.material.opacity=BA(2,4,n)*.8,yi.visible=n>1.5;let a=BA(.25,.9,n)*(1-BA(1.6,2.2,n));ia.material.color.setRGB(1.2*a,3.2*a,7*a),ia.visible=a>.01,ct.shake=ct.dir?BA(1,1.6,n)*(1-BA(8,8.6,n)):0}function ru(){kc&&(ct.dir=ct.dir?-ct.dir:ct.t>Au/2?-1:1,ct.lit=1,lA.play("click",.5),lA.play("vault",.8),Fs(ct.dir>0?"The floor is opening":"The tablet is going back down",3500))}var X={x:20,y:18.4,z:0,yaw:0,pitch:.06,sit:!1,eye:1.68,fl:SA},hA={},Ns={x:0,y:0},Si=(n,e,t,A,i,s)=>n>t&&n<i&&e>A&&e<s,oa=()=>X.fl===SA&&Si(X.x,X.y,4,-1,36,20.02),fp=(n,e)=>{let t=Math.max(10-n,n-30,e-6.4);return t<=0?.9:Math.max(0,.9-.18*Math.ceil(t/.36))},dp=()=>ct.t>.8||ct.dir>0;function pp(n,e){if(n<4.95||n>35.05||e>19.05||e<4.95&&(n<10.45||n>29.55)||e<5&&Math.hypot(n-20,e-14.5)>13.8||Si(n,e,13.65,3.85,26.35,5.75)||Math.hypot(n-20,e-3.3)<.85)return!1;for(let t of[6.6,33.4])if(Si(n,e,t-1.15,5.85,t+1.15,8.15))return!1;return!(dp()&&Si(n,e,17.1,9.85,22.9,13.15))}var vx=(n,e)=>Si(n,e,16.15,Math.abs(n-20)<.3?23.9:24.15,23.85,27.85),Zh=Sc;function Mx(n,e,t){if(n<16.42||n>23.6||e>27.62)return null;let A=[];if(n>18.32&&Math.abs(e-25.21)<.2||Si(n,e,18.3,26.35,21.38,26.71))return null;if(e<25.2||n<=18.3)for(let s of Mt)A.push(s.z);if(n<=18.3&&e>=25.2&&A.push(Zh+4),n<18.32&&Math.abs(e-25.21)<.2&&Math.abs(t-Zh-4)<.5)return null;if(e>25.2)for(let s=Zh;s<0;s+=4)n>21.38?A.push(s+2):n>18.3&&A.push(e<26.53?s+2*(n-18.3)/3.08:s+2+2*(21.38-n)/3.08);let i=null;for(let s of A)Math.abs(s-t)<.5&&(i===null||Math.abs(s-t)<Math.abs(i-t))&&(i=s);return i}function Rc(n,e,t){if(vx(n,e))return Mx(n,e,t);let A=yt.at(t),i=Mt[A];return Math.abs(t-i.z)>1.3?null:A===SA&&pp(n,e)?fp(n,e):yt.walk(A,n,e)?i.z:null}var mp=(n,e)=>X.fl===SA&&e<19.1?fp(n,e):Mt[X.fl].z;function gp(n){if(typeof n=="number")return Bs(n,20,21.8,0);X.fl=SA,X.sit=n==="chair",X.sit?(X.x=20,X.y=3.22,X.yaw=Math.PI,X.pitch=aa<Ti?.02:-.12):(X.x=20,X.y=18.4,X.yaw=0,X.pitch=.06),X.gz=X.z=mp(X.x,X.y),Fc()}function Bs(n,e,t,A){X.sit=!1,X.fl=n,X.x=e,X.y=t,X.gz=X.z=Mt[n].z,X.yaw=A,X.pitch=.02,yt.snap(X),Fc()}var rp="";function Fc(){let n=oa();Qe("chair").hidden=!n||X.sit,Qe("stand").hidden=!X.sit;let e=Mt[X.fl].n+" \xB7 "+(n?"Hova\u2019s office":yt.room(X));e!==rp&&(Qe("where").textContent=rp=e);let t=yt.cab(X);t&&!Ei&&!jA&&Ri(!0,!0),!t&&Ei&&Ri(!1),Ei=t}var Ei=!1,jA=!1;function Ri(n,e=!1){Qe("panel").hidden=!n,Qe("ptitle").textContent=e?"Lift: choose a floor":"Go to a floor",n&&document.querySelectorAll("#floors button").forEach(t=>t.setAttribute("aria-current",+t.dataset.f===X.fl))}var Mi=n=>new Promise(e=>setTimeout(e,n));async function wp(n){if(jA)return;if(Ri(!1),n===X.fl&&!X.sit){Ei||Bs(n,20,21.8,0);return}jA=!0;let e=Ei,t=X.x,A=X.y;e&&(yt.shut=!0,await Mi(700),lA.play("ride",2.2)),Qe("fade").classList.add("on"),Qe("fade").firstElementChild.textContent=(n>X.fl?"Going up to ":"Going down to ")+Mt[n].n,await Mi(450);try{await yt.need(n)}catch(i){console.error(i),Qe("fade").classList.remove("on"),yt.shut=jA=!1,Fs("That floor could not load. Check your connection and try again.",6e3);return}await Mi(e?1100:250),Bs(n,e?t:20,e?A:21.8,e?X.yaw:0),await Mi(80),Qe("fade").classList.remove("on"),jA=!1,e&&(Ei=!0,yt.shut=!0,lA.play("chime",.8),await Mi(500),yt.shut=!1,X.faceDoor=1),Fs(Mt[n].d,5e3)}function bp(n){if(X.dive)return;if(X.step>0){let s=Math.min(X.step,n*2.2);X.step-=s,Rc(X.x,X.y+s,X.z)!==null&&(X.y+=s)}let e=(hA.KeyW||hA.ArrowUp?1:0)-(hA.KeyS||hA.ArrowDown?1:0)-Ns.y,t=(hA.KeyD||hA.ArrowRight?1:0)-(hA.KeyA||hA.ArrowLeft?1:0)+Ns.x,A=Math.hypot(e,t);if(X.faceDoor){let s=Math.atan2(Math.sin(-X.yaw),Math.cos(X.yaw));X.yaw+=s*Math.min(1,n*4),(Math.abs(s)<.03||A>.08)&&(X.faceDoor=0)}if(A>.08&&!jA){X.sit&&Pp(),A>1&&(e/=A,t/=A);let s=(hA.ShiftLeft?6:3.4)*n,r=Math.sin(X.yaw),a=Math.cos(X.yaw),o=(r*e-a*t)*s,c=-(a*e+r*t)*s,l=X.x,h=X.y,u=Math.max(1,Math.ceil(s/.12));for(;u--;){let f=Math.max(1,Math.ceil(s/.12)),d=o/f,b=c/f;for(let[m,p]of[[d,b],[d,0],[0,b]]){if(!m&&!p)continue;let D=Rc(X.x+m,X.y+p,X.gz??X.z);if(D!==null){X.x+=m,X.y+=p,X.gz=D;break}}}X.fl=yt.at(X.gz??X.z),Fc(),Qh+=Math.hypot(X.x-l,X.y-h),Qh>.82&&(Qh=0,lA.play("step",yt.soft(X)?.1:.34,.92+Math.random()*.16)),ap(n,c<-s*.35)}else ap(n,!1);!X.sit&&oa()&&dp()&&Si(X.x,X.y,17.1,9.85,22.9,13.15)&&(X.y+=(X.y>11.5?1:-1)*n*3.5);let i=Rc(X.x,X.y,X.z);X.gz=i??X.gz??X.z,X.sit&&(X.gz=.9),X.z+=(X.gz-X.z)*Math.min(1,n*11)}var Cc=0,Qh=0,yx=matchMedia("(prefers-reduced-motion:reduce)").matches;function ap(n,e){let t=yt.floor[X.fl]?.portals.find(A=>Math.abs(X.x-A.x)<1.75&&X.y<A.y+1.15);Qe("enter").hidden=!t||jA,t&&Qe("enter").dataset.id!==t.id&&(Qe("enter").dataset.id=t.id,Qe("enter").textContent="Enter "+t.n),Cc=t&&e&&X.y<t.y+.62?Cc+n:0,Cc>.1&&Uc(t)}async function Uc(n){if(jA)return;jA=!0,Cc=0,Qe("enter").hidden=!0,Ri(!1),yt.need(X.fl);let e={x:X.x,y:X.y,yaw:Math.atan2(Math.sin(X.yaw),Math.cos(X.yaw)),pitch:X.pitch},t=yx?500:1500,A=performance.now();lA.play("portal",1.1,.9),navigator.vibrate?.(30),Qe("dive").style.backgroundImage=`url(${new URL("./assets/games/"+n.id+".webp",import.meta.url).href})`,X.dive=!0,await new Promise(i=>{let s=()=>{let r=Math.min(1,(performance.now()-A)/t),a=r*r*(3-2*r);X.x=e.x+(n.x-e.x)*Math.min(1,a*1.6),X.y=e.y+(n.y+.1-e.y)*a*a,X.yaw=e.yaw*(1-Math.min(1,a*1.5)),X.pitch=e.pitch*(1-a),X.z+=(Mt[X.fl].z-.52*a-X.z)*.2,n.diving=Math.max(.001,(r-.35)/.65),r>.8&&Qe("dive").classList.add("on"),r<1?setTimeout(s,12):i()};s()}),await Mi(260),lA.hush();try{history.replaceState(null,"","?from="+n.id)}catch{}location.href="play.html?g="+n.id}function au(n){let e=Aa[n],t=e?Mt.findIndex(i=>i.g===e.f):-1,A=t<0?null:yt.portal(t,n);if(!A)return!1;for(let i of yt.floor[t].portals)i.diving=void 0;return X.dive=!1,jA=!1,A.amp=1.6,Bs(t,A.x,A.y+1,0),X.step=1.6,Qe("dive").classList.remove("on"),lA.back(),!0}addEventListener("pageshow",n=>{n.persisted&&kc&&au(new URLSearchParams(location.search).get("from"))});function Pp(){X.sit=!1,X.x=18.6,X.y=3.1,X.gz=X.z=.9,Fc()}var op=new Ir,Sx=new rA(new I(14,.9,-5.4),new I(26,1.78,-4.2));function xp(n,e){if(X.fl<yA&&!Qe("enter").hidden&&Math.cos(X.yaw)>.5&&e<Ti*.8){let t=yt.portal(X.fl,Qe("enter").dataset.id);if(t&&X.y<t.y+1.15)return Uc(t),!0}return oa()?(op.setFromCamera(new oe(n/aa*2-1,1-e/Ti*2),Jt),op.ray.intersectsBox(Sx)?(ru(),!0):!1):!1}var ou=n=>Cs?[n.clientY,innerWidth-n.clientX]:[n.clientX,n.clientY],Bc=new Map;Ls.addEventListener("pointerdown",n=>{let[e,t]=ou(n);Bc.set(n.pointerId,{x:e,y:t,m:0,t:n.timeStamp});try{Ls.setPointerCapture(n.pointerId)}catch{}});Ls.addEventListener("pointermove",n=>{let e=Bc.get(n.pointerId);if(!e)return;let[t,A]=ou(n),i=t-e.x,s=A-e.y;if(e.m+=Math.abs(i)+Math.abs(s),e.x=t,e.y=A,e.m>6){let r=sa?.0052:.0036;X.yaw+=i*r,X.pitch=Lc(X.pitch+s*r,-1.2,1.2)}});var Dp=n=>{let e=Bc.get(n.pointerId);Bc.delete(n.pointerId),e&&n.type==="pointerup"&&e.m<12&&n.timeStamp-e.t<600&&xp(...ou(n))};Ls.addEventListener("pointerup",Dp);Ls.addEventListener("pointercancel",Dp);var Os=Qe("joy"),_p=Qe("nub"),ra=null,vp=n=>{let e=Os.getBoundingClientRect(),t=e.width/2,A=(n.clientX-e.left-t)/(t*.7),i=(n.clientY-e.top-t)/(t*.7);Cs&&([A,i]=[i,-A]);let s=Math.hypot(A,i);s>1&&(A/=s,i/=s),Ns.x=A,Ns.y=i,_p.style.transform=`translate(${A*t*.55}px,${i*t*.55}px)`};Os.addEventListener("pointerdown",n=>{ra=n.pointerId;try{Os.setPointerCapture(ra)}catch{}vp(n)});Os.addEventListener("pointermove",n=>{n.pointerId===ra&&vp(n)});var Mp=n=>{n.pointerId===ra&&(ra=null,Ns.x=Ns.y=0,_p.style.transform="")};Os.addEventListener("pointerup",Mp);Os.addEventListener("pointercancel",Mp);addEventListener("keydown",n=>{n.target.tagName==="BUTTON"&&(n.code==="Space"||n.code==="Enter")||(hA[n.code]=1,n.code==="Escape"&&Ri(!1),n.code==="Enter"&&!Qe("enter").hidden&&Qe("enter").click(),(n.code==="KeyE"||n.code==="Space")&&oa()&&(n.preventDefault(),n.repeat||ru()),n.code.startsWith("Arrow")&&n.preventDefault())});addEventListener("keyup",n=>hA[n.code]=0);addEventListener("blur",()=>{for(let n in hA)hA[n]=0});Qe("enter").onclick=()=>{let n=yt.portal(X.fl,Qe("enter").dataset.id);n&&Uc(n)};Qe("snd").onclick=()=>{Qe("snd").textContent=lA.toggle()?"Sound is on":"Sound is off"};Qe("snd").textContent=lA.on?"Sound is on":"Sound is off";addEventListener("click",n=>{n.target.closest("button")&&lA.play("click",.35)});Qe("chair").onclick=()=>{gp("chair"),Fs("Tap your desk",6e3)};Qe("stand").onclick=Pp;Qe("lifts").onclick=()=>Ri(Qe("panel").hidden,Ei);Qe("pclose").onclick=()=>Ri(!1);for(let n=SA;n>=0;n--){let e=document.createElement("button"),t=document.createElement("b");t.textContent=n+1,e.append(t,Mt[n].n),e.dataset.f=n,e.onclick=()=>wp(n),Qe("floors").append(e)}var Cs=!1,aa=innerWidth,Ti=innerHeight,Is=!1,Ex=()=>{Cs=Is&&innerWidth<innerHeight,document.documentElement.classList.toggle("rot",Cs),aa=Cs?innerHeight:innerWidth,Ti=Cs?innerWidth:innerHeight,document.documentElement.classList.toggle("low",Ti<520),Qe("stage").style.width=aa+"px",Qe("stage").style.height=Ti+"px",Qe("side").textContent=Is?"Upright view":"Sideways view",Qe("side").hidden=!sa||!Is&&innerWidth>innerHeight};Qe("side").onclick=async()=>{if(Is=!Is,Is)try{await document.documentElement.requestFullscreen?.(),await screen.orientation.lock("landscape"),await Mi(350)}catch{}else try{screen.orientation.unlock(),document.fullscreenElement&&await document.exitFullscreen()}catch{}ca()};var cp;function Fs(n,e){Qe("hint").textContent=n,Qe("hint").classList.add("on"),clearTimeout(cp),cp=setTimeout(()=>Qe("hint").classList.remove("on"),e)}var Us=new vc(uA,new It(4,4,{type:Ht,samples:4}));Us.addPass(new Mc(bA,Jt));var yp=new Ts(new oe(4,4),.16,.45,1.6);Us.addPass(yp);Us.addPass(new yc);var Oc=sa?1:2,Tx=[[1,.35,!1],[1.5,.5,!0],[2,.75,!0]];function ca(){Ex();let n=aa,e=Ti,[t,A,i]=Tx[Oc],s=Math.min(devicePixelRatio||1,t);uA.setPixelRatio(s),uA.setSize(n,e,!1),Us.setPixelRatio(s),Us.setSize(n,e),yp.enabled=i,Yt.rt.setSize(Math.round(n*s*A),Math.round(e*s*A)),Jt.aspect=n/e,Jt.fov=n<e?82:e<520?60:66,Jt.updateProjectionMatrix()}addEventListener("resize",ca);addEventListener("orientationchange",()=>setTimeout(ca,200));var kc=!1,nu=0,$h=0,Ec=0;function Rx(n){let e=(n-nu)/1e3,t=Lc(e,0,.05);if(nu=n,ct.dir&&(ct.t+=ct.dir*t,ct.t>=Au||ct.t<=0)){ct.t=Lc(ct.t,0,Au);let i=ct.dir>0;ct.dir=0,Fs(i?"Tap the desk again to send it back down":"Tap the desk to raise the tablet",5e3)}ct.up+=((ct.t>0||ct.dir?1:0)-ct.up)*Math.min(1,t*2.2),ct.lit+=((ct.t>0||ct.dir?1:0)-ct.lit)*Math.min(1,t*3),eu.emissiveIntensity=1.5+.12*Math.sin(n/700)*(1-ct.lit)+2.2*ct.lit,bp(t),up(),Yt.y.value=Mt[X.fl].z,Tc.visible=X.fl===SA&&X.y<24.2||X.fl===yA&&ct.t>.9,yt.update(X,t,ct.t>.9&&oa());let A=ct.shake*.006*(matchMedia("(prefers-reduced-motion:reduce)").matches?0:1);Jt.position.set(X.x+Math.sin(n*.071)*A,X.z+(X.sit?1.32+.56*ct.up:X.eye)+Math.sin(n*.093)*A,-(X.y+(X.sit?.5*ct.up:0))),Jt.rotation.set(X.pitch-(X.sit?.12*ct.up:0),X.yaw+0,0),Jt.rotation.y+=Math.PI,Jt.updateMatrixWorld();for(let i of hp){let s=i.userData,r=((s.o+n/1e3*s.v)%2.4+2.4)%2.4-1.2;i.position.set(20+s.R*Math.sin(r),s.h+Math.sin(n/1900+s.o*9)*.5,-(8-s.R*Math.cos(r))),i.rotation.y=-Math.atan2(s.R*Math.sin(r),s.R*Math.cos(r))*-1+(s.v<0?Math.PI:0)}if(yi.visible){let i=yi.geometry.attributes.position;for(let s=0;s<i.count;s++)i.setY(s,(i.getY(s)+t*(.12+s%7*.03))%4.2);i.needsUpdate=!0}if(xx(),Us.render(),kc&&e<.5&&($h+=e,Ec++,Ec>=50)){let i=Ec/$h;$h=Ec=0,i<27&&Oc>0&&!window.__lock&&(Oc--,ca())}}_x().then(async()=>{let n=new URLSearchParams(location.search).get("from"),e=Aa[n];yt.onDoor=t=>lA.play("door",t==="lift"?.5:.75,t==="main"?.85:1),await Promise.all([0,1,2].map(t=>yt.need(t).then(su))),ca(),au(n)||Bs(0,20,2.2,Math.PI),up(),kc=!0,nu=performance.now(),uA.setAnimationLoop(Rx),Qe("load").classList.add("off"),setTimeout(()=>Qe("load").remove(),900),Fs(sa?"Walk with the left stick. Drag to look around. The lifts are straight ahead.":"Walk with W A S D. Drag to look around. The lifts are straight ahead.",9e3),sa||(Qe("joy").hidden=!0),yt.rest()}).catch(n=>{console.error(n),Qe("msg").textContent="The tower could not load. Close this page and open it again."});window.office={dive:Uc,emerge:au,SND:lA,TOP:SA,VAULT:yA,get busy(){return jA},step(n){hA.KeyW=1,bp(n),hA.KeyW=0},get tower(){return yt},ground:Rc,travel:wp,place:Bs,FLOORS:Mt,me:X,S:ct,go:gp,tapDesk:ru,tapAt:xp,free:pp,floorAt:mp,cam:Jt,scene:bA,renderer:uA,G:On,get q(){return Oc}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
