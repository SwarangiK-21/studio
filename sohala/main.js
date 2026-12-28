var Zc=0,ll=1,Jc=2;var ir=1,Kc=2,ws=3,_i=0,$e=1,rn=2,Vi=0,Ts=1,cl=2,hl=3,ul=4,As=5;var Gi=100,Qc=101,jc=102,th=103,eh=104,Aa=200,qn=201,nh=202,ih=203,sr=204,dl=205,sh=206,rh=207,ah=208,oh=209,lh=210,ch=211,hh=212,uh=213,dh=214,Zr=0,Jr=1,Kr=2,fs=3,Qr=4,jr=5,ta=6,ea=7,fl=0,fh=1,ph=2,Yn=0,pl=1,ml=2,gl=3,xl=4,vl=5,_l=6,yl=7;var Ml=300,ri=301,yi=302,rr=303,ar=304,ps=1e3,mn=1001,na=1002,Se=1003,Ea=1004;var Sl=1005;var Re=1006,mh=1007;var In=1008;var dn=1009,bl=1010,wl=1011,Es=1012,Ra=1013,Ln=1014,_n=1015,Dn=1016,Ca=1017,Pa=1018,Hi=1020,Tl=35902,Al=35899,El=1021,Rl=1022,Nn=1023,Vn=1026,$n=1027,Cl=1028,Ia=1029,Mi=1030,La=1031;var Da=1033,or=33776,lr=33777,cr=33778,hr=33779,Na=35840,Ua=35841,Fa=35842,Oa=35843,Ba=36196,za=37492,ka=37496,Va=37488,Ga=37489,ur=37490,Ha=37491,Wa=37808,Xa=37809,qa=37810,Ya=37811,$a=37812,Za=37813,Ja=37814,Ka=37815,Qa=37816,ja=37817,to=37818,eo=37819,no=37820,io=37821,so=36492,ro=36494,ao=36495,oo=36283,lo=36284,dr=36285,co=36286;var Hs=2300,ia=2301,qr=2302,tl=2303,el=2400,nl=2401,il=2402;var gh=3200;var Pl=0,xh=1,ai="",hn="srgb",Ni="srgb-linear",Ws="linear",fe="srgb";var Yr=7680;var vh=519,_h=512,yh=513,Mh=514,Il=515,Sh=516,bh=517,Ll=518,Dl=519,wh=35044;var Nl="300 es",gn=2e3,Xs=2001;function qu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Yu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yu.Float16Array=Float16Array);function $u(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Th(){let i=ms("canvas");return i.style.display="block",i}var yc={},gs=null;function Ul(...i){let t="THREE."+i.shift();gs?gs("log",t,...i):console.log(t,...i)}function Ah(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function kt(...i){i=Ah(i);let t="THREE."+i.shift();if(gs)gs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ft(...i){i=Ah(i);let t="THREE."+i.shift();if(gs)gs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function kn(...i){let t=i.join(" ");t in yc||(yc[t]=!0,kt(...i))}function Eh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Rh={[Zr]:Zr,[Kr]:ta,[Qr]:Qr,[fs]:jr,[Jr]:Jr,[ta]:Kr,[ea]:ea,[jr]:fs},Gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Io=Math.PI/180,sa=180/Math.PI;function fr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function Zu(i,t){return(i%t+t)%t}function Lo(i,t,e){return(1-e)*i+e*t}function ho(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Fl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ju(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ku(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],p=n[s+3],u=r[a+0],g=r[a+1],x=r[a+2],S=r[a+3];if(p!==S||c!==u||l!==g||h!==x){let f=c*u+l*g+h*x+p*S;f<0&&(u=-u,g=-g,x=-x,S=-S,f=-f);let m=1-o;if(f<.9995){let _=Math.acos(f),R=Math.sin(_);m=Math.sin(m*_)/R,o=Math.sin(o*_)/R,c=c*m+u*o,l=l*m+g*o,h=h*m+x*o,p=p*m+S*o}else{c=c*m+u*o,l=l*m+g*o,h=h*m+x*o,p=p*m+S*o;let _=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=_,l*=_,h*=_,p*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],p=r[a],u=r[a+1],g=r[a+2],x=r[a+3];return t[e]=o*x+h*p+c*g-l*u,t[e+1]=c*x+h*u+l*p-o*g,t[e+2]=l*x+h*g+o*u-c*p,t[e+3]=h*x-o*p-c*u-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),p=o(r/2),u=c(n/2),g=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=u*h*p+l*g*x,this._y=l*g*p-u*h*x,this._z=l*h*x+u*g*p,this._w=l*h*p-u*g*x;break;case"YXZ":this._x=u*h*p+l*g*x,this._y=l*g*p-u*h*x,this._z=l*h*x-u*g*p,this._w=l*h*p+u*g*x;break;case"ZXY":this._x=u*h*p-l*g*x,this._y=l*g*p+u*h*x,this._z=l*h*x+u*g*p,this._w=l*h*p-u*g*x;break;case"ZYX":this._x=u*h*p-l*g*x,this._y=l*g*p+u*h*x,this._z=l*h*x-u*g*p,this._w=l*h*p+u*g*x;break;case"YZX":this._x=u*h*p+l*g*x,this._y=l*g*p+u*h*x,this._z=l*h*x-u*g*p,this._w=l*h*p-u*g*x;break;case"XZY":this._x=u*h*p-l*g*x,this._y=l*g*p-u*h*x,this._z=l*h*x+u*g*p,this._w=l*h*p+u*g*x;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],p=e[10],u=n+o+p;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-c)*g,this._y=(r-l)*g,this._z=(a-s)*g}else if(n>o&&n>p){let g=2*Math.sqrt(1+n-o-p);this._w=(h-c)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+l)/g}else if(o>p){let g=2*Math.sqrt(1+o-n-p);this._w=(r-l)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(c+h)/g}else{let g=2*Math.sqrt(1+p-n-o);this._w=(a-s)/g,this._x=(r+l)/g,this._y=(c+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+c*l+a*p-o*h,this.y=n+c*h+o*l-r*p,this.z=s+c*p+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Do.copy(this).projectOnVector(t),this.sub(Do)}reflect(t){return this.sub(Do.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Do=new k,Mc=new Hn,Vt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],p=n[7],u=n[2],g=n[5],x=n[8],S=s[0],f=s[3],m=s[6],_=s[1],R=s[4],T=s[7],w=s[2],y=s[5],d=s[8];return r[0]=a*S+o*_+c*w,r[3]=a*f+o*R+c*y,r[6]=a*m+o*T+c*d,r[1]=l*S+h*_+p*w,r[4]=l*f+h*R+p*y,r[7]=l*m+h*T+p*d,r[2]=u*S+g*_+x*w,r[5]=u*f+g*R+x*y,r[8]=u*m+g*T+x*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],p=h*a-o*l,u=o*c-h*r,g=l*r-a*c,x=e*p+n*u+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return t[0]=p*S,t[1]=(s*l-h*n)*S,t[2]=(o*n-s*a)*S,t[3]=u*S,t[4]=(h*e-s*c)*S,t[5]=(s*r-o*e)*S,t[6]=g*S,t[7]=(n*c-l*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(No.makeScale(t,e)),this}rotate(t){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(No.makeRotation(-t)),this}translate(t,e){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(No.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},No=new Vt,Sc=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bc=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qu(){let i={enabled:!0,workingColorSpace:Ni,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?Ws:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ni]:{primaries:t,whitePoint:n,transfer:Ws,toXYZ:Sc,fromXYZ:bc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:Sc,fromXYZ:bc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var te=Qu();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qi,ra=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qi===void 0&&(Qi=ms("canvas")),Qi.width=t.width,Qi.height=t.height;let s=Qi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Qi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ms("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ii(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ii(e[n]/255)*255):e[n]=ii(e[n]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ju=0,Ui=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=fr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uo(s[a].image)):r.push(Uo(s[a]))}else r=Uo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Uo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ra.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var td=0,Fo=new k,Ve=class i extends Gn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=mn,s=mn,r=Re,a=In,o=Nn,c=dn,l=i.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=fr(),this.name="",this.source=new Ui(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fo).x}get height(){return this.source.getSize(Fo).y}get depth(){return this.source.getSize(Fo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ml)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ps:t.x=t.x-Math.floor(t.x);break;case mn:t.x=t.x<0?0:1;break;case na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ps:t.y=t.y-Math.floor(t.y);break;case mn:t.y=t.y<0?0:1;break;case na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Ml;Ve.DEFAULT_ANISOTROPY=1;var oe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],p=c[8],u=c[1],g=c[5],x=c[9],S=c[2],f=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(p-S)<.01&&Math.abs(x-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+S)<.1&&Math.abs(x+f)<.1&&Math.abs(l+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(l+1)/2,T=(g+1)/2,w=(m+1)/2,y=(h+u)/4,d=(p+S)/4,E=(x+f)/4;return R>T&&R>w?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=y/n,r=d/n):T>w?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=y/s,r=E/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=d/r,s=E/r),this.set(n,s,r,e),this}let _=Math.sqrt((f-x)*(f-x)+(p-S)*(p-S)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(f-x)/_,this.y=(p-S)/_,this.z=(u-h)/_,this.w=Math.acos((l+g+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},aa=class extends Gn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ve({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Re,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ui(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends aa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qs=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oa=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Te=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,l,h,p,u,g,x,S,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,p,u,g,x,S,f)}set(t,e,n,s,r,a,o,c,l,h,p,u,g,x,S,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=p,m[14]=u,m[3]=g,m[7]=x,m[11]=S,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ji.setFromMatrixColumn(t,0).length(),r=1/ji.setFromMatrixColumn(t,1).length(),a=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=a*h,g=a*p,x=o*h,S=o*p;e[0]=c*h,e[4]=-c*p,e[8]=l,e[1]=g+x*l,e[5]=u-S*l,e[9]=-o*c,e[2]=S-u*l,e[6]=x+g*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,g=c*p,x=l*h,S=l*p;e[0]=u+S*o,e[4]=x*o-g,e[8]=a*l,e[1]=a*p,e[5]=a*h,e[9]=-o,e[2]=g*o-x,e[6]=S+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,g=c*p,x=l*h,S=l*p;e[0]=u-S*o,e[4]=-a*p,e[8]=x+g*o,e[1]=g+x*o,e[5]=a*h,e[9]=S-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,g=a*p,x=o*h,S=o*p;e[0]=c*h,e[4]=x*l-g,e[8]=u*l+S,e[1]=c*p,e[5]=S*l+u,e[9]=g*l-x,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,g=a*l,x=o*c,S=o*l;e[0]=c*h,e[4]=S-u*p,e[8]=x*p+g,e[1]=p,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=g*p+x,e[10]=u-S*p}else if(t.order==="XZY"){let u=a*c,g=a*l,x=o*c,S=o*l;e[0]=c*h,e[4]=-p,e[8]=l*h,e[1]=u*p+S,e[5]=a*h,e[9]=g*p-x,e[2]=x*p-g,e[6]=o*h,e[10]=S*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ed,t,nd)}lookAt(t,e,n){let s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ci.crossVectors(n,ln),ci.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ci.crossVectors(n,ln)),ci.normalize(),_r.crossVectors(ln,ci),s[0]=ci.x,s[4]=_r.x,s[8]=ln.x,s[1]=ci.y,s[5]=_r.y,s[9]=ln.y,s[2]=ci.z,s[6]=_r.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],p=n[5],u=n[9],g=n[13],x=n[2],S=n[6],f=n[10],m=n[14],_=n[3],R=n[7],T=n[11],w=n[15],y=s[0],d=s[4],E=s[8],C=s[12],v=s[1],M=s[5],P=s[9],L=s[13],F=s[2],U=s[6],V=s[10],B=s[14],q=s[3],z=s[7],Y=s[11],J=s[15];return r[0]=a*y+o*v+c*F+l*q,r[4]=a*d+o*M+c*U+l*z,r[8]=a*E+o*P+c*V+l*Y,r[12]=a*C+o*L+c*B+l*J,r[1]=h*y+p*v+u*F+g*q,r[5]=h*d+p*M+u*U+g*z,r[9]=h*E+p*P+u*V+g*Y,r[13]=h*C+p*L+u*B+g*J,r[2]=x*y+S*v+f*F+m*q,r[6]=x*d+S*M+f*U+m*z,r[10]=x*E+S*P+f*V+m*Y,r[14]=x*C+S*L+f*B+m*J,r[3]=_*y+R*v+T*F+w*q,r[7]=_*d+R*M+T*U+w*z,r[11]=_*E+R*P+T*V+w*Y,r[15]=_*C+R*L+T*B+w*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],p=t[6],u=t[10],g=t[14],x=t[3],S=t[7],f=t[11],m=t[15],_=c*g-l*u,R=o*g-l*p,T=o*u-c*p,w=a*g-l*h,y=a*u-c*h,d=a*p-o*h;return e*(S*_-f*R+m*T)-n*(x*_-f*w+m*y)+s*(x*R-S*w+m*d)-r*(x*T-S*y+f*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],p=t[9],u=t[10],g=t[11],x=t[12],S=t[13],f=t[14],m=t[15],_=e*o-n*a,R=e*c-s*a,T=e*l-r*a,w=n*c-s*o,y=n*l-r*o,d=s*l-r*c,E=h*S-p*x,C=h*f-u*x,v=h*m-g*x,M=p*f-u*S,P=p*m-g*S,L=u*m-g*f,F=_*L-R*P+T*M+w*v-y*C+d*E;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/F;return t[0]=(o*L-c*P+l*M)*U,t[1]=(s*P-n*L-r*M)*U,t[2]=(S*d-f*y+m*w)*U,t[3]=(u*y-p*d-g*w)*U,t[4]=(c*v-a*L-l*C)*U,t[5]=(e*L-s*v+r*C)*U,t[6]=(f*T-x*d-m*R)*U,t[7]=(h*d-u*T+g*R)*U,t[8]=(a*P-o*v+l*E)*U,t[9]=(n*v-e*P-r*E)*U,t[10]=(x*y-S*T+m*_)*U,t[11]=(p*T-h*y-g*_)*U,t[12]=(o*C-a*M-c*E)*U,t[13]=(e*M-n*C+s*E)*U,t[14]=(S*R-x*w-f*_)*U,t[15]=(h*w-p*R+u*_)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,p=o+o,u=r*l,g=r*h,x=r*p,S=a*h,f=a*p,m=o*p,_=c*l,R=c*h,T=c*p,w=n.x,y=n.y,d=n.z;return s[0]=(1-(S+m))*w,s[1]=(g+T)*w,s[2]=(x-R)*w,s[3]=0,s[4]=(g-T)*y,s[5]=(1-(u+m))*y,s[6]=(f+_)*y,s[7]=0,s[8]=(x+R)*d,s[9]=(f-_)*d,s[10]=(1-(u+S))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ji.set(s[0],s[1],s[2]).length(),o=ji.set(s[4],s[5],s[6]).length(),c=ji.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bn.copy(this);let l=1/a,h=1/o,p=1/c;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=p,bn.elements[9]*=p,bn.elements[10]*=p,e.setFromRotationMatrix(bn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=gn,c=!1){let l=this.elements,h=2*r/(e-t),p=2*r/(n-s),u=(e+t)/(e-t),g=(n+s)/(n-s),x,S;if(c)x=r/(a-r),S=a*r/(a-r);else if(o===gn)x=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Xs)x=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=p,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=gn,c=!1){let l=this.elements,h=2/(e-t),p=2/(n-s),u=-(e+t)/(e-t),g=-(n+s)/(n-s),x,S;if(c)x=1/(a-r),S=a/(a-r);else if(o===gn)x=-2/(a-r),S=-(a+r)/(a-r);else if(o===Xs)x=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=p,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ji=new k,bn=new Te,ed=new k(0,0,0),nd=new k(1,1,1),ci=new k,_r=new k,ln=new k,wc=new Te,Tc=new Hn,fi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],p=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tc.setFromEuler(this),this.setFromQuaternion(Tc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var xs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},id=0,Ac=new k,ts=new Hn,Qn=new Te,yr=new k,zs=new k,sd=new k,rd=new Hn,Ec=new k(1,0,0),Rc=new k(0,1,0),Cc=new k(0,0,1),Pc={type:"added"},ad={type:"removed"},es={type:"childadded",child:null},Oo={type:"childremoved",child:null},Bo=!0,zo=!0,En=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new fi,n=new Hn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new Vt}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=Bo,this.matrixWorldAutoUpdate=zo,this.matrixWorldNeedsUpdate=!1,this.layers=new xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(Ec,t)}rotateY(t){return this.rotateOnAxis(Rc,t)}rotateZ(t){return this.rotateOnAxis(Cc,t)}translateOnAxis(t,e){return Ac.copy(t).applyQuaternion(this.quaternion),this.position.add(Ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ec,t)}translateY(t){return this.translateOnAxis(Rc,t)}translateZ(t){return this.translateOnAxis(Cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yr.copy(t):yr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(zs,yr,this.up):Qn.lookAt(yr,zs,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(Qn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pc),es.child=t,this.dispatchEvent(es),es.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ad),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pc),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,sd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,rd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),p=a(t.shapes),u=a(t.skeletons),g=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zo=t}};En.DEFAULT_UP=new k(0,1,0);var Oe=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},od={type:"move"},vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let S of t.hand.values()){let f=e.getJointPose(S,n),m=this._getHandJoint(l,S);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],u=h.position.distanceTo(p.position),g=.02,x=.005;l.inputState.pinching&&u>g+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=g-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(od)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},Ci={h:0,s:0,l:0};function ko(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=Zu(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ko(a,r,t+1/3),this.g=ko(a,r,t),this.b=ko(a,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=hn){function n(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let n=Ch[t.toLowerCase()];return n!==void 0?this.setHex(n,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return te.workingToColorSpace(je.copy(this),t),Math.round(ee(je.r*255,0,255))*65536+Math.round(ee(je.g*255,0,255))*256+Math.round(ee(je.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(je.copy(this),e);let n=je.r,s=je.g,r=je.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let p=a-o;switch(l=h<=.5?p/(a+o):p/(2-a-o),a){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=hn){te.workingToColorSpace(je.copy(this),t);let e=je.r,n=je.g,s=je.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wn),this.setHSL(wn.h+t,wn.s+e,wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wn),t.getHSL(Ci),wn.s===0&&(wn.h=Ci.h),Ci.s===0&&(Ci.h=wn.h);let n=Lo(wn.h,Ci.h,e),s=Lo(wn.s,Ci.s,e),r=Lo(wn.l,Ci.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Xt;Xt.NAMES=Ch;var Fi=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Tn=new k,jn=new k,Vo=new k,ti=new k,ns=new k,is=new k,Ic=new k,Go=new k,Ho=new k,Wo=new k,Xo=new oe,qo=new oe,Yo=new oe,Ys=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Tn.subVectors(t,e),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Tn.subVectors(s,e),jn.subVectors(n,e),Vo.subVectors(t,e);let a=Tn.dot(Tn),o=Tn.dot(jn),c=Tn.dot(Vo),l=jn.dot(jn),h=jn.dot(Vo),p=a*l-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,g=(l*c-o*h)*u,x=(a*h-o*c)*u;return r.set(1-g-x,x,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ti.x),c.addScaledVector(a,ti.y),c.addScaledVector(o,ti.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Xo.setScalar(0),qo.setScalar(0),Yo.setScalar(0),Xo.fromBufferAttribute(t,e),qo.fromBufferAttribute(t,n),Yo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Xo,r.x),a.addScaledVector(qo,r.y),a.addScaledVector(Yo,r.z),a}static isFrontFacing(t,e,n,s){return Tn.subVectors(n,e),jn.subVectors(t,e),Tn.cross(jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Tn.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ns.subVectors(s,n),is.subVectors(r,n),Go.subVectors(t,n);let c=ns.dot(Go),l=is.dot(Go);if(c<=0&&l<=0)return e.copy(n);Ho.subVectors(t,s);let h=ns.dot(Ho),p=is.dot(Ho);if(h>=0&&p<=h)return e.copy(s);let u=c*p-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(ns,a);Wo.subVectors(t,r);let g=ns.dot(Wo),x=is.dot(Wo);if(x>=0&&g<=x)return e.copy(r);let S=g*l-c*x;if(S<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(n).addScaledVector(is,o);let f=h*x-g*p;if(f<=0&&p-h>=0&&g-x>=0)return Ic.subVectors(r,s),o=(p-h)/(p-h+(g-x)),e.copy(s).addScaledVector(Ic,o);let m=1/(f+S+u);return a=S*m,o=u*m,e.copy(n).addScaledVector(ns,a).addScaledVector(is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(t.matrixWorld),this.union(Mr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ks),Sr.subVectors(this.max,ks),ss.subVectors(t.a,ks),rs.subVectors(t.b,ks),as.subVectors(t.c,ks),!$o(ld,ss,rs,as,Sr)))return!1;hi.subVectors(rs,ss),ui.subVectors(as,rs),Pi.subVectors(ss,as);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Pi.z,Pi.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Pi.z,0,-Pi.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Pi.y,Pi.x,0];return $o(e,ss,rs,as,Sr)?(br.crossVectors(hi,ui),e=[br.x,br.y,br.z],$o(e,ss,rs,as,Sr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ei=[new k,new k,new k,new k,new k,new k,new k,new k],An=new k,Mr=new xn,ss=new k,rs=new k,as=new k,hi=new k,ui=new k,Pi=new k,ks=new k,Sr=new k,br=new k,Ii=new k,ld=[1,0,0,0,1,0,0,0,1];function $o(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ii.fromArray(i,r);let o=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),c=t.dot(Ii),l=e.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Fe=new k,wr=new Wt,cd=0,ne=class extends Gn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wh,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=t!==void 0?Fl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wr.fromBufferAttribute(this,e),wr.applyMatrix3(t),this.setXY(e,wr.x,wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ju(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ku(t,this.array)}};var $s=class extends ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zs=class extends ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},hd=new xn,Vs=new k,Zo=new k,Rn=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);let e=Vs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(Zo)),this.expandByPoint(Vs.copy(t.center).sub(Zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ud=0,pn=new Te,Jo=new En,os=new k,cn=new xn,Gs=new xn,Bn=new k,Tr=new k,Ar=new k,Ae=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qu(t)?Zs:$s)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return Jo.lookAt(t),Jo.updateMatrix(),this.applyMatrix4(Jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new me(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Tr.addVectors(this.boundingBox.min,cn.min),Ar.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Tr),this.boundingBox.expandByPoint(Ar)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Tr.addVectors(cn.min,Gs.min),Ar.addVectors(cn.max,Gs.max),cn.expandByPoint(Tr),cn.expandByPoint(Ar)):(cn.expandByPoint(Gs.min),cn.expandByPoint(Gs.max))}cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Bn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Bn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Bn.fromBufferAttribute(o,l),c&&(os.fromBufferAttribute(t,l),Bn.add(os)),s=Math.max(s,n.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new k,c[C]=new k;let h=new k,p=new k,u=new k,g=new Wt,x=new Wt,S=new Wt,f=new k,m=new k;function _(C,v,M){l[C]=l[v]=l[M]=1,h.fromBufferAttribute(n,C),p.fromBufferAttribute(n,v),u.fromBufferAttribute(n,M),g.fromBufferAttribute(r,C),x.fromBufferAttribute(r,v),S.fromBufferAttribute(r,M),p.sub(h),u.sub(h),x.sub(g),S.sub(g);let P=1/(x.x*S.y-S.x*x.y);isFinite(P)&&(f.copy(p).multiplyScalar(S.y).addScaledVector(u,-x.y).multiplyScalar(P),m.copy(u).multiplyScalar(x.x).addScaledVector(p,-S.x).multiplyScalar(P),o[C].add(f),o[v].add(f),o[M].add(f),c[C].add(m),c[v].add(m),c[M].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let C=0,v=R.length;C<v;++C){let M=R[C],P=M.start,L=M.count;for(let F=P,U=Math.min(t.count,P+L);F<U;F+=3)_(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let T=new k,w=new k,y=new k,d=new k;function E(C){y.fromBufferAttribute(s,C),d.copy(y);let v=o[C];T.copy(v),T.sub(y.multiplyScalar(y.dot(v))).normalize(),T.lengthSq()===0&&(Math.abs(d.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(d,T).normalize()),w.crossVectors(d,v);let P=w.dot(c[C])<0?-1:1;a.setXYZW(C,T.x,T.y,T.z,P)}for(let C=0,v=n.count;C<v;++C)l[C]&&E(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new k,r=new k,a=new k,o=new k,c=new k,l=new k,h=new k,p=new k;if(t)for(let u=0,g=t.count;u<g;u+=3){let x=t.getX(u+0),S=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,f),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,f),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Bn.fromBufferAttribute(t,e),Bn.normalize(),t.setXYZ(e,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,p=o.normalized,u=new l.constructor(c.length*h),g=0,x=0;for(let S=0,f=c.length;S<f;S++){o.isInterleavedBufferAttribute?g=c[S]*o.data.stride+o.offset:g=c[S]*h;for(let m=0;m<h;m++)u[x++]=l[g++]}return new ne(u,h,p)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,p=l.length;h<p;h++){let u=l[h],g=t(u,n);c.push(g)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,u=l.length;p<u;p++){let g=l[p];h.push(g.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],p=r[l];for(let u=0,g=p.length;u<g;u++)h.push(p[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ko=new k,dd=new k,fd=new Vt,Ye=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ko.subVectors(n,e).cross(dd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ko),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||fd.getNormalMatrix(t),s=this.coplanarPoint(Ko).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pd=0,pi=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=fr(),this.name="",this.type="Material",this.blending=Ts,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sr,this.blendDst=dl,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yr,this.stencilZFail=Yr,this.stencilZPass=Yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ye().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ni=new k,Qo=new k,Er=new k,Rr=new k,_s=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ni.copy(this.origin).addScaledVector(this.direction,e),ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Qo.copy(t).add(e).multiplyScalar(.5),Er.copy(e).sub(t).normalize(),Rr.copy(this.origin).sub(Qo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Er),o=Rr.dot(this.direction),c=-Rr.dot(Er),l=Rr.lengthSq(),h=Math.abs(1-a*a),p,u,g,x;if(h>0)if(p=a*c-o,u=a*o-c,x=r*h,p>=0)if(u>=-x)if(u<=x){let S=1/h;p*=S,u*=S,g=p*(p+a*u+2*o)+u*(a*p+u+2*c)+l}else u=r,p=Math.max(0,-(a*u+o)),g=-p*p+u*(u+2*c)+l;else u=-r,p=Math.max(0,-(a*u+o)),g=-p*p+u*(u+2*c)+l;else u<=-x?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-c),r),g=-p*p+u*(u+2*c)+l):u<=x?(p=0,u=Math.min(Math.max(-r,-c),r),g=u*(u+2*c)+l):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-c),r),g=-p*p+u*(u+2*c)+l);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),g=-p*p+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Qo).addScaledVector(Er,u),g}intersectSphere(t,e){if(t.radius<0)return null;ni.subVectors(t.center,this.origin);let n=ni.dot(this.direction),s=ni.dot(ni)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-u.z)*p,c=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,c=(t.min.z-u.z)*p),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ni)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,p=t.x-a.x,u=t.y-a.y,g=t.z-a.z,x=e.x-a.x,S=e.y-a.y,f=e.z-a.z,m=n.x-a.x,_=n.y-a.y,R=n.z-a.z,T=Math.abs(c),w=Math.abs(l),y=Math.abs(h),d,E,C,v,M,P,L,F,U,V,B,q;if(T>=w&&T>=y?(C=c,P=p,U=x,q=m,c>=0?(d=l,E=h,v=u,M=g,L=S,F=f,V=_,B=R):(d=h,E=l,v=g,M=u,L=f,F=S,V=R,B=_)):w>=y?(C=l,P=u,U=S,q=_,l>=0?(d=h,E=c,v=g,M=p,L=f,F=x,V=R,B=m):(d=c,E=h,v=p,M=g,L=x,F=f,V=m,B=R)):(C=h,P=g,U=f,q=R,h>=0?(d=c,E=l,v=p,M=u,L=x,F=S,V=m,B=_):(d=l,E=c,v=u,M=p,L=S,F=x,V=_,B=m)),C===0)return null;let z=d/C,Y=E/C,J=1/C,lt=v-z*P,wt=M-Y*P,$=L-z*U,ut=F-Y*U,ft=V-z*q,bt=B-Y*q,ct=ft*ut-bt*$,Nt=lt*bt-wt*ft,he=$*wt-ut*lt;if(s){if(ct<0||Nt<0||he<0)return null}else if((ct<0||Nt<0||he<0)&&(ct>0||Nt>0||he>0))return null;let Pt=ct+Nt+he;if(Pt===0)return null;let re=J*(ct*P+Nt*U+he*q);return(Pt>0?re<0:re>0)?null:this.at(re/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},la=class extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lc=new Te,Li=new _s,Cr=new Rn,Dc=new k,Pr=new k,Ir=new k,Lr=new k,Nc=new k,Uc=new k,Fc=new k,Dr=new Wt,Nr=new Wt,Ur=new Wt,jo=new oe,Fr=new oe,Oc=new k,Or=new k,_e=class extends En{constructor(t=new Ae,e=new la){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Fr.setScalar(0);for(let l=0,h=a.length;l<h;l++){let p=c[l];p!==0&&(jo.fromBufferAttribute(a[l],e),o?Fr.addScaledVector(jo,p):Fr.addScaledVector(jo.sub(n),p))}n.add(Fr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(r),Li.copy(t.ray).recast(t.near),!(Cr.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Cr,Dc)===null||Li.origin.distanceToSquared(Dc)>(t.far-t.near)**2))&&(Lc.copy(r).invert(),Li.copy(t.ray).applyMatrix4(Lc),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,S=u.length;x<S;x++){let f=u[x],m=a[f.materialIndex],_=Math.max(f.start,g.start),R=Math.min(o.count,Math.min(f.start+f.count,g.start+g.count));for(let T=_,w=R;T<w;T+=3){let y=o.getX(T),d=o.getX(T+1),E=o.getX(T+2);s=Br(this,m,t,n,l,h,p,y,d,E),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),S=Math.min(o.count,g.start+g.count);for(let f=x,m=S;f<m;f+=3){let _=o.getX(f),R=o.getX(f+1),T=o.getX(f+2);s=Br(this,a,t,n,l,h,p,_,R,T),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,S=u.length;x<S;x++){let f=u[x],m=a[f.materialIndex],_=Math.max(f.start,g.start),R=Math.min(c.count,Math.min(f.start+f.count,g.start+g.count));for(let T=_,w=R;T<w;T+=3){let y=T,d=T+1,E=T+2;s=Br(this,m,t,n,l,h,p,y,d,E),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),S=Math.min(c.count,g.start+g.count);for(let f=x,m=S;f<m;f+=3){let _=f,R=f+1,T=f+2;s=Br(this,a,t,n,l,h,p,_,R,T),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function md(i,t,e,n,s,r,a,o){let c;if(t.side===$e?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===_i,o),c===null)return null;Or.copy(o),Or.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Or);return l<e.near||l>e.far?null:{distance:l,point:Or.clone(),object:i}}function Br(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Pr),i.getVertexAttribute("position",c,Ir),i.getVertexAttribute("position",l,Lr);let h=md(i,t,e,n,Pr,Ir,Lr,Oc);if(h){let p=new k;Ys.getBarycoord(Oc,Pr,Ir,Lr,p),s&&(i.getVertexAttribute("uv",o,Dr),i.getVertexAttribute("uv",c,Nr),i.getVertexAttribute("uv",l,Ur),h.uv=new Wt().addScaledVector(Dr,p.x).addScaledVector(Nr,p.y).addScaledVector(Ur,p.z)),r&&(i.getVertexAttribute("uv1",o,Dr),i.getVertexAttribute("uv1",c,Nr),i.getVertexAttribute("uv1",l,Ur),h.uv1=new Wt().addScaledVector(Dr,p.x).addScaledVector(Nr,p.y).addScaledVector(Ur,p.z)),a&&(i.getVertexAttribute("normal",o,Nc),i.getVertexAttribute("normal",c,Uc),i.getVertexAttribute("normal",l,Fc),h.normal=new k().addScaledVector(Nc,p.x).addScaledVector(Uc,p.y).addScaledVector(Fc,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new k,materialIndex:0};Ys.getNormal(Pr,Ir,Lr,u.normal),h.face=u,h.barycoord=p}return h}var ys=class extends Ve{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Se,h=Se,p,u){super(null,a,o,c,l,h,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class extends ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Di=new Rn,gd=new Wt(.5,.5),zr=new k,Oi=class{constructor(t=new Ye,e=new Ye,n=new Ye,s=new Ye,r=new Ye,a=new Ye){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],p=r[5],u=r[6],g=r[7],x=r[8],S=r[9],f=r[10],m=r[11],_=r[12],R=r[13],T=r[14],w=r[15];if(s[0].setComponents(l-a,g-h,m-x,w-_).normalize(),s[1].setComponents(l+a,g+h,m+x,w+_).normalize(),s[2].setComponents(l+o,g+p,m+S,w+R).normalize(),s[3].setComponents(l-o,g-p,m-S,w-R).normalize(),n)s[4].setComponents(c,u,f,T).normalize(),s[5].setComponents(l-c,g-u,m-f,w-T).normalize();else if(s[4].setComponents(l-c,g-u,m-f,w-T).normalize(),e===gn)s[5].setComponents(l+c,g+u,m+f,w+T).normalize();else if(e===Xs)s[5].setComponents(c,u,f,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(t){Di.center.set(0,0,0);let e=gd.distanceTo(t.center);return Di.radius=.7071067811865476+e,Di.applyMatrix4(t.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(zr.x=s.normal.x>0?t.max.x:t.min.x,zr.y=s.normal.y>0?t.max.y:t.min.y,zr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bc=new Te,ca=class i{constructor(){this.coordinateSystem=gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Bc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Oi),n[s].setFromProjectionMatrix(Bc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Oi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ha=class extends pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zc=new Te,sl=new _s,kr=new Rn,Vr=new k,Wn=class extends En{constructor(t=new Ae,e=new ha){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(s),kr.radius+=r,t.ray.intersectsSphere(kr)===!1)return;zc.copy(s).invert(),sl.copy(t.ray).applyMatrix4(zc);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,p=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),g=Math.min(l.count,a.start+a.count);for(let x=u,S=g;x<S;x++){let f=l.getX(x);Vr.fromBufferAttribute(p,f),kc(Vr,f,c,s,t,e,this)}}else{let u=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let x=u,S=g;x<S;x++)Vr.fromBufferAttribute(p,x),kc(Vr,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function kc(i,t,e,n,s,r,a){let o=sl.distanceSqToPoint(i);if(o<e){let c=new k;sl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Js=class extends Ve{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Se,this.minFilter=Se,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new Ui(Object.assign({},t.image)),this}};var Bi=class extends Ve{constructor(t=[],e=ri,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pn=class extends Ve{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var si=class extends Ve{constructor(t,e,n=Ln,s,r,a,o=Se,c=Se,l,h=Vn,p=1){if(h!==Vn&&h!==$n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:p};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ui(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ks=class extends si{constructor(t,e=Ln,n=ri,s,r,a=Se,o=Se,c,l=Vn){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qs=class extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ms=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],p=[],u=0,g=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(p,2));function x(S,f,m,_,R,T,w,y,d,E,C){let v=T/d,M=w/E,P=T/2,L=w/2,F=y/2,U=d+1,V=E+1,B=0,q=0,z=new k;for(let Y=0;Y<V;Y++){let J=Y*M-L;for(let lt=0;lt<U;lt++){let wt=lt*v-P;z[S]=wt*_,z[f]=J*R,z[m]=F,l.push(z.x,z.y,z.z),z[S]=0,z[f]=0,z[m]=y>0?1:-1,h.push(z.x,z.y,z.z),p.push(lt/d),p.push(1-Y/E),B+=1}}for(let Y=0;Y<E;Y++)for(let J=0;J<d;J++){let lt=u+J+U*Y,wt=u+J+U*(Y+1),$=u+(J+1)+U*(Y+1),ut=u+(J+1)+U*Y;c.push(lt,wt,ut),c.push(wt,$,ut),q+=6}o.addGroup(g,q,C),g+=q,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ua=class i extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let R=new k,T=new k,w=new k;for(let y=0;y<e.length;y+=3)g(e[y+0],R),g(e[y+1],T),g(e[y+2],w),c(R,T,w,_)}function c(_,R,T,w){let y=w+1,d=[];for(let E=0;E<=y;E++){d[E]=[];let C=_.clone().lerp(T,E/y),v=R.clone().lerp(T,E/y),M=y-E;for(let P=0;P<=M;P++)P===0&&E===y?d[E][P]=C:d[E][P]=C.clone().lerp(v,P/M)}for(let E=0;E<y;E++)for(let C=0;C<2*(y-E)-1;C++){let v=Math.floor(C/2);C%2===0?(u(d[E][v+1]),u(d[E+1][v]),u(d[E][v])):(u(d[E][v+1]),u(d[E+1][v+1]),u(d[E+1][v]))}}function l(_){let R=new k;for(let T=0;T<r.length;T+=3)R.x=r[T+0],R.y=r[T+1],R.z=r[T+2],R.normalize().multiplyScalar(_),r[T+0]=R.x,r[T+1]=R.y,r[T+2]=R.z}function h(){let _=new k;for(let R=0;R<r.length;R+=3){_.x=r[R+0],_.y=r[R+1],_.z=r[R+2];let T=f(_)/2/Math.PI+.5,w=m(_)/Math.PI+.5;a.push(T,1-w)}x(),p()}function p(){for(let _=0;_<a.length;_+=6){let R=a[_+0],T=a[_+2],w=a[_+4],y=Math.max(R,T,w),d=Math.min(R,T,w);y>.9&&d<.1&&(R<.2&&(a[_+0]+=1),T<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function g(_,R){let T=_*3;R.x=t[T+0],R.y=t[T+1],R.z=t[T+2]}function x(){let _=new k,R=new k,T=new k,w=new k,y=new Wt,d=new Wt,E=new Wt;for(let C=0,v=0;C<r.length;C+=9,v+=6){_.set(r[C+0],r[C+1],r[C+2]),R.set(r[C+3],r[C+4],r[C+5]),T.set(r[C+6],r[C+7],r[C+8]),y.set(a[v+0],a[v+1]),d.set(a[v+2],a[v+3]),E.set(a[v+4],a[v+5]),w.copy(_).add(R).add(T).divideScalar(3);let M=f(w);S(y,v+0,_,M),S(d,v+2,R,M),S(E,v+4,T,M)}}function S(_,R,T,w){w<0&&_.x===1&&(a[R]=_.x-1),T.x===0&&T.z===0&&(a[R]=w/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var zi=class i extends ua{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},vn=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,p=t/o,u=e/c,g=[],x=[],S=[],f=[];for(let m=0;m<h;m++){let _=m*u-a;for(let R=0;R<l;R++){let T=R*p-r;x.push(T,-_,0),S.push(0,0,1),f.push(R/o),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<o;_++){let R=_+l*m,T=_+l*(m+1),w=_+1+l*(m+1),y=_+1+l*m;g.push(R,T,y),g.push(T,w,y)}this.setIndex(g),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(S,3)),this.setAttribute("uv",new me(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var js=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],p=new k,u=new k,g=[],x=[],S=[],f=[];for(let m=0;m<=n;m++){let _=[],R=m/n,T=a+R*o,w=t*Math.cos(T),y=Math.sqrt(t*t-w*w),d=0;m===0&&a===0?d=.5/e:m===n&&c===Math.PI&&(d=-.5/e);for(let E=0;E<=e;E++){let C=E/e,v=s+C*r;p.x=-y*Math.cos(v),p.y=w,p.z=y*Math.sin(v),x.push(p.x,p.y,p.z),u.copy(p).normalize(),S.push(u.x,u.y,u.z),f.push(C+d,1-R),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let R=h[m][_+1],T=h[m][_],w=h[m+1][_],y=h[m+1][_+1];(m!==0||a>0)&&g.push(R,T,y),(m!==n-1||c<Math.PI)&&g.push(T,w,y)}this.setIndex(g),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(S,3)),this.setAttribute("uv",new me(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Wi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Vc(s))s.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Vc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let n=Wi(i[e]);for(let s in n)t[s]=n[s]}return t}function Vc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ol(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Ph={clone:Wi,merge:en},vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ce=class extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vd,this.fragmentShader=_d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wi(t.uniforms),this.uniformsGroups=xd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},da=class extends ce{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var fa=class extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pa=class extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ls(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Gr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var mi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ma=class extends mi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:el,endingEnd:el}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nl:r=t,o=2*e-n;break;case il:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case nl:a=t,c=2*n-e;break;case il:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,g=this._weightNext,x=(n-e)/(s-e),S=x*x,f=S*x,m=-u*f+2*u*S-u*x,_=(1+u)*f+(-1.5-2*u)*S+(-.5+u)*x+1,R=(-1-g)*f+(1.5+g)*S+.5*x,T=g*f-g*S;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+_*a[l+w]+R*a[c+w]+T*a[p+w];return r}},ga=class extends mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),p=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*p+a[c+u]*h;return r}},xa=class extends mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},va=class extends mi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let x=(n-e)/(s-e),S=1-x;for(let f=0;f!==o;++f)r[f]=a[l+f]*S+a[c+f]*x;return r}let u=o*2,g=t-1;for(let x=0;x!==o;++x){let S=a[l+x],f=a[c+x],m=g*u+x*2,_=p[m],R=p[m+1],T=t*u+x*2,w=h[T],y=h[T+1],d=Md(n,e,_,w,s);r[x]=Ih(d,S,R,y,f)}return r}};function Ih(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function yd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Md(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ih(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=yd(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ls(e,this.TimeBufferType),this.values=ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ls(t.times,Array),values:ls(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Gr(t.settings)&&(n.settings={inTangents:ls(t.settings.inTangents,Array),outTangents:ls(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new va(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Hs:e=this.InterpolantFactoryMethodDiscrete;break;case ia:e=this.InterpolantFactoryMethodLinear;break;case qr:e=this.InterpolantFactoryMethodSmooth;break;case tl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return ia;case this.InterpolantFactoryMethodSmooth:return qr;case this.InterpolantFactoryMethodBezier:return tl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Gr(this.settings)&&(Gc(this.settings.inTangents,t),Gc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Gr(this.settings)&&(Hc(this.settings.inTangents,t),Hc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ft("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Ft("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&$u(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ft("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qr,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let p=o*n,u=p-n,g=p+n;for(let x=0;x!==n;++x){let S=e[p+x];if(S!==e[u+x]||S!==e[g+x]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let p=o*n,u=a*n;for(let g=0;g!==n;++g)e[u+g]=e[p+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Gr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Hc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=ia;var gi=class extends un{constructor(t,e,n){super(t,e,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Hs;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends un{constructor(t,e,n,s){super(t,e,n,s)}};_a.prototype.ValueTypeName="color";var ya=class extends un{constructor(t,e,n,s){super(t,e,n,s)}};ya.prototype.ValueTypeName="number";var Ma=class extends mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Hn.slerpFlat(r,0,a,l-o,a,l,c);return r}},tr=class extends un{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ma(this.times,this.values,this.getValueSize(),t)}};tr.prototype.ValueTypeName="quaternion";tr.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends un{constructor(t,e,n){super(t,e,n)}};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=Hs;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends un{constructor(t,e,n,s){super(t,e,n,s)}};Sa.prototype.ValueTypeName="vector";var $r={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Wc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Wc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Wc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ba=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=l.length;p<u;p+=2){let g=l[p],x=l[p+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lh=new ba,Ss=class{constructor(t){this.manager=t!==void 0?t:Lh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ss.DEFAULT_MATERIAL_NAME="__DEFAULT";var cs=new WeakMap,wa=class extends Ss{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=$r.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let p=cs.get(a);p===void 0&&(p=[],cs.set(a,p)),p.push({onLoad:e,onError:s})}return a}let o=ms("img");function c(){h(),e&&e(this);let p=cs.get(this)||[];for(let u=0;u<p.length;u++){let g=p[u];g.onLoad&&g.onLoad(this)}cs.delete(this),r.manager.itemEnd(t)}function l(p){h(),s&&s(p),$r.remove(`image:${t}`);let u=cs.get(this)||[];for(let g=0;g<u.length;g++){let x=u[g];x.onError&&x.onError(p)}cs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$r.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ki=class extends Ss{constructor(t){super(t)}load(t,e,n,s){let r=new Ve,a=new wa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Hr=new k,Wr=new Hn,zn=new k,er=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Hr,Wr,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Wr,zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Hr,Wr,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Wr,zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},di=new k,Xc=new Wt,qc=new Wt,sn=class extends er{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sa*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,Xc,qc),e.subVectors(qc,Xc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Io*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var bs=class extends er{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Xn=class extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var hs=-90,us=1,vi=class extends En{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(hs,us,t,e);s.layers=this.layers,this.add(s);let r=new sn(hs,us,t,e);r.layers=this.layers,this.add(r);let a=new sn(hs,us,t,e);a.layers=this.layers,this.add(a);let o=new sn(hs,us,t,e);o.layers=this.layers,this.add(o);let c=new sn(hs,us,t,e);c.layers=this.layers,this.add(c);let l=new sn(hs,us,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,u,g),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ta=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Bl="\\[\\]\\.:\\/",Sd=new RegExp("["+Bl+"]","g"),zl="[^"+Bl+"]",bd="[^"+Bl.replace("\\.","")+"]",wd=/((?:WC+[\/:])*)/.source.replace("WC",zl),Td=/(WCOD+)?/.source.replace("WCOD",bd),Ad=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zl),Ed=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zl),Rd=new RegExp("^"+wd+Td+Ad+Ed+"$"),Cd=["material","materials","bones","map"],Xr=["__proto__","constructor","prototype"],rl=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sd,"")}static parseTrackName(t){let e=Rd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Xr.includes(n)||Xr.includes(e.objectIndex)||Xr.includes(s)||Xr.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=rl;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kg=new Float32Array(1);var Yc=new Te,nr=class{constructor(t,e,n=0,s=1/0){this.ray=new _s(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ft("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yc),this}intersectObject(t,e=!0,n=[]){return al(t,this,n,e),n.sort($c),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)al(t[s],this,n,e);return n.sort($c),n}};function $c(i,t){return i.distance-t.distance}function al(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)al(r[a],t,e,!0)}}var ol=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function kl(i,t,e,n){let s=Pd(n);switch(e){case El:return i*t;case Cl:return i*t/s.components*s.byteLength;case Ia:return i*t/s.components*s.byteLength;case Mi:return i*t*2/s.components*s.byteLength;case La:return i*t*2/s.components*s.byteLength;case Rl:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case Da:return i*t*4/s.components*s.byteLength;case or:case lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cr:case hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ua:case Oa:return Math.max(i,16)*Math.max(t,8)/4;case Na:case Fa:return Math.max(i,8)*Math.max(t,8)/2;case Ba:case za:case Va:case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ka:case ur:case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case qa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Za:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case to:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case eo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case no:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case io:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case so:case ro:case ao:return Math.ceil(i/4)*Math.ceil(t/4)*16;case oo:case lo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case dr:case co:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pd(i){switch(i){case dn:case bl:return{byteLength:1,components:1};case Es:case wl:case Dn:return{byteLength:2,components:1};case Ca:case Pa:return{byteLength:2,components:4};case Ln:case Ra:case _n:return{byteLength:4,components:1};case Tl:case Al:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function tu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ld(i){let t=new WeakMap;function e(c,l){let h=c.array,p=c.usage,u=h.byteLength,g=i.createBuffer();i.bindBuffer(l,g),i.bufferData(l,h,p),c.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let p=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,p);else{u.sort(s);let g=0;for(let x=1;x<u.length;x++){let S=u[g],f=u[x];f.start<=S.start+S.count+1?S.count=Math.max(S.count,f.start+f.count-S.start):(++g,u[g]=f)}u.length=g+1;for(let x=0,S=u.length;x<S;x++){let f=u[x];i.bufferSubData(h,f.start*p.BYTES_PER_ELEMENT,p,f.start,f.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=t.get(c);(!p||p.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nd=`#ifdef USE_ALPHAHASH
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
#endif`,Ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Od=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zd=`#ifdef USE_AOMAP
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
#endif`,kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vd=`#ifdef USE_BATCHING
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
#endif`,Gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qd=`#ifdef USE_IRIDESCENCE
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
#endif`,Yd=`#ifdef USE_BUMPMAP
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
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nf=`#define PI 3.141592653589793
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
} // validated`,sf=`vec3 transformedNormal = objectNormal;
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
#endif`,rf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,of=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cf="gl_FragColor = linearToOutputTexel( gl_FragColor );",hf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ff=`#ifdef USE_ENVMAP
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
#endif`,pf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_f=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yf=`#ifdef USE_GRADIENTMAP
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
}`,Mf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tf=`#ifdef USE_ANISOTROPY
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
#endif`,Af=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pf=`PhysicalMaterial material;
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
#endif`,If=`uniform sampler2D dfgLUT;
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
}`,Lf=`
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
#endif`,Df=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ff=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Of=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hf=`#if defined( USE_POINTS_UV )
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
#endif`,Wf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yf=`#if defined( USE_MORPHCOLORS )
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
#endif`,$f=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zf=`#ifdef USE_MORPHTARGETS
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
#endif`,Jf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ep=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,np=`#ifdef USE_NORMALMAP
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
#endif`,ip=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,op=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,up=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vp=`float getShadowMask() {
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
}`,_p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,Mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sp=`#ifdef USE_SKINNING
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
#endif`,bp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ap=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ep=`#ifdef USE_TRANSMISSION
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
#endif`,Rp=`#ifdef USE_TRANSMISSION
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Np=`uniform sampler2D t2D;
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`uniform float backgroundBlurriness;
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`#include <common>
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
}`,kp=`#if DEPTH_PACKING == 3200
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
}`,Vp=`#define DISTANCE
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
}`,Gp=`#define DISTANCE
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`uniform float scale;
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
}`,qp=`uniform vec3 diffuse;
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
}`,Yp=`#include <common>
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
}`,$p=`uniform vec3 diffuse;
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
}`,Zp=`#define LAMBERT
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
}`,Jp=`#define LAMBERT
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
}`,Kp=`#define MATCAP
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
}`,Qp=`#define MATCAP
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
}`,jp=`#define NORMAL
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
}`,tm=`#define NORMAL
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
}`,em=`#define PHONG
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
}`,nm=`#define PHONG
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
}`,im=`#define STANDARD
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
}`,sm=`#define STANDARD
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
}`,rm=`#define TOON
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
}`,am=`#define TOON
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
}`,om=`uniform float size;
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
}`,lm=`uniform vec3 diffuse;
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
}`,cm=`#include <common>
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
}`,hm=`uniform vec3 color;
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
}`,um=`uniform float rotation;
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
}`,dm=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Dd,alphahash_pars_fragment:Nd,alphamap_fragment:Ud,alphamap_pars_fragment:Fd,alphatest_fragment:Od,alphatest_pars_fragment:Bd,aomap_fragment:zd,aomap_pars_fragment:kd,batching_pars_vertex:Vd,batching_vertex:Gd,begin_vertex:Hd,beginnormal_vertex:Wd,bsdfs:Xd,iridescence_fragment:qd,bumpmap_pars_fragment:Yd,clipping_planes_fragment:$d,clipping_planes_pars_fragment:Zd,clipping_planes_pars_vertex:Jd,clipping_planes_vertex:Kd,color_fragment:Qd,color_pars_fragment:jd,color_pars_vertex:tf,color_vertex:ef,common:nf,defaultnormal_vertex:sf,displacementmap_pars_vertex:rf,displacementmap_vertex:af,emissivemap_fragment:of,emissivemap_pars_fragment:lf,colorspace_fragment:cf,colorspace_pars_fragment:hf,envmap_fragment:uf,envmap_common_pars_fragment:df,envmap_pars_fragment:ff,envmap_pars_vertex:pf,envmap_physical_pars_fragment:Tf,envmap_vertex:mf,fog_vertex:gf,fog_pars_vertex:xf,fog_fragment:vf,fog_pars_fragment:_f,gradientmap_pars_fragment:yf,lightmap_pars_fragment:Mf,lights_lambert_fragment:Sf,lights_lambert_pars_fragment:bf,lights_pars_begin:wf,lights_toon_fragment:Af,lights_toon_pars_fragment:Ef,lights_phong_fragment:Rf,lights_phong_pars_fragment:Cf,lights_physical_fragment:Pf,lights_physical_pars_fragment:If,lights_fragment_begin:Lf,lights_fragment_maps:Df,lights_fragment_end:Nf,lightprobes_pars_fragment:Uf,logdepthbuf_fragment:Ff,logdepthbuf_pars_fragment:Of,logdepthbuf_pars_vertex:Bf,logdepthbuf_vertex:zf,map_fragment:kf,map_pars_fragment:Vf,map_particle_fragment:Gf,map_particle_pars_fragment:Hf,metalnessmap_fragment:Wf,metalnessmap_pars_fragment:Xf,morphinstance_vertex:qf,morphcolor_vertex:Yf,morphnormal_vertex:$f,morphtarget_pars_vertex:Zf,morphtarget_vertex:Jf,normal_fragment_begin:Kf,normal_fragment_maps:Qf,normal_pars_fragment:jf,normal_pars_vertex:tp,normal_vertex:ep,normalmap_pars_fragment:np,clearcoat_normal_fragment_begin:ip,clearcoat_normal_fragment_maps:sp,clearcoat_pars_fragment:rp,iridescence_pars_fragment:ap,opaque_fragment:op,packing:lp,premultiplied_alpha_fragment:cp,project_vertex:hp,dithering_fragment:up,dithering_pars_fragment:dp,roughnessmap_fragment:fp,roughnessmap_pars_fragment:pp,shadowmap_pars_fragment:mp,shadowmap_pars_vertex:gp,shadowmap_vertex:xp,shadowmask_pars_fragment:vp,skinbase_vertex:_p,skinning_pars_vertex:yp,skinning_vertex:Mp,skinnormal_vertex:Sp,specularmap_fragment:bp,specularmap_pars_fragment:wp,tonemapping_fragment:Tp,tonemapping_pars_fragment:Ap,transmission_fragment:Ep,transmission_pars_fragment:Rp,uv_pars_fragment:Cp,uv_pars_vertex:Pp,uv_vertex:Ip,worldpos_vertex:Lp,background_vert:Dp,background_frag:Np,backgroundCube_vert:Up,backgroundCube_frag:Fp,cube_vert:Op,cube_frag:Bp,depth_vert:zp,depth_frag:kp,distance_vert:Vp,distance_frag:Gp,equirect_vert:Hp,equirect_frag:Wp,linedashed_vert:Xp,linedashed_frag:qp,meshbasic_vert:Yp,meshbasic_frag:$p,meshlambert_vert:Zp,meshlambert_frag:Jp,meshmatcap_vert:Kp,meshmatcap_frag:Qp,meshnormal_vert:jp,meshnormal_frag:tm,meshphong_vert:em,meshphong_frag:nm,meshphysical_vert:im,meshphysical_frag:sm,meshtoon_vert:rm,meshtoon_frag:am,points_vert:om,points_frag:lm,shadow_vert:cm,shadow_frag:hm,sprite_vert:um,sprite_frag:dm},Xi=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Bi(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ms(5,5,5),r=new ce({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:Vi});r.uniforms.tEquirect.value=e;let a=new _e(s,r),o=e.minFilter;return e.minFilter===In&&(e.minFilter=Re),new vi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},po=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new vi(1,10,null),this._boxMesh=new _e(new Ms(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ri||t.mapping===yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mo(i,t,e){return new Xi(i,{minFilter:In,generateMipmaps:t,type:Dn,colorSpace:Ni,depthBuffer:e})}function Cs(i,t,e){return new ce({name:i,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:$e,blending:Vi,depthTest:!1,depthWrite:!1})}function Dh(i){return Cs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nh(i){return Cs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fm=256,Uh=256,pm=512,Hl=class{constructor(t){this._cubeMapGenerator=new po(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ho(6/r),16),fm),o=Math.min(2*a,Uh),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=mo(a,!1,!1),n.texture.minFilter=Re);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=mm());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(p.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ri||t.mapping===yi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ho(s),Uh),pm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function mm(){return Cs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Mt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Jn={basic:{uniforms:en([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:en([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:en([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:en([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:en([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:en([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:en([Mt.points,Mt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:en([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:en([Mt.common,Mt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:en([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:en([Mt.sprite,Mt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:en([Mt.common,Mt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:en([Mt.lights,Mt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Jn.physical={uniforms:en([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var uo={r:0,b:0,g:0},gm=new Te,eu=new Vt;eu.set(-1,0,0,0,1,0,0,0,1);function xm(i,t,e,n,s,r){let a=new Xt(0),o=s===!0?0:1,c,l,h=null,p=0,u=null,g=new WeakMap,x=null;function S(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){let d=y.mapping;(d===ri||d===yi||d===rr||d===ar)&&w.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=f(w):y=t.get(y)}return y}function f(w){let y=w.background,d=g.get(w);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(w,d));let E=w.backgroundBlurriness;if(d.texture!==y||d.version!==y.pmremVersion||d.blurriness!==E){let C=y.image;if(!(C&&(y.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;x===null&&(x=new Hl(i)),d.renderTarget=x.fromTexture(y,E,d.renderTarget),d.texture!==y&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),y.addEventListener("dispose",d.onTextureDispose),d.texture=y),d.version=y.pmremVersion,d.blurriness=E}return d.renderTarget.texture}function m(w){let y=!1,d=S(w);d===null?R(a,o):d&&d.isColor&&(R(d,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(w,y){let d=S(y);d&&d.isCubeTexture?(l===void 0&&(l=new _e(new Ms(1,1,1),new ce({name:"BackgroundCubeMaterial",uniforms:Wi(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,C,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=d,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gm.makeRotationFromEuler(y.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(eu),l.material.toneMapped=te.getTransfer(d.colorSpace)!==fe,(h!==d||p!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,p=d.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):d&&d.isTexture&&(c===void 0&&(c=new _e(new vn(2,2),new ce({name:"BackgroundMaterial",uniforms:Wi(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=d,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=te.getTransfer(d.colorSpace)!==fe,d.matrixAutoUpdate===!0&&d.updateMatrix(),c.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||p!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,p=d.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function R(w,y){w.getRGB(uo,Ol(i)),e.buffers.color.setClear(uo.r,uo.g,uo.b,y,r)}function T(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),o=y,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,R(a,o)},render:m,addToRenderList:_,dispose:T}}function vm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(M,P,L,F,U){let V=!1,B=p(M,F,L,P);r!==B&&(r=B,l(r.object)),V=g(M,F,L,U),V&&x(M,F,L,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,T(M,P,L,F),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function p(M,P,L,F){let U=F.wireframe===!0,V=n[P.id];V===void 0&&(V={},n[P.id]=V);let B=M.isInstancedMesh===!0?M.id:0,q=V[B];q===void 0&&(q={},V[B]=q);let z=q[L.id];z===void 0&&(z={},q[L.id]=z);let Y=z[U];return Y===void 0&&(Y=u(c()),z[U]=Y),Y}function u(M){let P=[],L=[],F=[];for(let U=0;U<e;U++)P[U]=0,L[U]=0,F[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:F,object:M,attributes:{},index:null}}function g(M,P,L,F){let U=r.attributes,V=P.attributes,B=0,q=L.getAttributes();for(let z in q)if(q[z].location>=0){let J=U[z],lt=V[z];if(lt===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),J===void 0||J.attribute!==lt||lt&&J.data!==lt.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function x(M,P,L,F){let U={},V=P.attributes,B=0,q=L.getAttributes();for(let z in q)if(q[z].location>=0){let J=V[z];J===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(J=M.instanceColor));let lt={};lt.attribute=J,J&&J.data&&(lt.data=J.data),U[z]=lt,B++}r.attributes=U,r.attributesNum=B,r.index=F}function S(){let M=r.newAttributes;for(let P=0,L=M.length;P<L;P++)M[P]=0}function f(M){m(M,0)}function m(M,P){let L=r.newAttributes,F=r.enabledAttributes,U=r.attributeDivisors;L[M]=1,F[M]===0&&(i.enableVertexAttribArray(M),F[M]=1),U[M]!==P&&(i.vertexAttribDivisor(M,P),U[M]=P)}function _(){let M=r.newAttributes,P=r.enabledAttributes;for(let L=0,F=P.length;L<F;L++)P[L]!==M[L]&&(i.disableVertexAttribArray(L),P[L]=0)}function R(M,P,L,F,U,V,B){B===!0?i.vertexAttribIPointer(M,P,L,U,V):i.vertexAttribPointer(M,P,L,F,U,V)}function T(M,P,L,F){S();let U=F.attributes,V=L.getAttributes(),B=P.defaultAttributeValues;for(let q in V){let z=V[q];if(z.location>=0){let Y=U[q];if(Y===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor)),Y!==void 0){let J=Y.normalized,lt=Y.itemSize,wt=t.get(Y);if(wt===void 0)continue;let $=wt.buffer,ut=wt.type,ft=wt.bytesPerElement,bt=ut===i.INT||ut===i.UNSIGNED_INT||Y.gpuType===Ra;if(Y.isInterleavedBufferAttribute){let ct=Y.data,Nt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,he=Y.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let Pt=0;Pt<z.locationSize;Pt++)m(z.location+Pt,ct.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Pt=0;Pt<z.locationSize;Pt++)f(z.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Pt=0;Pt<z.locationSize;Pt++)R(z.location+Pt,lt/z.locationSize,ut,J,Nt*ft,(he+lt/z.locationSize*Pt)*ft,bt)}else{if(Y.isInstancedBufferAttribute){for(let ct=0;ct<z.locationSize;ct++)m(z.location+ct,Y.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ct=0;ct<z.locationSize;ct++)f(z.location+ct);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ct=0;ct<z.locationSize;ct++)R(z.location+ct,lt/z.locationSize,ut,J,lt*ft,lt/z.locationSize*ct*ft,bt)}}else if(B!==void 0){let J=B[q];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(z.location,J);break;case 3:i.vertexAttrib3fv(z.location,J);break;case 4:i.vertexAttrib4fv(z.location,J);break;default:i.vertexAttrib1fv(z.location,J)}}}}_()}function w(){C();for(let M in n){let P=n[M];for(let L in P){let F=P[L];for(let U in F){let V=F[U];for(let B in V)h(V[B].object),delete V[B];delete F[U]}}delete n[M]}}function y(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let L in P){let F=P[L];for(let U in F){let V=F[U];for(let B in V)h(V[B].object),delete V[B];delete F[U]}}delete n[M.id]}function d(M){for(let P in n){let L=n[P];for(let F in L){let U=L[F];if(U[M.id]===void 0)continue;let V=U[M.id];for(let B in V)h(V[B].object),delete V[B];delete U[M.id]}}}function E(M){for(let P in n){let L=n[P],F=M.isInstancedMesh===!0?M.id:0,U=L[F];if(U!==void 0){for(let V in U){let B=U[V];for(let q in B)h(B[q].object),delete B[q];delete U[V]}delete L[F],Object.keys(L).length===0&&delete n[P]}}}function C(){v(),a=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:v,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:E,releaseStatesOfProgram:d,initAttributes:S,enableAttribute:f,disableUnusedAttributes:_}}function _m(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let g=0;g<h;g++)u+=l[g];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ym(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==Nn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let E=d===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==dn&&d!==_n&&!E&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(kt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:_,maxVaryings:R,maxFragmentUniforms:T,maxSamples:w,samples:y}}function Mm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ye,o=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let g=p.length!==0||u||n!==0||s;return s=u,n=p.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,g){let x=p.clippingPlanes,S=p.clipIntersection,f=p.clipShadows,m=i.get(p);if(!s||x===null||x.length===0||r&&!f)r?h(null):l();else{let _=r?0:n,R=_*4,T=m.clippingState||null;c.value=T,T=h(x,u,R,g);for(let w=0;w!==R;++w)T[w]=e[w];m.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,u,g,x){let S=p!==null?p.length:0,f=null;if(S!==0){if(f=c.value,x!==!0||f===null){let m=g+S*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<m)&&(f=new Float32Array(m));for(let R=0,T=g;R!==S;++R,T+=4)a.copy(p[R]).applyMatrix4(_,o),a.normal.toArray(f,T),f[T+3]=a.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,f}}var Fh=256,Sm=3,bm=20,nu=256,iu=16,wm=3,Tm=new k,Am=new Xt,go=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new po(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Tm}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,u=c.autoClearColor,g=c.autoClearDepth,x=c.autoClearStencil,S=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(t.background=c.getClearColor(Am));let f=new vi(n,s,h);return f.position.copy(o),f.update(c,t),c.autoClear=p,c.autoClearColor=u,c.autoClearDepth=g,c.autoClearStencil=x,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Fh,ho(t))}_fromTexture(t,e){t.mapping===ri||t.mapping===yi?this._setSize(t.image.length===0?Fh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=mo(t,!1,!1),n=Math.log2(t)-Sm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Em(),this._integrationMaterial=Rm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/iu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-wm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(nu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Cm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Em(){return Cs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nu}u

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
	`)}function Rm(){return Cs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:iu}},`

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
	`)}function Cm(){return Cs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bm}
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
	`)}function Pm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===rr||g===ar)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let S=new Xi(x.height);return S.fromEquirectangularTexture(i,u),t.set(u,S),u.addEventListener("dispose",l),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,x=g===rr||g===ar,S=g===ri||g===yi;if(x||S){let f=e.get(u),m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new go(i)),f=x?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{let _=u.image;return x&&_&&_.height>0||S&&_&&c(_)?(n===null&&(n=new go(i)),f=x?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,g){return g===rr?u.mapping=ri:g===ar&&(u.mapping=yi),u}function c(u){let g=0,x=6;for(let S=0;S<x;S++)u[S]!==void 0&&g++;return g===x}function l(u){let g=u.target;g.removeEventListener("dispose",l);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Im(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&kn("WebGLRenderer: "+n+" extension not supported."),s}}}function Lm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&t.remove(x.index);for(let f in x.attributes)t.remove(x.attributes[f]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let S=r.get(x);S&&(t.remove(S),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function l(x,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function h(x){let S=x.attributes;for(let f in S)t.update(S[f],i.ARRAY_BUFFER)}function p(x){let S=x.index,f=x.attributes.position,m=0;if(f===void 0)return;let _=S!==null?S.count:f.count-1,R=f.count>=65535?Zs:$s,T=new R(Math.ceil(_/3)*6,1),w=T.array;if(S!==null){let d=S.array;m=S.version;for(let E=0,C=0;E<_;E+=3){let v=d[E+0],M=d[E+1],P=d[E+2];w[C++]=v,w[C++]=M,w[C++]=M,w[C++]=P,w[C++]=P,w[C++]=v}}else{m=f.version;for(let d=0,E=0;d<_;d+=3){let C=d+0,v=d+1,M=d+2;w[E++]=C,w[E++]=v,w[E++]=v,w[E++]=M,w[E++]=M,w[E++]=C}}T.version=m;let y=r.get(x);y&&t.remove(y),r.set(x,T)}function u(x){let S=r.get(x);if(S){let f=x.index;f!==null&&S.version<f.version&&p(x)}else p(x);return r.get(x)}function g(){for(let x in s){let S=s[x].deref();S!==void 0&&c(S)}}return{get:l,update:h,getWireframeAttribute:u,dispose:g}}function Dm(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,u){i.drawElements(n,u,r,p*a),e.update(u,n,1)}function l(p,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,p*a,g),e.update(u,n,g))}function h(p,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,g);let S=0;for(let f=0;f<g;f++)S+=u[f];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Nm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Um(i,t,e){let n=new WeakMap,s=new oe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==p){let C=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],R=0;g===!0&&(R=1),x===!0&&(R=2),S===!0&&(R=3);let T=o.attributes.position.count*R,w=1;T>t.maxTextureSize&&(w=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let y=new Float32Array(T*w*4*p),d=new qs(y,T,w,p);d.type=_n,d.needsUpdate=!0;let E=R*4;for(let v=0;v<p;v++){let M=f[v],P=m[v],L=_[v],F=T*w*4*v;for(let U=0;U<M.count;U++){let V=U*E;g===!0&&(s.fromBufferAttribute(M,U),y[F+V+0]=s.x,y[F+V+1]=s.y,y[F+V+2]=s.z,y[F+V+3]=0),x===!0&&(s.fromBufferAttribute(P,U),y[F+V+4]=s.x,y[F+V+5]=s.y,y[F+V+6]=s.z,y[F+V+7]=0),S===!0&&(s.fromBufferAttribute(L,U),y[F+V+8]=s.x,y[F+V+9]=s.y,y[F+V+10]=s.z,y[F+V+11]=L.itemSize===4?s.w:1)}}u={count:p,texture:d,size:new Wt(T,w)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let S=0;S<l.length;S++)g+=l[S];let x=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Fm(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,p=l.geometry,u=t.get(l,p);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let g=l.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Om={[pl]:"LINEAR_TONE_MAPPING",[ml]:"REINHARD_TONE_MAPPING",[gl]:"CINEON_TONE_MAPPING",[xl]:"ACES_FILMIC_TONE_MAPPING",[_l]:"AGX_TONE_MAPPING",[yl]:"NEUTRAL_TONE_MAPPING",[vl]:"CUSTOM_TONE_MAPPING"};function Bm(i,t,e,n,s,r){let a=new tn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Ae;h.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new me([0,2,0,0,2,0],2));let p=new da({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new _e(h,p),g=new bs(-1,1,1,-1,0,1),x=null,S=null,f=!1,m,_=null,R=[],T=!1,w=performance.now();this.setSize=function(y,d){a.setSize(y,d),o!==null&&o.setSize(y,d),c!==null&&c.setSize(y,d);for(let E=0;E<R.length;E++){let C=R[E];C.setSize&&C.setSize(y,d)}},this.setEffects=function(y){R=y,T=R.length>0&&R[0].isRenderPass===!0;let d=a.width,E=a.height;R.length>0&&o===null&&(o=new tn(d,E,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),c=new tn(d,E,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&R.some(v=>v.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new si(d,E),r===!0&&(l.format=$n,l.type=Hi)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let v=0;v<R.length;v++){let M=R[v];M.setSize&&M.setSize(d,E),C&&M.needsDepthTexture===!0&&M.setDepthTexture&&M.setDepthTexture(l)}},this.begin=function(y,d){if(f||y.toneMapping===Yn&&R.length===0)return!1;if(_=d,d!==null){let E=d.width,C=d.height;(a.width!==E||a.height!==C)&&this.setSize(E,C)}return T===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=Yn,!0},this.hasRenderPass=function(){return T},this.end=function(y){y.toneMapping=m,f=!0;let d=performance.now(),E=(d-w)/1e3;w=d;let C=a,v=o;for(let M=0;M<R.length;M++){let P=R[M];P.enabled!==!1&&(P.render(y,v,C,E),P.needsSwap!==!1&&(C=v,v=v===o?c:o))}if(x!==y.outputColorSpace||S!==y.toneMapping){x=y.outputColorSpace,S=y.toneMapping,p.defines={},te.getTransfer(x)===fe&&(p.defines.SRGB_TRANSFER="");let M=Om[S];M&&(p.defines[M]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=C.texture,y.setRenderTarget(_),y.render(u,g),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var su=new Ve,ru=new si(1,1),au=new Ks(1),ou=new qs,lu=new oa,cu=new Bi,Oh=[],Bh=[],zh=new Float32Array(16),kh=new Float32Array(9),Vh=new Float32Array(4);function Ps(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Oh[s];if(r===void 0&&(r=new Float32Array(s),Oh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function vo(i,t){let e=Bh[t];e===void 0&&(e=new Int32Array(t),Bh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function Gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function Hm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;Vh.set(n),i.uniformMatrix2fv(this.addr,!1,Vh),He(e,n)}}function Wm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;kh.set(n),i.uniformMatrix3fv(this.addr,!1,kh),He(e,n)}}function Xm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;zh.set(n),i.uniformMatrix4fv(this.addr,!1,zh),He(e,n)}}function qm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function Jm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function Qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function _o(i){return i.version===0&&(i.compareFunction=Dl,i.needsUpdate=!0),i}function t0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_o(ru):r=su,e.setTexture2D(t||r,s)}function e0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||lu,s)}function n0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_o(au):r=cu,e.setTextureCube(t||r,s)}function i0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ou,s)}function s0(i){switch(i){case 5126:return zm;case 35664:return km;case 35665:return Vm;case 35666:return Gm;case 35674:return Hm;case 35675:return Wm;case 35676:return Xm;case 5124:case 35670:return qm;case 35667:case 35671:return Ym;case 35668:case 35672:return $m;case 35669:case 35673:return Zm;case 5125:return Jm;case 36294:return Km;case 36295:return Qm;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return e0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return i0}}function r0(i,t){i.uniform1fv(this.addr,t)}function a0(i,t){let e=Ps(t,this.size,2);i.uniform2fv(this.addr,e)}function o0(i,t){let e=Ps(t,this.size,3);i.uniform3fv(this.addr,e)}function l0(i,t){let e=Ps(t,this.size,4);i.uniform4fv(this.addr,e)}function c0(i,t){let e=Ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function h0(i,t){let e=Ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function u0(i,t){let e=Ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function d0(i,t){i.uniform1iv(this.addr,t)}function f0(i,t){i.uniform2iv(this.addr,t)}function p0(i,t){i.uniform3iv(this.addr,t)}function m0(i,t){i.uniform4iv(this.addr,t)}function g0(i,t){i.uniform1uiv(this.addr,t)}function x0(i,t){i.uniform2uiv(this.addr,t)}function v0(i,t){i.uniform3uiv(this.addr,t)}function _0(i,t){i.uniform4uiv(this.addr,t)}function y0(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=_o(ru):a=su;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function M0(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||lu,r[a])}function S0(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=_o(au):a=cu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function b0(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ou,r[a])}function w0(i){switch(i){case 5126:return r0;case 35664:return a0;case 35665:return o0;case 35666:return l0;case 35674:return c0;case 35675:return h0;case 35676:return u0;case 5124:case 35670:return d0;case 35667:case 35671:return f0;case 35668:case 35672:return p0;case 35669:case 35673:return m0;case 5125:return g0;case 36294:return x0;case 36295:return v0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return M0;case 35680:case 36300:case 36308:case 36293:return S0;case 36289:case 36303:case 36311:case 36292:return b0}}var Wl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=s0(e.type)}},Xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w0(e.type)}},ql=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Vl=/(\w+)(\])?(\[|\.)?/g;function Gh(i,t){i.seq.push(t),i.map[t.id]=t}function T0(i,t,e){let n=i.name,s=n.length;for(Vl.lastIndex=0;;){let r=Vl.exec(n),a=Vl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Gh(e,l===void 0?new Wl(o,i,t):new Xl(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new ql(o),Gh(e,p)),e=p}}}var Rs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);T0(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Hh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var A0=37297,E0=0;function R0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Wh=new Vt;function C0(i){te._getMatrix(Wh,te.workingColorSpace,i);let t=`mat3( ${Wh.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case Ws:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+R0(i.getShaderSource(t),o)}else return r}function P0(i,t){let e=C0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var I0={[pl]:"Linear",[ml]:"Reinhard",[gl]:"Cineon",[xl]:"ACESFilmic",[_l]:"AgX",[yl]:"Neutral",[vl]:"Custom"};function L0(i,t){let e=I0[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fo=new k;function D0(){te.getLuminanceCoefficients(fo);let i=fo.x.toFixed(4),t=fo.y.toFixed(4),e=fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function U0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function F0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function mr(i){return i!==""}function qh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var O0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(i){return i.replace(O0,B0)}function B0(i,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yl(e)}var z0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $h(i){return i.replace(z0,k0)}function k0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var V0={[ir]:"SHADOWMAP_TYPE_PCF",[ws]:"SHADOWMAP_TYPE_VSM"};function G0(i){return V0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H0={[yi]:"ENVMAP_MODE_REFRACTION"};function W0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":H0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var X0={[fl]:"ENVMAP_BLENDING_MULTIPLY",[fh]:"ENVMAP_BLENDING_MIX",[ph]:"ENVMAP_BLENDING_ADD"};function q0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":X0[i.combine]||"ENVMAP_BLENDING_NONE"}function Y0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=G0(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=W0(e),p=q0(e),u=N0(e),g=U0(r),x=s.createProgram(),S,f,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(mr).join(`
`),S.length>0&&(S+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(mr).join(`
`),f.length>0&&(f+=`
`)):(S=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),f=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Yn?L0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,P0("linearToOutputTexel",e.outputColorSpace),D0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mr).join(`
`)),a=Yl(a),a=qh(a,e),a=Yh(a,e),o=Yl(o),o=qh(o,e),o=Yh(o,e),a=$h(a),o=$h(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,f=["#define varying in",e.glslVersion===Nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=m+S+a,R=m+f+o,T=Hh(s,s.VERTEX_SHADER,_),w=Hh(s,s.FRAGMENT_SHADER,R);s.attachShader(x,T),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function y(v){if(i.debug.checkShaderErrors){let M=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(T)||"",L=s.getShaderInfoLog(w)||"",F=M.trim(),U=P.trim(),V=L.trim(),B=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,w);else{let z=Xh(s,T,"vertex"),Y=Xh(s,w,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+F+`
`+z+`
`+Y)}else F!==""?kt("WebGLProgram: Program Info Log:",F):(U===""||V==="")&&(q=!1);q&&(v.diagnostics={runnable:B,programLog:F,vertexShader:{log:U,prefix:S},fragmentShader:{log:V,prefix:f}})}s.deleteShader(T),s.deleteShader(w),d=new Rs(s,x),E=F0(s,x)}let d;this.getUniforms=function(){return d===void 0&&y(this),d};let E;this.getAttributes=function(){return E===void 0&&y(this),E};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(x,A0)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=w,this}var $0=0,$l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zl(t),e.set(t,n)),n}},Zl=class{constructor(t){this.id=$0++,this.code=t,this.usedTimes=0}};function Z0(i){return i===Mi||i===ur||i===dr}function J0(i,t,e,n,s,r){let a=new xs,o=new $l,c=new Set,l=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){return c.add(d),d===0?"uv":`uv${d}`}function x(d,E,C,v,M,P){let L=v.fog,F=M.geometry,U=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?v.environment:null,V=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,B=t.get(d.envMap||U,V),q=u[d.type],z=n.precision;d.precision!==null&&(z=n.getMaxPrecision(d.precision),z!==d.precision&&kt("WebGLProgram.getParameters:",d.precision,"not supported, using",z,"instead."));let Y=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,J=Y!==void 0?Y.length:0,lt=0;F.morphAttributes.position!==void 0&&(lt=1),F.morphAttributes.normal!==void 0&&(lt=2),F.morphAttributes.color!==void 0&&(lt=3);let wt,$,ut,ft;if(q){let yt=Jn[q];wt=yt.vertexShader,$=yt.fragmentShader}else{wt=d.vertexShader,$=d.fragmentShader;let yt=o.getVertexShaderStage(d),$t=o.getFragmentShaderStage(d);o.update(d,yt,$t),ut=yt.id,ft=$t.id}let bt=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),Nt=M.isInstancedMesh===!0,he=M.isBatchedMesh===!0,Pt=!!d.map,re=!!d.matcap,de=!!B,rt=de&&B.isPMREMTexture===!0,Rt=!!d.aoMap,ot=!!d.lightMap,qt=!!d.bumpMap&&d.wireframe===!1,Lt=!!d.normalMap,Gt=!!d.displacementMap,Kt=!!d.emissiveMap,De=!!d.metalnessMap,Pe=!!d.roughnessMap,Ze=d.anisotropy>0,O=d.clearcoat>0,qe=d.diffuseRoughness>0,be=d.dispersion>0,we=d.retroreflectivity>0,pt=d.iridescence>0,ze=d.sheen>0,Ot=d.transmission>0,Ht=Ze&&!!d.anisotropyMap,I=O&&!!d.clearcoatMap,b=O&&!!d.clearcoatNormalMap,G=O&&!!d.clearcoatRoughnessMap,nt=qe&&!!d.diffuseRoughnessMap,tt=pt&&!!d.iridescenceMap,ht=pt&&!!d.iridescenceThicknessMap,mt=ze&&!!d.sheenColorMap,K=ze&&!!d.sheenRoughnessMap,Q=!!d.specularMap,dt=!!d.specularColorMap,Tt=!!d.specularIntensityMap,D=Ot&&!!d.transmissionMap,Z=Ot&&!!d.thicknessMap,it=!!d.gradientMap,at=!!d.alphaMap,vt=d.alphaTest>0,_t=!!d.alphaHash,Bt=!!d.extensions,st=Yn;d.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(st=i.toneMapping);let Yt=rt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,It={shaderID:q,shaderType:d.type,shaderName:d.name,vertexShader:wt,fragmentShader:$,defines:d.defines,customVertexShaderID:ut,customFragmentShaderID:ft,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:z,batching:he,batchingColor:he&&M._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&M.instanceColor!==null,instancingMorph:Nt&&M.morphTexture!==null,outputColorSpace:bt===null?i.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Pt,matcap:re,envMap:de,envMapMode:de&&B.mapping,envMapPMREM:rt,envMapMaxLod:rt?Yt.length-1:null,envMapSize:rt?Yt[0].width:null,aoMap:Rt,lightMap:ot,bumpMap:qt,normalMap:Lt,displacementMap:Gt,emissiveMap:Kt,normalMapObjectSpace:Lt&&d.normalMapType===xh,normalMapTangentSpace:Lt&&d.normalMapType===Pl,packedNormalMap:Lt&&d.normalMapType===Pl&&Z0(d.normalMap.format),metalnessMap:De,roughnessMap:Pe,anisotropy:Ze,anisotropyMap:Ht,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:qe,diffuseRoughnessMap:nt,dispersion:be,retroreflection:we,iridescence:pt,iridescenceMap:tt,iridescenceThicknessMap:ht,sheen:ze,sheenColorMap:mt,sheenRoughnessMap:K,specularMap:Q,specularColorMap:dt,specularIntensityMap:Tt,transmission:Ot,transmissionMap:D,thicknessMap:Z,gradientMap:it,opaque:d.transparent===!1&&d.blending===Ts&&d.alphaToCoverage===!1,alphaMap:at,alphaTest:vt,alphaHash:_t,combine:d.combine,mapUv:Pt&&g(d.map.channel),aoMapUv:Rt&&g(d.aoMap.channel),lightMapUv:ot&&g(d.lightMap.channel),bumpMapUv:qt&&g(d.bumpMap.channel),normalMapUv:Lt&&g(d.normalMap.channel),displacementMapUv:Gt&&g(d.displacementMap.channel),emissiveMapUv:Kt&&g(d.emissiveMap.channel),metalnessMapUv:De&&g(d.metalnessMap.channel),roughnessMapUv:Pe&&g(d.roughnessMap.channel),anisotropyMapUv:Ht&&g(d.anisotropyMap.channel),clearcoatMapUv:I&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:b&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:K&&g(d.sheenRoughnessMap.channel),specularMapUv:Q&&g(d.specularMap.channel),specularColorMapUv:dt&&g(d.specularColorMap.channel),specularIntensityMapUv:Tt&&g(d.specularIntensityMap.channel),transmissionMapUv:D&&g(d.transmissionMap.channel),thicknessMapUv:Z&&g(d.thicknessMap.channel),alphaMapUv:at&&g(d.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Lt||Ze),vertexNormals:!!F.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!F.attributes.uv&&(Pt||at),fog:!!L,useFog:d.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||F.attributes.normal===void 0&&Lt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ct,skinning:M.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:lt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Pt&&d.map.isVideoTexture===!0&&te.getTransfer(d.map.colorSpace)===fe,decodeVideoTextureEmissive:Kt&&d.emissiveMap.isVideoTexture===!0&&te.getTransfer(d.emissiveMap.colorSpace)===fe,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===rn,flipSided:d.side===$e,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Bt&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&d.extensions.multiDraw===!0||he)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return It.vertexUv1s=c.has(1),It.vertexUv2s=c.has(2),It.vertexUv3s=c.has(3),c.clear(),It}function S(d){let E=[];if(d.shaderID?E.push(d.shaderID):(E.push(d.customVertexShaderID),E.push(d.customFragmentShaderID)),d.defines!==void 0)for(let C in d.defines)E.push(C),E.push(d.defines[C]);return d.isRawShaderMaterial===!1&&(f(E,d),m(E,d)),E.push(d.customProgramCacheKey),E.join()}function f(d,E){d.push(E.precision),d.push(E.outputColorSpace),d.push(E.envMapMode),d.push(E.envMapPMREM),d.push(E.envMapMaxLod),d.push(E.envMapSize),d.push(E.mapUv),d.push(E.alphaMapUv),d.push(E.lightMapUv),d.push(E.aoMapUv),d.push(E.bumpMapUv),d.push(E.normalMapUv),d.push(E.displacementMapUv),d.push(E.emissiveMapUv),d.push(E.metalnessMapUv),d.push(E.roughnessMapUv),d.push(E.anisotropyMapUv),d.push(E.clearcoatMapUv),d.push(E.clearcoatNormalMapUv),d.push(E.clearcoatRoughnessMapUv),d.push(E.diffuseRoughnessMapUv),d.push(E.iridescenceMapUv),d.push(E.iridescenceThicknessMapUv),d.push(E.sheenColorMapUv),d.push(E.sheenRoughnessMapUv),d.push(E.specularMapUv),d.push(E.specularColorMapUv),d.push(E.specularIntensityMapUv),d.push(E.transmissionMapUv),d.push(E.thicknessMapUv),d.push(E.combine),d.push(E.fogExp2),d.push(E.sizeAttenuation),d.push(E.morphTargetsCount),d.push(E.numSunLights),d.push(E.numDirLights),d.push(E.numPointLights),d.push(E.numSpotLights),d.push(E.numSpotLightMaps),d.push(E.numHemiLights),d.push(E.numRectAreaLights),d.push(E.numSunLightShadows),d.push(E.numDirLightShadows),d.push(E.numPointLightShadows),d.push(E.numSpotLightShadows),d.push(E.numSpotLightShadowsWithMaps),d.push(E.numLightProbeGrids),d.push(E.shadowMapType),d.push(E.toneMapping),d.push(E.numClippingPlanes),d.push(E.numClipIntersection),d.push(E.depthPacking)}function m(d,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function _(d){let E=u[d.type],C;if(E){let v=Jn[E];C=Ph.clone(v.uniforms)}else C=d.uniforms;return C}function R(d,E){let C=h.get(E);return C!==void 0?++C.usedTimes:(C=new Y0(i,E,d,s),l.push(C),h.set(E,C)),C}function T(d){if(--d.usedTimes===0){let E=l.indexOf(d);l[E]=l[l.length-1],l.pop(),h.delete(d.cacheKey),d.destroy()}}function w(d){o.remove(d)}function y(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:_,acquireProgram:R,releaseProgram:T,releaseShaderCache:w,programs:l,dispose:y}}function K0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Q0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Jh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,x,S,f,m){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:g,material:x,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:f,group:m},i[t]=_):(_.id=u.id,_.object=u,_.geometry=g,_.material=x,_.materialVariant=a(u),_.groupOrder=S,_.renderOrder=u.renderOrder,_.z=f,_.group=m),t++,_}function c(u,g,x,S,f,m,_){_.reversedDepth===!0&&(f=-f);let R=o(u,g,x,S,f,m);x.transmission>0?n.push(R):x.transparent===!0?s.push(R):e.push(R)}function l(u,g,x,S,f,m){let _=o(u,g,x,S,f,m);x.transmission>0?n.unshift(_):x.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,g){e.length>1&&e.sort(u||Q0),n.length>1&&n.sort(g||Jh),s.length>1&&s.sort(g||Jh)}function p(){for(let u=t,g=i.length;u<g;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:p,sort:h}}function j0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Kh,i.set(n,[a])):s>=r.length?(a=new Kh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function tg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Xt};break;case"SpotLight":e={position:new k,direction:new k,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function eg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ng=0;function ig(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function sg(i){let t=new tg,e=eg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new Te,a=new Te;function o(l){let h=0,p=0,u=0,g=0,x=0,S=0,f=0,m=0,_=0,R=0,T=0,w=0,y=0,d=0,E=0,C=0;l.sort(ig);for(let M=0,P=l.length;M<P;M++){let L=l[M],F=L.color,U=L.intensity,V=L.distance,B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Mi?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=F.r*U,p+=F.g*U,u+=F.b*U;else if(L.isSunLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,Y=e.get(L);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[x]=Y,n.sunShadowMap[x]=B;let J=z.getViewportCount();for(let lt=0;lt<J;lt++)n.sunShadowMatrix[S+lt]=z.getMatrix(lt),n.sunShadowCascade[S+lt]=z._cascadeData[lt];S+=J,x++}n.sun[g]=q,g++}else if(L.isDirectionalLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,Y=e.get(L);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=L.shadow.matrix,w++}n.directional[f]=q,f++}else if(L.isSpotLight){let q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(F).multiplyScalar(U),q.distance=V,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[_]=q;let z=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,z.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[_]=z.matrix,L.castShadow){let Y=e.get(L);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=B,d++}_++}else if(L.isRectAreaLight){let q=t.get(L);q.color.copy(F).multiplyScalar(U),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[R]=q,R++}else if(L.isPointLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let z=L.shadow,Y=e.get(L);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,Y.shadowCameraNear=z.camera.near,Y.shadowCameraFar=z.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=L.shadow.matrix,y++}n.point[m]=q,m++}else if(L.isHemisphereLight){let q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(U),q.groundColor.copy(L.groundColor).multiplyScalar(U),n.hemi[T]=q,T++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let v=n.hash;(v.sunLength!==g||v.directionalLength!==f||v.pointLength!==m||v.spotLength!==_||v.rectAreaLength!==R||v.hemiLength!==T||v.numSunShadows!==x||v.numDirectionalShadows!==w||v.numPointShadows!==y||v.numSpotShadows!==d||v.numSpotMaps!==E)&&(n.sun.length=g,n.directional.length=f,n.spot.length=_,n.rectArea.length=R,n.point.length=m,n.hemi.length=T,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+E-C,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=C,v.sunLength=g,v.directionalLength=f,v.pointLength=m,v.spotLength=_,v.rectAreaLength=R,v.hemiLength=T,v.numSunShadows=x,v.numDirectionalShadows=w,v.numPointShadows=y,v.numSpotShadows=d,v.numSpotMaps=E,n.version=ng++)}function c(l,h){let p=0,u=0,g=0,x=0,S=0,f=0,m=h.matrixWorldInverse;for(let _=0,R=l.length;_<R;_++){let T=l[_];if(T.isSunLight){let w=n.sun[p];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(m),p++}else if(T.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(T.isSpotLight){let w=n.spot[x];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),x++}else if(T.isRectAreaLight){let w=n.rectArea[S];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),S++}else if(T.isPointLight){let w=n.point[g];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(m),g++}else if(T.isHemisphereLight){let w=n.hemi[f];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(m),f++}}}return{setup:o,setupView:c,state:n}}function Qh(i){let t=new sg(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function c(){t.setup(e),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function l(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function rg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Qh(i),t.set(s,[o])):r>=a.length?(o=new Qh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,og=`uniform sampler2D shadow_pass;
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
}`,lg=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],cg=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],jh=new Te,pr=new k,Gl=new k;function hg(i,t,e){let n=new Oi,s=new Wt,r=new Wt,a=new oe,o=new fa,c=new pa,l={},h=e.maxTextureSize,p={[_i]:$e,[$e]:_i,[rn]:rn},u=new ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:ag,fragmentShader:og}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let x=new Ae;x.setAttribute("position",new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new _e(x,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let m=this.type;this.render=function(y,d,E){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||y.length===0)return;this.type===Kc&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);let C=i.getRenderTarget(),v=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Vi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=m!==this.type;L&&d.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(U=>U.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,U=y.length;F<U;F++){let V=y[F],B=V.shadow;if(B===void 0){kt("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let q=B.getFrameExtents();s.multiply(q),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,B.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=z,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ws){if(V.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new tn(s.x,s.y,{format:Mi,type:Dn,minFilter:Re,magFilter:Re,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new si(s.x,s.y,_n),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=Vn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Se,B.map.depthTexture.magFilter=Se}else V.isPointLight?(B.map=new Xi(s.x),B.map.depthTexture=new Ks(s.x,Ln)):(B.map=new tn(s.x,s.y),B.map.depthTexture=new si(s.x,s.y,Ln)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=Vn,this.type===ir?(B.map.depthTexture.compareFunction=z?Ll:Il,B.map.depthTexture.minFilter=Re,B.map.depthTexture.magFilter=Re):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Se,B.map.depthTexture.magFilter=Se);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Y=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,E);let J=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:E.layers;for(let lt=0;lt<Y;lt++){let wt=B.getCamera(lt);if(V.isPointLight){let $=B.camera,ut=B.matrix,ft=V.distance||$.far;ft!==$.far&&($.far=ft,$.updateProjectionMatrix()),pr.setFromMatrixPosition(V.matrixWorld),$.position.copy(pr),Gl.copy($.position),Gl.add(lg[lt]),$.up.copy(cg[lt]),$.lookAt(Gl),$.updateMatrixWorld(),ut.makeTranslation(-pr.x,-pr.y,-pr.z),jh.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(jh,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(B.map),i.clear());let $=B.getViewport(lt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),P.viewport(a)}n=B.getFrustum(lt),T(d,E,wt,V,J,this.type)}B.isPointLightShadow!==!0&&this.type===ws&&_(B,E),B.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(C,v,M)};function _(y,d){let E=t.update(S);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,g.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),y.mapPass===null?y.mapPass=new tn(s.x,s.y,{format:Mi,type:Dn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(d,null,E,u,S,null),g.uniforms.shadow_pass.value=y.mapPass.texture,g.uniforms.resolution.value.set(y.map.width,y.map.height),g.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(d,null,E,g,S,null)}function R(y,d,E,C){let v=null,M=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(M!==void 0)v=M;else if(v=E.isPointLight===!0?c:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let P=v.uuid,L=d.uuid,F=l[P];F===void 0&&(F={},l[P]=F);let U=F[L];U===void 0&&(U=v.clone(),F[L]=U,d.addEventListener("dispose",w)),v=U}if(v.visible=d.visible,v.wireframe=d.wireframe,C===ws?v.side=d.shadowSide!==null?d.shadowSide:d.side:v.side=d.shadowSide!==null?d.shadowSide:p[d.side],v.alphaMap=d.alphaMap,v.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,v.map=d.map,v.clipShadows=d.clipShadows,v.clippingPlanes=d.clippingPlanes,v.clipIntersection=d.clipIntersection,v.displacementMap=d.displacementMap,v.displacementScale=d.displacementScale,v.displacementBias=d.displacementBias,v.wireframeLinewidth=d.wireframeLinewidth,v.linewidth=d.linewidth,E.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let P=i.properties.get(v);P.light=E}return v}function T(y,d,E,C,v,M){if(y.visible===!1)return;if(y.layers.test(v)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&M===ws)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);let F=t.update(y),U=y.material;if(Array.isArray(U)){let V=F.groups;for(let B=0,q=V.length;B<q;B++){let z=V[B],Y=U[z.materialIndex];if(Y&&Y.visible){let J=R(y,Y,C,M);y.onBeforeShadow(i,y,d,E,F,J,z),i.renderBufferDirect(E,null,F,J,y,z),y.onAfterShadow(i,y,d,E,F,J,z)}}}else if(U.visible){let V=R(y,U,C,M);y.onBeforeShadow(i,y,d,E,F,V,null),i.renderBufferDirect(E,null,F,V,y,null),y.onAfterShadow(i,y,d,E,F,V,null)}}let L=y.children;for(let F=0,U=L.length;F<U;F++)T(L[F],d,E,C,v,M)}function w(y){y.target.removeEventListener("dispose",w);for(let E in l){let C=l[E],v=y.target.uuid;v in C&&(C[v].dispose(),delete C[v])}}}function ug(i,t){function e(){let D=!1,Z=new oe,it=null,at=new oe(0,0,0,0);return{setMask:function(vt){it!==vt&&!D&&(i.colorMask(vt,vt,vt,vt),it=vt)},setLocked:function(vt){D=vt},setClear:function(vt,_t,Bt,st,Yt){Yt===!0&&(vt*=st,_t*=st,Bt*=st),Z.set(vt,_t,Bt,st),at.equals(Z)===!1&&(i.clearColor(vt,_t,Bt,st),at.copy(Z))},reset:function(){D=!1,it=null,at.set(-1,0,0,0)}}}function n(){let D=!1,Z=!1,it=null,at=null,vt=null;return{setReversed:function(_t){if(Z!==_t){let Bt=t.get("EXT_clip_control");_t?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),Z=_t;let st=vt;vt=null,this.setClear(st)}},getReversed:function(){return Z},setTest:function(_t){_t?ct(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(_t){it!==_t&&!D&&(i.depthMask(_t),it=_t)},setFunc:function(_t){if(Z&&(_t=Rh[_t]),at!==_t){switch(_t){case Zr:i.depthFunc(i.NEVER);break;case Jr:i.depthFunc(i.ALWAYS);break;case Kr:i.depthFunc(i.LESS);break;case fs:i.depthFunc(i.LEQUAL);break;case Qr:i.depthFunc(i.EQUAL);break;case jr:i.depthFunc(i.GEQUAL);break;case ta:i.depthFunc(i.GREATER);break;case ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=_t}},setLocked:function(_t){D=_t},setClear:function(_t){vt!==_t&&(vt=_t,Z&&(_t=1-_t),i.clearDepth(_t))},reset:function(){D=!1,it=null,at=null,vt=null,Z=!1}}}function s(){let D=!1,Z=null,it=null,at=null,vt=null,_t=null,Bt=null,st=null,Yt=null;return{setTest:function(It){D||(It?ct(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(It){Z!==It&&!D&&(i.stencilMask(It),Z=It)},setFunc:function(It,yt,$t){(it!==It||at!==yt||vt!==$t)&&(i.stencilFunc(It,yt,$t),it=It,at=yt,vt=$t)},setOp:function(It,yt,$t){(_t!==It||Bt!==yt||st!==$t)&&(i.stencilOp(It,yt,$t),_t=It,Bt=yt,st=$t)},setLocked:function(It){D=It},setClear:function(It){Yt!==It&&(i.clearStencil(It),Yt=It)},reset:function(){D=!1,Z=null,it=null,at=null,vt=null,_t=null,Bt=null,st=null,Yt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},p={},u={},g=new WeakMap,x=[],S=null,f=!1,m=null,_=null,R=null,T=null,w=null,y=null,d=null,E=new Xt(0,0,0),C=0,v=!1,M=null,P=null,L=null,F=null,U=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,q=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=q>=1):z.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=q>=2);let Y=null,J={},lt=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),$=new oe().fromArray(lt),ut=new oe().fromArray(wt);function ft(D,Z,it,at){let vt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(D,_t),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<it;Bt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(Z+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return _t}let bt={};bt[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(fs),Lt(!1),Gt(ll),ct(i.CULL_FACE),ot(Vi);function ct(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Nt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function he(D,Z){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[D]===Z?!1:(i.bindFramebuffer(D,Z),u[D]=Z,!0)}function Pt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function re(D,Z){let it=x,at=!1;if(D){it=g.get(Z),it===void 0&&(it=[],g.set(Z,it));let vt=D.textures;if(it.length!==vt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Bt=vt.length;_t<Bt;_t++)it[_t]=i.COLOR_ATTACHMENT0+_t;it.length=vt.length,at=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,at=!0);at&&i.drawBuffers(it)}function de(D){return S!==D?(i.useProgram(D),S=D,!0):!1}let rt={[Gi]:i.FUNC_ADD,[Qc]:i.FUNC_SUBTRACT,[jc]:i.FUNC_REVERSE_SUBTRACT};rt[th]=i.MIN,rt[eh]=i.MAX;let Rt={[Aa]:i.ZERO,[qn]:i.ONE,[nh]:i.SRC_COLOR,[sr]:i.SRC_ALPHA,[lh]:i.SRC_ALPHA_SATURATE,[ah]:i.DST_COLOR,[sh]:i.DST_ALPHA,[ih]:i.ONE_MINUS_SRC_COLOR,[dl]:i.ONE_MINUS_SRC_ALPHA,[oh]:i.ONE_MINUS_DST_COLOR,[rh]:i.ONE_MINUS_DST_ALPHA,[ch]:i.CONSTANT_COLOR,[hh]:i.ONE_MINUS_CONSTANT_COLOR,[uh]:i.CONSTANT_ALPHA,[dh]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(D,Z,it,at,vt,_t,Bt,st,Yt,It){if(D===Vi){f===!0&&(Nt(i.BLEND),f=!1);return}if(f===!1&&(ct(i.BLEND),f=!0),D!==As){if(D!==m||It!==v){if((_!==Gi||w!==Gi)&&(i.blendEquation(i.FUNC_ADD),_=Gi,w=Gi),It)switch(D){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cl:i.blendFunc(i.ONE,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ft("WebGLState: Invalid blending: ",D);break}else switch(D){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hl:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ul:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",D);break}R=null,T=null,y=null,d=null,E.set(0,0,0),C=0,m=D,v=It}return}vt=vt||Z,_t=_t||it,Bt=Bt||at,(Z!==_||vt!==w)&&(i.blendEquationSeparate(rt[Z],rt[vt]),_=Z,w=vt),(it!==R||at!==T||_t!==y||Bt!==d)&&(i.blendFuncSeparate(Rt[it],Rt[at],Rt[_t],Rt[Bt]),R=it,T=at,y=_t,d=Bt),(st.equals(E)===!1||Yt!==C)&&(i.blendColor(st.r,st.g,st.b,Yt),E.copy(st),C=Yt),m=D,v=!1}function qt(D,Z){D.side===rn?Nt(i.CULL_FACE):ct(i.CULL_FACE);let it=D.side===$e;Z&&(it=!it),Lt(it),D.blending===Ts&&D.transparent===!1?ot(Vi):ot(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let at=D.stencilWrite;o.setTest(at),at&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),De(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function Gt(D){D!==Zc?(ct(i.CULL_FACE),D!==P&&(D===ll?i.cullFace(i.BACK):D===Jc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),P=D}function Kt(D){D!==L&&(B&&i.lineWidth(D),L=D)}function De(D,Z,it){D?(ct(i.POLYGON_OFFSET_FILL),(F!==Z||U!==it)&&(F=Z,U=it,a.getReversed()&&(Z=-Z,it=-it),i.polygonOffset(Z,it))):Nt(i.POLYGON_OFFSET_FILL)}function Pe(D){D?ct(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function Ze(D){D===void 0&&(D=i.TEXTURE0+V-1),Y!==D&&(i.activeTexture(D),Y=D)}function O(D,Z,it){it===void 0&&(Y===null?it=i.TEXTURE0+V-1:it=Y);let at=J[it];at===void 0&&(at={type:void 0,texture:void 0},J[it]=at),(at.type!==D||at.texture!==Z)&&(Y!==it&&(i.activeTexture(it),Y=it),i.bindTexture(D,Z||bt[D]),at.type=D,at.texture=Z)}function qe(){let D=J[Y];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function we(){try{i.compressedTexImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function pt(){try{i.texSubImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function ze(){try{i.texSubImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function I(){try{i.texStorage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function b(){try{i.texStorage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function G(){try{i.texImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function nt(){try{i.texImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function tt(D){return p[D]!==void 0?p[D]:i.getParameter(D)}function ht(D,Z){p[D]!==Z&&(i.pixelStorei(D,Z),p[D]=Z)}function mt(D){$.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),$.copy(D))}function K(D){ut.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ut.copy(D))}function Q(D,Z){let it=l.get(Z);it===void 0&&(it=new WeakMap,l.set(Z,it));let at=it.get(D);at===void 0&&(at=i.getUniformBlockIndex(Z,D.name),i.uniformBlockBinding(Z,at,at),it.set(D,at))}function dt(D,Z,it){let vt=l.get(Z).get(D);c[vt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,vt,it),c[vt]=it)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},Y=null,J={},u={},c={},g=new WeakMap,x=[],S=null,f=!1,m=null,_=null,R=null,T=null,w=null,y=null,d=null,E=new Xt(0,0,0),C=0,v=!1,M=null,P=null,L=null,F=null,U=null,$.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Nt,bindFramebuffer:he,getBoundFramebuffer:Pt,drawBuffers:re,useProgram:de,setBlending:ot,setMaterial:qt,setFlipSided:Lt,setCullFace:Gt,setLineWidth:Kt,setPolygonOffset:De,setScissorTest:Pe,activeTexture:Ze,bindTexture:O,unbindTexture:qe,compressedTexImage2D:be,compressedTexImage3D:we,texImage2D:G,texImage3D:nt,pixelStorei:ht,getParameter:tt,updateUBOMapping:Q,uniformBlockBinding:dt,texStorage2D:I,texStorage3D:b,texSubImage2D:pt,texSubImage3D:ze,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Ht,scissor:mt,viewport:K,reset:Tt}}function dg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Wt,h=new WeakMap,p=new Set,u,g=new WeakMap,x=new Set,S=new FinalizationRegistry(I=>x.delete(I)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,b){return f?new OffscreenCanvas(I,b):ms("canvas")}function _(I,b,G){let nt=1,tt=Ht(I);if((tt.width>G||tt.height>G)&&(nt=G/Math.max(tt.width,tt.height)),nt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ht=Math.floor(nt*tt.width),mt=Math.floor(nt*tt.height);u===void 0&&(u=m(ht,mt));let K=b?m(ht,mt):u;return K.width=ht,K.height=mt,K.getContext("2d").drawImage(I,0,0,ht,mt),kt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ht+"x"+mt+")."),K}else return"data"in I&&kt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),I;return I}function R(I){return I.type===_n&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function T(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,b,G,nt,tt,ht=!1){if(I!==null){if(i[I]!==void 0)return i[I];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let mt;nt&&(mt=t.get("EXT_texture_norm16"),mt||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=b;if(b===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8),G===i.UNSIGNED_SHORT&&mt&&(K=mt.R16_EXT),G===i.SHORT&&mt&&(K=mt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),b===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8),G===i.UNSIGNED_SHORT&&mt&&(K=mt.RG16_EXT),G===i.SHORT&&mt&&(K=mt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),b===i.RGB&&(G===i.UNSIGNED_SHORT&&mt&&(K=mt.RGB16_EXT),G===i.SHORT&&mt&&(K=mt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),b===i.RGBA){let Q=ht?Ws:te.getTransfer(tt);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=Q===fe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&mt&&(K=mt.RGBA16_EXT),G===i.SHORT&&mt&&(K=mt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function d(I,b){let G;return I?b===null||b===Ln||b===Hi?G=i.DEPTH24_STENCIL8:b===_n?G=i.DEPTH32F_STENCIL8:b===Es&&(G=i.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ln||b===Hi?G=i.DEPTH_COMPONENT24:b===_n?G=i.DEPTH_COMPONENT32F:b===Es&&(G=i.DEPTH_COMPONENT16),G}function E(I,b){return R(I)===!0||I.isFramebufferTexture&&I.minFilter!==Se&&I.minFilter!==Re?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function C(I){let b=new WeakRef(I);n.get(I).__ref=b,x.add(b),S.register(I,b,b)}function v(I){let b=n.get(I).__ref;b!==void 0&&(x.delete(b),S.unregister(b))}function M(I){L(I.target)}function P(I){F(I.target)}function L(I){I.removeEventListener("dispose",M),v(I),V(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&p.delete(I)}function F(I){I.removeEventListener("dispose",P),v(I),q(I)}function U(){for(let I of x){let b=I.deref();b!==void 0&&(b.isRenderTarget===!0?F(b):L(b))}x.clear(),p.clear()}function V(I){let b=n.get(I);if(b.__webglInit===void 0)return;let G=I.source,nt=g.get(G);if(nt){let tt=nt[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&B(I),Object.keys(nt).length===0&&g.delete(G)}n.remove(I)}function B(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let G=I.source,nt=g.get(G);delete nt[b.__cacheKey],a.memory.textures--}function q(I){let b=n.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&L(G),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let ht=0;ht<b.__webglFramebuffer[tt].length;ht++)i.deleteFramebuffer(b.__webglFramebuffer[tt][ht]);else i.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)i.deleteFramebuffer(b.__webglFramebuffer[tt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let nt=I.textures;for(let tt=0,ht=nt.length;tt<ht;tt++){let mt=n.get(nt[tt]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),a.memory.textures--),n.remove(nt[tt])}n.remove(I)}let z=0;function Y(){z=0}function J(){return z}function lt(I){z=I}function wt(){let I=z;return I>=s.maxTextures&&kt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,I}function $(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function ut(I,b){let G=n.get(I);if(I.isVideoTexture&&ze(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let nt=I.image;if(nt===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(G,I,b);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function ft(I,b){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){ot(G,I,b);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function bt(I,b){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){ot(G,I,b);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function ct(I,b){let G=n.get(I);if(I.version>0&&G.__version!==I.version){qt(G,I,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}let Nt={[ps]:i.REPEAT,[mn]:i.CLAMP_TO_EDGE,[na]:i.MIRRORED_REPEAT},he={[Se]:i.NEAREST,[Ea]:i.NEAREST_MIPMAP_NEAREST,[Sl]:i.NEAREST_MIPMAP_LINEAR,[Re]:i.LINEAR,[mh]:i.LINEAR_MIPMAP_NEAREST,[In]:i.LINEAR_MIPMAP_LINEAR},Pt={[_h]:i.NEVER,[Dl]:i.ALWAYS,[yh]:i.LESS,[Il]:i.LEQUAL,[Mh]:i.EQUAL,[Ll]:i.GEQUAL,[Sh]:i.GREATER,[bh]:i.NOTEQUAL};function re(I,b){let G=b.magFilter,nt=b.minFilter;if(b.type===_n&&b.format!==Vn&&b.format!==$n&&t.has("OES_texture_float_linear")===!1&&((G!==Se||nt!==Se&&nt!==Ea)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Se,nt=nt!==Se&&nt!==Re&&b.mipmaps.length>0?Ea:Se),i.texParameteri(I,i.TEXTURE_WRAP_S,Nt[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Nt[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Nt[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,he[G]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,he[nt]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Pt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Se||b.minFilter!==Sl&&b.minFilter!==In||b.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function de(I,b){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",M),C(b));let nt=b.source,tt=g.get(nt);tt===void 0&&(tt={},g.set(nt,tt));let ht=$(b);if(ht!==I.__cacheKey){tt[ht]===void 0&&(tt[ht]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),tt[ht].usedTimes++;let mt=tt[I.__cacheKey];mt!==void 0&&(tt[I.__cacheKey].usedTimes--,mt.usedTimes===0&&B(b)),I.__cacheKey=ht,I.__webglTexture=tt[ht].texture}return G}function rt(I,b,G){return Math.floor(Math.floor(I/G)/b)}function Rt(I,b,G,nt){let ht=I.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,G,nt,b.data);else{ht.sort((Tt,D)=>Tt.start-D.start);let mt=0;for(let Tt=1;Tt<ht.length;Tt++){let D=ht[mt],Z=ht[Tt],it=D.start+D.count,at=rt(Z.start,b.width,4),vt=rt(D.start,b.width,4);Z.start<=it+1&&at===vt&&rt(Z.start+Z.count-1,b.width,4)===at?D.count=Math.max(D.count,Z.start+Z.count-D.start):(++mt,ht[mt]=Z)}ht.length=mt+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Tt=0,D=ht.length;Tt<D;Tt++){let Z=ht[Tt],it=Math.floor(Z.start/4),at=Math.ceil(Z.count/4),vt=it%b.width,_t=Math.floor(it/b.width),Bt=at,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(i.TEXTURE_2D,0,vt,_t,Bt,st,G,nt,b.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function ot(I,b,G){let nt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(nt=i.TEXTURE_3D);let tt=de(I,b),ht=b.source;e.bindTexture(nt,I.__webglTexture,i.TEXTURE0+G);let mt=n.get(ht);if(ht.version!==mt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let st=te.getPrimaries(te.workingColorSpace),Yt=b.colorSpace===ai?null:te.getPrimaries(b.colorSpace),It=b.colorSpace===ai||st===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=_(b.image,!1,s.maxTextureSize);Q=Ot(b,Q);let dt=r.convert(b.format,b.colorSpace),Tt=r.convert(b.type),D=y(b.internalFormat,dt,Tt,b.normalized,b.colorSpace,b.isVideoTexture);re(nt,b);let Z,it=b.mipmaps,at=b.isVideoTexture!==!0,vt=mt.__version===void 0||tt===!0,_t=ht.dataReady,Bt=E(b,Q);if(b.isDepthTexture)D=d(b.format===$n,b.type),vt&&(at?e.texStorage2D(i.TEXTURE_2D,1,D,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,D,Q.width,Q.height,0,dt,Tt,null));else if(b.isDataTexture)if(it.length>0){at&&vt&&e.texStorage2D(i.TEXTURE_2D,Bt,D,it[0].width,it[0].height);for(let st=0,Yt=it.length;st<Yt;st++)Z=it[st],at?_t&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Z.width,Z.height,dt,Tt,Z.data):e.texImage2D(i.TEXTURE_2D,st,D,Z.width,Z.height,0,dt,Tt,Z.data);b.generateMipmaps=!1}else at?(vt&&e.texStorage2D(i.TEXTURE_2D,Bt,D,Q.width,Q.height),_t&&Rt(b,Q,dt,Tt)):e.texImage2D(i.TEXTURE_2D,0,D,Q.width,Q.height,0,dt,Tt,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){at&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,D,it[0].width,it[0].height,Q.depth);for(let st=0,Yt=it.length;st<Yt;st++)if(Z=it[st],b.format!==Nn)if(dt!==null)if(at){if(_t)if(b.layerUpdates.size>0){let It=kl(Z.width,Z.height,b.format,b.type);for(let yt of b.layerUpdates){let $t=Z.data.subarray(yt*It/Z.data.BYTES_PER_ELEMENT,(yt+1)*It/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,yt,Z.width,Z.height,1,dt,$t)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,Q.depth,dt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,D,Z.width,Z.height,Q.depth,0,Z.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,Q.depth,dt,Tt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,D,Z.width,Z.height,Q.depth,0,dt,Tt,Z.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{at&&vt&&e.texStorage2D(i.TEXTURE_2D,Bt,D,it[0].width,it[0].height);for(let st=0,Yt=it.length;st<Yt;st++)Z=it[st],b.format!==Nn?dt!==null?at?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,Z.width,Z.height,dt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,st,D,Z.width,Z.height,0,Z.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?_t&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Z.width,Z.height,dt,Tt,Z.data):e.texImage2D(i.TEXTURE_2D,st,D,Z.width,Z.height,0,dt,Tt,Z.data)}else if(b.isDataArrayTexture)if(at){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,D,Q.width,Q.height,Q.depth),_t)if(b.layerUpdates.size>0){let st=kl(Q.width,Q.height,b.format,b.type);for(let Yt of b.layerUpdates){let It=Q.data.subarray(Yt*st/Q.data.BYTES_PER_ELEMENT,(Yt+1)*st/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,Q.width,Q.height,1,dt,Tt,It)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,dt,Tt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,Q.width,Q.height,Q.depth,0,dt,Tt,Q.data);else if(b.isData3DTexture)at?(vt&&e.texStorage3D(i.TEXTURE_3D,Bt,D,Q.width,Q.height,Q.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,dt,Tt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,D,Q.width,Q.height,Q.depth,0,dt,Tt,Q.data);else if(b.isFramebufferTexture){if(vt)if(at)e.texStorage2D(i.TEXTURE_2D,Bt,D,Q.width,Q.height);else{let st=Q.width,Yt=Q.height;for(let It=0;It<Bt;It++)e.texImage2D(i.TEXTURE_2D,It,D,st,Yt,0,dt,Tt,null),st>>=1,Yt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==st){st.appendChild(Q),p.add(b),st.onpaint=$t=>{let Ue=$t.changedElements;for(let Mn of p)Ue.includes(Mn.image)&&(Mn.needsUpdate=!0)},st.requestPaint();return}let Yt;try{Yt=st.getElementImageDefaultSize(Q)}catch($t){if($t.name!=="InvalidStateError")throw $t;st.requestPaint();return}let It=Math.ceil(Yt.width),yt=Math.ceil(Yt.height);if(It===0||yt===0)return;(vt||I.__width!==It||I.__height!==yt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,It,yt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=It,I.__height=yt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:It,height:yt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(at&&vt){let st=Ht(it[0]);e.texStorage2D(i.TEXTURE_2D,Bt,D,st.width,st.height)}for(let st=0,Yt=it.length;st<Yt;st++)Z=it[st],at?_t&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,dt,Tt,Z):e.texImage2D(i.TEXTURE_2D,st,D,dt,Tt,Z);b.generateMipmaps=!1}else if(at){if(vt){let st=Ht(Q);e.texStorage2D(i.TEXTURE_2D,Bt,D,st.width,st.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Tt,Q)}else e.texImage2D(i.TEXTURE_2D,0,D,dt,Tt,Q);R(b)&&b.mipmapsAutoUpdate===!0&&T(nt),mt.__version=ht.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function qt(I,b,G){if(b.image.length!==6)return;let nt=de(I,b),tt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let ht=n.get(tt);if(tt.version!==ht.__version||nt===!0){e.activeTexture(i.TEXTURE0+G);let mt=te.getPrimaries(te.workingColorSpace),K=b.colorSpace===ai?null:te.getPrimaries(b.colorSpace),Q=b.colorSpace===ai||mt===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let dt=b.isCompressedTexture||b.image[0].isCompressedTexture,Tt=b.image[0]&&b.image[0].isDataTexture,D=[];for(let yt=0;yt<6;yt++)!dt&&!Tt?D[yt]=_(b.image[yt],!0,s.maxCubemapSize):D[yt]=Tt?b.image[yt].image:b.image[yt],D[yt]=Ot(b,D[yt]);let Z=D[0],it=r.convert(b.format,b.colorSpace),at=r.convert(b.type),vt=y(b.internalFormat,it,at,b.normalized,b.colorSpace),_t=b.isVideoTexture!==!0,Bt=ht.__version===void 0||nt===!0,st=tt.dataReady,Yt=E(b,Z);re(i.TEXTURE_CUBE_MAP,b);let It;if(b.isDepthTexture){if(vt=d(b.format===$n,b.type),Bt)if(_t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,vt,Z.width,Z.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,vt,Z.width,Z.height,0,it,at,null)}else if(dt){_t&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,vt,Z.width,Z.height);for(let yt=0;yt<6;yt++){It=D[yt].mipmaps;for(let $t=0;$t<It.length;$t++){let Ue=It[$t];b.format!==Nn?it!==null?_t?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t,0,0,Ue.width,Ue.height,it,Ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t,vt,Ue.width,Ue.height,0,Ue.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t,0,0,Ue.width,Ue.height,it,at,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t,vt,Ue.width,Ue.height,0,it,at,Ue.data)}}}else{if(It=b.mipmaps,_t&&Bt){It.length>0&&Yt++;let yt=Ht(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,vt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Tt){_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,D[yt].width,D[yt].height,it,at,D[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,vt,D[yt].width,D[yt].height,0,it,at,D[yt].data);for(let $t=0;$t<It.length;$t++){let Mn=It[$t].image[yt].image;_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t+1,0,0,Mn.width,Mn.height,it,at,Mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t+1,vt,Mn.width,Mn.height,0,it,at,Mn.data)}}else{_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,it,at,D[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,vt,it,at,D[yt]);for(let $t=0;$t<It.length;$t++){let Ue=It[$t];_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t+1,0,0,it,at,Ue.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t+1,vt,it,at,Ue.image[yt])}}}R(b)&&b.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),ht.__version=tt.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Lt(I,b,G,nt,tt,ht){let mt=r.convert(G.format,G.colorSpace),K=r.convert(G.type),Q=y(G.internalFormat,mt,K,G.normalized,G.colorSpace),dt=n.get(b),Tt=n.get(G);if(Tt.__renderTarget=b,!dt.__hasExternalTextures){let D=Math.max(1,b.width>>ht),Z=Math.max(1,b.height>>ht);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,ht,Q,D,Z,b.depth,0,mt,K,null):e.texImage2D(tt,ht,Q,D,Z,0,mt,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),pt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,tt,Tt.__webglTexture,0,we(b)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,tt,Tt.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(I,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let nt=b.depthTexture,tt=nt&&nt.isDepthTexture?nt.type:null,ht=d(b.stencilBuffer,tt),mt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(b),ht,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(b),ht,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ht,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,I)}else{let nt=b.textures;for(let tt=0;tt<nt.length;tt++){let ht=nt[tt],mt=r.convert(ht.format,ht.colorSpace),K=r.convert(ht.type),Q=y(ht.internalFormat,mt,K,ht.normalized,ht.colorSpace);pt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(b),Q,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(b),Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Kt(I,b,G){let nt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(b.depthTexture);tt.__renderTarget=b;let ht=nt?b.depthTexture.image[0]:b.depthTexture.image;(!tt.__webglTexture||ht.width!==b.width||ht.height!==b.height)&&(ht.width=b.width,ht.height=b.height,b.depthTexture.needsUpdate=!0),nt?ct(b.depthTexture,0):ut(b.depthTexture,0);let mt=tt.__webglTexture,K=we(b),Q=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,dt=b.depthTexture.format===$n?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Vn)pt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,Q,mt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,dt,Q,mt,0);else if(b.depthTexture.format===$n)pt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,Q,mt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,dt,Q,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(I){let b=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let nt=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),nt){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,nt.removeEventListener("dispose",tt)};nt.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=nt}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let nt=0;nt<6;nt++)Kt(b.__webglFramebuffer[nt],I,nt);else I.texture.mipmaps.length>0?Kt(b.__webglFramebuffer[0],I,0):Kt(b.__webglFramebuffer,I,0);else if(G){b.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[nt]),b.__webglDepthbuffer[nt]===void 0)b.__webglDepthbuffer[nt]=i.createRenderbuffer(),Gt(b.__webglDepthbuffer[nt],I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=b.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ht)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Gt(b.__webglDepthbuffer,I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(I,b,G){let nt=n.get(I);b!==void 0&&Lt(nt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&De(I)}function Ze(I){let b=I.texture,G=n.get(I),nt=n.get(b);I.addEventListener("dispose",P),C(I);let tt=I.textures,ht=I.isWebGLCubeRenderTarget===!0,mt=tt.length>1;if(mt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=b.version,a.memory.textures++),ht){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(b.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let Q=0;Q<b.mipmaps.length;Q++)G.__webglFramebuffer[K][Q]=i.createFramebuffer()}else G.__webglFramebuffer[K]=i.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<b.mipmaps.length;K++)G.__webglFramebuffer[K]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(mt)for(let K=0,Q=tt.length;K<Q;K++){let dt=n.get(tt[K]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&pt(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<tt.length;K++){let Q=tt[K];G.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let dt=r.convert(Q.format,Q.colorSpace),Tt=r.convert(Q.type),D=y(Q.internalFormat,dt,Tt,Q.normalized,Q.colorSpace,I.isXRRenderTarget===!0),Z=we(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,D,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,G.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),re(i.TEXTURE_CUBE_MAP,b);for(let K=0;K<6;K++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)Lt(G.__webglFramebuffer[K][Q],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else Lt(G.__webglFramebuffer[K],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);R(b)?T(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let K=0,Q=tt.length;K<Q;K++){let dt=tt[K],Tt=n.get(dt),D=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Tt.__webglTexture),re(D,dt),Lt(G.__webglFramebuffer,I,dt,i.COLOR_ATTACHMENT0+K,D,0),R(dt)&&T(D)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,nt.__webglTexture),re(K,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)Lt(G.__webglFramebuffer[Q],I,b,i.COLOR_ATTACHMENT0,K,Q);else Lt(G.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,K,0);R(b)?T(K):b.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&De(I)}function O(I){let b=I.textures;for(let G=0,nt=b.length;G<nt;G++){let tt=b[G];if(R(tt)&&tt.mipmapsAutoUpdate===!0){let ht=w(I),mt=n.get(tt).__webglTexture;e.bindTexture(ht,mt),T(ht),e.unbindTexture()}}}let qe=[];function be(I){if(I.samples>0){if(pt(I)===!1){let b=I.textures,G=I.width,nt=I.height,tt=i.COLOR_BUFFER_BIT,ht=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(I),K=b.length>1;if(K)for(let dt=0;dt<b.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let dt=0;dt<b.length;dt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[dt]);let Tt=n.get(b[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,G,nt,0,0,G,nt,tt,i.NEAREST),c===!0&&(qe.length=0,qe.push(i.COLOR_ATTACHMENT0+dt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&qe.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let dt=0;dt<b.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[dt]);let Tt=n.get(b[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function we(I){return Math.min(s.maxSamples,I.samples)}function pt(I){let b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ze(I){let b=a.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function Ot(I,b){let G=I.colorSpace,nt=I.format,tt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Ni&&G!==ai&&(te.getTransfer(G)===fe?(nt!==Nn||tt!==dn)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",G)),b}function Ht(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=wt,this.resetTextureUnits=Y,this.getTextureUnits=J,this.setTextureUnits=lt,this.setTexture2D=ut,this.setTexture2DArray=ft,this.setTexture3D=bt,this.setTextureCube=ct,this.rebindTextures=Pe,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=pt,this.dispose=U}function fg(i,t){function e(n,s=ai){let r,a=te.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===Ca)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Al)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bl)return i.BYTE;if(n===wl)return i.SHORT;if(n===Es)return i.UNSIGNED_SHORT;if(n===Ra)return i.INT;if(n===Ln)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===El)return i.ALPHA;if(n===Rl)return i.RGB;if(n===Nn)return i.RGBA;if(n===Vn)return i.DEPTH_COMPONENT;if(n===$n)return i.DEPTH_STENCIL;if(n===Cl)return i.RED;if(n===Ia)return i.RED_INTEGER;if(n===Mi)return i.RG;if(n===La)return i.RG_INTEGER;if(n===Da)return i.RGBA_INTEGER;if(n===or||n===lr||n===cr||n===hr)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Na||n===Ua||n===Fa||n===Oa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ba||n===za||n===ka||n===Va||n===Ga||n===ur||n===Ha)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ba||n===za)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ka)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Va)return r.COMPRESSED_R11_EAC;if(n===Ga)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ur)return r.COMPRESSED_RG11_EAC;if(n===Ha)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wa||n===Xa||n===qa||n===Ya||n===$a||n===Za||n===Ja||n===Ka||n===Qa||n===ja||n===to||n===eo||n===no||n===io)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ya)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$a)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Za)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ja)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ka)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ja)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===to)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===eo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===no)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===io)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===so||n===ro||n===ao)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===so)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ro)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oo||n===lo||n===dr||n===co)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===oo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mg=`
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

}`,Jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ce({vertexShader:pg,fragmentShader:mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kl=class extends Gn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,p=null,u=null,g=null,x=null,S=typeof XRWebGLBinding<"u",f=new Jl,m={},_=e.getContextAttributes(),R=null,T=null,w=[],y=[],d=new Wt,E=null,C=null,v=new sn;v.viewport=new oe;let M=new sn;M.viewport=new oe;let P=[v,M],L=new Ta,F=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ut=w[$];return ut===void 0&&(ut=new vs,w[$]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function($){let ut=w[$];return ut===void 0&&(ut=new vs,w[$]=ut),ut.getGripSpace()},this.getHand=function($){let ut=w[$];return ut===void 0&&(ut=new vs,w[$]=ut),ut.getHandSpace()};function V($){let ut=y.indexOf($.inputSource);if(ut===-1)return;let ft=w[ut];ft!==void 0&&(ft.update($.inputSource,$.frame,l||a),ft.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",q);for(let $=0;$<w.length;$++){let ut=y[$];ut!==null&&(y[$]=null,w[$].disconnect(ut))}F=null,U=null,f.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(R),g=null,u=null,p=null,s=null,T=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(d.width,d.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(d),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,bt=null,ct=null;_.depth&&(ct=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=_.stencil?$n:Vn,bt=_.stencil?Hi:Ln);let Nt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new tn(u.textureWidth,u.textureHeight,{format:Nn,type:dn,depthTexture:new si(u.textureWidth,u.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ft={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),T=new tn(g.framebufferWidth,g.framebufferHeight,{format:Nn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function q($){for(let ut=0;ut<$.removed.length;ut++){let ft=$.removed[ut],bt=y.indexOf(ft);bt>=0&&(y[bt]=null,w[bt].disconnect(ft))}for(let ut=0;ut<$.added.length;ut++){let ft=$.added[ut],bt=y.indexOf(ft);if(bt===-1){for(let Nt=0;Nt<w.length;Nt++)if(Nt>=y.length){y.push(ft),bt=Nt;break}else if(y[Nt]===null){y[Nt]=ft,bt=Nt;break}if(bt===-1)break}let ct=w[bt];ct&&ct.connect(ft)}}function z($,ut){ut===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ut.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ut=$.near,ft=$.far;f.texture!==null&&(f.depthNear>0&&(ut=f.depthNear),f.depthFar>0&&(ft=f.depthFar)),L.near=M.near=v.near=ut,L.far=M.far=v.far=ft,(F!==L.near||U!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,U=L.far),L.layers.mask=$.layers.mask|6,v.layers.mask=L.layers.mask&-5,M.layers.mask=L.layers.mask&-3;let bt=$.parent,ct=L.cameras;z(L,bt);for(let Nt=0;Nt<ct.length;Nt++)z(ct[Nt],bt);L.projectionMatrix.copy(v.projectionMatrix),L.projectionMatrixInverse.copy(v.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),Y($,L,bt)};function Y($,ut,ft){ft===null?$.matrix.copy(ut.matrixWorld):($.matrix.copy(ft.matrixWorld),$.matrix.invert(),$.matrix.multiply(ut.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ut.projectionMatrix),$.projectionMatrixInverse.copy(ut.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=sa*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&g===null))return c},this.setFoveation=function($){c=$,u!==null&&(u.fixedFoveation=$),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=$)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(L)},this.getCameraTexture=function($){return m[$]};let J=null;function lt($,ut){if(h=ut.getViewerPose(l||a),x=ut,h!==null){let ft=h.views;g!==null&&(t.setRenderTargetFramebuffer(T,g.framebuffer),t.setRenderTarget(T));let bt=!1;ft.length!==L.cameras.length&&(L.cameras.length=0,bt=!0);for(let Pt=0;Pt<ft.length;Pt++){let re=ft[Pt],de=null;if(g!==null)de=g.getViewport(re);else{let Rt=p.getViewSubImage(u,re);de=Rt.viewport,Pt===0&&(t.setRenderTargetTextures(T,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(T))}let rt=P[Pt];rt===void 0&&(rt=new sn,rt.layers.enable(Pt),rt.viewport=new oe,P[Pt]=rt),rt.matrix.fromArray(re.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(re.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(de.x,de.y,de.width,de.height),Pt===0&&(L.matrix.copy(rt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),bt===!0&&L.cameras.push(rt)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=n.getBinding();let Pt=p.getDepthInformation(ft[0]);Pt&&Pt.isValid&&Pt.texture&&f.init(Pt,s.renderState)}if(ct&&ct.includes("camera-access")&&S){t.state.unbindTexture(),p=n.getBinding();for(let Pt=0;Pt<ft.length;Pt++){let re=ft[Pt].camera;if(re){let de=m[re];de||(de=new Qs,m[re]=de);let rt=p.getCameraImage(re);de.sourceTexture=rt}}}}for(let ft=0;ft<w.length;ft++){let bt=y[ft],ct=w[ft];bt!==null&&ct!==void 0&&ct.update(bt,ut,l||a)}J&&J($,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),x=null}let wt=new tu;wt.setAnimationLoop(lt),this.setAnimationLoop=function($){J=$},this.dispose=function(){}}},gg=new Te,hu=new Vt;hu.set(-1,0,0,0,1,0,0,0,1);function xg(i,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Ol(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,_,R,T){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),p(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),u(f,m),m.isMeshPhysicalMaterial&&g(f,m,T)):m.isMeshMatcapMaterial?(r(f,m),x(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),S(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?c(f,m,_,R):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===$e&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===$e&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let _=t.get(m),R=_.envMap,T=_.envMapRotation;R&&(f.envMap.value=R,f.envMapRotation.value.setFromMatrix4(gg.makeRotationFromEuler(T)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(hu),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,_,R){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*_,f.scale.value=R*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function p(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function g(f,m,_){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,m){m.matcap&&(f.matcap.value=m.matcap)}function S(f,m){let _=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vg(i,t,e,n){let s={},r={};function a(_,R){let T=R.program;n.uniformBlockBinding(_,T,s[_.id])}function o(_,R){let T=s[_.id];T===void 0&&(x(_),T=c(_),s[_.id]=T,_.addEventListener("dispose",f));let w=R.program;n.updateUBOMapping(_,w);let y=t.render.frame;r[_.id]!==y&&(l(_),r[_.id]=y)}function c(_){let R=i.createBuffer(),T=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function l(_){let R=s[_.id],T=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let y=0,d=T.length;y<d;y++){let E=T[y];if(Array.isArray(E))for(let C=0,v=E.length;C<v;C++)h(E[C],y,C,w);else h(E,y,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,R,T,w){if(u(_,R,T,w)===!0){let y=_.__offset,d=_.value;if(Array.isArray(d)){let E=0;for(let C=0;C<d.length;C++){let v=d[C],M=S(v,!0);p(v,_.__data,E),E+=M.storage/Float32Array.BYTES_PER_ELEMENT}}else p(d,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,_.__data)}}function p(_,R,T){typeof _=="number"||typeof _=="boolean"?R[T]=_:_.isMatrix3?(R[T]=_.elements[0],R[T+1]=_.elements[1],R[T+2]=_.elements[2],R[T+3]=0,R[T+4]=_.elements[3],R[T+5]=_.elements[4],R[T+6]=_.elements[5],R[T+7]=0,R[T+8]=_.elements[6],R[T+9]=_.elements[7],R[T+10]=_.elements[8],R[T+11]=0):ArrayBuffer.isView(_)?R.set(_.subarray(0,R.length-T),T):_.toArray(R,T)}function u(_,R,T,w){let y=_.value,d=R+"_"+T;if(Array.isArray(y)){w[d]===void 0&&(w[d]=[]);let E=w[d],C=!1;for(let v=0;v<y.length;v++)g(y[v],E,v)===!0&&(C=!0);return C}return g(y,w,d)}function g(_,R,T){if(R[T]===void 0)return typeof _=="number"||typeof _=="boolean"?R[T]=_:ArrayBuffer.isView(_)?R[T]=_.slice():R[T]=_.clone(),!0;{let w=R[T];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return R[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function x(_){let R=_.uniforms,T=0,w=16;for(let d=0,E=R.length;d<E;d++){let C=Array.isArray(R[d])?R[d]:[R[d]];for(let v=0,M=C.length;v<M;v++){let P=C[v],L=Array.isArray(P.value)?P.value:[P.value],F=Array.isArray(R[d])||Array.isArray(P.value),U=T;for(let B=0,q=L.length;B<q;B++){let z=L[B],Y=S(z,F),J=T%w,lt=J%Y.boundary,wt=J+lt;T+=lt,wt!==0&&w-wt<Y.storage&&(T+=w-wt),B===0&&(U=T),T+=Y.storage}let V=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new V((T-U)/Float32Array.BYTES_PER_ELEMENT),P.__offset=U}}let y=T%w;return y>0&&(T+=w-y),_.__size=T,_.__cache={},this}function S(_,R){let T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=16,T.storage=48):_.isMatrix4?(T.boundary=16,T.storage=64):_.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(T.boundary=16,T.storage=_.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",_),R===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function f(_){let R=_.target;R.removeEventListener("dispose",f),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var _g=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function yg(){return Zn===null&&(Zn=new ys(_g,16,16,Mi,Dn),Zn.name="DFG_LUT",Zn.minFilter=Re,Zn.magFilter=Re,Zn.wrapS=mn,Zn.wrapT=mn,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var xo=class{constructor(t={}){let{canvas:e=Th(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:g=dn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let S=g,f=new Set([Da,La,Ia]),m=new Set([dn,Ln,Es,Hi,Ca,Pa]),_=new Uint32Array(4),R=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,y=null,d=[],E=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,M=!1,P=null,L=null,F=null,U=null;this._outputColorSpace=hn;let V=0,B=0,q=null,z=-1,Y=null,J=new oe,lt=new oe,wt=null,$=new Xt(0),ut=0,ft=e.width,bt=e.height,ct=1,Nt=null,he=null,Pt=new oe(0,0,ft,bt),re=new oe(0,0,ft,bt),de=!1,rt=new Oi,Rt=new ca,ot=!1,qt=!1,Lt=new Te,Gt=new k,Kt=new oe,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Ze(){return q===null?ct:1}let O=n;function qe(A,N){return e.getContext(A,N)}let be,we,pt,ze,Ot,Ht,I,b,G,nt,tt,ht,mt,K,Q,dt,Tt,D,Z,it,at,vt,_t;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",yt,!1),O===null){let N="webgl2";if(O=qe(N,A),O===null)throw qe(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(A){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Ft("WebGLRenderer: "+A.message),A}function Bt(){be=new Im(O),be.init(),at=new fg(O,be),we=new ym(O,be,t,at),pt=new ug(O,be),we.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),L=O.createFramebuffer(),F=O.createFramebuffer(),U=O.createFramebuffer(),ze=new Nm(O),Ot=new K0,Ht=new dg(O,be,pt,Ot,we,at,ze),I=new Pm(v),b=new Ld(O),vt=new vm(O,b),G=new Lm(O,b,ze,vt),nt=new Fm(O,G,b,vt,ze),D=new Um(O,we,Ht),Q=new Mm(Ot),tt=new J0(v,I,be,we,vt,Q),ht=new xg(v,Ot),mt=new j0,K=new rg(be),Tt=new xm(v,I,pt,nt,x,c),dt=new hg(v,nt,we),_t=new vg(O,ze,we,pt),Z=new _m(O,be,ze),it=new Dm(O,be,ze),ze.programs=tt.programs,v.capabilities=we,v.extensions=be,v.properties=Ot,v.renderLists=mt,v.shadowMap=dt,v.state=pt,v.info=ze}S!==dn&&(C=new Bm(S,e.width,e.height,o,s,r));let st=new Kl(v,O);this.xr=st,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=be.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=be.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(A){A===void 0||A===ct||(ct=A,this.setSize(ft,bt,!1))},this.getSize=function(A){return A.set(ft,bt)},this.setSize=function(A,N,X=!0){if(st.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=A,bt=N,e.width=Math.floor(A*ct),e.height=Math.floor(N*ct),X===!0&&(e.style.width=A+"px",e.style.height=N+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,N)},this.getDrawingBufferSize=function(A){return A.set(ft*ct,bt*ct).floor()},this.setDrawingBufferSize=function(A,N,X){ft=A,bt=N,ct=X,e.width=Math.floor(A*X),e.height=Math.floor(N*X),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,N)},this.setEffects=function(A){if(S===dn){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let N=0;N<A.length;N++)if(A[N].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(J)},this.getViewport=function(A){return A.copy(Pt)},this.setViewport=function(A,N,X,H){A.isVector4?Pt.set(A.x,A.y,A.z,A.w):Pt.set(A,N,X,H),pt.viewport(J.copy(Pt).multiplyScalar(Ze()).round())},this.getScissor=function(A){return A.copy(re)},this.setScissor=function(A,N,X,H){A.isVector4?re.set(A.x,A.y,A.z,A.w):re.set(A,N,X,H),pt.scissor(lt.copy(re).multiplyScalar(Ze()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(A){pt.setScissorTest(de=A)},this.setOpaqueSort=function(A){Nt=A},this.setTransparentSort=function(A){he=A},this.getClearColor=function(A){return A.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(A=!0,N=!0,X=!0){let H=0;if(A){let W=!1;if(q!==null){let gt=q.texture.format;W=f.has(gt)}if(W){let gt=q.texture.type,At=m.has(gt),xt=Tt.getClearColor(),St=Tt.getClearAlpha(),Ut=xt.r,zt=xt.g,jt=xt.b;At?(_[0]=Ut,_[1]=zt,_[2]=jt,_[3]=St,O.clearBufferuiv(O.COLOR,0,_)):(R[0]=Ut,R[1]=zt,R[2]=jt,R[3]=St,O.clearBufferiv(O.COLOR,0,R))}else H|=O.COLOR_BUFFER_BIT}N&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),P=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),C!==null&&C.dispose(),Tt.dispose(),mt.dispose(),K.dispose(),Ht.dispose(),Ot.dispose(),I.dispose(),nt.dispose(),G.dispose(),vt.dispose(),_t.dispose(),tt.dispose(),st.dispose(),st.removeEventListener("sessionstart",hc),st.removeEventListener("sessionend",uc),Ai.stop()};function Yt(A){A.preventDefault(),Ul("WebGLRenderer: Context Lost."),M=!0}function It(){Ul("WebGLRenderer: Context Restored."),M=!1;let A=ze.autoReset,N=dt.enabled,X=dt.autoUpdate,H=dt.needsUpdate,W=dt.type;Bt(),ze.autoReset=A,dt.enabled=N,dt.autoUpdate=X,dt.needsUpdate=H,dt.type=W}function yt(A){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function $t(A){let N=A.target;N.removeEventListener("dispose",$t),Ue(N)}function Ue(A){Mn(A),Ot.remove(A)}function Mn(A){let N=Ot.get(A).programs;N!==void 0&&(N.forEach(function(X){tt.releaseProgram(X)}),(A.isShaderMaterial||A.isNodeMaterial)&&tt.releaseShaderCache(A))}this.renderBufferDirect=function(A,N,X,H,W,gt){N===null&&(N=De);let At=W.isMesh&&W.matrixWorld.determinantAffine()<0,xt=Hu(A,N,X,H,W);pt.setMaterial(H,At);let St=X.index,Ut=1;if(H.wireframe===!0){if(St=G.getWireframeAttribute(X),St===void 0)return;Ut=2}let zt=X.drawRange,jt=X.attributes.position,Ct=zt.start*Ut,Jt=(zt.start+zt.count)*Ut;gt!==null&&(Ct=Math.max(Ct,gt.start*Ut),Jt=Math.min(Jt,(gt.start+gt.count)*Ut)),St!==null?(Ct=Math.max(Ct,0),Jt=Math.min(Jt,St.count)):jt!=null&&(Ct=Math.max(Ct,0),Jt=Math.min(Jt,jt.count));let Ie=Jt-Ct;if(Ie<0||Ie===1/0)return;vt.setup(W,H,xt,X,St);let ve,xe=Z;if(St!==null&&(ve=b.get(St),xe=it,xe.setIndex(ve)),W.isMesh)H.wireframe===!0?(pt.setLineWidth(H.wireframeLinewidth*Ze()),xe.setMode(O.LINES)):xe.setMode(O.TRIANGLES);else if(W.isLine){let Je=H.linewidth;Je===void 0&&(Je=1),pt.setLineWidth(Je*Ze()),W.isLineSegments?xe.setMode(O.LINES):W.isLineLoop?xe.setMode(O.LINE_LOOP):xe.setMode(O.LINE_STRIP)}else W.isPoints?xe.setMode(O.POINTS):W.isSprite&&xe.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(be.get("WEBGL_multi_draw"))xe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Je=W._multiDrawStarts,Et=W._multiDrawCounts,nn=W._multiDrawCount,ue=St?b.get(St).bytesPerElement:1,Ei=Ot.get(H).currentProgram.getUniforms();for(let Ke=0;Ke<nn;Ke++)Ei.setValue(O,"_gl_DrawID",Ke),xe.render(Je[Ke]/ue,Et[Ke])}else if(W.isInstancedMesh)xe.renderInstances(Ct,Ie,W.count);else if(X.isInstancedBufferGeometry){let Je=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Et=Math.min(X.instanceCount,Je);xe.renderInstances(Ct,Ie,Et)}else xe.render(Ct,Ie)};function cc(A,N,X,H){P!==null&&A.isNodeMaterial&&P.setObject(H,A),ot===!0&&Q.setState(A,X,!1),A.transparent===!0&&A.side===rn&&A.forceSinglePass===!1?(A.side=$e,A.needsUpdate=!0,Bs(A,N,H),A.side=_i,A.needsUpdate=!0,Bs(A,N,H),A.side=rn):Bs(A,N,H)}this.compile=function(A,N,X=null){X===null&&(X=A),P!==null&&P.renderStart(A,N,X),y=K.get(X),y.init(N),E.push(y),X.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),A!==X&&A.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),y.setupLights(),P!==null&&P.updateLights(y.state.lightsArray),qt=this.localClippingEnabled,ot=Q.init(this.clippingPlanes,qt),ot===!0&&Q.setGlobalState(this.clippingPlanes,N),P!==null&&dt.render(y.state.shadowsArray,X,N);let H=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let gt=W.material;if(gt)if(Array.isArray(gt))for(let At=0;At<gt.length;At++){let xt=gt[At];cc(xt,X,N,W),H.add(xt)}else cc(gt,X,N,W),H.add(gt)}),y=E.pop(),P!==null&&P.renderEnd(),H},this.compileAsync=function(A,N,X=null){let H=this.compile(A,N,X);return new Promise(W=>{function gt(){if(H.forEach(function(At){let St=Ot.get(At).currentProgram;(St===void 0||St.isReady())&&H.delete(At)}),H.size===0){W(A);return}setTimeout(gt,10)}be.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Co=null;function Vu(A){Co&&Co(A)}function hc(){Ai.stop()}function uc(){Ai.start()}let Ai=new tu;Ai.setAnimationLoop(Vu),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(A){Co=A,st.setAnimationLoop(A),A===null?Ai.stop():Ai.start()},st.addEventListener("sessionstart",hc),st.addEventListener("sessionend",uc),this.render=function(A,N){if(N!==void 0&&N.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;P!==null&&P.renderStart(A,N);let X=st.enabled===!0&&st.isPresenting===!0,H=C!==null&&(q===null||X)&&C.begin(v,q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,N,q),y=K.get(A,E.length),y.init(N),y.state.textureUnits=Ht.getTextureUnits(),E.push(y),Lt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Rt.setFromArrayCamera(N):rt.setFromProjectionMatrix(Lt,gn,N.reversedDepth),qt=this.localClippingEnabled,ot=Q.init(this.clippingPlanes,qt),w=mt.get(A,d.length),w.init(),d.push(w),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let At=v.xr.getDepthSensingMesh();At!==null&&Po(At,N,-1/0,v.sortObjects)}Po(A,N,0,v.sortObjects),w.finish(),P!==null&&P.updateLights(y.state.lightsArray),v.sortObjects===!0&&w.sort(Nt,he),Pe=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Pe&&Tt.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),ot===!0&&Q.beginShadows();let W=y.state.shadowsArray;if(dt.render(W,A,N),ot===!0&&Q.endShadows(),(H&&C.hasRenderPass())===!1){let At=w.opaque,xt=w.transmissive;if(y.setupLights(),N.isArrayCamera){let St=N.cameras;if(xt.length>0)for(let Ut=0,zt=St.length;Ut<zt;Ut++){let jt=St[Ut];fc(At,xt,A,jt)}Pe&&Tt.render(A);for(let Ut=0,zt=St.length;Ut<zt;Ut++){let jt=St[Ut];dc(w,A,jt,jt.viewport)}}else xt.length>0&&fc(At,xt,A,N),Pe&&Tt.render(A),dc(w,A,N)}q!==null&&B===0&&(Ht.updateMultisampleRenderTarget(q),Ht.updateRenderTargetMipmap(q)),H&&C.end(v),A.isScene===!0&&A.onAfterRender(v,A,N),vt.resetDefaultState(),z=-1,Y=null,E.pop(),E.length>0?(y=E[E.length-1],Ht.setTextureUnits(y.state.textureUnits),ot===!0&&Q.setGlobalState(v.clippingPlanes,y.state.camera)):y=null,d.pop(),d.length>0?w=d[d.length-1]:w=null,P!==null&&P.renderEnd()};function Po(A,N,X,H){if(A.visible===!1)return;if(A.layers.test(N.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(N);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){let At=N.isArrayCamera?Rt:rt;if(!A.frustumCulled||A.intersectsFrustum(At)){H&&Kt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Lt);let xt=nt.update(A),St=A.material;St.visible&&w.push(A,xt,St,X,Kt.z,null,N)}}else if(A.isMesh||A.isLine||A.isPoints){let At=N.isArrayCamera?Rt:rt;if(!A.frustumCulled||A.intersectsFrustum(At)){let xt=nt.update(A),St=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Kt.copy(A.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Kt.copy(xt.boundingSphere.center)),Kt.applyMatrix4(A.matrixWorld).applyMatrix4(Lt)),Array.isArray(St)){let Ut=xt.groups;for(let zt=0,jt=Ut.length;zt<jt;zt++){let Ct=Ut[zt],Jt=St[Ct.materialIndex];Jt&&Jt.visible&&w.push(A,xt,Jt,X,Kt.z,Ct,N)}}else St.visible&&w.push(A,xt,St,X,Kt.z,null,N)}}}let gt=A.children;for(let At=0,xt=gt.length;At<xt;At++)Po(gt[At],N,X,H)}function dc(A,N,X,H){let{opaque:W,transmissive:gt,transparent:At}=A;y.setupLightsView(X),ot===!0&&Q.setGlobalState(v.clippingPlanes,X),H&&pt.viewport(J.copy(H)),W.length>0&&xr(W,N,X),gt.length>0&&xr(gt,N,X),At.length>0&&xr(At,N,X),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function fc(A,N,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[H.id]===void 0){let Ct=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[H.id]=new tn(1,1,{generateMipmaps:!0,type:Ct?Dn:dn,minFilter:In,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let gt=y.state.transmissionRenderTarget[H.id],At=H.viewport||J;gt.setSize(At.z*v.transmissionResolutionScale,At.w*v.transmissionResolutionScale);let xt=v.getRenderTarget(),St=v.getActiveCubeFace(),Ut=v.getActiveMipmapLevel();v.setRenderTarget(gt),v.getClearColor($),ut=v.getClearAlpha(),ut<1&&v.setClearColor(16777215,.5),v.clear(),Pe&&Tt.render(X);let zt=v.toneMapping;v.toneMapping=Yn;let jt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),y.setupLightsView(H),ot===!0&&Q.setGlobalState(v.clippingPlanes,H),xr(A,X,H),Ht.updateMultisampleRenderTarget(gt),Ht.updateRenderTargetMipmap(gt),be.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let Jt=0,Ie=N.length;Jt<Ie;Jt++){let ve=N[Jt],{object:xe,geometry:Je,material:Et,group:nn}=ve;if(Et.side===rn&&xe.layers.test(H.layers)){let ue=Et.side;Et.side=$e,Et.needsUpdate=!0,pc(xe,X,H,Je,Et,nn),Et.side=ue,Et.needsUpdate=!0,Ct=!0}}Ct===!0&&(Ht.updateMultisampleRenderTarget(gt),Ht.updateRenderTargetMipmap(gt))}v.setRenderTarget(xt,St,Ut),v.setClearColor($,ut),jt!==void 0&&(H.viewport=jt),v.toneMapping=zt}function xr(A,N,X){let H=N.isScene===!0?N.overrideMaterial:null;for(let W=0,gt=A.length;W<gt;W++){let At=A[W],{object:xt,geometry:St,group:Ut}=At,zt=At.material;zt.allowOverride===!0&&H!==null&&(zt=H),xt.layers.test(X.layers)&&pc(xt,N,X,St,zt,Ut)}}function pc(A,N,X,H,W,gt){P!==null&&W.isNodeMaterial&&P.setObject(A,W),A.onBeforeRender(v,N,X,H,W,gt),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(v,N,X,H,A,gt),W.transparent===!0&&W.side===rn&&W.forceSinglePass===!1?(W.side=$e,W.needsUpdate=!0,v.renderBufferDirect(X,N,H,W,A,gt),W.side=_i,W.needsUpdate=!0,v.renderBufferDirect(X,N,H,W,A,gt),W.side=rn):v.renderBufferDirect(X,N,H,W,A,gt),A.onAfterRender(v,N,X,H,W,gt)}function mc(A){let N=0;for(let X of A)X.texture!==null&&N++;return N}function Bs(A,N,X){N.isScene!==!0&&(N=De);let H=Ot.get(A),W=y.state.lights,gt=y.state.shadowsArray,At=W.state.version,xt=tt.getParameters(A,W.state,gt,N,X,y.state.lightProbeGridArray),St=tt.getProgramCacheKey(xt),Ut=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let zt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=I.get(A.envMap||H.environment,zt),H.envMapRotation=H.environment!==null&&A.envMap===null?N.environmentRotation:A.envMapRotation,Ut===void 0&&(A.addEventListener("dispose",$t),Ut=new Map,H.programs=Ut,H.programVariants=new Map);let jt=Ut.get(St);if(jt!==void 0){if(H.currentProgram===jt&&H.lightsStateVersion===At)return xc(A,xt),jt}else xt.uniforms=tt.getUniforms(A),P!==null&&A.isNodeMaterial&&P.build(A,X,xt),A.onBeforeCompile(xt,v),jt=tt.acquireProgram(xt,St),Ut.set(St,jt),H.uniforms=xt.uniforms;let Ct=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ct.clippingPlanes=Q.uniform),xc(A,xt),H.needsLights=Xu(A),H.lightsStateVersion=At,H.needsLights&&(Ct.ambientLightColor.value=W.state.ambient,Ct.sunLights.value=W.state.sun,Ct.sunLightShadows.value=W.state.sunShadow,Ct.directionalLights.value=W.state.directional,Ct.directionalLightShadows.value=W.state.directionalShadow,Ct.spotLights.value=W.state.spot,Ct.spotLightShadows.value=W.state.spotShadow,Ct.rectAreaLights.value=W.state.rectArea,Ct.ltc_1.value=W.state.rectAreaLTC1,Ct.ltc_2.value=W.state.rectAreaLTC2,Ct.pointLights.value=W.state.point,Ct.pointLightShadows.value=W.state.pointShadow,Ct.hemisphereLights.value=W.state.hemi,Ct.sunShadowMatrix.value=W.state.sunShadowMatrix,Ct.sunShadowCascade.value=W.state.sunShadowCascade,Ct.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ct.spotLightMatrix.value=W.state.spotLightMatrix,Ct.spotLightMap.value=W.state.spotLightMap,Ct.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=mc(y.state.lightProbeGridArray),H.currentProgram=jt,H.uniformsList=null,jt}function Gu(A,N,X,H,W){let gt=Ot.get(A),At=gt.currentProgram.id+","+H+","+W,xt=gt.programVariants.get(At);return xt===void 0?(xt=Bs(A,N,X),gt.programVariants.set(At,xt)):(gt.currentProgram=xt,gt.uniformsList=null,gt.outputColorSpace=H,gt.toneMapping=W),xt}function gc(A){if(A.uniformsList===null){let N=A.currentProgram.getUniforms();A.uniformsList=Rs.seqWithValue(N.seq,A.uniforms)}return A.uniformsList}function xc(A,N){let X=Ot.get(A);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function Hu(A,N,X,H,W){N.isScene!==!0&&(N=De),Ht.resetTextureUnits();let gt=N.fog,At=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,xt=q===null?v.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:te.workingColorSpace,St=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ut=I.get(H.envMap||At,St),zt=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,jt=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ct=!!X.morphAttributes.position,Jt=!!X.morphAttributes.normal,Ie=!!X.morphAttributes.color,ve=Yn;H.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ve=v.toneMapping);let xe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Je=xe!==void 0?xe.length:0,Et=Ot.get(H),nn=y.state.lights;if(ot===!0&&(qt===!0||A!==Y)){let ye=A===Y&&H.id===z;Q.setState(H,A,ye)}let ue=!1,Ei=!1;H.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==nn.state.version||W.isBatchedMesh&&Et.batching===!1||!W.isBatchedMesh&&Et.batching===!0||W.isBatchedMesh&&Et.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Et.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Et.instancing===!1||!W.isInstancedMesh&&Et.instancing===!0||W.isSkinnedMesh&&Et.skinning===!1||!W.isSkinnedMesh&&Et.skinning===!0||W.isInstancedMesh&&Et.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Et.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Et.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Et.instancingMorph===!1&&W.morphTexture!==null||Et.envMap!==Ut||H.fog===!0&&Et.fog!==gt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==Q.numPlanes||Et.numIntersection!==Q.numIntersection)||Et.vertexAlphas!==zt||Et.vertexTangents!==jt||Et.morphTargets!==Ct||Et.morphNormals!==Jt||Et.morphColors!==Ie||Et.morphTargetsCount!==Je||Et.numLightProbeGrids!==mc(y.state.lightProbeGridArray)?ue=!0:(Et.outputColorSpace!==xt||Et.toneMapping!==ve)&&(Ei=!0):(ue=!0,Et.__version=H.version);let Ke=Et.currentProgram;(ue===!0||Ei===!0)&&(Ke=Ei===!0?Gu(H,N,W,xt,ve):Bs(H,N,W),P&&H.isNodeMaterial&&P.onUpdateProgram(H,Ke,Et));let vr=!1,li=!1,Ri=!1,ae=Ke.getUniforms(),We=Et.uniforms;if(pt.useProgram(Ke.program)&&(vr=!0,li=!0,Ri=!0),H.id!==z&&(z=H.id,li=!0),vr||Y!==A){pt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ae.setValue(O,"projectionMatrix",A.projectionMatrix),ae.setValue(O,"viewMatrix",A.matrixWorldInverse);let ke=ae.map.cameraPosition;ke!==void 0&&ke.setValue(O,Gt.setFromMatrixPosition(A.matrixWorld)),we.logarithmicDepthBuffer&&ae.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ae.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),Y!==A&&(Y=A,li=!0,Ri=!0)}if(Et.needsLights&&(nn.state.sunShadowMap.length>0&&ae.setValue(O,"sunShadowMap",nn.state.sunShadowMap,Ht),nn.state.directionalShadowMap.length>0&&ae.setValue(O,"directionalShadowMap",nn.state.directionalShadowMap,Ht),nn.state.spotShadowMap.length>0&&ae.setValue(O,"spotShadowMap",nn.state.spotShadowMap,Ht),nn.state.pointShadowMap.length>0&&ae.setValue(O,"pointShadowMap",nn.state.pointShadowMap,Ht)),W.isSkinnedMesh){ae.setOptional(O,W,"bindMatrix"),ae.setOptional(O,W,"bindMatrixInverse");let ye=W.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),ae.setValue(O,"boneTexture",ye.boneTexture,Ht))}W.isBatchedMesh&&(ae.setOptional(O,W,"batchingTexture"),ae.setValue(O,"batchingTexture",W._matricesTexture,Ht),ae.setOptional(O,W,"batchingIdTexture"),ae.setValue(O,"batchingIdTexture",W._indirectTexture,Ht),ae.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&ae.setValue(O,"batchingColorTexture",W._colorsTexture,Ht));let Sn=X.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&D.update(W,X,Ke),(li||Et.receiveShadow!==W.receiveShadow)&&(Et.receiveShadow=W.receiveShadow,ae.setValue(O,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(We.envMapIntensity.value=N.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=yg()),li){if(ae.setValue(O,"toneMappingExposure",v.toneMappingExposure),Et.needsLights&&Wu(We,Ri),gt&&H.fog===!0&&ht.refreshFogUniforms(We,gt),ht.refreshMaterialUniforms(We,H,ct,bt,y.state.transmissionRenderTarget[A.id]),Et.needsLights&&Et.numLightProbeGrids>0){let ye=T,ke=0;for(let On of y.state.lightProbeGridArray)On.texture!==null&&(ye.textures[ke]=On.texture,ye.min[ke]=On.boundingBox.min,ye.max[ke]=On.boundingBox.max,ye.resolution[ke]=On.resolution,ye.intensity[ke]=On.intensity,ke++);for(let On in ye)ye[On].length=ke;We.probesSH.value=ye.textures,We.probesMin.value=ye.min,We.probesMax.value=ye.max,We.probesResolution.value=ye.resolution,We.probesIntensity.value=ye.intensity}Rs.upload(O,gc(Et),We,Ht)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Rs.upload(O,gc(Et),We,Ht),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ae.setValue(O,"center",W.center),ae.setValue(O,"modelViewMatrix",W.modelViewMatrix),ae.setValue(O,"normalMatrix",W.normalMatrix),ae.setValue(O,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let ye=H.uniformsGroups;for(let ke=0,On=ye.length;ke<On;ke++){let _c=ye[ke];_t.update(_c,Ke),_t.bind(_c,Ke)}}return Ke}function Wu(A,N){A.ambientLightColor.needsUpdate=N,A.sunLights.needsUpdate=N,A.sunLightShadows.needsUpdate=N,A.directionalLights.needsUpdate=N,A.directionalLightShadows.needsUpdate=N,A.pointLights.needsUpdate=N,A.pointLightShadows.needsUpdate=N,A.spotLights.needsUpdate=N,A.spotLightShadows.needsUpdate=N,A.rectAreaLights.needsUpdate=N,A.hemisphereLights.needsUpdate=N}function Xu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(A,N,X){let H=Ot.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ot.get(A.texture).__webglTexture=N,Ot.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,N){let X=Ot.get(A);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(A,N=0,X=0){q=A,V=N,B=X;let H=null,W=!1,gt=!1;if(A){let xt=Ot.get(A);if(xt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(O.FRAMEBUFFER,xt.__webglFramebuffer),J.copy(A.viewport),lt.copy(A.scissor),wt=A.scissorTest,pt.viewport(J),pt.scissor(lt),pt.setScissorTest(wt),z=-1;return}else if(xt.__webglFramebuffer===void 0)Ht.setupRenderTarget(A);else if(xt.__hasExternalTextures)Ht.rebindTextures(A,Ot.get(A.texture).__webglTexture,Ot.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let zt=A.depthTexture;if(xt.__boundDepthTexture!==zt){if(zt!==null&&Ot.has(zt)&&(A.width!==zt.image.width||A.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(A)}}let St=A.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(gt=!0);let Ut=Ot.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ut[N])?H=Ut[N][X]:H=Ut[N],W=!0):A.samples>0&&Ht.useMultisampledRTT(A)===!1?H=Ot.get(A).__webglMultisampledFramebuffer:Array.isArray(Ut)?H=Ut[X]:H=Ut,J.copy(A.viewport),lt.copy(A.scissor),wt=A.scissorTest}else J.copy(Pt).multiplyScalar(ct).round(),lt.copy(re).multiplyScalar(ct).round(),wt=de;if(X!==0&&(H=L),pt.bindFramebuffer(O.FRAMEBUFFER,H)&&pt.drawBuffers(A,H),pt.viewport(J),pt.scissor(lt),pt.setScissorTest(wt),W){let xt=Ot.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,xt.__webglTexture,X)}else if(gt){let xt=N;for(let St=0;St<A.textures.length;St++){let Ut=Ot.get(A.textures[St]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+St,Ut.__webglTexture,X,xt)}}else if(A!==null&&X!==0){let xt=Ot.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xt.__webglTexture,X)}z=-1};function vc(A){let N=Ot.get(A);return(N.__readFormat!==A.format||N.__readType!==A.type)&&(N.__readFormat=A.format,N.__readType=A.type,N.__formatReadable=we.textureFormatReadable(A.format),N.__typeReadable=we.textureTypeReadable(A.type)),N}this.readRenderTargetPixels=function(A,N,X,H,W,gt,At,xt=0){if(!(A&&A.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At]),Array.isArray(St)&&(St=St[0]),St){let Ut=pt.getBoundFramebuffer(O.READ_FRAMEBUFFER);pt.bindFramebuffer(O.READ_FRAMEBUFFER,St);try{let zt=A.textures[xt],jt=zt.format,Ct=zt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xt);let Jt=vc(zt);if(Jt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=A.width-H&&X>=0&&X<=A.height-W&&O.readPixels(N,X,H,W,at.convert(jt),at.convert(Ct),gt)}finally{pt.bindFramebuffer(O.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(A,N,X,H,W,gt,At,xt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At]),Array.isArray(St)&&(St=St[0]),St)if(N>=0&&N<=A.width-H&&X>=0&&X<=A.height-W){let Ut=pt.getBoundFramebuffer(O.READ_FRAMEBUFFER);pt.bindFramebuffer(O.READ_FRAMEBUFFER,St);let zt=A.textures[xt],jt=zt.format,Ct=zt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xt);let Jt=vc(zt);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ie=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ie),O.bufferData(O.PIXEL_PACK_BUFFER,gt.byteLength,O.STREAM_READ),O.readPixels(N,X,H,W,at.convert(jt),at.convert(Ct),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(O.READ_FRAMEBUFFER,Ut);let ve=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Eh(O,ve,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ie),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,gt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ie),O.deleteSync(ve),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,N=null,X=0){let H=Math.pow(2,-X),W=Math.floor(A.image.width*H),gt=Math.floor(A.image.height*H),At=N!==null?N.x:0,xt=N!==null?N.y:0;Ht.setTexture2D(A,0),pt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,At,xt,W,gt),pt.unbindTexture()},this.copyTextureToTexture=function(A,N,X=null,H=null,W=0,gt=0){let At,xt,St,Ut,zt,jt,Ct,Jt,Ie,ve=A.isCompressedTexture?A.mipmaps[gt]:A.image;if(X!==null)At=X.max.x-X.min.x,xt=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,Ut=X.min.x,zt=X.min.y,jt=X.isBox3?X.min.z:0;else{let ae=Math.pow(2,-W);At=Math.floor(A.width*ae),xt=Math.floor(A.height*ae),A.isDataArrayTexture?St=ve.depth:A.isData3DTexture?St=Math.floor(ve.depth*ae):St=1,Ut=0,zt=0,jt=0}H!==null?(Ct=H.x,Jt=H.y,Ie=H.z):(Ct=0,Jt=0,Ie=0);let xe=at.convert(N.format),Je=at.convert(N.type),Et;N.isData3DTexture?(Ht.setTexture3D(N,0),Et=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ht.setTexture2DArray(N,0),Et=O.TEXTURE_2D_ARRAY):(Ht.setTexture2D(N,0),Et=O.TEXTURE_2D),pt.activeTexture(O.TEXTURE0),pt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),pt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),pt.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let nn=pt.getParameter(O.UNPACK_ROW_LENGTH),ue=pt.getParameter(O.UNPACK_IMAGE_HEIGHT),Ei=pt.getParameter(O.UNPACK_SKIP_PIXELS),Ke=pt.getParameter(O.UNPACK_SKIP_ROWS),vr=pt.getParameter(O.UNPACK_SKIP_IMAGES);pt.pixelStorei(O.UNPACK_ROW_LENGTH,ve.width),pt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ve.height),pt.pixelStorei(O.UNPACK_SKIP_PIXELS,Ut),pt.pixelStorei(O.UNPACK_SKIP_ROWS,zt),pt.pixelStorei(O.UNPACK_SKIP_IMAGES,jt);let li=A.isDataArrayTexture||A.isData3DTexture,Ri=N.isDataArrayTexture||N.isData3DTexture;if(A.isDepthTexture){let ae=Ot.get(A),We=Ot.get(N),Sn=Ot.get(ae.__renderTarget),ye=Ot.get(We.__renderTarget);pt.bindFramebuffer(O.READ_FRAMEBUFFER,Sn.__webglFramebuffer),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ke=0;ke<St;ke++)li&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ot.get(A).__webglTexture,W,jt+ke),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ot.get(N).__webglTexture,gt,Ie+ke)),O.blitFramebuffer(Ut,zt,Ut+At,zt+xt,Ct,Jt,Ct+At,Jt+xt,O.DEPTH_BUFFER_BIT,O.NEAREST);pt.bindFramebuffer(O.READ_FRAMEBUFFER,null),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||Ot.has(A)){let ae=Ot.get(A),We=Ot.get(N);pt.bindFramebuffer(O.READ_FRAMEBUFFER,F),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,U);for(let Sn=0;Sn<St;Sn++)li?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ae.__webglTexture,W,jt+Sn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ae.__webglTexture,W),Ri?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,We.__webglTexture,gt,Ie+Sn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,We.__webglTexture,gt),W!==0?O.blitFramebuffer(Ut,zt,Ut+At,zt+xt,Ct,Jt,Ct+At,Jt+xt,O.COLOR_BUFFER_BIT,O.NEAREST):Ri?O.copyTexSubImage3D(Et,gt,Ct,Jt,Ie+Sn,Ut,zt,At,xt):O.copyTexSubImage2D(Et,gt,Ct,Jt,Ut,zt,At,xt);pt.bindFramebuffer(O.READ_FRAMEBUFFER,null),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ri?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Et,gt,Ct,Jt,Ie,At,xt,St,xe,Je,ve.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Et,gt,Ct,Jt,Ie,ve.width,ve.height,St,xe,ve.data):O.texSubImage3D(Et,gt,Ct,Jt,Ie,At,xt,St,xe,Je,ve):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,gt,Ct,Jt,At,xt,xe,Je,ve.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,gt,Ct,Jt,ve.width,ve.height,xe,ve.data):O.texSubImage2D(O.TEXTURE_2D,gt,Ct,Jt,At,xt,xe,Je,ve);pt.pixelStorei(O.UNPACK_ROW_LENGTH,nn),pt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ue),pt.pixelStorei(O.UNPACK_SKIP_PIXELS,Ei),pt.pixelStorei(O.UNPACK_SKIP_ROWS,Ke),pt.pixelStorei(O.UNPACK_SKIP_IMAGES,vr),gt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Et),pt.unbindTexture()},this.initRenderTarget=function(A){Ot.get(A).__webglFramebuffer===void 0&&Ht.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ht.setTextureCube(A,0):A.isData3DTexture?Ht.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ht.setTexture2DArray(A,0):Ht.setTexture2D(A,0),pt.unbindTexture()},this.resetState=function(){V=0,B=0,q=null,pt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var Mg=async i=>{for(let t=0;;t++)try{let e=await fetch(i);if(e.ok)return e;throw 0}catch{if(t>3)throw new Error(`could not load ${i}`);await new Promise(e=>setTimeout(e,600*(t+1)))}},ie={uL:{value:new oe(0,0,0,0)},uSky:{value:new Xt(.16,.18,.36)},uFire:{value:new Xt(1,.585,.25)},uFog:{value:new Xt(.08,.06,.13)},uExp:{value:1.25},uTime:{value:0}},Si={transparent:!0,depthWrite:!1,blending:As,blendSrc:qn,blendDst:qn,blendSrcAlpha:qn,blendDstAlpha:qn},oi={tW:{value:null},tO:{value:null},tM:{value:null},tH:{value:null},uTurn:{value:0},uBeat:{value:0},uFan:{value:.16}},an="vec3 film(vec3 x){x*=uExp;float m=max(x.r,max(x.g,x.b));x=mix(x,vec3(m),smoothstep(.7,3.,m)*.35);x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);return pow(clamp(x,0.,1.),vec3(1./2.2));}",yo=typeof document>"u"?null:new Bi(Array.from({length:6},()=>{let i=document.createElement("canvas");return i.width=i.height=4,i}));yo&&(yo.needsUpdate=!0);var Un={inn:{tE:{value:yo},uA:{value:new k(-7,0,-15.8)},uB:{value:new k(7,5.6,-.6)},uC:{value:new k(0,1.7,-7.4)},uEnv:{value:0}},out:{tE:{value:yo},uA:{value:new k(-9,0,0)},uB:{value:new k(9,7,16)},uC:{value:new k(0,1.4,3.4)},uEnv:{value:0}}},Ql="uniform samplerCube tE;uniform vec3 uA,uB,uC;uniform float uEnv;vec3 mirror(vec3 p,vec3 R,float lod){vec3 m=max((uB-p)/R,(uA-p)/R);float t=max(0.,min(min(m.x,m.y),m.z));vec3 c=pow(textureLod(tE,p+R*t-uC,lod).rgb,vec3(2.2));float h=max(c.r,max(c.g,c.b));return c*(1.+7.*h*h*h)*uEnv;}",Sg=`attribute vec4 lit;attribute vec4 sky;attribute vec2 lm;varying vec2 vU,vM;varying vec3 vN,vP,vD;varying vec4 vL;varying float vS;uniform float uUS;
#ifdef TINT
attribute vec4 tint;varying vec3 vT;
#endif
void main(){vU=uv*uUS;vM=lm;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;vL=lit*lit*1.6;vS=sky.x*sky.x*1.1;vD=sky.yzw*2.-1.;
#ifdef TINT
vT=tint.rgb;
#endif
gl_Position=projectionMatrix*viewMatrix*w;}`,bg=`precision highp float;varying vec2 vU,vM;varying vec3 vN,vP,vD;varying vec4 vL;varying float vS;uniform sampler2D tA,tN,tC,tK,tL,tW,tO,tM,tH;uniform float uTurn,uBeat,uFan;uniform vec4 uL;uniform vec3 uSky,uFire,uFog,uTint;uniform float uLift,uUS,uExp,uBump,uShine,uTime,uSc;
#ifdef TINT
varying vec3 vT;
#endif
${an}
${Ql}
vec3 bend(vec3 n,vec2 uv,vec2 b){vec3 px=dFdx(vP),py=dFdy(vP);vec2 ux=dFdx(uv),uy=dFdy(uv);vec3 p1=cross(py,n),p2=cross(n,px),t=p1*ux.x+p2*uy.x,u=p1*ux.y+p2*uy.y;float k=inversesqrt(max(1e-20,max(dot(t,t),dot(u,u))));return normalize(n+(t*b.x+u*b.y)*k);}
void main(){vec3 n=normalize(vN),V=normalize(cameraPosition-vP),g=n;float ro=.5;
#ifdef TINT
vec3 a=pow(vT,vec3(2.2));ro=.55;
#elif defined(BRASS)
vec3 sm=texture2D(tA,vP.xy*1.7+vP.z*1.3).rgb;float wear=smoothstep(.56,.70,sm.r);vec3 a=mix(vec3(.62,.36,.12),vec3(.94,.61,.22),wear);ro=mix(.42,.17,wear);
#else
vec2 ph=vU*uSc;vec3 a=pow(texture2D(tA,ph).rgb,vec3(2.2)),m=texture2D(tN,ph).xyz;ro=clamp(m.z*uShine,.12,1.);vec2 b=(m.xy*2.-1.)*uBump;
float big=texture2D(tA,ph*.171+.37).g/max(.05,textureLod(tA,vec2(.5),9.).g);a*=uTint*mix(1.,big,.55);
#ifdef CARVE
vec3 cn=texture2D(tK,vU).xyz;float cc=texture2D(tC,vU).r;a*=(.35+2.6*cc)*mix(.35,1.,cn.z);b=b*.6;n=bend(n,vU,(cn.xy*2.-1.)*1.25);ro=mix(.85,ro,cn.z);
#endif
#ifdef PAINT
vec3 bare=a*vec3(1.05,.92,.74);vec3 w=texture2D(tC,vU).rgb;vec2 wc=vec2(-vP.z-3.4,vP.y-.46);vec3 wx=texture2D(tW,vec2(wc.x*.1,wc.y/2.4)).rgb;vec2 wdx=dFdx(wc),wdy=dFdy(wc);float drawn=0.;
if(vP.x<-6.9&&vP.y<2.86&&wc.x>0.&&wc.x<10.){float q=floor(wc.x*.4);vec2 c=vec2(wc.x-q*2.5-1.25,wc.y);w=wx;
if(q<.5){float h=texture2D(tM,(c-vec2(0.,1.11))/1.42+.5).a*step(length(c-vec2(0.,1.11)),.67);w=mix(w,vec3(.36,.10,.035),h*.93);drawn=h;}
else if(q<1.5){float h=texture2D(tH,vec2(c.x/2.5+.5,c.y/2.4)).a;w=mix(w,vec3(.95,.62,.03)*(.8+.35*w.g),min(.94,h*1.25));drawn=h;}
else if(q<2.5){vec2 d=c-vec2(0.,1.09);float s=sin(uTurn),k=cos(uTurn);mat2 r=mat2(k,s,-s,k);d=r*d;vec4 o=texture2DGradEXT(tO,vec2((d.x/1.5+.5)/3.,d.y/1.5+.5),r*wdx*vec2(1./4.5,1./1.5),r*wdy*vec2(1./4.5,1./1.5));if(length(d)<.74)w=mix(w,o.rgb,o.a);w*=1.+.35*uBeat*smoothstep(1.1,.2,length(d));}
else{vec2 d=c-vec2(0.,.76);float l=length(d),an=atan(d.x,d.y),f=an/uFan;vec2 e=l*vec2(sin(f),cos(f));if(l<1.&&abs(f)<1.95){vec4 o=texture2DGradEXT(tO,vec2((clamp(e.x/2.+.5,.002,.998)+1.)/3.,e.y/2.+.35),vec2(.0016,0.),vec2(0.,.004));w=mix(w,o.rgb*(1.+.3*uBeat),o.a);}if(abs(d.x)<.4&&d.y>-.62&&d.y<.7){vec4 o=texture2DGradEXT(tO,vec2((d.x/2.+.5+2.)/3.,d.y/2.+.35),wdx*vec2(1./6.,.5),wdy*vec2(1./6.,.5));w=mix(w,o.rgb,o.a);}w*=vec3(.95,1.06,1.4);}}
// old lime paint: uneven, a little faded, rubbed away near the floor and in patches
w=pow(w,vec3(2.2));float gy=dot(w,vec3(.3,.6,.1));w=mix(vec3(gy),w,.86);vec2 wp=vec2(vP.x+vP.z,vP.y);float t1=texture2D(tA,wp*.33).g,t2=texture2D(tA,wp*1.9+.4).g,t3=texture2D(tN,wp*.9+.2).z;float rub=smoothstep(.60,.52,t1*.62+t2*.38-.05*smoothstep(.75,.46,vP.y))*(1.-drawn);w*=mix(1.,t2/.63,.9)*(.86+.24*smoothstep(.55,.72,t1));a=mix(w*.70,bare*.62,rub*.72);b*=1.35;ro=mix(.62,.9,rub);
#endif
n=bend(n,ph,b);
#endif
vec4 l=vL;if(vM.x>0.){vec2 q=texture2D(tL,vM).rg;q=pow(q*q*1.6,vec2(1.45))*1.52;
#ifdef FRONT
l.xy=q;
#else
l.zw=q;
#endif
}
l*=uL*uLift;l.w*=.9+.1*sin(uTime*9.+vP.x*2.)*sin(uTime*13.7);float I=l.x+l.y+l.z+l.w;vec3 D=normalize(vD+n*.001);float f=clamp((dot(n,D)+.35)/(max(0.,dot(g,D))+.35),.08,2.1);
// deeper light is redder, as with real flames
vec3 fire=uFire*I*mix(vec3(1.,.80,.60),vec3(1.),smoothstep(0.,.35,I));float nv=max(.001,dot(n,V));vec3 H=normalize(D+V);float r2=ro*ro,nh=max(0.,dot(n,H)),dd=nh*nh*(r2*r2-1.)+1.,ggx=min(24.,r2*r2/(3.1416*dd*dd)),fr=pow(1.-nv,5.);
#ifdef BRASS
vec3 R=reflect(-V,n),F0=a+(1.-a)*fr;float oc=clamp(I*2.2+vS*.5,.16,1.);vec3 c=F0*(mirror(vP,R,ro*7.)*1.5*oc+fire*(.14+ggx*.30*max(0.,dot(n,D)))+uSky*vS*(.35+.5*max(0.,R.y))*1.2);
#else
float F0=.04+.96*fr*(1.-ro*.75);vec3 c=a*(uSky*vS*(.75+.35*n.y)*1.7+fire*f)+fire*ggx*F0*max(0.,dot(n,D))*.9;
#ifdef GLOSS
c+=mirror(vP,reflect(-V,n),1.5+ro*5.)*F0*clamp(I*3.+vS*.3,.12,1.)*1.6;
#else
c+=uSky*vS*fr*.08;
#endif
#endif
float d=length(cameraPosition-vP);c=mix(c,uFog,1.-exp(-pow(d*.016,1.6)));gl_FragColor=vec4(film(c),1.);}`,wg={wood:["wood",1,1.2,.78,[.62,.5,.42]],carve:["wood",.75,1,.75,[.8,.6,.48]],stone:["floor",1,1.5,1.05,[.62,.64,.68]],floor:["floor",1,1.35,.72,[.95,.88,.8]],plaster:["plaster",1,1.3,1,[1.35,1.12,.8]],paint:["plaster",1.2,1,1,[1.5,1.4,1.2]],roof:["roof",1,1.6,1,[.8,.72,.68]]};function Tg(i){let t=i.index.array,e=i.attributes.position.array;if(t.length<9e3)return[i];let n=new Map;for(let s=0;s<t.length;s+=3){let r=t[s]*3,a=t[s+1]*3,o=t[s+2]*3,c=(e[r]+e[a]+e[o])/3,l=(e[r+1]+e[a+1]+e[o+1])/3,h=(e[r+2]+e[a+2]+e[o+2])/3,p=`${c<-3?0:c>3?2:1}${l>3.15?1:0}${h>-3.4?0:h>-8.4?1:2}`,u=n.get(p);u||n.set(p,u=[]),u.push(t[s],t[s+1],t[s+2])}return[...n.values()].map(s=>{let r=new Ae;for(let[c,l]of Object.entries(i.attributes))r.setAttribute(c,l);r.setIndex(new ne(new t.constructor(s),1));let a=new xn,o=new k;for(let c of s)a.expandByPoint(o.fromArray(e,c*3));return r.boundingBox=a,r.boundingSphere=a.getBoundingSphere(new Rn),r})}async function uu(i,t){for(let e=0;;e++)try{let n=await Mg(i),s=+n.headers.get("content-length")||2e6,r=0,a=new TransformStream({transform(c,l){r+=c.length,t(Math.min(1,r/s)),l.enqueue(c)}}),o=n.body.pipeThrough(a);return await new Response(n.headers.get("content-encoding")==="gzip"?o:o.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch(n){if(e>1)throw n;await new Promise(s=>setTimeout(s,800))}}var du=()=>new Promise(i=>{requestAnimationFrame(()=>i()),setTimeout(i,80)});async function fu(i,t){let e=new ki,n=Math.min(8,i.capabilities.getMaxAnisotropy()),s=document.createElement("canvas");s.width=s.height=2;let r=0,a=9,o=()=>t(Math.min(1,++r/a)),c=(C,v)=>(C.wrapS=C.wrapT=ps,C.anisotropy=n,v==="light"&&(C.generateMipmaps=!1,C.minFilter=Re,C.anisotropy=1),(v==="light"||v==="walls"||v==="over")&&(C.wrapS=C.wrapT=mn),C),l=(C,v)=>new Promise(M=>e.load(`tex/${v}.webp`,P=>{C.dispose(),C.source=P.source,C.needsUpdate=!0,M(C)},void 0,()=>M(null))),h={};for(let C of["floor","floor-n","plaster","wood","wood-n","carve","carve-n","light","plaster-n","paint","roof","roof-n","walls","over"])h[C]=c(new Ve(s),C);let p=Object.keys(h).slice(0,8),u=Object.keys(h).slice(8),g={};for(let C of["floor","plaster","wood","roof","carve","paint"])g[C]=[h[C],h[`${C}-n`]??null];oi.tW.value=h.walls,oi.tO.value=h.over;let x=C=>{let v=new Uint32Array(C,0,1)[0];return{head:JSON.parse(new TextDecoder().decode(new Uint8Array(C,4,v))),at(M,[P,L],F){if(!F)return new M(C,4+v+P,L);let U=M.BYTES_PER_ELEMENT,V=new Uint8Array(C,4+v+P,L*U),B=new Uint8Array(L*U),q=new M(B.buffer);for(let z=0;z<U;z++)for(let Y=0,J=z*L;Y<L;Y++)B[Y*U+z]=V[J+Y];for(let z=F;z<L;z++)q[z]+=q[z-F];return q}}},[S]=await Promise.all([uu("wada-1.gz",()=>{}).then(C=>(o(),C)),...p.map(C=>l(h[C],C).then(o))]),{head:f,at:m}=x(S),_=new Oe,R={};for(let C of f.parts)_.add(R[C]=new Oe);let T=(C,v)=>{let M=new Ae,P=(B,q,z,Y=z)=>M.setAttribute(B,q);M.setAttribute("position",new ne(new Float32Array(v(Int16Array,C.P,3)).map(B=>B/1500),3)),M.setAttribute("normal",new ne(v(Int8Array,C.N,4),4,!0)),M.setAttribute("uv",new ne(v(Int16Array,C.U,2),2)),M.setAttribute("lit",new ne(v(Uint8Array,C.E,4),4,!0)),M.setAttribute("sky",new ne(v(Uint8Array,C.S,4),4,!0)),C.M&&M.setAttribute("lm",new ne(v(Uint16Array,C.M,2),2,!0)),C.C&&M.setAttribute("tint",new ne(v(Uint8Array,C.C),4,!0)),M.setIndex(new ne(v(C.wide?Uint32Array:Uint16Array,C.I,3),1));let L=wg[C.mat],F=C.part==="front"||C.part==="stand",U={brass:{BRASS:1},plain:{TINT:1},paint:{PAINT:1},carve:{CARVE:1}}[C.mat]??{},V=C.part==="glow"?Ag():new ce({vertexShader:Sg,fragmentShader:bg,defines:{...U,...F?{FRONT:1}:{},...C.mat==="floor"||C.mat==="wood"||C.mat==="carve"?{GLOSS:1}:{}},uniforms:{...ie,uLift:{value:C.mat==="brass"&&C.part in{frame:1,chain:1,shutL:1,shutR:1}?1.7:{frame:4.2,shutL:4.2,shutR:4.2,stand:3.2}[C.part]??1},...C.mat==="paint"?oi:{},...F?Un.out:Un.inn,tL:{value:h.light},uUS:{value:C.us},uSc:{value:L?.[1]??1},uBump:{value:L?.[2]??0},uShine:{value:L?.[3]??1},uTint:{value:new k(...L?.[4]??[1,1,1])},tA:{value:g[L?.[0]??"plaster"][0]},tN:{value:g[L?.[0]??"plaster"][1]},tC:{value:g[C.mat==="paint"?"paint":"carve"][0]},tK:{value:g.carve[1]}}});for(let B of C.part==="wada"||C.part==="glow"?Tg(M):[M]){let q=new _e(B,V);B===M&&(q.frustumCulled=!1),R[C.part].add(q)}};for(let C of f.meshes)T(C,m);R.doorL.position.set(...f.hinge.L),R.doorR.position.set(...f.hinge.R);for(let[C,v]of Object.entries(f.pivot))R[C].position.set(...v);let w=m(Uint8Array,f.probes),y=f.grid;return{root:_,parts:R,head:f,probe:(C,v,M)=>{let P=[C,v,M].map((U,V)=>Math.max(0,Math.min(y.n[V]-1.001,(U-y.o[V])/y.s))),L=P.map(Math.floor),F=[0,0,0,0,0];for(let U=0;U<8;U++){let V=1,B=L.map((z,Y)=>{let J=U>>Y&1,lt=P[Y]-z;return V*=J?lt:1-lt,z+J}),q=((B[2]*y.n[1]+B[1])*y.n[0]+B[0])*5;for(let z=0;z<5;z++)F[z]+=V*(w[q+z]/255)**2*f.SC[z]}return F},maps:g,more:async()=>{let C=Promise.all(u.map(M=>l(h[M],M))),v=x(await uu("wada-2.gz",()=>{}));for(let M of v.head.meshes)await du(),T(M,v.at);for(let M of await C)M&&(await du(),i.initTexture(M))}}}var Ag=()=>new ce({uniforms:ie,vertexShader:"varying vec3 vP,vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normal;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;varying vec3 vP,vN;uniform vec4 uL;uniform float uExp;${an}void main(){float on=vP.z>-.4?uL.y:vP.z<-9.?max(uL.w,0.):uL.z;if(vP.z<-9.&&(abs(vP.x)>1.5||vP.z<-12.))on=uL.z;float f=.5+.5*max(0.,dot(normalize(vN),normalize(cameraPosition-vP)));gl_FragColor=vec4(film(mix(vec3(.05,.045,.06),vec3(2.6,1.35,.45)*f,clamp(on,0.,1.))),1.);}`});function pu(){let i=new _e(new js(180,48,32),new ce({side:$e,depthWrite:!1,uniforms:{...ie,uNight:{value:0}},vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision highp float;varying vec3 vD;uniform float uExp,uNight,uTime;${an}
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float ns(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 d=normalize(vD);float y=d.y;vec3 dusk=mix(vec3(.95,.36,.12),vec3(.42,.13,.20),smoothstep(-.02,.16,y));dusk=mix(dusk,vec3(.060,.062,.150),smoothstep(.08,.40,y));dusk=mix(dusk,vec3(.02,.028,.09),smoothstep(.35,.9,y));vec3 night=mix(vec3(.05,.035,.09),vec3(.006,.009,.032),smoothstep(-.05,.5,y));vec2 c=d.xz/(max(.05,y)+.12);float cl=ns(c*1.3+3.)*.6+ns(c*3.1)*.3+ns(c*7.)*.1;dusk+=vec3(.5,.18,.12)*smoothstep(.5,.85,cl)*smoothstep(.0,.2,y)*(1.-smoothstep(.2,.7,y))*.35;vec3 col=mix(dusk,night,uNight);
vec3 q=d*95.;vec2 sp=vec2(atan(d.z,d.x)*60.,asin(y)*70.),id=floor(sp);float r=h(id);vec2 o=fract(sp)-.5-(vec2(h(id+7.),h(id+13.))-.5)*.7;col+=vec3(1.,.93,.8)*step(.9,r)*smoothstep(.09,.0,length(o))*(.35+.65*sin(uTime*(1.+r*3.)+r*90.)*.5+.3)*smoothstep(.12,.5,y)*mix(.25,1.,uNight)*(r-.9)*12.;gl_FragColor=vec4(film(col*.62),1.);}`}));return i.frustumCulled=!1,i.renderOrder=1,i}function mu(i,t,e){let n=new Oe,s=new Oe,r=i.frame.position.clone(),a={L:i.shutL.position.clone().sub(r),R:i.shutR.position.clone().sub(r)},o={a:0,v:0,b:0,w:0,open:0,t:0};for(let _ of["frame","chain","shutL","shutR"]){s.add(i[_]),i[_].position.set(0,0,0);for(let R of i[_].children)R.frustumCulled=!1}i.shutL.position.copy(a.L),i.shutR.position.copy(a.R),i.stand.position.set(0,-r.y,0),i.stand.visible=!1,s.add(t),n.add(s,i.stand),n.position.copy(r);let c={...ie,...Un.inn,tP:{value:null},tD:{value:null},uWho:{value:0},uGlow:{value:0},uAsp:{value:new Wt(1,1)}},l=1.06,h=1.19,p=new _e(new vn(l,h).translate(0,h/2-.02,-.052),new ce({uniforms:c,vertexShader:"varying vec2 vU;varying vec3 vP,vN,vX,vY;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;mat3 m=mat3(modelMatrix);vN=normalize(m[2]);vX=normalize(m[0]);vY=normalize(m[1]);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;varying vec2 vU;varying vec3 vP,vN,vX,vY;uniform sampler2D tP,tD;uniform float uWho,uGlow,uTime,uExp;uniform vec2 uAsp;uniform vec3 uFire;${an}${Ql}
void main(){vec3 V=normalize(cameraPosition-vP);vec2 q=(vU-.5)*uAsp*.93+.5,e=vec2(dot(V,vX),dot(V,vY))/max(.35,dot(V,vN));vec2 dv=texture2D(tD,q).rg;float d=uWho<.5?dv.r:dv.g;q+=e*vec2(.055,.03)*(d-.45);d=uWho<.5?texture2D(tD,q).r:texture2D(tD,q).g;
vec3 c=pow(texture2D(tP,q).rgb,vec3(2.2));float fl=.97+.03*sin(uTime*9.)*sin(uTime*5.3);vec2 k=vec2((vU.x-.5)*1.06,vU.y*1.19-.02);float rim=smoothstep(.50,.40,abs(k.x))*smoothstep(1.13,.98,k.y+k.x*k.x*1.1)*smoothstep(-.02,.09,k.y);
c*=mix(vec3(1.04,.94,.82),vec3(1.),.35)*fl*mix(.30,1.,rim)*uGlow;c+=c*uFire*.12*d;
vec3 R=reflect(-V,vN);float fr=.035+.6*pow(1.-max(0.,dot(V,vN)),5.);c+=mirror(vP,R,.6)*fr*.8;float sw=smoothstep(.09,0.,abs(fract(uTime*.11)*3.2-1.-vU.x-vU.y*.45))*.05;c+=vec3(1.,.9,.75)*sw*uGlow;gl_FragColor=vec4(pow(clamp(c/(1.+max(0.,max(c.r,max(c.g,c.b))-.85)),0.,1.),vec3(1./2.2)),1.);}`}));p.frustumCulled=!1,s.add(p);let u=new ki,g=_=>new Promise(R=>u.load(`tex/${_}.webp`,T=>{T.anisotropy=e,R(T)},void 0,()=>R(null))),x=[],S=_=>g("pair2").then(R=>{R&&_.initTexture(R),x[1]=R}),f=_=>Promise.all([g("pair1"),g("depth")]).then(([R,T])=>{R&&_.initTexture(R),x[0]=R,c.tP.value=R,c.tD.value=T}),m=_=>_*_*(3-2*_);return{group:n,first:f,later:S,u:c,st:o,photo:p,parts:i,home:r,show(_){if(o.i===_||!x[_])return;o.i=_,c.tP.value=x[_],c.uWho.value=_;let R=x[_].image,T=R.width/R.height/(l/h);c.uAsp.value.set(T>1?1/T:1,T>1?1:T),i.stand.visible=_===1,i.chain.visible=_===0,o.open=o.a=o.b=o.v=o.w=0},push(_){o.v+=_},tick(_,R,T){o.open+=(Math.max(0,Math.min(1,R))-o.open)*(1-Math.exp(-_*(R?1.5:4)));let w=m(Math.min(1,o.open*1.02));i.shutL.rotation.y=-1.98*w,i.shutR.rotation.y=1.98*w,c.uGlow.value=.06+1*m(Math.max(0,Math.min(1,o.open*1.6-.25))),o.i===0&&(o.v+=(-o.a*5.2-o.v*.55)*_+(T?0:Math.sin(ie.uTime.value*.9)*.0012),o.a+=o.v*_,o.w+=(-o.b*7-o.w*.6)*_+(T?0:Math.sin(ie.uTime.value*.63+1)*.0011),o.b+=o.w*_),s.rotation.set(o.b*.5,o.a,0)}}}function gu(i){let t=0,e=0,n,s,r,a=new bs(-1,1,1,-1,0,1),o=new Fi,c=new _e(new vn(2,2));c.frustumCulled=!1,o.add(c);let l="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",h=(R,T,w={})=>new ce({vertexShader:l,fragmentShader:"precision highp float;varying vec2 u;"+R,uniforms:T,depthTest:!1,depthWrite:!1,...w}),p=()=>({value:null}),u=()=>({value:new Wt}),g=h("uniform sampler2D t;uniform vec2 p;void main(){vec3 s=vec3(0.);for(int y=0;y<2;y++)for(int x=0;x<2;x++){vec3 c=texture2D(t,u+(vec2(float(x),float(y))-.5)*p*2.).rgb;c*=c;float l=max(c.r,max(c.g,c.b));s+=c*smoothstep(.55,1.,l);}gl_FragColor=vec4(s*.25,1.);}",{t:p(),p:u()}),x=h("uniform sampler2D t;uniform vec2 p;void main(){vec3 s=texture2D(t,u).rgb*.2;s+=(texture2D(t,u+p*1.4).rgb+texture2D(t,u-p*1.4).rgb)*.18;s+=(texture2D(t,u+p*3.3).rgb+texture2D(t,u-p*3.3).rgb)*.12;s+=(texture2D(t,u+p*5.3).rgb+texture2D(t,u-p*5.3).rgb)*.07;s+=(texture2D(t,u+p*8.).rgb+texture2D(t,u-p*8.).rgb)*.03;gl_FragColor=vec4(s,1.);}",{t:p(),p:u()}),S={t:p(),k:{value:0},a:{value:1}},f=h("uniform sampler2D t;uniform float k,a;float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}void main(){vec3 b=texture2D(t,u).rgb;vec2 c=(u-.5)*vec2(min(1.,a),min(1.,1./a))*2.;float v=1.-.34*smoothstep(.35,1.5,dot(c,c)*1.15),g=(h(gl_FragCoord.xy+k)-.5)*.022;gl_FragColor=vec4(b*vec3(1.,.74,.48)*.5+g,v);}",S,{transparent:!0,blending:As,blendSrc:qn,blendDst:sr,blendSrcAlpha:Aa,blendDstAlpha:qn}),m=(R,T)=>{c.material=R,i.setRenderTarget(T),i.render(o,a)},_=new Wt;return{mats:[g,x,f],draw(R){if(i.getDrawingBufferSize(_),_.x!==t||_.y!==e){t=_.x,e=_.y,n?.dispose(),s?.dispose(),r?.dispose(),n=new Js(t,e),n.minFilter=n.magFilter=Re;let w={depthBuffer:!1,generateMipmaps:!1},y=5;s=new tn(Math.ceil(t/y),Math.ceil(e/y),w),r=new tn(Math.ceil(t/y),Math.ceil(e/y),w)}i.copyFramebufferToTexture(n);let T=i.autoClear;i.autoClear=!1,g.uniforms.t.value=n,g.uniforms.p.value.set(1/t,1/e),m(g,s),x.uniforms.t.value=s.texture,x.uniforms.p.value.set(1/s.width,0),m(x,r),x.uniforms.t.value=r.texture,x.uniforms.p.value.set(0,1/s.height),m(x,s),x.uniforms.t.value=s.texture,x.uniforms.p.value.set(2.2/s.width,0),m(x,r),x.uniforms.t.value=r.texture,x.uniforms.p.value.set(0,2.2/s.height),m(x,s),S.t.value=s.texture,S.k.value=(R*61|0)%97,S.a.value=t/e,m(f,null),i.autoClear=T}}}function xu(i){let n=new Float32Array(672),s=new Float32Array(448),r=new Float32Array(896);for(let l=0;l<224;l++){let h=l<40,p=l>=190,u=p?[0,.55+(l-190)/34*2.3,-11.5]:h?[(Math.random()-.5)*5,.2+Math.random()*3,.6+Math.random()*4]:[(Math.random()-.5)*11,.3+Math.random()*3.2,-3.6-Math.random()*9];n.set(u,l*3),s.set([Math.random(),p?1+(l-190)/34:0],l*2),r.set(i(...u).slice(0,4),l*4)}let a=new Ae;a.setAttribute("position",new ne(n,3)),a.setAttribute("s",new ne(s,2)),a.setAttribute("l",new ne(r,4));let o={...ie,uPx:{value:900}},c=new Wn(a,new ce({...Si,uniforms:o,vertexShader:"attribute vec2 s;attribute vec4 l;uniform vec4 uL;uniform float uTime,uPx;varying float vA,vS;void main(){vec3 p=position;float t=uTime*(.05+s.x*.05)+s.x*40.;vS=step(.5,s.y);float r=.018;if(vS<.5){p+=vec3(sin(t*2.1)*.5,sin(t*1.3+s.x*9.)*.35,cos(t*1.7)*.5);vA=min(1.,dot(l,uL)*2.2+.02)*(.35+.65*sin(uTime*.8+s.x*60.)*sin(uTime*.8+s.x*60.));r=.007+.008*fract(s.x*7.);}else{float h=fract(s.y-1.+uTime*.09);p.y=.6+h*2.4;p.x+=sin(h*7.+uTime*.7)*.16*h+(s.x-.5)*.1*h;p.z+=cos(h*5.+uTime*.5)*.1*h;vA=uL.w*sin(3.14*h)*.16;r=.05+h*.34;}vec4 v=viewMatrix*vec4(p,1.);gl_PointSize=min(160.,uPx*r*2./max(.4,-v.z));gl_Position=projectionMatrix*v;if(-v.z<.5)vA=0.;}",fragmentShader:"precision highp float;varying float vA,vS;void main(){float d=length(gl_PointCoord-.5)*2.,a=pow(max(0.,1.-d),mix(1.6,2.,vS))*vA;vec3 c=mix(vec3(1.,.72,.38)*.75,vec3(.5,.36,.26)*.6,vS)*a;gl_FragColor=vec4(c,min(1.,c.r));}"}));return c.frustumCulled=!1,c.renderOrder=5.5,{mesh:c,u:o}}var vu=11,Be=()=>(vu=vu*16807%2147483647)/2147483647,jl=Array.from({length:48},()=>new k),Ls=[];function _u(i,t){let e=[],n=[],s=[],r=[];for(let[o,c,l,h,p]of i)for(let u=0;u<o;u++){let g=(u+Be()*.5+c%.37)/o*6.2832,x=e.length/3,S=c+(Be()-.5)*.16;for(let f=0;f<=t;f++){let m=f/t,_=l*(.3+.7*m),R=S+p*m*m,T=h*(f===0?.35:1)*(1+.15*m);for(let w of[-1,1]){let y=g+w*T/Math.max(.25,Math.cos(R)),d=m===1?1-.1*Math.abs(w)*Be():1;e.push(Math.cos(y)*Math.cos(R)*_*d,Math.sin(R)*_*d,Math.sin(y)*Math.cos(R)*_*d),n.push(Math.cos(g)*Math.cos(R),Math.sin(R)+.3,Math.sin(g)*Math.cos(R)),s.push(m)}}for(let f=0;f<t;f++){let m=x+f*2;r.push(m,m+1,m+2,m+1,m+3,m+2)}}let a=new Xn;return a.setAttribute("position",new me(e,3)),a.setAttribute("normal",new me(n,3)),a.setAttribute("h",new me(s,1)),a.setIndex(r),a}var Eg=()=>_u([[9,-.75,.95,.3,.25],[11,-.3,1,.27,.2],[12,.1,1.02,.25,.2],[11,.5,1,.24,.2],[8,.9,.96,.24,.2],[5,1.25,.9,.2,.1]],2),Rg=()=>_u([[7,-.6,.95,.42,.2],[8,0,1,.4,.2],[7,.6,1,.36,.2],[3,1.2,.95,.3,.1]],1),Cg=()=>{let i=new Xn,t=[],e=[],n=[],s=[];for(let r=0;r<=5;r++){let a=r/5,o=Math.sin(Math.PI*a**.75)*.24;for(let c of[-1,1])t.push(c*o,-a*2.2,.08*Math.abs(c)+.25*a*a),e.push(c*.35,.1,1),n.push(.75+.25*a);if(r<5){let c=r*2;s.push(c,c+1,c+2,c+1,c+3,c+2)}}return i.setAttribute("position",new me(t,3)),i.setAttribute("normal",new me(e,3)),i.setAttribute("h",new me(n,1)),i.setIndex(s),i},Pg=`attribute vec3 iP,iC;attribute vec4 iA,iL;attribute float iK,h;uniform vec3 uSway[48];uniform float uTime;varying vec3 vN,vC,vW;varying vec4 vL;varying float vK;
void main(){float a=iA.y*6.283,b=(iA.y*17.3-floor(iA.y*17.3)-.5)*UP;mat3 R=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a));mat3 Q=mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b));vec3 p=R*Q*(position*iA.x),w=(modelMatrix*vec4(iP+p,1.)).xyz;float t=iA.w;int id=int(iA.z);if(id>=0){vec3 s=uSway[id];w.x+=s.x*t*t;w.z+=s.y*t*t;w.y+=dot(s.xy,s.xy)*t*t*.3;}w.x+=sin(uTime*1.1+iP.x*1.7+iP.z)*.014*t;w.z+=cos(uTime*.9+iP.x+iP.z*2.)*.012*t;
vN=R*Q*normal;vC=iC*mix(vec3(.16,.07,.04),vec3(1.08),h*h*.6+h*.4);vL=iL;vK=iK;vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,Ig=`precision highp float;varying vec3 vN,vC,vW;varying vec4 vL;varying float vK;uniform vec4 uL;uniform vec3 uSky,uFire,uFog;uniform float uExp;${an}void main(){vec3 n=normalize(vN),V=normalize(cameraPosition-vW);float I=dot(vL,uL),f=.62+.38*dot(n,V)+.22*n.y;vec3 c=vC*(uSky*vK*2.4+mix(uFire,vec3(1.,.8,.55),.3)*I*2.2*f)+vC*vC*uFire*I*pow(1.-abs(dot(n,V)),2.)*.9;float d=length(cameraPosition-vW);c=mix(c,uFog,1.-exp(-pow(d*.016,1.6)));gl_FragColor=vec4(film(c),1.);}`,Lg={o:[.92,.23,.012],y:[.98,.52,.02],w:[.95,.9,.78],g:[.07,.17,.035],r:[.5,.015,.03]};function yu(i){let t={gate:[],court:[],mandap:[],leafA:[],leafB:[],frame:[]},e=(v,M,P,L,F=-1,U=0)=>t[v].push([M,P,L,F,U]),n=(v,M)=>v==="rose"?M%6===5?"r":"w":v==="red"?M%10<5?"r":"o":v==="leaf"?M%3?"w":"y":v==="mogra"?M%9===8?"o":"w":v==="mix"?M%14<7?"o":"y":v==="y"?"y":"o",s=v=>v==="w"?.02:.036,r=(v,M,P,L,F,U,V)=>{let B=-1;V&&Ls.length<48&&(B=Ls.length,Ls.push({x:M,y:P,z:L,len:F,vx:0,vy:0,k:v}));let q=0,z=0;for(;q<F;){let Y=n(U,z++),J=s(Y)*(.92+Be()*.16);e(v,[M+(Be()-.5)*.006,P-q,L+(Be()-.5)*.006],J,Y,B,q/F),q+=J*1.32}e(v,[M,P-F-.02,L],.052,U==="mogra"?"o":"r",B,1)},a=(v,M,P,L,F=.25)=>{let U=0,V=0;for(;U<P;){let B=n(L,V++),q=s(B)*(.92+Be()*.16),z=U/P;e(v,M(z),q,B,-1,F*Math.sin(Math.PI*z)),U+=q*1.36}},o=(v,M,P,L,F)=>{let U=Math.hypot(P[0]-M[0],P[2]-M[2],P[1]-M[1]);a(v,V=>[M[0]+(P[0]-M[0])*V,M[1]+(P[1]-M[1])*V-L*4*V*(1-V),M[2]+(P[2]-M[2])*V],U+2.4*L*L/U,F)},c=(v,M,P,L,F,U=0)=>{for(let V=0;V<L;V++){let B=(V+.5)/L;e(v,[M[0]+(P[0]-M[0])*B,M[1]+(P[1]-M[1])*B-U*4*B*(1-B),M[2]+(P[2]-M[2])*B],F,"g",-1,.5)}};o("gate",[-1.72,3.72,.2],[0,3.86,.2],.2,"o"),o("gate",[0,3.86,.2],[1.72,3.72,.2],.2,"o"),o("gate",[-1.72,3.7,.2],[0,3.84,.2],.42,"mogra"),o("gate",[0,3.84,.2],[1.72,3.7,.2],.42,"mogra"),c("leafA",[-1.7,3.78,.16],[1.7,3.78,.16],27,.085);for(let v of[-1,1])for(let[M,P,L]of[[1.74,2.3,"mix"],[1.88,1.9,"mogra"],[1.6,.8,"mogra"]])r("gate",v*M,3.68,.21,P,L,!0);for(let v=0;v<3;v++){let M=1.8333333333333333,P=-2.75+v*M;o("gate",[P,6.72,.64],[P+M,6.72,.64],.26,"mix")}for(let v=0;v<4;v++)r("gate",-2.75+v*5.5/3,6.7,.66,.9,"mogra",!1);o("gate",[-2.75,5.12,.7],[0,5.12,.7],.3,"o"),o("gate",[0,5.12,.7],[2.75,5.12,.7],.3,"o");let l=4.42,h=2.98,p=-3.58,u=-13.22;for(let v=0;v<4;v++)for(let M of[-1,1]){let P=-3.4-v*2.5;o("court",[M*l,h,P],[M*l,h,P-2.5],.3,v%2?"mix":"o")}for(let v of[p,u])for(let[M,P]of[[-4.6,-1.7],[-1.7,1.7],[1.7,4.6]])(v===u||M!==-1.7)&&o("court",[M,h,v],[P,h,v],.34,"o");for(let v=1;v<4;v++)for(let M of[-1,1]){let P=-3.4-v*2.5;for(let L of[-.13,.13])r("court",M*l,h,P+L,L>0?1.35:1.7,L>0?"mogra":"mix",!0)}for(let v of[-1.7,1.7])for(let M of[-.12,.12])r("court",v+M,h,u,1.5,M>0?"mogra":"mix",!0);for(let v of[-1.62,1.62])r("court",v,h+.1,p,1.9,"mix",!0);let g=[0,5,-8];for(let v=0;v<14;v++){let M=(v+.5)/14*6.2832,P=Math.cos(M),L=Math.sin(M),F=Math.min(4/Math.abs(P),4.35/Math.abs(L));o("court",g,[g[0]+P*F,5.5,-8.4+L*F],.62,v%2?"mix":"mogra")}for(let v=0;v<9;v++){let M=v/9*6.2832;r("court",Math.cos(M)*.16,5,-8+Math.sin(M)*.16,.45+.12*(v%3),v%2?"mogra":"o",!1)}let x=-6.86,S=(v,M,P,L,F,U)=>{for(let V=0;V<M;V++){let B=V/(M-1)*2-1;r("mandap",x,L,v+B*P,F(Math.abs(B),V),U[V%U.length],!1)}};S(-7.15,25,1.12,2.74,(v,M)=>.18+1.25*v**6+.06*(M%2),["y","o","y","mix"]),S(-12.15,25,1.12,2.74,(v,M)=>.14+1.05*v**8+.07*(M%2),["rose","mogra","rose"]),S(-4.65,9,1.12,2.74,v=>.16+.75*v**8,["leaf","mogra"]);for(let v=0;v<3;v++)if(c("leafB",[x+.02,2.75-v*.05,-5.8],[x+.02,2.75-v*.05,-3.5],17,.07,.04+v*.03),v<2)for(let M of[0,1])o("mandap",[x,2.74,-9.65-1.12+M*1.12],[x,2.74,-9.65+M*1.12],.1+v*.1,["red","mogra"][v]);for(let v of[-10.77,-8.53])r("mandap",x+.03,2.72,v,1,"red",!1);let f=-9.8,m=-11.95;for(let[v,M]of[[-1.38,0],[0,1.38]])o("mandap",[v,2.92,f],[M,2.92,f],.2,"o"),o("mandap",[v,2.9,f],[M,2.9,f],.36,"mogra");for(let v of[-1.38,1.38])a("mandap",M=>[v+Math.cos(M*40)*.15,.75+M*1.95,-9.95+Math.sin(M*40)*.15],5.2,"mix",0),r("mandap",v*.93,2.9,f+.02,.95,"mogra",!0),r("mandap",v*.86,2.9,f+.02,.6,"mix",!0),o("mandap",[v,2.98,f],[v,2.98,m],.24,"o");for(let v=0;v<23;v++){let M=-1.26+v*2.52/22;r("mandap",M,2.84,m+.06,1.3+.62*Math.abs(Math.cos(v/22*Math.PI))+.1*(v%2),["mogra","o","mogra","y"][v%4],!1)}c("leafB",[-1.4,3,f+.03],[1.4,3,f+.03],24,.075);for(let v=0;v<4;v++)for(let M of[-1,1])c("leafB",[M*l,h+.05,-3.5-v*2.5],[M*l,h+.05,-5.8-v*2.5],13,.07,0);for(let[v,M,P,L,F]of[[-4.6-1.05*1,-7.45,9,.12,.8],[-5.65,-7,6,.09,.8],[-5.6,-12,8,.1,.84],[-5.75,-4.95,6,.08,.8]])for(let U=0;U<P;U++){let V=U*2.4,B=L*Math.sqrt(U/P);e("mandap",[v+Math.cos(V)*B,F+.03*Be(),M+Math.sin(V)*B],.034,U%3?"o":"y")}for(let[v,M]of[[-.8,0],[0,.8]])o("frame",[v,1.44,.2],[M,1.44,.2],.075,"o"),o("frame",[v,1.42,.2],[M,1.42,.2],.15,"mogra");for(let v of[-1,1])r("frame",v*.8,1.42,.2,.62,"mix",!1),r("frame",v*.86,1.42,.19,.42,"mogra",!1);for(let v=0;v<26;v++){let M=v%2?1:-1;e("frame",[M*(.3+.42*Be()),.028+.03*Be(),.07+.06*Be()],.034,v%3?"o":v%2?"y":"r")}let _=new Oe,R={},T=Eg(),w=Rg(),y=(()=>{let v=new zi(.86,0),M=v.attributes.position.count;return v.setAttribute("h",new ne(new Float32Array(M).fill(.72),1)),v.setIndex([...Array(M).keys()]),v.setAttribute("normal",v.attributes.position),v})(),d=Cg(),E=[0,1].map(v=>new ce({vertexShader:Pg,fragmentShader:Ig,side:rn,defines:{UP:v?".4":"3."},uniforms:{...ie,uSway:{value:jl}}})),C=[];for(let[v,M]of Object.entries(t)){let P=v[0]==="l",L=new Map;R[v]=new Oe,_.add(R[v]);for(let F of M){let U=F[0],V=`${U[0]<-3?0:U[0]>3?2:1}${U[1]>4.2?1:0}${v==="gate"?0:Math.floor(-U[2]/(v==="mandap"?2.5:4.2))}`;L.has(V)?L.get(V).push(F):L.set(V,[F])}for(let F of L.values()){let U=F.length,V=new Float32Array(U*3),B=new Float32Array(U*4),q=new Float32Array(U*3),z=new Float32Array(U*4),Y=new Float32Array(U),J=new xn,lt=new k;F.forEach(([ft,bt,ct,Nt,he],Pt)=>{V.set(ft,Pt*3),J.expandByPoint(lt.set(...ft)),B.set([bt,P?(ft[0]<-4?.25:ft[0]>4?.75:0)+(Be()-.5)*.05:Be(),Nt,he],Pt*4);let re=.85+Be()*.3;q.set(Lg[ct].map(rt=>rt*re),Pt*3);let de=v==="frame"?i(ft[0],ft[1]+.9,ft[2]-6.4):i(ft[0],ft[1],ft[2]+.12);z.set(de.slice(0,4),Pt*4),Y[Pt]=de[4]});let wt=[["iP",V,3],["iA",B,4],["iC",q,3],["iL",z,4],["iK",Y,1]].map(([ft,bt,ct])=>[ft,new Cn(bt,ct)]),$=J.getBoundingSphere(new Rn);$.radius+=.35;let ut=ft=>{let bt=new Xn;bt.setIndex(ft.index);for(let Nt of["position","normal","h"])bt.setAttribute(Nt,ft.attributes[Nt]);for(let[Nt,he]of wt)bt.setAttribute(Nt,he);bt.instanceCount=U,bt.boundingSphere=$;let ct=new _e(bt,E[+P]);return R[v].add(ct),ct};P?ut(d):v==="frame"?ut(T).frustumCulled=!1:C.push({hi:ut(T),lo:ut(w),dot:ut(y),sp:$})}}return{group:_,sets:R,lod(v,M){for(let P of C){let L=P.sp.center.distanceTo(v)-P.sp.radius*.6;P.hi.visible=L<M,P.lo.visible=L>=M&&L<M*2.4,P.dot.visible=L>=M*2.4}}}}var Ds={value:0};function Mu(i){let t=[];i.diyas.forEach(([h,p,u,g],x)=>t.push([h,p-.012,u,.055,g,x*.37%.8])),i.samai.forEach(([h,p,u,g],x)=>t.push([h,p-.006,u,.085,3,g<0?x:x+1])),t.push([0,.52,-11.52,.34,2,.1],[-.07,.5,-11.48,.24,2,.2],[.08,.5,-11.5,.25,2,.15]);let e="float lvl=iF.y<.5?uL.y:iF.y<1.5?uL.z:iF.y<2.5?uL.w:uWick;float on=iF.y<2.5?smoothstep(iF.z,iF.z+.2,lvl):smoothstep(iF.z,iF.z+.6,lvl);",n=()=>{let h=new Xn;return h.setAttribute("position",new me([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),h.setIndex([0,1,2,0,2,3]),h},s=(h,p)=>(h.setAttribute("iP",new Cn(new Float32Array(p.flatMap(u=>u.slice(0,3))),3)),h.setAttribute("iF",new Cn(new Float32Array(p.flatMap(u=>u.slice(3))),3)),h.instanceCount=p.length,h),r={...ie,uWick:Ds},a=new _e(s(n(),t),new ce({...Si,uniforms:r,vertexShader:`attribute vec3 iP,iF;uniform vec4 uL;uniform float uWick,uTime;varying vec2 vU;varying float vO,vR;void main(){${e}vU=vec2(position.x,position.y);vO=on;vR=iP.x*7.+iP.z*3.;vec3 r=normalize(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]));float s=iF.x*(.6+.4*on),bend=(sin(uTime*5.+vR)*.10+sin(uTime*11.+vR*2.)*.05)*position.y*position.y;vec3 w=iP+r*(position.x*.42+bend)*s+vec3(0.,position.y*1.15*s*(1.+.07*sin(uTime*13.+vR)),0.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:"precision highp float;varying vec2 vU;varying float vO;void main(){float y=vU.y,w=.62*pow(max(0.,sin(3.1416*pow(clamp(y,0.,1.),.62))),.9)*(1.-.35*y),x=abs(vU.x);float b=smoothstep(w,w*.45,x)*smoothstep(0.,.05,y),core=smoothstep(w*.62,0.,x)*smoothstep(.02,.2,y)*smoothstep(1.,.35,y);vec3 c=mix(vec3(1.,.33,.04),vec3(1.,.78,.36),core)*b*1.1+vec3(.5,.45,.35)*core;c+=vec3(.05,.12,.4)*smoothstep(.22,.0,y)*b;c*=vO*step(.001,w);gl_FragColor=vec4(c,min(1.,max(c.r,max(c.g,c.b))));}"})),o=[...t.slice(0,-3).map(([h,p,u,g,x,S])=>[h,p+g*.5,u,x===3?.42:.3,x,S]),[0,.65,-11.5,1.1,2,.1],...i.hang.map(([h,p,u])=>[h,p+.05,u,.62,u>-.4?0:u<-10&&u>-12&&Math.abs(h)<1.5?2:1,.2])],c=new _e(s(n(),o),new ce({...Si,uniforms:r,vertexShader:`attribute vec3 iP,iF;uniform vec4 uL;uniform float uWick,uTime;varying vec2 vU;varying float vO;void main(){${e}vU=vec2(position.x,position.y*2.-1.);vO=on*(.93+.07*sin(uTime*8.+iP.x*9.));vec4 v=viewMatrix*vec4(iP,1.);v.xy+=vU*iF.x;v.z+=.08;gl_Position=projectionMatrix*v;}`,fragmentShader:"precision highp float;varying vec2 vU;varying float vO;void main(){float d=length(vU),a=pow(max(0.,1.-d),2.6)*.34+pow(max(0.,1.-d*2.2),3.)*.3;vec3 c=vec3(1.,.5,.16)*a*vO;gl_FragColor=vec4(c,min(1.,c.r));}"}));a.frustumCulled=c.frustumCulled=!1,a.renderOrder=6,c.renderOrder=5;let l=new Oe;return l.add(c,a),l}function Su(){let i=new Oe,t=new ce({uniforms:{...ie,uOn:{value:0}},vertexShader:"attribute float k;varying vec3 vP,vN;varying float vK;void main(){vK=k;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normal;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;varying vec3 vP,vN;varying float vK;uniform vec3 uSky,uFog;uniform float uExp,uOn;${an}float h(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.7)))*43758.5);}void main(){vec3 n=normalize(vN);vec3 a=vK<.5?vec3(.055,.042,.032)*(.7+.6*h(vec3(floor(vP.xz*3.),1.))):vK<1.5?vec3(.13,.105,.09):vec3(.16,.066,.04)*(.7+.5*step(.5,fract(vP.x*3.))*exp(-length(cameraPosition-vP)*.03));vec3 c=a*uSky*(1.+.9*n.y);if(vK>.5&&vK<1.5&&abs(n.y)<.3){vec2 q=vec2(abs(n.x)>.5?vP.z:vP.x,vP.y)/vec2(1.7,2.5);vec2 f=fract(q);float r=h(vec3(floor(q),floor(vP.x*.1)+floor(vP.z*.1)));float w=step(.36,f.x)*step(f.x,.6)*step(.38,f.y)*step(f.y,.68)*(.35+.65*step(.03,abs(f.x-.48)));c+=w*step(.55,r)*vec3(1.,.42,.11)*(.1+r*.42)*uOn;}if(vK<.5)c+=vec3(.05,.022,.008)*exp(-max(0.,length(vP.xz-vec2(0.,3.))-5.)*.4)*uOn;float d=length(cameraPosition-vP);c=mix(c,uFog*.62,1.-exp(-pow(d*.0105,1.6)));gl_FragColor=vec4(film(c),1.);}`}),e=[],n=[],s=[],r=(h,p,u,g)=>{let x=[0,1,2].map(_=>p[_]-h[_]),S=[0,1,2].map(_=>u[_]-h[_]),f=[x[1]*S[2]-x[2]*S[1],x[2]*S[0]-x[0]*S[2],x[0]*S[1]-x[1]*S[0]],m=Math.hypot(...f);for(let _ of[h,p,u])e.push(..._),n.push(f[0]/m,f[1]/m,f[2]/m),s.push(g)},a=(h,p,u,g,x)=>{r(h,p,u,x),r(h,u,g,x)},o=170;a([-o,-.03,o],[o,-.03,o],[o,-.03,-o],[-o,-.03,-o],0);for(let h=0;h<420;h++){let p=Be()*6.283,u=17+110*Be()**1.3,g=Math.cos(p)*u,x=-7+Math.sin(p)*u,S=2.4+Be()*3,f=2.4+Be()*3,m=3+Be()*5;if(Math.abs(g)<9+S&&x>-18-f&&x<30+f||Math.abs(g)<34&&x>-4)continue;let _=g-S,R=g+S,T=x-f,w=x+f,y=m+1.3+Be(),d=.5;a([_,0,w],[R,0,w],[R,m,w],[_,m,w],1),a([R,0,T],[_,0,T],[_,m,T],[R,m,T],1),a([R,0,w],[R,0,T],[R,m,T],[R,m,w],1),a([_,0,T],[_,0,w],[_,m,w],[_,m,T],1),a([_-d,m-.2,w+d],[R+d,m-.2,w+d],[R+d,y,x],[_-d,y,x],2),a([R+d,m-.2,T-d],[_-d,m-.2,T-d],[_-d,y,x],[R+d,y,x],2),r([R,m,w],[R,m,T],[R,y,x],1),r([_,m,T],[_,m,w],[_,y,x],1)}let c=new Ae;c.setAttribute("position",new me(e,3)),c.setAttribute("normal",new me(n,3)),c.setAttribute("k",new me(s,1));let l=new _e(c,t);return l.frustumCulled=!1,i.add(l),i.on=t.uniforms.uOn,i}var qi='"Rozha One"',Ns=(i,t)=>Object.assign(document.createElement("canvas"),{width:i,height:t});function bu(){let e=Ns(1024,900),n=Ns(1024,900),s=new Pn(e),r=new Pn(n),a=2600,o={...ie,tA:{value:s},tB:{value:r},uShow:{value:0},uFly:{value:0},uPx:{value:6}},c=new Oe,l=new _e(new vn(1,900/1024,1,1),new ce({transparent:!0,depthWrite:!1,uniforms:o,vertexShader:"varying vec2 vU;varying vec3 vP;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;varying vec2 vU;varying vec3 vP;uniform sampler2D tA,tB;uniform float uShow,uExp,uTime;${an}float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){float a=texture2D(tA,vU).a,sh=texture2D(tB,vU+vec2(0.,.006)).a;vec2 e=vec2(1./1024.,1./900.)*3.;float l=texture2D(tB,vU-vec2(e.x,0.)).a,r=texture2D(tB,vU+vec2(e.x,0.)).a,d=texture2D(tB,vU-vec2(0.,e.y)).a,t=texture2D(tB,vU+vec2(0.,e.y)).a;vec3 n=normalize(vec3((l-r)*1.7,(d-t)*1.7,1.)),V=normalize(cameraPosition-vP),R=reflect(-V,n);float s=R.y*.7+R.x*.35+vU.x*.5+vU.y*.25+sin(uTime*.35)*.35;float band=.5+.5*sin(s*4.2),hot=pow(.5+.5*sin(s*3.3+1.),14.);vec3 c=mix(vec3(.40,.17,.022),vec3(.98,.52,.115),band)*(.62+.6*n.y+.25)+vec3(1.6,1.3,.8)*hot*.45;float rv=smoothstep(0.,.25,uShow*1.3-(.5*vU.x+.5*h(floor(vU*180.))*.35));float o=max(a,sh*.75)*rv;if(o<.01)discard;gl_FragColor=vec4(mix(vec3(.035,.012,.02),film(c),a/max(a,sh*.75)),o);}`}));l.renderOrder=7;let h=new Ae,p=new Float32Array(a*3),u=new Float32Array(a*4);for(let S=0;S<a*4;S++)u[S]=Math.random();h.setAttribute("position",new ne(p,3)),h.setAttribute("sd",new ne(u,4));let g=new Wn(h,new ce({...Si,uniforms:o,vertexShader:"attribute vec4 sd;uniform float uFly,uTime,uPx;varying float vA;void main(){float t=clamp(uFly*1.7-sd.x*.7,0.,1.),e=t*t*(3.-2.*t);vec3 h=(modelMatrix*vec4(position,1.)).xyz;float a=sd.y*6.283+t*4.,r=2.6*(1.-e)*(.4+sd.z);vec3 s=vec3((sd.y-.5)*6.5,.4+sd.z*.5,-5.-sd.w*7.);vec3 p=mix(s,h,e)+vec3(cos(a)*r*.5,sin(t*3.1416)*1.1*sd.w,sin(a)*r*.5)*step(t,.999);p+=vec3(sin(uTime*2.+sd.y*30.),cos(uTime*1.7+sd.z*30.),0.)*.008;vA=smoothstep(0.,.08,t)*(1.-smoothstep(1.25,1.75,uFly)*(1.-step(.93,sd.w)*.8));vec4 v=viewMatrix*vec4(p,1.);gl_PointSize=uPx*(.5+sd.w)*(1.+.4*sin(uTime*7.+sd.x*40.))/-v.z;gl_Position=projectionMatrix*v;}",fragmentShader:"precision highp float;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.,a=pow(max(0.,1.-d),2.)*vA;vec3 c=vec3(1.,.62,.24)*a*1.5;gl_FragColor=vec4(c,min(1.,c.r));}"}));return g.frustumCulled=!1,g.renderOrder=8,c.add(l,g),{group:c,write:(S,f,m)=>{let _=e.getContext("2d");_.clearRect(0,0,1024,900),_.fillStyle="#fff",_.textAlign="center",_.textBaseline="middle";let R=(v,M)=>{let P=M;do _.font=`${P}px ${qi}, serif`,P-=6;while(_.measureText(v).width>1024*.94&&P>40);return P},T=Math.min(R(S,270),R(m,270));_.font=`${T}px ${qi}, serif`,_.fillText(S,1024/2,900*.24),_.fillText(m,1024/2,900*.78),_.font=`96px ${qi}, serif`,_.fillText(f,1024/2,900*.515);let w=_.measureText(f).width/2+34;for(let v of[-1,1])_.beginPath(),_.moveTo(1024/2+v*w,900*.51),_.lineTo(1024/2+v*(w+190),900*.51-3),_.lineTo(1024/2+v*(w+190),900*.51+3),_.fill(),_.beginPath(),_.arc(1024/2+v*(w+202),900*.51,9,0,7),_.fill();let y=n.getContext("2d");y.clearRect(0,0,1024,900),y.imageSmoothingQuality="high";let d=e;for(let v of[.35,.2]){let M=Ns(1024*v|0,900*v|0),P=M.getContext("2d");P.imageSmoothingQuality="high",P.drawImage(d,0,0,M.width,M.height),d=M}y.drawImage(d,0,0,1024,900),s.needsUpdate=r.needsUpdate=!0;let E=_.getImageData(0,0,1024,900).data,C=[];for(let v=0;v<900;v+=5)for(let M=0;M<1024;M+=5)E[(v*1024+M)*4+3]>128&&C.push([M/1024-.5,(.5-v/900)*900/1024]);for(let v=0;v<a;v++){let M=C[Math.random()*C.length|0]??[0,0];p.set([M[0],M[1],0],v*3)}h.attributes.position.needsUpdate=!0},u:o}}function wu(i){let e=Ns(1024,1024),n=new Pn(e),s=Ns(128,128),r=s.getContext("2d"),a=new Pn(s);n.anisotropy=8;let o=1.42,c=i(0,.2,-6.4),l={...ie,tA:{value:n},tM:{value:a},uAll:{value:0},uLit:{value:new oe(...c.slice(0,4))},uK:{value:c[4]}};r.fillStyle="#000",r.fillRect(0,0,128,128);let h=new _e(new vn(o*2,o*2).rotateX(-Math.PI/2),new ce({transparent:!0,depthWrite:!1,uniforms:l,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:"varying vec2 vU;varying vec3 vP;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;varying vec2 vU;varying vec3 vP;uniform sampler2D tA,tM;uniform vec4 uL,uLit;uniform vec3 uSky,uFire;uniform float uExp,uAll,uK;${an}float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}void main(){vec2 g=floor(vU*640.),j=vec2(h(g),h(g+31.))-.5;vec4 t=texture2D(tA,vU+j*.0035);float r=length(vU-.5)*2.,k=max(texture2D(tM,vU+j*.02).r,smoothstep(0.,.12,uAll*1.25-r)),gr=h(floor(vU*900.));float a=t.a*smoothstep(.25+gr*.3,.6+gr*.3,k)*(.86+.14*gr);vec2 q=(vU-.5)*17.,f=fract(q)-.5;float dt=smoothstep(.13,.07,length(f)+gr*.03)*step(length(floor(q)+.5),7.6)*(1.-smoothstep(.2,.6,k))*.75;vec3 pc=pow(t.rgb/max(t.a,.01),vec3(2.2));if(dt>a){pc=vec3(.85,.82,.75);a=dt;}if(a<.02)discard;vec3 c=pc*(.55+.6*gr)*.62;c*=uSky*uK*2.4+mix(uFire,vec3(1.,.82,.6),.5)*(dot(uLit,uL)*2.6+.12);gl_FragColor=vec4(film(c),a);}`}));h.position.set(0,.006,-6.4),h.renderOrder=2;let p=0;return{mesh:h,u:l,draw:(g,x,S)=>{let f=e.getContext("2d");f.setTransform(1,0,0,1,0,0),f.clearRect(0,0,1024,1024),f.translate(1024/2,1024/2);let m=(y,d,E,C,v,M,P=0)=>{for(let L=0;L<y;L++)f.save(),f.rotate((L+P)/y*2*Math.PI),f.beginPath(),f.moveTo(0,-d),f.bezierCurveTo(C,-d-(E-d)*.25,C*.95,-E+(E-d)*.28,0,-E),f.bezierCurveTo(-C*.95,-E+(E-d)*.28,-C,-d-(E-d)*.25,0,-d),f.fillStyle=v,f.fill(),M&&(f.lineWidth=5,f.strokeStyle=M,f.stroke()),f.restore()},_=(y,d,E)=>{f.beginPath(),f.arc(0,0,y,0,7),f.lineWidth=E,f.strokeStyle=d,f.stroke()},R=(y,d,E,C,v=0)=>{f.fillStyle=C;for(let M=0;M<y;M++){let P=(M+v)/y*2*Math.PI;f.beginPath(),f.arc(Math.sin(P)*d,-Math.cos(P)*d,E,0,7),f.fill()}},T="#fffaf0";m(16,380,500,46,"#1d7a4b",T,.5),m(16,372,470,40,"#f4a51c",T),R(16,492,9,T),_(372,T,7),f.beginPath(),f.arc(0,0,366,0,7),f.fillStyle="#8d1230",f.fill(),R(48,350,6,"#ffd35a"),m(12,200,338,58,"#e8447f",T),m(12,214,318,34,"#ff9cc0",null),m(12,205,300,30,"#f7b32b",T,.5),R(12,325,11,"#ffd35a",.5),f.beginPath(),f.arc(0,0,208,0,7),f.fillStyle="#f6a81a",f.fill(),_(208,T,8),R(36,190,5,"#8d1230"),f.beginPath(),f.arc(0,0,176,0,7),f.fillStyle="#fff4dc",f.fill(),_(176,"#8d1230",5),f.fillStyle="#8d1230",f.textAlign="center",f.textBaseline="middle",f.font=`165px ${qi}, serif`,f.fillText(g,0,4);let w=(y,d,E)=>{for(f.font=`${E}px ${qi}, serif`;f.measureText(y).width>262;)f.font=`${E-=3}px ${qi}, serif`;f.fillText(y,0,d)};w(x,-100,60),w(S,106,58),n.needsUpdate=!0},get done(){return p},clear(){r.fillStyle="#000",r.fillRect(0,0,128,128),a.needsUpdate=!0,p=0},rub(g,x){let S=(g/o/2+.5)*128,f=((x+6.4)/o/2+.5)*128,m=r.createRadialGradient(S,f,1,S,f,17);m.addColorStop(0,"rgba(255,255,255,.75)"),m.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=m,r.fillRect(0,0,128,128),a.needsUpdate=!0;let _=r.getImageData(0,0,128,128).data,R=0,T=0;for(let w=0;w<128;w+=4)for(let y=0;y<128;y+=4)(y-64)**2+(w-64)**2<3600&&(T++,_[(w*128+y)*4]>110&&R++);return p=R/T}}}function Tu(i,t){let e=t?16:24,n=e,s=2.26,r=2.42,a=.42,o=-9.72,c=(e+1)*(n+1),l=new Float32Array(c*3),h=new Float32Array(c*3),p=Ns(1024,940),u=new Pn(p),g=new vn(s,r-a,e,n);u.anisotropy=8;let x={...ie,tA:{value:u},uLit:{value:new oe(...i(0,1.3,-9.4).slice(0,4))},uBack:{value:new oe(...i(0,1.3,-10.4).slice(0,4))},uK:{value:i(0,1.3,-9.4)[4]}},S=new _e(g,new ce({side:rn,uniforms:x,vertexShader:"varying vec2 vU;varying vec3 vN,vP;void main(){vU=uv;vN=normal;vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`precision highp float;varying vec2 vU;varying vec3 vN,vP;uniform sampler2D tA;uniform vec4 uL,uLit,uBack;uniform vec3 uSky,uFire;uniform float uExp,uK;${an}void main(){vec4 t=texture2D(tA,vU);vec3 a=pow(t.rgb,vec3(2.2)),n=normalize(vN),V=normalize(cameraPosition-vP);if(dot(n,V)<0.)n=-n;float fy=.35+.65*vU.y,w1=vU.x*46.+sin(vU.y*3.1+vU.x*9.)*1.1,w2=vU.x*19.+vU.y*1.7,fd=cos(w1)*.30*fy+cos(w2)*.26,vl=.5+.5*sin(w1)*fy*.7+.22*sin(w2);n=normalize(n+vec3(fd,.05*sin(vU.y*14.+vU.x*7.),0.));float gold=1.-t.a;vec3 D=normalize(vec3(.25,.35,1.)),H=normalize(D+V);float th=.94+.06*sin(vU.x*1500.)*sin(vU.y*1500.);float sh=pow(max(0.,1.-abs(dot(n,H))*.9),1.)*.0+pow(max(0.,dot(n,H)),18.)*.35;vec3 F=mix(uFire,vec3(1.,.82,.58),.45);vec3 l=uSky*uK*2.2+F*dot(uLit,uL)*1.05*(.18+1.0*pow(max(0.,dot(n,normalize(vec3(.62,.3,.72)))),1.4))*(.62+.5*vl)+F*dot(uBack,uL)*.2;vec3 c=a*l*th*.62+F*dot(uLit,uL)*sh*(.35+3.*gold)*mix(vec3(1.),vec3(1.,.72,.3),gold);gl_FragColor=vec4(film(c),1.);}`}));S.frustumCulled=!1;let f=!0,m=null,_=0,R=()=>{for(let C=0;C<=n;C++)for(let v=0;v<=e;v++){let M=(C*(e+1)+v)*3;l[M]=h[M]=(v/e-.5)*s*.985,l[M+1]=h[M+1]=r-C/n*(r-a),l[M+2]=h[M+2]=o+Math.sin(v/e*22)*.022*(.3+C/n)}f=!0,m=null,_=0};R();let T=s/e,w=(r-a)/n,y=[];for(let C=0;C<=n;C++)for(let v=0;v<=e;v++){let M=C*(e+1)+v;v<e&&y.push([M,M+1,T]),C<n&&y.push([M,M+e+1,w]),v<e&&C<n&&y.push([M,M+e+2,Math.hypot(T,w)],[M+1,M+e+1,Math.hypot(T,w)]),v<e-1&&y.push([M,M+2,T*2]),C<n-1&&y.push([M,M+2*(e+1),w*2])}let d=C=>{for(let M=0;M<c;M++){let P=M*3,L=(l[P]-h[P])*.985,F=(l[P+1]-h[P+1])*.985,U=(l[P+2]-h[P+2])*.985;h[P]=l[P],h[P+1]=l[P+1],h[P+2]=l[P+2],l[P]+=L,l[P+1]+=F+-.0026,l[P+2]+=U+(f?Math.sin(C*1.3+l[P]*2.2+l[P+1])*9e-5:Math.sin(l[P]*9)*2e-4)}for(let M=0;M<7;M++){for(let[P,L,F]of y){let U=P*3,V=L*3,B=l[V]-l[U],q=l[V+1]-l[U+1],z=l[V+2]-l[U+2],Y=Math.sqrt(B*B+q*q+z*z)||1e-6,J=(Y-F)/Y*.5;Y<F&&F>T*1.7||(l[U]+=B*J,l[U+1]+=q*J,l[U+2]+=z*J,l[V]-=B*J,l[V+1]-=q*J,l[V+2]-=z*J)}if(f)for(let P=0;P<=e;P++){let L=P*3;l[L]=(P/e-.5)*s*.985,l[L+1]=r-.035*Math.sin(P/e*Math.PI),l[L+2]=o}if(m){let P=m.i*3;l[P]+=(m.x-l[P])*.4,l[P+1]+=(m.y-l[P+1])*.4,l[P+2]+=(o+.16-l[P+2])*.2}}for(let M=0;M<c;M++){let P=M*3,L=l[P+2]>-9.76&&l[P+2]>-9.6?.175:.31;l[P+1]<L+.004*(M%7)&&(l[P+1]=L+.004*(M%7),h[P]=l[P]-(l[P]-h[P])*.3,h[P+2]=l[P+2]-(l[P+2]-h[P+2])*.3)}};return{mesh:S,draw:(C,v)=>{let M=p.getContext("2d"),P=1024,L=940;M.globalCompositeOperation="source-over",M.fillStyle="#f3e2c0",M.fillRect(0,0,P,L);let F=J=>{M.globalCompositeOperation="source-over",M.fillStyle=M.strokeStyle="#c8922e",J()},U=(J,lt,wt)=>{M.beginPath(),M.moveTo(J,lt+16*wt),M.bezierCurveTo(J+17*wt,lt+8*wt,J+13*wt,lt-12*wt,J,lt-20*wt),M.bezierCurveTo(J-13*wt,lt-12*wt,J-17*wt,lt+8*wt,J,lt+16*wt),M.fill()};M.fillStyle="#7d1022",M.fillRect(0,0,P,60),M.fillRect(0,L-170,P,170),M.fillRect(0,0,70,L),M.fillRect(P-70,0,70,L),M.fillStyle="#0f4a3a",M.fillRect(0,L-170,P,26),F(()=>{M.fillRect(0,60,P,7),M.fillRect(0,L-178,P,8),M.fillRect(0,L-144,P,5),M.fillRect(70,60,7,L-238),M.fillRect(P-77,60,7,L-238);for(let J=0;J<16;J++)U(32+J*64,L-72,2.4),U(64+J*64,L-24,1),U(64+J*64,L-118,.9);for(let J=0;J<14;J++)U(35,100+J*52,1),U(P-35,100+J*52,1);for(let J=0;J<6;J++)for(let lt=0;lt<9;lt++){let wt=150+lt*90+J%2*45,$=135+J*112;wt>P-110||$>250&&$<560&&wt>170&&wt<860||U(wt,$,.8)}}),M.fillStyle="#7d1022",M.textAlign="center",M.textBaseline="middle";let V=190,B=J=>(M.font=`${J}px ${qi}, serif`,Math.max(M.measureText(C).width,M.measureText(v).width));for(;B(V)>700;)V-=6;M.fillText(C,P/2,330),M.fillText(v,P/2,330+V*1.12);let q=M.getImageData(0,0,P,L),z=q.data;for(let J=0;J<z.length;J+=4)Math.abs(z[J]-200)<14&&Math.abs(z[J+1]-146)<14&&z[J+2]<70&&(z[J+3]=120);let Y=new ys(z,P,L);Y.flipY=!0,Y.generateMipmaps=!0,Y.minFilter=In,Y.magFilter=Re,Y.anisotropy=8,Y.needsUpdate=!0,x.tA.value.dispose(),x.tA.value=Y},reset:R,get held(){return f},drop(){return f?(f=!1,_=0,!0):!1},grabAt(C,v){let M=0,P=9;for(let L=0;L<c;L++){let F=Math.hypot(l[L*3]-C,l[L*3+1]-v);F<P&&(P=F,M=L)}return m=P<.35?{i:M,x:C,y:v,y0:v}:null,!!m},move(C,v){return m?(m.x=C,m.y=v,m.y0-v):0},release(){m=null},tick(C){!f&&_>260||(f||_++,d(C),d(C+.008),g.attributes.position.array.set(l),g.attributes.position.needsUpdate=!0,g.computeVertexNormals())}}}function Au(i){let e=new Xn,n=new zi(1,1);e.setAttribute("position",n.attributes.position),e.setAttribute("normal",n.attributes.normal),n.index&&e.setIndex(n.index);let s=new Float32Array(700*4),r=new Float32Array(700*3),a=new Float32Array(700*3),o=new Float32Array(700*3),c=new Float32Array(700);s.fill(-99);let l=new Cn(s,4),h=new Cn(r,3),p=new Cn(a,3);e.setAttribute("iP",l),e.setAttribute("iS",h),e.setAttribute("iC",p),e.instanceCount=700;let u=i(0,1.3,-9.2),g=new _e(e,new ce({side:rn,uniforms:{...ie,uLit:{value:new oe(...u.slice(0,4))},uK:{value:u[4]}},vertexShader:"attribute vec4 iP;attribute vec3 iS,iC;varying vec3 vN,vC;void main(){float a=iP.w,b=iP.w*1.7;mat3 R=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a))*mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b));vN=R*normal;vC=iC;gl_Position=projectionMatrix*viewMatrix*vec4(iP.xyz+R*(position*iS),1.);}",fragmentShader:`precision highp float;varying vec3 vN,vC;uniform vec4 uL,uLit;uniform vec3 uSky,uFire;uniform float uExp,uK;${an}void main(){vec3 n=normalize(vN);gl_FragColor=vec4(film(vC*(uSky*uK*2.+mix(uFire,vec3(1.,.85,.6),.5)*dot(uLit,uL)*(1.9+.8*n.y))),1.);}`}));g.frustumCulled=!1;let x=0,S=0,f=[[.95,.6,.08],[.95,.78,.4],[.75,.06,.1],[.95,.5,.04]],m=[[.92,.25,.01],[.98,.5,.02],[.7,.02,.06],[.95,.88,.8]],_=(R,T,w)=>{let y=x++%700,d=y*3,E=(w?m:f)[Math.random()*4|0];s.set([...R,Math.random()*9],y*4),o.set(T,d),r.set(w?[.022,.004,.03]:[.0055,.0055,.014],d),a.set(E,d),c[y]=w?2:1,h.needsUpdate=p.needsUpdate=!0,S=900};return{mesh:g,toss(R,T,w=46){for(let y=0;y<w;y++){let d=.75+Math.random()*.25,E=()=>Math.random()-.5,C=[T[0]+E()*.9,T[1]+E()*.7,T[2]+E()*.6],v=[R[0]+E()*.12,R[1]+E()*.1,R[2]];_(v,[(C[0]-v[0])/d,(C[1]-v[1])/d+4.4*d,(C[2]-v[2])/d],!1)}},shed(R,T){for(let w=0;w<T;w++)_([-5.9+(Math.random()-.5)*1.3,2.3+Math.random()*.7,R+(Math.random()-.5)*2],[0,0,0],!0)},get live(){return S>0},rain(R=170){for(let T=0;T<R;T++)_([(Math.random()-.5)*3,2.9+Math.random()*2.4,-9.3-Math.random()*1.6],[0,0,0],!0)},tick(R,T){if(!(S--<0)){for(let w=0;w<700;w++){if(!c[w])continue;let y=w*3,d=w*4,E=c[w]===2,C=s[d+2]<-9.6&&s[d+2]>-12.2&&Math.abs(s[d])<1.6?.31:s[d]<-4.6?.47:.012;if(s[d+1]<=C){s[d+1]=C,c[w]=0;continue}E?(o[y+1]=Math.max(o[y+1]-2*R,-.75-w%5*.06),o[y]=Math.sin(T*2+w)*.35,o[y+2]=Math.cos(T*1.7+w*2)*.25,s[d+3]+=R*(2+w%3)):(o[y+1]-=8.8*R,s[d+3]+=R*14);for(let v=0;v<3;v++)s[d+v]+=o[y+v]*R}l.needsUpdate=!0}}}}function Eu(){let n=new Float32Array(3060),s=new Float32Array(1020*2),r=Array.from({length:6},()=>new oe(0,0,0,-9)),a=Array.from({length:6},()=>new Xt);for(let u=0;u<1020;u++){let g=1-2*Math.random(),x=Math.random()*6.283,S=Math.sqrt(1-g*g),f=.75+.25*Math.random();n.set([Math.cos(x)*S*f,g*f,Math.sin(x)*S*f],u*3),s.set([u/170|0,Math.random()],u*2)}let o=new Ae;o.setAttribute("position",new ne(n,3)),o.setAttribute("id",new ne(s,2));let c={...ie,uB:{value:r},uK:{value:a},uPx:{value:8}},l=new Wn(o,new ce({...Si,uniforms:c,vertexShader:"attribute vec2 id;uniform vec4 uB[6];uniform vec3 uK[6];uniform float uTime,uPx;varying vec3 vC;void main(){vec4 b=uB[int(id.x)];float t=uTime-b.w,up=clamp(t/.9,0.,1.),e=max(0.,t-.9),r=6.5*(1.-exp(-e*1.9));vec3 p=vec3(b.x,mix(4.,b.y,1.-pow(1.-up,2.)),b.z)+position*r-vec3(0.,e*e*.9,0.);if(e<=0.)p.y-=id.y*1.2;float a=e>0.?exp(-e*1.15)*(1.-smoothstep(2.6,3.4,e))*(.7+.6*sin(uTime*24.+id.y*60.)*step(.8,e)):step(0.,t)*step(id.y,.12)*.8;vC=mix(uK[int(id.x)],vec3(1.,.85,.6),exp(-e*5.))*a;vec4 v=viewMatrix*vec4(p,1.);gl_PointSize=a>.004?uPx*(1.+id.y)*mix(.35,1.,smoothstep(0.,.6,e))*20./-v.z:0.;gl_Position=projectionMatrix*v;}",fragmentShader:"precision highp float;varying vec3 vC;void main(){float q=length(gl_PointCoord-.5)*2.;vec3 c=vC*(pow(max(0.,1.-q),2.)*1.7);gl_FragColor=vec4(c,min(1.,max(c.r,max(c.g,c.b))));}"}));l.frustumCulled=!1,l.renderOrder=9;let h=0,p=["#ffb347","#ff5a6e","#ffd98a","#58e0b0","#ff8ac2"];return{mesh:l,u:c,fire(u,g,x,S){r[h%6].set(u,g,x,S),a[h%6].set(p[h%p.length]),h++}}}var pe,Kn,Yi,Dg=()=>{pe??=new AudioContext,pe.resume(),Kn||(Kn=pe.createGain(),Kn.gain.value=.55,Kn.connect(pe.destination))},Xe={on:!1,set(i){if(this.on=i,i&&(Dg(),!Yi)){Yi=pe.createGain(),Yi.gain.value=0,Yi.connect(Kn);let t=pe.createBiquadFilter();t.type="lowpass",t.frequency.value=900,t.connect(Yi);for(let[e,n]of[[146.8,.3],[147.2,.3],[220.2,.2],[73.4,.4],[293.9,.09]]){let s=pe.createOscillator(),r=pe.createGain(),a=pe.createOscillator(),o=pe.createGain();s.type="sawtooth",s.frequency.value=e,r.gain.value=n*.12,a.frequency.value=.09+Math.random()*.2,o.gain.value=n*.05,a.connect(o).connect(r.gain),s.connect(r).connect(t),s.start(),a.start()}}Yi&&Yi.gain.setTargetAtTime(i?.55:0,pe.currentTime,.8)},bell(i=1,t=620){if(!this.on)return;let e=pe.currentTime;for(let[n,s,r]of[[.5,.25,4],[1,.5,3.4],[1.19,.2,2.6],[1.56,.16,1.9],[2,.24,1.6],[2.66,.12,1],[3.01,.1,.8],[4.1,.07,.5]]){let a=pe.createOscillator(),o=pe.createGain();a.frequency.value=t*n,o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(s*.28*i,e+.004),o.gain.exponentialRampToValueAtTime(1e-4,e+r),a.connect(o).connect(Kn),a.start(e),a.stop(e+r)}},drum(i){if(!this.on)return;let t=pe.currentTime,e=pe.createOscillator(),n=pe.createGain(),s=i?330:128;if(e.frequency.setValueAtTime(s*(i?1.06:.72),t),e.frequency.exponentialRampToValueAtTime(s,t+(i?.03:.11)),n.gain.setValueAtTime(0,t),n.gain.linearRampToValueAtTime(i?.5:.95,t+.003),n.gain.exponentialRampToValueAtTime(1e-4,t+(i?.24:.5)),e.connect(n).connect(Kn),e.start(t),e.stop(t+.6),i){let r=pe.createOscillator(),a=pe.createGain();r.frequency.value=s*2.02,a.gain.setValueAtTime(.18,t),a.gain.exponentialRampToValueAtTime(1e-4,t+.13),r.connect(a).connect(Kn),r.start(t),r.stop(t+.2)}this.hiss(.025,i?2600:900,.3)},hiss(i,t,e){if(!this.on)return;let n=pe.currentTime,s=pe.createBuffer(1,pe.sampleRate*i|0,pe.sampleRate),r=s.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=(Math.random()*2-1)*(1-l/r.length)**2;let a=pe.createBufferSource(),o=pe.createBiquadFilter(),c=pe.createGain();a.buffer=s,o.type="bandpass",o.frequency.value=t,c.gain.value=e,a.connect(o).connect(c).connect(Kn),a.start(n)},puff(){this.hiss(.35,700,.35)},chime(i){this.bell(.22,780+520*i),this.hiss(.4,5200,.12)},creak(){if(!this.on)return;let i=pe.currentTime,t=pe.createOscillator(),e=pe.createBiquadFilter(),n=pe.createGain();t.type="sawtooth";for(let s=0;s<26;s++)t.frequency.setValueAtTime(38+16*Math.random()+s*.5,i+s*.09);e.type="bandpass",e.frequency.value=420,e.Q.value=5,n.gain.setValueAtTime(0,i),n.gain.linearRampToValueAtTime(.16,i+.3),n.gain.linearRampToValueAtTime(0,i+2.4),t.connect(e).connect(n).connect(Kn),t.start(i),t.stop(i+2.5)}};var tc=.46,Mo=-7,So=Math.PI*2,Ru=i=>Object.assign(document.createElement("canvas"),{width:i,height:i}),Cu=i=>{let t=new Pn(i);return t.generateMipmaps=!1,t.minFilter=Re,t};function Pu(i,t){let e=[-4.65,-7.15,-9.65,-12.15],n=768,s=Ru(n),r=s.getContext("2d"),a=Cu(s),o=Ru(512),c=o.getContext("2d"),l=Cu(o);oi.tM.value=a,oi.tH.value=l;let h="#000",p=n/2,u=null,g=0,x=null;r.lineCap=r.lineJoin="round",r.strokeStyle=r.fillStyle=h;let S=rt=>{for(let Rt=0;Rt<8;Rt++)for(let ot of[1,-1])r.setTransform(ot,0,0,1,p,p),r.rotate(ot*Rt*So/8),rt()},f=(rt,Rt)=>{if(Math.hypot(rt,Rt)>p*.93){u=null;return}if(u){let[qt,Lt]=u,Gt=Math.hypot(rt-qt,Rt-Lt);if(Gt<2)return;if(S(()=>{r.lineWidth=6,r.beginPath(),r.moveTo(qt,Lt),r.lineTo(rt,Rt),r.stroke()}),g+=Gt,g>21){g=0;let Kt=-(Rt-Lt)/Gt,De=(rt-qt)/Gt;S(()=>{for(let Pe of[-1,1])r.beginPath(),r.arc(rt+Kt*12*Pe,Rt+De*12*Pe,Pe>0?3.6:2.3,0,7),r.fill()})}}else S(()=>{r.beginPath(),r.arc(rt,Rt,6.5,0,7),r.fill()});u=[rt,Rt],a.needsUpdate=!0},m=[rt=>{let Rt=rt*Math.PI,ot=60+96*Math.sin(Rt);return[ot*Math.sin(.39*Math.sin(Rt*2)),-ot]},rt=>{let Rt=175+130*rt,ot=.36*Math.sin(rt*Math.PI*2.2)*(1-rt*.55);return[Rt*Math.sin(ot),-Rt*Math.cos(ot)]},rt=>{let Rt=262+26*Math.sin(rt*Math.PI*3),ot=rt*.392;return[Rt*Math.sin(ot),-Rt*Math.cos(ot)]},rt=>{let Rt=rt*So*1.6,ot=34*(1-rt);return[Math.sin(.39)*205+Math.cos(Rt)*ot,-Math.cos(.39)*205+Math.sin(Rt)*ot]},rt=>{let Rt=rt*.393;return[335*Math.sin(Rt),-335*Math.cos(Rt)]}],_=420,R=new Float32Array(_*3).fill(-99),T=new Float32Array(_*4),w=new Float32Array(_*3),y=new Float32Array(_*3),d=new Float32Array(_).fill(9),E=new Float32Array(_).fill(1),C=new Uint8Array(_),v=new Ae,M=new ne(R,3),P=new ne(T,4),L=new ne(w,3);v.setAttribute("position",M),v.setAttribute("a",P),v.setAttribute("k",L);let F={...ie,uPx:{value:1}},U=new Wn(v,new ce({transparent:!0,depthWrite:!1,uniforms:F,vertexShader:"attribute vec4 a;attribute vec3 k;uniform float uPx;varying vec4 vC;varying float vH;void main(){vec4 v=viewMatrix*vec4(position,1.);vC=vec4(k,a.y);vH=a.z;gl_PointSize=min(420.,uPx*a.x/-v.z);if(a.y<.004)gl_PointSize=0.;gl_Position=projectionMatrix*v;}",fragmentShader:`precision highp float;varying vec4 vC;varying float vH;uniform vec4 uL;uniform float uExp;${an}float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}void main(){vec2 p=gl_PointCoord*2.-1.;float d=length(p),q;if(vH<0.)q=smoothstep(1.,.3,d);else{float c=n(p*2.2+vH*40.)*.6+n(p*5.+vH*90.)*.4;q=smoothstep(1.,.15,d+c*.55-.1);}vec3 c=vC.rgb*(.3+.75*uL.z)*(vH<0.?1.4:1.15-.35*p.y);gl_FragColor=vec4(film(c),q*vC.a);}`}));U.frustumCulled=!1,U.renderOrder=8;let V=0,B=0,q=(rt,Rt,ot,qt,Lt,Gt)=>{let Kt=V++%_;R.set(rt,Kt*3),y.set(Rt,Kt*3),w.set(Lt,Kt*3),T.set([qt,0,ot?-1:Math.random(),0],Kt*4),C[Kt]=ot,d[Kt]=0,E[Kt]=Gt,L.needsUpdate=!0,B=200},z=()=>Math.random()-.5,Y=[],J=(rt,Rt,ot)=>{let qt=(-rt+e[1]+1.25)/2.5*512,Lt=(1-(Rt-tc)/2.4)*512;c.setTransform(1,0,0,1,qt,Lt);for(let Gt=0;Gt<10;Gt++){let Kt=Math.random()*So,De=Math.random()*34*ot,Pe=(14+Math.random()*30)*ot,Ze=Math.cos(Kt)*De,O=Math.sin(Kt)*De,qe=c.createRadialGradient(Ze,O,0,Ze,O,Pe);qe.addColorStop(0,"rgba(0,0,0,.52)"),qe.addColorStop(.55,"rgba(0,0,0,.26)"),qe.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=qe,c.fillRect(Ze-Pe,O-Pe,Pe*2,Pe*2)}c.fillStyle="rgba(0,0,0,.5)";for(let Gt=0;Gt<80;Gt++){let Kt=Math.random()*So,De=(30+60*Math.random()**2)*ot;c.beginPath(),c.arc(Math.cos(Kt)*De,Math.sin(Kt)*De,.5+Math.random()*1.9,0,7),c.fill()}l.needsUpdate=!0},lt=i.dhol,wt=[-5.62,tc,e[2]],$=0,ut=0,ft=0,bt=0,ct=0,Nt=.16,he=.16,Pt=0,re=null,de={dust:U,u:F,Z:e,X:Mo,petal(rt){re=rt},start(){u=null,g=0,x=null},paint(rt,Rt){f((-rt+e[0])/1.42*n,-(Rt-tc-1.11)/1.42*n)},lift(){u=null},pattern(){u=null,x={i:0,t:0}},clear(){r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,n,n),x=u=null,a.needsUpdate=!0},throw(rt,Rt){rt=Math.max(e[1]-1.2,Math.min(e[1]+1.2,rt)),Rt=Math.max(.75,Math.min(2.75,Rt));let ot=[-5.5,.95,e[1]-.02];for(let qt=0;qt<26;qt++){let Lt=.3+Math.random()*.12,Gt=[Mo+.12,Rt+z()*.4,rt+z()*.45];q([ot[0]+z()*.12,ot[1]+z()*.08,ot[2]+z()*.16],[(Gt[0]-ot[0])/Lt,(Gt[1]-ot[1])/Lt,(Gt[2]-ot[2])/Lt],0,.2+Math.random()*.34,[.8,.31+Math.random()*.07,.012],1.1+Math.random()*.9)}Y.push([.32,()=>J(rt,Rt,.95+Math.random()*.4)]),Xe.puff()},drum(rt){$=1,ut=rt?1:-1,ct=1,bt=Math.min(2.4,bt+.85),Xe.drum(rt)},tune(){[0,260,390,650,910,1040,1300,1560,1690,1950,2080,2210].forEach((rt,Rt)=>setTimeout(()=>de.drum([0,1,1,0,1,1,0,1,1,0,0,1][Rt]),rt))},rose(rt,Rt){he=Math.min(1,he+.22),Pt=1;let ot=[-5.62,1.22,e[3]+.16];for(let qt=0;qt<70;qt++){let Lt=.55+Math.random()*.35,Gt=[-6.3+z()*.9,Rt+z()*.8,rt+z()*.9];q(ot,[(Gt[0]-ot[0])/Lt,(Gt[1]-ot[1])/Lt+2.2*Lt,(Gt[2]-ot[2])/Lt],1,.011+Math.random()*.013,[1,.86,.84],1.3)}for(let qt=0;qt<6;qt++)q([ot[0],ot[1],ot[2]],[z()*.5-.3,.5+z()*.3,z()*.6],0,.13,[.62,.3,.33],.8);re?.(e[3],he>.95?34:12),Xe.chime(he)},get open(){return he>.95},tick(rt,Rt){if(x){x.t+=rt*1.55;let ot=m[x.i];for(let qt=0;qt<4;qt++){let Lt=Math.min(1,x.t-rt*1.55*(1-(qt+1)/4));Lt>0&&f(...ot(Lt))}x.t>=1&&(u=null,x=x.i<m.length-1?{i:x.i+1,t:0}:null)}for(let ot=Y.length-1;ot>=0;ot--)(Y[ot][0]-=rt)<0&&Y.splice(ot,1)[0][1]();if($*=Math.exp(-rt*9),ct*=Math.exp(-rt*5),Pt*=Math.exp(-rt*2),bt*=Math.exp(-rt*1.1),ft+=rt*(.05+bt),oi.uTurn.value=ft,oi.uBeat.value=Math.max(ct,Pt),Nt+=(he-Nt)*(1-Math.exp(-rt*3.2)),oi.uFan.value=Nt+.012*Math.sin(performance.now()/900),lt){let ot=Math.sin($*9)*$,qt=1-.07*ot,Lt=1+.045*ot,Gt=ut*.05*ot;lt.scale.set(Lt,qt,Lt),lt.rotation.x=Gt,lt.position.set(wt[0]*(1-Lt),wt[1]+.05*Math.max(0,ot)-qt*(wt[1]*Math.cos(Gt)-wt[2]*Math.sin(Gt)),wt[2]-Lt*(wt[1]*Math.sin(Gt)+wt[2]*Math.cos(Gt)))}if(U.visible=Rt&&B-- >0,!!U.visible){for(let ot=0;ot<_;ot++){if(d[ot]>=E[ot]){T[ot*4+1]=0;continue}d[ot]+=rt;let qt=d[ot]/E[ot],Lt=ot*3;if(C[ot])y[Lt+1]-=4.4*rt,T[ot*4+1]=.85*(1-qt*qt);else{let Gt=Math.exp(-rt*(d[ot]>.28?5.5:.2));for(let Kt=0;Kt<3;Kt++)y[Lt+Kt]*=Gt;y[Lt+1]-=.12*rt,T[ot*4]+=rt*.32*(1-qt),T[ot*4+1]=.5*Math.min(1,d[ot]*12)*(1-qt)**1.3}for(let Gt=0;Gt<3;Gt++)R[Lt+Gt]+=y[Lt+Gt]*rt;R[Lt]<Mo+.05&&(R[Lt]=Mo+.05,y[Lt]=0)}M.needsUpdate=P.needsUpdate=!0}}};return de}var bo={bride:{en:"Sharvari",mr:"\u0936\u0930\u094D\u0935\u0930\u0940"},groom:{en:"Aniket",mr:"\u0905\u0928\u093F\u0915\u0947\u0924"},date:"2027-02-14",time:"12:32",map:"Pune, Maharashtra"},bi={en:{lang:"\u092E\u0930\u093E\u0920\u0940",yours:"Try your names",sound:"Sound",bless:"\u0965 \u0936\u094D\u0930\u0940 \u0917\u0923\u0947\u0936\u093E\u092F \u0928\u092E\u0903 \u0965",light:"Light the lamp",lightP:"Take the flame to the wick. The doors open once it\u2019s lit.",lightB:"Light it for me",come:"Come in",scroll:"Scroll to walk through",and:"weds",invite:"You are invited to our wedding",fam:"Two homes, one celebration",famP:(i,t)=>`${i} is the daughter of Meena and Suresh Deshmukh. ${t} is the son of Vandana and Prakash Jadhav.`,famQ:"Both families",rang:"Draw the rangoli",rangP:"Rub the floor with your finger. The date is underneath.",rangB:"Draw it for me",save:"Save the date",days:i=>i>1?`${i} days to go`:i===1?"Tomorrow":i===0?"Today":"Celebrated with love",f:[["Mehndi","Friday, 4 pm","Bring empty hands. The cones are ready, and so is the chai.","Draw on the circle. Your line becomes a pattern.","Draw it for me"],["Haldi","Saturday, 10 am","Wear something yellow that you won\u2019t miss.","Tap the wall to throw haldi.","Throw a handful"],["Sangeet","Saturday, 7 pm","The dholki starts on time, even if the dancers don\u2019t.","Tap the dholki. The wall dances to your beat.","Play it for me"],["Reception","Sunday, 7 pm","Dinner, photographs and a sprinkle of rose water.","Tap to sprinkle rose water until the peacock opens.","Sprinkle rose water"]],muh:"The muhurta",muhP:"Pull the antarpat down.",muhB:"Lower it for me",muhD:"They\u2019re married",muhQ:"Tap to throw akshata.",cloth:["\u0936\u0941\u092D\u092E\u0902\u0917\u0932","\u0938\u093E\u0935\u0927\u093E\u0928"],ven:"Shantivan Wada",venP:"Baner Road, Pune. Parking is behind the wada, by the well.",venD:"Drag to look around",map:"Open the map",rep:"Come with your whole family",repP:"Everyone at home is invited. Your blessings mean the most to us.",sky:"Tap the sky for fireworks",pairP:"Together with both our families",note:"A sample invitation. The names, families, dates and venue are invented.",by:"Made by",photo:"Couple photographed by",dt:"See it with your names",dp:"Everything changes at once: the gold letters, the rangoli and the date.",bride:"Bride",groom:"Groom",day:"Wedding date",go:"Show my invitation",close:"Close",months:["January","February","March","April","May","June","July","August","September","October","November","December"],wd:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]},mr:{lang:"English",yours:"\u0924\u0941\u092E\u091A\u0940 \u0928\u093E\u0935\u0947 \u091F\u093E\u0915\u093E",sound:"\u0906\u0935\u093E\u091C",bless:"\u0965 \u0936\u094D\u0930\u0940 \u0917\u0923\u0947\u0936\u093E\u092F \u0928\u092E\u0903 \u0965",light:"\u0926\u093F\u0935\u093E \u0932\u093E\u0935\u093E",lightP:"\u091C\u094D\u092F\u094B\u0924 \u0935\u093E\u0924\u0940\u091C\u0935\u0933 \u0928\u094D\u092F\u093E. \u0926\u093F\u0935\u093E \u0932\u093E\u0917\u0932\u093E \u0915\u0940 \u0926\u093E\u0930 \u0909\u0918\u0921\u0947\u0932.",lightB:"\u092E\u093E\u091D\u094D\u092F\u093E\u0938\u093E\u0920\u0940 \u0932\u093E\u0935\u093E",come:"\u0906\u0924 \u092F\u093E",scroll:"\u092A\u0941\u0922\u0947 \u091C\u093E\u0923\u094D\u092F\u093E\u0938\u093E\u0920\u0940 \u0938\u094D\u0915\u094D\u0930\u094B\u0932 \u0915\u0930\u093E",and:"\u0906\u0923\u093F",invite:"\u0906\u092E\u091A\u094D\u092F\u093E \u0936\u0941\u092D\u0935\u093F\u0935\u093E\u0939\u093E\u0938 \u0938\u0938\u094D\u0928\u0947\u0939 \u0928\u093F\u092E\u0902\u0924\u094D\u0930\u0923",fam:"\u0926\u094B\u0928 \u0918\u0930\u0947, \u090F\u0915 \u0938\u094B\u0939\u0933\u093E",famP:(i,t)=>`${i}, \u0938\u094C. \u092E\u0940\u0928\u093E \u0935 \u0936\u094D\u0930\u0940. \u0938\u0941\u0930\u0947\u0936 \u0926\u0947\u0936\u092E\u0941\u0916 \u092F\u093E\u0902\u091A\u0940 \u0915\u0928\u094D\u092F\u093E. ${t}, \u0938\u094C. \u0935\u0902\u0926\u0928\u093E \u0935 \u0936\u094D\u0930\u0940. \u092A\u094D\u0930\u0915\u093E\u0936 \u091C\u093E\u0927\u0935 \u092F\u093E\u0902\u091A\u0947 \u091A\u093F\u0930\u0902\u091C\u0940\u0935.`,famQ:"\u0926\u094B\u0928\u094D\u0939\u0940 \u0915\u0941\u091F\u0941\u0902\u092C\u0947",rang:"\u0930\u093E\u0902\u0917\u094B\u0933\u0940 \u0915\u093E\u0922\u093E",rangP:"\u091C\u092E\u093F\u0928\u0940\u0935\u0930 \u092C\u094B\u091F \u092B\u093F\u0930\u0935\u093E. \u0924\u093E\u0930\u0940\u0916 \u0916\u093E\u0932\u0940 \u0932\u092A\u0932\u0940 \u0906\u0939\u0947.",rangB:"\u092E\u093E\u091D\u094D\u092F\u093E\u0938\u093E\u0920\u0940 \u0915\u093E\u0922\u093E",save:"\u0924\u093E\u0930\u0940\u0916 \u091C\u0924\u0928 \u0915\u0930\u093E",days:i=>i>1?`${ec(i)} \u0926\u093F\u0935\u0938 \u092C\u093E\u0915\u0940`:i===1?"\u0909\u0926\u094D\u092F\u093E\u091A!":i===0?"\u0906\u091C\u091A!":"\u0938\u094B\u0939\u0933\u093E \u0938\u0902\u092A\u0928\u094D\u0928 \u091D\u093E\u0932\u093E",f:[["\u092E\u0947\u0939\u0902\u0926\u0940","\u0936\u0941\u0915\u094D\u0930\u0935\u093E\u0930, \u0926\u0941\u092A\u093E\u0930\u0940 \u096A","\u0939\u093E\u0924 \u092E\u094B\u0915\u0933\u0947 \u0920\u0947\u0935\u093E. \u092E\u0947\u0939\u0902\u0926\u0940 \u0924\u092F\u093E\u0930 \u0906\u0939\u0947, \u0906\u0923\u093F \u091A\u0939\u093E\u0939\u0940.","\u0935\u0930\u094D\u0924\u0941\u0933\u093E\u0935\u0930 \u092C\u094B\u091F \u092B\u093F\u0930\u0935\u093E. \u0924\u0941\u092E\u091A\u094D\u092F\u093E \u0930\u0947\u0937\u0947\u091A\u0940 \u0928\u0915\u094D\u0937\u0940 \u0939\u094B\u0908\u0932.","\u092E\u093E\u091D\u094D\u092F\u093E\u0938\u093E\u0920\u0940 \u0915\u093E\u0922\u093E"],["\u0939\u0933\u0926","\u0936\u0928\u093F\u0935\u093E\u0930, \u0938\u0915\u093E\u0933\u0940 \u0967\u0966","\u092A\u093F\u0935\u0933\u0947 \u0915\u092A\u0921\u0947 \u0918\u093E\u0932\u093E, \u0930\u0902\u0917\u0932\u0947 \u0924\u0930\u0940 \u091A\u093E\u0932\u0924\u0940\u0932 \u0905\u0938\u0947.","\u0939\u0933\u0926 \u0909\u0927\u0933\u0923\u094D\u092F\u093E\u0938\u093E\u0920\u0940 \u092D\u093F\u0902\u0924\u0940\u0932\u093E \u0938\u094D\u092A\u0930\u094D\u0936 \u0915\u0930\u093E.","\u0939\u0933\u0926 \u0909\u0927\u0933\u093E"],["\u0938\u0902\u0917\u0940\u0924","\u0936\u0928\u093F\u0935\u093E\u0930, \u0938\u0902\u0927\u094D\u092F\u093E\u0915\u093E\u0933\u0940 \u096D","\u0922\u094B\u0932\u0915\u0940 \u0935\u0947\u0933\u0947\u0935\u0930 \u0938\u0941\u0930\u0942 \u0939\u094B\u0908\u0932, \u0928\u093E\u091A\u0923\u093E\u0930\u0947 \u0915\u0927\u0940\u0939\u0940 \u092F\u0947\u0935\u094B\u0924.","\u0922\u094B\u0932\u0915\u0940 \u0935\u093E\u091C\u0935\u093E. \u092D\u093F\u0902\u0924\u0940\u0935\u0930\u091A\u0947 \u0935\u093E\u0930\u0932\u0940 \u0928\u093E\u091A\u0924\u0940\u0932.","\u092E\u093E\u091D\u094D\u092F\u093E\u0938\u093E\u0920\u0940 \u0935\u093E\u091C\u0935\u093E"],["\u0938\u094D\u0935\u093E\u0917\u0924 \u0938\u092E\u093E\u0930\u0902\u092D","\u0930\u0935\u093F\u0935\u093E\u0930, \u0938\u0902\u0927\u094D\u092F\u093E\u0915\u093E\u0933\u0940 \u096D","\u092D\u094B\u091C\u0928, \u092B\u094B\u091F\u094B \u0906\u0923\u093F \u0917\u0941\u0932\u093E\u092C\u092A\u093E\u0923\u094D\u092F\u093E\u091A\u093E \u0936\u093F\u0921\u0915\u093E\u0935\u093E.","\u092E\u094B\u0930\u093E\u091A\u093E \u092A\u093F\u0938\u093E\u0930\u093E \u092B\u0941\u0932\u0947\u092A\u0930\u094D\u092F\u0902\u0924 \u0917\u0941\u0932\u093E\u092C\u092A\u093E\u0923\u0940 \u0936\u093F\u0902\u092A\u0921\u093E.","\u0917\u0941\u0932\u093E\u092C\u092A\u093E\u0923\u0940 \u0936\u093F\u0902\u092A\u0921\u093E"]],muh:"\u0936\u0941\u092D\u092E\u0941\u0939\u0942\u0930\u094D\u0924",muhP:"\u0905\u0902\u0924\u0930\u092A\u093E\u091F \u0916\u093E\u0932\u0940 \u0913\u0922\u093E.",muhB:"\u092E\u093E\u091D\u094D\u092F\u093E\u0938\u093E\u0920\u0940 \u0916\u093E\u0932\u0940 \u0915\u0930\u093E",muhD:"\u0936\u0941\u092D\u092E\u0902\u0917\u0932 \u091D\u093E\u0932\u0947!",muhQ:"\u0905\u0915\u094D\u0937\u0924\u093E \u091F\u093E\u0915\u0923\u094D\u092F\u093E\u0938\u093E\u0920\u0940 \u0938\u094D\u092A\u0930\u094D\u0936 \u0915\u0930\u093E.",cloth:["\u0936\u0941\u092D\u092E\u0902\u0917\u0932","\u0938\u093E\u0935\u0927\u093E\u0928"],ven:"\u0936\u093E\u0902\u0924\u093F\u0935\u0928 \u0935\u093E\u0921\u093E",venP:"\u092C\u093E\u0923\u0947\u0930 \u0930\u094B\u0921, \u092A\u0941\u0923\u0947. \u0917\u093E\u0921\u094D\u092F\u093E\u0902\u0938\u093E\u0920\u0940 \u091C\u093E\u0917\u093E \u0935\u093E\u0921\u094D\u092F\u093E\u092E\u093E\u0917\u0947, \u0935\u093F\u0939\u093F\u0930\u0940\u091C\u0935\u0933.",venD:"\u092B\u093F\u0930\u0935\u0942\u0928 \u092A\u093E\u0939\u093E",map:"\u0928\u0915\u093E\u0936\u093E \u0909\u0918\u0921\u093E",rep:"\u0938\u0939\u0915\u0941\u091F\u0941\u0902\u092C, \u0938\u0939\u092A\u0930\u093F\u0935\u093E\u0930 \u092F\u093E",repP:"\u0918\u0930\u093E\u0924\u0940\u0932 \u0938\u0930\u094D\u0935\u093E\u0902\u0928\u093E \u0906\u0917\u094D\u0930\u0939\u093E\u091A\u0947 \u0928\u093F\u092E\u0902\u0924\u094D\u0930\u0923. \u0906\u092A\u0932\u0947 \u0906\u0936\u0940\u0930\u094D\u0935\u093E\u0926 \u0939\u0940\u091A \u0906\u092E\u091A\u094D\u092F\u093E\u0938\u093E\u0920\u0940 \u092E\u094B\u0932\u093E\u091A\u0940 \u092D\u0947\u091F.",sky:"\u0906\u0924\u0937\u092C\u093E\u091C\u0940\u0938\u093E\u0920\u0940 \u0906\u0915\u093E\u0936\u093E\u0932\u093E \u0938\u094D\u092A\u0930\u094D\u0936 \u0915\u0930\u093E",pairP:"\u0926\u094B\u0928\u094D\u0939\u0940 \u0915\u0941\u091F\u0941\u0902\u092C\u093E\u0902\u091A\u094D\u092F\u093E \u0906\u0936\u0940\u0930\u094D\u0935\u093E\u0926\u093E\u0928\u0947",note:"\u0939\u0940 \u0928\u092E\u0941\u0928\u093E \u092A\u0924\u094D\u0930\u093F\u0915\u093E \u0906\u0939\u0947. \u0928\u093E\u0935\u0947, \u0915\u0941\u091F\u0941\u0902\u092C\u0947, \u0924\u093E\u0930\u0916\u093E \u0906\u0923\u093F \u0938\u094D\u0925\u0933 \u0915\u093E\u0932\u094D\u092A\u0928\u093F\u0915 \u0906\u0939\u0947\u0924.",by:"\u0928\u093F\u0930\u094D\u092E\u093F\u0924\u0940:",photo:"\u091C\u094B\u0921\u092A\u094D\u092F\u093E\u091A\u0940 \u091B\u093E\u092F\u093E\u091A\u093F\u0924\u094D\u0930\u0947:",dt:"\u0924\u0941\u092E\u091A\u094D\u092F\u093E \u0928\u093E\u0935\u093E\u0902\u0938\u0939 \u092A\u093E\u0939\u093E",dp:"\u0938\u094B\u0928\u0947\u0930\u0940 \u0905\u0915\u094D\u0937\u0930\u0947, \u0930\u093E\u0902\u0917\u094B\u0933\u0940 \u0906\u0923\u093F \u0924\u093E\u0930\u0940\u0916, \u0938\u0917\u0933\u0947 \u0932\u0917\u0947\u091A \u092C\u0926\u0932\u0947\u0932.",bride:"\u0935\u0927\u0942",groom:"\u0935\u0930",day:"\u0932\u0917\u094D\u0928\u093E\u091A\u0940 \u0924\u093E\u0930\u0940\u0916",go:"\u092E\u093E\u091D\u0940 \u092A\u0924\u094D\u0930\u093F\u0915\u093E \u0926\u093E\u0916\u0935\u093E",close:"\u092C\u0902\u0926 \u0915\u0930\u093E",months:["\u091C\u093E\u0928\u0947\u0935\u093E\u0930\u0940","\u092B\u0947\u092C\u094D\u0930\u0941\u0935\u093E\u0930\u0940","\u092E\u093E\u0930\u094D\u091A","\u090F\u092A\u094D\u0930\u093F\u0932","\u092E\u0947","\u091C\u0942\u0928","\u091C\u0941\u0932\u0948","\u0911\u0917\u0938\u094D\u091F","\u0938\u092A\u094D\u091F\u0947\u0902\u092C\u0930","\u0911\u0915\u094D\u091F\u094B\u092C\u0930","\u0928\u094B\u0935\u094D\u0939\u0947\u0902\u092C\u0930","\u0921\u093F\u0938\u0947\u0902\u092C\u0930"],wd:["\u0930\u0935\u093F\u0935\u093E\u0930","\u0938\u094B\u092E\u0935\u093E\u0930","\u092E\u0902\u0917\u0933\u0935\u093E\u0930","\u092C\u0941\u0927\u0935\u093E\u0930","\u0917\u0941\u0930\u0941\u0935\u093E\u0930","\u0936\u0941\u0915\u094D\u0930\u0935\u093E\u0930","\u0936\u0928\u093F\u0935\u093E\u0930"]}},ec=i=>String(i).replace(/\d/g,t=>"\u0966\u0967\u0968\u0969\u096A\u096B\u096C\u096D\u096E\u096F"[t]);var Dt=i=>document.querySelector(i),Uu=i=>[...document.querySelectorAll(i)],on=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ce=(i,t,e)=>{let n=on((e-i)/(t-i));return n*n*(3-2*n)},wi=matchMedia("(prefers-reduced-motion: reduce)").matches,j={lang:"en",b:null,g:null,date:bo.date,lit:0,litAt:-1,rang:!1,wed:!1,lens:!0,orbit:0,full:!1},yn=i=>j[i]??bo[i==="b"?"bride":"groom"][j.lang],ic=(i=0)=>{let[t,e,n]=j.date.split("-").map(Number);return new Date(t,e-1,n+i)},gr=i=>j.lang==="mr"?ec(i):String(i),Ng=i=>`${bi[j.lang].wd[i.getDay()]}, ${gr(i.getDate())} ${bi[j.lang].months[i.getMonth()]} ${gr(i.getFullYear())}`,Zi=new URLSearchParams(location.hash.slice(1));Zi.get("b")&&Zi.get("g")&&(j.b=Zi.get("b").slice(0,18),j.g=Zi.get("g").slice(0,18),/^\d{4}-\d\d-\d\d$/.test(Zi.get("d")??"")&&(j.date=Zi.get("d")));Zi.get("l")==="mr"&&(j.lang="mr");var et=null;function Os(){let i=bi[j.lang],t=ic();document.documentElement.lang=j.lang,Uu("[data-t]").forEach(e=>{e.textContent=i[e.dataset.t]}),Dt("#lang").textContent=i.lang,Dt("#lang").lang=j.lang==="en"?"mr":"en",Dt("#couple").textContent=`${yn("b")} ${i.and} ${yn("g")}`,document.title=Dt("#couple").textContent,Dt("#famP").textContent=j.b?`${yn("b")} \xB7 ${yn("g")}. ${i.famQ}.`:i.famP(yn("b"),yn("g")),i.f.forEach(([e,n,s],r)=>{let a=Dt(`#f${r} .say`).children,o=ic([-2,-1,-1,0][r]);a[0].textContent=e,a[1].textContent=`${i.wd[o.getDay()]}, ${n.split(", ")[1]}`,a[2].textContent=s,a[3].textContent=i.f[r][3],a[4].textContent=i.f[r][4]}),Dt("#map").href=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(bo.map)}`,Eo(),j.in&&lc(),document.body.classList.contains("flat")&&(Dt("#intro h1").textContent=Dt("#couple").textContent,Dt("#intro h1 + p").textContent=i.invite),et&&(et.names.write(yn("b"),i.and,yn("g")),et.rang.draw(gr(t.getDate()),i.months[t.getMonth()],gr(t.getFullYear())),et.cloth.draw(...i.cloth))}function Eo(){let i=bi[j.lang],t=ic(),e=Math.round((t-new Date().setHours(0,0,0,0))/864e5);Dt("#dateH").textContent=j.rang?Ng(t):i.rang,Dt("#dateP").textContent=j.rang?i.days(e):i.rangP,Dt("#draw").hidden=j.rang,Dt("#save").hidden=!j.rang,Dt("#muhH").textContent=j.wed?i.muhD:i.muh,Dt("#muhW").textContent=`${i.wd[t.getDay()]}, ${gr(t.getDate())} ${i.months[t.getMonth()]}, ${j.lang==="mr"?"\u0926\u0941\u092A\u093E\u0930\u0940\xA0\u0967\u0968:\u0969\u0968":"12:32\xA0pm"}`,Dt("#muhP").textContent=j.wed?i.muhQ:i.muhP,Dt("#lower").hidden=j.wed}Dt("#lang").onclick=()=>{j.lang=j.lang==="en"?"mr":"en",Os()};Dt("#sound").onclick=()=>{Xe.set(!Xe.on),Dt("#sound").setAttribute("aria-pressed",Xe.on),Xe.on&&Xe.bell(.7)};Dt("#save").onclick=()=>{let i=j.date.replace(/-/g,""),t=`${yn("b")} ${bi[j.lang].and} ${yn("g")}`,e=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Sohala//EN","BEGIN:VEVENT",`UID:${i}-sohala@example.com`,`DTSTAMP:${i}T000000Z`,`DTSTART:${i}T123200`,`DTEND:${i}T150000`,`SUMMARY:${t}`,`LOCATION:${bi[j.lang].ven}`,"END:VEVENT","END:VCALENDAR"].join(`\r
`),n=document.createElement("a");n.href=URL.createObjectURL(new Blob([e],{type:"text/calendar"})),n.download="wedding.ics",n.click()};Dt("#yours").onclick=()=>{Dt("#b").value=yn("b"),Dt("#g").value=yn("g"),Dt("#d").value=j.date,Dt("#ask").showModal()};Dt("#ask").onclose=()=>{Dt("#ask").returnValue==="ok"&&(j.b=Dt("#b").value.trim(),j.g=Dt("#g").value.trim(),j.date=Dt("#d").value,history.replaceState(null,"",`#${new URLSearchParams({b:j.b,g:j.g,d:j.date,l:j.lang})}`),Os(),et&&(et.names.u.uFly.value=0,et.names.u.uShow.value=0,j.fly=0,(!j.litAt||j.litAt<0)&&Fs(),scrollTo({top:se.names.top+40,behavior:wi?"auto":"smooth"})))};Os();var wo=(i,t=0)=>[{p:[-3.35,1.42,i+t+.22],l:[-6.2,1.16,i],f:50,s:1},{p:[-3.6,1.4,i+t-.12],l:[-6.2,1.14,i],f:50,s:1}],Ji={intro:[{p:[-.62,1.2,4.85],l:[-.74,1.24,0],f:42,s:.9},{p:[0,1.6,6.9],l:[0,1.95,0],f:50,s:0}],door:[{p:[0,1.6,5.4],l:[0,1.95,0],f:52,s:0},{p:[0,1.62,-.9],l:[0,2.1,-9],f:60,s:0}],names:[{p:[0,1.55,-3.7],l:[0,2.7,-10],f:58,s:0},{p:[0,1.7,-4.3],l:[0,2.75,-10],f:56,s:0}],pair:[{p:[.25,1.62,-4.02],l:[0,1.6,-6.7],f:46,s:.95,t:-.12,d:1.1},{p:[-.2,1.52,-4.25],l:[0,1.62,-6.7],f:46,s:.95,t:-.12,d:1.1}],family:[{p:[-1.6,1.9,-5.2],l:[3,2,-11.4],f:50,s:1},{p:[-.9,1.8,-6],l:[3.2,1.7,-10.6],f:50,s:1}],date:[{p:[0,3.5,-4.5],l:[0,0,-6.38],f:46,s:.9,d:1.22},{p:[0,3.35,-4.7],l:[0,0,-6.4],f:46,s:.9,d:1.22}],f0:wo(-4.65,.35),f1:wo(-7.15),f2:wo(-9.65),f3:wo(-12.1,0),muhurta:[{p:[0,1.55,-5.7],l:[0,1.5,-10],f:46,s:1},{p:[0,1.55,-6.2],l:[0,1.5,-10],f:46,s:1}],venue:[{p:[0,18,-4.5],l:[0,0,-8.6],f:42,s:.6,d:1.05},{p:[10,10.5,17],l:[0,2.2,-4],f:42,s:1,d:1.2}],reply:[{p:[.5,1.75,12.6],l:[0,2.15,8.2],f:46,s:1,t:1,d:1.05},{p:[-.25,1.6,12],l:[0,2.2,8.2],f:46,s:1,t:1,d:1.05}]},se={},Us=Object.keys(Ji),Ug=()=>{let i=innerHeight;for(let t of Us){let e=Dt("#"+t).getBoundingClientRect();se[t]={top:e.top+scrollY,h:e.height,end:e.top+scrollY+Math.max(1,e.height-i),say:Dt(`#${t} .say`)}}},To=(i,t,e)=>({p:i.p.map((n,s)=>n+(t.p[s]-n)*e),l:i.l.map((n,s)=>n+(t.l[s]-n)*e),f:i.f+(t.f-i.f)*e,s:i.s+(t.s-i.s)*e,t:(i.t??i.s)+((t.t??t.s)-(i.t??i.s))*e,d:(i.d??1)+((t.d??1)-(i.d??1))*e}),Iu={};function Fg(i,t){let e=To(Ji.intro[0],Ji.intro[1],t);for(let n=Us.length-1;n>=0;n--){let s=Us[n],r=se[s];if(i>=r.top||n===0){let a=Us[n+1];if(s==="intro")return To(e,Ji.door[0],Ce(0,1,on((i-r.top)/(se.door.top-r.top))*t));if(i<=r.end||!a){let o=Ce(0,1,on((i-r.top)/(r.end-r.top))),c=To(...Ji[s],o);return s==="venue"&&(c.p[1]+=7*Math.sin(Math.PI*o),c.p[2]+=5*Math.sin(Math.PI*o)),c}return To(Ji[s][1],Ji[a][0],Ce(0,1,(i-r.end)/(se[a].top-r.end)))}}}var Fu=Dt("#stage"),ge,Ti,Qt,Le=1,Ee=1,fn=!1,Ki,Fn=new k,Ro=new nr,Ne={x:0,y:0,px:0,py:0,on:!1,t:0},sc=()=>{Le=innerWidth,Ee=Math.max(Fu.clientHeight,innerHeight),fn=Le/Ee<1,Ug(),ge&&(ge.setSize(Le,Ee,!1),Qt.aspect=Le/Ee)};function lc(){let i=bi[j.lang];j.in=!0,Dt("#intro h1").textContent=i.come,Dt("#intro h1 + p").textContent=i.scroll}function Fs(){if(j.litAt>0)return;j.litAt=performance.now()/1e3,Dt("#flame").classList.add("out"),Dt("#light").hidden=!0,j.all||document.body.classList.add("wait");let i=(t,e)=>setTimeout(async()=>{for(;!j.all&&et;)await ac();et&&t()},e);i(lc,2400),Xe.bell(1),i(()=>Xe.creak(),2600)}Dt("#light").onclick=Fs;addEventListener("resize",sc);var rc=null,ac=()=>new Promise(i=>{requestAnimationFrame(()=>i()),setTimeout(i,80)});async function Ou(){let i=document.fonts.load('40px "Rozha One"',"\u0936\u0941\u092D").catch(()=>{}),t=et.pair.first(ge);await et.more(),await t,await i,Os(),await ge.compileAsync(Ti,Qt),et.near=Bu();let e=[et.names.group,et.boom.mesh,et.fn.dust,et.pair.group,et.rice.mesh,et.mo.mesh,et.cloth.mesh],n=[et.parts.front,et.parts.wada,et.parts.dhol,...Object.values(et.fl.sets)],s=[];for(let r of[Un.inn,Un.out]){let a=new Xi(256,{generateMipmaps:!0,minFilter:In}),o=new vi(.1,200,a);o.position.copy(r.uC.value),o.coordinateSystem=ge.coordinateSystem,o.updateCoordinateSystem(),o.updateMatrixWorld(!0);for(let c=0;c<6;c++){await ac();let l=e.map(S=>S.visible),h=n.map(S=>S.visible),p=Ds.value,u=ie.uL.value.clone(),g=et.parts.doorL.rotation.y,x=ie.uExp.value;e.forEach(S=>{S.visible=!1}),n.forEach(S=>{S.visible=!0}),et.fl.sets.frame.visible=!1,Ds.value=9,ie.uL.value.set(1,1,1,1),ie.uExp.value=1.3,et.parts.doorL.rotation.y=1.72,et.parts.doorR.rotation.y=-1.72,et.fl.lod(o.position,1.5),a.texture.generateMipmaps=c===5,ge.setRenderTarget(a,c),ge.clear(),ge.render(Ti,o.children[c]),ge.setRenderTarget(null),e.forEach((S,f)=>{S.visible=l[f]}),n.forEach((S,f)=>{S.visible=h[f]}),Ds.value=p,ie.uL.value.copy(u),ie.uExp.value=x,et.parts.doorL.rotation.y=g,et.parts.doorR.rotation.y=-g}s.push(a.texture)}Un.inn.tE.value=s[0],Un.out.tE.value=s[1],await ac(),j.all=!0,document.body.classList.remove("wait"),performance.mark("all"),et.pair.later(ge)}var Bu=()=>[...et.parts.wada.children,...Object.values(et.fl.sets).flatMap(i=>i.children)].filter(i=>i.geometry.boundingSphere),zu=i=>{console.error(i),et=null,document.body.classList.remove("wait"),document.body.classList.add("flat"),Uu(".say").forEach(t=>t.removeAttribute("style")),j.rang=!0,Os(),Dt("#light").hidden=Dt("#lower").hidden=!0,Dt("#veil").classList.add("gone")};try{ge=new xo({canvas:Fu,antialias:!0,powerPreference:"high-performance"}),Ti=new Fi,Qt=new sn(50,1,.08,400),ge.outputColorSpace=Ni;let i=Math.min(screen.width,screen.height)<700;Ki=Math.min(devicePixelRatio,i?1.8:1.6),j.floor=Math.min(Ki,1.2),ge.setPixelRatio(Ki),sc();let t=document.fonts.load('40px "Rozha One"').catch(()=>{}),[e]=await Promise.all([fu(ge,l=>{Dt("#veil i").style.transform=`scaleX(${l})`}),t]);performance.mark("in");let n=pu(),s=yu(e.probe),r=Mu(e.head),a=Su();performance.mark("deco");let o=mu(e.parts,s.sets.frame,ge.capabilities.getMaxAnisotropy()),c=xu(e.probe);et={...e,sk:n,fl:s,fi:r,tw:a,names:bu(),rang:wu(e.probe),cloth:Tu(e.probe,i),rice:Au(e.probe),boom:Eu(),fn:Pu(e.parts,e.probe),pair:o,mo:c,eye:gu(ge)},et.fn.petal((l,h)=>et.rice.shed(l,h)),Ti.add(n,a,e.root,s.group,et.rang.mesh,et.cloth.mesh,et.rice.mesh,et.names.group,et.boom.mesh,et.fn.dust,r,o.group,c.mesh),et.near=Bu(),et.reach=i?2.6:4.6,Os(),sc(),et.cloth.tick(0),await ge.compileAsync(Ti,Qt),ie.uL.value.set(1,1,1,1),Qt.position.set(0,1.6,6),ie.uL.value.set(1,1,1,1),ge.setViewport(0,0,4,4),ge.render(Ti,Qt),ge.setViewport(0,0,Le,Ee),et.eye.draw(0),ie.uL.value.set(0,0,0,0),performance.mark("drawn"),scrollY>innerHeight*.6&&await(rc=Ou())}catch(i){zu(i)}var le=scrollY,oc=performance.now(),nc=0,Lu=0,Du=0,Ao=()=>performance.now()/1e3,Nu=-7.9;function $i(i,t,e){return Ro.setFromCamera(new Wt(i/Le*2-1,1-t/Ee*2),Qt),Ro.ray.intersectPlane(e,new k)}var Og=new Ye(new k(0,1,0),0),Bg=new Ye(new k(0,0,1),9.72),zg=new Ye(new k(0,0,1),10.7);function ku(i){if(!et)return;requestAnimationFrame(ku);let t=Math.min(.05,(i-oc)/1e3);oc=i;let e=Ao(),n=j.all?scrollY:Math.min(scrollY,se.door.top*.4);!j.all&&j.litAt>0&&e-j.litAt>2.2&&(j.litAt=e-2.2),j.forced||(le+=(n-le)*(wi?1:1-Math.exp(-t*7))),Math.abs(n-le)<.3&&(le=n),j.litAt<0&&le>se.door.top*.35&&Fs();for(let w of Us){let y=se[w],d=innerHeight;Iu[w]=on((le-y.top)/(y.end-y.top));let E=w==="intro"?1-Ce(.05,.4,le/d):Ce(-.45,-.12,(le-y.top)/d)*(w==="reply"?1:1-Ce(.02,.35,(le-y.end)/d));y.o!==E&&(y.say.style.setProperty("--o",(y.o=E).toFixed(3)),y.say.style.visibility=E<.01?"hidden":"visible")}let s=j.litAt>0?j.jump?99:e-j.litAt:0,r=ie.uL.value,a=Ce(-.7,.1,(le-se.venue.top)/innerHeight),o=Ce(0,1,on((le-se.venue.top)/(se.reply.top-se.venue.top)));ie.uTime.value=e,Ds.value=s*5,r.x=Ce(.05,1.6,s)*(.97+.03*Math.sin(e*11)),r.y=Ce(1,3,s),r.z=Ce(2.2,4.4,s),r.w=Ce(3,5,s)*(.9+.1*Math.sin(e*9)*Math.sin(e*5.3)),ie.uSky.value.setRGB(.15,.175,.31).lerp(new Xt(.05,.06,.15),o),ie.uFog.value.setRGB(.085,.055,.12).lerp(new Xt(.018,.018,.05),o),et.sk.material.uniforms.uNight.value=o,et.tw.on.value=Ce(1,4,s),ie.uExp.value=1.3+1.15*(1-Ce(.4,3.2,s)),Un.inn.uEnv.value=Math.max(.05,r.z),Un.out.uEnv.value=Math.max(.05,r.y*.9+r.x*.15),et.mo.u.uPx.value=Ee*ge.getPixelRatio();let c=Ce(2.6,6.4,s),l=Fg(le,Ce(.9,4.2,s));et.parts.doorL.rotation.y=1.72*c,et.parts.doorR.rotation.y=-1.72*c;let h=l.p;if(fn)for(let w=0;w<3;w++)h[w]=l.l[w]+(h[w]-l.l[w])*l.d;if(j.orbit&&a>0){let w=j.orbit*Iu.venue*(1-Ce(0,.7,(le-se.venue.end)/innerHeight)),y=h[0],d=h[2]+7;h[0]=y*Math.cos(w)-d*Math.sin(w),h[2]=-7+y*Math.sin(w)+d*Math.cos(w)}let p=wi?0:j.mx=(j.mx??0)+((Ne.x/Le-.5)*(Ne.on?1:0)-(j.mx??0))*.04;Qt.position.set(h[0]+p*.22+(wi?0:Math.sin(e*.4)*.012),h[1]+(wi?0:Math.sin(e*.55)*.01),h[2]),Qt.lookAt(...l.l);let u=Le/Ee;Qt.fov=u<1?2*Math.atan(Math.tan(l.f*Math.PI/360)*Math.min(1.62,u**-.62))*180/Math.PI:l.f*(u<1.4?1.1:1),fn?Qt.setViewOffset(Le,Ee,0,Ee*.15*l.t,Le,Ee):Qt.setViewOffset(Le,Ee,-Le*.17*l.s,0,Le,Ee),Qt.updateProjectionMatrix(),Qt.updateMatrixWorld();let g=h[2]>-3.3||h[1]>5,x=c>0||h[2]<0||h[1]>5;et.parts.front.visible=et.fl.sets.gate.visible=et.fl.sets.leafA.visible=g,et.parts.wada.visible=et.parts.dhol.visible=et.fl.sets.court.visible=et.fl.sets.mandap.visible=et.fl.sets.leafB.visible=x,et.tw.visible=h[1]>3.2||h[2]>0,et.fl.lod(Qt.position,et.reach);for(let w of et.near){let y=w.geometry.boundingSphere.center.distanceTo(Qt.position);w.renderOrder=y<4?0:y<8?.1:.2}let S=et.names,f=le>se.names.top-innerHeight*.9&&le<se.family.top-innerHeight*.3;if(S.group.visible=f,f){let w=le>se.names.top-innerHeight*.45;j.fly=on((j.fly??0)+(w?t*.55:0),0,3),S.u.uFly.value=j.fly;let y=1-Ce(0,.45,(le-se.pair.end)/innerHeight),d=Ce(0,1,on((le-se.names.end)/(se.pair.top-se.names.end)));S.u.uShow.value=Ce(.75,1.75,j.fly)*y,y<.05&&(j.fly=Math.min(j.fly,.9));let E=h[2]-Nu,C=Math.tan(Qt.fov*Math.PI/360)*E,v=Math.min(3.5,C*2*u*.92);S.group.position.set(0,fn?3.25:3.05,Nu);let M=v;if(d>0){let L=2*Math.tan(Qt.fov*Math.PI/360)*1.3,F=(fn?u>.6?.25:Ee<640?.36:.5:.29)*L*u;Fn.set(fn?0:-.58,fn?u>.6?.72:Ee<640?.64:.66:.1,.5).unproject(Qt).sub(Qt.position).normalize();let U=Qt.getWorldDirection(new k);Fn.multiplyScalar(1.3/Fn.dot(U)).add(Qt.position),S.group.position.lerp(Fn,d),M+=(F-M)*d}S.group.scale.setScalar(M),S.group.quaternion.copy(Qt.quaternion),S.u.uPx.value=26*ge.getPixelRatio()*Ee/900*(1-.93*d)}else le<se.names.top&&(j.fly=0);{let w=et.pair,y=le>se.muhurta.top,d=(le-se.pair.top)/innerHeight,E=Ce(-.8,-.1,d)*(1-Ce(.05,.6,(le-se.pair.end)/innerHeight));w.show(y?1:0),w.group.visible=y?le>se.venue.end-innerHeight*.1:E>.002,w.group.visible&&(y?w.group.position.set(0,w.home.y,8.2):w.group.position.set(0,w.home.y+3.4*(1-E),w.home.z),w.tick(t,y?+(le>se.reply.top-innerHeight*.4):+(E>.8),wi))}j.rang&&(et.rang.u.uAll.value=Math.min(1,et.rang.u.uAll.value+t*.6)),et.rang.mesh.visible=x;let m=le>se.names.top-innerHeight;et.cloth.mesh.visible=x&&le>se.f3.top&&(j.wed||le<se.reply.top-innerHeight*.6);let _=S.group.visible?1-.5*S.u.uShow.value:1;r.z*=_,r.w*=_,et.cloth.mesh.visible&&(et.cloth.tick(e),et.rice.tick(t,e));let R=le>se.f0.top-innerHeight&&le<se.muhurta.top;et.fn.tick(t,R),et.fn.u.uPx.value=Ee*ge.getPixelRatio()/Math.tan(Qt.fov*Math.PI/360)/2,R&&et.rice.tick(t,e),et.rice.mesh.visible=j.wed||R&&et.rice.live,j.wed&&le<se.muhurta.top-innerHeight*1.6&&(j.wed=!1,Dt("#cloth").style.touchAction="",et.cloth.reset(),Eo());let T=Ce(-.3,.1,(le-se.reply.top)/innerHeight);if(et.boom.mesh.visible=T>0,T>.6&&e>Du&&!wi&&(Du=e+1.6+Math.random()*1.8,et.boom.fire((Math.random()-(fn?.5:.2))*20,11+Math.random()*7,-12,e)),et.boom.u.uPx.value=7*ge.getPixelRatio()*Ee/900,Ls.forEach((w,y)=>{let d=jl[y];w.vx+=(-d.x*22-w.vx*1.5)*t,w.vy+=(-d.y*22-w.vy*1.5)*t,d.x+=w.vx*t,d.y+=w.vy*t}),j.litAt<0){Fn.set(...et.wick).project(Qt);let w=(Fn.x+1)/2*Le,y=(1-Fn.y)/2*Ee;j.fx===void 0&&(j.fx=w+(fn?Le*.2:150),j.fy=y+(fn?70:90));let d=Ne.on?Ne.x:w+(fn?Le*.2:150)+Math.sin(e*1.1)*8,E=Ne.on?Ne.y:y+80+Math.sin(e*1.7)*7;j.fx+=(d-j.fx)*.22,j.fy+=(E-j.fy)*.22,Dt("#flame").style.transform=`translate(${j.fx.toFixed(1)}px,${j.fy.toFixed(1)}px)`,j.go&&Math.hypot(j.fx-w,j.fy-18-y)<(fn?46:38)&&Fs()}if(ge.render(Ti,Qt),j.lens&&et.eye.draw(e),j.go&&!j.fixed&&!document.hidden&&(nc+=t,++Lu===60)){let w=nc/60,y=d=>{Ki=d,ge.setPixelRatio(d),ge.setSize(Le,Ee,!1)};nc=Lu=0,j.soft?(w>j.soft*.9&&(j.lens=!0),j.soft=0):w>.023&&j.lens&&!j.tried?(j.tried=!0,j.lens=!1,j.soft=w):j.was?(w>j.was[1]*.88&&(y(j.was[0]),j.fixed=!0),j.was=null):w>.023&&Ki>j.floor&&(j.was=[Ki,w],y(Math.max(j.floor,Ki*.85)))}}if(et){et.wick=et.head.samai.find(l=>l[3]<0&&l[0]>-.85)??et.head.samai[0],scrollY>innerHeight*.6&&(j.litAt=.001,j.jump=!0,lc(),Dt("#flame").classList.add("out"),Dt("#light").hidden=!0),requestAnimationFrame(l=>{oc=l,ku(l),setTimeout(()=>{Dt("#veil").classList.add("gone"),j.go=!0,rc||(rc=Ou()).catch(zu)},350)}),addEventListener("pointermove",l=>{let h=l.clientX-Ne.x,p=l.clientY-Ne.y;Ne.x=l.clientX,Ne.y=l.clientY,Ne.on=!0;let u=performance.now();if(Math.min(60,Math.hypot(h,p))<2||u-Ne.t<14)return;Ne.t=u,et.pair.st.i===0&&et.pair.group.visible&&et.pair.push(on(h,-40,40)*.0016);let x=Qt.matrixWorld.elements;Ls.forEach(S=>{let f=Fn.set(S.x,S.y,S.z).project(Qt);if(f.z>1)return;let m=(f.x+1)/2*Le,_=(1-f.y)/2*Ee;Fn.set(S.x,S.y-S.len,S.z).project(Qt);let R=(Fn.x+1)/2*Le,T=(1-Fn.y)/2*Ee,w=on(((Ne.x-m)*(R-m)+(Ne.y-_)*(T-_))/((R-m)**2+(T-_)**2+1),0,1);if(Math.hypot(m+(R-m)*w-Ne.x,_+(T-_)*w-Ne.y)<Math.max(14,Le*.014)){let y=on(h,-40,40)*.028*(.35+.65*w);S.vx+=x[0]*y,S.vy+=x[2]*y}})},{passive:!0}),addEventListener("pointerdown",l=>{Ne.x=l.clientX,Ne.y=l.clientY,Ne.on=!0},{passive:!0}),addEventListener("pointerup",l=>{l.pointerType!=="mouse"&&(Ne.on=!1)});let i=(l,h)=>{let p=Dt(l),u=!1;p.addEventListener("pointerdown",g=>{u=!0,p.setPointerCapture(g.pointerId),h("down",g)}),p.addEventListener("pointermove",g=>h(u?"drag":"over",g));for(let g of["pointerup","pointercancel"])p.addEventListener(g,x=>{u&&h("up",x),u=!1})},t=()=>{j.rang||(j.rang=!0,Dt("#floor").style.touchAction="pan-y",Eo(),Xe.bell(.8,740))};i("#floor",(l,h)=>{if(j.rang||l==="up"||l==="over"&&h.pointerType!=="mouse")return;let p=$i(h.clientX,h.clientY,Og);p&&et.rang.rub(p.x,p.z)>.42&&t()}),Dt("#draw").onclick=t;let e=()=>{et.cloth.drop()&&(j.wed=!0,Dt("#cloth").style.touchAction="pan-y",Eo(),Xe.bell(1),setTimeout(()=>Xe.bell(.8,780),450),setTimeout(()=>Xe.bell(.9,620),950),wi||(setTimeout(()=>et.rice.rain(150),350),setTimeout(()=>n(0,1.3),500)))},n=(l,h)=>et.rice.toss([Qt.position.x+(Math.random()-.5)*.8,Qt.position.y-.75,Qt.position.z-.9],[l,h,-10.7]);Dt("#lower").onclick=e;let s=0;i("#cloth",(l,h)=>{if(j.wed){if(l==="down"){let u=$i(h.clientX,h.clientY,zg);u&&(n(on(u.x,-1.3,1.3),on(u.y,.5,2.2)),Xe.bell(.25,1250))}return}let p=$i(h.clientX,h.clientY,Bg);p&&(l==="down"?(et.cloth.grabAt(p.x,p.y),s=h.clientY):l==="drag"?(et.cloth.move(p.x,p.y),h.clientY-s>Math.min(120,Ee*.13)&&(et.cloth.release(),e())):l==="up"&&et.cloth.release())});let r=new Ye(new k(1,0,0),7),a=new Ye(new k(1,0,0),5.5),o=et.fn,c=0;i("#p0",(l,h)=>{if(l==="over")return;if(l==="up")return o.lift();l==="down"&&o.start();let p=$i(h.clientX,h.clientY,r);p&&o.paint(p.z,p.y)}),i("#p1",(l,h)=>{if(l!=="down"&&l!=="drag"||Ao()-c<.16)return;c=Ao();let p=$i(h.clientX,h.clientY,r);p&&o.throw(p.z,p.y)}),i("#p2",(l,h)=>{if(l!=="down")return;let p=$i(h.clientX,h.clientY,a);p&&o.drum(p.z<o.Z[2]-.05?1:0)}),i("#p3",(l,h)=>{if(l!=="down")return;let p=$i(h.clientX,h.clientY,r);p&&o.rose(on(p.z,o.Z[3]-1,o.Z[3]+1),on(p.y,1.1,2.5))}),Dt("#f0 button").onclick=()=>{o.clear(),o.pattern()},Dt("#f1 button").onclick=()=>o.throw(o.Z[1]+(Math.random()-.5)*1.8,1.1+Math.random()*1.2),Dt("#f2 button").onclick=()=>o.tune(),Dt("#f3 button").onclick=()=>o.rose(o.Z[3],1.7),i("#orbit",(l,h)=>{l==="down"?s=h.clientX:l==="drag"&&(j.orbit=on(j.orbit+(h.clientX-s)/Le*(fn?1.6:2.6),-.3,1.15),s=h.clientX)}),i("#sky",(l,h)=>{if(l!=="down")return;Ro.setFromCamera(new Wt(h.clientX/Le*2-1,1-h.clientY/Ee*2),Qt);let p=Ro.ray.direction,u=(-12-Qt.position.z)/p.z;u>0&&et.boom.fire(Qt.position.x+p.x*u,Math.max(7,Qt.position.y+p.y*u),-12,Ao()),Xe.bell(.3,980)})}window.soh={st:j,W:et,SEC:se,R:ge,cam:Qt,scene:Ti,light:Fs,order:Us,go(i,t=0){let e=se[i];le=e.top+(e.end-e.top)*t,scrollTo({top:le,behavior:"instant"})},lit(){Fs(),j.jump=!0}};(async()=>{for(;et&&!j.all;)await new Promise(i=>setTimeout(i,60));window.ready=!0})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
