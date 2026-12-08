import{$ as ko,$a as Gr,$b as Il,$c as cr,A as Wc,Aa as qo,Ab as Oi,Ac as jr,Ad as ur,B as Xc,Ba as Fi,Bb as ya,Bc as $r,C as qc,Ca as hl,Cb as Sl,Cc as Bi,Cd as Si,D as Kc,Da as ml,Db as Mn,Dc as or,Dd as ns,E as Yc,Ea as gl,Eb as Kt,Ec as un,Ed as Gl,F as jc,Fa as _l,Fb as yt,Fc as $e,Fd as Vl,G as $c,Ga as bt,Gb as Ca,Gc as Ua,Gd as is,H as Zc,Ha as mi,Hb as ot,Hc as Na,Hd as Ei,I as Qc,Ia as gi,Ib as El,Ic as Hi,Id as rs,J as Jc,Ja as vl,Jb as xl,Jc as Fa,Jd as os,K as el,Ka as Ko,Kb as Ml,Kc as ar,Kd as kl,L as tl,La as _i,Lb as zr,Lc as Oa,Ld as zl,M as nl,Ma as Yo,Mb as Tl,Mc as Ba,Md as Ct,N as il,Na as jo,Nb as bl,Nc as Ha,Nd as Wl,O as rl,Oa as Fr,Ob as Wr,Oc as Ga,Od as Xl,P as Bo,Pa as Or,Pb as Al,Pc as Va,Pd as ql,Q as ol,Qa as Br,Qb as La,Qc as ka,Qd as Kl,R as al,Ra as Hr,Rb as Pa,Rc as za,Rd as Yl,S as sl,Sa as $o,Sb as Rl,Sc as Wa,Sd as jl,T as cl,Ta as Zo,Tb as wl,Tc as Xa,Td as $l,U as ll,Ua as Qo,Ub as Ia,Uc as sr,V as fl,Va as Jo,Vb as Je,Vc as Nl,Vd as as,W as ul,Wa as ea,Wb as ut,Wc as qa,Wd as Zl,X as Jt,Xa as ta,Xb as yl,Xc as Tn,Xd as Ql,Y as Ho,Ya as na,Yb as Cl,Yc as Ka,Yd as Jl,Z as Go,Za as ia,Zb as Ll,_ as Vo,_a as ra,_b as Pl,a as Pc,aa as ui,ab as oa,ac as Qn,b as Ic,ba as di,bb as aa,bc as at,bd as lr,ca as zo,cb as sa,cc as Xr,cd as Zr,d as Dc,da as Ui,db as ca,dc as se,dd as kt,e as Uo,ea as pi,eb as la,ec as Ke,ed as Ya,f as Uc,fa as $n,fb as fa,fc as st,fd as Fl,g as fi,ga as Dr,gb as ua,gc as zn,gd as dn,h as Nc,ha as er,hb as da,hc as Vt,hd as Ol,i as Ii,ia as Ln,ib as pa,ic as Yt,id as Un,j as Cn,ja as Pn,jb as ha,jc as Da,jd as pn,k as qt,ka as Ur,kb as ma,kc as Jn,kd as Bl,l as Ht,la as en,lb as ga,lc as ln,ld as Hl,m as sn,ma as Nr,mb as _a,mc as Dl,md as ja,n as Ji,na as hi,nb as va,nc as qr,nd as Qr,o as No,oa as it,ob as Sa,oc as tn,od as Jr,p as Fo,pa as Ni,pb as Ea,pc as Kr,pd as eo,q as Oo,qa as In,qb as xa,qc as Fe,qd as $a,r as Fc,ra as xn,rb as Ma,rc as ir,rd as Za,s as Di,sa as dl,sb as Ta,sc as Dn,sd as to,t as Oc,ta as pl,tb as ba,tc as ei,td as Qa,u as Bc,ua as tr,ub as Vr,uc as At,ud as Ja,v as Hc,va as Wo,vb as Aa,vc as Ul,vd as es,w as Gc,wa as Zn,wb as Ra,wc as Yr,wd as Wn,x as Vc,xa as cn,xb as kr,xc as fn,xd as fr,y as kc,ya as _t,yb as wa,yc as rr,yd as ts,z as zc,za as Xo,zb as nr,zc as Rt,zd as vi}from"./chunk-FDEQBSY6.js";import{d as wc,e as yc,f as Cc,g as Lc}from"./chunk-DHAQAJ2B.js";var ef=e=>Uint8Array.from(atob(e),n=>n.charCodeAt(0));function tf(e){let n=e.attributes.position,t=e.attributes.normal,i=e.index;if(!t)return e;let r=f=>i?i.getX(f):f,o=i?i.count:n.count,a=new se,s=new se,c=new se,l=new se,v=new se,h=0,u=0;for(let f=0;f<o;f+=3){a.fromBufferAttribute(n,r(f)),s.fromBufferAttribute(n,r(f+1)).sub(a),c.fromBufferAttribute(n,r(f+2)).sub(a),s.cross(c),l.fromBufferAttribute(t,r(f)).add(v.fromBufferAttribute(t,r(f+1))).add(v.fromBufferAttribute(t,r(f+2)));let m=s.dot(l);Math.abs(m)<1e-12||(u++,m<0&&h++)}if(!u||h<u)return e;if(i)for(let f=0;f<o;f+=3){let m=i.getX(f+1);i.setX(f+1,i.getX(f+2)),i.setX(f+2,m)}else for(let f of Object.values(e.attributes))for(let m=0;m<o;m+=3)for(let b=0;b<f.itemSize;b++){let p=f.getComponent(m+1,b);f.setComponent(m+1,b,f.getComponent(m+2,b)),f.setComponent(m+2,b,p)}return e.userData.livRewound=u,e}function nf(e){let n=e.attributes.position,t=e.attributes.normal,i=e.index;if(!t)return e;let r=f=>i?i.getX(f):f,o=i?i.count:n.count,a=new Map,s=new se,c=new se,l=new se,v=new se,h=new se;for(let f=0;f<o;f+=3){let m=[r(f),r(f+1),r(f+2)];s.fromBufferAttribute(n,m[0]),c.fromBufferAttribute(n,m[1]).sub(s),l.fromBufferAttribute(n,m[2]).sub(s),c.cross(l);let b=c.length(),p=-1;if(b>1e-12){c.divideScalar(b);let d=[c.x,c.y,c.z],R=d.map(Math.abs).indexOf(Math.max(...d.map(Math.abs)));v.fromBufferAttribute(t,m[0]).add(h.fromBufferAttribute(t,m[1])).add(h.fromBufferAttribute(t,m[2])),Math.abs(d[R])>.99985&&(p=R*2+(d[R]*[v.x,v.y,v.z][R]>0?d[R]>0?1:0:d[R]>0?0:1))}for(let d of m){let R=a.get(d);a.set(d,R===void 0||R===p?p:-1)}}let u=0;for(let[f,m]of a){if(m<0)continue;let b=[0,0,0];b[m>>1]=m&1?1:-1,t.setXYZ(f,...b),u++}return u&&(t.needsUpdate=!0),e}function ss(e,n=t=>t){let t=n(new Rt);for(let[i,r]of[["position",3],["normal",3],["uv",2],["uv1",2],["color",3]])e[i]?.length&&t.setAttribute(i,e.prepared?new At(e[i],r):new fn(e[i],r));e.index&&t.setIndex(e.prepared?new At(e.index,1):new Yr(e.index,1));for(let i of e.groups||[])t.addGroup(i.start,i.count,i.materialIndex);return e.prepared?(e.boundingSphere?t.boundingSphere=new rr(new se(...e.boundingSphere.center),e.boundingSphere.radius):t.computeBoundingSphere(),t):(t.computeBoundingSphere(),nf(tf(t)))}function rf(e,n,t=i=>i){if(n.preparedGeometry)return ss(n.preparedGeometry,t);let i=ef(n.indicesU32),r=ef(n.uv1U16);if(i.byteLength%4||r.byteLength%2)throw Error("Buffers compactos inválidos.");let o=new Uint32Array(i.buffer),a=new Uint16Array(r.buffer);if(o.length!==n.triangleCount*3||a.length!==o.length*2||n.sourceVertexCount!==e.position.length/3||n.sourceGeometrySHA256!==e.sha256)throw Error("UV compacto não pertence à geometria original.");let s=t(new Rt);for(let[c,l]of[["position",3],["normal",3],["uv",2],["color",3]])if(e[c]?.length){let v=new Float32Array(o.length*l);for(let h=0;h<o.length;h++){if(o[h]>=n.sourceVertexCount)throw Error("Índice compacto fora da fonte.");for(let u=0;u<l;u++)v[h*l+u]=e[c][o[h]*l+u]}s.setAttribute(c,new At(v,l))}s.setAttribute("uv1",new At(Float32Array.from(a,c=>c/65535),2));for(let c of n.groups)s.addGroup(c.start,c.count,c.materialIndex);return s.computeBoundingSphere(),nf(tf(s))}var of=new TextDecoder;function af(e,{sourceSHA:n,compactSHA:t}){if(e.length<12||of.decode(e.subarray(0,8))!=="LIVBUF01")throw Error("Cena binária interior inválida.");let i=new DataView(e.buffer,e.byteOffset,e.byteLength).getUint32(8,!0),r=12+i+3&-4;if(r>e.length||i>16*1024*1024)throw Error("Cabeçalho binário interior inválido.");let o=JSON.parse(of.decode(e.subarray(12,12+i)));if(o.schema!=="liv-prepared-interior-v1"||o.sourceSHA256!==n||o.compactSHA256!==t)throw Error("Cena binária de outra revisão.");let a=l=>{if(!Number.isSafeInteger(l?.offset)||!Number.isSafeInteger(l?.length)||l.offset<0||l.length<0||!["f32","u32","u8"].includes(l.type))throw Error("Buffer interior inválido.");let v={f32:Float32Array,u32:Uint32Array,u8:Uint8Array}[l.type],h=r+l.offset,u=l.length*v.BYTES_PER_ELEMENT;if(h+u>e.length||(e.byteOffset+h)%v.BYTES_PER_ELEMENT)throw Error("Buffer interior fora do arquivo.");return new v(e.buffer,e.byteOffset+h,l.length)},s=l=>{for(let v of["position","normal","uv","uv1","color","index"])l[v]&&(l[v]=a(l[v]));return l},c=o.scene;for(let l of Object.values(c.geometries))s(l);for(let l of Object.values(c.textures||{}))l.preparedPNG&&(l.preparedPNG=a(l.preparedPNG));for(let l of c.preparedBake.objects)s(l.preparedGeometry);return c}function yf(){let e=null,n=!1,t=null,i=null;function r(o,a){i=e.requestAnimationFrame(r),t(o,a)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(o){t=o},setContext:function(o){e=o}}}function Wu(e){let n=new WeakMap;function t(s,c){let l=s.array,v=s.usage,h=l.byteLength,u=e.createBuffer();e.bindBuffer(c,u),e.bufferData(c,l,v),s.onUploadCallback();let f;if(l instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=e.HALF_FLOAT;else if(l instanceof Uint16Array)s.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=e.SHORT;else if(l instanceof Uint32Array)f=e.UNSIGNED_INT;else if(l instanceof Int32Array)f=e.INT;else if(l instanceof Int8Array)f=e.BYTE;else if(l instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:s.version,size:h}}function i(s,c,l){let v=c.array,h=c.updateRanges;if(e.bindBuffer(l,s),h.length===0)e.bufferSubData(l,0,v);else{h.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<h.length;f++){let m=h[u],b=h[f];b.start<=m.start+m.count+1?m.count=Math.max(m.count,b.start+b.count-m.start):(++u,h[u]=b)}h.length=u+1;for(let f=0,m=h.length;f<m;f++){let b=h[f];e.bufferSubData(l,b.start*v.BYTES_PER_ELEMENT,v,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);let c=n.get(s);c&&(e.deleteBuffer(c.buffer),n.delete(s))}function a(s,c){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let v=n.get(s);(!v||v.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let l=n.get(s);if(l===void 0)n.set(s,t(s,c));else if(l.version<s.version){if(l.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,s,c),l.version=s.version}}return{get:r,remove:o,update:a}}var Xu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qu=`#ifdef USE_ALPHAHASH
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
#endif`,Ku=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ju=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$u=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zu=`#ifdef USE_AOMAP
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
#endif`,Qu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ju=`#ifdef USE_BATCHING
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
#endif`,ed=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,td=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,id=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rd=`#ifdef USE_IRIDESCENCE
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
#endif`,od=`#ifdef USE_BUMPMAP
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
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hd=`#define PI 3.141592653589793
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
} // validated`,md=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gd=`vec3 transformedNormal = objectNormal;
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
#endif`,_d=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ed=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Md=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Td=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Ad=`#ifdef USE_ENVMAP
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
#endif`,Rd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wd=`#ifdef USE_ENVMAP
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
#endif`,yd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ld=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Id=`#ifdef USE_GRADIENTMAP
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
}`,Dd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ud=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Od=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kd=`PhysicalMaterial material;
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
#endif`,zd=`uniform sampler2D dfgLUT;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
}`,Wd=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xd=`#if defined( RE_IndirectDiffuse )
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
#endif`,qd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kd=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Yd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$d=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tp=`#if defined( USE_POINTS_UV )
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
#endif`,np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,op=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`#ifdef USE_MORPHTARGETS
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
#endif`,cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hp=`#ifdef USE_NORMALMAP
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
#endif`,mp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_p=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ep=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lp=`float getShadowMask() {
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
}`,Pp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ip=`#ifdef USE_SKINNING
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
#endif`,Dp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Op=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qp=`uniform sampler2D t2D;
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`#include <common>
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
}`,Qp=`#if DEPTH_PACKING == 3200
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
}`,Jp=`#define DISTANCE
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
}`,eh=`#define DISTANCE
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
}`,th=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ih=`uniform float scale;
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
}`,rh=`uniform vec3 diffuse;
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
}`,oh=`#include <common>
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
}`,ah=`uniform vec3 diffuse;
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
}`,sh=`#define LAMBERT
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
}`,ch=`#define LAMBERT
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
}`,lh=`#define MATCAP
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
}`,fh=`#define MATCAP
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
}`,uh=`#define NORMAL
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
}`,dh=`#define NORMAL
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
}`,ph=`#define PHONG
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
}`,hh=`#define PHONG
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
}`,mh=`#define STANDARD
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
}`,gh=`#define STANDARD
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
}`,_h=`#define TOON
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
}`,vh=`#define TOON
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
}`,Sh=`uniform float size;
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
}`,Eh=`uniform vec3 diffuse;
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
}`,xh=`#include <common>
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
}`,Mh=`uniform vec3 color;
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
}`,Th=`uniform float rotation;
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
}`,bh=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:Xu,alphahash_pars_fragment:qu,alphamap_fragment:Ku,alphamap_pars_fragment:Yu,alphatest_fragment:ju,alphatest_pars_fragment:$u,aomap_fragment:Zu,aomap_pars_fragment:Qu,batching_pars_vertex:Ju,batching_vertex:ed,begin_vertex:td,beginnormal_vertex:nd,bsdfs:id,iridescence_fragment:rd,bumpmap_pars_fragment:od,clipping_planes_fragment:ad,clipping_planes_pars_fragment:sd,clipping_planes_pars_vertex:cd,clipping_planes_vertex:ld,color_fragment:fd,color_pars_fragment:ud,color_pars_vertex:dd,color_vertex:pd,common:hd,cube_uv_reflection_fragment:md,defaultnormal_vertex:gd,displacementmap_pars_vertex:_d,displacementmap_vertex:vd,emissivemap_fragment:Sd,emissivemap_pars_fragment:Ed,colorspace_fragment:xd,colorspace_pars_fragment:Md,envmap_fragment:Td,envmap_common_pars_fragment:bd,envmap_pars_fragment:Ad,envmap_pars_vertex:Rd,envmap_physical_pars_fragment:Od,envmap_vertex:wd,fog_vertex:yd,fog_pars_vertex:Cd,fog_fragment:Ld,fog_pars_fragment:Pd,gradientmap_pars_fragment:Id,lightmap_pars_fragment:Dd,lights_lambert_fragment:Ud,lights_lambert_pars_fragment:Nd,lights_pars_begin:Fd,lights_toon_fragment:Bd,lights_toon_pars_fragment:Hd,lights_phong_fragment:Gd,lights_phong_pars_fragment:Vd,lights_physical_fragment:kd,lights_physical_pars_fragment:zd,lights_fragment_begin:Wd,lights_fragment_maps:Xd,lights_fragment_end:qd,lightprobes_pars_fragment:Kd,logdepthbuf_fragment:Yd,logdepthbuf_pars_fragment:jd,logdepthbuf_pars_vertex:$d,logdepthbuf_vertex:Zd,map_fragment:Qd,map_pars_fragment:Jd,map_particle_fragment:ep,map_particle_pars_fragment:tp,metalnessmap_fragment:np,metalnessmap_pars_fragment:ip,morphinstance_vertex:rp,morphcolor_vertex:op,morphnormal_vertex:ap,morphtarget_pars_vertex:sp,morphtarget_vertex:cp,normal_fragment_begin:lp,normal_fragment_maps:fp,normal_pars_fragment:up,normal_pars_vertex:dp,normal_vertex:pp,normalmap_pars_fragment:hp,clearcoat_normal_fragment_begin:mp,clearcoat_normal_fragment_maps:gp,clearcoat_pars_fragment:_p,iridescence_pars_fragment:vp,opaque_fragment:Sp,packing:Ep,premultiplied_alpha_fragment:xp,project_vertex:Mp,dithering_fragment:Tp,dithering_pars_fragment:bp,roughnessmap_fragment:Ap,roughnessmap_pars_fragment:Rp,shadowmap_pars_fragment:wp,shadowmap_pars_vertex:yp,shadowmap_vertex:Cp,shadowmask_pars_fragment:Lp,skinbase_vertex:Pp,skinning_pars_vertex:Ip,skinning_vertex:Dp,skinnormal_vertex:Up,specularmap_fragment:Np,specularmap_pars_fragment:Fp,tonemapping_fragment:Op,tonemapping_pars_fragment:Bp,transmission_fragment:Hp,transmission_pars_fragment:Gp,uv_pars_fragment:Vp,uv_pars_vertex:kp,uv_vertex:zp,worldpos_vertex:Wp,background_vert:Xp,background_frag:qp,backgroundCube_vert:Kp,backgroundCube_frag:Yp,cube_vert:jp,cube_frag:$p,depth_vert:Zp,depth_frag:Qp,distance_vert:Jp,distance_frag:eh,equirect_vert:th,equirect_frag:nh,linedashed_vert:ih,linedashed_frag:rh,meshbasic_vert:oh,meshbasic_frag:ah,meshlambert_vert:sh,meshlambert_frag:ch,meshmatcap_vert:lh,meshmatcap_frag:fh,meshnormal_vert:uh,meshnormal_frag:dh,meshphong_vert:ph,meshphong_frag:hh,meshphysical_vert:mh,meshphysical_frag:gh,meshtoon_vert:_h,meshtoon_frag:vh,points_vert:Sh,points_frag:Eh,shadow_vert:xh,shadow_frag:Mh,sprite_vert:Th,sprite_frag:bh},ve={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new se},probesMax:{value:new se},probesResolution:{value:new se}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Fn={basic:{uniforms:kt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:kt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:kt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:kt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:kt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:kt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:kt([ve.points,ve.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:kt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:kt([ve.common,ve.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:kt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:kt([ve.sprite,ve.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distance:{uniforms:kt([ve.common,ve.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distance_vert,fragmentShader:ze.distance_frag},shadow:{uniforms:kt([ve.lights,ve.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Fn.physical={uniforms:kt([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var no={r:0,b:0,g:0},Ah=new ln,Cf=new Ke;Cf.set(-1,0,0,0,1,0,0,0,1);function Rh(e,n,t,i,r,o){let a=new Fe(0),s=r===!0?0:1,c,l,v=null,h=0,u=null;function f(R){let A=R.isScene===!0?R.background:null;if(A&&A.isTexture){let E=R.backgroundBlurriness>0;A=n.get(A,E)}return A}function m(R){let A=!1,E=f(R);E===null?p(a,s):E&&E.isColor&&(p(E,1),A=!0);let x=e.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(e.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function b(R,A){let E=f(A);E&&(E.isCubeTexture||E.mapping===er)?(l===void 0&&(l=new $e(new Tn(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Zr(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(x,M,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=E,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ah.makeRotationFromEuler(A.backgroundRotation)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Cf),l.material.toneMapped=st.getTransfer(E.colorSpace)!==ot,(v!==E||h!==E.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,v=E,h=E.version,u=e.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new $e(new lr(2,2),new dn({name:"BackgroundMaterial",uniforms:Zr(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=st.getTransfer(E.colorSpace)!==ot,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(v!==E||h!==E.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,v=E,h=E.version,u=e.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function p(R,A){R.getRGB(no,Ya(e)),t.buffers.color.setClear(no.r,no.g,no.b,A,o)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(R,A=1){a.set(R),s=A,p(a,s)},getClearAlpha:function(){return s},setClearAlpha:function(R){s=R,p(a,s)},render:m,addToRenderList:b,dispose:d}}function wh(e,n){let t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=u(null),o=r,a=!1;function s(I,P,D,L,G){let k=!1,Z=h(I,L,D,P);o!==Z&&(o=Z,l(o.object)),k=f(I,L,D,G),k&&m(I,L,D,G),G!==null&&n.update(G,e.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,E(I,P,D,L),G!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(G).buffer))}function c(){return e.createVertexArray()}function l(I){return e.bindVertexArray(I)}function v(I){return e.deleteVertexArray(I)}function h(I,P,D,L){let G=L.wireframe===!0,k=i[P.id];k===void 0&&(k={},i[P.id]=k);let Z=I.isInstancedMesh===!0?I.id:0,H=k[Z];H===void 0&&(H={},k[Z]=H);let q=H[D.id];q===void 0&&(q={},H[D.id]=q);let z=q[G];return z===void 0&&(z=u(c()),q[G]=z),z}function u(I){let P=[],D=[],L=[];for(let G=0;G<t;G++)P[G]=0,D[G]=0,L[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:L,object:I,attributes:{},index:null}}function f(I,P,D,L){let G=o.attributes,k=P.attributes,Z=0,H=D.getAttributes();for(let q in H)if(H[q].location>=0){let te=G[q],j=k[q];if(j===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),te===void 0||te.attribute!==j||j&&te.data!==j.data)return!0;Z++}return o.attributesNum!==Z||o.index!==L}function m(I,P,D,L){let G={},k=P.attributes,Z=0,H=D.getAttributes();for(let q in H)if(H[q].location>=0){let te=k[q];te===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(te=I.instanceColor));let j={};j.attribute=te,te&&te.data&&(j.data=te.data),G[q]=j,Z++}o.attributes=G,o.attributesNum=Z,o.index=L}function b(){let I=o.newAttributes;for(let P=0,D=I.length;P<D;P++)I[P]=0}function p(I){d(I,0)}function d(I,P){let D=o.newAttributes,L=o.enabledAttributes,G=o.attributeDivisors;D[I]=1,L[I]===0&&(e.enableVertexAttribArray(I),L[I]=1),G[I]!==P&&(e.vertexAttribDivisor(I,P),G[I]=P)}function R(){let I=o.newAttributes,P=o.enabledAttributes;for(let D=0,L=P.length;D<L;D++)P[D]!==I[D]&&(e.disableVertexAttribArray(D),P[D]=0)}function A(I,P,D,L,G,k,Z){Z===!0?e.vertexAttribIPointer(I,P,D,G,k):e.vertexAttribPointer(I,P,D,L,G,k)}function E(I,P,D,L){b();let G=L.attributes,k=D.getAttributes(),Z=P.defaultAttributeValues;for(let H in k){let q=k[H];if(q.location>=0){let z=G[H];if(z===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(z=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(z=I.instanceColor)),z!==void 0){let te=z.normalized,j=z.itemSize,Q=n.get(z);if(Q===void 0)continue;let Me=Q.buffer,fe=Q.type,oe=Q.bytesPerElement,O=fe===e.INT||fe===e.UNSIGNED_INT||z.gpuType===Wo;if(z.isInterleavedBufferAttribute){let K=z.data,J=K.stride,ge=z.offset;if(K.isInstancedInterleavedBuffer){for(let le=0;le<q.locationSize;le++)d(q.location+le,K.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let le=0;le<q.locationSize;le++)p(q.location+le);e.bindBuffer(e.ARRAY_BUFFER,Me);for(let le=0;le<q.locationSize;le++)A(q.location+le,j/q.locationSize,fe,te,J*oe,(ge+j/q.locationSize*le)*oe,O)}else{if(z.isInstancedBufferAttribute){for(let K=0;K<q.locationSize;K++)d(q.location+K,z.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let K=0;K<q.locationSize;K++)p(q.location+K);e.bindBuffer(e.ARRAY_BUFFER,Me);for(let K=0;K<q.locationSize;K++)A(q.location+K,j/q.locationSize,fe,te,j*oe,j/q.locationSize*K*oe,O)}}else if(Z!==void 0){let te=Z[H];if(te!==void 0)switch(te.length){case 2:e.vertexAttrib2fv(q.location,te);break;case 3:e.vertexAttrib3fv(q.location,te);break;case 4:e.vertexAttrib4fv(q.location,te);break;default:e.vertexAttrib1fv(q.location,te)}}}}R()}function x(){S();for(let I in i){let P=i[I];for(let D in P){let L=P[D];for(let G in L){let k=L[G];for(let Z in k)v(k[Z].object),delete k[Z];delete L[G]}}delete i[I]}}function M(I){if(i[I.id]===void 0)return;let P=i[I.id];for(let D in P){let L=P[D];for(let G in L){let k=L[G];for(let Z in k)v(k[Z].object),delete k[Z];delete L[G]}}delete i[I.id]}function w(I){for(let P in i){let D=i[P];for(let L in D){let G=D[L];if(G[I.id]===void 0)continue;let k=G[I.id];for(let Z in k)v(k[Z].object),delete k[Z];delete G[I.id]}}}function g(I){for(let P in i){let D=i[P],L=I.isInstancedMesh===!0?I.id:0,G=D[L];if(G!==void 0){for(let k in G){let Z=G[k];for(let H in Z)v(Z[H].object),delete Z[H];delete G[k]}delete D[L],Object.keys(D).length===0&&delete i[P]}}}function S(){y(),a=!0,o!==r&&(o=r,l(o.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:S,resetDefaultState:y,dispose:x,releaseStatesOfGeometry:M,releaseStatesOfObject:g,releaseStatesOfProgram:w,initAttributes:b,enableAttribute:p,disableUnusedAttributes:R}}function yh(e,n,t){let i;function r(c){i=c}function o(c,l){e.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,v){v!==0&&(e.drawArraysInstanced(i,c,l,v),t.update(l,i,v))}function s(c,l,v){if(v===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,v);let u=0;for(let f=0;f<v;f++)u+=l[f];t.update(u,i,1)}this.setMode=r,this.render=o,this.renderInstances=a,this.renderMultiDraw=s}function Ch(e,n,t,i){let r;function o(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){let w=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(w){return!(w!==bt&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(w){let g=w===_t&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(w!==xn&&w!==cn&&!g&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",v=c(l);v!==l&&(Je("WebGLRenderer:",l,"not supported, using",v,"instead."),l=v);let h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),R=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),A=e.getParameter(e.MAX_VARYING_VECTORS),E=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),M=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:R,maxVaryings:A,maxFragmentUniforms:E,maxSamples:x,samples:M}}function Lh(e){let n=this,t=null,i=0,r=!1,o=!1,a=new Bi,s=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||i!==0||r;return r=u,i=h.length,f},this.beginShadows=function(){o=!0,v(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){t=v(h,u,0)},this.setState=function(h,u,f){let m=h.clippingPlanes,b=h.clipIntersection,p=h.clipShadows,d=e.get(h);if(!r||m===null||m.length===0||o&&!p)o?v(null):l();else{let R=o?0:i,A=R*4,E=d.clippingState||null;c.value=E,E=v(m,u,A,f);for(let x=0;x!==A;++x)E[x]=t[x];d.clippingState=E,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=R}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function v(h,u,f,m){let b=h!==null?h.length:0,p=null;if(b!==0){if(p=c.value,m!==!0||p===null){let d=f+b*4,R=u.matrixWorldInverse;s.getNormalMatrix(R),(p===null||p.length<d)&&(p=new Float32Array(d));for(let A=0,E=f;A!==b;++A,E+=4)a.copy(h[A]).applyMatrix4(R,s),a.normal.toArray(p,E),p[E+3]=a.constant}c.value=p,c.needsUpdate=!0}return n.numPlanes=b,n.numIntersection=0,p}}var Vi=4,Ph=6,Ih=20,Dh=256,dr=new vi,sf=new Fe,cs=null,ls=0,fs=0,us=!1,Uh=new se,xi=new se,ro=class{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,t=0,i=.1,r=100,o={}){let{size:a=256,position:s=Uh}=o;cs=this._renderer.getRenderTarget(),ls=this._renderer.getActiveCubeFace(),fs=this._renderer.getActiveMipmapLevel(),us=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(n,i,r,c,s),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(cs,ls,fs),this._renderer.xr.enabled=us,n.scissorTest=!1,Gi(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Ui||n.mapping===pi?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),cs=this._renderer.getRenderTarget(),ls=this._renderer.getActiveCubeFace(),fs=this._renderer.getActiveMipmapLevel(),us=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:it,minFilter:it,generateMipmaps:!1,type:_t,format:bt,colorSpace:yt,depthBuffer:!1},r=cf(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cf(n,t,i);let{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Nh(o)),this._blurMaterial=Oh(o,n,t),this._ggxMaterial=Fh(o,n,t)}return r}_compileMaterial(n){let t=new $e(new Rt,n);this._renderer.compile(t,dr)}_sceneToCubeUV(n,t,i,r,o){let c=new Wn(90,1,t,i),l=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(sf),h.toneMapping=Jt,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $e(new Tn,new un({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,p=b.material,d=!1,R=n.background;R?R.isColor&&(p.color.copy(R),n.background=null,d=!0):(p.color.copy(sf),d=!0);for(let A=0;A<6;A++){let E=A%3;E===0?(c.up.set(0,l[A],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+v[A],o.y,o.z)):E===1?(c.up.set(0,0,l[A]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+v[A],o.z)):(c.up.set(0,l[A],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+v[A]));let x=this._cubeSize;Gi(r,E*x,A>2?x:0,x,x),h.setRenderTarget(r),d&&h.render(b,c),h.render(n,c)}h.toneMapping=f,h.autoClear=u,n.background=R}_textureToCubeUV(n,t){let i=this._renderer,r=n.mapping===Ui||n.mapping===pi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ff()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lf());let o=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=o;let s=o.uniforms;s.envMap.value=n;let c=this._cubeSize;Gi(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,dr)}_applyPMREM(n){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let o=1;o<r;o++)this._applyGGXFilter(n,o-1,o);t.autoClear=i}_applyGGXFilter(n,t,i){let r=this._renderer,o=this._pingPongRenderTarget,a=this._ggxMaterial,s=this._lodMeshes[i];s.material=a;let c=a.uniforms,l=i/(this._lodMeshes.length-1),v=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-v*v),u=l*1.25,f=h*u,{_lodMax:m}=this,b=this._sizeLods[i],p=3*b*(i>m-Vi?i-m+Vi:0),d=4*(this._cubeSize-b);c.envMap.value=n.texture,c.roughness.value=f,c.mipInt.value=m-t,Gi(o,p,d,3*b,2*b),r.setRenderTarget(o),r.render(s,dr),c.envMap.value=o.texture,c.roughness.value=0,c.mipInt.value=m-i,Gi(n,p,d,3*b,2*b),r.setRenderTarget(n),r.render(s,dr)}_blur(n,t,i,r){let o=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(n,o,t,i,a),this._blurPass(o,n,i,i,a)}_blurPass(n,t,i,r,o){let a=this._renderer,s=this._blurMaterial,c=this._lodMeshes[r];c.material=s;let l=s.uniforms;l.envMap.value=n.texture,l.sigma.value=o,l.mipInt.value=this._lodMax-i;let v=this._sizeLods[r],h=3*v*(r>this._lodMax-Vi?r-this._lodMax+Vi:0),u=4*(this._cubeSize-v);Gi(t,h,u,3*v,2*v),a.setRenderTarget(t),a.render(c,dr)}};function Nh(e){let n=[],t=[],i=e,r=e-Vi+1+Ph;for(let o=0;o<r;o++){let a=Math.pow(2,i);n.push(a);let s=1/(a-2),c=-s,l=1+s,v=[c,c,l,c,l,l,c,c,l,l,c,l],h=6,u=6,f=3,m=new Float32Array(f*u*h),b=new Float32Array(f*u*h);for(let d=0;d<h;d++){let R=d%3*2/3-1,A=d>2?0:-1,E=[R,A,0,R+2/3,A,0,R+2/3,A+1,0,R,A,0,R+2/3,A+1,0,R,A+1,0];m.set(E,f*u*d);for(let x=0;x<u;x++){let M=v[x*2]*2-1,w=v[x*2+1]*2-1;d===0?xi.set(1,w,M):d===1?xi.set(-M,1,-w):d===2?xi.set(-M,w,1):d===3?xi.set(-1,w,-M):d===4?xi.set(-M,-1,w):xi.set(M,w,-1),xi.toArray(b,(d*u+x)*f)}}let p=new Rt;p.setAttribute("position",new At(m,f)),p.setAttribute("outputDirection",new At(b,f)),t.push(new $e(p,null)),i>Vi&&i--}return{lodMeshes:t,sizeLods:n}}function cf(e,n,t){let i=new Yt(e,n,t);return i.texture.mapping=er,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Gi(e,n,t,i,r){e.viewport.set(n,t,i,r),e.scissor.set(n,t,i,r)}function Fh(e,n,t){return new dn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Dh,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:so(),fragmentShader:`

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
		`,blending:sn,depthTest:!1,depthWrite:!1})}function Oh(e,n,t){return new dn({name:"SphericalGaussianBlur",defines:{SAMPLES:Ih,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:so(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:sn,depthTest:!1,depthWrite:!1})}function lf(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:so(),fragmentShader:`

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
		`,blending:sn,depthTest:!1,depthWrite:!1})}function ff(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:so(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:sn,depthTest:!1,depthWrite:!1})}function so(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var oo=class extends Yt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;let i={width:n,height:n,depth:1},r=[i,i,i,i,i,i];this.texture=new Xa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Tn(5,5,5),o=new dn({name:"CubemapFromEquirect",uniforms:Zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:sn});o.uniforms.tEquirect.value=t;let a=new $e(r,o),s=t.minFilter;return t.minFilter===In&&(t.minFilter=it),new Gl(1,10,this).update(n,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(n,t=!0,i=!0,r=!0){let o=n.getRenderTarget();for(let a=0;a<6;a++)n.setRenderTarget(this,a),n.clear(t,i,r);n.setRenderTarget(o)}};function Bh(e){let n=new WeakMap,t=new WeakMap,i=null;function r(u,f=!1){return u==null?null:f?a(u):o(u)}function o(u){if(u&&u.isTexture){let f=u.mapping;if(f===$n||f===Dr)if(n.has(u)){let m=n.get(u).texture;return s(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let b=new oo(m.height);return b.fromEquirectangularTexture(e,u),n.set(u,b),u.addEventListener("dispose",l),s(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let f=u.mapping,m=f===$n||f===Dr,b=f===Ui||f===pi;if(m||b){let p=t.get(u),d=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return i===null&&(i=new ro(e)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let R=u.image;return m&&R&&R.height>0||b&&R&&c(R)?(i===null&&(i=new ro(e)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",v),p.texture):null}}}return u}function s(u,f){return f===$n?u.mapping=Ui:f===Dr&&(u.mapping=pi),u}function c(u){let f=0,m=6;for(let b=0;b<m;b++)u[b]!==void 0&&f++;return f===m}function l(u){let f=u.target;f.removeEventListener("dispose",l);let m=n.get(f);m!==void 0&&(n.delete(f),m.dispose())}function v(u){let f=u.target;f.removeEventListener("dispose",v);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function Hh(e){let n={};function t(i){if(n[i]!==void 0)return n[i];let r=e.getExtension(i);return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&yl("WebGLRenderer: "+i+" extension not supported."),r}}}function Gh(e,n,t,i){let r={},o=new WeakMap;function a(h){let u=h.target;u.index!==null&&n.remove(u.index);for(let m in u.attributes)n.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete r[u.id];let f=o.get(u);f&&(n.remove(f),o.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function s(h,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function c(h){let u=h.attributes;for(let f in u)n.update(u[f],e.ARRAY_BUFFER)}function l(h){let u=[],f=h.index,m=h.attributes.position,b=0;if(m===void 0)return;if(f!==null){let R=f.array;b=f.version;for(let A=0,E=R.length;A<E;A+=3){let x=R[A+0],M=R[A+1],w=R[A+2];u.push(x,M,M,w,w,x)}}else{let R=m.array;b=m.version;for(let A=0,E=R.length/3-1;A<E;A+=3){let x=A+0,M=A+1,w=A+2;u.push(x,M,M,w,w,x)}}let p=new(m.count>=65535?Yr:Ul)(u,1);p.version=b;let d=o.get(h);d&&n.remove(d),o.set(h,p)}function v(h){let u=o.get(h);if(u){let f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return o.get(h)}return{get:s,update:c,getWireframeAttribute:v}}function Vh(e,n,t){let i;function r(h){i=h}let o,a;function s(h){o=h.type,a=h.bytesPerElement}function c(h,u){e.drawElements(i,u,o,h*a),t.update(u,i,1)}function l(h,u,f){f!==0&&(e.drawElementsInstanced(i,u,o,h*a,f),t.update(u,i,f))}function v(h,u,f){if(f===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,o,h,0,f);let b=0;for(let p=0;p<f;p++)b+=u[p];t.update(b,i,1)}this.setMode=r,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=v}function kh(e){let n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,s){switch(t.calls++,a){case e.TRIANGLES:t.triangles+=s*(o/3);break;case e.LINES:t.lines+=s*(o/2);break;case e.LINE_STRIP:t.lines+=s*(o-1);break;case e.LINE_LOOP:t.lines+=s*o;break;case e.POINTS:t.points+=s*o;break;default:ut("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function zh(e,n,t){let i=new WeakMap,r=new Vt;function o(a,s,c){let l=a.morphTargetInfluences,v=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=v!==void 0?v.length:0,u=i.get(s);if(u===void 0||u.count!==h){let S=function(){w.dispose(),i.delete(s),s.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let f=s.morphAttributes.position!==void 0,m=s.morphAttributes.normal!==void 0,b=s.morphAttributes.color!==void 0,p=s.morphAttributes.position||[],d=s.morphAttributes.normal||[],R=s.morphAttributes.color||[],A=0;f===!0&&(A=1),m===!0&&(A=2),b===!0&&(A=3);let E=s.attributes.position.count*A,x=1;E>n.maxTextureSize&&(x=Math.ceil(E/n.maxTextureSize),E=n.maxTextureSize);let M=new Float32Array(E*x*4*h),w=new Da(M,E,x,h);w.type=cn,w.needsUpdate=!0;let g=A*4;for(let y=0;y<h;y++){let I=p[y],P=d[y],D=R[y],L=E*x*4*y;for(let G=0;G<I.count;G++){let k=G*g;f===!0&&(r.fromBufferAttribute(I,G),M[L+k+0]=r.x,M[L+k+1]=r.y,M[L+k+2]=r.z,M[L+k+3]=0),m===!0&&(r.fromBufferAttribute(P,G),M[L+k+4]=r.x,M[L+k+5]=r.y,M[L+k+6]=r.z,M[L+k+7]=0),b===!0&&(r.fromBufferAttribute(D,G),M[L+k+8]=r.x,M[L+k+9]=r.y,M[L+k+10]=r.z,M[L+k+11]=D.itemSize===4?r.w:1)}}u={count:h,texture:w,size:new at(E,x)},i.set(s,u),s.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let m=s.morphTargetsRelative?1:1-f;c.getUniforms().setValue(e,"morphTargetBaseInfluence",m),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:o}}function Wh(e,n,t,i,r){let o=new WeakMap;function a(l){let v=r.render.frame,h=l.geometry,u=n.get(l,h);if(o.get(u)!==v&&(n.update(u),o.set(u,v)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),o.get(l)!==v&&(t.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,e.ARRAY_BUFFER),o.set(l,v))),l.isSkinnedMesh){let f=l.skeleton;o.get(f)!==v&&(f.update(),o.set(f,v))}return u}function s(){o=new WeakMap}function c(l){let v=l.target;v.removeEventListener("dispose",c),i.releaseStatesOfObject(v),t.remove(v.instanceMatrix),v.instanceColor!==null&&t.remove(v.instanceColor)}return{update:a,dispose:s}}var Xh={[Ho]:"LINEAR_TONE_MAPPING",[Go]:"REINHARD_TONE_MAPPING",[Vo]:"CINEON_TONE_MAPPING",[ko]:"ACES_FILMIC_TONE_MAPPING",[di]:"AGX_TONE_MAPPING",[zo]:"NEUTRAL_TONE_MAPPING",[ui]:"CUSTOM_TONE_MAPPING"};function qh(e,n,t,i,r,o){let a=new Yt(n,t,{type:e,depthBuffer:r,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new Rt;l.setAttribute("position",new fn([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new fn([0,2,0,0,2,0],2));let v=new Ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new $e(l,v),u=new vi(-1,1,1,-1,0,1),f=null,m=null,b=!1,p,d=null,R=[],A=!1;this.setSize=function(E,x){a.setSize(E,x),s!==null&&s.setSize(E,x),c!==null&&c.setSize(E,x);for(let M=0;M<R.length;M++){let w=R[M];w.setSize&&w.setSize(E,x)}},this.setEffects=function(E){R=E,A=R.length>0&&R[0].isRenderPass===!0;let x=a.width,M=a.height;R.length>0&&s===null&&(s=new Yt(x,M,{type:_t,depthBuffer:!1,stencilBuffer:!1}),c=new Yt(x,M,{type:_t,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<R.length;w++){let g=R[w];g.setSize&&g.setSize(x,M)}},this.begin=function(E,x){if(b||E.toneMapping===Jt&&R.length===0)return!1;if(d=x,x!==null){let M=x.width,w=x.height;(a.width!==M||a.height!==w)&&this.setSize(M,w)}return A===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=Jt,!0},this.hasRenderPass=function(){return A},this.end=function(E,x){E.toneMapping=p,b=!0;let M=a,w=s;for(let g=0;g<R.length;g++){let S=R[g];S.enabled!==!1&&(S.render(E,w,M,x),S.needsSwap!==!1&&(M=w,w=w===s?c:s))}if(f!==E.outputColorSpace||m!==E.toneMapping){f=E.outputColorSpace,m=E.toneMapping,v.defines={},st.getTransfer(f)===ot&&(v.defines.SRGB_TRANSFER="");let g=Xh[m];g&&(v.defines[g]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=M.texture,E.setRenderTarget(d),E.render(h,u),d=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){a.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),v.dispose()}}var Lf=new zn,hs=new sr(1,1),Pf=new Da,If=new Jn,Df=new Xa,uf=[],df=[],pf=new Float32Array(16),hf=new Float32Array(9),mf=new Float32Array(4);function zi(e,n,t){let i=e[0];if(i<=0||i>0)return e;let r=n*t,o=uf[r];if(o===void 0&&(o=new Float32Array(r),uf[r]=o),n!==0){i.toArray(o,0);for(let a=1,s=0;a!==n;++a)s+=t,e[a].toArray(o,s)}return o}function Lt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function Pt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function co(e,n){let t=df[n];t===void 0&&(t=new Int32Array(n),df[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Kh(e,n){let t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Yh(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Lt(t,n))return;e.uniform2fv(this.addr,n),Pt(t,n)}}function jh(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(Lt(t,n))return;e.uniform3fv(this.addr,n),Pt(t,n)}}function $h(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Lt(t,n))return;e.uniform4fv(this.addr,n),Pt(t,n)}}function Zh(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(Lt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Pt(t,n)}else{if(Lt(t,i))return;mf.set(i),e.uniformMatrix2fv(this.addr,!1,mf),Pt(t,i)}}function Qh(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(Lt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Pt(t,n)}else{if(Lt(t,i))return;hf.set(i),e.uniformMatrix3fv(this.addr,!1,hf),Pt(t,i)}}function Jh(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(Lt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Pt(t,n)}else{if(Lt(t,i))return;pf.set(i),e.uniformMatrix4fv(this.addr,!1,pf),Pt(t,i)}}function em(e,n){let t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function tm(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Lt(t,n))return;e.uniform2iv(this.addr,n),Pt(t,n)}}function nm(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Lt(t,n))return;e.uniform3iv(this.addr,n),Pt(t,n)}}function im(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Lt(t,n))return;e.uniform4iv(this.addr,n),Pt(t,n)}}function rm(e,n){let t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function om(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Lt(t,n))return;e.uniform2uiv(this.addr,n),Pt(t,n)}}function am(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Lt(t,n))return;e.uniform3uiv(this.addr,n),Pt(t,n)}}function sm(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Lt(t,n))return;e.uniform4uiv(this.addr,n),Pt(t,n)}}function cm(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let o;this.type===e.SAMPLER_2D_SHADOW?(hs.compareFunction=t.isReversedDepthBuffer()?Wr:zr,o=hs):o=Lf,t.setTexture2D(n||o,r)}function lm(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||If,r)}function fm(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(n||Df,r)}function um(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||Pf,r)}function dm(e){switch(e){case 5126:return Kh;case 35664:return Yh;case 35665:return jh;case 35666:return $h;case 35674:return Zh;case 35675:return Qh;case 35676:return Jh;case 5124:case 35670:return em;case 35667:case 35671:return tm;case 35668:case 35672:return nm;case 35669:case 35673:return im;case 5125:return rm;case 36294:return om;case 36295:return am;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return cm;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return um}}function pm(e,n){e.uniform1fv(this.addr,n)}function hm(e,n){let t=zi(n,this.size,2);e.uniform2fv(this.addr,t)}function mm(e,n){let t=zi(n,this.size,3);e.uniform3fv(this.addr,t)}function gm(e,n){let t=zi(n,this.size,4);e.uniform4fv(this.addr,t)}function _m(e,n){let t=zi(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function vm(e,n){let t=zi(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Sm(e,n){let t=zi(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Em(e,n){e.uniform1iv(this.addr,n)}function xm(e,n){e.uniform2iv(this.addr,n)}function Mm(e,n){e.uniform3iv(this.addr,n)}function Tm(e,n){e.uniform4iv(this.addr,n)}function bm(e,n){e.uniform1uiv(this.addr,n)}function Am(e,n){e.uniform2uiv(this.addr,n)}function Rm(e,n){e.uniform3uiv(this.addr,n)}function wm(e,n){e.uniform4uiv(this.addr,n)}function ym(e,n,t){let i=this.cache,r=n.length,o=co(t,r);Lt(i,o)||(e.uniform1iv(this.addr,o),Pt(i,o));let a;this.type===e.SAMPLER_2D_SHADOW?a=hs:a=Lf;for(let s=0;s!==r;++s)t.setTexture2D(n[s]||a,o[s])}function Cm(e,n,t){let i=this.cache,r=n.length,o=co(t,r);Lt(i,o)||(e.uniform1iv(this.addr,o),Pt(i,o));for(let a=0;a!==r;++a)t.setTexture3D(n[a]||If,o[a])}function Lm(e,n,t){let i=this.cache,r=n.length,o=co(t,r);Lt(i,o)||(e.uniform1iv(this.addr,o),Pt(i,o));for(let a=0;a!==r;++a)t.setTextureCube(n[a]||Df,o[a])}function Pm(e,n,t){let i=this.cache,r=n.length,o=co(t,r);Lt(i,o)||(e.uniform1iv(this.addr,o),Pt(i,o));for(let a=0;a!==r;++a)t.setTexture2DArray(n[a]||Pf,o[a])}function Im(e){switch(e){case 5126:return pm;case 35664:return hm;case 35665:return mm;case 35666:return gm;case 35674:return _m;case 35675:return vm;case 35676:return Sm;case 5124:case 35670:return Em;case 35667:case 35671:return xm;case 35668:case 35672:return Mm;case 35669:case 35673:return Tm;case 5125:return bm;case 36294:return Am;case 36295:return Rm;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return ym;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Pm}}var ms=class{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=dm(t.type)}},gs=class{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Im(t.type)}},_s=class{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){let r=this.seq;for(let o=0,a=r.length;o!==a;++o){let s=r[o];s.setValue(n,t[s.id],i)}}},ds=/(\w+)(\])?(\[|\.)?/g;function gf(e,n){e.seq.push(n),e.map[n.id]=n}function Dm(e,n,t){let i=e.name,r=i.length;for(ds.lastIndex=0;;){let o=ds.exec(i),a=ds.lastIndex,s=o[1],c=o[2]==="]",l=o[3];if(c&&(s=s|0),l===void 0||l==="["&&a+2===r){gf(t,l===void 0?new ms(s,e,n):new gs(s,e,n));break}else{let h=t.map[s];h===void 0&&(h=new _s(s),gf(t,h)),t=h}}}var ki=class{constructor(n,t){this.seq=[],this.map={};let i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let s=n.getActiveUniform(t,a),c=n.getUniformLocation(t,s.name);Dm(s,c,this)}let r=[],o=[];for(let a of this.seq)a.type===n.SAMPLER_2D_SHADOW||a.type===n.SAMPLER_CUBE_SHADOW||a.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(a):o.push(a);r.length>0&&(this.seq=r.concat(o))}setValue(n,t,i,r){let o=this.map[t];o!==void 0&&o.setValue(n,i,r)}setOptional(n,t,i){let r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let o=0,a=t.length;o!==a;++o){let s=t[o],c=i[s.id];c.needsUpdate!==!1&&s.setValue(n,c.value,r)}}static seqWithValue(n,t){let i=[];for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.id in t&&i.push(a)}return i}};function _f(e,n,t){let i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}var Um=37297,Nm=0;function Fm(e,n){let t=e.split(`
`),i=[],r=Math.max(n-6,0),o=Math.min(n+6,t.length);for(let a=r;a<o;a++){let s=a+1;i.push(`${s===n?">":" "} ${s}: ${t[a]}`)}return i.join(`
`)}var vf=new Ke;function Om(e){st._getMatrix(vf,st.workingColorSpace,e);let n=`mat3( ${vf.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(e)){case Ca:return[n,"LinearTransferOETF"];case ot:return[n,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Sf(e,n,t){let i=e.getShaderParameter(n,e.COMPILE_STATUS),o=(e.getShaderInfoLog(n)||"").trim();if(i&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+o+`

`+Fm(e.getShaderSource(n),s)}else return o}function Bm(e,n){let t=Om(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Hm={[Ho]:"Linear",[Go]:"Reinhard",[Vo]:"Cineon",[ko]:"ACESFilmic",[di]:"AgX",[zo]:"Neutral",[ui]:"Custom"};function Gm(e,n){let t=Hm[n];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var io=new se;function Vm(){st.getLuminanceCoefficients(io);let e=io.x.toFixed(4),n=io.y.toFixed(4),t=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function km(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function zm(e){let n=[];for(let t in e){let i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Wm(e,n){let t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let o=e.getActiveAttrib(n,r),a=o.name,s=1;o.type===e.FLOAT_MAT2&&(s=2),o.type===e.FLOAT_MAT3&&(s=3),o.type===e.FLOAT_MAT4&&(s=4),t[a]={type:o.type,location:e.getAttribLocation(n,a),locationSize:s}}return t}function hr(e){return e!==""}function Ef(e,n){let t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function xf(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var Xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function vs(e){return e.replace(Xm,Km)}var qm=new Map;function Km(e,n){let t=ze[n];if(t===void 0){let i=qm.get(n);if(i!==void 0)t=ze[i],Je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">")}return vs(t)}var Ym=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mf(e){return e.replace(Ym,jm)}function jm(e,n,t,i){let r="";for(let o=parseInt(n);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Tf(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}var $m={[fi]:"SHADOWMAP_TYPE_PCF",[Ii]:"SHADOWMAP_TYPE_VSM"};function Zm(e){return $m[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qm={[Ui]:"ENVMAP_TYPE_CUBE",[pi]:"ENVMAP_TYPE_CUBE",[er]:"ENVMAP_TYPE_CUBE_UV"};function Jm(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":Qm[e.envMapMode]||"ENVMAP_TYPE_CUBE"}var eg={[pi]:"ENVMAP_MODE_REFRACTION"};function tg(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":eg[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ng={[ll]:"ENVMAP_BLENDING_MULTIPLY",[fl]:"ENVMAP_BLENDING_MIX",[ul]:"ENVMAP_BLENDING_ADD"};function ig(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":ng[e.combine]||"ENVMAP_BLENDING_NONE"}function rg(e){let n=e.envMapCubeUVHeight;if(n===null)return null;let t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function og(e,n,t,i){let r=e.getContext(),o=t.defines,a=t.vertexShader,s=t.fragmentShader,c=Zm(t),l=Jm(t),v=tg(t),h=ig(t),u=rg(t),f=km(t),m=zm(o),b=r.createProgram(),p,d,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(hr).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(hr).join(`
`),d.length>0&&(d+=`
`)):(p=[Tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),d=[Tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+v:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jt?"#define TONE_MAPPING":"",t.toneMapping!==Jt?ze.tonemapping_pars_fragment:"",t.toneMapping!==Jt?Gm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,Bm("linearToOutputTexel",t.outputColorSpace),Vm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hr).join(`
`)),a=vs(a),a=Ef(a,t),a=xf(a,t),s=vs(s),s=Ef(s,t),s=xf(s,t),a=Mf(a),s=Mf(s),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===La?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===La?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let A=R+p+a,E=R+d+s,x=_f(r,r.VERTEX_SHADER,A),M=_f(r,r.FRAGMENT_SHADER,E);r.attachShader(b,x),r.attachShader(b,M),t.index0AttributeName!==void 0?r.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function w(I){if(e.debug.checkShaderErrors){let P=r.getProgramInfoLog(b)||"",D=r.getShaderInfoLog(x)||"",L=r.getShaderInfoLog(M)||"",G=P.trim(),k=D.trim(),Z=L.trim(),H=!0,q=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,b,x,M);else{let z=Sf(r,x,"vertex"),te=Sf(r,M,"fragment");ut("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+z+`
`+te)}else G!==""?Je("WebGLProgram: Program Info Log:",G):(k===""||Z==="")&&(q=!1);q&&(I.diagnostics={runnable:H,programLog:G,vertexShader:{log:k,prefix:p},fragmentShader:{log:Z,prefix:d}})}r.deleteShader(x),r.deleteShader(M),g=new ki(r,b),S=Wm(r,b)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(b,Um)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nm++,this.cacheKey=n,this.usedTimes=1,this.program=b,this.vertexShader=x,this.fragmentShader=M,this}var ag=0,Ss=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){let r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(n){let t=this.materialCache.get(n);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){let t=this.materialCache,i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){let t=this.shaderCache,i=t.get(n);return i===void 0&&(i=new Es(n),t.set(n,i)),i}},Es=class{constructor(n){this.id=ag++,this.code=n,this.usedTimes=0}};function sg(e){return e===_i||e===Gr||e===Vr}function cg(e,n,t,i,r,o){let a=new Dl,s=new Ss,c=new Set,l=[],v=new Map,h=i.logarithmicDepthBuffer,u=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return c.add(g),g===0?"uv":`uv${g}`}function b(g,S,y,I,P,D){let L=I.fog,G=P.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=n.get(g.envMap||k,Z),q=H&&H.mapping===er?H.image.height:null,z=f[g.type];g.precision!==null&&(u=i.getMaxPrecision(g.precision),u!==g.precision&&Je("WebGLProgram.getParameters:",g.precision,"not supported, using",u,"instead."));let te=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,j=te!==void 0?te.length:0,Q=0;G.morphAttributes.position!==void 0&&(Q=1),G.morphAttributes.normal!==void 0&&(Q=2),G.morphAttributes.color!==void 0&&(Q=3);let Me,fe,oe,O;if(z){let lt=Fn[z];Me=lt.vertexShader,fe=lt.fragmentShader}else{Me=g.vertexShader,fe=g.fragmentShader;let lt=s.getVertexShaderStage(g),Ze=s.getFragmentShaderStage(g);s.update(g,lt,Ze),oe=lt.id,O=Ze.id}let K=e.getRenderTarget(),J=e.state.buffers.depth.getReversed(),ge=P.isInstancedMesh===!0,le=P.isBatchedMesh===!0,Ue=!!g.map,ct=!!g.matcap,Ne=!!H,Ve=!!g.aoMap,tt=!!g.lightMap,Ge=!!g.bumpMap&&g.wireframe===!1,mt=!!g.normalMap,Dt=!!g.displacementMap,Xt=!!g.emissiveMap,gt=!!g.metalnessMap,Mt=!!g.roughnessMap,F=g.anisotropy>0,Ot=g.clearcoat>0,et=g.dispersion>0,C=g.retroreflectivity>0,_=g.iridescence>0,V=g.sheen>0,Y=g.transmission>0,ee=F&&!!g.anisotropyMap,ce=Ot&&!!g.clearcoatMap,ue=Ot&&!!g.clearcoatNormalMap,ne=Ot&&!!g.clearcoatRoughnessMap,re=_&&!!g.iridescenceMap,de=_&&!!g.iridescenceThicknessMap,Ce=V&&!!g.sheenColorMap,_e=V&&!!g.sheenRoughnessMap,pe=!!g.specularMap,Le=!!g.specularColorMap,De=!!g.specularIntensityMap,Be=Y&&!!g.transmissionMap,N=Y&&!!g.thicknessMap,he=!!g.gradientMap,ie=!!g.alphaMap,me=g.alphaTest>0,xe=!!g.alphaHash,ae=!!g.extensions,Pe=Jt;g.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Pe=e.toneMapping);let we={shaderID:z,shaderType:g.type,shaderName:g.name,vertexShader:Me,fragmentShader:fe,defines:g.defines,customVertexShaderID:oe,customFragmentShaderID:O,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:u,batching:le,batchingColor:le&&P._colorsTexture!==null,instancing:ge,instancingColor:ge&&P.instanceColor!==null,instancingMorph:ge&&P.morphTexture!==null,outputColorSpace:K===null?e.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ue,matcap:ct,envMap:Ne,envMapMode:Ne&&H.mapping,envMapCubeUVHeight:q,aoMap:Ve,lightMap:tt,bumpMap:Ge,normalMap:mt,displacementMap:Dt,emissiveMap:Xt,normalMapObjectSpace:mt&&g.normalMapType===Sl,normalMapTangentSpace:mt&&g.normalMapType===ya,packedNormalMap:mt&&g.normalMapType===ya&&sg(g.normalMap.format),metalnessMap:gt,roughnessMap:Mt,anisotropy:F,anisotropyMap:ee,clearcoat:Ot,clearcoatMap:ce,clearcoatNormalMap:ue,clearcoatRoughnessMap:ne,dispersion:et,retroreflection:C,iridescence:_,iridescenceMap:re,iridescenceThicknessMap:de,sheen:V,sheenColorMap:Ce,sheenRoughnessMap:_e,specularMap:pe,specularColorMap:Le,specularIntensityMap:De,transmission:Y,transmissionMap:Be,thicknessMap:N,gradientMap:he,opaque:g.transparent===!1&&g.blending===Ji&&g.alphaToCoverage===!1,alphaMap:ie,alphaTest:me,alphaHash:xe,combine:g.combine,mapUv:Ue&&m(g.map.channel),aoMapUv:Ve&&m(g.aoMap.channel),lightMapUv:tt&&m(g.lightMap.channel),bumpMapUv:Ge&&m(g.bumpMap.channel),normalMapUv:mt&&m(g.normalMap.channel),displacementMapUv:Dt&&m(g.displacementMap.channel),emissiveMapUv:Xt&&m(g.emissiveMap.channel),metalnessMapUv:gt&&m(g.metalnessMap.channel),roughnessMapUv:Mt&&m(g.roughnessMap.channel),anisotropyMapUv:ee&&m(g.anisotropyMap.channel),clearcoatMapUv:ce&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:ue&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&m(g.clearcoatRoughnessMap.channel),iridescenceMapUv:re&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:de&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:_e&&m(g.sheenRoughnessMap.channel),specularMapUv:pe&&m(g.specularMap.channel),specularColorMapUv:Le&&m(g.specularColorMap.channel),specularIntensityMapUv:De&&m(g.specularIntensityMap.channel),transmissionMapUv:Be&&m(g.transmissionMap.channel),thicknessMapUv:N&&m(g.thicknessMap.channel),alphaMapUv:ie&&m(g.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(mt||F),vertexNormals:!!G.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!G.attributes.uv&&(Ue||ie),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||G.attributes.normal===void 0&&mt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:J,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:Q,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&y.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:Ue&&g.map.isVideoTexture===!0&&st.getTransfer(g.map.colorSpace)===ot,decodeVideoTextureEmissive:Xt&&g.emissiveMap.isVideoTexture===!0&&st.getTransfer(g.emissiveMap.colorSpace)===ot,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ht,flipSided:g.side===qt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ae&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&g.extensions.multiDraw===!0||le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function p(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let y in g.defines)S.push(y),S.push(g.defines[y]);return g.isRawShaderMaterial===!1&&(d(S,g),R(S,g),S.push(e.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function d(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapCubeUVHeight),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.morphAttributeCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function R(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function A(g){let S=f[g.type],y;if(S){let I=Fn[S];y=Fl.clone(I.uniforms)}else y=g.uniforms;return y}function E(g,S){let y=v.get(S);return y!==void 0?++y.usedTimes:(y=new og(e,S,g,r),l.push(y),v.set(S,y)),y}function x(g){if(--g.usedTimes===0){let S=l.indexOf(g);l[S]=l[l.length-1],l.pop(),v.delete(g.cacheKey),g.destroy()}}function M(g){s.remove(g)}function w(){s.dispose()}return{getParameters:b,getProgramCacheKey:p,getUniforms:A,acquireProgram:E,releaseProgram:x,releaseShaderCache:M,programs:l,dispose:w}}function lg(){let e=new WeakMap;function n(a){return e.has(a)}function t(a){let s=e.get(a);return s===void 0&&(s={},e.set(a,s)),s}function i(a){e.delete(a)}function r(a,s,c){e.get(a)[s]=c}function o(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:o}}function fg(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function bf(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Af(){let e=[],n=0,t=[],i=[],r=[];function o(){n=0,t.length=0,i.length=0,r.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function s(u,f,m,b,p,d){let R=e[n];return R===void 0?(R={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:p,group:d},e[n]=R):(R.id=u.id,R.object=u,R.geometry=f,R.material=m,R.materialVariant=a(u),R.groupOrder=b,R.renderOrder=u.renderOrder,R.z=p,R.group=d),n++,R}function c(u,f,m,b,p,d,R){R.reversedDepth===!0&&(p=-p);let A=s(u,f,m,b,p,d);m.transmission>0?i.push(A):m.transparent===!0?r.push(A):t.push(A)}function l(u,f,m,b,p,d){let R=s(u,f,m,b,p,d);m.transmission>0?i.unshift(R):m.transparent===!0?r.unshift(R):t.unshift(R)}function v(u,f){t.length>1&&t.sort(u||fg),i.length>1&&i.sort(f||bf),r.length>1&&r.sort(f||bf)}function h(){for(let u=n,f=e.length;u<f;u++){let m=e[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:c,unshift:l,finish:h,sort:v}}function ug(){let e=new WeakMap;function n(i,r){let o=e.get(i),a;return o===void 0?(a=new Af,e.set(i,[a])):r>=o.length?(a=new Af,o.push(a)):a=o[r],a}function t(){e=new WeakMap}return{get:n,dispose:t}}function dg(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new se,color:new Fe};break;case"SpotLight":t={position:new se,direction:new se,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new se,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new se,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new se,halfWidth:new se,halfHeight:new se};break}return e[n.id]=t,t}}}function pg(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}var hg=0;function mg(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function gg(e){let n=new dg,t=pg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new se);let r=new se,o=new ln,a=new ln;function s(l){let v=0,h=0,u=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let f=0,m=0,b=0,p=0,d=0,R=0,A=0,E=0,x=0,M=0,w=0,g=0,S=0,y=0;l.sort(mg);for(let P=0,D=l.length;P<D;P++){let L=l[P],G=L.color,k=L.intensity,Z=L.distance,H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===_i?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)v+=G.r*k,h+=G.g*k,u+=G.b*k;else if(L.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(L.sh.coefficients[q],k);y++}else if(L.isSunLight){let q=n.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,te=t.get(L);te.shadowIntensity=z.intensity,te.shadowBias=z.bias,te.shadowNormalBias=z.normalBias,te.shadowRadius=z.radius,te.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[m]=te,i.sunShadowMap[m]=H;let j=z.getViewportCount();for(let Q=0;Q<j;Q++)i.sunShadowMatrix[b+Q]=z.getMatrix(Q),i.sunShadowCascade[b+Q]=z._cascadeData[Q];b+=j,m++}i.sun[f]=q,f++}else if(L.isDirectionalLight){let q=n.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,te=t.get(L);te.shadowIntensity=z.intensity,te.shadowBias=z.bias,te.shadowNormalBias=z.normalBias,te.shadowRadius=z.radius,te.shadowMapSize=z.mapSize,i.directionalShadow[p]=te,i.directionalShadowMap[p]=H,i.directionalShadowMatrix[p]=L.shadow.matrix,x++}i.directional[p]=q,p++}else if(L.isSpotLight){let q=n.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(G).multiplyScalar(k),q.distance=Z,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[R]=q;let z=L.shadow;if(L.map&&(i.spotLightMap[g]=L.map,g++,z.updateMatrices(L),L.castShadow&&S++),i.spotLightMatrix[R]=z.matrix,L.castShadow){let te=t.get(L);te.shadowIntensity=z.intensity,te.shadowBias=z.bias,te.shadowNormalBias=z.normalBias,te.shadowRadius=z.radius,te.shadowMapSize=z.mapSize,i.spotShadow[R]=te,i.spotShadowMap[R]=H,w++}R++}else if(L.isRectAreaLight){let q=n.get(L);q.color.copy(G).multiplyScalar(k),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[A]=q,A++}else if(L.isPointLight){let q=n.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let z=L.shadow,te=t.get(L);te.shadowIntensity=z.intensity,te.shadowBias=z.bias,te.shadowNormalBias=z.normalBias,te.shadowRadius=z.radius,te.shadowMapSize=z.mapSize,te.shadowCameraNear=z.camera.near,te.shadowCameraFar=z.camera.far,i.pointShadow[d]=te,i.pointShadowMap[d]=H,i.pointShadowMatrix[d]=L.shadow.matrix,M++}i.point[d]=q,d++}else if(L.isHemisphereLight){let q=n.get(L);q.skyColor.copy(L.color).multiplyScalar(k),q.groundColor.copy(L.groundColor).multiplyScalar(k),i.hemi[E]=q,E++}}A>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=v,i.ambient[1]=h,i.ambient[2]=u;let I=i.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==d||I.spotLength!==R||I.rectAreaLength!==A||I.hemiLength!==E||I.numSunShadows!==m||I.numDirectionalShadows!==x||I.numPointShadows!==M||I.numSpotShadows!==w||I.numSpotMaps!==g||I.numLightProbes!==y)&&(i.sun.length=f,i.directional.length=p,i.spot.length=R,i.rectArea.length=A,i.point.length=d,i.hemi.length=E,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.directionalShadowMatrix.length=x,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=w,i.spotShadowMap.length=w,i.spotLightMatrix.length=w+g-S,i.spotLightMap.length=g,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=y,I.sunLength=f,I.directionalLength=p,I.pointLength=d,I.spotLength=R,I.rectAreaLength=A,I.hemiLength=E,I.numSunShadows=m,I.numDirectionalShadows=x,I.numPointShadows=M,I.numSpotShadows=w,I.numSpotMaps=g,I.numLightProbes=y,i.version=hg++)}function c(l,v){let h=0,u=0,f=0,m=0,b=0,p=0,d=v.matrixWorldInverse;for(let R=0,A=l.length;R<A;R++){let E=l[R];if(E.isSunLight){let x=i.sun[h];x.direction.setFromMatrixPosition(E.matrixWorld),x.direction.transformDirection(d),h++}else if(E.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(d),u++}else if(E.isSpotLight){let x=i.spot[m];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(d),x.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(d),m++}else if(E.isRectAreaLight){let x=i.rectArea[b];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(d),a.identity(),o.copy(E.matrixWorld),o.premultiply(d),a.extractRotation(o),x.halfWidth.set(E.width*.5,0,0),x.halfHeight.set(0,E.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),b++}else if(E.isPointLight){let x=i.point[f];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(d),f++}else if(E.isHemisphereLight){let x=i.hemi[p];x.direction.setFromMatrixPosition(E.matrixWorld),x.direction.transformDirection(d),p++}}}return{setup:s,setupView:c,state:i}}function Rf(e){let n=new gg(e),t=[],i=[],r=[];function o(u){h.camera=u,t.length=0,i.length=0,r.length=0}function a(u){t.push(u)}function s(u){i.push(u)}function c(u){r.push(u)}function l(){n.setup(t)}function v(u){n.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:l,setupLightsView:v,pushLight:a,pushShadow:s,pushLightProbeGrid:c}}function _g(e){let n=new WeakMap;function t(r,o=0){let a=n.get(r),s;return a===void 0?(s=new Rf(e),n.set(r,[s])):o>=a.length?(s=new Rf(e),a.push(s)):s=a[o],s}function i(){n=new WeakMap}return{get:t,dispose:i}}var vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sg=`uniform sampler2D shadow_pass;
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
}`,Eg=[new se(1,0,0),new se(-1,0,0),new se(0,1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1)],xg=[new se(0,-1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1),new se(0,-1,0),new se(0,-1,0)],wf=new ln,pr=new se,ps=new se;function Mg(e,n,t){let i=new Ba,r=new at,o=new at,a=new Vt,s=new Bl,c=new Hl,l={},v=t.maxTextureSize,h={[Cn]:qt,[qt]:Cn,[Ht]:Ht},u=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:vg,fragmentShader:Sg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Rt;m.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new $e(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fi;let d=this.type;this.render=function(M,w,g){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===Nc&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fi);let S=e.getRenderTarget(),y=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),P=e.state;P.setBlending(sn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=d!==this.type;D&&w.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(G=>G.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,G=M.length;L<G;L++){let k=M[L],Z=k.shadow;if(Z===void 0){Je("WebGLShadowMap:",k,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;r.copy(Z.mapSize);let H=Z.getFrameExtents();r.multiply(H),o.copy(Z.mapSize),(r.x>v||r.y>v)&&(r.x>v&&(o.x=Math.floor(v/H.x),r.x=o.x*H.x,Z.mapSize.x=o.x),r.y>v&&(o.y=Math.floor(v/H.y),r.y=o.y*H.y,Z.mapSize.y=o.y));let q=e.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=q,Z.map===null||D===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Ii){if(k.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Yt(r.x,r.y,{format:_i,type:_t,minFilter:it,magFilter:it,generateMipmaps:!1}),Z.map.texture.name=k.name+".shadowMap",Z.map.depthTexture=new sr(r.x,r.y,cn),Z.map.depthTexture.name=k.name+".shadowMapDepth",Z.map.depthTexture.format=mi,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=en,Z.map.depthTexture.magFilter=en}else k.isPointLight?(Z.map=new oo(r.x),Z.map.depthTexture=new Nl(r.x,Zn)):(Z.map=new Yt(r.x,r.y),Z.map.depthTexture=new sr(r.x,r.y,Zn)),Z.map.depthTexture.name=k.name+".shadowMap",Z.map.depthTexture.format=mi,this.type===fi?(Z.map.depthTexture.compareFunction=q?Wr:zr,Z.map.depthTexture.minFilter=it,Z.map.depthTexture.magFilter=it):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=en,Z.map.depthTexture.magFilter=en);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==r.x||Z.map.height!==r.y)&&Z.map.setSize(r.x,r.y);let z=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();k.isPointLight!==!0&&Z.updateMatrices(k,g);for(let te=0;te<z;te++){let j=Z.getCamera(te);if(k.isPointLight){let Q=Z.camera,Me=Z.matrix,fe=k.distance||Q.far;fe!==Q.far&&(Q.far=fe,Q.updateProjectionMatrix()),pr.setFromMatrixPosition(k.matrixWorld),Q.position.copy(pr),ps.copy(Q.position),ps.add(Eg[te]),Q.up.copy(xg[te]),Q.lookAt(ps),Q.updateMatrixWorld(),Me.makeTranslation(-pr.x,-pr.y,-pr.z),wf.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(wf,Q.coordinateSystem,Q.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)e.setRenderTarget(Z.map,te),e.clear();else{te===0&&(e.setRenderTarget(Z.map),e.clear());let Q=Z.getViewport(te);a.set(o.x*Q.x,o.y*Q.y,o.x*Q.z,o.y*Q.w),P.viewport(a)}i=Z.getFrustum(te),E(w,g,j,k,this.type)}Z.isPointLightShadow!==!0&&this.type===Ii&&R(Z,g),Z.needsUpdate=!1}d=this.type,p.needsUpdate=!1,e.setRenderTarget(S,y,I)};function R(M,w){let g=n.update(b);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Yt(r.x,r.y,{format:_i,type:_t}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,e.setRenderTarget(M.mapPass),e.clear(),e.renderBufferDirect(w,null,g,u,b,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,e.setRenderTarget(M.map),e.clear(),e.renderBufferDirect(w,null,g,f,b,null)}function A(M,w,g,S){let y=null,I=g.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)y=I;else if(y=g.isPointLight===!0?c:s,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let P=y.uuid,D=w.uuid,L=l[P];L===void 0&&(L={},l[P]=L);let G=L[D];G===void 0&&(G=y.clone(),L[D]=G,w.addEventListener("dispose",x)),y=G}if(y.visible=w.visible,y.wireframe=w.wireframe,S===Ii?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:h[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,g.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let P=e.properties.get(y);P.light=g}return y}function E(M,w,g,S,y){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&y===Ii)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,M.matrixWorld);let D=n.update(M),L=M.material;if(Array.isArray(L)){let G=D.groups;for(let k=0,Z=G.length;k<Z;k++){let H=G[k],q=L[H.materialIndex];if(q&&q.visible){let z=A(M,q,S,y);M.onBeforeShadow(e,M,w,g,D,z,H),e.renderBufferDirect(g,null,D,z,M,H),M.onAfterShadow(e,M,w,g,D,z,H)}}}else if(L.visible){let G=A(M,L,S,y);M.onBeforeShadow(e,M,w,g,D,G,null),e.renderBufferDirect(g,null,D,G,M,null),M.onAfterShadow(e,M,w,g,D,G,null)}}let P=M.children;for(let D=0,L=P.length;D<L;D++)E(P[D],w,g,S,y)}function x(M){M.target.removeEventListener("dispose",x);for(let g in l){let S=l[g],y=M.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}function Tg(e,n){function t(){let N=!1,he=new Vt,ie=null,me=new Vt(0,0,0,0);return{setMask:function(xe){ie!==xe&&!N&&(e.colorMask(xe,xe,xe,xe),ie=xe)},setLocked:function(xe){N=xe},setClear:function(xe,ae,Pe,we,lt){lt===!0&&(xe*=we,ae*=we,Pe*=we),he.set(xe,ae,Pe,we),me.equals(he)===!1&&(e.clearColor(xe,ae,Pe,we),me.copy(he))},reset:function(){N=!1,ie=null,me.set(-1,0,0,0)}}}function i(){let N=!1,he=!1,ie=null,me=null,xe=null;return{setReversed:function(ae){if(he!==ae){let Pe=n.get("EXT_clip_control");ae?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),he=ae;let we=xe;xe=null,this.setClear(we)}},getReversed:function(){return he},setTest:function(ae){ae?K(e.DEPTH_TEST):J(e.DEPTH_TEST)},setMask:function(ae){ie!==ae&&!N&&(e.depthMask(ae),ie=ae)},setFunc:function(ae){if(he&&(ae=Ll[ae]),me!==ae){switch(ae){case nl:e.depthFunc(e.NEVER);break;case il:e.depthFunc(e.ALWAYS);break;case rl:e.depthFunc(e.LESS);break;case Bo:e.depthFunc(e.LEQUAL);break;case ol:e.depthFunc(e.EQUAL);break;case al:e.depthFunc(e.GEQUAL);break;case sl:e.depthFunc(e.GREATER);break;case cl:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}me=ae}},setLocked:function(ae){N=ae},setClear:function(ae){xe!==ae&&(xe=ae,he&&(ae=1-ae),e.clearDepth(ae))},reset:function(){N=!1,ie=null,me=null,xe=null,he=!1}}}function r(){let N=!1,he=null,ie=null,me=null,xe=null,ae=null,Pe=null,we=null,lt=null;return{setTest:function(Ze){N||(Ze?K(e.STENCIL_TEST):J(e.STENCIL_TEST))},setMask:function(Ze){he!==Ze&&!N&&(e.stencilMask(Ze),he=Ze)},setFunc:function(Ze,En,wn){(ie!==Ze||me!==En||xe!==wn)&&(e.stencilFunc(Ze,En,wn),ie=Ze,me=En,xe=wn)},setOp:function(Ze,En,wn){(ae!==Ze||Pe!==En||we!==wn)&&(e.stencilOp(Ze,En,wn),ae=Ze,Pe=En,we=wn)},setLocked:function(Ze){N=Ze},setClear:function(Ze){lt!==Ze&&(e.clearStencil(Ze),lt=Ze)},reset:function(){N=!1,he=null,ie=null,me=null,xe=null,ae=null,Pe=null,we=null,lt=null}}}let o=new t,a=new i,s=new r,c=new WeakMap,l=new WeakMap,v={},h={},u={},f=new WeakMap,m=[],b=null,p=!1,d=null,R=null,A=null,E=null,x=null,M=null,w=null,g=new Fe(0,0,0),S=0,y=!1,I=null,P=null,D=null,L=null,G=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,H=0,q=e.getParameter(e.VERSION);q.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(q)[1]),Z=H>=1):q.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Z=H>=2);let z=null,te={},j=e.getParameter(e.SCISSOR_BOX),Q=e.getParameter(e.VIEWPORT),Me=new Vt().fromArray(j),fe=new Vt().fromArray(Q);function oe(N,he,ie,me){let xe=new Uint8Array(4),ae=e.createTexture();e.bindTexture(N,ae),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Pe=0;Pe<ie;Pe++)N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY?e.texImage3D(he,0,e.RGBA,1,1,me,0,e.RGBA,e.UNSIGNED_BYTE,xe):e.texImage2D(he+Pe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,xe);return ae}let O={};O[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),O[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),O[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),s.setClear(0),K(e.DEPTH_TEST),a.setFunc(Bo),Ge(!1),mt(Uo),K(e.CULL_FACE),Ve(sn);function K(N){v[N]!==!0&&(e.enable(N),v[N]=!0)}function J(N){v[N]!==!1&&(e.disable(N),v[N]=!1)}function ge(N,he){return u[N]!==he?(e.bindFramebuffer(N,he),u[N]=he,N===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=he),N===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=he),!0):!1}function le(N,he){let ie=m,me=!1;if(N){ie=f.get(he),ie===void 0&&(ie=[],f.set(he,ie));let xe=N.textures;if(ie.length!==xe.length||ie[0]!==e.COLOR_ATTACHMENT0){for(let ae=0,Pe=xe.length;ae<Pe;ae++)ie[ae]=e.COLOR_ATTACHMENT0+ae;ie.length=xe.length,me=!0}}else ie[0]!==e.BACK&&(ie[0]=e.BACK,me=!0);me&&e.drawBuffers(ie)}function Ue(N){return b!==N?(e.useProgram(N),b=N,!0):!1}let ct={[Di]:e.FUNC_ADD,[Oc]:e.FUNC_SUBTRACT,[Bc]:e.FUNC_REVERSE_SUBTRACT};ct[Hc]=e.MIN,ct[Gc]=e.MAX;let Ne={[Vc]:e.ZERO,[kc]:e.ONE,[zc]:e.SRC_COLOR,[Xc]:e.SRC_ALPHA,[Zc]:e.SRC_ALPHA_SATURATE,[jc]:e.DST_COLOR,[Kc]:e.DST_ALPHA,[Wc]:e.ONE_MINUS_SRC_COLOR,[qc]:e.ONE_MINUS_SRC_ALPHA,[$c]:e.ONE_MINUS_DST_COLOR,[Yc]:e.ONE_MINUS_DST_ALPHA,[Qc]:e.CONSTANT_COLOR,[Jc]:e.ONE_MINUS_CONSTANT_COLOR,[el]:e.CONSTANT_ALPHA,[tl]:e.ONE_MINUS_CONSTANT_ALPHA};function Ve(N,he,ie,me,xe,ae,Pe,we,lt,Ze){if(N===sn){p===!0&&(J(e.BLEND),p=!1);return}if(p===!1&&(K(e.BLEND),p=!0),N!==Fc){if(N!==d||Ze!==y){if((R!==Di||x!==Di)&&(e.blendEquation(e.FUNC_ADD),R=Di,x=Di),Ze)switch(N){case Ji:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case No:e.blendFunc(e.ONE,e.ONE);break;case Fo:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Oo:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ut("WebGLState: Invalid blending: ",N);break}else switch(N){case Ji:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case No:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Fo:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oo:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",N);break}A=null,E=null,M=null,w=null,g.set(0,0,0),S=0,d=N,y=Ze}return}xe=xe||he,ae=ae||ie,Pe=Pe||me,(he!==R||xe!==x)&&(e.blendEquationSeparate(ct[he],ct[xe]),R=he,x=xe),(ie!==A||me!==E||ae!==M||Pe!==w)&&(e.blendFuncSeparate(Ne[ie],Ne[me],Ne[ae],Ne[Pe]),A=ie,E=me,M=ae,w=Pe),(we.equals(g)===!1||lt!==S)&&(e.blendColor(we.r,we.g,we.b,lt),g.copy(we),S=lt),d=N,y=!1}function tt(N,he){N.side===Ht?J(e.CULL_FACE):K(e.CULL_FACE);let ie=N.side===qt;he&&(ie=!ie),Ge(ie),N.blending===Ji&&N.transparent===!1?Ve(sn):Ve(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),o.setMask(N.colorWrite);let me=N.stencilWrite;s.setTest(me),me&&(s.setMask(N.stencilWriteMask),s.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),s.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Xt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?K(e.SAMPLE_ALPHA_TO_COVERAGE):J(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(N){I!==N&&(N?e.frontFace(e.CW):e.frontFace(e.CCW),I=N)}function mt(N){N!==Dc?(K(e.CULL_FACE),N!==P&&(N===Uo?e.cullFace(e.BACK):N===Uc?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):J(e.CULL_FACE),P=N}function Dt(N){N!==D&&(Z&&e.lineWidth(N),D=N)}function Xt(N,he,ie){N?(K(e.POLYGON_OFFSET_FILL),(L!==he||G!==ie)&&(L=he,G=ie,a.getReversed()&&(he=-he),e.polygonOffset(he,ie))):J(e.POLYGON_OFFSET_FILL)}function gt(N){N?K(e.SCISSOR_TEST):J(e.SCISSOR_TEST)}function Mt(N){N===void 0&&(N=e.TEXTURE0+k-1),z!==N&&(e.activeTexture(N),z=N)}function F(N,he,ie){ie===void 0&&(z===null?ie=e.TEXTURE0+k-1:ie=z);let me=te[ie];me===void 0&&(me={type:void 0,texture:void 0},te[ie]=me),(me.type!==N||me.texture!==he)&&(z!==ie&&(e.activeTexture(ie),z=ie),e.bindTexture(N,he||O[N]),me.type=N,me.texture=he)}function Ot(){let N=te[z];N!==void 0&&N.type!==void 0&&(e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function et(){try{e.compressedTexImage2D(...arguments)}catch(N){ut("WebGLState:",N)}}function C(){try{e.compressedTexImage3D(...arguments)}catch(N){ut("WebGLState:",N)}}function _(){try{e.texSubImage2D(...arguments)}catch(N){ut("WebGLState:",N)}}function V(){try{e.texSubImage3D(...arguments)}catch(N){ut("WebGLState:",N)}}function Y(){try{e.compressedTexSubImage2D(...arguments)}catch(N){ut("WebGLState:",N)}}function ee(){try{e.compressedTexSubImage3D(...arguments)}catch(N){ut("WebGLState:",N)}}function ce(){try{e.texStorage2D(...arguments)}catch(N){ut("WebGLState:",N)}}function ue(){try{e.texStorage3D(...arguments)}catch(N){ut("WebGLState:",N)}}function ne(){try{e.texImage2D(...arguments)}catch(N){ut("WebGLState:",N)}}function re(){try{e.texImage3D(...arguments)}catch(N){ut("WebGLState:",N)}}function de(N){return h[N]!==void 0?h[N]:e.getParameter(N)}function Ce(N,he){h[N]!==he&&(e.pixelStorei(N,he),h[N]=he)}function _e(N){Me.equals(N)===!1&&(e.scissor(N.x,N.y,N.z,N.w),Me.copy(N))}function pe(N){fe.equals(N)===!1&&(e.viewport(N.x,N.y,N.z,N.w),fe.copy(N))}function Le(N,he){let ie=l.get(he);ie===void 0&&(ie=new WeakMap,l.set(he,ie));let me=ie.get(N);me===void 0&&(me=e.getUniformBlockIndex(he,N.name),ie.set(N,me))}function De(N,he){let me=l.get(he).get(N);c.get(he)!==me&&(e.uniformBlockBinding(he,me,N.__bindingPointIndex),c.set(he,me))}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),v={},h={},z=null,te={},u={},f=new WeakMap,m=[],b=null,p=!1,d=null,R=null,A=null,E=null,x=null,M=null,w=null,g=new Fe(0,0,0),S=0,y=!1,I=null,P=null,D=null,L=null,G=null,Me.set(0,0,e.canvas.width,e.canvas.height),fe.set(0,0,e.canvas.width,e.canvas.height),o.reset(),a.reset(),s.reset()}return{buffers:{color:o,depth:a,stencil:s},enable:K,disable:J,bindFramebuffer:ge,drawBuffers:le,useProgram:Ue,setBlending:Ve,setMaterial:tt,setFlipSided:Ge,setCullFace:mt,setLineWidth:Dt,setPolygonOffset:Xt,setScissorTest:gt,activeTexture:Mt,bindTexture:F,unbindTexture:Ot,compressedTexImage2D:et,compressedTexImage3D:C,texImage2D:ne,texImage3D:re,pixelStorei:Ce,getParameter:de,updateUBOMapping:Le,uniformBlockBinding:De,texStorage2D:ce,texStorage3D:ue,texSubImage2D:_,texSubImage3D:V,compressedTexSubImage2D:Y,compressedTexSubImage3D:ee,scissor:_e,viewport:pe,reset:Be}}function bg(e,n,t,i,r,o,a){let s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,v=new WeakMap,h=new Set,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(C,_){return m?new OffscreenCanvas(C,_):Rl("canvas")}function p(C,_,V){let Y=1,ee=et(C);if((ee.width>V||ee.height>V)&&(Y=V/Math.max(ee.width,ee.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ce=Math.floor(Y*ee.width),ue=Math.floor(Y*ee.height);u===void 0&&(u=b(ce,ue));let ne=_?b(ce,ue):u;return ne.width=ce,ne.height=ue,ne.getContext("2d").drawImage(C,0,0,ce,ue),Je("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ce+"x"+ue+")."),ne}else return"data"in C&&Je("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function d(C){return C.generateMipmaps}function R(C){e.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(C,_,V,Y,ee,ce=!1){if(C!==null){if(e[C]!==void 0)return e[C];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ue;Y&&(ue=n.get("EXT_texture_norm16"),ue||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=_;if(_===e.RED&&(V===e.FLOAT&&(ne=e.R32F),V===e.HALF_FLOAT&&(ne=e.R16F),V===e.UNSIGNED_BYTE&&(ne=e.R8),V===e.UNSIGNED_SHORT&&ue&&(ne=ue.R16_EXT),V===e.SHORT&&ue&&(ne=ue.R16_SNORM_EXT)),_===e.RED_INTEGER&&(V===e.UNSIGNED_BYTE&&(ne=e.R8UI),V===e.UNSIGNED_SHORT&&(ne=e.R16UI),V===e.UNSIGNED_INT&&(ne=e.R32UI),V===e.BYTE&&(ne=e.R8I),V===e.SHORT&&(ne=e.R16I),V===e.INT&&(ne=e.R32I)),_===e.RG&&(V===e.FLOAT&&(ne=e.RG32F),V===e.HALF_FLOAT&&(ne=e.RG16F),V===e.UNSIGNED_BYTE&&(ne=e.RG8),V===e.UNSIGNED_SHORT&&ue&&(ne=ue.RG16_EXT),V===e.SHORT&&ue&&(ne=ue.RG16_SNORM_EXT)),_===e.RG_INTEGER&&(V===e.UNSIGNED_BYTE&&(ne=e.RG8UI),V===e.UNSIGNED_SHORT&&(ne=e.RG16UI),V===e.UNSIGNED_INT&&(ne=e.RG32UI),V===e.BYTE&&(ne=e.RG8I),V===e.SHORT&&(ne=e.RG16I),V===e.INT&&(ne=e.RG32I)),_===e.RGB_INTEGER&&(V===e.UNSIGNED_BYTE&&(ne=e.RGB8UI),V===e.UNSIGNED_SHORT&&(ne=e.RGB16UI),V===e.UNSIGNED_INT&&(ne=e.RGB32UI),V===e.BYTE&&(ne=e.RGB8I),V===e.SHORT&&(ne=e.RGB16I),V===e.INT&&(ne=e.RGB32I)),_===e.RGBA_INTEGER&&(V===e.UNSIGNED_BYTE&&(ne=e.RGBA8UI),V===e.UNSIGNED_SHORT&&(ne=e.RGBA16UI),V===e.UNSIGNED_INT&&(ne=e.RGBA32UI),V===e.BYTE&&(ne=e.RGBA8I),V===e.SHORT&&(ne=e.RGBA16I),V===e.INT&&(ne=e.RGBA32I)),_===e.RGB&&(V===e.UNSIGNED_SHORT&&ue&&(ne=ue.RGB16_EXT),V===e.SHORT&&ue&&(ne=ue.RGB16_SNORM_EXT),V===e.UNSIGNED_INT_5_9_9_9_REV&&(ne=e.RGB9_E5),V===e.UNSIGNED_INT_10F_11F_11F_REV&&(ne=e.R11F_G11F_B10F)),_===e.RGBA){let re=ce?Ca:st.getTransfer(ee);V===e.FLOAT&&(ne=e.RGBA32F),V===e.HALF_FLOAT&&(ne=e.RGBA16F),V===e.UNSIGNED_BYTE&&(ne=re===ot?e.SRGB8_ALPHA8:e.RGBA8),V===e.UNSIGNED_SHORT&&ue&&(ne=ue.RGBA16_EXT),V===e.SHORT&&ue&&(ne=ue.RGBA16_SNORM_EXT),V===e.UNSIGNED_SHORT_4_4_4_4&&(ne=e.RGBA4),V===e.UNSIGNED_SHORT_5_5_5_1&&(ne=e.RGB5_A1)}return(ne===e.R16F||ne===e.R32F||ne===e.RG16F||ne===e.RG32F||ne===e.RGBA16F||ne===e.RGBA32F)&&n.get("EXT_color_buffer_float"),ne}function x(C,_){let V;return C?_===null||_===Zn||_===Fi?V=e.DEPTH24_STENCIL8:_===cn?V=e.DEPTH32F_STENCIL8:_===tr&&(V=e.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Zn||_===Fi?V=e.DEPTH_COMPONENT24:_===cn?V=e.DEPTH_COMPONENT32F:_===tr&&(V=e.DEPTH_COMPONENT16),V}function M(C,_){return d(C)===!0||C.isFramebufferTexture&&C.minFilter!==en&&C.minFilter!==it?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function w(C){let _=C.target;_.removeEventListener("dispose",w),S(_),_.isVideoTexture&&v.delete(_),_.isHTMLTexture&&h.delete(_)}function g(C){let _=C.target;_.removeEventListener("dispose",g),I(_)}function S(C){let _=i.get(C);if(_.__webglInit===void 0)return;let V=C.source,Y=f.get(V);if(Y){let ee=Y[_.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&y(C),Object.keys(Y).length===0&&f.delete(V)}i.remove(C)}function y(C){let _=i.get(C);e.deleteTexture(_.__webglTexture);let V=C.source,Y=f.get(V);delete Y[_.__cacheKey],a.memory.textures--}function I(C){let _=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(_.__webglFramebuffer[Y]))for(let ee=0;ee<_.__webglFramebuffer[Y].length;ee++)e.deleteFramebuffer(_.__webglFramebuffer[Y][ee]);else e.deleteFramebuffer(_.__webglFramebuffer[Y]);_.__webglDepthbuffer&&e.deleteRenderbuffer(_.__webglDepthbuffer[Y])}else{if(Array.isArray(_.__webglFramebuffer))for(let Y=0;Y<_.__webglFramebuffer.length;Y++)e.deleteFramebuffer(_.__webglFramebuffer[Y]);else e.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&e.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&e.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Y=0;Y<_.__webglColorRenderbuffer.length;Y++)_.__webglColorRenderbuffer[Y]&&e.deleteRenderbuffer(_.__webglColorRenderbuffer[Y]);_.__webglDepthRenderbuffer&&e.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let V=C.textures;for(let Y=0,ee=V.length;Y<ee;Y++){let ce=i.get(V[Y]);ce.__webglTexture&&(e.deleteTexture(ce.__webglTexture),a.memory.textures--),i.remove(V[Y])}i.remove(C)}let P=0;function D(){P=0}function L(){return P}function G(C){P=C}function k(){let C=P;return C>=r.maxTextures&&Je("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),P+=1,C}function Z(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function H(C,_){let V=i.get(C);if(C.isVideoTexture&&F(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let Y=C.image;if(Y===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{J(V,C,_);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,V.__webglTexture,e.TEXTURE0+_)}function q(C,_){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){J(V,C,_);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,V.__webglTexture,e.TEXTURE0+_)}function z(C,_){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){J(V,C,_);return}t.bindTexture(e.TEXTURE_3D,V.__webglTexture,e.TEXTURE0+_)}function te(C,_){let V=i.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&V.__version!==C.version){ge(V,C,_);return}t.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture,e.TEXTURE0+_)}let j={[Ln]:e.REPEAT,[Pn]:e.CLAMP_TO_EDGE,[Ur]:e.MIRRORED_REPEAT},Q={[en]:e.NEAREST,[Nr]:e.NEAREST_MIPMAP_NEAREST,[hi]:e.NEAREST_MIPMAP_LINEAR,[it]:e.LINEAR,[Ni]:e.LINEAR_MIPMAP_NEAREST,[In]:e.LINEAR_MIPMAP_LINEAR},Me={[El]:e.NEVER,[Al]:e.ALWAYS,[xl]:e.LESS,[zr]:e.LEQUAL,[Ml]:e.EQUAL,[Wr]:e.GEQUAL,[Tl]:e.GREATER,[bl]:e.NOTEQUAL};function fe(C,_){if(_.type===cn&&n.has("OES_texture_float_linear")===!1&&(_.magFilter===it||_.magFilter===Ni||_.magFilter===hi||_.magFilter===In||_.minFilter===it||_.minFilter===Ni||_.minFilter===hi||_.minFilter===In)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(C,e.TEXTURE_WRAP_S,j[_.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,j[_.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,j[_.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,Q[_.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,Q[_.minFilter]),_.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,Me[_.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===en||_.minFilter!==hi&&_.minFilter!==In||_.type===cn&&n.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let V=n.get("EXT_texture_filter_anisotropic");e.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function oe(C,_){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",w));let Y=_.source,ee=f.get(Y);ee===void 0&&(ee={},f.set(Y,ee));let ce=Z(_);if(ce!==C.__cacheKey){ee[ce]===void 0&&(ee[ce]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ee[ce].usedTimes++;let ue=ee[C.__cacheKey];ue!==void 0&&(ee[C.__cacheKey].usedTimes--,ue.usedTimes===0&&y(_)),C.__cacheKey=ce,C.__webglTexture=ee[ce].texture}return V}function O(C,_,V){return Math.floor(Math.floor(C/V)/_)}function K(C,_,V,Y){let ce=C.updateRanges;if(ce.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,_.width,_.height,V,Y,_.data);else{ce.sort((Ce,_e)=>Ce.start-_e.start);let ue=0;for(let Ce=1;Ce<ce.length;Ce++){let _e=ce[ue],pe=ce[Ce],Le=_e.start+_e.count,De=O(pe.start,_.width,4),Be=O(_e.start,_.width,4);pe.start<=Le+1&&De===Be&&O(pe.start+pe.count-1,_.width,4)===De?_e.count=Math.max(_e.count,pe.start+pe.count-_e.start):(++ue,ce[ue]=pe)}ce.length=ue+1;let ne=t.getParameter(e.UNPACK_ROW_LENGTH),re=t.getParameter(e.UNPACK_SKIP_PIXELS),de=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,_.width);for(let Ce=0,_e=ce.length;Ce<_e;Ce++){let pe=ce[Ce],Le=Math.floor(pe.start/4),De=Math.ceil(pe.count/4),Be=Le%_.width,N=Math.floor(Le/_.width),he=De,ie=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,Be),t.pixelStorei(e.UNPACK_SKIP_ROWS,N),t.texSubImage2D(e.TEXTURE_2D,0,Be,N,he,ie,V,Y,_.data)}C.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,ne),t.pixelStorei(e.UNPACK_SKIP_PIXELS,re),t.pixelStorei(e.UNPACK_SKIP_ROWS,de)}}function J(C,_,V){let Y=e.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Y=e.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Y=e.TEXTURE_3D);let ee=oe(C,_),ce=_.source;t.bindTexture(Y,C.__webglTexture,e.TEXTURE0+V);let ue=i.get(ce);if(ce.version!==ue.__version||ee===!0){if(t.activeTexture(e.TEXTURE0+V),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let ie=st.getPrimaries(st.workingColorSpace),me=_.colorSpace===Mn?null:st.getPrimaries(_.colorSpace),xe=_.colorSpace===Mn||ie===me?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe)}t.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment);let re=p(_.image,!1,r.maxTextureSize);re=Ot(_,re);let de=o.convert(_.format,_.colorSpace),Ce=o.convert(_.type),_e=E(_.internalFormat,de,Ce,_.normalized,_.colorSpace,_.isVideoTexture);fe(Y,_);let pe,Le=_.mipmaps,De=_.isVideoTexture!==!0,Be=ue.__version===void 0||ee===!0,N=ce.dataReady,he=M(_,re);if(_.isDepthTexture)_e=x(_.format===gi,_.type),Be&&(De?t.texStorage2D(e.TEXTURE_2D,1,_e,re.width,re.height):t.texImage2D(e.TEXTURE_2D,0,_e,re.width,re.height,0,de,Ce,null));else if(_.isDataTexture)if(Le.length>0){De&&Be&&t.texStorage2D(e.TEXTURE_2D,he,_e,Le[0].width,Le[0].height);for(let ie=0,me=Le.length;ie<me;ie++)pe=Le[ie],De?N&&t.texSubImage2D(e.TEXTURE_2D,ie,0,0,pe.width,pe.height,de,Ce,pe.data):t.texImage2D(e.TEXTURE_2D,ie,_e,pe.width,pe.height,0,de,Ce,pe.data);_.generateMipmaps=!1}else De?(Be&&t.texStorage2D(e.TEXTURE_2D,he,_e,re.width,re.height),N&&K(_,re,de,Ce)):t.texImage2D(e.TEXTURE_2D,0,_e,re.width,re.height,0,de,Ce,re.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){De&&Be&&t.texStorage3D(e.TEXTURE_2D_ARRAY,he,_e,Le[0].width,Le[0].height,re.depth);for(let ie=0,me=Le.length;ie<me;ie++)if(pe=Le[ie],_.format!==bt)if(de!==null)if(De){if(N)if(_.layerUpdates.size>0){let xe=os(pe.width,pe.height,_.format,_.type);for(let ae of _.layerUpdates){let Pe=pe.data.subarray(ae*xe/pe.data.BYTES_PER_ELEMENT,(ae+1)*xe/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,ae,pe.width,pe.height,1,de,Pe)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,pe.width,pe.height,re.depth,de,pe.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ie,_e,pe.width,pe.height,re.depth,0,pe.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?N&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,pe.width,pe.height,re.depth,de,Ce,pe.data):t.texImage3D(e.TEXTURE_2D_ARRAY,ie,_e,pe.width,pe.height,re.depth,0,de,Ce,pe.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{De&&Be&&t.texStorage2D(e.TEXTURE_2D,he,_e,Le[0].width,Le[0].height);for(let ie=0,me=Le.length;ie<me;ie++)pe=Le[ie],_.format!==bt?de!==null?De?N&&t.compressedTexSubImage2D(e.TEXTURE_2D,ie,0,0,pe.width,pe.height,de,pe.data):t.compressedTexImage2D(e.TEXTURE_2D,ie,_e,pe.width,pe.height,0,pe.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?N&&t.texSubImage2D(e.TEXTURE_2D,ie,0,0,pe.width,pe.height,de,Ce,pe.data):t.texImage2D(e.TEXTURE_2D,ie,_e,pe.width,pe.height,0,de,Ce,pe.data)}else if(_.isDataArrayTexture)if(De){if(Be&&t.texStorage3D(e.TEXTURE_2D_ARRAY,he,_e,re.width,re.height,re.depth),N)if(_.layerUpdates.size>0){let ie=os(re.width,re.height,_.format,_.type);for(let me of _.layerUpdates){let xe=re.data.subarray(me*ie/re.data.BYTES_PER_ELEMENT,(me+1)*ie/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,me,re.width,re.height,1,de,Ce,xe)}_.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,de,Ce,re.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,_e,re.width,re.height,re.depth,0,de,Ce,re.data);else if(_.isData3DTexture)De?(Be&&t.texStorage3D(e.TEXTURE_3D,he,_e,re.width,re.height,re.depth),N&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,de,Ce,re.data)):t.texImage3D(e.TEXTURE_3D,0,_e,re.width,re.height,re.depth,0,de,Ce,re.data);else if(_.isFramebufferTexture){if(Be)if(De)t.texStorage2D(e.TEXTURE_2D,he,_e,re.width,re.height);else{let ie=re.width,me=re.height;for(let xe=0;xe<he;xe++)t.texImage2D(e.TEXTURE_2D,xe,_e,ie,me,0,de,Ce,null),ie>>=1,me>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in e){let ie=e.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),re.parentNode!==ie){ie.appendChild(re),h.add(_),ie.onpaint=me=>{let xe=me.changedElements;for(let ae of h)xe.includes(ae.image)&&(ae.needsUpdate=!0)},ie.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,re);else{let xe=e.RGBA,ae=e.RGBA,Pe=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,xe,ae,Pe,re)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Le.length>0){if(De&&Be){let ie=et(Le[0]);t.texStorage2D(e.TEXTURE_2D,he,_e,ie.width,ie.height)}for(let ie=0,me=Le.length;ie<me;ie++)pe=Le[ie],De?N&&t.texSubImage2D(e.TEXTURE_2D,ie,0,0,de,Ce,pe):t.texImage2D(e.TEXTURE_2D,ie,_e,de,Ce,pe);_.generateMipmaps=!1}else if(De){if(Be){let ie=et(re);t.texStorage2D(e.TEXTURE_2D,he,_e,ie.width,ie.height)}N&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,de,Ce,re)}else t.texImage2D(e.TEXTURE_2D,0,_e,de,Ce,re);d(_)&&R(Y),ue.__version=ce.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function ge(C,_,V){if(_.image.length!==6)return;let Y=oe(C,_),ee=_.source;t.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+V);let ce=i.get(ee);if(ee.version!==ce.__version||Y===!0){t.activeTexture(e.TEXTURE0+V);let ue=st.getPrimaries(st.workingColorSpace),ne=_.colorSpace===Mn?null:st.getPrimaries(_.colorSpace),re=_.colorSpace===Mn||ue===ne?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let de=_.isCompressedTexture||_.image[0].isCompressedTexture,Ce=_.image[0]&&_.image[0].isDataTexture,_e=[];for(let ae=0;ae<6;ae++)!de&&!Ce?_e[ae]=p(_.image[ae],!0,r.maxCubemapSize):_e[ae]=Ce?_.image[ae].image:_.image[ae],_e[ae]=Ot(_,_e[ae]);let pe=_e[0],Le=o.convert(_.format,_.colorSpace),De=o.convert(_.type),Be=E(_.internalFormat,Le,De,_.normalized,_.colorSpace),N=_.isVideoTexture!==!0,he=ce.__version===void 0||Y===!0,ie=ee.dataReady,me=M(_,pe);fe(e.TEXTURE_CUBE_MAP,_);let xe;if(de){N&&he&&t.texStorage2D(e.TEXTURE_CUBE_MAP,me,Be,pe.width,pe.height);for(let ae=0;ae<6;ae++){xe=_e[ae].mipmaps;for(let Pe=0;Pe<xe.length;Pe++){let we=xe[Pe];_.format!==bt?Le!==null?N?ie&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe,0,0,we.width,we.height,Le,we.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe,Be,we.width,we.height,0,we.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe,0,0,we.width,we.height,Le,De,we.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe,Be,we.width,we.height,0,Le,De,we.data)}}}else{if(xe=_.mipmaps,N&&he){xe.length>0&&me++;let ae=et(_e[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,me,Be,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(Ce){N?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,_e[ae].width,_e[ae].height,Le,De,_e[ae].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Be,_e[ae].width,_e[ae].height,0,Le,De,_e[ae].data);for(let Pe=0;Pe<xe.length;Pe++){let lt=xe[Pe].image[ae].image;N?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe+1,0,0,lt.width,lt.height,Le,De,lt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe+1,Be,lt.width,lt.height,0,Le,De,lt.data)}}else{N?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Le,De,_e[ae]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Be,Le,De,_e[ae]);for(let Pe=0;Pe<xe.length;Pe++){let we=xe[Pe];N?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe+1,0,0,Le,De,we.image[ae]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe+1,Be,Le,De,we.image[ae])}}}d(_)&&R(e.TEXTURE_CUBE_MAP),ce.__version=ee.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function le(C,_,V,Y,ee,ce){let ue=o.convert(V.format,V.colorSpace),ne=o.convert(V.type),re=E(V.internalFormat,ue,ne,V.normalized,V.colorSpace),de=i.get(_),Ce=i.get(V);if(Ce.__renderTarget=_,!de.__hasExternalTextures){let _e=Math.max(1,_.width>>ce),pe=Math.max(1,_.height>>ce);ee===e.TEXTURE_3D||ee===e.TEXTURE_2D_ARRAY?t.texImage3D(ee,ce,re,_e,pe,_.depth,0,ue,ne,null):t.texImage2D(ee,ce,re,_e,pe,0,ue,ne,null)}t.bindFramebuffer(e.FRAMEBUFFER,C),Mt(_)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Y,ee,Ce.__webglTexture,0,gt(_)):(ee===e.TEXTURE_2D||ee>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Y,ee,Ce.__webglTexture,ce),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ue(C,_,V){if(e.bindRenderbuffer(e.RENDERBUFFER,C),_.depthBuffer){let Y=_.depthTexture,ee=Y&&Y.isDepthTexture?Y.type:null,ce=x(_.stencilBuffer,ee),ue=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Mt(_)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,gt(_),ce,_.width,_.height):V?e.renderbufferStorageMultisample(e.RENDERBUFFER,gt(_),ce,_.width,_.height):e.renderbufferStorage(e.RENDERBUFFER,ce,_.width,_.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ue,e.RENDERBUFFER,C)}else{let Y=_.textures;for(let ee=0;ee<Y.length;ee++){let ce=Y[ee],ue=o.convert(ce.format,ce.colorSpace),ne=o.convert(ce.type),re=E(ce.internalFormat,ue,ne,ce.normalized,ce.colorSpace);Mt(_)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,gt(_),re,_.width,_.height):V?e.renderbufferStorageMultisample(e.RENDERBUFFER,gt(_),re,_.width,_.height):e.renderbufferStorage(e.RENDERBUFFER,re,_.width,_.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ct(C,_,V){let Y=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(_.depthTexture);if(ee.__renderTarget=_,(!ee.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Y){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,_.depthTexture.addEventListener("dispose",w)),ee.__webglTexture===void 0){ee.__webglTexture=e.createTexture(),t.bindTexture(e.TEXTURE_CUBE_MAP,ee.__webglTexture),fe(e.TEXTURE_CUBE_MAP,_.depthTexture);let de=o.convert(_.depthTexture.format),Ce=o.convert(_.depthTexture.type),_e;_.depthTexture.format===mi?_e=e.DEPTH_COMPONENT24:_.depthTexture.format===gi&&(_e=e.DEPTH24_STENCIL8);for(let pe=0;pe<6;pe++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,_e,_.width,_.height,0,de,Ce,null)}}else H(_.depthTexture,0);let ce=ee.__webglTexture,ue=gt(_),ne=Y?e.TEXTURE_CUBE_MAP_POSITIVE_X+V:e.TEXTURE_2D,re=_.depthTexture.format===gi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(_.depthTexture.format===mi)Mt(_)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,ne,ce,0,ue):e.framebufferTexture2D(e.FRAMEBUFFER,re,ne,ce,0);else if(_.depthTexture.format===gi)Mt(_)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,ne,ce,0,ue):e.framebufferTexture2D(e.FRAMEBUFFER,re,ne,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ne(C){let _=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let Y=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Y){let ee=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Y.removeEventListener("dispose",ee)};Y.addEventListener("dispose",ee),_.__depthDisposeCallback=ee}_.__boundDepthTexture=Y}if(C.depthTexture&&!_.__autoAllocateDepthBuffer)if(V)for(let Y=0;Y<6;Y++)ct(_.__webglFramebuffer[Y],C,Y);else{let Y=C.texture.mipmaps;Y&&Y.length>0?ct(_.__webglFramebuffer[0],C,0):ct(_.__webglFramebuffer,C,0)}else if(V){_.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[Y]),_.__webglDepthbuffer[Y]===void 0)_.__webglDepthbuffer[Y]=e.createRenderbuffer(),Ue(_.__webglDepthbuffer[Y],C,!1);else{let ee=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=_.__webglDepthbuffer[Y];e.bindRenderbuffer(e.RENDERBUFFER,ce),e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,ce)}}else{let Y=C.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=e.createRenderbuffer(),Ue(_.__webglDepthbuffer,C,!1);else{let ee=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=_.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ce),e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,ce)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ve(C,_,V){let Y=i.get(C);_!==void 0&&le(Y.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),V!==void 0&&Ne(C)}function tt(C){let _=C.texture,V=i.get(C),Y=i.get(_);C.addEventListener("dispose",g);let ee=C.textures,ce=C.isWebGLCubeRenderTarget===!0,ue=ee.length>1;if(ue||(Y.__webglTexture===void 0&&(Y.__webglTexture=e.createTexture()),Y.__version=_.version,a.memory.textures++),ce){V.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer[ne]=[];for(let re=0;re<_.mipmaps.length;re++)V.__webglFramebuffer[ne][re]=e.createFramebuffer()}else V.__webglFramebuffer[ne]=e.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer=[];for(let ne=0;ne<_.mipmaps.length;ne++)V.__webglFramebuffer[ne]=e.createFramebuffer()}else V.__webglFramebuffer=e.createFramebuffer();if(ue)for(let ne=0,re=ee.length;ne<re;ne++){let de=i.get(ee[ne]);de.__webglTexture===void 0&&(de.__webglTexture=e.createTexture(),a.memory.textures++)}if(C.samples>0&&Mt(C)===!1){V.__webglMultisampledFramebuffer=e.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ne=0;ne<ee.length;ne++){let re=ee[ne];V.__webglColorRenderbuffer[ne]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,V.__webglColorRenderbuffer[ne]);let de=o.convert(re.format,re.colorSpace),Ce=o.convert(re.type),_e=E(re.internalFormat,de,Ce,re.normalized,re.colorSpace,C.isXRRenderTarget===!0),pe=gt(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,pe,_e,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ne,e.RENDERBUFFER,V.__webglColorRenderbuffer[ne])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=e.createRenderbuffer(),Ue(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ce){t.bindTexture(e.TEXTURE_CUBE_MAP,Y.__webglTexture),fe(e.TEXTURE_CUBE_MAP,_);for(let ne=0;ne<6;ne++)if(_.mipmaps&&_.mipmaps.length>0)for(let re=0;re<_.mipmaps.length;re++)le(V.__webglFramebuffer[ne][re],C,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,re);else le(V.__webglFramebuffer[ne],C,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);d(_)&&R(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let ne=0,re=ee.length;ne<re;ne++){let de=ee[ne],Ce=i.get(de),_e=e.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(_e=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(_e,Ce.__webglTexture),fe(_e,de),le(V.__webglFramebuffer,C,de,e.COLOR_ATTACHMENT0+ne,_e,0),d(de)&&R(_e)}t.unbindTexture()}else{let ne=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ne=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ne,Y.__webglTexture),fe(ne,_),_.mipmaps&&_.mipmaps.length>0)for(let re=0;re<_.mipmaps.length;re++)le(V.__webglFramebuffer[re],C,_,e.COLOR_ATTACHMENT0,ne,re);else le(V.__webglFramebuffer,C,_,e.COLOR_ATTACHMENT0,ne,0);d(_)&&R(ne),t.unbindTexture()}C.depthBuffer&&Ne(C)}function Ge(C){let _=C.textures;for(let V=0,Y=_.length;V<Y;V++){let ee=_[V];if(d(ee)){let ce=A(C),ue=i.get(ee).__webglTexture;t.bindTexture(ce,ue),R(ce),t.unbindTexture()}}}let mt=[],Dt=[];function Xt(C){if(C.samples>0){if(Mt(C)===!1){let _=C.textures,V=C.width,Y=C.height,ee=e.COLOR_BUFFER_BIT,ce=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=i.get(C),ne=_.length>1;if(ne)for(let de=0;de<_.length;de++)t.bindFramebuffer(e.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer);let re=C.texture.mipmaps;re&&re.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let de=0;de<_.length;de++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=e.STENCIL_BUFFER_BIT)),ne){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ue.__webglColorRenderbuffer[de]);let Ce=i.get(_[de]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ce,0)}e.blitFramebuffer(0,0,V,Y,0,0,V,Y,ee,e.NEAREST),c===!0&&(mt.length=0,Dt.length=0,mt.push(e.COLOR_ATTACHMENT0+de),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(mt.push(ce),Dt.push(ce),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Dt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ne)for(let de=0;de<_.length;de++){t.bindFramebuffer(e.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,ue.__webglColorRenderbuffer[de]);let Ce=i.get(_[de]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,Ce,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let _=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[_])}}}function gt(C){return Math.min(r.maxSamples,C.samples)}function Mt(C){let _=i.get(C);return C.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function F(C){let _=a.render.frame;v.get(C)!==_&&(v.set(C,_),C.update())}function Ot(C,_){let V=C.colorSpace,Y=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==yt&&V!==Mn&&(st.getTransfer(V)===ot?(Y!==bt||ee!==xn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",V)),_}function et(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=D,this.getTextureUnits=L,this.setTextureUnits=G,this.setTexture2D=H,this.setTexture2DArray=q,this.setTexture3D=z,this.setTextureCube=te,this.rebindTextures=Ve,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=le,this.useMultisampledRTT=Mt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Ag(e,n){function t(i,r=Mn){let o,a=st.getTransfer(r);if(i===xn)return e.UNSIGNED_BYTE;if(i===Xo)return e.UNSIGNED_SHORT_4_4_4_4;if(i===qo)return e.UNSIGNED_SHORT_5_5_5_1;if(i===hl)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===ml)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===dl)return e.BYTE;if(i===pl)return e.SHORT;if(i===tr)return e.UNSIGNED_SHORT;if(i===Wo)return e.INT;if(i===Zn)return e.UNSIGNED_INT;if(i===cn)return e.FLOAT;if(i===_t)return e.HALF_FLOAT;if(i===gl)return e.ALPHA;if(i===_l)return e.RGB;if(i===bt)return e.RGBA;if(i===mi)return e.DEPTH_COMPONENT;if(i===gi)return e.DEPTH_STENCIL;if(i===vl)return e.RED;if(i===Ko)return e.RED_INTEGER;if(i===_i)return e.RG;if(i===Yo)return e.RG_INTEGER;if(i===jo)return e.RGBA_INTEGER;if(i===Fr||i===Or||i===Br||i===Hr)if(a===ot)if(o=n.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Fr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Or)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Br)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=n.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Fr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Or)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Br)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$o||i===Zo||i===Qo||i===Jo)if(o=n.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===$o)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zo)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qo)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jo)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ea||i===ta||i===na||i===ia||i===ra||i===Gr||i===oa)if(o=n.get("WEBGL_compressed_texture_etc"),o!==null){if(i===ea||i===ta)return a===ot?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===na)return a===ot?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===ia)return o.COMPRESSED_R11_EAC;if(i===ra)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Gr)return o.COMPRESSED_RG11_EAC;if(i===oa)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===aa||i===sa||i===ca||i===la||i===fa||i===ua||i===da||i===pa||i===ha||i===ma||i===ga||i===_a||i===va||i===Sa)if(o=n.get("WEBGL_compressed_texture_astc"),o!==null){if(i===aa)return a===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sa)return a===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ca)return a===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===la)return a===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fa)return a===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ua)return a===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===da)return a===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pa)return a===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ha)return a===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ma)return a===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ga)return a===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_a)return a===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===va)return a===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sa)return a===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ea||i===xa||i===Ma)if(o=n.get("EXT_texture_compression_bptc"),o!==null){if(i===Ea)return a===ot?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xa)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ma)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ta||i===ba||i===Vr||i===Aa)if(o=n.get("EXT_texture_compression_rgtc"),o!==null){if(i===Ta)return o.COMPRESSED_RED_RGTC1_EXT;if(i===ba)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Aa)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fi?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}var Rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wg=`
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

}`,xs=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){let i=new qa(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){let t=n.cameras[0].viewport,i=new dn({vertexShader:Rg,fragmentShader:wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new lr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ms=class extends Pl{constructor(n,t){super();let i=this,r=null,o=1,a=null,s="local-floor",c=1,l=null,v=null,h=null,u=null,f=null,m=null,b=typeof XRWebGLBinding<"u",p=new xs,d={},R=t.getContextAttributes(),A=null,E=null,x=[],M=[],w=new at,g=null,S=null,y=new Wn;y.viewport=new Vt;let I=new Wn;I.viewport=new Vt;let P=[y,I],D=new Vl,L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let K=x[O];return K===void 0&&(K=new Kr,x[O]=K),K.getTargetRaySpace()},this.getControllerGrip=function(O){let K=x[O];return K===void 0&&(K=new Kr,x[O]=K),K.getGripSpace()},this.getHand=function(O){let K=x[O];return K===void 0&&(K=new Kr,x[O]=K),K.getHandSpace()};function k(O){let K=M.indexOf(O.inputSource);if(K===-1)return;let J=x[K];J!==void 0&&(J.update(O.inputSource,O.frame,l||a),J.dispatchEvent({type:O.type,data:O.inputSource}))}function Z(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",H);for(let O=0;O<x.length;O++){let K=M[O];K!==null&&(M[O]=null,x[O].disconnect(K))}L=null,G=null,p.reset();for(let O in d)delete d[O];if(n.setRenderTarget(A),f=null,u=null,h=null,r=null,E=null,oe.stop(),i.isPresenting=!1,n.setPixelRatio(g),n.setSize(w.width,w.height,!1),S!==null){let O=S.camera;O.fov=S.fov,O.zoom=S.zoom,O.updateProjectionMatrix(),S=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){o=O,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){s=O,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(O){if(r=O,r!==null){if(A=n.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",H),R.xrCompatible!==!0&&await t.makeXRCompatible(),g=n.getPixelRatio(),n.getSize(w),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ge=null,le=null;R.depth&&(le=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=R.stencil?gi:mi,ge=R.stencil?Fi:Zn);let Ue={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:o};h=this.getBinding(),u=h.createProjectionLayer(Ue),r.updateRenderState({layers:[u]}),n.setPixelRatio(1),n.setSize(u.textureWidth,u.textureHeight,!1),E=new Yt(u.textureWidth,u.textureHeight,{format:bt,type:xn,depthTexture:new sr(u.textureWidth,u.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:R.stencil,colorSpace:n.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let J={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:f}),n.setPixelRatio(1),n.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new Yt(f.framebufferWidth,f.framebufferHeight,{format:bt,type:xn,colorSpace:n.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(s),oe.setContext(r),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(O){for(let K=0;K<O.removed.length;K++){let J=O.removed[K],ge=M.indexOf(J);ge>=0&&(M[ge]=null,x[ge].disconnect(J))}for(let K=0;K<O.added.length;K++){let J=O.added[K],ge=M.indexOf(J);if(ge===-1){for(let Ue=0;Ue<x.length;Ue++)if(Ue>=M.length){M.push(J),ge=Ue;break}else if(M[Ue]===null){M[Ue]=J,ge=Ue;break}if(ge===-1)break}let le=x[ge];le&&le.connect(J)}}let q=new se,z=new se;function te(O,K,J){q.setFromMatrixPosition(K.matrixWorld),z.setFromMatrixPosition(J.matrixWorld);let ge=q.distanceTo(z),le=K.projectionMatrix.elements,Ue=J.projectionMatrix.elements,ct=le[14]/(le[10]-1),Ne=le[14]/(le[10]+1),Ve=(le[9]+1)/le[5],tt=(le[9]-1)/le[5],Ge=(le[8]-1)/le[0],mt=(Ue[8]+1)/Ue[0],Dt=ct*Ge,Xt=ct*mt,gt=ge/(-Ge+mt),Mt=gt*-Ge;if(K.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Mt),O.translateZ(gt),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),le[10]===-1)O.projectionMatrix.copy(K.projectionMatrix),O.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let F=ct+gt,Ot=Ne+gt,et=Dt-Mt,C=Xt+(ge-Mt),_=Ve*Ne/Ot*F,V=tt*Ne/Ot*F;O.projectionMatrix.makePerspective(et,C,_,V,F,Ot),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function j(O,K){K===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(K.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(r===null)return;let K=O.near,J=O.far;p.texture!==null&&(p.depthNear>0&&(K=p.depthNear),p.depthFar>0&&(J=p.depthFar)),D.near=I.near=y.near=K,D.far=I.far=y.far=J,(L!==D.near||G!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),L=D.near,G=D.far),D.layers.mask=O.layers.mask|6,y.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let ge=O.parent,le=D.cameras;j(D,ge);for(let Ue=0;Ue<le.length;Ue++)j(le[Ue],ge);le.length===2?te(D,y,I):D.projectionMatrix.copy(y.projectionMatrix),S===null&&O.isPerspectiveCamera&&(S={camera:O,fov:O.fov,zoom:O.zoom}),Q(O,D,ge)};function Q(O,K,J){J===null?O.matrix.copy(K.matrixWorld):(O.matrix.copy(J.matrixWorld),O.matrix.invert(),O.matrix.multiply(K.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(K.projectionMatrix),O.projectionMatrixInverse.copy(K.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Il*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(O){c=O,u!==null&&(u.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(O){return d[O]};let Me=null;function fe(O,K){if(v=K.getViewerPose(l||a),m=K,v!==null){let J=v.views;f!==null&&(n.setRenderTargetFramebuffer(E,f.framebuffer),n.setRenderTarget(E));let ge=!1;J.length!==D.cameras.length&&(D.cameras.length=0,ge=!0);for(let Ne=0;Ne<J.length;Ne++){let Ve=J[Ne],tt=null;if(f!==null)tt=f.getViewport(Ve);else{let mt=h.getViewSubImage(u,Ve);tt=mt.viewport,Ne===0&&(n.setRenderTargetTextures(E,mt.colorTexture,mt.depthStencilTexture),n.setRenderTarget(E))}let Ge=P[Ne];Ge===void 0&&(Ge=new Wn,Ge.layers.enable(Ne),Ge.viewport=new Vt,P[Ne]=Ge),Ge.matrix.fromArray(Ve.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Ve.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(tt.x,tt.y,tt.width,tt.height),Ne===0&&(D.matrix.copy(Ge.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ge===!0&&D.cameras.push(Ge)}let le=r.enabledFeatures;if(le&&le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){h=i.getBinding();let Ne=h.getDepthInformation(J[0]);Ne&&Ne.isValid&&Ne.texture&&p.init(Ne,r.renderState)}if(le&&le.includes("camera-access")&&b){n.state.unbindTexture(),h=i.getBinding();for(let Ne=0;Ne<J.length;Ne++){let Ve=J[Ne].camera;if(Ve){let tt=d[Ve];tt||(tt=new qa,d[Ve]=tt);let Ge=h.getCameraImage(Ve);tt.sourceTexture=Ge}}}}for(let J=0;J<x.length;J++){let ge=M[J],le=x[J];ge!==null&&le!==void 0&&le.update(ge,K,l||a)}Me&&Me(O,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),m=null}let oe=new yf;oe.setAnimationLoop(fe),this.setAnimationLoop=function(O){Me=O},this.dispose=function(){}}},yg=new ln,Uf=new Ke;Uf.set(-1,0,0,0,1,0,0,0,1);function Cg(e,n){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Ya(e)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,R,A,E){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?o(p,d):d.isMeshLambertMaterial?(o(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(o(p,d),h(p,d)):d.isMeshPhongMaterial?(o(p,d),v(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(o(p,d),u(p,d),d.isMeshPhysicalMaterial&&f(p,d,E)):d.isMeshMatcapMaterial?(o(p,d),m(p,d)):d.isMeshDepthMaterial?o(p,d):d.isMeshDistanceMaterial?(o(p,d),b(p,d)):d.isMeshNormalMaterial?o(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&s(p,d)):d.isPointsMaterial?c(p,d,R,A):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===qt&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===qt&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let R=n.get(d),A=R.envMap,E=R.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(yg.makeRotationFromEuler(E)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Uf),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function s(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,R,A){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*R,p.scale.value=A*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function v(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function f(p,d,R){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===qt&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=R.texture,p.transmissionSamplerSize.value.set(R.width,R.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,d){d.matcap&&(p.matcap.value=d.matcap)}function b(p,d){let R=n.get(d).light;p.referencePosition.value.setFromMatrixPosition(R.matrixWorld),p.nearDistance.value=R.shadow.camera.near,p.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Lg(e,n,t,i){let r={},o={},a=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,x){let M=x.program;i.uniformBlockBinding(E,M)}function l(E,x){let M=r[E.id];M===void 0&&(p(E),M=v(E),r[E.id]=M,E.addEventListener("dispose",R));let w=x.program;i.updateUBOMapping(E,w);let g=n.render.frame;o[E.id]!==g&&(u(E),o[E.id]=g)}function v(E){let x=h();E.__bindingPointIndex=x;let M=e.createBuffer(),w=E.__size,g=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,w,g),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,M),M}function h(){for(let E=0;E<s;E++)if(a.indexOf(E)===-1)return a.push(E),E;return ut("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){let x=r[E.id],M=E.uniforms,w=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let g=0,S=M.length;g<S;g++){let y=M[g];if(Array.isArray(y))for(let I=0,P=y.length;I<P;I++)f(y[I],g,I,w);else f(y,g,0,w)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(E,x,M,w){if(b(E,x,M,w)===!0){let g=E.__offset,S=E.value;if(Array.isArray(S)){let y=0;for(let I=0;I<S.length;I++){let P=S[I],D=d(P);m(P,E.__data,y),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(y+=D.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(S,E.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,g,E.__data)}}function m(E,x,M){typeof E=="number"||typeof E=="boolean"?x[0]=E:E.isMatrix3?(x[0]=E.elements[0],x[1]=E.elements[1],x[2]=E.elements[2],x[3]=0,x[4]=E.elements[3],x[5]=E.elements[4],x[6]=E.elements[5],x[7]=0,x[8]=E.elements[6],x[9]=E.elements[7],x[10]=E.elements[8],x[11]=0):ArrayBuffer.isView(E)?x.set(new E.constructor(E.buffer,E.byteOffset,x.length)):E.toArray(x,M)}function b(E,x,M,w){let g=E.value,S=x+"_"+M;if(w[S]===void 0)return typeof g=="number"||typeof g=="boolean"?w[S]=g:ArrayBuffer.isView(g)?w[S]=g.slice():w[S]=g.clone(),!0;{let y=w[S];if(typeof g=="number"||typeof g=="boolean"){if(y!==g)return w[S]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(y.equals(g)===!1)return y.copy(g),!0}}return!1}function p(E){let x=E.uniforms,M=0,w=16;for(let S=0,y=x.length;S<y;S++){let I=Array.isArray(x[S])?x[S]:[x[S]];for(let P=0,D=I.length;P<D;P++){let L=I[P],G=Array.isArray(L.value)?L.value:[L.value];for(let k=0,Z=G.length;k<Z;k++){let H=G[k],q=d(H),z=M%w,te=z%q.boundary,j=z+te;M+=te,j!==0&&w-j<q.storage&&(M+=w-j),L.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=q.storage}}}let g=M%w;return g>0&&(M+=w-g),E.__size=M,E.__cache={},this}function d(E){let x={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(x.boundary=4,x.storage=4):E.isVector2?(x.boundary=8,x.storage=8):E.isVector3||E.isColor?(x.boundary=16,x.storage=12):E.isVector4?(x.boundary=16,x.storage=16):E.isMatrix3?(x.boundary=48,x.storage=48):E.isMatrix4?(x.boundary=64,x.storage=64):E.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(x.boundary=16,x.storage=E.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",E),x}function R(E){let x=E.target;x.removeEventListener("dispose",R);let M=a.indexOf(x.__bindingPointIndex);a.splice(M,1),e.deleteBuffer(r[x.id]),delete r[x.id],delete o[x.id]}function A(){for(let E in r)e.deleteBuffer(r[E]);a=[],r={},o={}}return{bind:c,update:l,dispose:A}}var Pg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Nn=null;function Ig(){return Nn===null&&(Nn=new Hi(Pg,16,16,_i,_t),Nn.name="DFG_LUT",Nn.minFilter=it,Nn.magFilter=it,Nn.wrapS=Pn,Nn.wrapT=Pn,Nn.generateMipmaps=!1,Nn.needsUpdate=!0),Nn}var ao=class{constructor(n={}){let{canvas:t=wl(),context:i=null,depth:r=!0,stencil:o=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=xn}=n;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let b=f,p=new Set([jo,Yo,Ko]),d=new Set([xn,Zn,tr,Fi,Xo,qo]),R=new Uint32Array(4),A=new Int32Array(4),E=new se,x=null,M=null,w=[],g=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,I=!1,P=null,D=null,L=null,G=null;this._outputColorSpace=Kt;let k=0,Z=0,H=null,q=-1,z=null,te=new Vt,j=new Vt,Q=null,Me=new Fe(0),fe=0,oe=t.width,O=t.height,K=1,J=null,ge=null,le=new Vt(0,0,oe,O),Ue=new Vt(0,0,oe,O),ct=!1,Ne=new Ba,Ve=!1,tt=!1,Ge=new ln,mt=new se,Dt=new Vt,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function Mt(){return H===null?K:1}let F=i;function Ot(T,U){return t.getContext(T,U)}let et,C,_,V,Y,ee,ce,ue,ne,re,de,Ce,_e,pe,Le,De,Be,N,he,ie,me,xe,ae;try{let T={alpha:!0,depth:r,stencil:o,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:v,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",En,!1),F===null){let U="webgl2";if(F=Ot(U,T),F===null)throw Ot(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(T){throw t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",En,!1),ut("WebGLRenderer: "+T.message),T}function Pe(){et=new Hh(F),et.init(),me=new Ag(F,et),C=new Ch(F,et,n,me),_=new Tg(F,et),C.reversedDepthBuffer&&u&&_.buffers.depth.setReversed(!0),D=F.createFramebuffer(),L=F.createFramebuffer(),G=F.createFramebuffer(),V=new kh(F),Y=new lg,ee=new bg(F,et,_,Y,C,me,V),ce=new Bh(y),ue=new Wu(F),xe=new wh(F,ue),ne=new Gh(F,ue,V,xe),re=new Wh(F,ne,ue,xe,V),N=new zh(F,C,ee),Le=new Lh(Y),de=new cg(y,ce,et,C,xe,Le),Ce=new Cg(y,Y),_e=new ug,pe=new _g(et),Be=new Rh(y,ce,_,re,m,c),De=new Mg(y,re,C),ae=new Lg(F,V,C,_),he=new yh(F,et,V),ie=new Vh(F,et,V),V.programs=de.programs,y.capabilities=C,y.extensions=et,y.properties=Y,y.renderLists=_e,y.shadowMap=De,y.state=_,y.info=V}b!==xn&&(S=new qh(b,t.width,t.height,s,r,o));let we=new Ms(y,F);this.xr=we,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=et.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=et.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(T){T!==void 0&&(K=T,this.setSize(oe,O,!1))},this.getSize=function(T){return T.set(oe,O)},this.setSize=function(T,U,$=!0){if(we.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=T,O=U,t.width=Math.floor(T*K),t.height=Math.floor(U*K),$===!0&&(t.style.width=T+"px",t.style.height=U+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(oe*K,O*K).floor()},this.setDrawingBufferSize=function(T,U,$){oe=T,O=U,K=$,t.width=Math.floor(T*$),t.height=Math.floor(U*$),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(b===xn){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(te)},this.getViewport=function(T){return T.copy(le)},this.setViewport=function(T,U,$,W){T.isVector4?le.set(T.x,T.y,T.z,T.w):le.set(T,U,$,W),_.viewport(te.copy(le).multiplyScalar(K).round())},this.getScissor=function(T){return T.copy(Ue)},this.setScissor=function(T,U,$,W){T.isVector4?Ue.set(T.x,T.y,T.z,T.w):Ue.set(T,U,$,W),_.scissor(j.copy(Ue).multiplyScalar(K).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(T){_.setScissorTest(ct=T)},this.setOpaqueSort=function(T){J=T},this.setTransparentSort=function(T){ge=T},this.getClearColor=function(T){return T.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,$=!0){let W=0;if(T){let X=!1;if(H!==null){let Ee=H.texture.format;X=p.has(Ee)}if(X){let Ee=H.texture.type,be=d.has(Ee),Se=Be.getClearColor(),Ae=Be.getClearAlpha(),ye=Se.r,ke=Se.g,Xe=Se.b;be?(R[0]=ye,R[1]=ke,R[2]=Xe,R[3]=Ae,F.clearBufferuiv(F.COLOR,0,R)):(A[0]=ye,A[1]=ke,A[2]=Xe,A[3]=Ae,F.clearBufferiv(F.COLOR,0,A))}else W|=F.COLOR_BUFFER_BIT}U&&(W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),P=T},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",En,!1),Be.dispose(),_e.dispose(),pe.dispose(),Y.dispose(),ce.dispose(),re.dispose(),xe.dispose(),ae.dispose(),de.dispose(),we.dispose(),we.removeEventListener("sessionstart",vc),we.removeEventListener("sessionend",Sc),li.stop()};function lt(T){T.preventDefault(),Ia("WebGLRenderer: Context Lost."),I=!0}function Ze(){Ia("WebGLRenderer: Context Restored."),I=!1;let T=V.autoReset,U=De.enabled,$=De.autoUpdate,W=De.needsUpdate,X=De.type;Pe(),V.autoReset=T,De.enabled=U,De.autoUpdate=$,De.needsUpdate=W,De.type=X}function En(T){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function wn(T){let U=T.target;U.removeEventListener("dispose",wn),Ou(U)}function Ou(T){Bu(T),Y.remove(T)}function Bu(T){let U=Y.get(T).programs;U!==void 0&&(U.forEach(function($){de.releaseProgram($)}),T.isShaderMaterial&&de.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,$,W,X,Ee){U===null&&(U=Xt);let be=X.isMesh&&X.matrixWorld.determinantAffine()<0,Se=Vu(T,U,$,W,X);_.setMaterial(W,be);let Ae=$.index,ye=1;if(W.wireframe===!0){if(Ae=ne.getWireframeAttribute($),Ae===void 0)return;ye=2}let ke=$.drawRange,Xe=$.attributes.position,Re=ke.start*ye,Qe=(ke.start+ke.count)*ye;Ee!==null&&(Re=Math.max(Re,Ee.start*ye),Qe=Math.min(Qe,(Ee.start+Ee.count)*ye)),Ae!==null?(Re=Math.max(Re,0),Qe=Math.min(Qe,Ae.count)):Xe!=null&&(Re=Math.max(Re,0),Qe=Math.min(Qe,Xe.count));let Tt=Qe-Re;if(Tt<0||Tt===1/0)return;xe.setup(X,W,Se,$,Ae);let dt,rt=he;if(Ae!==null&&(dt=ue.get(Ae),rt=ie,rt.setIndex(dt)),X.isMesh)W.wireframe===!0?(_.setLineWidth(W.wireframeLinewidth*Mt()),rt.setMode(F.LINES)):rt.setMode(F.TRIANGLES);else if(X.isLine){let Bt=W.linewidth;Bt===void 0&&(Bt=1),_.setLineWidth(Bt*Mt()),X.isLineSegments?rt.setMode(F.LINES):X.isLineLoop?rt.setMode(F.LINE_LOOP):rt.setMode(F.LINE_STRIP)}else X.isPoints?rt.setMode(F.POINTS):X.isSprite&&rt.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(et.get("WEBGL_multi_draw"))rt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Bt=X._multiDrawStarts,Te=X._multiDrawCounts,Gt=X._multiDrawCount,je=Ae?ue.get(Ae).bytesPerElement:1,an=Y.get(W).currentProgram.getUniforms();for(let yn=0;yn<Gt;yn++)an.setValue(F,"_gl_DrawID",yn),rt.render(Bt[yn]/je,Te[yn])}else if(X.isInstancedMesh)rt.renderInstances(Re,Tt,X.count);else if($.isInstancedBufferGeometry){let Bt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Te=Math.min($.instanceCount,Bt);rt.renderInstances(Re,Tt,Te)}else rt.render(Re,Tt)};function _c(T,U,$,W){P!==null&&T.isNodeMaterial&&P.setObject(W,T),Ve===!0&&Le.setState(T,$,!1),T.transparent===!0&&T.side===Ht&&T.forceSinglePass===!1?(T.side=qt,T.needsUpdate=!0,Ir(T,U,W),T.side=Cn,T.needsUpdate=!0,Ir(T,U,W),T.side=Ht):Ir(T,U,W)}this.compile=function(T,U,$=null){$===null&&($=T),P!==null&&P.renderStart(T,U,$),M=pe.get($),M.init(U),g.push(M),$.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),T!==$&&T.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),P!==null&&P.updateLights(M.state.lightsArray),tt=this.localClippingEnabled,Ve=Le.init(this.clippingPlanes,tt),Ve===!0&&Le.setGlobalState(this.clippingPlanes,U),P!==null&&De.render(M.state.shadowsArray,$,U);let W=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ee=X.material;if(Ee)if(Array.isArray(Ee))for(let be=0;be<Ee.length;be++){let Se=Ee[be];_c(Se,$,U,X),W.add(Se)}else _c(Ee,$,U,X),W.add(Ee)}),M=g.pop(),P!==null&&P.renderEnd(),W},this.compileAsync=function(T,U,$=null){let W=this.compile(T,U,$);return new Promise(X=>{function Ee(){if(W.forEach(function(be){let Ae=Y.get(be).currentProgram;(Ae===void 0||Ae.isReady())&&W.delete(be)}),W.size===0){X(T);return}setTimeout(Ee,10)}et.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Io=null;function Hu(T){Io&&Io(T)}function vc(){li.stop()}function Sc(){li.start()}let li=new yf;li.setAnimationLoop(Hu),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(T){Io=T,we.setAnimationLoop(T),T===null?li.stop():li.start()},we.addEventListener("sessionstart",vc),we.addEventListener("sessionend",Sc),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;P!==null&&P.renderStart(T,U);let $=we.enabled===!0&&we.isPresenting===!0,W=S!==null&&(H===null||$)&&S.begin(y,H);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(U),U=we.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,U,H),M=pe.get(T,g.length),M.init(U),M.state.textureUnits=ee.getTextureUnits(),g.push(M),Ge.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Ne.setFromProjectionMatrix(Ge,Pa,U.reversedDepth),tt=this.localClippingEnabled,Ve=Le.init(this.clippingPlanes,tt),x=_e.get(T,w.length),x.init(),w.push(x),we.enabled===!0&&we.isPresenting===!0){let be=y.xr.getDepthSensingMesh();be!==null&&Do(be,U,-1/0,y.sortObjects)}Do(T,U,0,y.sortObjects),x.finish(),P!==null&&P.updateLights(M.state.lightsArray),y.sortObjects===!0&&x.sort(J,ge),gt=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,gt&&Be.addToRenderList(x,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ve===!0&&Le.beginShadows();let X=M.state.shadowsArray;if(De.render(X,T,U),Ve===!0&&Le.endShadows(),(W&&S.hasRenderPass())===!1){let be=x.opaque,Se=x.transmissive;if(M.setupLights(),U.isArrayCamera){let Ae=U.cameras;if(Se.length>0)for(let ye=0,ke=Ae.length;ye<ke;ye++){let Xe=Ae[ye];xc(be,Se,T,Xe)}gt&&Be.render(T);for(let ye=0,ke=Ae.length;ye<ke;ye++){let Xe=Ae[ye];Ec(x,T,Xe,Xe.viewport)}}else Se.length>0&&xc(be,Se,T,U),gt&&Be.render(T),Ec(x,T,U)}H!==null&&Z===0&&(ee.updateMultisampleRenderTarget(H),ee.updateRenderTargetMipmap(H)),W&&S.end(y),T.isScene===!0&&T.onAfterRender(y,T,U),xe.resetDefaultState(),q=-1,z=null,g.pop(),g.length>0?(M=g[g.length-1],ee.setTextureUnits(M.state.textureUnits),Ve===!0&&Le.setGlobalState(y.clippingPlanes,M.state.camera)):M=null,w.pop(),w.length>0?x=w[w.length-1]:x=null,P!==null&&P.renderEnd()};function Do(T,U,$,W){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLightProbeGrid)M.pushLightProbeGrid(T);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(Ne)){W&&Dt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ge);let be=re.update(T),Se=T.material;Se.visible&&x.push(T,be,Se,$,Dt.z,null,U)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(Ne))){let be=re.update(T),Se=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Dt.copy(T.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Dt.copy(be.boundingSphere.center)),Dt.applyMatrix4(T.matrixWorld).applyMatrix4(Ge)),Array.isArray(Se)){let Ae=be.groups;for(let ye=0,ke=Ae.length;ye<ke;ye++){let Xe=Ae[ye],Re=Se[Xe.materialIndex];Re&&Re.visible&&x.push(T,be,Re,$,Dt.z,Xe,U)}}else Se.visible&&x.push(T,be,Se,$,Dt.z,null,U)}}let Ee=T.children;for(let be=0,Se=Ee.length;be<Se;be++)Do(Ee[be],U,$,W)}function Ec(T,U,$,W){let{opaque:X,transmissive:Ee,transparent:be}=T;M.setupLightsView($),Ve===!0&&Le.setGlobalState(y.clippingPlanes,$),W&&_.viewport(te.copy(W)),X.length>0&&Pr(X,U,$),Ee.length>0&&Pr(Ee,U,$),be.length>0&&Pr(be,U,$),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function xc(T,U,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){let Re=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new Yt(1,1,{generateMipmaps:!0,type:Re?_t:xn,minFilter:In,samples:Math.max(4,C.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let Ee=M.state.transmissionRenderTarget[W.id],be=W.viewport||te;Ee.setSize(be.z*y.transmissionResolutionScale,be.w*y.transmissionResolutionScale);let Se=y.getRenderTarget(),Ae=y.getActiveCubeFace(),ye=y.getActiveMipmapLevel();y.setRenderTarget(Ee),y.getClearColor(Me),fe=y.getClearAlpha(),fe<1&&y.setClearColor(16777215,.5),y.clear(),gt&&Be.render($);let ke=y.toneMapping;y.toneMapping=Jt;let Xe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),Ve===!0&&Le.setGlobalState(y.clippingPlanes,W),Pr(T,$,W),ee.updateMultisampleRenderTarget(Ee),ee.updateRenderTargetMipmap(Ee),et.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Qe=0,Tt=U.length;Qe<Tt;Qe++){let dt=U[Qe],{object:rt,geometry:Bt,material:Te,group:Gt}=dt;if(Te.side===Ht&&rt.layers.test(W.layers)){let je=Te.side;Te.side=qt,Te.needsUpdate=!0,Mc(rt,$,W,Bt,Te,Gt),Te.side=je,Te.needsUpdate=!0,Re=!0}}Re===!0&&(ee.updateMultisampleRenderTarget(Ee),ee.updateRenderTargetMipmap(Ee))}y.setRenderTarget(Se,Ae,ye),y.setClearColor(Me,fe),Xe!==void 0&&(W.viewport=Xe),y.toneMapping=ke}function Pr(T,U,$){let W=U.isScene===!0?U.overrideMaterial:null;for(let X=0,Ee=T.length;X<Ee;X++){let be=T[X],{object:Se,geometry:Ae,group:ye}=be,ke=be.material;ke.allowOverride===!0&&W!==null&&(ke=W),Se.layers.test($.layers)&&Mc(Se,U,$,Ae,ke,ye)}}function Mc(T,U,$,W,X,Ee){P!==null&&X.isNodeMaterial&&P.setObject(T,X),T.onBeforeRender(y,U,$,W,X,Ee),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(y,U,$,W,T,Ee),X.transparent===!0&&X.side===Ht&&X.forceSinglePass===!1?(X.side=qt,X.needsUpdate=!0,y.renderBufferDirect($,U,W,X,T,Ee),X.side=Cn,X.needsUpdate=!0,y.renderBufferDirect($,U,W,X,T,Ee),X.side=Ht):y.renderBufferDirect($,U,W,X,T,Ee),T.onAfterRender(y,U,$,W,X,Ee)}function Ir(T,U,$){U.isScene!==!0&&(U=Xt);let W=Y.get(T),X=M.state.lights,Ee=M.state.shadowsArray,be=X.state.version,Se=de.getParameters(T,X.state,Ee,U,$,M.state.lightProbeGridArray),Ae=de.getProgramCacheKey(Se),ye=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;let ke=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=ce.get(T.envMap||W.environment,ke),W.envMapRotation=W.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,ye===void 0&&(T.addEventListener("dispose",wn),ye=new Map,W.programs=ye);let Xe=ye.get(Ae);if(Xe!==void 0){if(W.currentProgram===Xe&&W.lightsStateVersion===be)return bc(T,Se),Xe}else Se.uniforms=de.getUniforms(T),P!==null&&T.isNodeMaterial&&P.build(T,$,Se),T.onBeforeCompile(Se,y),Xe=de.acquireProgram(Se,Ae),ye.set(Ae,Xe),W.uniforms=Se.uniforms;let Re=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Re.clippingPlanes=Le.uniform),bc(T,Se),W.needsLights=zu(T),W.lightsStateVersion=be,W.needsLights&&(Re.ambientLightColor.value=X.state.ambient,Re.lightProbe.value=X.state.probe,Re.sunLights.value=X.state.sun,Re.sunLightShadows.value=X.state.sunShadow,Re.directionalLights.value=X.state.directional,Re.directionalLightShadows.value=X.state.directionalShadow,Re.spotLights.value=X.state.spot,Re.spotLightShadows.value=X.state.spotShadow,Re.rectAreaLights.value=X.state.rectArea,Re.ltc_1.value=X.state.rectAreaLTC1,Re.ltc_2.value=X.state.rectAreaLTC2,Re.pointLights.value=X.state.point,Re.pointLightShadows.value=X.state.pointShadow,Re.hemisphereLights.value=X.state.hemi,Re.sunShadowMatrix.value=X.state.sunShadowMatrix,Re.sunShadowCascade.value=X.state.sunShadowCascade,Re.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Re.spotLightMatrix.value=X.state.spotLightMatrix,Re.spotLightMap.value=X.state.spotLightMap,Re.pointShadowMatrix.value=X.state.pointShadowMatrix),W.lightProbeGrid=M.state.lightProbeGridArray.length>0,W.currentProgram=Xe,W.uniformsList=null,Xe}function Tc(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=ki.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function bc(T,U){let $=Y.get(T);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function Gu(T,U){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;E.setFromMatrixPosition(U.matrixWorld);for(let $=0,W=T.length;$<W;$++){let X=T[$];if(X.texture!==null&&X.boundingBox.containsPoint(E))return X}return null}function Vu(T,U,$,W,X){U.isScene!==!0&&(U=Xt),ee.resetTextureUnits();let Ee=U.fog,be=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,Se=H===null?y.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:st.workingColorSpace,Ae=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,ye=ce.get(W.envMap||be,Ae),ke=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Xe=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Re=!!$.morphAttributes.position,Qe=!!$.morphAttributes.normal,Tt=!!$.morphAttributes.color,dt=Jt;W.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(dt=y.toneMapping);let rt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Bt=rt!==void 0?rt.length:0,Te=Y.get(W),Gt=M.state.lights;if(Ve===!0&&(tt===!0||T!==z)){let ft=T===z&&W.id===q;Le.setState(W,T,ft)}let je=!1;W.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==Gt.state.version||Te.outputColorSpace!==Se||X.isBatchedMesh&&Te.batching===!1||!X.isBatchedMesh&&Te.batching===!0||X.isBatchedMesh&&Te.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Te.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Te.instancing===!1||!X.isInstancedMesh&&Te.instancing===!0||X.isSkinnedMesh&&Te.skinning===!1||!X.isSkinnedMesh&&Te.skinning===!0||X.isInstancedMesh&&Te.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Te.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Te.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Te.instancingMorph===!1&&X.morphTexture!==null||Te.envMap!==ye||W.fog===!0&&Te.fog!==Ee||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==Le.numPlanes||Te.numIntersection!==Le.numIntersection)||Te.vertexAlphas!==ke||Te.vertexTangents!==Xe||Te.morphTargets!==Re||Te.morphNormals!==Qe||Te.morphColors!==Tt||Te.toneMapping!==dt||Te.morphTargetsCount!==Bt||!!Te.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(je=!0):(je=!0,Te.__version=W.version);let an=Te.currentProgram;je===!0&&(an=Ir(W,U,X),P&&W.isNodeMaterial&&P.onUpdateProgram(W,an,Te));let yn=!1,Kn=!1,Li=!1,nt=an.getUniforms(),vt=Te.uniforms;if(_.useProgram(an.program)&&(yn=!0,Kn=!0,Li=!0),W.id!==q&&(q=W.id,Kn=!0),Te.needsLights){let ft=Gu(M.state.lightProbeGridArray,X);Te.lightProbeGrid!==ft&&(Te.lightProbeGrid=ft,Kn=!0)}if(yn||z!==T){_.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),nt.setValue(F,"projectionMatrix",T.projectionMatrix),nt.setValue(F,"viewMatrix",T.matrixWorldInverse);let jn=nt.map.cameraPosition;jn!==void 0&&jn.setValue(F,mt.setFromMatrixPosition(T.matrixWorld)),C.logarithmicDepthBuffer&&nt.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&nt.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),z!==T&&(z=T,Kn=!0,Li=!0)}if(Te.needsLights&&(Gt.state.sunShadowMap.length>0&&nt.setValue(F,"sunShadowMap",Gt.state.sunShadowMap,ee),Gt.state.directionalShadowMap.length>0&&nt.setValue(F,"directionalShadowMap",Gt.state.directionalShadowMap,ee),Gt.state.spotShadowMap.length>0&&nt.setValue(F,"spotShadowMap",Gt.state.spotShadowMap,ee),Gt.state.pointShadowMap.length>0&&nt.setValue(F,"pointShadowMap",Gt.state.pointShadowMap,ee)),X.isSkinnedMesh){nt.setOptional(F,X,"bindMatrix"),nt.setOptional(F,X,"bindMatrixInverse");let ft=X.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),nt.setValue(F,"boneTexture",ft.boneTexture,ee))}X.isBatchedMesh&&(nt.setOptional(F,X,"batchingTexture"),nt.setValue(F,"batchingTexture",X._matricesTexture,ee),nt.setOptional(F,X,"batchingIdTexture"),nt.setValue(F,"batchingIdTexture",X._indirectTexture,ee),nt.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&nt.setValue(F,"batchingColorTexture",X._colorsTexture,ee));let Yn=$.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&N.update(X,$,an),(Kn||Te.receiveShadow!==X.receiveShadow)&&(Te.receiveShadow=X.receiveShadow,nt.setValue(F,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null&&(vt.envMapIntensity.value=U.environmentIntensity),vt.dfgLUT!==void 0&&(vt.dfgLUT.value=Ig()),Kn){if(nt.setValue(F,"toneMappingExposure",y.toneMappingExposure),Te.needsLights&&ku(vt,Li),Ee&&W.fog===!0&&Ce.refreshFogUniforms(vt,Ee),Ce.refreshMaterialUniforms(vt,W,K,O,M.state.transmissionRenderTarget[T.id]),Te.needsLights&&Te.lightProbeGrid){let ft=Te.lightProbeGrid;vt.probesSH.value=ft.texture,vt.probesMin.value.copy(ft.boundingBox.min),vt.probesMax.value.copy(ft.boundingBox.max),vt.probesResolution.value.copy(ft.resolution)}ki.upload(F,Tc(Te),vt,ee)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ki.upload(F,Tc(Te),vt,ee),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&nt.setValue(F,"center",X.center),nt.setValue(F,"modelViewMatrix",X.modelViewMatrix),nt.setValue(F,"normalMatrix",X.normalMatrix),nt.setValue(F,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let ft=W.uniformsGroups;for(let jn=0,Pi=ft.length;jn<Pi;jn++){let Rc=ft[jn];ae.update(Rc,an),ae.bind(Rc,an)}}return an}function ku(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function zu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(T,U,$){let W=Y.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Y.get(T.texture).__webglTexture=U,Y.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let $=Y.get(T);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,$=0){H=T,k=U,Z=$;let W=null,X=!1,Ee=!1;if(T){let Se=Y.get(T);if(Se.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(F.FRAMEBUFFER,Se.__webglFramebuffer),te.copy(T.viewport),j.copy(T.scissor),Q=T.scissorTest,_.viewport(te),_.scissor(j),_.setScissorTest(Q),q=-1;return}else if(Se.__webglFramebuffer===void 0)ee.setupRenderTarget(T);else if(Se.__hasExternalTextures)ee.rebindTextures(T,Y.get(T.texture).__webglTexture,Y.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ke=T.depthTexture;if(Se.__boundDepthTexture!==ke){if(ke!==null&&Y.has(ke)&&(T.width!==ke.image.width||T.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(T)}}let Ae=T.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Ee=!0);let ye=Y.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ye[U])?W=ye[U][$]:W=ye[U],X=!0):T.samples>0&&ee.useMultisampledRTT(T)===!1?W=Y.get(T).__webglMultisampledFramebuffer:Array.isArray(ye)?W=ye[$]:W=ye,te.copy(T.viewport),j.copy(T.scissor),Q=T.scissorTest}else te.copy(le).multiplyScalar(K).floor(),j.copy(Ue).multiplyScalar(K).floor(),Q=ct;if($!==0&&(W=D),_.bindFramebuffer(F.FRAMEBUFFER,W)&&_.drawBuffers(T,W),_.viewport(te),_.scissor(j),_.setScissorTest(Q),X){let Se=Y.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,Se.__webglTexture,$)}else if(Ee){let Se=U;for(let Ae=0;Ae<T.textures.length;Ae++){let ye=Y.get(T.textures[Ae]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ae,ye.__webglTexture,$,Se)}}else if(T!==null&&$!==0){let Se=Y.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Se.__webglTexture,$)}q=-1};function Ac(T){let U=Y.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=C.textureFormatReadable(T.format),U.__typeReadable=C.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,$,W,X,Ee,be,Se=0){if(!(T&&T.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Y.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&be!==void 0&&(Ae=Ae[be]),Ae){_.bindFramebuffer(F.FRAMEBUFFER,Ae);try{let ye=T.textures[Se],ke=ye.format,Xe=ye.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Se);let Re=Ac(ye);if(Re.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-W&&$>=0&&$<=T.height-X&&F.readPixels(U,$,W,X,me.convert(ke),me.convert(Xe),Ee)}finally{let ye=H!==null?Y.get(H).__webglFramebuffer:null;_.bindFramebuffer(F.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(T,U,$,W,X,Ee,be,Se=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Y.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&be!==void 0&&(Ae=Ae[be]),Ae)if(U>=0&&U<=T.width-W&&$>=0&&$<=T.height-X){_.bindFramebuffer(F.FRAMEBUFFER,Ae);let ye=T.textures[Se],ke=ye.format,Xe=ye.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Se);let Re=Ac(ye);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Qe),F.bufferData(F.PIXEL_PACK_BUFFER,Ee.byteLength,F.STREAM_READ),F.readPixels(U,$,W,X,me.convert(ke),me.convert(Xe),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Tt=H!==null?Y.get(H).__webglFramebuffer:null;_.bindFramebuffer(F.FRAMEBUFFER,Tt);let dt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Cl(F,dt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Qe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ee),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Qe),F.deleteSync(dt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,$=0){let W=Math.pow(2,-$),X=Math.floor(T.image.width*W),Ee=Math.floor(T.image.height*W),be=U!==null?U.x:0,Se=U!==null?U.y:0;ee.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,be,Se,X,Ee),_.unbindTexture()},this.copyTextureToTexture=function(T,U,$=null,W=null,X=0,Ee=0){let be,Se,Ae,ye,ke,Xe,Re,Qe,Tt,dt=T.isCompressedTexture?T.mipmaps[Ee]:T.image;if($!==null)be=$.max.x-$.min.x,Se=$.max.y-$.min.y,Ae=$.isBox3?$.max.z-$.min.z:1,ye=$.min.x,ke=$.min.y,Xe=$.isBox3?$.min.z:0;else{let vt=Math.pow(2,-X);be=Math.floor(dt.width*vt),Se=Math.floor(dt.height*vt),T.isDataArrayTexture?Ae=dt.depth:T.isData3DTexture?Ae=Math.floor(dt.depth*vt):Ae=1,ye=0,ke=0,Xe=0}W!==null?(Re=W.x,Qe=W.y,Tt=W.z):(Re=0,Qe=0,Tt=0);let rt=me.convert(U.format),Bt=me.convert(U.type),Te;U.isData3DTexture?(ee.setTexture3D(U,0),Te=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ee.setTexture2DArray(U,0),Te=F.TEXTURE_2D_ARRAY):(ee.setTexture2D(U,0),Te=F.TEXTURE_2D),_.activeTexture(F.TEXTURE0),_.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),_.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),_.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let Gt=_.getParameter(F.UNPACK_ROW_LENGTH),je=_.getParameter(F.UNPACK_IMAGE_HEIGHT),an=_.getParameter(F.UNPACK_SKIP_PIXELS),yn=_.getParameter(F.UNPACK_SKIP_ROWS),Kn=_.getParameter(F.UNPACK_SKIP_IMAGES);_.pixelStorei(F.UNPACK_ROW_LENGTH,dt.width),_.pixelStorei(F.UNPACK_IMAGE_HEIGHT,dt.height),_.pixelStorei(F.UNPACK_SKIP_PIXELS,ye),_.pixelStorei(F.UNPACK_SKIP_ROWS,ke),_.pixelStorei(F.UNPACK_SKIP_IMAGES,Xe);let Li=T.isDataArrayTexture||T.isData3DTexture,nt=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let vt=Y.get(T),Yn=Y.get(U),ft=Y.get(vt.__renderTarget),jn=Y.get(Yn.__renderTarget);_.bindFramebuffer(F.READ_FRAMEBUFFER,ft.__webglFramebuffer),_.bindFramebuffer(F.DRAW_FRAMEBUFFER,jn.__webglFramebuffer);for(let Pi=0;Pi<Ae;Pi++)Li&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Y.get(T).__webglTexture,X,Xe+Pi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Y.get(U).__webglTexture,Ee,Tt+Pi)),F.blitFramebuffer(ye,ke,be,Se,Re,Qe,be,Se,F.DEPTH_BUFFER_BIT,F.NEAREST);_.bindFramebuffer(F.READ_FRAMEBUFFER,null),_.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Y.has(T)){let vt=Y.get(T),Yn=Y.get(U);_.bindFramebuffer(F.READ_FRAMEBUFFER,L),_.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let ft=0;ft<Ae;ft++)Li?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vt.__webglTexture,X,Xe+ft):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vt.__webglTexture,X),nt?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yn.__webglTexture,Ee,Tt+ft):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Yn.__webglTexture,Ee),X!==0?F.blitFramebuffer(ye,ke,be,Se,Re,Qe,be,Se,F.COLOR_BUFFER_BIT,F.NEAREST):nt?F.copyTexSubImage3D(Te,Ee,Re,Qe,Tt+ft,ye,ke,be,Se):F.copyTexSubImage2D(Te,Ee,Re,Qe,ye,ke,be,Se);_.bindFramebuffer(F.READ_FRAMEBUFFER,null),_.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else nt?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Te,Ee,Re,Qe,Tt,be,Se,Ae,rt,Bt,dt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Te,Ee,Re,Qe,Tt,be,Se,Ae,rt,dt.data):F.texSubImage3D(Te,Ee,Re,Qe,Tt,be,Se,Ae,rt,Bt,dt):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ee,Re,Qe,be,Se,rt,Bt,dt.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ee,Re,Qe,dt.width,dt.height,rt,dt.data):F.texSubImage2D(F.TEXTURE_2D,Ee,Re,Qe,be,Se,rt,Bt,dt);_.pixelStorei(F.UNPACK_ROW_LENGTH,Gt),_.pixelStorei(F.UNPACK_IMAGE_HEIGHT,je),_.pixelStorei(F.UNPACK_SKIP_PIXELS,an),_.pixelStorei(F.UNPACK_SKIP_ROWS,yn),_.pixelStorei(F.UNPACK_SKIP_IMAGES,Kn),Ee===0&&U.generateMipmaps&&F.generateMipmap(Te),_.unbindTexture()},this.initRenderTarget=function(T){Y.get(T).__webglFramebuffer===void 0&&ee.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ee.setTextureCube(T,0):T.isData3DTexture?ee.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ee.setTexture2DArray(T,0):ee.setTexture2D(T,0),_.unbindTexture()},this.resetState=function(){k=0,Z=0,H=null,_.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(n),t.unpackColorSpace=st._getUnpackColorSpace()}};function Nf(e){let n=new ao({...e,antialias:!1});n.isClassicInteriorRenderer=!0;let t=n.getContext();if(!n.extensions.has("EXT_color_buffer_float")&&!n.extensions.has("EXT_color_buffer_half_float"))throw n.dispose(),n.forceContextLoss(),Error("Este contexto WebGL2 não suporta o alvo HDR do interior.");let i=e.antialias?Math.max(0,...Array.from(t.getInternalformatParameter(t.RENDERBUFFER,t.RGBA16F,t.SAMPLES)||[]).filter(A=>A<=4)):0;n.interiorCapabilities={colorBuffer:"RGBA16F",samples:i,maxTextureUnits:n.capabilities.maxTextures},n.backend={isWebGPUBackend:!1,isWebGLBackend:!0,gl:t},n.localClippingEnabled=!0,n.info.autoReset=!1,n.toneMapping=Jt,n.outputColorSpace=Kt;let r=new Yt(1,1,{type:_t,format:bt,samples:i,depthBuffer:!0,stencilBuffer:!1});r.texture.colorSpace=yt;let o=new Jn(new Uint16Array(4),1,1,1);o.type=_t,o.needsUpdate=!0;let a={tColor:{value:r.texture},livLook:{value:o},livLookInfo:{value:new se(-10,20,2)},livUseLook:{value:0},toneMappingExposure:{value:1}},s=new dn({uniforms:a,depthTest:!1,depthWrite:!1,blending:sn,toneMapped:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",fragmentShader:`precision highp sampler3D;varying vec2 vUv;uniform sampler2D tColor;uniform sampler3D livLook;uniform vec3 livLookInfo;uniform float livUseLook;
   #include <tonemapping_pars_fragment>
   void main(){vec4 color=texture2D(tColor,vUv);vec3 linear=color.rgb;
    if(livUseLook>0.5){vec3 p=clamp((log2(max(linear*toneMappingExposure,vec3(exp2(livLookInfo.x))))-livLookInfo.x)/livLookInfo.y,0.0,1.0);linear=texture(livLook,p*((livLookInfo.z-1.0)/livLookInfo.z)+0.5/livLookInfo.z).rgb;}
    else linear=AgXToneMapping(linear);
    gl_FragColor=vec4(linear,color.a);
    #include <colorspace_fragment>
   }`}),c=new $e(new lr(2,2),s),l=new ir,v=new vi(-1,1,1,-1,0,1);l.add(c);let h=new WeakSet,u=A=>A.traverse(E=>{if(!E.isMesh||h.has(E))return;h.add(E);let x=E.onBeforeRender;E.onBeforeRender=function(M,w,g,S,y,...I){x.call(this,M,w,g,S,y,...I);let P=this.parent,D=null;for(;P;)P.isClippingGroup&&P.enabled&&(D=P.clippingPlanes),P=P.parent;y.clippingPlanes=D,y.clipShadows=!1}}),f=n.setSize.bind(n);n.setSize=(A,E,x)=>{f(A,E,x),r.setSize(n.domElement.width,n.domElement.height)};let m=n.compileAsync.bind(n),b=n.render.bind(n);n.compileAsync=async(A,E,x,M)=>{u(A);let w=n.getRenderTarget();n.setRenderTarget(r);try{await m(A,E,x),n.setRenderTarget(null),await m(l,v),M?.({loaded:1,total:1})}finally{n.setRenderTarget(w)}},n.renderAsync=async(A,E)=>{u(A);let x=n.getRenderTarget();n.info.reset(),n.setRenderTarget(r),b(A,E),n.setRenderTarget(null),a.toneMappingExposure.value=n.toneMappingExposure,b(l,v),n.setRenderTarget(x)},n.init=async()=>n,n.installInteriorLook=({texture:A,lo:E,span:x,size:M})=>{a.livLook.value=A,a.livLookInfo.value.set(E,x,M),a.livUseLook.value=1};let p=A=>{A.preventDefault(),n.onDeviceLost?.({message:"Contexto WebGL2 perdido.",reason:"unknown"})};n.domElement.addEventListener("webglcontextlost",p),n.debug.onShaderError=(A,E,x,M)=>{n.lastShaderError={program:A.getProgramInfoLog(E),vertex:A.getShaderInfoLog(x),fragment:A.getShaderInfoLog(M)},n.onError?.(Error("Falha ao compilar o material WebGL."))};let d=n.dispose.bind(n),R=!1;return n.dispose=()=>{R||(R=!0,n.domElement.removeEventListener("webglcontextlost",p),r.dispose(),c.geometry.dispose(),s.dispose(),o.dispose(),d(),n.forceContextLoss())},n}var Ff=(e,n,t)=>Math.max(n,Math.min(t,e)),Ts=(e,n,t)=>e+(n-e)*t;function Of(e,n){let t=e.keys.filter(u=>u.side===n.context.side).sort((u,f)=>u.hour-f.hour);if(!t.length)throw Error(`Sem luz gravada para o lado ${n.context.side}.`);let i=t.findIndex(u=>u.hour>=n.hour),[r,o]=i<0?[t.at(-1),t.at(-1)]:i===0?[t[0],t[0]]:[t[i-1],t[i]],a=r===o?0:(n.hour-r.hour)/(o.hour-r.hour),s=Ts(r.daylight,o.daylight,a),c=Ts(r.sunStrength,o.sunStrength,a),l=2**e.exposureEV,v=s>0?Ff(n.daylight/s,0,1.5)*l:0,h=c>0?Ff(n.sunStrength/c,0,1.5)*l:0;return{a:r.id,b:o.id,wa:(1-a)*v,wb:a*v,wn:n.night,sun:r.sunIrradianceRGB.map((u,f)=>Ts(u,o.sunIrradianceRGB[f],a)*h)}}function Bf({manifest:e,load:n,own:t=r=>r,release:i=r=>r.dispose()}){let r=new Map,o=new Map,a=null,s=$l({range:e.range,intensity:e.lightMapIntensity,width:e.width,height:e.height}),c=e.probes?Ql(e.probes,e.lightMapIntensity):null;c&&t(c.rooms);for(let f of[...s.resources||[],...c?.resources||[]])t(f);let l=f=>{let{width:m,height:b,depth:p}=e.probes,d=new Uint16Array(f.buffer,f.byteOffset,f.byteLength/2);if(d.length!==m*b*p*4)throw Error("Sondas de luz com tamanho inválido.");let R=t(new Jn(d,m,b,p));return R.type=_t,R.format=bt,R.minFilter=R.magFilter=it,R.wrapS=R.wrapT=R.wrapR=Pn,R.generateMipmaps=!1,R.unpackAlignment=1,R.needsUpdate=!0,R},v=new Map([...e.keys,e.night].map(f=>[f.id,f]));function h(f){let m=v.get(f);return o.has(f)||o.set(f,Promise.all([n(m),c&&m.probes?n(m.probes):null]).then(([b,p])=>{let d=t(Jl(b,e));d.name=`LIV luz gravada · ${f}`,d.minFilter=d.magFilter=en;let R={atlas:d,volume:p?l(p):null};return r.set(f,R),R}).catch(b=>{throw o.delete(f),b})),o.get(f)}let u=f=>{let m=new Set;return f.wa>0&&m.add(f.a),f.wb>0&&m.add(f.b),f.wn>0&&m.add(e.night.id),m.size||m.add(e.night.id),m};return{irradiance:s.node,probeIrradiance:c?.node||null,targets:e.targets||[],ensure(f){return Promise.all([...u(Of(e,f))].map(h))},apply(f){let m=Of(e,f),b=u(m);if([...b].some(E=>!r.has(E)))return a&&{...a,stale:!0};let p=r.get(b.values().next().value),d=m.wa>0?r.get(m.a):p,R=m.wb>0?r.get(m.b):p,A=m.wn>0?r.get(e.night.id):p;s.set({a:d.atlas,b:R.atlas,night:A.atlas,wa:m.wa,wb:m.wb,wn:m.wn}),c&&d.volume&&R.volume&&A.volume&&c.set({a:d.volume,b:R.volume,night:A.volume,wa:m.wa,wb:m.wb,wn:m.wn});for(let[E,x]of r){if(r.size<=5)break;b.has(E)||(r.delete(E),o.delete(E),i(x.atlas),x.volume&&i(x.volume))}return a=m},getState:()=>({keys:v.size,loaded:[...r.keys()],date:e.date,width:e.width,samples:e.samples})}}function zt(e,n,t){let i=!1;for(let r=0,o=e.length-1;r<e.length;o=r++){let a=e[r],s=e[o];a[1]>t!=s[1]>t&&n<(s[0]-a[0])*(t-a[1])/(s[1]-a[1])+a[0]&&(i=!i)}return i}function Hf(e){return e.reduce((n,t,i)=>{let r=e[(i+1)%e.length];return n+t[0]*r[1]-r[0]*t[1]},0)}function kf(e){let n=e.planta,t=n.comodos.flatMap(m=>m.poly);if(!t.length||!t.flat().every(Number.isFinite))throw Error("Contorno da unidade inválido.");let i=[0,1].map(m=>Math.min(...t.map(b=>b[m]))),r=[0,1].map(m=>Math.max(...t.map(b=>b[m]))),o=i.map((m,b)=>(m+r[b])/2),a=m=>[m[0]-o[0],m[1]-o[1]],s=n.pe_direito||2.7,c=globalThis.FloorPlan.create({inside:zt,shoelace:Hf,ESP:.13,ESQ_ANG:90*Math.PI/180,ESQ_MARCO:.03,fecharQuinas:!0}),l=[...(n.portas||[]).map(m=>({rec:m,porta:!0,p:m.p,largura:m.largura||.85,y0:m.y0??0,y1:m.y1??2.1})),...(n.janelas||[]).map(m=>({rec:m,porta:!1,p:m.p,largura:m.largura||1.4,y0:m.y0??1,y1:m.y1??2.2}))],v=c.paredesDaGrade(n.comodos,l,s),h=n.comodos.map((m,b)=>{let p=m.poly.map(a),d=p.map(E=>E[0]),R=p.map(E=>E[1]),A=/^(su[ií]te|dormit[oó]rio|sala|circula)/i.test(m.nome||"");return{id:m.id||`ambiente-${b}`,name:m.nome,nome:m.nome,poly:p,area:Math.abs(Hf(p))/2,cx:p.reduce((E,x)=>E+x[0],0)/p.length,cz:p.reduce((E,x)=>E+x[1],0)/p.length,pisoTipo:A?"madeira":"frio",piso:parseInt((e.cores?.[A?"piso_madeira":"piso_frio"]||"#B4B5B1").replace("#",""),16),f:{u0:Math.min(...d),u1:Math.max(...d),v0:Math.min(...R),v1:Math.max(...R)}}}),u=v.paredes.map(m=>({...m,a:a(m.a),b:a(m.b)})),f=[];for(let m of v.vaos){let b=c.decideVao(n.comodos,m,s);if(!b)continue;let p=a(m.a),d=a(m.b),R=Math.hypot(d[0]-p[0],d[1]-p[1]);f.push({id:m.src.rec?.id??null,entrada:!!(m.src.porta&&m.src.rec&&!m.src.rec.pairedWallId),tipo:b.tipo,lado:b.lado,eixo:b.eixo,porta:!!m.src.porta,y0:m.y0,y1:m.y1,a:p,b:d,L:R,ux:(d[0]-p[0])/R,uz:(d[1]-p[1])/R,nx:-(d[1]-p[1])/R,nz:(d[0]-p[0])/R,remateA:m.remateA,remateB:m.remateB})}return{id:e.id,center:o,pd:s,unit:e,rooms:h,walls:u,joinery:f,bounds:{x0:i[0]-o[0],x1:r[0]-o[0],z0:i[1]-o[1],z1:r[1]-o[1]},house:{id:e.id,unidade:e,pd:s,ob:{cx:0,cz:0,ux:1,uz:0},comodos:h,contorno:h.map(m=>m.poly),paredes:u,esquadrias:f}}}function Mi(e,n,t,i,r=0,o=0){let a=i[0]-t[0],s=i[1]-t[1],c=Math.hypot(a,s)||1,l=Math.max(r/c,Math.min(1-o/c,((e-t[0])*a+(n-t[1])*s)/(c*c)));return Math.hypot(t[0]+l*a-e,t[1]+l*s-n)}function Dg(e,n,t=0,i=0){let r=Math.hypot(n[0]-e[0],n[1]-e[1])||1;return[[e[0]+(n[0]-e[0])*t/r,e[1]+(n[1]-e[1])*t/r],[n[0]-(n[0]-e[0])*i/r,n[1]-(n[1]-e[1])*i/r]]}function Gf(e,n,t,i){let r=(o,a,s)=>(a[0]-o[0])*(s[1]-o[1])-(a[1]-o[1])*(s[0]-o[0]);return r(e,n,t)*r(e,n,i)<0&&r(t,i,e)*r(t,i,n)<0?0:Math.min(Mi(...e,t,i),Mi(...n,t,i),Mi(...t,e,n),Mi(...i,e,n))}function Ug(e,n,t,i){let r=0,o=1;for(let[a,s]of[[0,t-1e-7],[1,i-1e-7]]){let c=n[a]-e[a];if(Math.abs(c)<1e-12){if(Math.abs(e[a])>=s)return!1;continue}let l=(-s-e[a])/c,v=(s-e[a])/c;if(r=Math.max(r,Math.min(l,v)),o=Math.min(o,Math.max(l,v)),r>o)return!1}return o>=0&&r<=1}var Vf=new Set(["aereo","coifa","cortina","ripado","tv","rack","box"]),Ng="laranjeiras-navigation-v2";function Fg(e,n,t,i){return JSON.stringify([Ng,t,i,e.rooms,e.walls,e.joinery,n])}function zf(e,n=()=>[],{radius:t=.3,step:i=.05,prepared:r=null}={}){let o=r?.key===Fg(e,n(),t,i)?r:null,a=o?.entry,s=(A,E)=>e.rooms.some(x=>zt(x.poly,A,E));function c(A,E){if(!Number.isFinite(A)||!Number.isFinite(E)||!s(A,E))return!1;for(let x of e.walls)if(!(x.y0>=1.2)&&Mi(A,E,x.a,x.b,x.pa?.14:0,x.pb?.14:0)<t+.065-1e-7)return!1;for(let x of e.joinery){let M=x.folha;if(!M)continue;let w=[M.x+M.dx*.12,M.z+M.dz*.12],g=[M.x+M.dx*M.larg,M.z+M.dz*M.larg];if(Mi(A,E,w,g)<.215)return!1}for(let x of n()){if(x.h<.35||Vf.has(x.tipo))continue;let M=-x.rotation*Math.PI/2,w=A-x.position[0],g=E-x.position[1],S=w*Math.cos(M)-g*Math.sin(M),y=w*Math.sin(M)+g*Math.cos(M);if(Math.abs(S)<x.w/2+t*.8-1e-7&&Math.abs(y)<x.d/2+t*.8-1e-7)return!1}return!0}function l(A,E){if(!Number.isFinite(A[0])||!Number.isFinite(A[1])||!Number.isFinite(E[0])||!Number.isFinite(E[1]))return!1;for(let M of e.walls){if(M.y0>=1.2)continue;let[w,g]=Dg(M.a,M.b,M.pa?.14:0,M.pb?.14:0);if(Gf(A,E,w,g)<t+.065-1e-7)return!1}for(let M of e.joinery){let w=M.folha;if(w&&Gf(A,E,[w.x+w.dx*.12,w.z+w.dz*.12],[w.x+w.dx*w.larg,w.z+w.dz*w.larg])<.215)return!1}for(let M of n()){if(M.h<.35||Vf.has(M.tipo))continue;let w=-M.rotation*Math.PI/2,g=Math.cos(w),S=Math.sin(w),y=I=>{let P=I[0]-M.position[0],D=I[1]-M.position[1];return[P*g-D*S,P*S+D*g]};if(Ug(y(A),y(E),M.w/2+t*.8,M.d/2+t*.8))return!1}let x=Math.max(1,Math.ceil(Math.hypot(E[0]-A[0],E[1]-A[1])/.025));for(let M=0;M<=x;M++)if(!s(A[0]+(E[0]-A[0])*M/x,A[1]+(E[1]-A[1])*M/x))return!1;return!0}function v(A,E,x){let M=Math.max(1,Math.ceil(Math.hypot(E,x)/.025)),w=[...A];for(let g=0;g<M;g++)l(w,[w[0]+E/M,w[1]+x/M])?w=[w[0]+E/M,w[1]+x/M]:(l(w,[w[0]+E/M,w[1]])&&(w[0]+=E/M),l(w,[w[0],w[1]+x/M])&&(w[1]+=x/M));return w}let h=null,u=o?{start:[...o.entry],value:o.routes}:null;function f(){let A=e.bounds,E=Math.ceil((A.x1-A.x0)/i)+1,x=Math.ceil((A.z1-A.z0)/i)+1,M=new Uint8Array(E*x),w=S=>[A.x0+S%x*i,A.z0+Math.floor(S/x)*i],g=S=>[A.x0+Math.floor(S/x)*i,A.z0+S%x*i];for(let S=0;S<E;S++)for(let y=0;y<x;y++)M[S*x+y]=c(A.x0+S*i,A.z0+y*i)?1:0;return h={nx:E,nz:x,valid:M,at:g},h}function m(A,E=null){let x=h||f(),M=-1,w=1/0;for(let g=0;g<x.valid.length;g++)if(x.valid[g]){let S=x.at(g);if(E&&!zt(E.poly,...S))continue;let y=(S[0]-A[0])**2+(S[1]-A[1])**2;y<w&&(!c(...A)||l(A,S))&&(M=g,w=y)}return M}function b(){if(a)return[...a];let A=e.rooms.find(M=>/^(sala|estar|living)/i.test(M.name))||e.rooms[0],E=e.joinery.find(M=>M.entrada);if(E){let M=[(E.a[0]+E.b[0])/2,(E.a[1]+E.b[1])/2];for(let w of[1,-1]){let g=[M[0]+E.nx*.9*w,M[1]+E.nz*.9*w],S=e.rooms.find(I=>zt(I.poly,...g));if(!S)continue;let y=m(g,S);if(y>=0)return h.at(y)}}let x=m([A.cx,A.cz],A);if(x<0)throw Error("A unidade não possui entrada caminhável na sala.");return h.at(x)}function p(A){let E=h||f(),x=m(A),M=new Int32Array(E.valid.length).fill(-2),w=new Int32Array(E.valid.length);if(x<0)return{parents:M,start:-1};let g=0,S=0;for(w[S++]=x,M[x]=-1;g<S;){let y=w[g++],I=Math.floor(y/E.nz),P=y%E.nz;for(let[D,L]of[[I+1,P],[I-1,P],[I,P+1],[I,P-1]]){if(D<0||L<0||D>=E.nx||L>=E.nz)continue;let G=D*E.nz+L;!E.valid[G]||M[G]!==-2||l(E.at(y),E.at(G))&&(M[G]=y,w[S++]=G)}}return{parents:M,start:x}}function d(A){if(u&&A[0]===u.start[0]&&A[1]===u.start[1])return structuredClone(u.value);let E=h||f(),x=p(A),M=e.rooms.map(w=>{let g=-1,S=1/0;for(let D=0;D<E.valid.length;D++)if(x.parents[D]!==-2){let L=E.at(D);if(!zt(w.poly,...L))continue;let G=(L[0]-w.cx)**2+(L[1]-w.cz)**2;G<S&&(S=G,g=D)}let y=[];if(g>=0){for(let D=g;D>=0;D=x.parents[D])y.push(E.at(D));y.reverse(),y.unshift([...A])}let I=[],P=0;for(y.length&&I.push(y[0]);P<y.length-1;){let D=P+1;for(;D+1<y.length&&l(y[P],y[D+1]);)D++;I.push(y[D]),P=D}return{id:w.id,name:w.name,reachable:g>=0,target:g>=0?E.at(g):null,path:I}});return u={start:[...A],value:M},structuredClone(M)}function R(A){let E=-1,x=0;for(let M=0;M<36;M++){let w=M*Math.PI/18,g=Math.sin(w),S=Math.cos(w),y=.15;for(;y<12&&s(A[0]+g*y,A[1]+S*y)&&!e.walls.some(I=>I.y0<1.62&&I.y1>1.62&&Mi(A[0]+g*y,A[1]+S*y,I.a,I.b)<.095);)y+=.15;y>E&&(E=y,x=Math.atan2(-g,-S))}return x}return{free:c,segment:l,move:v,entry:b,routes:d,direction:R,invalidate(){h=null,u=null,a=null},radius:t,step:i}}var Og=12,Bg=48,Hg=Math.PI*1.6,On=.03,bs=.003,Wi=.015,Wf=.012,fo=.065,As=.055,Xf=.014;function Gg(e,n,t){let i=n-e.hx,r=t-e.hz;return[i*e.fx+r*e.fz,i*e.gx+r*e.gz]}var Vg=(e,n)=>{let t=e.folha,i=Math.hypot(t.larg+.002,.018);return(r,o,a,s,c)=>{let l=c.color;return!l||Math.hypot(r-t.x,a-t.z)>i||o<e.y0||o>e.y1-.032?!1:Math.abs(l.getComponent(s,0)-n.r)<.004&&Math.abs(l.getComponent(s,1)-n.g)<.004&&Math.abs(l.getComponent(s,2)-n.b)<.004}},kg=e=>(n,t,i)=>{let[r,o]=Gg(e,n,i);return r>0&&r<e.larg+.01&&Math.abs(o)<.06&&t>e.y0+.95&&t<e.y0+1.13};function zg(e,n){let t=n.attributes.position,i=0,r=0;for(let c=0;c<t.count;c++)i+=t.getX(c),r+=t.getZ(c);let o=i/t.count-e.folha.x,a=r/t.count-e.folha.z,s=Math.hypot(o,a);return{hx:e.folha.x,hz:e.folha.z,fx:o/s,fz:a/s,gx:-a/s,gz:o/s,larg:e.folha.larg,y0:e.y0,y1:e.y1}}function lo(e,n){let t=e.index,i=e.attributes.position,r=t?t.count:i.count,o=l=>t?t.getX(l):l,a=[],s=[];for(let l=0;l<r;l+=3){let v=[o(l),o(l+1),o(l+2)];(v.every(h=>n(i.getX(h),i.getY(h),i.getZ(h),h,e.attributes))?s:a).push(...v)}let c=l=>{let v=new Rt;for(let[h,u]of Object.entries(e.attributes)){let f=u.itemSize,m=new Float32Array(l.length*f);l.forEach((b,p)=>{for(let d=0;d<f;d++)m[p*f+d]=u.getComponent(b,d)}),v.setAttribute(h,new At(m,f))}return v.computeBoundingSphere(),v};return{kept:c(a),taken:c(s),triangles:s.length/3}}var Rs=(e,n)=>Math.atan2(n,e);function Wg(e){return Math.atan2(Math.sin(e),Math.cos(e))}function Xg(e,n){return n.entrada?[n.a,n.b].map(t=>e.walls.some(r=>r.y0>.02||r.y1<n.y1?!1:[[r.a,r.b],[r.b,r.a]].some(([o,a])=>{if(Math.hypot(o[0]-t[0],o[1]-t[1])>.001)return!1;let s=a[0]-o[0],c=a[1]-o[1];return Math.abs(s*n.ux+c*n.uz)<.001&&(s*n.nx+c*n.nz)*n.lado>fo}))?fo:0):[0,0]}function qg(e,n,t,i,r,o){let a=i.eixo?i.b:i.a,s=(a[0]-t.hx)*r[0]+(a[1]-t.hz)*r[1],c=Math.hypot(i.b[0]-i.a[0],i.b[1]-i.a[1]),l=s+o[i.eixo]+On+bs,v=s+c-o[1-i.eixo]-On-bs,h=i.y1-On-bs,u=1/0,f=-1/0,m=1/0,b=-1/0,p=0;for(let R of n){let A=R.geometry.attributes.position;for(let E=0;E<A.count;E++){let x=A.getX(E),M=A.getY(E),w=A.getZ(E),g=x*t.fx+w*t.fz;u=Math.min(u,g),f=Math.max(f,g),m=Math.min(m,M),b=Math.max(b,M),p=Math.max(p,Math.abs(x*t.gx+w*t.gz))}}if(!(l<v&&u<f&&m<h&&m<b))return null;let d=new Set(n);for(let R of e.children){let A=R.geometry.attributes.position,E=d.has(R);for(let x=0;x<A.count;x++){let M=A.getX(x),w=A.getY(x),g=A.getZ(x),S=M*t.fx+g*t.fz,y=E?l+(S-u)*(v-l)/(f-u)-S:v-f,I=E?m+(w-m)*(h-m)/(b-m):w;A.setXYZ(x,M+y*t.fx,I,g+y*t.fz)}A.needsUpdate=!0,R.geometry.computeBoundingBox(),R.geometry.computeBoundingSphere()}return i.folha.larg=v,{halfDepth:p,width:c}}function ws(e,n,t,i,r,o,a,s,c,l,v,h){let u=r(new Tn(l,v,h)),f=new Float32Array(u.attributes.position.count*3);for(let b=0;b<f.length;b+=3)i.toArray(f,b);u.setAttribute("color",new At(f,3));let m=new $e(u,t);m.name=`${o} · ${n.id}`,m.position.set(n.a[0]+n.ux*a+n.nx*s,c,n.a[1]+n.uz*a+n.nz*s),m.rotation.y=-Rs(n.ux,n.uz),m.castShadow=m.receiveShadow=!0,e.add(m)}function Kg(e,n,t,i,r,o){for(let a of[0,1]){if(!t[a])continue;let s=v=>a===0?v:n.L-v,c=n.y1-n.y0;ws(e,n,i,r,o,"Marco no retorno da entrada",s(t[a]+On/2),0,n.y0+c/2,On,c,2*fo+.012);let l=c+As;ws(e,n,i,r,o,"Guarnição no retorno da entrada",s(t[a]+Xf/2-.001),n.lado*(fo+As/2),n.y0+l/2,Xf,l,As)}}function Yg(e,n,t,i,r,o,a,s,c){let l=[-i[1],i[0]],v=Math.sign(t.fx*l[0]+t.fz*l[1]);if(!v)return;let u=((t.hx-n.a[0])*l[0]+(t.hz-n.a[1])*l[1]-v*(r.halfDepth+Wf/2+.001))*(n.eixo?-1:1),f=n.y1-On-n.y0,m=(R,A,E,x)=>ws(e,n,a,s,c,"Batente de encosto",R,u,A,E,x,Wf),b=On+Wi/2,p=o[0]+On,d=r.width-o[1]-On;m(p+Wi/2,n.y0+f/2,Wi,f),m(d-Wi/2,n.y0+f/2,Wi,f),m((p+d)/2,n.y1-b,d-p,Wi)}function qf({scene:e,layout:n,paint:t,alu:i,doorColor:r,baked:o=[],own:a=c=>c,roomAt:s=()=>null}){let c=[],l=[],v=(f,m)=>{let b=o.find(R=>R.mesh===f),p=b?b.originalGeometry:f.geometry,d=lo(p,m);if(a(d.kept),a(d.taken),b){let R=lo(b.geometry,m);a(R.kept),a(R.taken),R.taken.dispose();let A=f.geometry===b.geometry;b.originalGeometry=d.kept,b.geometry=R.kept,f.geometry=A?R.kept:d.kept}else f.geometry=d.kept;return d};for(let f of n.joinery){if(f.tipo!=="giro"||!f.folha)continue;let m=Vg(f,r),b=t.map(P=>lo(P.geometry,m)),p=b.find(P=>P.triangles),d=p?zg(f,p.taken):null,R=d&&kg(d),A=[b.reduce((P,D)=>P+D.triangles,0),d?i.reduce((P,D)=>P+lo(D.geometry,R).triangles,0):0];for(let P of b)P.kept.dispose(),P.taken.dispose();if(A[0]!==Og||A[1]!==Bg){l.push({id:f.id,found:A});continue}let E=new tn;E.name=`Porta ${f.id}`,E.position.set(d.hx,0,d.hz),E.userData.livDoor=f.id;let x=[];for(let[P,D]of[[t,m],[i,R]])for(let L of P){let G=v(L,D);if(!G.triangles)continue;G.taken.translate(-d.hx,0,-d.hz);let k=new $e(G.taken,L.material);k.castShadow=k.receiveShadow=!0,k.name=`${E.name} · ${L.name}`,E.add(k),D===m&&x.push(k)}e.add(E);let M=f.eixo?[-f.ux,-f.uz]:[f.ux,f.uz],w=Xg(n,f);if(w[f.eixo]){let P=w[f.eixo]+On;d.hx+=M[0]*P,d.hz+=M[1]*P,E.position.set(d.hx,0,d.hz),f.folha.x=d.hx,f.folha.z=d.hz}let g=qg(E,x,d,f,M,w);if(g){let P=x[0].material,D=new Fe(n.unit?.cores?.esquadria??15921129);Yg(e,f,d,M,g,w,P,D,a),Kg(e,f,w,P,D,a)}let S=Rs(d.fx,d.fz),y=Wg(S-Rs(...M)),I=s(d.hx+d.fx*.4,d.hz+d.fz*.4);c.push({id:f.id,v:f,group:E,openAngle:S,closeRotation:y,entrance:!!f.entrada,room:I,open:1,target:1,center:[(f.a[0]+f.b[0])/2,(f.a[1]+f.b[1])/2]})}function h(f){f.group.rotation.y=(1-f.open)*f.closeRotation;let m=f.openAngle-f.group.rotation.y;f.v.folha.dx=Math.cos(m),f.v.folha.dz=Math.sin(m)}let u=f=>c.find(m=>m.id===f);return{doors:c,skipped:l,setOpen(f,m,{instant:b=!1}={}){let p=u(f);return p?(p.target=m?1:0,b&&(p.open=p.target,h(p)),!0):!1},toggle(f){let m=u(f);return m?this.setOpen(f,m.target<.5):!1},update(f){let m=!1;for(let b of c){if(b.open===b.target)continue;let p=Hg*f/Math.max(.1,Math.abs(b.closeRotation));b.open=b.target>b.open?Math.min(b.target,b.open+p):Math.max(b.target,b.open-p),h(b),m=!0}return m},nearest(f,m,b,{reach:p=1.5}={}){let d=[-Math.sin(b),-Math.cos(b)],R=null;for(let A of c){if(A.entrance)continue;let E=A.center[0]-f,x=A.center[1]-m,M=Math.hypot(E,x);M>p||M>.35&&(E*d[0]+x*d[1])/M<.2||(!R||M<R.distance)&&(R={door:A,distance:M})}return R?.door||null},getState:()=>({doors:c.map(f=>({id:f.id,room:f.room,entrance:f.entrance,open:f.target>.5,center:[...f.center]})),skipped:structuredClone(l)})}}var jg={canto:{sha:"2dfedba163a0e70965d454df17b1142eed74fdaa20182f50358c829dc4e46b16",ombreiras:[{x:[.49,.525],y:[1.05,2.2],z:[-3.315,-3.185]}]},"canto-espelhado":{sha:"5b69f7f3865c37b652b8edbf4fc0d5c3f37ff93f722fe114b883ecc9478c6eca",ombreiras:[{x:[-.525,-.49],y:[1.05,2.2],z:[-3.315,-3.185]}]},meio:{sha:"08bb9124c5528cedf85eb00e6efdc37b3a4385eb0a3189d501d237d44579b2dc",ombreiras:[{x:[-2.89,-2.76],y:[1.05,2.2],z:[-1.45,-1.415]},{x:[2.76,2.89],y:[1.5,2.1],z:[4,4.035]}]},"meio-espelhado":{sha:"e47c3ef7c1235a8469c22258720743f7e603758f5e48462f1253bff44ec7a8e5",ombreiras:[{x:[-2.89,-2.76],y:[1.05,2.2],z:[1.415,1.45]},{x:[2.76,2.89],y:[1.5,2.1],z:[-4.035,-4]}]}};function $g(e,n,t,i){let l=(P,D)=>Math.abs(P-D)<1e-5,v=n.walls.filter(P=>P.y0<.05).map(P=>{let D=l(P.a[1],P.b[1])?0:1,L=1-D,G=P.a[D]-(P.remateA??(P.pa?0:.065)),k=P.b[D]+(P.remateB??(P.pb?0:.065));return{eixo:D,inicio:G,fim:k,centro:P.a[L]}}),h=({eixo:P,inicio:D,fim:L,centro:G},k)=>P===0?[D,L,G-k,G+k]:[G-k,G+k,D,L],u=v.map(P=>h(P,.065)),f=v.map(P=>h(P,.081)),m=[];for(let P of v.filter(D=>D.eixo===0))for(let D of v.filter(L=>L.eixo===1))for(let L of[-1,1])for(let G of[-1,1]){let k=L<0?P.inicio:P.fim,Z=G<0?D.inicio:D.fim;if(!l(k,D.centro+L*.065)||!l(Z,P.centro+G*.065))continue;let H=k+L*.016,q=Z+G*.016,z=[Math.min(k,H),Math.max(k,H),Math.min(Z,q),Math.max(Z,q)];m.push({rect:z,sx:L,sz:G,xf:H,zf:q})}let b=[],p=[],d=[],R=new e.Color(n.unit.cores?.rodape??16052974),A=R.clone().multiplyScalar(.72);function E(P,D=!1,L=!1){for(let G of L?[0,2,1,0,3,2]:[0,1,2,0,2,3]){let[k,Z,H]=P[G];b.push(k,Z,H),p.push(D?k:k+H,D?H:Z),d.push(...(D?A:R).toArray())}}for(let{rect:[P,D,L,G],sx:k,sz:Z,xf:H,zf:q}of m)E([[H,.02,L],[H,.115,L],[H,.115,G],[H,.02,G]],!1,k<0),E([[P,.02,q],[D,.02,q],[D,.115,q],[P,.115,q]],!1,Z<0);let x=f.concat(m.map(P=>P.rect)),M=[0,2].map(P=>[...new Set(x.concat(u).flatMap(D=>[D[P],D[P+1]].map(L=>Math.round(L*1e5)/1e5)))].sort((D,L)=>D-L)),w=(P,D,L)=>P[0]<D&&D<P[1]&&P[2]<L&&L<P[3],[g,S]=M;for(let P=1;P<g.length;P++)for(let D=1;D<S.length;D++){let L=g[P-1],G=g[P],k=S[D-1],Z=S[D],H=(L+G)/2,q=(k+Z)/2;x.some(z=>w(z,H,q))&&!u.some(z=>w(z,H,q))&&E([[L,.115,k],[L,.115,Z],[G,.115,Z],[G,.115,k]],!0)}let y=i(new e.BufferGeometry);y.setAttribute("position",new e.Float32BufferAttribute(b,3)),y.setAttribute("uv",new e.Float32BufferAttribute(p,2)),y.setAttribute("color",new e.Float32BufferAttribute(d,3)),y.computeVertexNormals();let I=new e.Mesh(y,t);return I.name="Rodapés · tampas e encontros",I.receiveShadow=!0,{mesh:I,quinas:m.length}}function Kf({THREE:e,scene:n,layout:t,typology:i,sourceSHA256:r,furniture:o,materials:a,own:s}){let c=jg[i];if(!c||c.sha!==r)return{windowJambs:0,tankApron:!1};let l=$g(e,t,a.m0,s);n.add(l.mesh);function v(b,p,d,R){let A=s(new e.BoxGeometry(...p)),{position:E,normal:x,uv:M}=A.attributes,w=new Float32Array(E.count*3);for(let S=0;S<E.count;S++){R.toArray(w,S*3);let y=Math.abs(x.getX(S))>.5?E.getZ(S):E.getX(S),I=Math.abs(x.getY(S))>.5?E.getZ(S):E.getY(S);M.setXY(S,y,I)}A.setAttribute("color",new e.BufferAttribute(w,3));let g=new e.Mesh(A,d);return g.name=b,g.castShadow=g.receiveShadow=!0,g}let h=new e.Color("#E2DED5"),u=i.startsWith("canto")?2:0;for(let b of c.ombreiras){let p=[b.x,b.y,b.z],d=p.map(([A,E],x)=>E-A+(x===u?-.002:.002)),R=v("Ombreira de janela · fechamento",d,a.m0,h);R.position.set(...p.map(([A,E])=>(A+E)/2)),n.add(R)}let f=o.find(b=>b.nome==="Tanque"),m=f?.group?.children.find(b=>b.isMesh&&b.userData.furnitureId===f.id);if(m&&!Array.isArray(m.material)){let b=v("Tanque · travessa sob o tampo",[.568,.037,.019],m.material,new e.Color(f.cor));return b.position.set(0,.8425,.2595),b.userData.furnitureId=f.id,m.add(b),{windowJambs:c.ombreiras.length,tankApron:!0,skirtingCorners:l.quinas}}return{windowJambs:c.ombreiras.length,tankApron:!1,skirtingCorners:l.quinas}}var uo={color:{path:"interiores/shared/folheado-nogueira/color.webp",bytes:98272,sha256:"3b87b5de2160194af6a4089b889c36ca97f9ff2669c732f13ad85b6fc94912ed"},normal:{path:"interiores/shared/folheado-nogueira/normal.webp",bytes:163716,sha256:"86397b1f20076ef070ab096306e423adc633ac9400175f3cc57eafe0fc55d8f5"},roughness:{path:"interiores/shared/folheado-nogueira/roughness.webp",bytes:122646,sha256:"20656d87153e9042d72ada8ec41b73a2884fbf7ea0e3f3d53959e0ac65d2d2d4"},tint:[.642,.392,.276]};async function Yf(e,{load:n,own:t=r=>r,onBitmap:i=()=>{}}){let r={};for(let[o,a]of Object.entries({map:uo.color,normalMap:uo.normal,roughnessMap:uo.roughness})){let s=await createImageBitmap(new Blob([await n(a)],{type:"image/webp"}),{colorSpaceConversion:"none"});i(s);let c=t(new zn(s));c.flipY=!1,c.wrapS=c.wrapT=Ln,c.colorSpace=o==="map"?Kt:Mn,c.center.set(.5,.5),c.rotation=Math.PI/2,c.anisotropy=8,c.needsUpdate=!0,r[o]=c}for(let o of[e].flat())Object.assign(o,r,{vertexColors:!1,roughness:1,metalness:0}),o.color.setRGB(...uo.tint),o.userData.livVeneer=!0,o.needsUpdate=!0;return e}function jf(e,n,t,i={x:.9,y:.8}){let r=e.getCenter(new se),o=new se(0,.95,.62).normalize(),a=new se(1,0,0),s=new se().crossVectors(o,a),c=Math.tan(Qn.degToRad(n)/2),l=3;for(let v of[e.min.x,e.max.x])for(let h of[e.min.y,e.max.y])for(let u of[e.min.z,e.max.z]){let f=new se(v,h,u).sub(r),m=f.dot(o);l=Math.max(l,m+Math.abs(f.dot(a))/(c*t*i.x),m+Math.abs(f.dot(s))/(c*i.y))}return{target:r,position:r.clone().addScaledVector(o,l*1.015),distance:l}}function $f(e,n,t,i,r=()=>!0){let o=n.rooms.find(c=>c.id===i)||n.rooms.find(c=>zt(c.poly,...e));if(!o)return null;let a=/^(su[ií]te|dormit[oó]rio)/i.test(o.name)?["cama"]:/^(sala|estar|living)/i.test(o.name)?["sofa","mesa"]:/^banho/i.test(o.name)?["pia","bancada"]:["mesa","bancada"],s=t.filter(c=>a.includes(c.tipo)&&zt(o.poly,...c.position)).map(c=>({id:c.id,point:[c.position[0],Math.max(.65,Math.min(1.1,c.h*.85)),c.position[1]],priority:a.indexOf(c.tipo)}));s.push({id:null,point:[o.cx,1.1,o.cz],priority:a.length}),s.sort((c,l)=>c.priority-l.priority||Math.hypot(l.point[0]-e[0],l.point[2]-e[1])-Math.hypot(c.point[0]-e[0],c.point[2]-e[1]));for(let c of s){let[l,v,h]=c.point,u=l-e[0],f=h-e[1],m=Math.hypot(u,f);if(!(m<1.6||!zt(o.poly,l,h)||!r(c)))return{roomId:o.id,focusId:c.id,target:c.point,yaw:Math.atan2(-u,-f),pitch:Math.max(-.3,Math.atan2(v-1.62,m))}}return null}function Zg(e,n,t=.13){let i=[],r=[],o=[],a=[],s=new Fe(e.unit.cores?.parede||"#eee7d9").toArray().map(l=>Math.round(l*255)/255);for(let l of e.walls){if(l.y0>=n||l.y1<=n)continue;let v=l.b[0]-l.a[0],h=l.b[1]-l.a[1],u=Math.hypot(v,h);if(u<1e-8)continue;let f=v/u,m=h/u,b=-m*t/2,p=f*t/2,d=l.remateA??(l.pa?0:t/2),R=l.remateB??(l.pb?0:t/2),A=[l.a[0]-f*d,l.a[1]-m*d],E=[l.b[0]+f*R,l.b[1]+m*R],x=[[A[0]+b,A[1]+p],[E[0]+b,E[1]+p],[E[0]-b,E[1]-p],[A[0]-b,A[1]-p]];for(let M of[0,1,2,0,2,3])i.push(x[M][0],n,x[M][1]),r.push(0,1,0),o.push(...s),a.push(...x[M])}let c=new Rt;for(let[l,v,h]of[["position",i,3],["normal",r,3],["color",o,3],["uv",a,2]])c.setAttribute(l,new fn(v,h));return c.computeBoundingSphere(),c}function Zf({scene:e,layout:n,architecture:t,wallMaterial:i,own:r,height:o=1.2}){e.updateMatrixWorld(!0);let a=new zl;a.name="Corte da Planta 3D",a.clippingPlanes=[new Bi(new se(0,-1,0),o)],a.clipShadows=!1,a.enabled=!1,e.add(a);let s=[],c=new Dn;for(let f of t)c.setFromObject(f),!f.userData.livWallTop&&!f.userData.livCornice&&(f.name==="forro-original"||c.min.y>=n.pd-.25)?s.push(f):c.max.y>o&&a.attach(f);let l=new $e(r(Zg(n,o)),i);l.name="Topo do corte das paredes",l.userData.livPresentation=!0,l.castShadow=!1,l.receiveShadow=!0,l.visible=!1,e.add(l);let v="visita",h=!1;function u(){a.enabled=v==="planta3d"&&h,l.visible=a.enabled;for(let f of s)f.visible=v==="visita"}return{ceiling:s,setMode(f){v=f,u()},setEnabled(f){h=f,u()},getState(){return{enabled:h,active:a.enabled,height:o,objects:a.children.length,capTriangles:l.geometry.attributes.position.count/3,clipShadows:a.clipShadows}}}}var ys={canto:{sourceSHA256:"8644ebf8ca9e08d565a624d5c2e58055756a06ba56f1ad0510f0c0f1d86962df",slot:0,height:2.759999990463257,sourceTriangles:2934,sourceArea:6.612452851134561,unionArea:6.26600263246894,contours:[{outer:[[-4.315000057220459,-2.890000104904175],[-4.315000057220459,.7900000214576721],[-3.4149999618530273,.7900000214576721],[-3.4149999618530273,3.190000057220459],[1.815000057220459,3.190000057220459],[1.815000057220459,2.3399999141693115],[4.315000057220459,2.3399999141693115],[4.315000057220459,-3.190000057220459],[1.034999966621399,-3.190000057220459],[1.034999966621399,-2.890000104904175]],holes:[[[-.7649999856948853,3.059999942779541],[-1.934999942779541,3.059999942779541],[-1.934999942779541,.7900000214576721],[-.7649999856948853,.7900000214576721]],[[-.6349999904632568,.6600000262260437],[-1.4850000143051147,.6600000262260437],[-1.4850000143051147,-.20999999344348907],[1.1649999618530273,-.20999999344348907],[1.1649999618530273,-1.559999942779541],[4.184999942779541,-1.559999942779541],[4.184999942779541,2.2100000381469727],[1.684999942779541,2.2100000381469727],[1.684999942779541,3.059999942779541],[-.6349999904632568,3.059999942779541]],[[1.034999966621399,-.3400000035762787],[-1.4850000143051147,-.3400000035762787],[-1.4850000143051147,-2.759999990463257],[1.034999966621399,-2.759999990463257],[1.034999966621399,-2.444999933242798],[1.034999966621399,-2.072499990463257],[1.034999966621399,-1.7000000476837158],[1.034999966621399,-1.690000057220459],[1.034999966621399,-1.625],[1.034999966621399,-1.559999942779541],[1.034999966621399,-1.3274999856948853],[1.034999966621399,-.9549999833106995],[1.034999966621399,-.5824999809265137]],[[1.0455788343619272,-.3400000035762787],[1.045578834361927,-.3400000035762787],[1.034999966621399,-.5824999809265137]],[[-2.065000057220459,3.059999942779541],[-3.2850000858306885,3.059999942779541],[-3.2850000858306885,.7900000214576721],[-2.065000057220459,.7900000214576721]],[[-1.6150000095367432,.6600000262260437],[-4.184999942779541,.6600000262260437],[-4.184999942779541,-2.759999990463257],[-1.6150000095367432,-2.759999990463257]],[[-4.184999942779541,.7429935675434253],[-4.023749828338623,.7250000238418579],[-4.184999942779541,.7429935675434254]],[[4.184999942779541,-1.690000057220459],[1.1649999618530273,-1.690000057220459],[1.1649999618530273,-3.059999942779541],[4.184999942779541,-3.059999942779541]],[[1.034999966621399,-.3144387015740906],[1.034999966621399,-.31443870157409054],[.9381250143051147,-.3075000047683716]],[[1.0943288772772715,-.3400000035762787],[1.0943288772772712,-.3400000035762787],[1.0837500095367432,-.5824999809265137]],[[1.684999942779541,3.0794813675247887],[1.488124966621399,3.0843749046325684],[1.684999942779541,3.0794813675247883]]]}]},meio:{sourceSHA256:"ee511db6ae1ac0e3dd87e70c0154ca30a2f2ed2684fd95e24600161be80c5d17",slot:0,height:2.759999990463257,sourceTriangles:72,sourceArea:6.636494494196143,unionArea:6.298494920466095,contours:[{outer:[[-1.7599999904632568,-2.7149999141693115],[-4.889999866485596,-2.7149999141693115],[-4.889999866485596,2.7149999141693115],[2.2899999618530273,2.7149999141693115],[2.2899999618530273,1.965000033378601],[4.889999866485596,1.965000033378601],[4.889999866485596,-1.4149999618530273],[2.2899999618530273,-1.4149999618530273],[2.2899999618530273,-2.4149999618530273],[-1.7599999904632568,-2.4149999618530273]],holes:[[[-.14000000059604645,2.5850000381469727],[-4.760000228881836,2.5850000381469727],[-4.760000228881836,-1.1349999904632568],[-1.8899999856948853,-1.1349999904632568],[-1.8899999856948853,.3149999976158142],[.7599999904632568,.3149999976158142],[.7599999904632568,1.184999942779541],[-.14000000059604645,1.184999942779541]],[[.8899999856948853,.3149999976158142],[2.2899999618530273,.3149999976158142],[2.2899999618530273,-1.284999966621399],[4.760000228881836,-1.284999966621399],[4.760000228881836,1.8350000381469727],[2.2899999618530273,1.8350000381469727],[2.2899999618530273,1.184999942779541],[.8899999856948853,1.184999942779541]],[[2.1600000858306885,.1850000023841858],[.8899999856948853,.1850000023841858],[.8899999856948853,-2.2850000858306885],[2.1600000858306885,-2.2850000858306885]],[[-1.7599999904632568,.1850000023841858],[-1.7599999904632568,-2.2850000858306885],[.7599999904632568,-2.2850000858306885],[.7599999904632568,.1850000023841858]],[[-1.8899999856948853,-2.5850000381469727],[-1.8899999856948853,-1.2649999856948853],[-4.760000228881836,-1.2649999856948853],[-4.760000228881836,-2.5850000381469727]],[[-.009999999776482582,1.315000057220459],[2.1600000858306885,1.315000057220459],[2.1600000858306885,2.5850000381469727],[-.009999999776482582,2.5850000381469727]]]}]}};function Qg(e,n,t){let i=ys[e];if(!i||i.sourceSHA256!==n)throw Error("Topo das paredes pertence a outra fonte.");let r=[],o=[],a=[],s=[],c=new Fe(t).toArray(),l=h=>h.map(u=>new at(Math.fround(u[0]),Math.fround(u[1]))).filter((u,f,m)=>!u.equals(m[(f+m.length-1)%m.length]));for(let h of i.contours){let u=l(h.outer),f=h.holes.map(l).filter(b=>b.length>=3),m=[...u,...f.flat()];for(let b of cr.triangulateShape(u,f)){let[p,d,R]=b.map(E=>m[E]),A=(d.x-p.x)*(R.y-p.y)-(d.y-p.y)*(R.x-p.x);if(!(Math.abs(A)<1e-12))for(let E of A>0?[p,R,d]:[p,d,R])r.push(E.x,i.height,E.y),o.push(0,1,0),a.push(...c),s.push(E.x,E.y)}}let v=new Rt;for(let[h,u,f]of[["position",r,3],["normal",o,3],["color",a,3],["uv",s,2]])v.setAttribute(h,new fn(u,f));return v.computeBoundingSphere(),v}function Jg(e,n){let t=e.attributes.position,i=e.index,r=[],o=i?.count??t.count;for(let s=0;s<o;s+=3){let c=[0,1,2].map(l=>i?i.getX(s+l):s+l);c.every(l=>Math.abs(t.getY(l)-n)<1e-6)||r.push(...c)}let a=e.clone();return a.setIndex(r),a}function Qf({scene:e,typology:n,sourceSHA256:t,baked:i,wallMaterial:r,color:o,own:a}){let s=ys[n],c=e.children.find(f=>f.userData.livSlot===s?.slot);if(!c)throw Error("Malha das paredes ausente para a união dos topos.");let l=new Map,v=f=>(l.has(f)||l.set(f,a(Jg(f,s.height))),l.get(f));c.geometry=v(c.geometry);let h=i.find(f=>f.mesh===c);h&&(h.geometry=v(h.geometry),h.originalGeometry=v(h.originalGeometry));let u=new $e(a(Qg(n,t,o)),r);return u.name="Topo unido das paredes",u.userData.livWallTop=!0,u.castShadow=u.receiveShadow=!0,e.add(u),{sourceTriangles:s.sourceTriangles,sourceArea:s.sourceArea,unionArea:s.unionArea,triangles:u.geometry.attributes.position.count/3}}var po="rodateto-liso-continuo",ti=1e-9,Ti=e=>e.reduce((n,t,i)=>{let r=e[(i+1)%e.length];return n+t[0]*r[1]-r[0]*t[1]},0)/2;function e_(e){if(!Array.isArray(e)||!e.every(t=>Array.isArray(t)&&t.length===2&&t.every(Number.isFinite)))throw Error("Contorno do rodateto inválido.");let n=e.map(t=>[...t]).filter((t,i,r)=>Math.hypot(t[0]-r[(i+r.length-1)%r.length][0],t[1]-r[(i+r.length-1)%r.length][1])>ti);for(let t=n.length-1;t>=0&&n.length>3;t--){let i=n[(t+n.length-1)%n.length],r=n[t],o=n[(t+1)%n.length],a=r[0]-i[0],s=r[1]-i[1],c=o[0]-r[0],l=o[1]-r[1];Math.abs(a*l-s*c)<ti&&a*c+s*l>0&&n.splice(t,1)}if(n.length<3||Math.abs(Ti(n))<ti)throw Error("Contorno do rodateto sem área.");return Ti(n)>0?n:n.reverse()}function Jf(e,n){return e.map((t,i)=>{let r=e[(i+e.length-1)%e.length],o=e[(i+1)%e.length],a=Math.hypot(t[0]-r[0],t[1]-r[1]),s=Math.hypot(o[0]-t[0],o[1]-t[1]),c=(t[0]-r[0])/a,l=(t[1]-r[1])/a,v=(o[0]-t[0])/s,h=(o[1]-t[1])/s,u=1+c*v+l*h;if(u<ti)throw Error("Quina do rodateto inválida.");return[t[0]-(l+h)*n/u,t[1]+(c+v)*n/u]})}function t_(e,n,t,i){let r=(o,a,s)=>(a[0]-o[0])*(s[1]-o[1])-(a[1]-o[1])*(s[0]-o[0]);return r(e,n,t)*r(e,n,i)<-ti&&r(t,i,e)*r(t,i,n)<-ti}function eu(e){if(Ti(e)<=ti)return!1;for(let n=0;n<e.length;n++)for(let t=n+2;t<e.length;t++)if(!(n===0&&t===e.length-1)&&t_(e[n],e[(n+1)%e.length],e[t],e[(t+1)%e.length]))return!1;return!0}function n_(e,{top:n,height:t,projection:i,wallThickness:r,ceilingOverlap:o,wallOverlap:a}){let s=[],c=[],l=[],v=0,h=(b,p,d)=>{let R=new se().subVectors(p,b).cross(new se().subVectors(d,b)).normalize();for(let A of[b,p,d])s.push(A.x,A.y,A.z),c.push(...R.toArray()),l.push(Math.abs(R.x)>.9?A.z:A.x,Math.abs(R.y)>.9?A.z:A.y)},u=(b,p,d,R)=>{h(b,p,d),h(b,d,R)},f=(b,p)=>new se(b[0],p,b[1]);for(let b of e){let p=e_(b.poly),d=Jf(p,r/2-a),R=Jf(p,r/2+i);if(!eu(d)||!eu(R)||Ti(R)>=Ti(d))throw Error(`O perfil do rodateto não cabe em ${b.name||b.id}.`);v+=Ti(d)-Ti(R);for(let A=0;A<p.length;A++){let E=(A+1)%p.length,x=f(d[A],n-t),M=f(d[E],n-t),w=f(R[E],n-t),g=f(R[A],n-t),S=f(d[A],n+o),y=f(d[E],n+o),I=f(R[E],n+o),P=f(R[A],n+o);u(x,M,w,g),u(S,P,I,y),u(x,S,y,M),u(g,w,I,P)}}let m=new Rt;m.name=po;for(let[b,p,d]of[["position",s,3],["normal",c,3],["uv",l,2]])m.setAttribute(b,new fn(p,d));return m.computeBoundingBox(),m.computeBoundingSphere(),{geometry:m,footprintArea:v}}function i_(e){let n=e.attributes.position,t=e.index,i=0,r=new se,o=new se,a=new se;for(let s=0;s<(t?.count??n.count);s+=3){r.fromBufferAttribute(n,t?t.getX(s):s),o.fromBufferAttribute(n,t?t.getX(s+1):s+1),a.fromBufferAttribute(n,t?t.getX(s+2):s+2);let c=o.sub(r).cross(a.sub(r));c.y>ti&&(i+=c.y/2)}return i}function tu({scene:e,layout:n,own:t=v=>v,baked:i=[],height:r=.05,projection:o=.02,wallThickness:a=.13,ceilingOverlap:s=.004,wallOverlap:c=.003,color:l="#f4f2ee"}){if(!e||!n?.rooms?.length||![n.pd,r,o,a,s,c].every(Number.isFinite)||r<=0||r>=n.pd||o<=0||a<=0||s<=0||c<0||c>=a/2)throw Error("Perfil do rodateto inválido.");let v=[],h=[];e.traverse(m=>{m.isMesh&&(m.name===po||m.name.startsWith(po+":")?v.push(m):(m.name==="rodateto"||m.name==="rodateto-unido"||m.geometry?.name==="rodateto-unido")&&h.push(m))});let u=v,f;if(v.length)f=v.reduce((m,b)=>m+i_(b.geometry),0);else{let m=n_(n.rooms,{top:n.pd,height:r,projection:o,wallThickness:a,ceilingOverlap:s,wallOverlap:c});f=m.footprintArea;let b=t(new Un({name:"gesso-rodateto-liso",color:l,roughness:.85,metalness:0,emissiveIntensity:0,side:Cn})),p=new $e(t(m.geometry),b);p.name=po,p.castShadow=p.receiveShadow=!0,u=[p],e.add(p)}for(let m of h){m.removeFromParent();for(let b=i.length-1;b>=0;b--)i[b].mesh===m&&i.splice(b,1)}for(let m of u)m.userData.livCornice=!0;return{meshes:u,metrics:{reused:v.length>0,rooms:n.rooms.length,replacedMeshes:h.length,triangles:u.reduce((m,b)=>m+(b.geometry.index?.count??b.geometry.attributes.position.count)/3,0),height:r,projection:o,wallThickness:a,ceilingOverlap:s,wallOverlap:c,footprintArea:f}}}var mr=e=>({w:e.w,h:e.h,d:e.d});function ho(e,n){return!!(e&&["w","d"].every(t=>Number.isFinite(e[t])&&e[t]>=.2&&e[t]<=3.5)&&Number.isFinite(e.h)&&e.h>=.01&&e.h<=n)}var gr=(e,n)=>["w","h","d"].every(t=>Math.abs(e[t]-n[t])<1e-9);function nu({canvas:e,camera:n,scene:t,furniture:i,state:r,listen:o}){let a=document.querySelector("#furniture-panel"),s=document.querySelector("#furniture-select"),c=Object.fromEntries(["w","d","h"].map(S=>[S,document.querySelector("#furniture-"+S)])),l=document.querySelector("#furniture-editor-status"),v=document.querySelector("#furniture-place"),h=document.querySelector("#furniture-finish"),u=new Ei,f=new at,m=new Bi(new se(0,1,0),0),b=new se,p=null,d=null,R=!1,A=()=>i.find(S=>S.id===s.value),E=()=>a.open&&a.getClientRects().length>0&&r.mode==="planta3d"&&r.ready;function x(){p&&(t.remove(p),p.geometry.dispose(),p.material.dispose(),p=null)}function M(){R=!1,v.setAttribute("aria-pressed","false"),e.style.cursor=""}function w(){x();let S=A();for(let[y,I]of Object.entries(c))I.disabled=!S,S&&document.activeElement!==I&&(I.value=String(Number(S[y].toFixed(2))),I.setCustomValidity(""));S&&E()&&(S.group.updateWorldMatrix(!0,!0),p=new rs(S.group,6544290),p.raycast=()=>{},t.add(p))}function g(S){s.value=S,M(),w();let y=A();y&&(l.textContent=y.name+" selecionado.")}o(s,"change",()=>g(s.value)),o(a,"toggle",()=>{M(),w()}),o(window.matchMedia("(min-width:480px) and (hover:hover) and (pointer:fine)"),"change",()=>{M(),w()});for(let[S,y]of Object.entries(c))o(y,"input",()=>{let I=A();if(!I)return;let P={...mr(I),[S]:y.valueAsNumber};if(!ho(P,r.ceilingHeight)){y.setCustomValidity("Informe uma medida válida dentro dos limites indicados."),l.textContent="Confira a medida: largura e profundidade de 0,20 a 3,50 m; altura até o teto.";return}y.setCustomValidity(""),r.resizeFurniture(I.id,P)&&(w(),l.textContent="Medidas aplicadas ao móvel. Clique em Concluir ao terminar.")});return o(v,"click",()=>{A()&&(R=!R,v.setAttribute("aria-pressed",String(R)),e.style.cursor=R?"crosshair":"",l.textContent=R?"Clique no novo lugar na planta. Arrastar continua girando a câmera.":"Movimento cancelado.")}),o(window,"keydown",S=>{S.key==="Escape"&&M()}),o(e,"pointerdown",S=>{E()&&S.button===0&&S.isPrimary&&(d={id:S.pointerId,x:S.clientX,y:S.clientY})},{capture:!0}),o(e,"pointercancel",()=>{d=null}),o(e,"pointerup",S=>{let y=d;if(d=null,!E()||!y||y.id!==S.pointerId||Math.hypot(S.clientX-y.x,S.clientY-y.y)>6)return;let I=e.getBoundingClientRect();if(f.set((S.clientX-I.left)/I.width*2-1,1-(S.clientY-I.top)/I.height*2),u.setFromCamera(f,n),R){let L=A();if(!L||!u.ray.intersectPlane(m,b))return;let G=Math.round(b.x*10)/10,k=Math.round(b.z*10)/10;r.moveFurniture(L.id,G-L.position[0],k-L.position[1])?(M(),w(),l.textContent="Móvel posicionado. Clique em Concluir ao terminar."):l.textContent="Escolha um ponto dentro do apartamento.";return}let P=[];for(let L of i)L.group.traverse(G=>{G.isMesh&&G.visible&&P.push(G)});t.updateMatrixWorld(!0);let D=u.intersectObjects(P,!1)[0];D&&g(D.object.userData.furnitureId)},{capture:!0}),o(h,"click",async()=>{if(E()&&!Object.values(c).some(S=>!S.reportValidity())){M(),h.disabled=!0,h.textContent="Atualizando luz…",l.textContent="Atualizando a iluminação e as sombras do novo layout…";try{await r.finishFurnitureEditing()&&(l.textContent="Concluído. Iluminação e sombras atualizadas neste navegador.",a.open=!1,x(),a.querySelector("summary").focus())}catch{l.textContent="Não foi possível atualizar a iluminação. Suas alterações foram mantidas; tente novamente."}finally{h.disabled=!1,h.textContent="Concluir"}}}),c.h.max=String(r.ceilingHeight),w(),{refresh:w,stop(){M(),x()},dispose(){M(),x()}}}function _r(e,n,{date:t}={}){let i=n||{side:"-z",typology:new URLSearchParams(globalThis.location?.search||"").get("tipologia")},r=yc({...i,id:i.unitId??i.id});if(i.yaw!==void 0){if(!Number.isFinite(i.yaw))throw new RangeError("Rotação da unidade inválida.");r.yaw=i.yaw}if(i.occluders!==void 0){let a=(s,c)=>Array.isArray(s)&&s.length===c&&s.every(Number.isFinite);if(!Array.isArray(i.occluders)||i.occluders.length>8||!i.occluders.every(s=>a(s?.center,3)&&a(s?.size,3)&&Number.isFinite(s.yaw)))throw new RangeError("Torres vizinhas inválidas.");r.occluders=i.occluders.map(s=>({center:[...s.center],size:[...s.size],yaw:s.yaw}))}let o=wc(e,{date:t});return{...o,context:r,directionGlobal:[...o.direction],direction:Cc(o.direction,r),facadeExposure:Lc(o.direction,r.side)}}function r_(e){if(zt(e.poly,e.cx,e.cz))return[e.cx,e.cz];let n=e.poly.map(c=>c[0]),t=e.poly.map(c=>c[1]),i=Math.min(...n),r=Math.max(...n),o=Math.min(...t),a=Math.max(...t),s=[];for(let c=i+.1;c<r;c+=.15)for(let l=o+.1;l<a;l+=.15)zt(e.poly,c,l)&&s.push([c,l]);return s.sort((c,l)=>Math.hypot(c[0]-e.cx,c[1]-e.cz)-Math.hypot(l[0]-e.cx,l[1]-e.cz)),s[0]||e.poly[0]}function iu({scene:e,layout:n,own:t=s=>s,ceiling:i=[],environment:r=null,backgroundEnvironment:o=r,environmentExposureEV:a=null}){if(a!==null&&!Number.isFinite(a))throw new RangeError("Exposição do ambiente importado inválida.");let s=[],c=[],l=[],v=[],h=[],u=j=>(e.add(j),s.push(j),j),f=e.environment,m=e.environmentIntensity,b=e.background,p=e.backgroundIntensity,d=r||t(new Hi(new Uint8Array([156,180,206,255,210,211,190,255,135,150,160,255,185,181,160,255]),2,2,bt));r||(d.colorSpace=Kt,d.mapping=$n,d.needsUpdate=!0),e.environment=d;let R=u(t(new es(13164031,7235423,0)));R.name="Céu difuso LIV por horário";let A=u(t(new ur(16777215,0)));A.name="Sol LIV por horário",A.castShadow=!0,A.shadow.mapSize.set(1024,1024);let E=n.bounds,x=Math.hypot(E.x1-E.x0,E.z1-E.z0)/2+1,M=250;Object.assign(A.shadow.camera,{left:-x,right:x,top:x,bottom:-x,near:.1,far:2*M}),A.shadow.camera.updateProjectionMatrix(),A.shadow.bias=-3e-5,A.shadow.normalBias=.02,A.shadow.autoUpdate=!1,A.shadow.needsUpdate=!0,A.target.position.set(0,n.pd/2,0),u(A.target);let w=t(new Un({name:"Difusor de plafon LIV por horário",color:15790316,roughness:.72,emissive:16769199,emissiveIntensity:0})),g=[];e.updateMatrixWorld(!0),e.traverse(j=>{j.isMesh&&/^plafon(?:\b|-)/i.test(j.name)&&g.push(j)});let S=new Set,y=new se,I;for(let j of n.rooms){let Q=r_(j),Me=g.filter(K=>(K.getWorldPosition(y),!S.has(K)&&zt(j.poly,y.x,y.z))).sort((K,J)=>K.getWorldPosition(new se).distanceToSquared(new se(Q[0],n.pd,Q[1]))-J.getWorldPosition(new se).distanceToSquared(new se(Q[0],n.pd,Q[1])))[0],fe=Me;if(Me){S.add(Me),v.push({mesh:Me,material:Me.material}),Me.material=w;let K=Me.getWorldPosition(new se);Q[0]=K.x,Q[1]=K.z}else I??=t(new Ka(.13,.13,.035,24)),fe=u(new $e(I,w)),fe.name=`Plafon LIV · ${j.name}`,fe.position.set(Q[0],n.pd-.045,Q[1]),fe.receiveShadow=!0,i.push(fe);fe.userData.livSolarFixture=!0,c.push(fe);let oe=u(t(new fr(16770237,0)));oe.name=`Luz do plafon LIV · ${j.name}`,oe.position.set(Q[0],n.pd-.18,Q[1]),oe.target.position.set(Q[0],.02,Q[1]),u(oe.target);let O=Math.max(...j.poly.map(K=>Math.hypot(K[0]-Q[0],K[1]-Q[1])));oe.angle=Math.min(1.4,Math.atan2(O,n.pd-.2)+.16),oe.penumbra=.8,oe.decay=2,oe.distance=Math.hypot(O,n.pd)+.75,oe.castShadow=!0,oe.shadow.mapSize.set(512,512),oe.shadow.camera.near=.04,oe.shadow.camera.far=oe.distance,oe.shadow.bias=-5e-4,oe.shadow.normalBias=.025,oe.shadow.radius=2,oe.shadow.autoUpdate=!1,oe.shadow.needsUpdate=!0,oe.userData.livDayIntensity=24*Math.min(1.3,Math.max(.65,Math.sqrt(j.area/9))),l.push(oe)}let P=t(new un({colorWrite:!1,depthWrite:!1,side:Ht}));for(let j of i){if(j.name!=="forro-original")continue;let Q=u(new $e(j.geometry,P));Q.name="Teto oculto · sombra solar LIV",Q.matrix.copy(j.matrixWorld),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.position.y+=.08,Q.castShadow=!0,Q.userData.livSolarOccluder=!0,h.push({mesh:j,blocker:Q})}let D=null,L=!1,G="planta3d",k="[]",Z=[],H=t(new Tn(1,1,1));function q(j){let Q=JSON.stringify(j);if(Q!==k){k=Q;for(let Me of Z.splice(0))e.remove(Me);for(let Me of j){let fe=u(new $e(H,P));fe.name="Torre vizinha · sombra solar",fe.position.fromArray(Me.center),fe.scale.fromArray(Me.size),fe.rotation.y=Me.yaw,fe.castShadow=!0,fe.userData.livSolarOccluder=!0,Z.push(fe)}}}function z(j){j&&(G=j);for(let{blocker:Q}of h)Q.visible=!0;e.background=o&&G==="visita"?o:b,o&&(e.backgroundIntensity=(.005+.995*(D?.daylight??1))*(a===null?1:2**a))}function te(){A.shadow.needsUpdate=!0;for(let j of l)j.shadow.needsUpdate=!0}return{sun:A,apply(j,{sunIrradiance:Q=null}={}){if(L)return!1;D=structuredClone(j);let Me=j.sunStrength;if(A.position.fromArray(j.direction).multiplyScalar(M).add(A.target.position),q(j.context?.occluders||[]),Q){let fe=Math.max(...Q);A.intensity=fe,fe>0&&A.color.setRGB(...Q.map(oe=>oe/fe))}else A.intensity=3.2*Me,A.color.setRGB(1,.78+.22*Me,.55+.45*Me);A.shadow.needsUpdate=!0,R.intensity=r?0:.18+.56*j.daylight,R.color.setRGB(.58+.2*j.daylight,.7+.18*j.daylight,1),e.environmentIntensity=r&&a!==null?2**a*j.daylight:.06+.215*j.daylight,w.emissiveIntensity=1.6*j.night;for(let fe of l)fe.intensity=fe.userData.livDayIntensity*j.night,fe.visible=fe.intensity>0;return z(),!0},syncPresentation:z,invalidateShadows:te,getState(){return{time:D?structuredClone(D):null,sunIntensity:A.intensity,skyIntensity:R.intensity,environmentIntensity:e.environmentIntensity,artificialIntensity:l.reduce((j,Q)=>j+Q.intensity,0),fixtures:c.length,existingFixtures:v.length,spots:l.length,visibleSpots:l.filter(j=>j.visible).length,lightingVariant:l.some(j=>j.visible)?"noite":"dia",spotShadowSize:512,shadowAutoUpdate:!1,roofShadowBlockers:h.length,towerOccluders:Z.length,approximate:!0}},dispose(){if(!L){L=!0;for(let{mesh:j,material:Q}of v)j.material=Q;for(let j of s)e.remove(j);for(let j of c)if(!S.has(j)){let Q=i.indexOf(j);Q>=0&&i.splice(Q,1)}e.environment=f,e.environmentIntensity=m,e.background=b,e.backgroundIntensity=p}}}}function Cs(e,n,t){return e.types.includes(n.tipo)&&(!e.typology||e.typology===t)&&(!e.namePattern||new RegExp(e.namePattern,"i").test(n.name||n.nome||""))}function ru(e,{items:n=null,typology:t="canto",includeDecorations:i=!0}={}){if(!n)return e.assets;let r=new Set([...(e.materialOverrides||[]).map(o=>o.assetId),...(i?e.decorations||[]:[]).filter(o=>!o.typology||o.typology===t).map(o=>o.assetId)]);return e.assets.filter(o=>r.has(o.id)||n.some(a=>Cs(o,a,t)))}var ou=/^[a-f0-9]{64}$/,au=e=>`texturas/${e}`;function su(e,n,t){let i=e.delivery,r=i?.typologies?.[t];return i?.schema!=="liv-improvement-delivery-v1"||!r||!Array.isArray(r.assetIds)||!Array.isArray(r.packs)||!n.every(o=>r.assetIds.includes(o.id)&&i.models?.[o.id]?.sourceSHA256===o.sha256)?null:{models:i.models,packs:r.packs}}function o_(e){let n=e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength),t=new DataView(n.buffer,n.byteOffset,n.byteLength);if(n.length<12||new TextDecoder().decode(n.subarray(0,8))!=="LIVIMG01")throw Error("Pacote de imagens inválido.");let i=t.getUint32(8,!0),r=Math.ceil((12+i)/4)*4;if(i>n.length-12||r>n.length)throw Error("Cabeçalho das imagens incompleto.");let o=JSON.parse(new TextDecoder().decode(n.subarray(12,12+i)));if(o.schema!=="liv-image-pack-v1"||!Array.isArray(o.images))throw Error("Índice das imagens inválido.");let a=new Map,s=0;for(let c of o.images){if(!ou.test(c.sha256)||a.has(c.sha256)||!["image/png","image/jpeg","image/webp"].includes(c.mimeType)||!Number.isSafeInteger(c.offset)||!Number.isSafeInteger(c.bytes)||c.offset<s||c.bytes<=0||c.bytes>n.length-r-c.offset)throw Error("Imagem fora do pacote.");a.set(c.sha256,{...c,data:n.subarray(r+c.offset,r+c.offset+c.bytes)}),s=c.offset+c.bytes}return a}function cu({delivery:e,resource:n,signal:t,onBitmap:i,createBitmap:r=globalThis.createImageBitmap}){let o=new Map,a=new Map,s=new Map,c=!1,l=()=>{if(c||t?.aborted)throw new DOMException("Carregamento das imagens cancelado.","AbortError")};for(let u of e.packs){if(!Array.isArray(u.images))throw Error("Lista de imagens ausente.");for(let f of u.images){if(!ou.test(f.sha256)||s.has(f.sha256))throw Error("Identidade de imagem inválida.");s.set(f.sha256,{pack:u,image:f})}}let v=u=>(o.has(u.path)||o.set(u.path,(async()=>{let{bytes:f}=await n(u,"bin.gz");l();let m=await new Response(new Blob([f]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();if(l(),m.byteLength!==u.decodedBytes)throw Error("Pacote de imagens incompleto.");let b=o_(m);if(b.size!==u.images.length)throw Error("Índice das imagens divergente.");for(let p of u.images){let d=b.get(p.sha256);if(!d||d.bytes!==p.bytes||d.mimeType!==p.mimeType)throw Error("Imagem de outra revisão.")}return b})()),o.get(u.path)),h=u=>{l();let f=u.sha256,m=s.get(f);if(!m||m.image.bytes!==u.bytes||m.image.mimeType!==u.mimeType)throw Error("Imagem não prevista para esta planta.");return a.has(f)||a.set(f,(async()=>{let b=(await v(m.pack)).get(f);l();let p=await r(new Blob([b.data],{type:b.mimeType}),{premultiplyAlpha:"none",colorSpaceConversion:"none"});return i(p),l(),p})()),a.get(f)};return{handler:{isImageBitmapLoader:!0,load(u,f,m,b){let p=String(u).match(/\/texturas\/([a-f0-9]{64})$/)?.[1],d=s.get(p);Promise.resolve().then(()=>{if(!d)throw Error("URL de imagem não autorizada.");return h(d.image)}).then(f,b)}},async prepare(u){await Promise.all(u.map(h)),l()},release(){c=!0,o.clear(),a.clear(),s.clear()}}}function lu(e){if(e.length<16||new TextDecoder().decode(e.subarray(0,8))!=="LIVHDR01")throw Error("Ambiente preparado inválido.");let n=new DataView(e.buffer,e.byteOffset,e.byteLength),t=n.getUint32(8,!0),i=n.getUint32(12,!0);if(!t||!i||t>16384||i>16384||e.length!==16+t*i*8||(e.byteOffset+16)%2)throw Error("Dimensões do ambiente preparado inválidas.");return{width:t,height:i,data:new Uint16Array(e.buffer,e.byteOffset+16,t*i*4)}}function Ls(e,n){if(n===wa)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===Oi||n===nr){let t=e.getIndex();if(t===null){let o=[],a=e.getAttribute("position");if(a!==void 0){for(let s=0;s<a.count;s++)o.push(s);e.setIndex(o),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}let i=t.count-2,r=[];if(n===Oi)for(let o=1;o<=i;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));return r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),e.setIndex(r),e.clearGroups(),e}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}function fu(e){let n=new Map,t=new Map,i=e.clone();return uu(e,i,function(r,o){n.set(o,r),t.set(r,o)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;let o=r,a=n.get(r),s=a.skeleton.bones;o.skeleton=a.skeleton.clone(),o.bindMatrix.copy(a.bindMatrix),o.skeleton.bones=s.map(function(c){return t.get(c)}),o.bind(o.skeleton,o.bindMatrix)}),i}function uu(e,n,t){t(e,n);for(let i=0;i<e.children.length;i++)uu(e.children[i],n.children[i],t)}var mo=class extends Za{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Os(t)}),this.register(function(t){return new Bs(t)}),this.register(function(t){return new Ks(t)}),this.register(function(t){return new Ys(t)}),this.register(function(t){return new js(t)}),this.register(function(t){return new Gs(t)}),this.register(function(t){return new Vs(t)}),this.register(function(t){return new ks(t)}),this.register(function(t){return new zs(t)}),this.register(function(t){return new Fs(t)}),this.register(function(t){return new Ws(t)}),this.register(function(t){return new Hs(t)}),this.register(function(t){return new qs(t)}),this.register(function(t){return new Xs(t)}),this.register(function(t){return new Us(t)}),this.register(function(t){return new go(t,We.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new go(t,We.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new $s(t)})}load(n,t,i,r){let o=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Si.extractUrlBase(n);a=Si.resolveURL(l,this.path)}else a=Si.extractUrlBase(n);this.manager.itemStart(n);let s=function(l){r?r(l):console.error(l),o.manager.itemError(n),o.manager.itemEnd(n)},c=new to(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(n,function(l){try{o.parse(l,a,function(v){t(v),o.manager.itemEnd(n)},s)}catch(v){s(v)}},i,s)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,i,r){let o,a={},s={},c=new TextDecoder;if(typeof n=="string")o=JSON.parse(n);else if(n instanceof ArrayBuffer)if(c.decode(new Uint8Array(n,0,4))===gu){try{a[We.KHR_BINARY_GLTF]=new Zs(n)}catch(h){r&&r(h);return}o=JSON.parse(a[We.KHR_BINARY_GLTF].content)}else o=JSON.parse(c.decode(n));else o=n;if(o.asset===void 0||o.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new rc(o,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let v=0;v<this.pluginCallbacks.length;v++){let h=this.pluginCallbacks[v](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[h.name]=h,a[h.name]=!0}if(o.extensionsUsed)for(let v=0;v<o.extensionsUsed.length;++v){let h=o.extensionsUsed[v],u=o.extensionsRequired||[];switch(h){case We.KHR_MATERIALS_UNLIT:a[h]=new Ns;break;case We.KHR_DRACO_MESH_COMPRESSION:a[h]=new Qs(o,this.dracoLoader);break;case We.KHR_TEXTURE_TRANSFORM:a[h]=new Js;break;case We.KHR_MESH_QUANTIZATION:a[h]=new ec;break;default:u.indexOf(h)>=0&&s[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(s),l.parse(i,r)}parseAsync(n,t){let i=this;return new Promise(function(r,o){i.parse(n,t,r,o)})}};function a_(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}function St(e,n,t){let i=e.json.materials[n];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var We={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Us=class{constructor(n){this.parser=n,this.name=We.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let n=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(n){let t=this.parser,i="light:"+n,r=t.cache.get(i);if(r)return r;let o=t.json,c=((o.extensions&&o.extensions[this.name]||{}).lights||[])[n],l,v=new Fe(16777215);c.color!==void 0&&v.setRGB(c.color[0],c.color[1],c.color[2],yt);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ur(v),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ts(v),l.distance=h;break;case"spot":l=new fr(v),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Bn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+n),r=Promise.resolve(l),t.cache.add(i,r),r}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){let t=this,i=this.parser,o=i.json.nodes[n],s=(o.extensions&&o.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(c){return i._getNodeRef(t.cache,s,c)})}},Ns=class{constructor(){this.name=We.KHR_MATERIALS_UNLIT}getMaterialType(){return un}extendParams(n,t,i){let r=[];n.color=new Fe(1,1,1),n.opacity=1;let o=t.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){let a=o.baseColorFactor;n.color.setRGB(a[0],a[1],a[2],yt),n.opacity=a[3]}o.baseColorTexture!==void 0&&r.push(i.assignTexture(n,"map",o.baseColorTexture,Kt))}return Promise.all(r)}},Fs=class{constructor(n){this.parser=n,this.name=We.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){let i=St(this.parser,n,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Os=class{constructor(n){this.parser=n,this.name=We.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){return St(this.parser,n,this.name)!==null?pn:null}extendMaterialParams(n,t){let i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();let r=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let o=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new at(o,o)}return Promise.all(r)}},Bs=class{constructor(n){this.parser=n,this.name=We.KHR_MATERIALS_DISPERSION}getMaterialType(n){return St(this.parser,n,this.name)!==null?pn:null}extendMaterialParams(n,t){let i=St(this.parser,n,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Hs=class{constructor(n){this.parser=n,this.name=We.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){return St(this.parser,n,this.name)!==null?pn:null}extendMaterialParams(n,t){let i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();let r=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}},Gs=class{constructor(n){this.parser=n,this.name=We.KHR_MATERIALS_SHEEN}getMaterialType(n){return St(this.parser,n,this.name)!==null?pn:null}extendMaterialParams(n,t){let i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();let r=[];if(t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let o=i.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],yt)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Kt)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}},Vs=class{constructor(n){this.parser=n,this.name=We.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){return St(this.parser,n,this.name)!==null?pn:null}extendMaterialParams(n,t){let i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();let r=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(r)}},ks=class{constructor(n){this.parser=n,this.name=We.KHR_MATERIALS_VOLUME}getMaterialType(n){return St(this.parser,n,this.name)!==null?pn:null}extendMaterialParams(n,t){let i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();let r=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let o=i.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(o[0],o[1],o[2],yt),Promise.all(r)}},zs=class{constructor(n){this.parser=n,this.name=We.KHR_MATERIALS_IOR}getMaterialType(n){return St(this.parser,n,this.name)!==null?pn:null}extendMaterialParams(n,t){let i=St(this.parser,n,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ws=class{constructor(n){this.parser=n,this.name=We.KHR_MATERIALS_SPECULAR}getMaterialType(n){return St(this.parser,n,this.name)!==null?pn:null}extendMaterialParams(n,t){let i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();let r=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let o=i.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(o[0],o[1],o[2],yt),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Kt)),Promise.all(r)}},Xs=class{constructor(n){this.parser=n,this.name=We.EXT_MATERIALS_BUMP}getMaterialType(n){return St(this.parser,n,this.name)!==null?pn:null}extendMaterialParams(n,t){let i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();let r=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(r)}},qs=class{constructor(n){this.parser=n,this.name=We.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){return St(this.parser,n,this.name)!==null?pn:null}extendMaterialParams(n,t){let i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();let r=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}},Ks=class{constructor(n){this.parser=n,this.name=We.KHR_TEXTURE_BASISU}loadTexture(n){let t=this.parser,i=t.json,r=i.textures[n];if(!r.extensions||!r.extensions[this.name])return null;let o=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,o.source,a)}},Ys=class{constructor(n){this.parser=n,this.name=We.EXT_TEXTURE_WEBP}loadTexture(n){let t=this.name,i=this.parser,r=i.json,o=r.textures[n];if(!o.extensions||!o.extensions[t])return null;let a=o.extensions[t],s=r.images[a.source],c=i.textureLoader;if(s.uri){let l=i.options.manager.getHandler(s.uri);l!==null&&(c=l)}return i.loadTextureImage(n,a.source,c)}},js=class{constructor(n){this.parser=n,this.name=We.EXT_TEXTURE_AVIF}loadTexture(n){let t=this.name,i=this.parser,r=i.json,o=r.textures[n];if(!o.extensions||!o.extensions[t])return null;let a=o.extensions[t],s=r.images[a.source],c=i.textureLoader;if(s.uri){let l=i.options.manager.getHandler(s.uri);l!==null&&(c=l)}return i.loadTextureImage(n,a.source,c)}},go=class{constructor(n,t){this.name=t,this.parser=n}loadBufferView(n){let t=this.parser.json,i=t.bufferViews[n];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],o=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(s){let c=r.byteOffset||0,l=r.byteLength||0,v=r.count,h=r.byteStride,u=new Uint8Array(s,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(v,h,u,r.mode,r.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(v*h);return a.decodeGltfBuffer(new Uint8Array(f),v,h,u,r.mode,r.filter),f})})}else return null}},$s=class{constructor(n){this.name=We.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){let t=this.parser.json,i=t.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let l of r.primitives)if(l.mode!==hn.TRIANGLES&&l.mode!==hn.TRIANGLE_STRIP&&l.mode!==hn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=i.extensions[this.name].attributes,s=[],c={};for(let l in a)s.push(this.parser.getDependency("accessor",a[l]).then(v=>(c[l]=v,c[l])));return s.length<1?null:(s.push(this.parser.createNodeMesh(n)),Promise.all(s).then(l=>{let v=l.pop(),h=v.isGroup?v.children:[v],u=l[0].count,f=[];for(let m of h){let b=new ln,p=new se,d=new Xr,R=new se(1,1,1),A=new Oa(m.geometry,m.material,u);for(let x=0;x<u;x++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,x),c.SCALE&&R.fromBufferAttribute(c.SCALE,x),A.setMatrixAt(x,b.compose(p,d,R));let E=null;for(let x in c)if(x==="_COLOR_0"){let M=c[x];A.instanceColor=new ar(M.array,M.itemSize,M.normalized)}else if(x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"){if(E===null){let w=A.geometry;E=new Rt,E.name=w.name;for(let g in w.attributes)E.setAttribute(g,w.attributes[g]);for(let g in w.morphAttributes)E.morphAttributes[g]=w.morphAttributes[g];w.index!==null&&E.setIndex(w.index),E.morphTargetsRelative=w.morphTargetsRelative;for(let g of w.groups)E.addGroup(g.start,g.count,g.materialIndex);w.boundingBox!==null&&(E.boundingBox=w.boundingBox.clone()),w.boundingSphere!==null&&(E.boundingSphere=w.boundingSphere.clone()),E.drawRange.start=w.drawRange.start,E.drawRange.count=w.drawRange.count,E.userData=Object.assign({},w.userData),A.geometry=E}let M=c[x];E.setAttribute(x,new ar(M.array,M.itemSize,M.normalized))}qr.prototype.copy.call(A,m),this.parser.assignFinalMaterial(A),f.push(A)}return v.isGroup?(v.clear(),v.add(...f),v):f[0]}))}},gu="glTF",vr=12,du={JSON:1313821514,BIN:5130562},Zs=class{constructor(n){this.name=We.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(n,0,vr),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==gu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-vr,o=new DataView(n,vr),a=0;for(;a<r;){let s=o.getUint32(a,!0);a+=4;let c=o.getUint32(a,!0);if(a+=4,c===du.JSON){let l=new Uint8Array(n,vr+a,s);this.content=i.decode(l)}else if(c===du.BIN){let l=vr+a;this.body=n.slice(l,l+s)}a+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Qs=class{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=We.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){let i=this.json,r=this.dracoLoader,o=n.extensions[this.name].bufferView,a=n.extensions[this.name].attributes,s={},c={},l={};for(let v in a){let h=nc[v]||v.toLowerCase();s[h]=a[v]}for(let v in n.attributes){let h=nc[v]||v.toLowerCase();if(a[v]!==void 0){let u=i.accessors[n.attributes[v]],f=Xi[u.componentType];l[h]=f.name,c[h]=u.normalized===!0}}return t.getDependency("bufferView",o).then(function(v){return new Promise(function(h,u){r.decodeDracoFile(v,function(f){for(let m in f.attributes){let b=f.attributes[m],p=c[m];p!==void 0&&(b.normalized=p)}h(f)},s,l,yt,u)})})}},Js=class{constructor(){this.name=We.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){if((t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return n;if(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(n.rotation),r=Math.sin(n.rotation);n.matrix.set(n.repeat.x*i,n.repeat.y*r,n.offset.x,-n.repeat.x*r,n.repeat.y*i,n.offset.y,0,0,1),n.matrixAutoUpdate=!1}return n.needsUpdate=!0,n}},ec=class{constructor(){this.name=We.KHR_MESH_QUANTIZATION}},_o=class extends ja{constructor(n,t,i,r){super(n,t,i,r)}copySampleValue_(n){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,o=n*r*3+r;for(let a=0;a!==r;a++)t[a]=i[o+a];return t}interpolate_(n,t,i,r){let o=this.resultBuffer,a=this.sampleValues,s=this.valueSize,c=s*2,l=s*3,v=r-t,h=(i-t)/v,u=h*h,f=u*h,m=n*l,b=m-l,p=-2*f+3*u,d=f-u,R=1-p,A=d-u+h;for(let E=0;E!==s;E++){let x=a[b+E+s],M=a[b+E+c]*v,w=a[m+E+s],g=a[m+E]*v;o[E]=R*x+A*M+p*w+d*g}return o}},s_=new Xr,tc=class extends _o{interpolate_(n,t,i,r){let o=super.interpolate_(n,t,i,r);return s_.fromArray(o).normalize().toArray(o),o}},hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Xi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},pu={9728:en,9729:it,9984:Nr,9985:Ni,9986:hi,9987:In},hu={33071:Pn,33648:Ur,10497:Ln},Ps={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},nc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ni={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},c_={CUBICSPLINE:void 0,LINEAR:kr,STEP:Ra},Is={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function l_(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Un({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Cn})),e.DefaultMaterial}function bi(e,n,t){for(let i in t.extensions)e[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=t.extensions[i])}function Bn(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function f_(e,n,t){let i=!1,r=!1,o=!1;for(let l=0,v=n.length;l<v;l++){let h=n[l];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(o=!0),i&&r&&o)break}if(!i&&!r&&!o)return Promise.resolve(e);let a=[],s=[],c=[];for(let l=0,v=n.length;l<v;l++){let h=n[l];if(i){let u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):e.attributes.position;a.push(u)}if(r){let u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):e.attributes.normal;s.push(u)}if(o){let u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):e.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(c)]).then(function(l){let v=l[0],h=l[1],u=l[2];return i&&(e.morphAttributes.position=v),r&&(e.morphAttributes.normal=h),o&&(e.morphAttributes.color=u),e.morphTargetsRelative=!0,e})}function u_(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,i=n.weights.length;t<i;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){let t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)e.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function d_(e){let n,t=e.extensions&&e.extensions[We.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+Ds(t.attributes):n=e.indices+":"+Ds(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,r=e.targets.length;i<r;i++)n+=":"+Ds(e.targets[i]);return n}function Ds(e){let n="",t=Object.keys(e).sort();for(let i=0,r=t.length;i<r;i++)n+=t[i]+":"+e[t[i]]+";";return n}function ic(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function p_(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var h_=new ln,rc=class{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new a_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,o=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let s=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(s)===!0;let c=s.match(/Version\/(\d+)/);r=i&&c?parseInt(c[1],10):-1,o=s.indexOf("Firefox")>-1,a=o?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||o&&a<98?this.textureLoader=new Ja(this.options.manager):this.textureLoader=new ns(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new to(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){let i=this,r=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let s={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:i,userData:{}};return bi(o,s,r),Bn(s,r),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(s)})).then(function(){for(let c of s.scenes)c.updateMatrixWorld();n(s)})}).catch(t)}_markDefs(){let n=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,o=t.length;r<o;r++){let a=t[r].joints;for(let s=0,c=a.length;s<c;s++)n[a[s]].isBone=!0}for(let r=0,o=n.length;r<o;r++){let a=n[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,i){if(n.refs[t]<=1)return i;let r=i.clone(),o=(a,s)=>{let c=this.associations.get(a);c!=null&&this.associations.set(s,c);for(let[l,v]of a.children.entries())o(v,s.children[l])};return o(i,r),r.name+="_instance_"+n.uses[t]++,r}_invokeOne(n){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=n(t[i]);if(r)return r}return null}_invokeAll(n){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let o=n(t[r]);o&&i.push(o)}return i}getDependency(n,t){let i=n+":"+t,r=this.cache.get(i);if(!r){switch(n){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(o){return o.loadNode&&o.loadNode(t)});break;case"mesh":r=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(n,t)}),!r)throw new Error("Unknown type: "+n);break}this.cache.add(i,r)}return r}getDependencies(n){let t=this.cache.get(n);if(!t){let i=this,r=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(o,a){return i.getDependency(n,a)})),this.cache.add(n,t)}return t}loadBuffer(n){let t=this.json.buffers[n],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[We.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(o,a){i.load(Si.resolveURL(t.uri,r.path),o,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){let t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,o=t.byteOffset||0;return i.slice(o,o+r)})}loadAccessor(n){let t=this,i=this.json,r=this.json.accessors[n];if(r.bufferView===void 0&&r.sparse===void 0){let a=Ps[r.type],s=Xi[r.componentType],c=r.normalized===!0,l=new s(r.count*a);return Promise.resolve(new At(l,a,c))}let o=[];return r.bufferView!==void 0?o.push(this.getDependency("bufferView",r.bufferView)):o.push(null),r.sparse!==void 0&&(o.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(o).then(function(a){let s=a[0],c=Ps[r.type],l=Xi[r.componentType],v=l.BYTES_PER_ELEMENT,h=v*c,u=r.byteOffset||0,f=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,m=r.normalized===!0,b,p;if(f&&f!==h){let d=Math.floor(u/f),R="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+d+":"+r.count,A=t.cache.get(R);A||(b=new l(s,d*f,r.count*f/v),A=new jr(b,f/v),t.cache.add(R,A)),p=new $r(A,c,u%f/v,m)}else s===null?b=new l(r.count*c):b=new l(s,u,r.count*c),p=new At(b,c,m);if(r.sparse!==void 0){let d=Ps.SCALAR,R=Xi[r.sparse.indices.componentType],A=r.sparse.indices.byteOffset||0,E=r.sparse.values.byteOffset||0,x=new R(a[1],A,r.sparse.count*d),M=new l(a[2],E,r.sparse.count*c);s!==null&&(p=new At(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let w=0,g=x.length;w<g;w++){let S=x[w];if(p.setX(S,M[w*c]),c>=2&&p.setY(S,M[w*c+1]),c>=3&&p.setZ(S,M[w*c+2]),c>=4&&p.setW(S,M[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(n){let t=this.json,i=this.options,o=t.textures[n].source,a=t.images[o],s=this.textureLoader;if(a.uri){let c=i.manager.getHandler(a.uri);c!==null&&(s=c)}return this.loadTextureImage(n,o,s)}loadTextureImage(n,t,i){let r=this,o=this.json,a=o.textures[n],s=o.images[t],c=(s.uri||s.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(v){v.flipY=!1,v.name=a.name||s.name||"",v.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(v.name=s.uri);let u=(o.samplers||{})[a.sampler]||{};return v.magFilter=pu[u.magFilter]||it,v.minFilter=pu[u.minFilter]||In,v.wrapS=hu[u.wrapS]||Ln,v.wrapT=hu[u.wrapT]||Ln,v.generateMipmaps=!v.isCompressedTexture&&v.minFilter!==en&&v.minFilter!==it,r.associations.set(v,{textures:n}),v}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(n,t){let i=this,r=this.json,o=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(h=>h.clone());let a=r.images[n],s=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let u=new Blob([h],{type:a.mimeType});return c=s.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");let v=Promise.resolve(c).then(function(h){return new Promise(function(u,f){let m=u;t.isImageBitmapLoader===!0&&(m=function(b){let p=new zn(b);p.needsUpdate=!0,u(p)}),t.load(Si.resolveURL(h,o.path),m,void 0,f)})}).then(function(h){return l===!0&&s.revokeObjectURL(c),Bn(h,a),h.userData.mimeType=a.mimeType||p_(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[n]=v,v}assignTexture(n,t,i,r){let o=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),o.extensions[We.KHR_TEXTURE_TRANSFORM]){let s=i.extensions!==void 0?i.extensions[We.KHR_TEXTURE_TRANSFORM]:void 0;if(s){let c=o.associations.get(a);a=o.extensions[We.KHR_TEXTURE_TRANSFORM].extendTexture(a,s),o.associations.set(a,c)}}return r!==void 0&&(a.colorSpace=r),n[t]=a,a})}assignFinalMaterial(n){let t=n.geometry,i=n.material,r=t.attributes.tangent===void 0,o=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(n.isPoints){let s="PointsMaterial:"+i.uuid,c=this.cache.get(s);c||(c=new za,or.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(s,c)),i=c}else if(n.isLine){let s="LineBasicMaterial:"+i.uuid,c=this.cache.get(s);c||(c=new Ha,or.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(s,c)),i=c}if(r||o||a){let s="ClonedMaterial:"+i.uuid+":";r&&(s+="derivative-tangents:"),o&&(s+="vertex-colors:"),a&&(s+="flat-shading:");let c=this.cache.get(s);c||(c=i.clone(),o&&(c.vertexColors=!0),a&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(s,c),this.associations.set(c,this.associations.get(i))),i=c}n.material=i}getMaterialType(){return Un}loadMaterial(n){let t=this,i=this.json,r=this.extensions,o=i.materials[n],a,s={},c=o.extensions||{},l=[];if(c[We.KHR_MATERIALS_UNLIT]){let h=r[We.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(s,o,t))}else{let h=o.pbrMetallicRoughness||{};if(s.color=new Fe(1,1,1),s.opacity=1,Array.isArray(h.baseColorFactor)){let u=h.baseColorFactor;s.color.setRGB(u[0],u[1],u[2],yt),s.opacity=u[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(s,"map",h.baseColorTexture,Kt)),s.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,s.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(s,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(s,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(n)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(n,s)})))}o.doubleSided===!0&&(s.side=Ht);let v=o.alphaMode||Is.OPAQUE;if(v===Is.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,v===Is.MASK&&(s.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&a!==un&&(l.push(t.assignTexture(s,"normalMap",o.normalTexture)),s.normalScale=new at(1,1),o.normalTexture.scale!==void 0)){let h=o.normalTexture.scale;s.normalScale.set(h,h)}if(o.occlusionTexture!==void 0&&a!==un&&(l.push(t.assignTexture(s,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&a!==un){let h=o.emissiveFactor;s.emissive=new Fe().setRGB(h[0],h[1],h[2],yt)}return o.emissiveTexture!==void 0&&a!==un&&l.push(t.assignTexture(s,"emissiveMap",o.emissiveTexture,Kt)),Promise.all(l).then(function(){let h=new a(s);return o.name&&(h.name=o.name),Bn(h,o),t.associations.set(h,{materials:n}),o.extensions&&bi(r,h,o),h})}createUniqueName(n){let t=is.sanitizeNodeName(n||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(n){let t=this,i=this.extensions,r=this.primitiveCache;function o(s){return i[We.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,t).then(function(c){return mu(c,s,t)})}let a=[];for(let s=0,c=n.length;s<c;s++){let l=n[s],v=d_(l),h=r[v];if(h)a.push(h.promise);else{let u;l.extensions&&l.extensions[We.KHR_DRACO_MESH_COMPRESSION]?u=o(l):u=mu(new Rt,l,t),l.mode===hn.TRIANGLE_STRIP?u=u.then(f=>Ls(f,nr)):l.mode===hn.TRIANGLE_FAN&&(u=u.then(f=>Ls(f,Oi))),r[v]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(n){let t=this,i=this.json,r=this.extensions,o=i.meshes[n],a=o.primitives,s=[];for(let c=0,l=a.length;c<l;c++){let v=a[c].material===void 0?l_(this.cache):this.getDependency("material",a[c].material);s.push(v)}return s.push(t.loadGeometries(a)),Promise.all(s).then(async function(c){let l=c.slice(0,c.length-1),v=c[c.length-1],h=[];for(let f=0,m=v.length;f<m;f++){let b=v[f],p=a[f],d,R=l[f];if(p.mode===hn.TRIANGLES||p.mode===hn.TRIANGLE_STRIP||p.mode===hn.TRIANGLE_FAN||p.mode===void 0){let A=o.isSkinnedMesh===!0,E=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");A&&E===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),d=A&&E?new Ua(b,R):new $e(b,R),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(p.mode===hn.LINES)d=new Va(b,R);else if(p.mode===hn.LINE_STRIP)d=new Ga(b,R);else if(p.mode===hn.LINE_LOOP)d=new ka(b,R);else if(p.mode===hn.POINTS)d=new Wa(b,R);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(d.geometry.morphAttributes).length>0&&u_(d,o),d.name=t.createUniqueName(o.name||"mesh_"+n),Bn(d,o),p.extensions&&bi(r,d,p),t.assignFinalMaterial(d),h.push(d)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:n,primitives:f});if(h.length===1)return o.extensions&&bi(r,h[0],o),h[0];let u=new tn;o.extensions&&bi(r,u,o),t.associations.set(u,{meshes:n});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);return u})}loadCamera(n){let t,i=this.json.cameras[n],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Wn(Qn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new vi(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Bn(t,i),Promise.resolve(t)}loadSkin(n){let t=this.json.skins[n],i=[];for(let r=0,o=t.joints.length;r<o;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let o=r.pop(),a=r,s=[],c=[];for(let l=0,v=a.length;l<v;l++){let h=a[l];if(h){s.push(h);let u=new ln;o!==null&&u.fromArray(o.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Fa(s,c)})}loadAnimation(n){let t=this.json,i=this,r=t.animations[n],o=r.name?r.name:"animation_"+n,a=[],s=[],c=[],l=[],v=[];for(let h=0,u=r.channels.length;h<u;h++){let f=r.channels[h],m=r.samplers[f.sampler],b=f.target,p=b.node,d=r.parameters!==void 0?r.parameters[m.input]:m.input,R=r.parameters!==void 0?r.parameters[m.output]:m.output;b.node!==void 0&&(a.push(this.getDependency("node",p)),s.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",R)),l.push(m),v.push(b))}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(c),Promise.all(l),Promise.all(v)]).then(function(h){let u=h[0],f=h[1],m=h[2],b=h[3],p=h[4],d=[];for(let A=0,E=u.length;A<E;A++){let x=u[A],M=f[A],w=m[A],g=b[A],S=p[A];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let y=i._createAnimationTracks(x,M,w,g,S);if(y)for(let I=0;I<y.length;I++)d.push(y[I])}let R=new $a(o,void 0,d);return Bn(R,r),R})}createNodeMesh(n){let t=this.json,i=this,r=t.nodes[n];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(o){let a=i._getNodeRef(i.meshCache,r.mesh,o);return r.weights!==void 0&&a.traverse(function(s){if(s.isMesh)for(let c=0,l=r.weights.length;c<l;c++)s.morphTargetInfluences[c]=r.weights[c]}),a})}loadNode(n){let t=this.json,i=this,r=t.nodes[n],o=i._loadNodeShallow(n),a=[],s=r.children||[];for(let l=0,v=s.length;l<v;l++)a.push(i.getDependency("node",s[l]));let c=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([o,Promise.all(a),c]).then(function(l){let v=l[0],h=l[1],u=l[2];u!==null&&v.traverse(function(f){f.isSkinnedMesh&&f.bind(u,h_)});for(let f=0,m=h.length;f<m;f++)v.add(h[f]);if(v.userData.pivot!==void 0&&h.length>0){let f=v.userData.pivot,m=h[0];v.pivot=new se().fromArray(f),v.position.x-=f[0],v.position.y-=f[1],v.position.z-=f[2],m.position.set(0,0,0),delete v.userData.pivot}return v})}_loadNodeShallow(n){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];let o=t.nodes[n],a=o.name?r.createUniqueName(o.name):"",s=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(n)});return c&&s.push(c),o.camera!==void 0&&s.push(r.getDependency("camera",o.camera).then(function(l){return r._getNodeRef(r.cameraCache,o.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(n)}).forEach(function(l){s.push(l)}),this.nodeCache[n]=Promise.all(s).then(function(l){let v;if(o.isBone===!0?v=new Na:l.length>1?v=new tn:l.length===1?v=l[0]:v=new qr,v!==l[0])for(let h=0,u=l.length;h<u;h++)v.add(l[h]);if(o.name&&(v.userData.name=o.name,v.name=a),Bn(v,o),o.extensions&&bi(i,v,o),o.matrix!==void 0){let h=new ln;h.fromArray(o.matrix),v.applyMatrix4(h)}else o.translation!==void 0&&v.position.fromArray(o.translation),o.rotation!==void 0&&v.quaternion.fromArray(o.rotation),o.scale!==void 0&&v.scale.fromArray(o.scale);if(!r.associations.has(v))r.associations.set(v,{});else if(o.mesh!==void 0&&r.meshCache.refs[o.mesh]>1){let h=r.associations.get(v);r.associations.set(v,{...h})}return r.associations.get(v).nodes=n,v}),this.nodeCache[n]}loadScene(n){let t=this.extensions,i=this.json.scenes[n],r=this,o=new tn;i.name&&(o.name=r.createUniqueName(i.name)),Bn(o,i),i.extensions&&bi(t,o,i);let a=i.nodes||[],s=[];for(let c=0,l=a.length;c<l;c++)s.push(r.getDependency("node",a[c]));return Promise.all(s).then(function(c){for(let v=0,h=c.length;v<h;v++){let u=c[v];u.parent!==null?o.add(fu(u)):o.add(u)}let l=v=>{let h=new Map;for(let[u,f]of r.associations)(u instanceof or||u instanceof zn)&&h.set(u,f);return v.traverse(u=>{let f=r.associations.get(u);f!=null&&h.set(u,f)}),h};return r.associations=l(o),o})}_createAnimationTracks(n,t,i,r,o){let a=[],s=n.name?n.name:n.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}ni[o.path]===ni.weights?(l(n),n.isGroup&&n.children.forEach(l)):c.push(s);let v;switch(ni[o.path]){case ni.weights:v=Qr;break;case ni.rotation:v=Jr;break;case ni.translation:case ni.scale:v=eo;break;default:switch(i.itemSize){case 1:v=Qr;break;case 2:case 3:default:v=eo;break}break}let h=r.interpolation!==void 0?c_[r.interpolation]:kr,u=this._getArrayFromAccessor(i);for(let f=0,m=c.length;f<m;f++){let b=new v(c[f]+"."+ni[o.path],t.array,u,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){let i=ic(t.constructor),r=new Float32Array(t.length);for(let o=0,a=t.length;o<a;o++)r[o]=t[o]*i;t=r}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){let r=this instanceof Jr?tc:_o;return new r(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function m_(e,n,t){let i=n.attributes,r=new Dn;if(i.POSITION!==void 0){let s=t.json.accessors[i.POSITION],c=s.min,l=s.max;if(c!==void 0&&l!==void 0){if(r.set(new se(c[0],c[1],c[2]),new se(l[0],l[1],l[2])),s.normalized){let v=ic(Xi[s.componentType]);r.min.multiplyScalar(v),r.max.multiplyScalar(v)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let o=n.targets;if(o!==void 0){let s=new se,c=new se;for(let l=0,v=o.length;l<v;l++){let h=o[l];if(h.POSITION!==void 0){let u=t.json.accessors[h.POSITION],f=u.min,m=u.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),u.normalized){let b=ic(Xi[u.componentType]);c.multiplyScalar(b)}s.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(s)}e.boundingBox=r;let a=new rr;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,e.boundingSphere=a}function mu(e,n,t){let i=n.attributes,r=[];function o(a,s){return t.getDependency("accessor",a).then(function(c){e.setAttribute(s,c)})}for(let a in i){let s=nc[a]||a.toLowerCase();s in e.attributes||r.push(o(i[a],s))}if(n.indices!==void 0&&!e.index){let a=t.getDependency("accessor",n.indices).then(function(s){e.setIndex(s)});r.push(a)}return st.workingColorSpace!==yt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Bn(e,n),m_(e,n,t),Promise.all(r).then(function(){return n.targets!==void 0?f_(e,n.targets,t):e})}var vo=class extends Qa{constructor(n){super(n),this.type=_t}parse(n){let a=function(g,S){switch(g){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(S||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(S||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(S||""))}},h=function(g,S,y){S=S||1024;let P=g.pos,D=-1,L=0,G="",k=String.fromCharCode.apply(null,new Uint16Array(g.subarray(P,P+128)));for(;0>(D=k.indexOf(`
`))&&L<S&&P<g.byteLength;)G+=k,L+=k.length,P+=128,k=String.fromCharCode.apply(null,new Uint16Array(g.subarray(P,P+128)));return-1<D?(y!==!1&&(g.pos+=L+D+1),G+k.slice(0,D)):!1},u=function(g){let S=/^#\?(\S+)/,y=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*FORMAT=(\S+)\s*$/,D=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,L={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},G,k;for((g.pos>=g.byteLength||!(G=h(g)))&&a(1,"no header found"),(k=G.match(S))||a(3,"bad initial token"),L.valid|=1,L.programtype=k[1],L.string+=G+`
`;G=h(g),G!==!1;){if(L.string+=G+`
`,G.charAt(0)==="#"){L.comments+=G+`
`;continue}if((k=G.match(y))&&(L.gamma=parseFloat(k[1])),(k=G.match(I))&&(L.exposure=parseFloat(k[1])),(k=G.match(P))&&(L.valid|=2,L.format=k[1]),(k=G.match(D))&&(L.valid|=4,L.height=parseInt(k[1],10),L.width=parseInt(k[2],10)),L.valid&2&&L.valid&4)break}return L.valid&2||a(3,"missing format specifier"),L.valid&4||a(3,"missing image size specifier"),L},f=function(g,S,y){let I=S;if(I<8||I>32767||g[0]!==2||g[1]!==2||g[2]&128)return new Uint8Array(g);I!==(g[2]<<8|g[3])&&a(3,"wrong scanline width");let P=new Uint8Array(4*S*y);P.length||a(4,"unable to allocate buffer space");let D=0,L=0,G=4*I,k=new Uint8Array(4),Z=new Uint8Array(G),H=y;for(;H>0&&L<g.byteLength;){L+4>g.byteLength&&a(1),k[0]=g[L++],k[1]=g[L++],k[2]=g[L++],k[3]=g[L++],(k[0]!=2||k[1]!=2||(k[2]<<8|k[3])!=I)&&a(3,"bad rgbe scanline format");let q=0,z;for(;q<G&&L<g.byteLength;){z=g[L++];let j=z>128;if(j&&(z-=128),(z===0||q+z>G)&&a(3,"bad scanline data"),j){let Q=g[L++];for(let Me=0;Me<z;Me++)Z[q++]=Q}else Z.set(g.subarray(L,L+z),q),q+=z,L+=z}let te=I;for(let j=0;j<te;j++){let Q=0;P[D]=Z[j+Q],Q+=I,P[D+1]=Z[j+Q],Q+=I,P[D+2]=Z[j+Q],Q+=I,P[D+3]=Z[j+Q],D+=4}H--}return P},m=function(g,S,y,I){let P=g[S+3],D=Math.pow(2,P-128)/255;y[I+0]=g[S+0]*D,y[I+1]=g[S+1]*D,y[I+2]=g[S+2]*D,y[I+3]=1},b=function(g,S,y,I){let P=g[S+3],D=Math.pow(2,P-128)/255;y[I+0]=ei.toHalfFloat(Math.min(g[S+0]*D,65504)),y[I+1]=ei.toHalfFloat(Math.min(g[S+1]*D,65504)),y[I+2]=ei.toHalfFloat(Math.min(g[S+2]*D,65504)),y[I+3]=ei.toHalfFloat(1)},p=new Uint8Array(n);p.pos=0;let d=u(p),R=d.width,A=d.height,E=f(p.subarray(p.pos),R,A),x,M,w;switch(this.type){case cn:w=E.length/4;let g=new Float32Array(w*4);for(let y=0;y<w;y++)m(E,y*4,g,y*4);x=g,M=cn;break;case _t:w=E.length/4;let S=new Uint16Array(w*4);for(let y=0;y<w;y++)b(E,y*4,S,y*4);x=S,M=_t;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:R,height:A,data:x,header:d.string,gamma:d.gamma,exposure:d.exposure,type:M,colorSpace:yt,minFilter:it,magFilter:it,generateMipmaps:!1,flipY:!0}}setDataType(n){return this.type=n,this}};var Er=e=>typeof e=="number"&&Number.isFinite(e)&&e>0,g_=e=>Object.values(e).filter(n=>n?.isTexture),Sr=e=>{if(e?.aborted)throw new DOMException("Carregamento dos móveis cancelado.","AbortError")},So=async e=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",e))].map(n=>n.toString(16).padStart(2,"0")).join("");function __(e){if(!Array.isArray(e)||e.length!==2)throw Error("Repetição UV inválida.");let n=e.map(t=>typeof t=="number"||typeof t=="string"&&t.trim()?Number(t):NaN);if(!n.every(Number.isFinite))throw Error("Repetição UV inválida.");return n}function _u(e,n,t="glb"){if(typeof e!="string"||!/^[a-zA-Z0-9._/-]+\.(?:glb|hdr|bin\.gz)$/i.test(e)||!e.toLowerCase().endsWith(`.${t}`)||e.startsWith("/")||e.split("/").includes(".."))throw Error("Caminho de recurso detalhado inválido.");return new URL(e.startsWith("interiores/melhorias/")?e.slice(21):e,n)}function v_(e,n=[]){let t=new DataView(e);if(e.byteLength<20||t.getUint32(0,!0)!==1179937895||t.getUint32(4,!0)!==2||t.getUint32(8,!0)!==e.byteLength||t.getUint32(16,!0)!==1313821514)throw Error("Modelo detalhado não é um GLB2 válido.");let i=t.getUint32(12,!0);if(i>e.byteLength-20)throw Error("Cabeçalho do modelo detalhado incompleto.");let r=JSON.parse(new TextDecoder().decode(new Uint8Array(e,20,i)));for(let a of r.buffers||[])if(a.uri&&!a.uri.startsWith("data:"))throw Error("Buffer externo não autorizado.");let o=new Set(n.map(a=>au(a.sha256)));for(let a of r.images||[])if(a.uri&&!a.uri.startsWith("data:")&&!o.has(a.uri))throw Error("O modelo detalhado precisa conter suas próprias texturas.");return r}async function S_(e,n,t,i){if(!e.parser?.associations)return;let r=28+new DataView(n).getUint32(12,!0),o=await Promise.all((t.images||[]).map(async s=>{let c=s.uri?.match(/^texturas\/([a-f0-9]{64})$/)?.[1];if(c)return c;let l=t.bufferViews?.[s.bufferView];return!l||l.buffer!==0?null:So(n.slice(r+(l.byteOffset||0),r+(l.byteOffset||0)+l.byteLength))})),a=new Set;e.scene.traverse(s=>{if(s.isMesh)for(let c of[s.material].flat())a.add(c)});for(let s of a)for(let[c,l]of Object.entries(s)){if(!l?.isTexture)continue;let v=e.parser.associations.get(l)?.textures,h=o[t.textures?.[v]?.source];if(!h)continue;let u=JSON.stringify([h,...["mapping","channel","wrapS","wrapT","wrapR","magFilter","minFilter","anisotropy","format","type","internalFormat","generateMipmaps","flipY","premultiplyAlpha","unpackAlignment","colorSpace","compareFunction","matrixAutoUpdate"].map(f=>l[f]),l.offset.toArray(),l.repeat.toArray(),l.center.toArray(),l.rotation,l.matrix.toArray()]);i.has(u)?s[c]=i.get(u):i.set(u,l)}}function E_(e,n,t){let i=[],r=0;e.traverse(o=>{if(o.isLight||o.isCamera){i.push(o);return}if(o.isMesh){if(o.isSkinnedMesh)throw Error("Móvel articulado não pertence à biblioteca estática.");r++,n(o.geometry);for(let a of Array.isArray(o.material)?o.material:[o.material]){n(a),a.lightMap=null;for(let s of g_(a))n(s),s.image?.close&&t(s.image)}}});for(let o of i)o.removeFromParent();if(!r)throw Error("O modelo detalhado não contém malhas.");return r}function vu(e,n,t,{own:i=o=>o,asset:r={}}={}){if(!["w","h","d"].every(u=>Er(t[u])))throw Error("Medidas do móvel detalhado inválidas.");let o=e.clone(!0),a=new Map;o.traverse(u=>{if(!u.isMesh)return;let f=m=>(a.has(m)||a.set(m,i(m.clone())),a.get(m));u.material=Array.isArray(u.material)?u.material.map(f):f(u.material),u.castShadow=u.receiveShadow=!0,u.userData.furnitureId=n.id}),o.updateMatrixWorld(!0);let s=new Dn().setFromObject(o),c=s.getSize(new se);if(![c.x,c.y,c.z].every(Er))throw Error("Volume do móvel detalhado inválido.");let l=s.getCenter(new se);o.position.sub(new se(l.x,s.min.y,l.z));let v=new tn;v.add(o),v.scale.set(t.w/c.x,t.h/(r.fitHeightReference||c.y),t.d/c.z);let h=new tn;return h.name=n.name||r.id||"Móvel detalhado",h.add(v),h.position.set(n.position[0],n.baseY??.03,n.position[1]),h.rotation.y=(n.rotation||0)*Math.PI/2,h.userData.livImprovementAsset=r.id,h.userData.furnitureId=n.id,h.userData.livSharedGeometry=!0,h}async function Su({base:e,signal:n,typology:t=null,items:i=null,own:r=v=>v,onBitmap:o=()=>{},onStatus:a=()=>{},fetchImpl:s=globalThis.fetch,parseGLB:c,includeDecorations:l=!1}={}){let v=new URL("interiores/melhorias/catalogo.json",e),h={status:"loading",assets:0,loaded:0,assetIds:[],sourceBlendSHA256:null,revision:null,replaced:0,decorations:0,finishes:0,environment:null,environmentExposureEV:null,background:null,reflectionEnvironments:{},reflectionEnvironmentIntensity:1,errors:[],warnings:[]},u=()=>a(structuredClone(h));u();let f=new Map,m=new Map,b=[],p=new Map,d=new Map,R=new Map,A=new Set,E=new mo,x,M=null,w=null,g=t||"canto",S=null,y=(H,q)=>Cs(H,q,g),I=H=>{let q=(x?.assets||[]).filter(z=>y(z,H)&&m.has(z.id));return q.find(z=>z.replaces?.length===1&&z.replaces[0]===H.id)||q[0]};function P(H,q="glb"){let z=_u(H.path,v,q);return H.sha256&&z.searchParams.set("v",H.sha256),z}async function D(H,q="glb"){let z=P(H,q),te=await s(z,{signal:n});if(!te.ok)throw Error(`${H.id||H.path}: HTTP ${te.status}.`);let j=await te.arrayBuffer();if(H.bytes!==void 0&&j.byteLength!==H.bytes)throw Error(`${H.id||H.path}: arquivo incompleto.`);if(H.sha256&&await So(j)!==H.sha256)throw Error(`${H.id||H.path}: arquivo de outra revisão.`);return{bytes:j,url:z}}async function L(H){let q=P(H,"hdr").href;d.has(q)||d.set(q,(async()=>{if(H.prepared&&H.prepared.sourceSHA256!==H.sha256)throw Error("Ambiente preparado não corresponde ao HDR aprovado.");let te=H.prepared||H,{bytes:j}=await D(te,H.prepared?"bin.gz":"hdr"),Q;if(H.prepared){let fe=new Uint8Array(await new Response(new Blob([j]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(fe.length!==te.decodedBytes||await So(fe)!==te.decodedSHA256)throw Error("Ambiente preparado de outra revisão.");Q={...lu(fe),type:_t,colorSpace:yt,minFilter:it,magFilter:it,generateMipmaps:!1,flipY:!0}}else Q=new vo().parse(j);let Me=r(new Hi(Q.data,Q.width,Q.height,bt,Q.type));for(let fe of["colorSpace","minFilter","magFilter","generateMipmaps","flipY"])Me[fe]=Q[fe];return Me.name="Ambiente HDR aprovado do Blender LIV",Me.mapping=$n,Me.needsUpdate=!0,Sr(n),{texture:Me,width:Q.width,height:Q.height,bytes:j.byteLength}})());let z=await d.get(q);if(!H.prepared&&H.bytes!==void 0&&z.bytes!==H.bytes)throw Error(`${H.path}: arquivo incompleto.`);return z}function G(H,q){let z=R.get(q.environment);if(!(!z||!H.isMeshStandardMaterial)&&(H.envMap=z,H.envMapIntensity=h.reflectionEnvironmentIntensity,H.needsUpdate=!0,!A.has(H))){A.add(H);let te=()=>{A.delete(H),H.removeEventListener("dispose",te)};H.addEventListener("dispose",te)}}function k(H,q){q.environment&&H.traverse(z=>{if(z.isMesh)for(let te of Array.isArray(z.material)?z.material:[z.material])G(te,q)})}try{let H=await s(v,{signal:n,cache:"no-cache"});if(!H.ok)throw Error(`Catálogo dos móveis: HTTP ${H.status}.`);if(x=await H.json(),Sr(n),x.schema!=="liv-interior-improvements-v1"||!Array.isArray(x.assets)||!x.assets.length)throw Error("Catálogo de móveis detalhados inválido.");if(h.sourceBlendSHA256=x.sourceBlendSha256||x.sourceBlend?.sha256||null,x.environment?.kind==="local-interior-radiance-probe"){let J=x.environment.sourceExposureEV,ge=x.environment.outputExposureEV||0;Number.isFinite(J)&&Number.isFinite(ge)&&(h.environmentExposureEV=J-ge)}let{delivery:q,...z}=x;h.revision="authorial-v1:"+await So(new TextEncoder().encode(JSON.stringify(z))),x.complete===!1&&h.errors.push({assetId:"catalogo",message:"A exportação dos móveis aprovados ainda está incompleta."}),h.assets=x.assets.length;let te=x.reflectionEnvironments||{};if(typeof te!="object"||Array.isArray(te))throw Error("Mapa de ambientes locais inválido.");let j=new Set;for(let J of x.assets){if(typeof J.id!="string"||j.has(J.id)||!Array.isArray(J.types)||!J.types.every(ge=>typeof ge=="string")||!["w","h","d"].every(ge=>Er(J.dimensions?.[ge]))||J.fitHeightReference!==void 0&&!Er(J.fitHeightReference))throw Error("Identidade ou medidas da biblioteca de móveis inválidas.");_u(J.path,v),j.add(J.id),J.namePattern&&new RegExp(J.namePattern,"i"),J.environment!==void 0&&(typeof J.environment!="string"||!Object.hasOwn(te,J.environment))&&h.errors.push({assetId:J.id,message:"Ambiente local do móvel ausente do catálogo."})}let Q=ru(x,{items:i,typology:g,includeDecorations:l}),Me=su(x,Q,g);Me&&(S=cu({delivery:Me,resource:D,signal:n,onBitmap:o}),E.manager.addHandler(/^texturas\/[a-f0-9]{64}$/,S.handler)),h.assets=Q.length;let fe=new Set(Q.map(J=>J.environment)),oe=Q.map(async J=>{let ge=Me?.models[J.id],le=ge?.model||J,{bytes:Ue,url:ct}=await D(le),Ne=v_(Ue,ge?.images);ge&&await S.prepare(ge.images);let Ve=await(c?c(Ue,ct):E.parseAsync(Ue,new URL(".",ct).href));await S_(Ve,Ue,Ne,f),Sr(n),E_(Ve.scene,r,o),Sr(n);let tt=new Dn().setFromObject(Ve.scene),Ge=tt.getSize(new se);if(J.types.length&&![Ge.x,Ge.y,Ge.z].every(Er))throw Error(`${J.id}: volume vazio.`);m.set(J.id,{asset:J,root:Ve.scene,size:Ge}),h.loaded++,h.assetIds.push(J.id),u()}),O=Q.map(J=>J.id);x.environment&&(O.push("environment"),oe.push((async()=>{let J=await L(x.environment);M=J.texture,h.environment={loaded:!0,path:x.environment.path,width:J.width,height:J.height},u()})())),x.background&&(O.push("background"),oe.push((async()=>{let J=await L(x.background);w=J.texture,h.background={loaded:!0,path:x.background.path,width:J.width,height:J.height},u()})()));for(let[J,ge]of Object.entries(te))i&&!fe.has(J)||(O.push(`reflectionEnvironments.${J}`),oe.push((async()=>{try{let le=await L(ge);R.set(J,le.texture),h.reflectionEnvironments[J]={loaded:!0,path:ge.path,width:le.width,height:le.height},u()}catch(le){throw h.reflectionEnvironments[J]={loaded:!1,path:ge?.path||null,error:String(le.message||le)},u(),le}})()));let K=await Promise.allSettled(oe);Sr(n),K.forEach((J,ge)=>{J.status==="rejected"&&h.errors.push({assetId:O[ge],message:String(J.reason?.message||J.reason)})}),!w&&M&&(w=M,h.background={...h.environment,fallback:!0})}catch(H){if(n?.aborted||H.name==="AbortError")throw H;x=null,h.errors.push({assetId:"catalogo",message:String(H.message||H)})}finally{S?.release()}function Z(){h.status=h.errors.length?h.loaded?"partial":"error":"ready",u()}return Z(),{get environment(){return M},get backgroundEnvironment(){return w},get environmentExposureEV(){return h.environmentExposureEV},get lookRecord(){return x?.look?structuredClone(x.look):null},setEnvironmentIntensity(H){if(!Number.isFinite(H)||H<0)throw new RangeError("Intensidade do ambiente local inválida.");h.reflectionEnvironmentIntensity=H;for(let q of A)q.envMapIntensity=H;return!0},createFurniture(H,q=H){let z=I(H);if(!z)return null;let te=m.get(z.id),j=!!(z.referenceFootprintCanto||z.source?.positionThree),Q=H,Me=q;if(j&&!H.improvementAsset){let oe=z.referenceFootprintCanto||z.dimensions,O=Ue=>q[Ue]/oe[Ue];Me={w:te.size.x*O("w"),h:te.size.y*O("h"),d:te.size.z*O("d")};let J=z.instances?.find(Ue=>Ue.furnitureId===H.id)||((p.get(z.id)||1)===1?z.source:null),ge=J?.positionThree,le=J?.rotationQuarterTurns;Q={...H}}let fe=vu(te.root,Q,Me,{own:r,asset:j?{...z,fitHeightReference:void 0}:z});return k(fe,z),j&&!H.improvementAsset&&(fe.userData.livAuthorialPlacement={dimensions:Me,position:[...Q.position],baseY:fe.position.y,rotation:Q.rotation||0}),fe},replaceFurniture(H,q,z="canto",te=[]){g=z;let j=new Ei;j.far=.6,q.updateMatrixWorld(!0);let Q=(oe,O)=>{let K=O.rotation*Math.PI/2,J=new se(-Math.sin(K),0,-Math.cos(K));j.set(new se(O.position[0],.5,O.position[1]),J);let ge=j.intersectObjects(te,!1)[0],le=ge?O.dimensions.d/2-ge.distance+.002:0;le<=0||le>.1||(O.position=[O.position[0]-J.x*le,O.position[1]-J.z*le],oe.position.x=O.position[0],oe.position.z=O.position[1])},Me=(oe,O)=>{let K=oe.rotation*Math.PI/2,J=new se(Math.sin(K),0,Math.cos(K)),ge=new se(oe.position[0],1,oe.position[1]),le=Ue=>{j.set(ge,Ue),j.far=4;let ct=j.intersectObjects(te,!1)[0];return j.far=.6,ct?.distance??1/0};le(J)<le(J.clone().negate())&&(oe.rotation=oe.originalRotation=(oe.rotation+2)%4,O.rotation.y=oe.rotation*Math.PI/2)};p.clear();for(let oe of H){let O=I(oe);O&&p.set(O.id,(p.get(O.id)||0)+1)}let fe=H.filter(oe=>oe.tipo==="cama");for(let oe of H.filter(O=>O.tipo==="criado")){let O=fe.reduce((K,J)=>{let ge=Math.hypot(J.position[0]-oe.position[0],J.position[1]-oe.position[1]);return ge<(K?.d??1.6)?{bed:J,d:ge}:K},null)?.bed;O&&(oe.rotation=oe.originalRotation=O.originalRotation??O.rotation)}for(let oe of H)try{let O=this.createFurniture(oe);if(!O)continue;let K=O.userData.livAuthorialPlacement;!K&&oe.tipo==="guardaroupa"&&te.length&&Me(oe,O),K&&(Q(O,K),Object.assign(oe,K.dimensions),oe.originalDimensions={...K.dimensions},oe.position=[...K.position],oe.originalPosition=[...K.position],oe.baseY=K.baseY,oe.rotation=oe.originalRotation=K.rotation),q.remove(oe.group),q.add(O),oe.group=O,oe.baseRotation=oe.originalRotation,oe.improvementAsset=O.userData.livImprovementAsset,h.replaced++}catch(O){h.errors.push({assetId:oe.id,message:String(O.message||O)})}return Z(),h.replaced},applyFinishes(H,q){for(let z of x?.materialOverrides||[])try{let te={wall:"m0","tile-floor":"m1","wood-floor":"m2"}[z.target],j=m.get(z.assetId);if(!te||!j||!H[te])throw Error("Acabamento aprovado ausente da biblioteca.");let Q;if(j.root.traverse(O=>{if(O.isMesh)for(let K of Array.isArray(O.material)?O.material:[O.material])K.name===z.materialName&&(Q=K)}),!Q)throw Error(`Material ${z.materialName} ausente do modelo aprovado.`);let Me=z.textureRepeat===void 0?null:__(z.textureRepeat),fe=H[te],oe=r(Q.clone());if(oe.lightMap=null,Me){let O=new Map;for(let[K,J]of Object.entries(oe))if(!(!J?.isTexture||K==="envMap")){if(!O.has(J)){let ge=r(J.clone());ge.repeat.multiply(new at(...Me)),ge.wrapS=ge.wrapT=Ln,ge.updateMatrix(),ge.needsUpdate=!0,O.set(J,ge)}oe[K]=O.get(J)}}G(oe,j.asset),q.traverse(O=>{O.isMesh&&(O.material=Array.isArray(O.material)?O.material.map(K=>K===fe?oe:K):O.material===fe?oe:O.material)}),H[te]=oe,h.finishes++}catch(te){h.errors.push({assetId:z.assetId,message:String(te.message||te)})}return Z(),h.finishes},addDecorations(H,q,z){return h.decorations},getState:()=>({...structuredClone(h),reflectionMaterialCount:A.size})}}function x_(e){if(e?.schema!=="liv-color-look-log3d-v1"||!Number.isInteger(e.edge)||e.edge<2||e.edge>128||e.bytes!==e.edge**3*16||!/^[a-f0-9]{64}$/i.test(e.sha256||"")||!Number.isFinite(e.domainMinEV)||!Number.isFinite(e.domainMaxEV)||e.domainMinEV>=e.domainMaxEV||e.domainMinEV<-32||e.domainMaxEV>32||e.lookupExposureEV!==0||e.sourceDisplayDevice!=="sRGB"||!/little-endian float32 RGBA/i.test(e.encoding||"")||!/red fastest/i.test(e.axisOrder||"")||e.validationPassed===!1)throw Error("Contrato do acabamento de cor inválido.")}async function Eu({renderer:e,base:n,record:t,signal:i,own:r=s=>s,onStatus:o=()=>{},fetchImpl:a=globalThis.fetch}){let s={status:"default",toneMapping:"AgX",sourceLook:t?.sourceLook||null,error:null},c=()=>o({...s});if(!t)return c(),s;try{if(i?.aborted)throw new DOMException("Acabamento de cor cancelado.","AbortError");if(x_(t),typeof t.path!="string"||!/^[a-zA-Z0-9._/-]+\.bin$/.test(t.path)||t.path.startsWith("/")||t.path.split("/").includes(".."))throw Error("Caminho do acabamento de cor inválido.");let l=t.path.startsWith("interiores/melhorias/")?t.path.slice(21):t.path,v=new URL(l,new URL("interiores/melhorias/catalogo.json",n));v.searchParams.set("v",t.sha256);let h=await a(v,{signal:i});if(!h.ok)throw Error(`Acabamento de cor: HTTP ${h.status}.`);let u=await h.arrayBuffer();if(u.byteLength!==t.bytes)throw Error("Arquivo do acabamento de cor incompleto.");let f=[...new Uint8Array(await crypto.subtle.digest("SHA-256",u))].map(M=>M.toString(16).padStart(2,"0")).join("");if(f!==t.sha256.toLowerCase())throw Error("Acabamento de cor de outra revisão.");let m=new DataView(u),b=new Uint16Array(u.byteLength/4);for(let M=0;M<b.length;M++){let w=m.getFloat32(M*4,!0);if(!Number.isFinite(w)||w<0||w>1.00001||M%4===3&&w!==1)throw Error("Dados do acabamento de cor inválidos.");b[M]=ei.toHalfFloat(w)}if(i?.aborted)throw new DOMException("Acabamento de cor cancelado.","AbortError");let p=r(new Jn(b,t.edge,t.edge,t.edge));p.name="LIV · AgX Medium Low Contrast aprovado",p.type=_t,p.format=bt,p.colorSpace=Mn,p.minFilter=p.magFilter=it,p.wrapS=p.wrapT=p.wrapR=Pn,p.generateMipmaps=!1,p.flipY=!1,p.needsUpdate=!0;let d=ql(p),R=t.domainMinEV,A=t.domainMaxEV-R,E=t.edge,x=Xl(([M,w])=>{let g=M.mul(w).max(2**R).log2().sub(R).div(A).clamp(0,1);return d.sample(g.mul((E-1)/E).add(.5/E)).rgb});if(e.installInteriorLook)e.installInteriorLook({texture:p,lo:R,span:A,size:E});else if(e.library.addToneMapping(x,ui),e.library.getToneMappingFunction(ui)!==x)throw Error("Não foi possível registrar o acabamento de cor.");return e.toneMapping=ui,Object.assign(s,{status:"ready",toneMapping:"CustomToneMapping",edge:E,domainEV:[R,t.domainMaxEV],storage:"RGBA16F",output:"linear-sRGB",sha256:f}),c(),s}catch(l){if(i?.aborted||l.name==="AbortError")throw l;return e.toneMapping=di,s.status="fallback",s.error=String(l.message||l),c(),s}}var _n=new URLSearchParams(location.search),Wt=_n.get("tipologia")||"canto",Ai=_n.get("backend")||"auto",Ft=document.querySelector("#interior-canvas"),Co=document.querySelector("#interior-stage"),M_=document.querySelector("#interior-status"),wi=new AbortController,xr=new URL("./",import.meta.url),xo=new Set,xu=new WeakSet,Mo=new Set,Mu=new WeakSet,uc=[],ac=new Set,Cu=new WeakSet,B=window.__livInterior={ready:!1,error:null,backend:null,typology:Wt,mode:_n.get("modo")||"planta3d",disposed:!1,active:_n.get("prewarm")!=="1",lighting:{bakedActive:!1,reason:"carregando"},ownership:{created:0,disposed:0,bitmapsClosed:0}},T_=Pc(),sc=Ai!=="webgpu"&&_n.get("motor")!=="nodes",He,Oe,Ye,wt,ri,Lo,Eo,xt,Nt,$i,Hn,Ie,mn,Gn,rn,Lu,kn=!0,vn=0,ai=0,ht=null,qn=[],Mr=null,oc=!1,An=Promise.resolve(),cc=0,oi=[],It=[],yr=new Map,Sn=[],Tr=[],$t=new Set,Vn=new Set,Ki=null,jt=null,Ri=null,yi=!0,dc=null,si=null,Rr={padrao:80,min:45,max:110},Pu="demo-conecta-tour-largura",Zi=Rr.padrao,qi=null,ii=new Map;try{let e=Number(localStorage.getItem(Pu));e>=Rr.min&&e<=Rr.max&&(Zi=e)}catch{}var br,To,wr,Qt,gn,Xn,Zt,Ut,on=_r(14),Yi=Promise.resolve(),Ar=new Set,bo=()=>Qt.getState().lightingVariant+":"+B.mode;function ci(){kn=!0,Qt?Qt.invalidateShadows():Ri&&(Ri.shadow.needsUpdate=!0)}B.setTimeOfDay=function(e,n=on?.context,t={}){if(B.disposed)return!1;let i;try{i=_r(e,n,{date:t.date??on?.date})}catch(r){return B.timeError=String(r.message||r),!1}if(on=i,B.timeOfDay=structuredClone(i),B.timeError=null,Qt){let{weights:r}=Ao();gn?.setEnvironmentIntensity(Oe.environmentIntensity),Qt.syncPresentation(B.mode),B.ready&&pc(),rn&&(!r||r.stale)&&rn.ensure(i).then(()=>{!B.disposed&&on===i&&Ao()}).catch(o=>{B.disposed||(B.timeLightError=String(o.message||o))})}return!0};function Ao(){kn=!0;let e=rn?.apply(on)||null,n=!!e;return hc(n,n?"luz gravada no Cycles por hora":"horário solar: materiais e sombras dinâmicos"),Qt.apply(on,{sunIrradiance:n?e.sun:null}),jl(n),{weights:e,active:n}}function qe(){if(wi.signal.aborted||B.disposed)throw new DOMException("Interior cancelado.","AbortError")}function pc(){if(!Qt||B.disposed||Ar.has(bo()))return Yi;He.setAnimationLoop(null);let e=Yi=Yi.then(async()=>{for(await An;!B.disposed;){let n=bo();if(Ar.has(n))break;await He.compileAsync(Oe,Ye),qe(),Ar.add(n)}}).catch(n=>{B.disposed||Ci(n)}).finally(()=>{Yi===e&&B.active&&!B.disposed&&He.setAnimationLoop(Po)});return e}function pt(e){return e&&!xo.has(e)&&(xo.add(e),B.ownership.created++),e}function b_(e){let n=pt(sc?Nf(e):new kl(e)),t=n.setAnimationLoop.bind(n);return n.setAnimationLoop=i=>Cu.has(n)?t(i):Promise.resolve(),n}async function A_(e){await e.init(),Cu.add(e)}function Ro(e){if(!e||xu.has(e))return;xu.add(e);let n=Promise.resolve().then(()=>e.dispose?.()).then(()=>{xo.delete(e),B.ownership.disposed++});return ac.add(n),n.then(()=>ac.delete(n),()=>{}),n}function R_(e){Mu.has(e)||(Mu.add(e),e.close(),B.ownership.bitmapsClosed++)}function Et(e,n,t,i){let r=o=>(kn=!0,t(o));e.addEventListener(n,r,i),uc.push(()=>e.removeEventListener(n,r,i))}function nn(e,n="download",t={}){B.disposed||(M_.textContent=e,B.progress={version:(B.progress?.version||0)+1,phase:n,message:e,at:performance.now(),...t})}function Tu(e,n){Xn||(Xn=document.createElement("p"),Xn.id="interior-improvements-warning",Xn.setAttribute("role","status"),Object.assign(Xn.style,{position:"absolute",left:"12px",bottom:"12px",maxWidth:"calc(100% - 24px)",margin:"0",padding:"9px 12px",borderRadius:"6px",background:"#3d2b1ef2",color:"#ffe1b5",fontSize:"12px",zIndex:"20"}),Co.append(Xn)),Xn.textContent=e,Xn.title=n}async function w_(){wr?.dispose(),Qt?.dispose(),Xn?.remove(),Ut?.remove(),ri?.disconnect(),He?.setAnimationLoop(null);for(let e of uc.splice(0))e();for(let e of xo)Ro(e);await Promise.all([...ac]);for(let e of Mo)R_(e);Oe?.clear(),B.authoringScene?.clear(),B.ready=!1,mn=null,yr.clear(),T_()}B.dispose=function(){return Eo||(B.disposed=!0,B.ready=!1,B.active=!1,wi.abort(),$t.clear(),Vn.clear(),Rn(!1),He?.setAnimationLoop(null),ri?.disconnect(),Eo=Promise.resolve(Lo).catch(()=>{}).then(()=>An.catch(()=>{})).then(()=>Yi).then(w_),Eo)};function Ci(e){if(B.disposed||B.error)return;B.graphicsFailure=["backend","compile"].includes(B.progress?.phase)||!!(B.backend&&B.ready),B.error=String(e?.message||e),B.ready=!1,document.querySelector("#interior-error").textContent=B.graphicsFailure?"Este aparelho não conseguiu iniciar os gráficos 3D. Tente novamente em WebGL2 ou abra a planta 2D na página do empreendimento.":B.error,document.querySelector("#failure").hidden=!1,nn("Não foi possível abrir este interior.");let n={error:B.error,backend:B.backend,typology:Wt,mode:B.mode};window.dispatchEvent(new CustomEvent("liv-renderer-error",{detail:n})),B.dispose().catch(t=>{B.disposalError=String(t)}),Ai==="auto"&&B.graphicsFailure&&_n.get("embed")!=="1"&&(wo.searchParams.set("backend",B.backendAttempt==="webgl"?"webgpu":"webgl"),location.replace(wo.href))}var wo=new URL(location.href);wo.searchParams.set("backend","webgl");document.querySelector("#retry-interior").href=wo.href;_n.get("embed")==="1"&&(document.querySelector("#touch-pad").style.right="96px");async function lc(e){return[...new Uint8Array(await crypto.subtle.digest("SHA-256",e))].map(n=>n.toString(16).padStart(2,"0")).join("")}async function y_(e){return new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}async function bn(e,n=!1,t=!1){if(!e||!/^interiores\/(?:shared|canto|meio|canto-espelhado|meio-espelhado)\/[a-zA-Z0-9._/-]+$/.test(e.path)||e.path.split("/").includes("..")||!/^[a-f0-9]{64}$/.test(e.sha256)||!Number.isInteger(e.bytes))throw Error("Identidade de recurso interior inválida.");qe();let i=new URL(e.path,xr);(t||e.path===Ie?.files?.runtimeScene?.path)&&i.searchParams.set("v",e.sha256);let r=await fetch(i,{signal:wi.signal});if(!r.ok)throw Error(`${e.path}: HTTP ${r.status}.`);let o;if(r.body){let a=r.body.getReader(),s=[],c=0;try{for(;;){let{value:v,done:h}=await a.read();if(h)break;if(qe(),c+=v.length,c>e.bytes)throw await a.cancel(),Error(`Tamanho do recurso ${e.path} inválido.`);s.push(v),t||nn("Baixando o interior selecionado…","download",{resource:e.path,loaded:c,total:e.bytes})}}finally{a.releaseLock()}o=new Uint8Array(c);let l=0;for(let v of s)o.set(v,l),l+=v.length}else o=new Uint8Array(await r.arrayBuffer());if(qe(),o.length!==e.bytes||await lc(o)!==e.sha256)throw Error(`Identidade do recurso ${e.path} inválida.`);if(e.compression==="gzip"&&(t||nn("Preparando os recursos do interior…","decode",{resource:e.path}),o=await y_(o),qe(),o.length!==e.decodedBytes||await lc(o)!==e.decodedSHA256))throw Error(`Conteúdo comprimido ${e.path} inválido.`);return qe(),n?JSON.parse(new TextDecoder().decode(o)):o}function C_(e){let n=atob(e),t=new Uint8Array(n.length);for(let i=0;i<n.length;i++)t[i]=n.charCodeAt(i);return t}function L_(e,n){let t=Object.fromEntries(Object.entries(e.materials).filter(([r])=>!Object.hasOwn(n,r))),i={};for(let r of Object.values(t))for(let o of["map","normalMap","roughnessMap","metalnessMap","bumpMap","emissiveMap"]){let a=r[o];if(a){if(!e.textures[a])throw Error("Textura do acabamento adicional ausente.");i[a]=e.textures[a]}}return{materials:t,textures:i}}async function bu(e){let n={};for(let[i,r]of Object.entries(e.textures)){qe();let o=r.preparedPNG||C_(r.data.split(",")[1]);if(await lc(o)!==r.pngSHA256)throw Error(`Textura ${i} alterada.`);let a=await createImageBitmap(new Blob([o],{type:"image/png"}),{imageOrientation:r.flipY?"flipY":"none",premultiplyAlpha:"none",colorSpaceConversion:"none"});if(Mo.add(a),qe(),a.width!==r.width||a.height!==r.height)throw Error(`Dimensões da textura ${i} inválidas.`);let s=pt(new zn(a));s.flipY=!1,s.colorSpace=r.colorSpace,s.wrapS=r.wrapS,s.wrapT=r.wrapT,s.repeat.fromArray(r.repeat),s.offset.fromArray(r.offset),s.center.fromArray(r.center),s.rotation=r.rotation,s.needsUpdate=!0,n[i]=s}let t={};for(let[i,r]of Object.entries(e.materials)){if(!["MeshStandardMaterial","MeshBasicMaterial","MeshPhysicalMaterial"].includes(r.type))throw Error(`Material nativo ${r.type} sem suporte.`);let o={name:r.name,color:new Fe().fromArray(r.color),vertexColors:r.vertexColors,opacity:r.opacity,transparent:r.transparent,alphaTest:r.alphaTest,side:r.side};r.type!=="MeshBasicMaterial"&&Object.assign(o,{roughness:r.roughness,metalness:r.metalness,emissive:new Fe().fromArray(r.emissive),emissiveIntensity:r.emissiveIntensity,normalScale:new at().fromArray(r.normalScale),bumpScale:r.bumpScale,normalMapType:r.normalMapType});for(let a of["map","normalMap","roughnessMap","metalnessMap","bumpMap","emissiveMap"])r[a]&&(o[a]=n[r[a]]);t[i]=pt(new Ct[r.type](o)),i==="m5"&&(t[i].depthWrite=!1),i==="m5"&&(t[i].opacity=.06,t[i].color.setRGB(.97,.99,.99)),i==="m4"&&(t[i].metalness=0,t[i].roughness=.32),r.name==="Acabamento box"&&(Object.assign(t[i],{transparent:!0,opacity:.18,roughness:.05,metalness:0,depthWrite:!1}),t[i].color.setRGB(.02,.025,.025))}return t}var P_=e=>ss(e,pt);function fc(e){e.traverse(n=>{if(n.geometry&&pt(n.geometry),n.material)for(let t of Array.isArray(n.material)?n.material:[n.material])pt(t)})}function I_(e,n){let t=new Map;for(let i of e.objects){if(!i.include)continue;if(i.instance!==null)throw Error("Cena interior instanciada requer mapeamento próprio.");t.has(i.geometry)||t.set(i.geometry,P_(e.geometries[i.geometry]));let r=i.materials.map(a=>n[a]);if(r.some(a=>!a))throw Error("Material da fonte interior ausente.");let o=new $e(t.get(i.geometry),r.length===1?r[0]:r);o.name=i.name,o.matrix.fromArray(i.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.visible=i.visible,o.castShadow=o.receiveShadow=!r.every(a=>a.transparent),i.materials.every(a=>a==="m5")&&(o.renderOrder=3),o.userData.livSlot=i.slot,yr.set(i.slot,o),Oe.add(o),i.name==="forro-original"&&oi.push(o)}}function D_(e,n){let t,i=s=>{let c=new Fe(s);return[Math.round(c.r*255),Math.round(c.g*255),Math.round(c.b*255)]},r=globalThis.FurnitureParam.create({THREE:Ct,getLib:()=>t?.MOVEIS_LIB||{},rgbDe:i}),o=pt(new Un({vertexColors:!0,roughness:.78,metalness:.04,side:Ht}));t=globalThis.FurnitureCatalog.create({THREE:Ct,document:{getElementById:()=>({textContent:JSON.stringify(n)})},rgbDe:i,getMaterial:()=>o,...Object.fromEntries(["geoDeParts","armarioParam","bancadaParam","aereoParam","ripadoParam","rackParam","tvParam","boxParam","maquinaParam","sofaParam"].map(s=>[s,r[s]]))});let a=globalThis.Openings.create({THREE:Ct,ESP:.13,rgbDe:i,matEsq:e.m3,matAlum:e.m4,matVidro:e.m5});return{catalog:t,openings:a,rgb:i}}function U_(e,n){let i=globalThis.HouseMesh.create({THREE:Ct,ESP:.13,rgbAcabamento:n.rgb,triangulateRing:r=>cr.triangulateShape(r.map(o=>new at(...o)),[]),prismaQuad:globalThis.ShellGeometry.prismaQuad,quadDoSeg:globalThis.ShellGeometry.quadDoSeg,cursorDeLuz:()=>null,texturaDeLuz:()=>null,_LUZUE:{},BAKE:{on:!1},bakePrepara:()=>null,matParede:e.m0,matFrio:e.m1,matMadeira:e.m2,geoDasEsquadrias:n.openings.geoDasEsquadrias}).geoDaCasa(xt.house,!0,!0);globalThis.corrigirNormaisCasaLiv(i,null),fc(i),Oe.add(i),i.traverse(r=>{r.name==="forro-original"&&oi.push(r)});for(let r of It){let o=n.catalog.MOVEIS[r.tipo];if(!o)throw Error(`Móvel ${r.tipo} ausente do catálogo nativo.`);let a;if(r.tipo==="tapete"){a=new tn;let s=new Tn(...o.b);s.translate(0,o.b[1]/2,0);let c=new Fe(r.cor??o.cor),l=new Float32Array(s.attributes.position.count*3);for(let v=0;v<l.length;v+=3)l.set(c.toArray(),v);s.setAttribute("color",new At(l,3)),a.add(new $e(s,e.m21))}else a=n.catalog.geoDoMovel(o,r.cor,{w:r.w,d:r.d,h:r.h,estilo:r.estilo});if(!a)throw Error(`Não foi possível construir ${r.name}.`);Du(a,r,e),o.param||a.scale.set(r.w/o.b[0],r.h/o.b[1],r.d/o.b[2]),a.position.set(r.position[0],.03,r.position[1]),a.rotation.y=r.rotation*Math.PI/2,a.traverse(s=>{s.isMesh&&(s.castShadow=!s.material.transparent,s.receiveShadow=!0,s.userData.furnitureId=r.id)}),fc(a),Oe.add(a),r.group=a}}var Au={m6:"gesso-rodateto",m9:"Algodao cru",m12:"Acabamento guardaroupa",m13:"Acabamento criado",m16:"Acabamento mesa",m18:"Tecido LIV",m19:"Acabamento rack",m20:"Acabamento tv",m21:"Tapete LIV",m22:"Acabamento cadeira",m23:"Acabamento fogao",m24:"Acabamento pia",m25:"Acabamento geladeira",m26:"Acabamento vaso",m27:"Acabamento box",m29:"Acabamento maquina"},N_=(e,n)=>e[n]?.name===Au[n]?e[n]:Object.values(e).find(t=>t.name===Au[n])||e[n],Iu=(e,n)=>Object.values(e).filter(t=>t.name===n);function Du(e,n,t){let i={guardaroupa:"m12",criado:"m13",mesa:"m16",cadeira:"m22",rack:"m19",bancada:"m24",pia:"m24",fogao:"m23",geladeira:"m25",vaso:"m26",maquina:"m29",cama:"m9",sofa:"m18",poltrona:"m18",tapete:"m21",box:"m27",tv:"m20",aereo:"m12",ripado:"m12"}[n.tipo]||"m6",r=pt(N_(t,i).clone());r.userData.livVeneer||(r.color.setRGB(1,1,1),r.vertexColors=!0);let o=["cama","sofa","poltrona","tapete"].includes(n.tipo);e.traverse(a=>{if(!a.isMesh)return;let s=a.geometry,c=s.attributes.position,l=s.attributes.normal;if(r.map&&(o||!s.attributes.uv)){let v=new Float32Array(c.count*2),h=o?3:1;for(let u=0;u<c.count;u++){let f=Math.abs(l.getX(u)),m=Math.abs(l.getY(u)),b=Math.abs(l.getZ(u));v[2*u]=(b>=f||m>=f?c.getX(u):c.getZ(u))*h,v[2*u+1]=(m>=f&&m>=b?c.getZ(u):c.getY(u))*h}s.setAttribute("uv",new At(v,2))}a.material=r})}function F_(){for(let e of Ie.furnitureSlots){let n=It[e.index],t=new tn;t.position.set(n.position[0],0,n.position[1]),Oe.add(t);for(let i of e.slots){let r=yr.get(i);if(!r)throw Error("Móvel da fonte congelada perdeu uma parte.");t.attach(r),r.userData.furnitureId=n.id}n.group=t,n.baseRotation=0}}var O_=(e,n)=>rf(e,n,pt);function B_(e){if(Ie.lighting==="time-rgbm"){if(e.sourceSHA256!==Ie.sourceSHA256||e.unitSHA256!==Ie.unitSHA256)throw Error("UV1 interior não corresponde à fonte.")}else if(!Gn.ready||!Gn.geometryApproved||Gn.colorPass!==!1||Gn.sourceSHA256!==Ie.sourceSHA256||Gn.unitSHA256!==Ie.unitSHA256||e.sourceSHA256!==Ie.sourceSHA256||e.unitSHA256!==Ie.unitSHA256||Gn.geometrySHA256!==Ie.files.compact.decodedSHA256||Gn.textureSHA256!==Ie.files.atlas.decodedSHA256)throw Error("Identidade do bake interior não corresponde à unidade.");if(e.schema!=="liv-interior-corners-v1"||e.uvScale!==65535||Gn&&e.objects.length!==Gn.objects)throw Error("Contrato do bake interior inválido.");for(let n of e.objects){let t=mn.objects[n.objectIndex],i=yr.get(n.slot);if(!i||!t?.bake||t.slot!==n.slot||t.instance!==n.instance||t.geometry!==n.geometry)throw Error("Alvo RGBM perdeu identidade.");Sn.push({mesh:i,originalGeometry:i.geometry,originalMaterial:i.material,geometry:O_(mn.geometries[t.geometry],n),material:null})}}function H_(){let e=new Map;for(let n of Sn){let t=(Array.isArray(n.originalMaterial)?n.originalMaterial:[n.originalMaterial]).map(i=>{if(!i.isMeshStandardMaterial)throw Error("RGBM requer um material PBR nativo.");if(!e.has(i)){let r=pt(new as({},null,0,0,rn.irradiance));r.copy(i),e.set(i,r)}return e.get(i)});n.material=t.length===1?t[0]:t}Yl({bake:1,direct:1,ambient:0})}function G_(){let e=new Set([To.m3,...Iu(To,"gesso-rodateto")]),n=new Set(rn.targets);for(let t=Sn.length-1;t>=0;t--){let i=Sn[t],r=[i.originalMaterial].flat();!(n.size>0&&!n.has(i.mesh.name))&&!i.mesh.userData.livCornice&&!r.every(a=>e.has(a)||a.transparent)||(i.mesh.geometry=i.originalGeometry,i.mesh.material=i.originalMaterial,Sn.splice(t,1),B.thinBakes=(B.thinBakes||[]).concat(i.mesh.name))}}function Uu(e=Oe){if(!rn?.probeIrradiance)return;e===Oe&&G_();let n=new Set(Sn.map(i=>i.mesh)),t=new Map;e.traverse(i=>{if(!i.isMesh||n.has(i)||i.userData.livSolarFixture)return;let r=Array.isArray(i.material)?i.material:[i.material];if(r.some(a=>!a.isMeshStandardMaterial||a.isLivRGBMNodeMaterial||a.transparent))return;let o=r.map(a=>{if(!t.has(a)){let s=pt(a.isMeshPhysicalMaterial?new Zl({},rn.probeIrradiance):new as({},null,0,0,rn.probeIrradiance));s.copy(a),t.set(a,s)}return[t.get(a),a]});Tr.push({mesh:i,originalMaterial:i.material,material:Array.isArray(i.material)?o.map(a=>a[0]):o[0][0],pairs:o})})}async function V_(){let e=await fetch(new URL(`interiores/${Wt}/luz-horario/manifest.json?light-manifest=1`,xr),{signal:wi.signal,cache:"no-cache"});if(e.status===404)return null;if(!e.ok)throw Error(`Luz gravada: HTTP ${e.status}.`);let n=await e.json();if(n.schema!=="liv-interior-time-lightmaps-v1"||n.typology!==Wt||n.encoding!=="linear-rgbm2-u8"||n.sourceSHA256!==Ie.sourceSHA256||n.geometrySHA256!==Ie.files.compact.decodedSHA256||!n.keys?.length||!n.night)throw Error("Luz gravada de outra revisão do interior.");return n}function k_(){return It.every(e=>Math.abs(e.position[0]-e.originalPosition[0])<1e-9&&Math.abs(e.position[1]-e.originalPosition[1])<1e-9&&e.rotation===e.originalRotation&&gr(e,e.originalDimensions))}function hc(e,n){e&&!Sn.every(i=>i.material)&&(e=!1);let t=B.lighting.bakedActive!==e;for(let i of Sn)i.mesh.geometry=e?i.geometry:i.originalGeometry,i.mesh.material=e?i.material:i.originalMaterial;for(let i of Tr)if(i.mesh.material=e?i.material:i.originalMaterial,e)for(let[r,o]of i.pairs)r.envMapIntensity=o.envMapIntensity;B.lighting={bakedActive:e,reason:n},t&&ci()}function Cr(e){e.group.position.x=e.position[0],e.group.position.z=e.position[1],e.group.rotation.y=((e.baseRotation??e.originalRotation)+e.rotation-e.originalRotation)*Math.PI/2}function Lr(){Rn(!1);let e=k_();Qt?Ao():hc(!1,e?"iluminação dinâmica":"móveis alterados: iluminação dinâmica");let n=document.querySelector("#furniture-lighting"),t=!e&&!B.lighting.bakedActive;n.hidden=!t,n.textContent=t?"Móveis alterados: iluminação dinâmica.":"",wr?.refresh(),ci()}B.moveFurniture=function(e,n,t){if(!B.ready)return!1;let i=It.find(o=>o.id===e);if(!i||![n,t].every(Number.isFinite))return!1;let r=[i.position[0]+n,i.position[1]+t];return xt.rooms.some(o=>o.poly&&z_(o.poly,...r))?(i.position=r,Cr(i),Lr(),!0):!1};function z_(e,n,t){let i=!1;for(let r=0,o=e.length-1;r<e.length;o=r++){let a=e[r],s=e[o];a[1]>t!=s[1]>t&&n<(s[0]-a[0])*(t-a[1])/(s[1]-a[1])+a[0]&&(i=!i)}return i}B.rotateFurniture=function(e){if(!B.ready)return!1;let n=It.find(t=>t.id===e);return n?(n.rotation=(n.rotation+1)%4,Cr(n),Lr(),!0):!1};function W_(e){let n=new Set;for(let t=Tr.length-1;t>=0;t--){let i=Tr[t],r=i.mesh;for(;r&&r!==e;)r=r.parent;if(r){for(let o of[i.material].flat())n.add(o);i.mesh.material=i.originalMaterial,Tr.splice(t,1)}}e.traverse(t=>{if(t.geometry&&!e.userData.livSharedGeometry&&n.add(t.geometry),t.material)for(let i of[t.material].flat())n.add(i)}),An.catch(()=>{}).then(()=>{for(let t of n)Ro(t)})}function mc(e,n){if(gr(e,n))return!0;let t=gr(n,e.originalDimensions),i=e.originalGroup;if(!t){if(i=br.improvements?.createFurniture(e,n),!i){let o=br.catalog.MOVEIS[e.tipo];if(!o)return!1;i=br.catalog.geoDoMovel(o,e.cor,{...n,estilo:e.estilo});let a=0;if(i.traverse(s=>{s.isMesh&&a++}),!a)return!1;Du(i,e,To),o.param||i.scale.set(n.w/o.b[0],n.h/o.b[1],n.d/o.b[2]),i.position.y=.03}i.traverse(o=>{o.isMesh&&(o.castShadow=![o.material].flat().every(a=>a.transparent),o.receiveShadow=!0,o.userData.furnitureId=e.id)}),fc(i),Uu(i)}if(!i)return!1;hc(!1,"móveis alterados: iluminação dinâmica"),e.originalGroup||(e.originalGroup=e.group,e.originalBaseRotation=e.baseRotation);let r=e.group;return Oe.remove(r),Oe.add(i),e.group=i,e.baseRotation=t?e.originalBaseRotation:e.originalRotation,Object.assign(e,n),Cr(e),r!==e.originalGroup&&W_(r),!0}B.resizeFurniture=function(e,n){if(!B.ready||!ho(n,xt.pd))return!1;let t=It.find(i=>i.id===e);return!t||!mc(t,n)?!1:(Lr(),!0)};B.resetFurniture=function(){if(!B.ready)return!1;for(let e of It)mc(e,e.originalDimensions),e.position=[...e.originalPosition],e.rotation=e.originalRotation,Cr(e);return Lr(),!0};B.finishFurnitureEditing=async function(){if(!B.ready||B.disposed)return!1;He.setAnimationLoop(null);try{return await An,qe(),Oe.updateMatrixWorld(!0),Nt.invalidate(),ci(),await He.compileAsync(Oe,Ye),qe(),await He.renderAsync(Oe,Ye),qe(),B.lighting.updatedAt=Date.now(),!0}finally{B.active&&!B.disposed&&He.setAnimationLoop(Po)}};function X_(){Oe.background=null,Qt=iu({scene:Oe,layout:xt,own:pt,ceiling:oi,environment:gn?.environment,backgroundEnvironment:gn?.backgroundEnvironment,environmentExposureEV:gn?.environmentExposureEV}),Ri=Qt.sun,B.setTimeOfDay(on.hour,on.context,{date:on.date})}function Nu(e,n){let t=wt.enableDamping;wt.enableDamping=!1,wt.update(),wt.target.copy(n),Ye.position.copy(e),wt.update(),wt.enableDamping=t}function ji(){Oe.updateMatrixWorld(!0);let e=new Dn;Oe.traverse(s=>{s.isMesh&&!s.userData.livSolarOccluder&&!s.userData.livCorridor&&e.expandByObject(s)});let n=Ft.getBoundingClientRect(),t=document.querySelector("#interior-controls").getBoundingClientRect(),i=[...document.querySelectorAll("#interior-note")].filter(s=>s.getClientRects().length).map(s=>n.bottom-s.getBoundingClientRect().top),r=Math.max(t.bottom-n.top,...i)+16,o={x:.7*Math.max(.5,1-32/n.width),y:.7*Math.max(.3,1-2*r/n.height)},a=jf(e,Ye.fov,Ye.aspect,o);wt.maxDistance=Math.max(32,a.distance*1.5),Nu(a.position,a.target),B.framing={limits:o,bounds:[e.min.toArray(),e.max.toArray()]}}B.framePlan=function(){return!B.ready||B.mode!=="planta3d"?!1:(yi=!0,Ki=null,ji(),!0)};B.setWallCut=function(e){return!B.ready||B.mode!=="planta3d"||typeof e!="boolean"?!1:(si.setEnabled(e),document.querySelector("#cut-interior").setAttribute("aria-pressed",String(e)),Qt?.syncPresentation(B.mode),ci(),!0)};function yo(e){Oe.updateMatrixWorld(!0);let n=new se(ht[0],1.62,ht[1]),t=new Ei,i=$f(ht,xt,It,e,r=>{let o=new se(...r.point).sub(n),a=o.length();return t.set(n,o.normalize()),t.far=a-.05,!t.intersectObjects(Oe.children,!0).some(s=>{if(s.object.userData.furnitureId&&s.object.userData.furnitureId===r.id)return!1;let c=Array.isArray(s.object.material)?s.object.material:[s.object.material];return s.object.visible&&c.some(l=>!l.transparent||l.opacity>=.7)})});vn=i?.yaw??Nt.direction(ht),ai=i?.pitch??0,B.roomView=i}function gc(){let e=Qn.degToRad(Zi)/2,n=B.mode==="visita"?Math.min(100,Math.max(30,Qn.radToDeg(2*Math.atan(Math.tan(e)/Ye.aspect)))):48;Math.abs(Ye.fov-n)>1e-6&&(Ye.fov=n,Ye.updateProjectionMatrix(),kn=!0)}function Ru(e){Zi=Math.min(Rr.max,Math.max(Rr.min,e)),gc();try{localStorage.setItem(Pu,String(Math.round(Zi)))}catch{}}function Qi(){(Ye.position.x!==ht[0]||Ye.position.y!==1.62||Ye.position.z!==ht[1]||Ye.rotation.x!==ai||Ye.rotation.y!==vn)&&(kn=!0),Ye.position.set(ht[0],1.62,ht[1]),Ye.rotation.order="YXZ",Ye.rotation.set(ai,vn,0)}B.setMode=function(e,{restoreOrbit:n=!1}={}){if(!["planta3d","visita"].includes(e)||!si||B.disposed)return!1;let t=B.mode!==e;B.mode==="planta3d"&&e==="visita"&&(Ki={position:Ye.position.toArray(),target:wt.target.toArray()}),kn=!0,B.mode=e,document.documentElement.dataset.mode=e,wt.enabled=B.active&&e==="planta3d",si.setMode(e),Qt?.syncPresentation(B.mode),gc(),Oe.traverse(i=>{i.userData.livWallTop&&(i.visible=e!=="visita"),i.userData.livCorridor&&(i.visible=e==="visita")}),e==="visita"?wr?.stop():wr?.refresh();for(let i of["frame-interior","cut-interior"])document.querySelector(`#${i}`).hidden=e!=="planta3d";t&&ci(),B.ready&&pc(),$t.clear(),Vn.clear(),Rn(!1),e==="visita"?(ht??=[...$i],Qi()):yi?ji():Ki&&(t||n)?Nu(new se(...Ki.position),new se(...Ki.target)):t&&ji(),document.querySelector("#touch-pad").hidden=e!=="visita",document.querySelector("#interior-tip").textContent=e==="visita"?"Arraste para olhar · WASD ou setas para caminhar · roda ou pinça: zoom":"Arraste para girar · dois dedos ou roda para aproximar";for(let i of["planta3d","visita"])document.querySelector(`#mode-${i}`).setAttribute("aria-pressed",String(e===i));return window.dispatchEvent(new CustomEvent("liv-interior-mode",{detail:{mode:e,typology:Wt}})),!0};function Rn(e){if(qn=[],dc=null,Mr){let n=Mr;Mr=null,n(e)}}B.getRoomRoutes=function(){return Nt?Nt.routes(ht||$i):[]};function q_(){if(!Nt)return;let e=B.getRoomRoutes(),n=document.querySelector("#room-select"),t=n.value;n.replaceChildren(...e.map(i=>{let r=document.createElement("option");return r.value=i.id,r.textContent=i.name+(i.reachable?"":" · passagem bloqueada"),r.disabled=!i.reachable,r})),e.some(i=>i.id===t&&i.reachable)&&(n.value=t),B.rooms=e.map(({id:i,name:r,reachable:o,target:a})=>({id:i,name:r,reachable:o,target:a}))}B.goToRoom=function(e,{instant:n=!1}={}){if(!B.ready)return Promise.resolve(!1);if(B.setMode("visita"),Zt?.doors.some(i=>!i.entrance&&i.target<.5)){for(let i of Zt.doors)i.entrance||Zt.setOpen(i.id,!0,{instant:!0});Nt.invalidate(),ci()}let t=B.getRoomRoutes().find(i=>i.id===e);return t?.reachable?(Rn(!1),n?(ht=[...t.target],yo(e),Qi(),Promise.resolve(!0)):(qn=t.path.slice(1),dc=e,ai=0,new Promise(i=>{Mr=i,qn.length||(yo(e),Qi(),Rn(!0))}))):Promise.resolve(!1)};B.move=function(e,n){if(!B.ready||B.mode!=="visita")return!1;if(typeof e=="object"){let{forward:t=0,right:i=0}=e;n=-Math.cos(vn)*t-Math.sin(vn)*i,e=-Math.sin(vn)*t+Math.cos(vn)*i}return[e,n].every(Number.isFinite)?(Rn(!1),ht=Nt.move(ht,e,n),Qi(),!0):!1};B.navigationDiagnostics=function(){return Nt?{safe:Nt.free(...ht||$i),current:[...ht||$i],radius:Nt.radius,eye:1.62,reachableRooms:B.rooms?.filter(e=>e.reachable).length||0,totalRooms:xt.rooms.length,followingRoute:qn.length>0}:null};function K_(e){if(Zt?.update(e)&&(ci(),Nt.invalidate()),B.mode!=="visita"){wt.update(),wu(null);return}let n=($t.has("w")||$t.has("arrowup")||Vn.has("forward")?1:0)-($t.has("s")||$t.has("arrowdown")||Vn.has("back")?1:0),t=($t.has("d")||$t.has("arrowright")||Vn.has("right")?1:0)-($t.has("a")||$t.has("arrowleft")||Vn.has("left")?1:0);if(n||t){Rn(!1);let i=1.4*e/Math.hypot(n,t);B.move({forward:n*i,right:t*i})}else if(qn.length){let i=1.4*e;for(;qn.length&&i>0;){let r=qn[0],o=r[0]-ht[0],a=r[1]-ht[1],s=Math.hypot(o,a);if(!Nt.segment(ht,r)){Rn(!1);break}s<=i?(ht=[...r],qn.shift(),i-=s):(ht=Nt.move(ht,o/s*i,a/s*i),i=0),s>.02&&(vn=Math.atan2(-o,-a))}!qn.length&&Mr&&(yo(dc),Rn(!0))}Qi(),wu(Zt?.nearest(ht[0],ht[1],vn)||null)}function Y_(e){let n=e.joinery.find(d=>d.entrada);if(!n)return null;let[t,i]=[n.a,n.b],r=Math.abs(t[1]-i[1])<Math.abs(t[0]-i[0]),o=r?1:0,a=t[o],s=Math.sign(a),c=(t[1-o]+i[1-o])/2,l=Math.abs(i[1-o]-t[1-o])+2*.5,v=a+s*.04,h=a+s*1.5,u=-.005,f=2.7,m=[0,f-u,0];m[2*(1-o)]=l,m[2*o]=Math.abs(h-v);let b=new $e(new Tn(...m),new un({color:1842463})),p=[0,(f+u)/2,0];return p[2*(1-o)]=c,p[2*o]=(v+h)/2,b.position.set(...p),b.name="Corredor da entrada",b.castShadow=!0,b.userData.livCorridor=!0,b}function wu(e){if(!Ut){if(!e)return;Ut=document.createElement("button"),Ut.id="door-toggle",Ut.type="button",Object.assign(Ut.style,{position:"absolute",left:"50%",bottom:"16px",transform:"translateX(-50%)",zIndex:"20",padding:"10px 16px",minHeight:"44px",border:"1px solid #ffffff55",borderRadius:"8px",background:"#10191fdd",color:"#f1f5fa",font:"600 13px system-ui,sans-serif",cursor:"pointer"}),Et(Ut,"click",()=>{Ut.dataset.door&&Fu(Ut.dataset.door)}),Co.append(Ut)}if(Ut.hidden=!e,!e)return;let n=`${e.target>.5?"Fechar":"Abrir"} porta${e.room?` · ${e.room}`:""} (E)`;(Ut.dataset.door!==e.id||Ut.textContent!==n)&&(Ut.dataset.door=e.id,Ut.textContent=n)}function Fu(e){Zt?.toggle(e)&&Ft.focus()}B.setDoorOpen=function(e,n,{instant:t=!1}={}){let i=Zt?.doors.find(r=>r.id===e);return!B.ready||!i||i.entrance||typeof n!="boolean"?!1:(Zt.setOpen(e,n,{instant:t}),t&&(Nt.invalidate(),ci()),!0)};function j_(){Et(window,"keydown",i=>{if(!B.active||B.mode!=="visita"||/^(INPUT|SELECT|TEXTAREA)$/.test(i.target.tagName))return;let r=i.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(r)&&(i.preventDefault(),$t.add(r)),r==="e"&&!i.repeat&&Ut?.dataset.door&&!Ut.hidden&&(i.preventDefault(),Fu(Ut.dataset.door))}),Et(window,"keyup",i=>$t.delete(i.key.toLowerCase())),Et(window,"blur",()=>{$t.clear(),Vn.clear(),jt=null});let e=()=>{let[i,r]=[...ii.values()];return Math.hypot(i.x-r.x,i.y-r.y)||1};Et(Ft,"pointerdown",i=>{B.mode==="visita"&&(ii.set(i.pointerId,{x:i.clientX,y:i.clientY}),ii.size===2?(qi={spread:e(),width:Zi},jt=null):qi||(jt={id:i.pointerId,x:i.clientX,y:i.clientY}),Ft.setPointerCapture(i.pointerId),Ft.focus(),Rn(!1))}),Et(Ft,"pointermove",i=>{if(ii.has(i.pointerId)&&ii.set(i.pointerId,{x:i.clientX,y:i.clientY}),qi&&ii.size>=2){Ru(qi.width*qi.spread/e());return}!jt||jt.id!==i.pointerId||B.mode!=="visita"||(vn-=(i.clientX-jt.x)*.004,ai=Math.max(-1.2,Math.min(1.2,ai-(i.clientY-jt.y)*.004)),jt.x=i.clientX,jt.y=i.clientY,Qi())});for(let i of["pointerup","pointercancel"])Et(Ft,i,r=>{ii.delete(r.pointerId),ii.size<2&&(qi=null),jt=null});Et(Ft,"wheel",i=>{B.mode==="visita"&&(i.preventDefault(),Ru(Zi*Math.exp(i.deltaY*.001)))},{passive:!1});for(let i of["forward","back","left","right"]){let r=document.querySelector(`#touch-${i}`);Et(r,"pointerdown",o=>{o.preventDefault(),r.setPointerCapture(o.pointerId),Vn.add(i)});for(let o of["pointerup","pointercancel","lostpointercapture"])Et(r,o,()=>Vn.delete(i))}for(let i of["planta3d","visita"])Et(document.querySelector(`#mode-${i}`),"click",()=>B.setMode(i));Et(document.querySelector("#frame-interior"),"click",()=>B.framePlan()),Et(document.querySelector("#cut-interior"),"click",()=>B.setWallCut(!si.getState().enabled));let n=()=>{yi=!1};wt.addEventListener("start",n),uc.push(()=>wt.removeEventListener("start",n)),Et(document.querySelector("#room-go"),"click",()=>B.goToRoom(document.querySelector("#room-select").value));let t=()=>document.querySelector("#furniture-select").value;for(let[i,r,o]of[["left",-.1,0],["right",.1,0],["forward",0,-.1],["back",0,.1]])Et(document.querySelector(`#furniture-${i}`),"click",()=>B.moveFurniture(t(),r,o));Et(document.querySelector("#furniture-rotate"),"click",()=>B.rotateFurniture(t())),Et(document.querySelector("#furniture-reset"),"click",()=>B.resetFurniture()),Et(document.querySelector("#capture-interior"),"click",()=>B.capture().then(i=>{let r=document.createElement("a");r.href=i,r.download=`liv-${Wt}-${B.mode}.png`,r.click()}).catch(Ci)),Et(window,"pagehide",()=>B.dispose().catch(()=>{}))}function $_(){let e=0,n=0,t=0;return Oe?.traverse(i=>{i.isMesh&&(e++,n+=i.geometry.attributes.position?.count||0,t+=(i.geometry.index?.count||i.geometry.attributes.position?.count||0)/3)}),{objects:e,vertices:n,triangles:t}}B.getState=function(){return{version:1,typology:Wt,mode:B.mode,backend:B.backend,ready:B.ready,error:B.error,disposed:B.disposed,active:B.active,unitSHA256:Ie?.unitSHA256,sourceSHA256:Ie?.sourceSHA256,geometry:$_(),camera:Ye?{position:Ye.position.toArray(),target:wt.target.toArray(),yaw:vn,pitch:ai,autoFrame:yi}:null,framing:B.framing||null,roomView:B.roomView||null,presentation:si?.getState()||null,wallTopRepair:B.wallTopRepair||null,cornice:B.cornice||null,ceiling:{visible:oi.length>0&&oi.every(e=>e.visible),count:oi.length},rooms:B.rooms||[],furniture:It.map(e=>({id:e.id,name:e.name,improvementAsset:e.improvementAsset||null,position:[...e.position],rotation:e.rotation,...mr(e),originalDimensions:{...e.originalDimensions},originalPosition:[...e.originalPosition],originalRotation:e.originalRotation,modified:Math.abs(e.position[0]-e.originalPosition[0])>1e-9||Math.abs(e.position[1]-e.originalPosition[1])>1e-9||e.rotation!==e.originalRotation||!gr(e,e.originalDimensions)})),improvements:gn?.getState()||B.improvements||null,doors:Zt?.getState()||null,look:B.look||null,lighting:{...B.lighting,solar:Qt?.getState()||null,timeLight:rn?.getState()||null,timeLightError:B.timeLightError||null},timeOfDay:structuredClone(on),shadows:Ri?{autoUpdate:Ri.shadow.autoUpdate,needsUpdate:Ri.shadow.needsUpdate,mapSize:Ri.shadow.mapSize.toArray()}:null,navigation:B.navigationDiagnostics(),renderer:{calls:He?.info.render.drawCalls??He?.info.render.calls??0,framePasses:He?.info.render.frameCalls??He?.info.render.calls??0,totalPasses:He?.info.render.calls||0,triangles:He?.info.render.triangles||0,geometries:He?.info.memory.geometries||0,textures:He?.info.memory.textures||0},ownership:{...B.ownership}}};B.restoreState=function(e){if(!B.ready||e?.typology!==Wt||e.unitSHA256!==Ie.unitSHA256||e.sourceSHA256!==Ie.sourceSHA256)return!1;let n;if(e.timeOfDay)try{n=_r(e.timeOfDay.hour,e.timeOfDay.context,{date:e.timeOfDay.date})}catch{return!1}let t=gn?.getState().revision,i=(e.furniture||[]).filter(r=>!(t&&e.improvements?.revision!==t&&r.modified===!1&&It.find(o=>o.id===r.id)?.improvementAsset));for(let r of i)if(!It.find(a=>a.id===r.id)||!Array.isArray(r.position)||r.position.length!==2||!r.position.every(Number.isFinite)||!Number.isInteger(r.rotation)||r.rotation<0||r.rotation>3||["w","h","d"].some(a=>a in r)&&!ho(r,xt.pd))return!1;for(let r of i){let o=It.find(a=>a.id===r.id);if("w"in r&&!mc(o,mr(r)))return!1;o.position=[...r.position],o.rotation=r.rotation,Cr(o)}i.length&&Lr();for(let r of e.doors?.doors||[])r.entrance||Zt?.setOpen(r.id,r.open,{instant:!0});if(e.doors&&Nt.invalidate(),n&&B.setTimeOfDay(n.hour,n.context,{date:n.date}),typeof e.presentation?.enabled=="boolean"&&(si.setEnabled(e.presentation.enabled),document.querySelector("#cut-interior").setAttribute("aria-pressed",String(e.presentation.enabled))),e.camera){let r=e.camera.position;Array.isArray(r)&&r.length===3&&r.every(Number.isFinite)&&(e.mode==="visita"&&Nt.free(r[0],r[2])?(ht=[r[0],r[2]],vn=Number.isFinite(e.camera.yaw)?e.camera.yaw:0,ai=Math.max(-1.2,Math.min(1.2,e.camera.pitch||0))):e.mode==="planta3d"&&Array.isArray(e.camera.target)&&e.camera.target.length===3&&e.camera.target.every(Number.isFinite)&&(Ki={position:r,target:e.camera.target},yi=e.camera.autoFrame===!0))}return B.setMode(e.mode,{restoreOrbit:!0})};B.capture=async function(){if(!B.ready||B.disposed)throw Error("Interior indisponível para captura.");return await Yi,await An,qe(),await He.renderAsync(Oe,Ye),qe(),Ft.toDataURL("image/png")};function Po(e){if(B.disposed||!B.active||oc)return;let n=Math.min(.05,Math.max(0,(e-cc)/1e3||0));cc=e,K_(n),kn&&(kn=!1,oc=!0,An=He.renderAsync(Oe,Ye).catch(Ci).finally(()=>{oc=!1}))}B.setActive=async function(e){return typeof e!="boolean"||!B.ready||B.disposed?!1:B.active===e?!0:(B.active=e,$t.clear(),Vn.clear(),Rn(!1),jt&&Ft.hasPointerCapture(jt.id)&&Ft.releasePointerCapture(jt.id),jt=null,wt.enabled=e&&B.mode==="planta3d",e?(await An,!B.active||B.disposed||(await pc(),!B.active||B.disposed)||(ri.observe(Co),Lu(),cc=0,An=He.renderAsync(Oe,Ye).catch(Ci),await An,!B.active||B.disposed)?!1:(await He.setAnimationLoop(Po),!0)):(He.setAnimationLoop(null),ri.disconnect(),await An,!0))};async function yu(){if(!Ie.files.runtimeScene)return bn(Ie.files.source,!0);let e=await bn(Ie.files.runtimeScene);return qe(),af(e,{sourceSHA:Ie.sourceSHA256,compactSHA:Ie.files.compact.decodedSHA256})}async function Z_(){if(!["canto","meio","canto-espelhado","meio-espelhado"].includes(Wt)||!["auto","webgpu","webgl"].includes(Ai)||!["planta3d","visita"].includes(B.mode))throw Error("Parâmetros do interior inválidos.");on=_r(_n.get("hora")??14,_n.has("contexto")?JSON.parse(_n.get("contexto")):void 0,{date:_n.get("data")??void 0}),B.timeOfDay=structuredClone(on),nn("Preparando os gráficos…","backend");let e=null;if(!sc&&Ai!=="webgl"&&navigator.gpu)try{e=await navigator.gpu.requestAdapter({powerPreference:"high-performance"})}catch(S){B.adapterError=String(S)}if(qe(),Ai==="webgpu"&&!e)throw Error("WebGPU não está disponível neste dispositivo.");let n={canvas:Ft,alpha:!0,antialias:!0,forceWebGL:sc||Ai==="webgl"||!e};if(B.backendAttempt=n.forceWebGL?"webgl":"webgpu",He=b_(n),He.setClearAlpha(0),B.renderer=He,await A_(He),qe(),Kl(!!He.isClassicInteriorRenderer),B.backend=He.backend.isWebGPUBackend?"webgpu":"webgl",Ai==="webgpu"&&B.backend!=="webgpu")throw Error("O backend WebGPU exigido não foi ativado.");He.onError=S=>Ci(S),He.onDeviceLost=S=>Ci(Error(`Dispositivo gráfico perdido: ${S?.message||S?.reason||"desconhecido"}`)),He.setPixelRatio(Math.min(devicePixelRatio||1,2)),He.toneMapping=di,He.toneMappingExposure=1,He.shadowMap.enabled=!0,He.shadowMap.type=fi,nn("Baixando o interior selecionado…");let t=await fetch(new URL("interiores/catalogo.json",xr),{signal:wi.signal});if(!t.ok)throw Error(`Catálogo interior: HTTP ${t.status}.`);if(Hn=await t.json(),qe(),Hn.schema!=="liv-interior-catalog-v1"||!Hn.tipologias?.[Wt])throw Error("Tipologia interior ausente do catálogo.");Ie=Hn.tipologias[Wt];let i=await bn(Hn.shared.runtime);qe();let r=URL.createObjectURL(new Blob([i],{type:"text/javascript"}));try{await import(r)}finally{URL.revokeObjectURL(r)}qe();let o=Ie.geometryKind==="frozen-source"&&Ie.materialsOrigin==="source",[a,s,c]=await Promise.all([bn(Ie.files.unit,!0),o?yu():bn(Hn.shared.materials,!0),bn(Hn.shared.furniture,!0)]);if(qe(),Ie.unitSHA256!==Ie.files.unit.sha256||a.id!==Ie.unitId)throw Error("Unidade não pertence à tipologia selecionada.");xt=kf(a),Oe=new ir,Ye=new Wn(48,1,.02,100),B.scene=Oe,B.camera=Ye,wt=pt(new Wl(Ye,Ft)),Et(wt,"change",()=>{kn=!0}),wt.enableDamping=!1,wt.maxPolarAngle=Math.PI*.48,wt.minDistance=3,wt.maxDistance=32;let l=await bu(s);qe(),await Yf(Iu(l,"Acabamento guardaroupa"),{load:S=>bn(S,!1,!0),own:pt,onBitmap:S=>Mo.add(S)}),qe();for(let[S,y]of a.planta.moveis.entries()){let I=[y.p[0]-xt.center[0],y.p[1]-xt.center[1]];It.push({...y,id:`movel-${S}`,name:y.nome||y.tipo,position:I,originalPosition:[...I],rotation:y.rot||0,originalRotation:y.rot||0,originalDimensions:mr(y)})}let v=D_(l,c);if(br=v,To=l,B.ceilingHeight=xt.pd,Ie.geometryKind==="frozen-source"){if([mn,Gn]=await Promise.all([o?Promise.resolve(s):yu(),Ie.files.light?bn(Ie.files.light,!0):null]),qe(),mn.schema!=="liv-interior-scene-v1"||mn.unitSHA256!==Ie.unitSHA256||Ie.files.source.decodedSHA256!==Ie.sourceSHA256)throw Error("Fonte congelada não corresponde à unidade.");Ie.materialsOrigin==="shared-with-additions"&&Object.assign(l,await bu(L_(mn,l))),I_(mn,l),F_();for(let I of v.openings.geoDasEsquadrias(xt.house))pt(I.geometry),Ro(I.geometry);let[S,y]=await Promise.all([mn.preparedBake?Promise.resolve(mn.preparedBake):bn(Ie.files.compact,!0),V_().catch(I=>(B.timeLightError=String(I.message||I),null))]);qe(),B_(S),y&&(rn=Bf({manifest:y,own:pt,load:I=>bn(I,!1,!0),release:I=>An.catch(()=>{}).then(()=>Ro(I))}))}else if(Ie.geometryKind==="native-factories"){let S=await bn(Ie.files.recipe,!0);if(qe(),S.unitSHA256!==Ie.unitSHA256||Ie.files.recipe.sha256!==Ie.sourceSHA256||S.runtimeSHA256!==Hn.shared.runtime.sha256||S.materialsSHA256!==Hn.shared.materials.sha256||S.furnitureSHA256!==Hn.shared.furniture.sha256||S.lighting!=="dynamic")throw Error("Receita da planta de meio inválida.");U_(l,v),B.lighting={bakedActive:!1,reason:"cena autoral dinâmica da planta de meio"}}else throw Error("Formato de geometria interior desconhecido.");nn("Carregando os móveis e acabamentos aprovados…","melhorias"),gn=await Su({base:xr,signal:wi.signal,typology:Wt,items:It,own:pt,onBitmap:S=>Mo.add(S),onStatus:S=>{B.improvements=S,S.status==="loading"&&nn("Carregando os móveis e acabamentos aprovados…","melhorias",{loaded:S.loaded,total:S.assets}),S.errors.length&&Tu("Parte dos móveis, acabamentos ou ambiente aprovado não carregou. Reabra a planta para tentar novamente.",S.errors.map(y=>`${y.assetId}: ${y.message}`).join(`
`))}}),qe(),nn("Preparando o acabamento de cor aprovado…","look"),B.look=await Eu({renderer:He,base:xr,record:gn.lookRecord,signal:wi.signal,own:pt,onStatus:S=>{S.status==="fallback"&&Tu("O acabamento de cor aprovado não carregou. Usando AgX padrão.",S.error)}}),qe(),br.improvements=gn;let h=[];Oe.traverse(S=>{S.isMesh&&l.m0&&[S.material].flat().includes(l.m0)&&h.push(S)});let u=Wt.replace(/-espelhado$/,"");gn.replaceFurniture(It,Oe,u,h),gn.applyFinishes(l,Oe),gn.addDecorations(It,Oe,u);for(let S of Sn)S.originalMaterial=S.mesh.material;if(rn&&(H_(),nn("Baixando a luz gravada do horário…","luz"),await rn.ensure(on).catch(S=>{B.timeLightError=String(S.message||S)}),qe()),B.cornice=tu({scene:Oe,layout:xt,own:pt,baked:Sn}).metrics,Ie.geometryKind==="native-factories"&&(B.authoringScene=Oe.clone()),qe(),!oi.length)throw Error("O interior perdeu o forro para o Tour.");Ie.geometryKind==="frozen-source"&&Ie.lighting!=="time-rgbm"&&(B.wallTopRepair=Qf({scene:Oe,typology:Wt,sourceSHA256:Ie.sourceSHA256,baked:Sn,wallMaterial:l.m0,color:xt.unit.cores?.parede||"#eee7d9",own:pt}));let f=S=>{let y=[];return Oe.traverse(I=>{I.isMesh&&!I.userData.furnitureId&&I.material===S&&y.push(I)}),y};Zt=qf({scene:Oe,layout:xt,paint:f(l.m3),alu:f(l.m4),doorColor:new Fe(xt.unit.cores?.porta??15591389),baked:Sn,own:pt,roomAt:(S,y)=>xt.rooms.find(I=>zt(I.poly,S,y))?.name||null});for(let S of Zt.doors)S.entrance&&Zt.setOpen(S.id,!1,{instant:!0});let m=Y_(xt);m&&(pt(m.geometry),pt(m.material),Oe.add(m)),Ie.geometryKind==="frozen-source"&&(B.fitRepairs=Kf({THREE:Ct,scene:Oe,layout:xt,typology:Wt,sourceSHA256:Ie.sourceSHA256,furniture:It,materials:l,own:pt}));let b=Zt.doors.map(S=>S.group);Oe.traverse(S=>{S.isMesh&&!S.userData.furnitureId&&!S.parent?.userData.livDoor&&b.push(S)}),si=Zf({scene:Oe,layout:xt,architecture:b,wallMaterial:l.m0,own:pt}),oi=si.ceiling,X_(),Uu(),rn&&Ao();let p=mn?.preparedNavigation;mn=null,yr.clear(),Nt=zf(xt,()=>[],{prepared:p}),$i=Nt.entry(),ht=[...$i],yo(),q_();function d(){kn=!0;let S=Ft.clientWidth,y=Ft.clientHeight;!S||!y||B.disposed||(Ye.aspect=S/y,Ye.updateProjectionMatrix(),gc(),He.setSize(S,y,!1),B.mode==="planta3d"&&yi&&ji())}Lu=d,ri=new ResizeObserver(d),ri.observe(Co),ri.observe(Ft),d(),ji();let R=B.mode;B.mode="planta3d",B.setMode(R),j_(),document.querySelector("#furniture-select").replaceChildren(...It.map(S=>{let y=document.createElement("option");return y.value=S.id,y.textContent=S.name,y})),wr=nu({canvas:Ft,camera:Ye,scene:Oe,furniture:It,state:B,listen:Et});let A=Ie.areaPublishedRange?Ie.areaPublishedRange.map(S=>S.toFixed(2).replace(".",",")).join(" a "):Ie.area.toFixed(2).replace(".",","),E=`${Ie.label} · ${A} m² · ilustração aproximada`;nn(E),B.mode==="planta3d"&&yi&&ji(),nn("Preparando o 3D do apartamento","compile");let x=_n.get("prewarm")==="1",M=x?[.35,.6,.05]:[1],w=0,g=async S=>{let y=M.at(S);await He.compileAsync(Oe,Ye,null,I=>{I.total>0&&nn("Preparando o 3D do apartamento","compile",{loaded:Math.round((w+y*I.loaded/I.total)*1e3),total:1e3})}),w+=y,Ar.add(bo())};x&&(B.setMode("visita"),qe(),await g(0),qe(),await He.renderAsync(Oe,Ye),qe(),B.setMode("planta3d"),await g(1),qe(),await He.renderAsync(Oe,Ye),qe(),B.setMode(R)),qe(),await g(x?2:0),qe(),await He.renderAsync(Oe,Ye),qe(),nn(E),Ar.add(bo()),B.ready=!0;for(let S of document.querySelectorAll("#interior-controls button,#interior-controls select,#furniture-panel button,#furniture-panel select,#furniture-panel input"))S.disabled=!1;return B.active?He.setAnimationLoop(Po):ri.disconnect(),B}Lo=Promise.resolve().then(Z_);B.readyPromise=Lo;Lo.catch(e=>{B.disposed||Ci(e)});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
//# sourceMappingURL=interior-renderer.bundle.js.map
