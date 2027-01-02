import{a as so,b as io,c as co,d as lo,g as fo}from"./chunk-XSPPU7BI.js";import{a as Q0,b as Y0,c as He}from"./chunk-YVT2LOLV.js";import{$ as ge,A as le,B as D0,Ba as no,C as B0,E as k0,Ea as ro,F as R0,G as F0,H as St,I as We,J as ee,K as _0,L as Tt,M as P0,N as ze,O as ne,P as he,S as Wt,T as $,V as Ae,Y as Ne,Z as Ge,_ as L0,aa as I0,c as w0,ca as Nt,da as Gt,e as ct,ea as O0,f as me,fa as ft,g as M0,ga as qt,h as S0,ha as V0,i as lt,ia as W0,ja as N0,k as bt,ka as we,l as yt,la as ve,ma as ut,n as wt,na as G0,p as T0,pa as q0,q as E0,qa as H0,ra as j0,s as Mt,sa as U0,u as C0,ua as Be,v as z0,w as A0,xa as $0,y as Ve,ya as Z0,z as Vt,za as X0}from"./chunk-LRTMPHXY.js";import{C as Ht,D as Ct,a as Et,b as K0,e as J0,k as qe,r as eo,s as to,v as oo,z as ao}from"./chunk-5ORXUXVN.js";import{a as y0}from"./chunk-JRIYZSJ6.js";var Ut=512,ho=32,uo=new D0;function Go(t,a){let o=t.value;Object.defineProperty(t,"value",{get:()=>o,set:i=>{A0(a),o=i}})}var je=class t extends ${constructor(){let a=t.SkyShader,o=new we({name:a.name,uniforms:N0.clone(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:ct,depthWrite:!1});super(new Ge(1,1,1),o),Go(o.uniforms.turbidity,'Sky: "turbidity" has been deprecated. Multiply "mieCoefficient" by turbidity / 2 instead.'),this.isSky=!0,this._noiseTarget=new B0(Ut,Ut,{type:wt,format:T0,depthBuffer:!1,generateMipmaps:!0,minFilter:yt,magFilter:bt,wrapS:lt,wrapT:lt});let i=new he;i.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),i.setAttribute("uv",new ne([0,2,0,0,2,0],2)),this._noiseMesh=new $(i,new we({name:jt.name,vertexShader:jt.vertexShader,fragmentShader:jt.fragmentShader,depthTest:!1,depthWrite:!1})),this._noiseMesh.frustumCulled=!1;let c=new H0(-1,1,1,-1,0,1),f=this._noiseTarget,n=this._noiseMesh,u=!0;o.uniforms.noiseMap.value=f.texture,o.onBeforeRender=function(l,p,d){u===!0&&(u=!1,m(l,d)),l.getCurrentViewport(uo),o.uniforms.pixelAngle.value=2/(d.projectionMatrix.elements[5]*uo.w),o.uniforms.cameraDirection.value.setFromMatrixColumn(d.matrixWorld,2).negate()};function m(l,p){let d=l.getRenderTarget(),s=l.getActiveCubeFace(),w=l.getActiveMipmapLevel(),y=l.xr.enabled,b=l.shadowMap.autoUpdate;l.xr.enabled=!1,l.shadowMap.autoUpdate=!1,l.setRenderTarget(f),l.render(n,c),l.xr.enabled=y,l.shadowMap.autoUpdate=b,l.setRenderTarget(d,s,w);let M=p.viewport;M!==void 0&&l.state.viewport(M)}}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this._noiseTarget.dispose(),this._noiseMesh.geometry.dispose(),this._noiseMesh.material.dispose()}},jt={name:"SkyNoiseShader",vertexShader:`
		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = vec4( position.xy, 0.0, 1.0 );

		}`,fragmentShader:`
		varying vec2 vUv;

		const float NOISE_CELLS = ${ho}.0;

		// gradient at a lattice corner, wrapped so the texture tiles; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( mod( i, NOISE_CELLS ).xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		void main() {

			gl_FragColor = vec4( noise( vUv * NOISE_CELLS ), 0.0, 0.0, 1.0 );

		}`};je.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},mieDirectionalGSpread:{value:0},mieColor:{value:new ee(.451084,.681483,1)},mieAlbedo:{value:new ee(1,1,1)},absorptionScale:{value:1},absorptionColor:{value:new ee(.3125,1,.04375)},sunPosition:{value:new le},sunSize:{value:1},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0},noiseMap:{value:null},pixelAngle:{value:.001},cameraDirection:{value:new le(0,0,-1)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 mieColor;
		uniform vec3 mieAlbedo;
		uniform float absorptionScale;
		uniform vec3 absorptionColor;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const float MieConst = 4.0790479543861094E14;

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;
		const float ozoneExtinction = 0.016;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - exp( -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		float totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#ifdef USE_REVERSED_DEPTH_BUFFER

				gl_Position.z = 0.0; // set z to camera.far

			#else

				gl_Position.z = gl_Position.w; // set z to camera.far

			#endif

			vSunDirection = normalize( sunPosition );

			// stratospheric ozone (Chappuis band) absorption along incoming sun path
			float sunCos = max( 0.0, vSunDirection.y );
			float sunOzoneAirMass = 1.0 / sqrt( sunCos * sunCos + 0.004 );
			vSunE = sunIntensity( vSunDirection.y ) * exp( -( absorptionScale * ozoneExtinction ) * absorptionColor * sunOzoneAirMass );

			float sunfade = 1.0 - clamp( 1.0 - exp( vSunDirection.y ), 0.0, 1.0 );

			float rayleighCoefficient = max( 0.0, rayleigh - ( 1.0 - sunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients, the aerosols scatter mieAlbedo of the light they extinguish
			vBetaMExt = totalMie( turbidity ) * mieCoefficient * mieColor;
			vBetaM = vBetaMExt * mieAlbedo;

			// sun-path transmittance through lower troposphere to cloud altitude (~2km)
			float sunCloudCos = max( 0.0, vSunDirection.y + 0.03 );
			float sunCloudAirMass = 2.0 / ( sunCloudCos + sqrt( sunCloudCos * sunCloudCos + 0.012 ) );
			vSunFex = exp( -( ( vBetaR * 4600.0 + vBetaMExt * 190.0 ) * sunCloudAirMass ) );

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		uniform float mieDirectionalG;
		uniform float mieDirectionalGSpread;
		uniform float sunSize;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;
		uniform sampler2D noiseMap;
		uniform float pixelAngle;
		uniform vec3 cameraDirection;

		const float NOISE_SIZE = ${Ut}.0;
		const float NOISE_CELLS = ${ho}.0;
		const float OCTAVE_LEVEL = 1.0566; // log2( 2.08 ), the mipmap step between noise octaves

		// gradient noise baked into a tiling texture; level picks the mipmap that fits the pixel footprint
		float noise( vec2 p, float level ) {
			return textureLod( noiseMap, p / NOISE_CELLS, level ).r;
		}

		// Fast scalar value noise for low-frequency macro weather modulation
		float hash( vec2 i ) {
			vec3 p = fract( vec3( i.xyx ) * 0.1031 );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.x + p.y ) * p.z );
		}

		float vnoise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * ( 3.0 - 2.0 * f );
			return mix(
				mix( hash( i ), hash( i + vec2( 1.0, 0.0 ) ), u.x ),
				mix( hash( i + vec2( 0.0, 1.0 ) ), hash( i + vec2( 1.0, 1.0 ) ), u.x ),
				u.y
			) * 2.0 - 1.0;
		}

		// Advance one rotated FBM octave (3-4-5 Pythagorean rotation avoids grid alignment)
		vec2 nextOctave( vec2 p, float drift ) {
			return vec2( p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6 ) * 2.08 + drift;
		}

		// 2-octave turret field for directional sun self-shadowing
		float cloudShadow( vec2 uv, float drift, float level ) {
			vec2 p = uv * 600.0;
			float base = 0.58 * noise( p, level );
			p = nextOctave( p, drift );
			base += 0.32 * noise( p, level + OCTAVE_LEVEL );
			return base * 0.72 + 0.5;
		}

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// angular radius of the sun disc in radians
		const float sunAngularRadius = 0.009308389071322325;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + cosTheta * cosTheta );
		}

		vec3 hgPhase( float cosTheta, vec3 g ) {
			vec3 g2 = g * g;
			vec3 invSqrt = inversesqrt( max( vec3( 1e-4 ), 1.0 - 2.0 * g * cosTheta + g2 ) );
			return ONE_OVER_FOURPI * ( 1.0 - g2 ) * ( invSqrt * invSqrt * invSqrt );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length (rational Kasten-Young air mass fit, <0.06% error on [0, 1])
			float cosZenith = max( 0.0, direction.y );
			float inverse = 1.0 / ( cosZenith + 0.02739 / ( 1.0 + cosZenith * ( 18.6 + 26.0 * cosZenith ) ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaMExt * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );
			float horizonMask = smoothstep( -0.15, 0.0, direction.y );

			float rPhase = rayleighPhase( ( cosTheta * horizonMask ) * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			// shorter wavelengths can scatter more strongly forward
			vec3 g = clamp( mieDirectionalG + mieDirectionalGSpread * vec3( -1.0, 0.0, 1.0 ), -0.99, 0.99 );
			vec3 mPhase = hgPhase( cosTheta, g ) * smoothstep( -0.06, 0.0, direction.y );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 betaScatOverExt = ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaMExt );
			vec3 LinBase = max( vec3( 0.0 ), vSunE * betaScatOverExt * ( 1.0 - Fex ) );
			vec3 Lin = LinBase * sqrt( LinBase );
			float sunHorizon = clamp( 1.0 - vSunDirection.y, 0.0, 1.0 );
			float sunHorizon2 = sunHorizon * sunHorizon;
			Lin *= mix( vec3( 1.0 ), sqrt( max( vec3( 0.0 ), vSunE * betaScatOverExt * Fex ) ), sunHorizon2 * sunHorizon2 * sunHorizon );

			// nightsky
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc with photospheric limb darkening: a linear law per channel
			// ( u ~ 0.54, 0.62, 0.73 ), normalized so the disc keeps its average color
			// small angles: 1 - cos( x ) = x * x / 2
			float sunRadius = sunAngularRadius * sunSize;
			float mu2 = clamp( 1.0 - 2.0 * ( 1.0 - cosTheta ) / ( sunRadius * sunRadius ), 0.0, 1.0 );
			float mu = sqrt( mu2 );
			vec3 sundisc = smoothstep( 0.0, 0.1, mu2 ) * ( vec3( 0.561, 0.479, 0.3568 ) + vec3( 0.6585, 0.7815, 0.9648 ) * mu ) * showSunDisc * smoothstep( -0.002, 0.002, direction.y );
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 skyInscatter = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );
			vec3 texColor = skyInscatter + L0 * 0.04 + sundiscColor;

			// Volumetric Cloud Slab
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Intersect view ray with base and top of a curved planetary cloud slab
				float elevation = mix( 1.0, 0.1, cloudElevation );
				float slabThickness = 0.26 * mix( 0.45, 1.0, smoothstep( 0.02, 0.20, direction.y ) );
				float shellBase = 2.0 / ( sqrt( direction.y * direction.y + 0.015 ) + direction.y );
				float shellTop = 2.0 * ( 1.0 + slabThickness ) / ( sqrt( direction.y * direction.y + 0.015 * ( 1.0 + slabThickness ) ) + direction.y );

				vec2 driftUV = vec2( time * cloudSpeed );
				vec2 uvBase = direction.xz * ( shellBase / elevation ) * cloudScale + driftUV;
				vec2 uvTop = direction.xz * ( shellTop / elevation ) * cloudScale + driftUV + vec2( 0.75, 0.3 ) * cloudScale;

				// mipmap level of the cloud noise, from the footprint of one pixel on the cloud layer:
				// the larger of the tangential and radial rates at which the shell coordinates change with view angle
				float shell = sqrt( direction.y * direction.y + 0.015 );
				float tangentialRate = 0.5 * shellBase;
				float radialRate = direction.y * tangentialRate + ( 1.0 - direction.y * direction.y ) * tangentialRate * tangentialRate * ( 1.0 + direction.y / shell );
				float footprint = pixelAngle * max( dot( direction, cameraDirection ), 0.05 ) * max( tangentialRate, radialRate );
				float noiseLevel = log2( footprint * cloudScale * ( 1200.0 * NOISE_SIZE / NOISE_CELLS ) / elevation + 1e-8 );

				float evolve = time * cloudSpeed * 200.0;
				float covEnv = cloudCoverage * ( 1.0 - cloudCoverage );
				float minThreshold = 1.0 - min( 1.0, cloudCoverage + covEnv * 0.75 );

				// Evaluate 2-octave macro field at slab base first to reject clear sky in 2 noise calls
				vec2 pBase = uvBase * 600.0;
				float macroBase = 0.55 * noise( pBase, noiseLevel );
				pBase = nextOctave( pBase, evolve );
				macroBase = ( macroBase + 0.275 * noise( pBase, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

				if ( macroBase + 0.34 > minThreshold ) {

					// Subtle large-scale weather modulation for natural cloud banks and storm breaks
					float weather = covEnv > 0.005 ? vnoise( ( uvBase + uvTop ) * 75.0 + vec2( 2.1, 1.3 ) ) : 0.0;
					float localCov = clamp( cloudCoverage + weather * covEnv * 0.65, 0.0, 1.0 );
					float threshold = 1.0 - localCov;

					if ( localCov > 0.005 && macroBase + 0.34 > threshold ) {

						vec2 pTop = uvTop * 600.0;
						float macroTop = 0.55 * noise( pTop, noiseLevel );
						pTop = nextOctave( pTop, evolve );
						macroTop = ( macroTop + 0.275 * noise( pTop, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

						if ( max( macroBase, macroTop ) + 0.24 > threshold ) {

							// Estimate smooth front-surface hit height to sample turret & billow detail once in 3D
							float baseHit = smoothstep( threshold - 0.12, threshold + 0.18, macroBase );
							float slopeDiff = macroTop - macroBase;
							float hPeak = clamp( 0.5 + 0.45 * slopeDiff / ( abs( slopeDiff ) + 0.12 ), 0.15, 0.82 );
							float hProbe = mix( hPeak, 0.18, baseHit * 0.80 );

							vec2 pHit = nextOctave( mix( pBase, pTop, hProbe ), evolve );
							float n3 = noise( pHit, noiseLevel + 2.0 * OCTAVE_LEVEL );
							pHit = nextOctave( pHit, evolve );
							float n4 = noise( pHit, noiseLevel + 3.0 * OCTAVE_LEVEL );

							// Feathery fractal wisps at fringes, transitioning to cauliflower billows on cumulus bodies
							float detailFade = smoothstep( 0.025, 0.24, direction.y );
							float micro = 0.0;
							float midMax = max( macroBase, macroTop ) + 0.12 * n3 + 0.06 * n4 * detailFade;

							if ( detailFade > 0.01 && midMax + 0.10 > threshold ) {

								pHit = nextOctave( pHit, evolve );
								float n5 = noise( pHit, noiseLevel + 4.0 * OCTAVE_LEVEL );
								vec2 ep = vec2( pHit.x * 0.8 + pHit.y * 0.6, pHit.y * 0.8 - pHit.x * 0.6 ) * 2.15 - evolve * 0.7;
								float n6 = noise( ep, noiseLevel + 4.0 * OCTAVE_LEVEL + 1.1043 ); // ep is scaled by 2.15, log2( 2.15 ) = 1.1043

								float wispy = 0.65 * n5 + 0.35 * n6;
								float billow = ( 0.66 * abs( n5 ) + 0.34 * abs( n6 ) - 0.46 ) * 1.45;
								float bodyMask = smoothstep( threshold - 0.01, threshold + 0.15, midMax );
								micro = mix( wispy * 0.09, billow * 0.16, bodyMask );

							}

							float sculpt = 0.12 * n3 + ( 0.06 * n4 + micro ) * detailFade;
							float fieldBase = clamp( macroBase + sculpt * mix( 0.90, 0.60, clamp( macroBase, 0.0, 1.0 ) ), 0.0, 1.0 );
							float fieldTop = clamp( macroTop + sculpt * mix( 1.20, 0.80, clamp( macroTop, 0.0, 1.0 ) ), 0.0, 1.0 );

							if ( max( fieldBase, fieldTop ) > threshold ) {

								float depthNorm = max( 0.18, 0.88 - threshold * 0.88 );
								float pathStretch = 1.0 / max( direction.y, 0.28 );
								float stepSigma = cloudDensity * ( 22.0 / 4.0 ) * mix( 1.0, pathStretch, 0.55 );

								float vis = 1.0;
								float densitySum = 0.0;
								float accumH = 0.0;
								float accumTower = 0.0;
								float accumField = 0.0;

								// Branchless 4-step slab integration (zero noise, sqrt, or exp inside loop)
								for ( int i = 0; i < 4; i ++ ) {

									float h = ( float( i ) + 0.5 ) * 0.25;
									float colNoise = mix( fieldBase, fieldTop, h );
									float colClamped = clamp( ( colNoise - threshold ) / depthNorm, 0.0, 1.0 );
									float towerHeight = ( 2.25 * colClamped ) / ( 1.0 + 1.25 * colClamped );

									float baseShape = smoothstep( 0.0, 0.13, h );
									float crownCap = smoothstep( 0.0, 0.32, towerHeight - h + 0.07 );
									float localDensity = colClamped * ( 0.45 + 0.75 * baseShape ) * crownCap;

									float x = localDensity * stepSigma;
									float stepTrans = 1.0 / ( 1.0 + x + 0.5 * x * x );
									float w = vis * ( 1.0 - stepTrans );
									accumH += w * h;
									accumTower += w * towerHeight;
									accumField += w * colNoise;
									vis *= stepTrans;
									densitySum += localDensity;

								}

								float horizonFade = smoothstep( 0.0, 0.015 + 0.03 * cloudElevation, direction.y );
								float alpha = ( 1.0 - exp( -densitySum * stepSigma ) ) * horizonFade;

								if ( alpha > 0.001 ) {

									float invW = 1.0 / max( 1.0 - vis, 1e-4 );
									float hEff = accumH * invW;
									float towerEff = accumTower * invW;
									float fieldEff = accumField * invW;

									// Project from 3D scattering point toward the sun for turret & belly self-shadowing
									vec2 uvHit = mix( uvBase, uvTop, hEff );
									float sunDist = mix( 0.95, 0.50, max( 0.0, vSunDirection.y ) ) * ( 1.15 - 0.50 * hEff );
									vec2 sunStep = vSunDirection.xz * ( ( sunDist / elevation ) * cloudScale );
									float sunRaw = cloudShadow( uvHit + sunStep, evolve, noiseLevel );
									float sunColDepth = clamp( ( sunRaw - threshold ) / depthNorm, 0.0, 1.0 );
									float sunTower = ( 2.25 * sunColDepth ) / ( 1.0 + 1.25 * sunColDepth );

									float sunRise = max( 0.0, vSunDirection.y ) * 0.26;
									float shadow3D = max( 0.0, sunTower - ( hEff + sunRise ) );
									float slopeShadow = max( 0.0, sunRaw - fieldEff );
									float overheadDepth = max( 0.0, towerEff - hEff );
									float densityExt = cloudDensity * ( 0.70 + 1.30 * cloudDensity );
									float tau = densityExt * ( shadow3D * 3.8 + slopeShadow * 6.0 + overheadDepth * mix( 0.8, 3.0, max( 0.0, vSunDirection.y ) ) + sunColDepth * 0.8 );

									// Dual-lobe Henyey-Greenstein phase + Beer-powder multiple scattering
									float fwdInv = inversesqrt( 1.5184 - 1.44 * cosTheta );
									float hgFwd = min( 0.4816 * fwdInv * fwdInv * fwdInv, 4.5 );
									float backInv = inversesqrt( 1.0625 + 0.5 * cosTheta );
									float hgBack = 0.9375 * backInv * backInv * backInv;
									float phase = mix( hgBack, hgFwd, 0.6 );

									float optDepth = densitySum * stepSigma;
									float powder = mix( 1.0 - 0.36 * exp( -optDepth * 1.3 ), 1.0, max( 0.0, cosTheta ) );
									// direct sunlight fades exponentially with depth; multiply scattered sunlight
									// fades with the slower two-stream law, which keeps thick clouds gray
									float scatter = exp( -tau ) * phase * powder
										+ 0.48 / ( 1.0 + 0.32 * tau ) * mix( 1.0, min( phase, 1.3 ), 0.28 );

									// Attenuate overhead sky ambient through column above hEff to shade flat cloud bases
									float dayFactor = max( smoothstep( -0.1, 0.02, vSunDirection.y ), 0.03 );
									vec3 sunColor = vSunE * vSunFex * mix( 0.011, 0.028, smoothstep( 0.0, 0.5, vSunDirection.y ) );
									vec3 ambientScat = ( vBetaR * ( THREE_OVER_SIXTEENPI * 1.5 ) + vBetaM * ONE_OVER_FOURPI ) / ( vBetaR + vBetaMExt );
									vec3 ambientBase = max( vec3( 0.0 ), vSunE * ambientScat * ( 1.0 - Fex ) );
									vec3 skyAmbientTop = ambientBase * sqrt( ambientBase ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

									float baseAlbedo = mix( 0.42, 0.20, cloudDensity );
									float skyAccess = exp( -overheadDepth * ( 0.65 + 1.65 * cloudDensity ) );
									float heightBounce = baseAlbedo + ( 1.08 - baseAlbedo ) * skyAccess * mix( 0.72, 1.0, hEff );
									vec3 cloudColor = ( skyAmbientTop * heightBounce + sunColor * scatter ) * dayFactor;

									// Composite through sub-cloud airlight while occluding solar disc and nightsky behind clouds
									float airFraction = mix( 0.35, 0.08, cloudElevation );
									float cloudOpticalDepth = dot( vBetaR * sR * airFraction + vBetaMExt * sM * min( 1.0, airFraction * 2.5 ), vec3( 0.2126, 0.7152, 0.0722 ) );
									float cloudTransmittance = exp( -cloudOpticalDepth );
									vec3 aerialCloud = mix( skyInscatter, cloudColor, cloudTransmittance );
									texColor = mix( texColor, aerialCloud, alpha );

								}

							}

						}

					}

				}

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var F=.001,q=65,H=55.8,ke=class{constructor(){this.b={},this.panes=[],this.pots=[]}box(a,o,i,c){let f=[a[0]*F-q,o,a[1]*F-H,a[2]*F-q,i,a[3]*F-H];return f[3]-f[0]>.001&&f[5]-f[2]>.001&&i>o&&(this.b[c]??=[]).push(f),this}pane(a){this.panes.push(a)}},qo=t=>()=>(t=t*16807%2147483647)/2147483647,Me=(t,a)=>{let o=[t];for(let i of a)o=o.flatMap(c=>{let f=J0(c,i);return f[2]<=f[0]||f[3]<=f[1]?[c]:[[c[0],c[1],c[2],f[1]],[c[0],f[3],c[2],c[3]],[c[0],f[1],f[0],f[3]],[f[2],f[1],c[2],f[3]]].filter(n=>n[2]-n[0]>1&&n[3]-n[1]>1)});return o},po=t=>t.axis==="h"?[0,t.at===0||t.at===13200?-1:1]:[t.at===0||t.at===11400?-1:1,0],mo=t=>t.openings.filter(a=>t.walls.some(o=>o.ext&&o.axis===a.axis&&o.at===a.at&&o.a<=a.a&&o.b>=a.b));function $t(t,a,o,i,c,f,n,{room:u=4.6,frost:m=0,floor:l=0,sill:p=!0}={}){let d=o.axis==="h",s=d?i[1]:i[0],w=.055,y=o.at+s*25,b=(E,C,L,V)=>{let e=[Math.min(y+s*L,y+s*V),Math.max(y+s*L,y+s*V)];return a(d?[E,e[0],C,e[1]]:[e[0],E,e[1],C])};t.box(b(o.a,o.b,-30,45),c,c+w,"frame").box(b(o.a,o.b,-30,45),f-w,f,"frame");for(let E=0;E<=n;E++){let C=o.a+(o.b-o.a)*E/n,L=E&&E<n?27:55;t.box(b(E===n||E?C-L:C,E===n?C:C+L,-30,45),c+w,f-w,"frame")}p&&c>.25&&t.box(b(o.a-40,o.b+40,30,135),c-.05,c,"stone");let M=a(d?[o.a,y,o.b,y]:[y,o.a,y,o.b]),g=d?[0,s]:[s,0];t.pane({x0:M[0]*F-q,z0:M[1]*F-H,x1:M[2]*F-q,z1:M[3]*F-H,y0:c,y1:f,n:g,room:u,frost:m,lift:c-l})}var Zt=[[-100,-100,44500,10700],[11300,10700,33100,13100],[-100,13100,44500,23900]];function Ho(t,a,o){let i=Ht(t,a),c=new ke,f=p=>Ct(t,p),n=3.1,u=qo(t==="A"?77:91+i.homes.length),m=mo(i);Zt.forEach(p=>c.box(f([p[0]+250,p[1]+250,p[2]-250,p[3]-250]),0,.01,"inside")),[[-130,-130,44530,10730],[-130,13070,44530,23930]].forEach(p=>c.box(f(p),-.2,0,"white")),c.box(f([11270,10700,33130,13100]),-.2,0,"white");for(let p of i.wallsCut.filter(d=>d.ext)){let d=p.axis==="v"&&(p.at===0||p.at===44400);c.box(f(p.r),0,n,d?"trav":"plaster")}for(let p of m){let d=qe(p),s=Et.windows[p.type],w=po(p),y=p.axis==="v"&&(p.at===0||p.at===44400)?"trav":"plaster";if(s){let b=s[2]*F,M=b+s[1]*F;b&&c.box(f(d),0,b,y),c.box(f(d),M,n,y),$t(c,f,p,w,b,M,p.type==="W1"?3:p.b-p.a>1500?2:1,{frost:p.type==="W3"?1:0,room:p.type==="W5"?2.4:4.6})}}for(let[p,d]of[[0,-1],[23800,1]]){let s=m.filter(w=>w.axis==="h"&&w.at===p&&w.type==="W2").sort((w,y)=>w.a-y.a);s.forEach((w,y)=>{let b=s[y+1];b&&b.a-w.b<1500&&b.a>w.b&&c.box(f(d<0?[w.b,-150,b.a,-100]:[w.b,23900,b.a,23950]),0,3.1,"timber")});for(let w of[4400,11400,33e3,4e4])c.box(f(d<0?[w-130,-560,w+130,-100]:[w-130,23900,w+130,24360]),-.2,3.1,"trav")}i.balconies.forEach((p,d)=>{let s=p.r,w=s[1]<0?-1:1,y=(e,r)=>w<0?[s[3]-r,s[3]-e]:[s[1]+e,s[1]+r],b=s[3]-s[1],M=b>1700,g=(e,r,x,z,S,D,B)=>{let j=y(x,z);c.box(f([e,j[0],r,j[1]]),S,D,B)};g(s[0],s[2],100,b,-.2,0,"white"),g(s[0]+60,s[2]-60,130,b-60,0,.015,"tile"),g(s[0]+90,s[2]-90,130,b-90,-.225,-.2,"timber"),g(s[0],s[2],b-50,b,0,.1,"frame"),g(s[0]+10,s[2]-10,b-32,b-18,.1,1.05,"rail"),g(s[0],s[2],b-55,b+5,1.05,1.09,"bronze");for(let e of[s[0],s[2]-50])g(e,e+50,100,b-50,0,.1,"frame"),g(e+18,e+32,100,b-50,.1,1.05,"rail"),g(e-5,e+55,100,b-50,1.05,1.09,"bronze");let E=s[0]>22e3,C=E?s[2]-60:s[0]+10;if(M)for(let e=0;e<9;e++)g(C,C+50,180+e*195,180+e*195+110,1.09,3.08,"bronze");M&&g(C,C+50,100,b,3.04,3.1,"bronze");let L=E?s[0]+80:s[2]-80-1500,V=y(b-420,b-90);c.box(f([L,V[0],L+1500,V[1]]),.015,.5,"pot");for(let e=0;e<4;e++){let r=f([L+200+e*370,(V[0]+V[1])/2,0,0]);c.pots.push([r[0]*F-q,.52,r[1]*F-H,.3+u()*.14,u()<.36?1:0])}if(M){let e=(s[0]+s[2])/2+(E?350:-350);for(let r of[-950,400]){g(e+r,e+r+620,560,1180,.2,.42,"cushion"),g(e+r,e+r+620,500,600,.2,.82,"cushion");for(let x of[0,560])g(e+r+x,e+r+x+60,500,1180,.015,.6,"timber")}g(e-250,e+300,620,1120,.4,.44,"stone"),g(e-30,e+60,830,910,.015,.4,"frame")}});for(let p of[0,44400]){let d=p?1:-1,s=(y,b,M,g)=>f(d<0?[-100-b,M,-100-y,g]:[44500+y,M,44500+b,g]),w=m.filter(y=>y.axis==="v"&&y.at===p);for(let[y,b]of[[5800,9600],[14200,18e3]]){let M=w.filter(g=>g.type==="W3"&&g.a>=y&&g.b<=b);for(let g=y;g<b-60;g+=190){let E=M.some(L=>g+95>L.a-30&&g<L.b+30),C=s(0,150,g,g+95);E?c.box(C,-.2,1.44,"timber").box(C,2.46,3.1,"timber"):c.box(C,-.2,3.1,"timber")}c.box(s(0,190,y-90,y-20),-.2,3.1,"frame").box(s(0,190,b,b+70),-.2,3.1,"frame")}for(let y of w.filter(b=>b.type==="W2"))c.box(s(0,330,y.a-130,y.a),.47,2.38,"white").box(s(0,330,y.b,y.b+130),.47,2.38,"white").box(s(0,330,y.a,y.b),2.25,2.38,"white").box(s(0,330,y.a,y.b),.47,.6,"white")}if(i.cells.find(p=>p.id==="sky")){let p=t==="A"?-1:1,d=p>0?23800:0;i.coreWalls.forEach(w=>c.box(f(w),0,n,"plaster"));let s=m.find(w=>w.type==="RL");if(s){let w=d-p*5400;c.box(f([s.a-400,Math.min(w,w-p*100),s.b+400,Math.max(w,w-p*100)]),0,n,"timber"),c.box(f([s.a-300,Math.min(d,w),s.b+300,Math.max(d,w)]),0,.015,"tile"),c.box(f([s.a,d-10,s.b,d+10]),.05,1.1,"rail").box(f([s.a,d-30,s.b,d+30]),1.1,1.14,"bronze");let y=d-p*700;c.box(f([s.a+150,y-250,s.b-150,y+250]),.015,.5,"pot");for(let b=s.a+400;b<s.b-300;b+=480){let M=f([b,y,0,0]);c.pots.push([M[0]*F-q,.55,M[1]*F-H,.42+u()*.2,0])}}}return c}function jo(t){let a=Ht(t,"G"),o=new ke,i=u=>Ct(t,u),c=mo(a),f=4.75;Zt.forEach(u=>o.box(i(u),-.02,.02,"inside"));for(let u of a.wallsCut.filter(m=>m.ext))o.box(i(u.r),0,f,"trav");for(let u of c){let m=qe(u),l=po(u),p=Et.windows[u.type],d=u.type==="GD";if(!p&&!d){o.box(i(m),2.1,f,"trav"),o.box(i(qe(u,60)),0,2.1,"frame");continue}let s=d||u.type==="W6",w=s?.02:p[2]*F+.3,y=s?3.9:w+1.8;if(w>.1&&o.box(i(m),0,w,"trav"),o.box(i(m),y,f,"trav"),$t(o,i,u,l,w,y,Math.max(1,Math.round((u.b-u.a)/(s?1500:1700))),{room:8,sill:!s}),s){let b=u.axis==="h",M=u.at+(b?l[1]:l[0])*25;o.box(i(b?[u.a,M-30,u.b,M+45]:[M-30,u.a,M+45,u.b]),2.7,2.76,"frame")}}let n=c.find(u=>u.type==="GD"&&u.axis==="v"&&u.at===0&&u.b-u.a>2500);if(n){o.box(i([-2700,n.a-1400,-100,n.b+1400]),3.5,3.78,"white").box(i([-2620,n.a-1320,-100,n.b+1320]),3.47,3.5,"timber").box(i([-2740,n.a-1440,-2700,n.b+1440]),3.46,3.82,"bronze");for(let u of[n.a-1150,n.b+950])o.box(i([-2450,u,-2250,u+200]),0,3.47,"trav");o.box(i([-2700,n.a-1400,-100,n.b+1400]),0,.05,"stone");for(let u of[n.a-900,n.b+400]){let m=i([-700,u+250,0,0]);o.box(i([-950,u,-450,u+500]),.05,.6,"pot"),o.pots.push([m[0]*F-q,.75,m[1]*F-H,.5,0])}}return o}function Uo(t,a){let o=n=>Ct(t,n),i=Et.levels.terrace*F,c=n=>o(t==="A"?[n[0],23800-n[3],n[2],23800-n[1]]:n),f=(n,u,m,l)=>a.box(c(n),i+u,i+m,l);Zt.forEach(n=>f(n,-.2,0,"gravel"));for(let n of[[-130,-2250,44530,250],[-130,23550,44530,26050]])f(n,-.2,.22,"white"),f([n[0]+120,n[1]<0?n[1]+120:23950,n[2]-120,n[1]<0?-150:n[3]-120],-.225,-.2,"timber"),f([n[0]-20,n[1]<0?n[1]-20:n[3],n[2]+20,n[1]<0?n[1]:n[3]+20],.02,.2,"bronze");for(let n of[[-100,-100,44500,100],[-100,23700,44500,23900],[-100,-100,100,10700],[44300,-100,44500,10700],[-100,13100,100,23900],[44300,13100,44500,23900],[-100,10500,11300,10700],[33100,10500,44500,10700],[-100,13100,11300,13300],[33100,13100,44500,13300],[11300,10700,11500,13100],[32900,10700,33100,13100]])f(n,0,1.2,"plaster"),f([n[0]-40,n[1]-40,n[2]+40,n[3]+40],1.2,1.26,"frame");f([16200,13200,28200,18300],0,3,"trav"),f([15900,12900,28500,18600],3,3.2,"white");for(let[n,u]of[[17e3,19600],[24800,27400]])f([n,19e3,u,21200],.3,2.3,"plaster"),f([n-60,18940,u+60,21260],2.3,2.4,"white");a.solar=a.solar??[];for(let n=2e3;n<14e3;n+=1150)for(let u of[0,28600])for(let m of[3200,6e3,8400]){let l=c([n+u,m,n+u+1050,m+1]);a.solar.push([(l[0]+l[2])/2*F-q,i+.55,l[1]*F-H])}for(let n of[17e3]){for(let u of[n,n+1e4])for(let m of[1500,7500])f([u,m,u+180,m+180],0,2.7,"frame");for(let u=n;u<n+10200;u+=420)f([u,1300,u+70,7900],2.7,2.9,"timber");f([n,1500,n+10180,1620],2.58,2.7,"frame").box,f([n,7560,n+10180,7680],2.58,2.7,"frame"),f([n-300,1200,n+10500,8e3],0,.05,"deck");for(let u of[n+600,n+4e3,n+7400])f([u,3e3,u+2200,3850],.15,.45,"cushion"),f([u,2850,u+2200,3050],.15,.85,"cushion"),f([u+500,4500,u+1700,5200],.05,.42,"stone")}}function $o(t){let a=oo(),o=n=>[n[0]+92e3,n[1]+39800,n[2]+92e3,n[3]+39800],i=a.walls.filter(n=>n.ext),c=a.openings.filter(n=>i.some(u=>u.axis===n.axis&&u.at===n.at&&u.a<=n.a&&u.b>=n.b)),f=4.9;for(let n of a.wallsCut.filter(u=>u.ext)){let u=n.r[3]<=9700;t.box(o(n.r),0,u?9.4:f,u?"trav":"plaster")}for(let n of c){let u=n.at===0?-1:1,m=n.axis==="h"?[0,u]:[u,0],l=qe(n),p=["W6","GD"].includes(n.type),d=p?3.8:2.2,s=l[3]<=9700;t.box(o(l),d,s?9.4:f,s?"trav":"plaster"),p?$t(t,o,n,m,.02,d,Math.max(1,Math.round((n.b-n.a)/1400)),{room:7,sill:!1}):t.box(o(qe(n,70)),0,d,"timber")}t.box(o([-100,9500,22100,9700]),f,9.4,"trav"),t.box(o([0,0,22e3,9600]),9.1,9.3,"gravel");for(let n of[[-150,-150,22150,60],[-150,9540,22150,9750],[-150,60,60,9540],[21940,60,22150,9540]])t.box(o(n),9.4,9.52,"frame");t.box(o([-3e3,9700,22900,32900]),f,f+.42,"white").box(o([-2880,9760,22780,32780]),f-.025,f,"timber").box(o([-3030,9700,-3e3,32900]),f+.05,f+.4,"bronze").box(o([-2600,10100,22500,32500]),f+.42,f+.44,"sedum");for(let n=11200;n<32500;n+=5200)t.box(o([-2700,n,-2520,n+180]),0,f,"bronze");t.box(o([-3e3,9700,-100,32900]),0,.06,"deck");for(let n=300;n<9300;n+=360)t.box(o([-190,n,-100,n+120]),3.6,9.4,"timber")}function Zo(t,a){let o=K0,i=[...o.ring,...o.loop],c=ao(),f=o.gates.map(e=>e.r),n=o.places.filter(e=>e.kind==="park").map(e=>e.r),u=o.ramps.map(e=>e.r),m=[[0,54300,18e3,57300],[28500,54300,42200,57300],[83800,54300,92e3,57300],[37e3,37800,4e4,73800],[4e4,44e3,86600,45600],[4e4,66e3,86600,67600],[37e3,14e3,39900,37800],[37e3,73800,39900,97600],[84600,14e3,86600,97600]],l=(e,r,x,z)=>t.box(e,r,x,z),p=[],d=(e,r,x)=>e.forEach(z=>{Me(z,p).forEach(S=>l(S,-.3,r,x)),p.push(z)});p.push(...u),d(o.ring,0,"asphalt"),d([o.gates[0].r,o.gates[1].r],.004,"cobble"),d(o.loop,0,"cobble"),d(n,.004,"grasscrete"),d(m,.05,"paver"),d(c.trackR,.03,"track");let s=[...p],w=[[4e4,38e3,84400,43800],[4e4,67800,84400,73600]];{let e=[...i,o.gates[0].r,o.gates[1].r,...n,...u.map(S=>[S[0],S[1],S[0]+400,S[3]])],r=[...new Set(e.flatMap(S=>[S[0],S[2]]))].sort((S,D)=>S-D),x=[...new Set(e.flatMap(S=>[S[1],S[3]]))].sort((S,D)=>S-D),z=(S,D)=>e.some(B=>S>B[0]&&S<B[2]&&D>B[1]&&D<B[3]);for(let S=0;S<r.length;S++)for(let D=0;D+1<x.length;D++){let B=(x[D]+x[D+1])/2,j=z(r[S]-1,B),U=z(r[S]+1,B);j!==U&&r[S]>0&&l([r[S]-(U?130:0),x[D],r[S]+(U?0:130),x[D+1]],-.1,.11,"curb")}for(let S=0;S<x.length;S++)for(let D=0;D+1<r.length;D++){let B=(r[D]+r[D+1])/2,j=z(B,x[S]-1),U=z(B,x[S]+1);j!==U&&l([r[D],x[S]-(U?130:0),r[D+1],x[S]+(U?0:130)],-.1,.11,"curb")}}t.lawn={rect:[0,0,o.L,o.W],holes:u};for(let e of u){l([e[0],e[1]-250,e[2],e[1]],-3.6,1,"trav"),l([e[0],e[3],e[2],e[3]+250],-3.6,1,"trav"),l([e[2],e[1]-250,e[2]+250,e[3]+250],-3.6,1,"trav");for(let r of[e[1]-270,e[3]-20])l([e[0],r,e[2],r+290],1,1.06,"frame")}t.ramps=u.map(e=>[e[0]*F-q,e[1]*F-H,e[2]*F-q,e[3]*F-H]);for(let e=11e3;e<101e3;e+=6e3)for(let r of[5950,124450])f.some(x=>e+3e3>x[1]&&e<x[3]&&r<9e3)||l([r,e,r+100,e+3e3],0,.012,"paint");for(let e=11e3;e<119e3;e+=6e3)for(let r of[5450,106050])l([e,r,e+3e3,r+100],0,.012,"paint");for(let e of n)for(let r=0;r<=6;r++){let x=e[1]+(e[3]-e[1])*r/6;l([e[0]+100,x-45,e[2],x+45],0,.016,"paint")}let y=o.places.find(e=>e.id==="deck").r,b=o.places.find(e=>e.id==="pool").r,M=o.places.find(e=>e.id==="kpool").r,g=(e,r)=>[e[0]-r,e[1]-r,e[2]+r,e[3]+r];Me(y,[g(b,350),g(M,350)]).forEach(e=>l(e,0,.9,"deckstone"));for(let e of[b,M])Me(g(e,350),[e]).forEach(r=>l(r,0,.915,"white")),l(g(e,350),0,.3,"white");l(g(y,60),0,.7,"trav");for(let e=0;e<6;e++)l([42200+e*300,53300,44e3,58300],0,.15*(e+1),"white"),l([82e3,53300,83800-e*300,58300],0,.15*(e+1),"white");t.water=[{r:b,y:.84,d:1.2},{r:M,y:.84,d:.45}];for(let e of[46800,64780])l([44e3,e,82e3,e+20],.95,1.95,"rail"),l([44e3,e-20,82e3,e+40],1.95,1.99,"bronze");for(let e of[47e3,64e3])for(let r=44400;r<81e3;r+=6300){l([r,e,r+5200,e+620],.9,1.35,"pot");for(let x=r+300;x<r+5100;x+=430)a.shrub.push([x*F-q,1.42,(e+310)*F-H,.44,x%7<2?1:0])}a.lounger=[],a.brolly=[];for(let[e,r]of[[49600,1],[62e3,-1]])for(let x=51500;x<74500;x+=3300){for(let z of[0,1050])a.lounger.push([(x+z)*F-q,.9,e*F-H,r]);a.brolly.push([(x+520)*F-q,.9,(e-r*1e3)*F-H])}a.palm=[];for(let[e,r]of[[46500,50200],[46500,61400],[48500,48900],[48500,62700],[79500,50200],[79500,61400],[76500,48900],[76500,62700]]){l([e-750,r-750,e+750,r+750],.9,1.4,"trav"),a.palm.push([e*F-q,1.38,r*F-H,1]);for(let[x,z]of[[-400,-400],[400,-400],[400,400],[-400,400]])a.shrub.push([(e+x)*F-q,1.5,(r+z)*F-H,.36,0])}for(let e of[19500,22500,25500])for(let r of[50600,61e3])a.palm.push([e*F-q,0,r*F-H,1.12]);for(let e of o.places.filter(r=>r.kind==="pergola")){let r=e.r,x=e.id==="perg1"?.9:0,z=r[2]-r[0]>r[3]-r[1];l(r,x-.2,x+.06,"deck");for(let D of[r[0]+150,r[2]-330])for(let B of[r[1]+150,(r[1]+r[3])/2-90,r[3]-330])l([D,B,D+180,B+180],x,x+2.7,"frame");for(let D of[r[0]+150,r[2]-330])l([D,r[1],D+180,r[3]],x+2.7,x+2.88,"frame");if(z)for(let D=r[0];D<r[2];D+=380)l([D,r[1]-200,D+70,r[3]+200],x+2.88,x+3.06,"timber");else for(let D=r[1];D<r[3];D+=380)l([r[0]-200,D,r[2]+200,D+70],x+2.88,x+3.06,"timber");let S=z?3:2;for(let D=0;D<S;D++){let B=z?[r[0]+1200+D*2900,r[1]+1e3,2200,850]:[r[0]+700,r[1]+900+D*2900,850,2200];l([B[0],B[1],B[0]+B[2],B[1]+B[3]],x+.2,x+.48,"cushion"),l(z?[B[0],B[1]-180,B[0]+B[2],B[1]]:[B[0]-180,B[1],B[0],B[1]+B[3]],x+.1,x+.85,"cushion")}if(z)for(let D=0;D<34;D++)a.shrub.push([(r[0]+300+D*733%(r[2]-r[0]-500))*F-q,x+3.15,(r[1]+200+D*1291%(r[3]-r[1]-300))*F-H,.62,D%4?0:1])}{let e=o.places.find(r=>r.id==="water").r;Me(e,[g(e,-500)]).forEach(r=>l(r,0,.5,"dark")),l([e[0]+3600,e[1]+1500,e[0]+6900,e[3]-1500],0,.78,"dark"),t.water.push({r:g(e,-500),y:.42,d:.3,dark:1});for(let r=0;r<5;r++)l([e[0]+4e3+r*560,e[1]+2200+r*300,e[0]+4220+r*560,e[3]-2200-r*300],.78,1.6+r*.42,"trav")}for(let e of["cab1","cab2"]){let r=o.places.find(x=>x.id===e).r;l(r,0,2.9,"trav"),l(g(r,500),2.9,3.08,"white"),l(g(r,380),2.87,2.9,"timber"),l([r[2],r[1]+500,r[2]+30,r[3]-500],.95,2.3,"dark")}{let e=o.places.find(r=>r.id==="yard").r;l(e,-.1,.03,"asphalt");for(let r of Me(e,[g(e,-200),[e[0]-10,e[1]+3500,e[0]+300,e[1]+6500]]))l(r,0,2.6,"plaster");for(let r=0;r<3;r++)l([e[0]+1500,e[1]+900+r*2900,e[0]+7500,e[1]+2900+r*2900],0,2.2,"frame")}let E=e=>Me(e,f.map(r=>[r[0]-400,r[1]-100,r[2],r[3]+100])).forEach(r=>{l(r,0,1.9,"plaster"),l(g(r,40),1.9,1.97,"frame")});[[0,0,200,o.W],[o.L-200,0,o.L,o.W],[0,0,o.L,200],[0,o.W-200,o.L,o.W]].forEach(E);for(let e of o.gates){let r=e.id==="gped"?3.3:5.4,x=e.id==="gped"?300:700;for(let z of[e.r[1]-x,e.r[3]])l([0,z,1600,z+x],0,r,"trav");if(l([-200,e.r[1]-x-200,1800,e.r[3]+x+200],r,r+.45,"white"),l([-100,e.r[1]-x,1700,e.r[3]+x],r-.03,r,"timber"),x>300)for(let z of[e.r[1]+300,e.r[3]-500]){l([2300,z,2550,z+250],0,1.05,"frame");let S=z<(e.r[1]+e.r[3])/2;l([2390,S?z+250:z-2900,2470,S?z+3150:z],.9,1,"white")}}let C=e=>o.places.find(r=>r.id===e).r;{let e=C("kids");l(e,-.1,.04,"rubber");let r=(x,z,S,D,B,j,U)=>l([e[0]+x,e[1]+z,e[0]+x+S,e[1]+z+D],B,j,U);r(2e3,2e3,2200,2200,1.2,1.32,"timber");for(let[x,z]of[[2e3,2e3],[4080,2e3],[2e3,4080],[4080,4080]])r(x,z,120,120,0,3.1,"timber");r(1800,1800,2640,2640,3.1,3.2,"canvas");for(let x=0;x<12;x++)r(4200+x*210,2700,215,800,Math.max(.1,1.2-x*.1),Math.max(.16,1.28-x*.1),"play");for(let x of[8e3,11600])for(let z of[2400,4e3])r(x,z,90,90,0,2.5,"play");r(8e3,3200,3690,90,2.45,2.54,"play");for(let x of[9e3,10400])r(x,3160,500,180,.5,.55,"frame"),r(x+20,3240,15,15,.55,2.45,"frame"),r(x+465,3240,15,15,.55,2.45,"frame")}{let e=C("open");l(e,-.1,.04,"court");for(let r of[g(e,-500)])for(let x of Me(r,[g(r,-60)]))l(x,.04,.046,"paint");l([(e[0]+e[2])/2-30,e[1]+500,(e[0]+e[2])/2+30,e[3]-500],.04,.046,"paint");for(let r of Me(g(e,60),[e]))l(r,0,.1,"frame"),l(r,2.9,3,"frame");for(let r=e[0];r<=e[2];r+=2500)for(let x of[e[1]-60,e[3]])l([r-30,x,r+30,x+60],0,3,"frame")}{let e=C("senior");l([e[0]+800,e[1]+800,e[2]-800,e[1]+2300],0,.05,"paver"),l([e[0]+800,e[3]-2300,e[2]-800,e[3]-800],0,.05,"paver"),l([e[0]+800,e[1]+2300,e[0]+2300,e[3]-2300],0,.05,"paver"),l([e[2]-2300,e[1]+2300,e[2]-800,e[3]-2300],0,.05,"paver");for(let r=0;r<4;r++){let x=e[0]+2900+r*2e3;l([x,e[1]+2500,x+1500,e[1]+3e3],.4,.46,"timber"),l([x,e[1]+2960,x+1500,e[1]+3020],.5,.9,"timber");for(let z of[100,1340])l([x+z,e[1]+2520,x+z+60,e[1]+2990],0,.4,"frame")}for(let r=0;r<60;r++)a.shrub.push([(e[0]+3200+r*911%6600)*F-q,.25,(e[1]+3700+r*577%3200)*F-H,.42+r%5*.05,r%3?0:1])}{let e=C("pet");for(let r of Me(e,[g(e,-60)]))l(r,1,1.06,"frame"),l(r,0,.1,"frame");for(let r=e[0];r<e[2];r+=1500)for(let x of[e[1],e[3]-60])l([r,x,r+50,x+60],0,1,"frame")}let L=(e,r)=>!s.some(x=>e>x[0]-350&&e<x[2]+350&&r>x[1]-350&&r<x[3]+350)&&!o.places.some(x=>e>x.r[0]-300&&e<x.r[2]+300&&r>x.r[1]-300&&r<x.r[3]+300),V=(e,r,x,z,S,D=0)=>{let B=Math.ceil(Math.hypot(x-e,z-r)/(S*900));for(let j=0;j<=B;j++){let U=e+(x-e)*j/B,ae=r+(z-r)*j/B;L(U,ae)&&a.shrub.push([U*F-q,S*.7,ae*F-H,S,D&&j%5<2?1:0])}};V(900,900,900,o.W-900,.8),V(2e3,900,o.L-1e3,900,.8),V(2e3,o.W-900,o.L-1e3,o.W-900,.8),V(o.L-900,900,o.L-900,o.W-900,.8);for(let e of[39e3,43400,68200,72600])V(40600,e,84e3,e,.5,1);for(let e of[13e3,98600])V(40600,e,84e3,e,.55,1);for(let e of[25200,32400,79200,86400])V(1e4,e,3e4,e,.45,1);V(30400,33e3,30400,79e3,.5,1),V(14800,33e3,14800,78500,.5),a.tree=c.list.map((e,r)=>[e.x*F-q,0,e.y*F-H,e.r*F,r]);for(let e of w)for(let r=e[0]+2600;r<e[2]-1500;r+=5600)a.tree.push([r*F-q,0,(e[1]+e[3])/2*F-H,1.5,r/100|0]);a.lamp=[];for(let e=9500;e<104e3;e+=13500)for(let r of[9800,120900])L(r,e)&&a.lamp.push([r*F-q,0,e*F-H]);for(let e=16e3;e<118e3;e+=14e3)for(let r of[9100,102600])L(e,r)&&a.lamp.push([e*F-q,0,r*F-H]);a.bollard=[];for(let e=41500;e<84e3;e+=4700)for(let r of[43820,67780])a.bollard.push([e*F-q,0,r*F-H]);for(let e=39500;e<73e3;e+=4700)Math.abs(e-55800)>1800&&a.bollard.push([36800*F-q+.1,0,e*F-H]);for(let e of[3e4,33900,84500])for(let r of[54e3,57600])a.bollard.push([e*F-q,0,r*F-H]);a.car=[];for(let[e,r]of[[n[0],[0,1,3]],[n[1],[1,2,4,5]]])r.forEach(x=>a.car.push([(e[0]+2500)*F-q,0,(e[1]+1250+2500*x)*F-H,x%2?Math.PI/2:-Math.PI/2]));a.car.push([20-q,0,27.2-H,Math.PI/2],[35.4-q,0,48-H,0],[124-q,0,40-H,0])}function vo(){let t=new ke,a=[],o={shrub:[]};for(let c of["A","B"]){let f={};for(let u=1;u<=10;u++)(f[eo(c,u)]??=[]).push(u);for(let u of Object.values(f))a.push({wing:c,kit:Ho(c,u[0]),ys:u.map(m=>to(m)*F),levels:u});a.push({wing:c,kit:jo(c),ys:[0],levels:["G"]});let n=new ke;Uo(c,n),a.push({wing:c,kit:n,ys:[0],levels:["roof"]})}let i=new ke;return $o(i),Zo(t,o),{site:t,club:i,stacks:a,P:o}}var ht={n:[176,56,152],o:[-66,-.4,-57],s:[.75,.8,.75]};var Re=(t,a,o)=>{let i=t*374761393+a*668265263+o*974634777|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},Xt=t=>t*t*(3-2*t),Ue=(t,a)=>(t%a+a)%a,re=(t,a,o,i,c=o)=>{let f=t*o,n=a*c,u=Math.floor(f),m=Math.floor(n),l=Xt(f-u),p=Xt(n-m),d=Ue(u,o),s=Ue(u+1,o),w=Ue(m,c),y=Ue(m+1,c);return(Re(d,w,i)*(1-l)+Re(s,w,i)*l)*(1-p)+(Re(d,y,i)*(1-l)+Re(s,y,i)*l)*p},ie=(t,a,o,i,c=4,f=o)=>{let n=.5,u=0,m=0;for(let l=0;l<c;l++)u+=n*re(t,a,o<<l,i+l,f<<l),m+=n,n*=.55;return u/m},W=(t,a,o)=>t.map((i,c)=>i+(a[c]-i)*o),Xo=t=>Math.max(0,Math.min(1,t)),te=(t,a,o)=>Xt(Xo((o-t)/(a-t))),_=t=>[1,3,5].map(a=>parseInt(t.slice(a,a+2),16)/255),Se=(t,a,o,i,c,f=0)=>{let n=Math.floor(a*i),u=t*o+(n%2?f:0),m=Math.floor(u),l=u-m,p=a*i-n;return{d:Math.min(Math.min(l,1-l)*c[0],Math.min(p,1-p)*c[1]),id:Re(Ue(m,o),Ue(n,i),9),fx:l,fy:p}},Qt={plaster:{m:3,n:512,f:(t,a)=>{let o=ie(t,a,48,3,3),i=ie(t,a,4,8,3);return[...W(_("#efe9de"),_("#e4dccf"),i*.7+o*.2),o*.0035,.88]}},white:{m:3,n:256,f:(t,a)=>{let o=ie(t,a,5,21,4);return[...W(_("#f4f1ea"),_("#ebe6dc"),o),o*.001,.7]}},trav:{m:4.8,n:1024,f:(t,a)=>{let o=Se(t,a,4,8,[1.2,.6],.5),i=ie(t,a,6,5,4,8),c=ie(t,a+i*.03,5,14+Math.floor(o.id*4),4,34)*.7+i*.3,f=te(.72,.84,re(t,a,60,6,300))*te(.45,.62,ie(t,a,12,31,2,24)),n=te(0,.005,o.d-.0015),u=W(W(_("#ddd0bb"),_("#c9b79c"),te(.3,.75,c)),_("#e2d7c5"),o.id*.5);return[...W(W(u,_("#8c7259"),f*.35),_("#a08f79"),1-n).map(m=>m*(.97+.05*o.id)),n*.004-f*.002,.62+f*.25]}},timber:{m:1.44,n:512,f:(t,a)=>{let o=Se(t,a,1,12,[9,.12]),i=Math.floor(a*12),c=ie(t,a,2,40+i,3,24),f=re(t+c*.02,a+c*.012,3,60+i,190),n=te(0,.008,o.d-.003);return[...W(_("#31201a"),W(W(_("#9a6a42"),_("#70472a"),f*.75+c*.25),_("#b07f52"),Re(i,2,5)*.45),n),n*.008+f*4e-4,.52+f*.12]}},deck:{m:1.68,n:512,f:(t,a)=>{let o=Se(t,a,1,12,[9,.14]),i=Math.floor(a*12),c=re(t+ie(t,a,3,i,2)*.02,a,3,70+i,170),f=te(0,.006,o.d-.003);return[...W(_("#2a2320"),W(W(_("#a98863"),_("#86684a"),c),_("#bb9f7e"),Re(i,5,5)*.5),f),f*.006,.68]}},paver:{m:2.4,n:512,f:(t,a)=>{let o=Se(t,a,4,4,[.6,.6]),i=ie(t,a,60,2,2),c=te(0,.007,o.d-.002);return[...W(_("#8d8578"),W(W(_("#cfc7b9"),_("#bdb3a3"),o.id),_("#e2dccf"),te(.55,.9,i)*.5),c),c*.003+i*6e-4,.8]}},deckstone:{m:3.6,n:1024,f:(t,a)=>{let o=Se(t,a,3,6,[1.2,.6],.5),i=ie(t,a,90,2,2),c=ie(t,a,5,12,4),f=te(0,.006,o.d-.002);return[...W(_("#a0978a"),W(W(_("#d3cabb"),_("#c4baa8"),o.id*.7+c*.3),_("#c4b9a7"),te(.62,.9,i)*.45),f),f*.002+i*5e-4,.72]}},tile:{m:2.4,n:256,f:(t,a)=>{let o=Se(t,a,4,4,[.6,.6]),i=te(0,.012,o.d-.002);return[...W(_("#9d958a"),W(_("#d6cfc3"),_("#cbc3b5"),o.id),i),i*.002,.5]}},cobble:{m:2,n:1024,f:(t,a)=>{let o=Se(t,a,10,20,[.2,.1],.5),i=ie(t,a,80,2,2),c=te(0,.012,o.d-.002-i*.002);return[...W(_("#5d564d"),W(W(_("#a79f93"),_("#857d73"),o.id),_("#beb4a4"),i*.4),c),c*.007+i*.0015,.82]}},asphalt:{m:5,n:1024,f:(t,a)=>{let o=re(t,a,340,2),i=re(t,a,190,4),c=ie(t,a,3,12,5);return[...W(W(_("#4b4a49"),_("#605e5b"),c),_("#8b8883"),te(.7,1,o)*.55).map(f=>f*(.86+i*.24)),o*.004+i*.003,.93]}},grass:{m:7,n:1024,f:(t,a)=>{let o=ie(t,a,24,7,3),i=re(t+o*.012,a+o*.012,300,3,420),c=re(t-o*.01,a,420,13,260),f=ie(t,a,4,5,5),n=i*.55+c*.45;return[...W(W(_("#2e3c1d"),_("#5d6e35"),te(.2,.85,n)),_("#8d8f55"),te(.5,.85,f)*.34).map(u=>u*(.8+f*.36)),n*.03,.96]}},grasscrete:{m:2.4,n:512,f:(t,a)=>{let o=Se(t,a,6,6,[.4,.4]),i=Math.hypot(o.fx-.5,o.fy-.5),c=re(t,a,150,2),f=te(.3,.36,i),n=te(0,.01,o.d);return[...W(W(_("#3f5522"),_("#748c3e"),c),_("#aca497"),f).map(u=>u*(.82+.18*n)),f*.01*n,.9]}},track:{m:2,n:512,f:(t,a)=>{let o=re(t,a,200,2),i=re(t,a,130,7);return[...W(_("#8d4a37"),_("#b0664e"),o*.6+i*.4),(o+i)*.0016,.95]}},court:{m:4,n:256,f:(t,a)=>{let o=re(t,a,128,2);return[...W(_("#3c6a72"),_("#467681"),o),o*8e-4,.85]}},rubber:{m:6,n:512,f:(t,a)=>{let o=re(t,a,250,2),i=te(.48,.52,ie(t,a,3,17,2));return[...W(_("#c99a5d"),_("#5f8c86"),i).map(c=>c*(.85+o*.2)),o*.002,.95]}},gravel:{m:3,n:512,f:(t,a)=>{let o=re(t,a,110,2),i=re(t,a,60,9);return[...W(_("#a49b8e"),_("#d4ccbf"),o*.6+i*.4),(o+i)*.006,.95]}},sedum:{m:5,n:512,f:(t,a)=>{let o=re(t,a,130,2),i=ie(t,a,5,9,4);return[...W(W(_("#4d5f2f"),_("#8a9650"),o),_("#a0694c"),te(.55,.75,i)*.55),o*.02,.97]}},dark:{m:1.8,n:512,f:(t,a)=>{let o=Se(t,a,2,3,[.9,.6]),i=re(t,a,250,2),c=te(0,.005,o.d-.001);return[...W(_("#1d1c1b"),W(_("#3a3835"),_("#5a5651"),te(.5,1,i)*.7),c),c*.002,.38]}},cushion:{m:.6,n:256,f:(t,a)=>{let o=re(t,a,128,2,20)*.5+re(t,a,20,5,128)*.5;return[...W(_("#d9d0c1"),_("#eee7da"),o),o*.001,.96]}}};async function go(t,a,o="tex"){let i=async(u,m)=>no(`${o}/${t}-${u}.webp`,{srgb:m,an:a,wrap:1}),[c,f,n]=await Promise.all([i("c",1),i("n"),i("r")]);return{map:c,normalMap:f,roughnessMap:n,m:Qt[t].m}}var yo=t=>()=>(t=t*16807%2147483647)/2147483647,Qo=t=>Math.max(0,Math.min(1,t)),Te=(t,a,o)=>{let i=Qo((o-t)/(a-t));return i*i*(3-2*i)},$e=(t,a)=>{let o=Math.sin(t*127.1+a*311.7)*43758.5453;return o-Math.floor(o)},Fe=(t,a)=>{let o=Math.floor(t),i=Math.floor(a),c=Te(0,1,t-o),f=Te(0,1,a-i);return($e(o,i)*(1-c)+$e(o+1,i)*c)*(1-f)+($e(o,i+1)*(1-c)+$e(o+1,i+1)*c)*f},_e=[-77,82],Ze=[-74,74];for(let t=1;t<11;t++)_e.push(-77-t*112,82+t*112),Ze.push(-74-t*96,74+t*96);_e.sort((t,a)=>t-a);Ze.sort((t,a)=>t-a);var xo=["#e6dccb","#d9cdb8","#efe9df","#cdbba3","#c9a98a","#b98e74","#d8d3c9","#bfb9ad","#e3d3b6","#a8a49b","#dcc7ae","#c7c9c4"].map(t=>new ee(t));function Yo(t){let a=document.createElement("canvas"),o=512,i=yo(t*7919+11);a.width=a.height=o;let c=a.getContext("2d"),f=o/4;c.fillStyle="#f4f1ec",c.fillRect(0,0,o,o);for(let m=0;m<900;m++)c.fillStyle=`rgba(90,80,70,${i()*.03})`,c.fillRect(i()*o,i()*o,4+i()*30,20+i()*90);let n=(m,l,p,d)=>{let s=c.createLinearGradient(0,l,0,l+d);s.addColorStop(0,"#3b444a"),s.addColorStop(.5,"#59666c"),s.addColorStop(1,"#39393a"),c.fillStyle=s,c.fillRect(m,l,p,d),i()<.5&&(c.fillStyle=`rgba(226,214,196,${.3+i()*.4})`,c.fillRect(m,l,p*(.2+i()*.3),d)),c.fillStyle="#d6d1c8",c.fillRect(m+p/2-1.5,l,3,d),c.strokeStyle="#8d877d",c.lineWidth=2,c.strokeRect(m,l,p,d),c.fillStyle="rgba(30,25,20,.38)",c.fillRect(m,l,p,7)};for(let m=0;m<4;m++){let l=m*f;t!==2&&(c.fillStyle="rgba(70,60,50,.22)",c.fillRect(0,l+f-9,o,4),c.fillStyle="#ffffff",c.fillRect(0,l+f-5,o,5));for(let p=0;p<4;p++){let d=p*f;if(t===0?p%2===0:t===1?p===1||p===2:t===3&&p!==3){if(c.fillStyle="#7c7368",c.fillRect(d+6,l+12,f-12,f-21),c.fillStyle="rgba(25,20,16,.5)",c.fillRect(d+6,l+12,f-12,20),n(d+30,l+26,f-60,f-42),c.fillStyle=t===1?"rgba(200,214,214,.72)":"#e9e4da",c.fillRect(d+2,l+f-46,f-4,34),t!==1){c.fillStyle="rgba(60,50,40,.3)";for(let s=0;s<11;s++)c.fillRect(d+10+s*10,l+f-42,5,26)}c.fillStyle="rgba(40,32,26,.35)",c.fillRect(d+2,l+f-12,f-4,7),i()<.4&&(c.fillStyle=["#a86d5a","#7f8ea0","#b9a25a","#8a9a7a"][i()*4|0],c.fillRect(d+16+i()*50,l+f-60,16,18))}else if(t===2)n(d+3,l+30,f-6,f-58),c.fillStyle="rgba(60,55,50,.25)",c.fillRect(d,l+f-28,f,3);else{let s=52+p%2*14;n(d+(f-s)/2,l+34,s,56),c.fillStyle="#fff",c.fillRect(d+(f-s)/2-4,l+26,s+8,6),c.fillStyle="rgba(40,32,26,.2)",c.fillRect(d+(f-s)/2,l+92,s,5),i()<.45&&(c.fillStyle="#c9c6c0",c.fillRect(d+f-30,l+74,22,15),c.fillStyle="rgba(40,32,26,.3)",c.fillRect(d+f-30,l+89,22,4))}}}let u=new Ne(a);return u.colorSpace=Mt,u.wrapS=u.wrapT=lt,u.anisotropy=8,u}function wo(){let t=yo(20261),a=[[],[],[],[]],o=[],i=[],c=[],f=(l,p)=>Math.hypot(l,p),n=[[-112,0,46],[0,118,30],[-104,52,30],[0,-118,30],[118,0,30]],u=(l,p,d=0)=>!n.some(([s,w,y])=>Math.hypot(l-s,p-w)<y+d),m=(l,p,d)=>{Math.abs(l)<70&&Math.abs(p)<61||u(l,p,-14)&&o.push([l,-.2,p,d,o.length])};for(let l=0;l+1<_e.length;l++)for(let p=0;p+1<Ze.length;p++){let d=_e[l]+9,s=_e[l+1]-9,w=Ze[p]+8,y=Ze[p+1]-8,b=(d+s)/2,M=(w+y)/2,g=f(b,M);if(g<20||g>1250)continue;for(let r=d+4;r<s;r+=13+t()*5)for(let x of[w-1.5,y+1.5])g<720&&t()<.8&&m(r,x+t()-.5,1.9+t()*1.3);for(let r=w+6;r<y;r+=13+t()*5)for(let x of[d-1.5,s+1.5])g<720&&t()<.8&&m(x+t()-.5,r,1.9+t()*1.3);let E=$e(l*3.1,p*7.7)<.2||l===_e.findIndex(r=>r===-77)-1&&Math.abs(M)<50,C=g<230,L=C?3:2,V=2;if(E){for(let r=0;r<(g<500?34:12);r++){let x=d+t()*(s-d),z=w+t()*(y-w);Fe(x*.05,z*.05)>.42&&m(x,z,1.7+t()*1.7)}continue}let e=$e(l*1.7+4,p*2.3)*Te(200,600,g);for(let r=0;r<L;r++)for(let x=0;x<V;x++){let z=(s-d)/L,S=(y-w)/V,D=d+(r+.5)*z,B=w+(x+.5)*S;if(t()<.12||!u(D,B,C?16:0)){for(let oe=0;oe<4;oe++)m(D+(t()-.5)*z*.8,B+(t()-.5)*S*.8,1.6+t()*1.5);continue}let j=C?2+(t()*3|0):g<420?4+(t()*5|0):4+(t()*t()*9|0)+(e>.62?t()*12|0:0),U=j*3.2+.9,ae=z*(.46+t()*.24),Q=S*(.46+t()*.24),Dt=j>9&&t()<.22?2:[0,1,3,3][t()*4|0],fe=xo[t()*xo.length|0],Xe=.9+t()*.16,Pe=(oe,ye,Qe,Ye,Ee,Ke=Dt)=>a[Ke].push({x:oe,z:ye,w:Qe,d:Ye,h:Ee,c:fe,tone:Xe});if(Pe(D,B,ae,Q,U),t()<.75){let oe=t()<.5;Pe(D+(oe?0:ae*.12),B+(oe?Q*.1:0),oe?ae*.42:ae*1.1,oe?Q*1.16:Q*.42,U+(t()<.5?2.4:-3.2))}if(i.push([D+ae*.2,U,B-Q*.15,4.2,2.6,3.4,0]),g<600)for(let oe=0;oe<2;oe++)i.push([D-ae*.25+oe*2,U,B+Q*.2,1.35,1.5,1.35,1]);if(g<520)for(let oe=0;oe<2;oe++)m(D+(t()<.5?-1:1)*z*.43,B+(t()-.5)*S*.8,1.7+t()*1.2);c.push([D-z*.46,B-S*.46,D+z*.46,B+S*.46,-.21])}}return{bl:a,trees:o,roof:i,pave:c}}function Mo(t,a,o,i){let c=(s,w="")=>{s.uniforms.uNight=a.uNight,s.uniforms.uDay=a.uDay,s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight,uDay;`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
float il=dot(irradiance,vec3(.3,.55,.15)); irradiance=mix(irradiance,il*vec3(1.06,1.,.92),.72);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=uNight*diffuseColor.rgb*vec3(.03,.045,.08);${w}`)},f=new Ge(1,1,1);f.translate(0,.5,0);let n=new St;i.bl.forEach((s,w)=>{if(!s.length)return;let y=new ve({map:Yo(w),roughness:.86});y.customProgramCacheKey=()=>"city",y.onBeforeCompile=g=>{g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vF; varying float vTop;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vec3 sz=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); float ho=abs(normal.x)>.5?position.z*sz.z:position.x*sz.x, wi=abs(normal.x)>.5?sz.z:sz.x; float bays=max(2.,floor(wi/3.1+.5)); vMapUv=vec2((ho/wi+.5)*bays/4.,(position.y*sz.y)/12.8); vF=vec3(bays,position.y*sz.y,sz.y); vTop=abs(normal.y);`),c(g,"vec2 ci=floor(vMapUv*4.); float cw=step(.66,fract(sin(dot(ci+vF.z,vec2(12.9,78.2)))*43758.5)); vec2 cf=fract(vMapUv*4.); totalEmissiveRadiance+=uNight*(1.-vTop)*mix(vec3(1.,.56,.24),vec3(1.,.78,.52),fract(ci.x*.37+ci.y*.71))*cw*step(.2,cf.y)*step(cf.y,.74)*step(.27,cf.x)*step(cf.x,.73)*.5;"),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vF; varying float vTop;`).replace("#include <map_fragment>","vec3 fa=texture2D(map,vMapUv).rgb; float par=step(vF.z-1.,vF.y); fa=mix(fa,vec3(.93),max(par,step(.5,vTop))); fa=mix(fa,vec3(.62,.6,.57),step(.5,vTop)); diffuseColor.rgb*=fa; diffuseColor.rgb*=mix(.62,1.,smoothstep(0.,7.,vF.y));")};let b=new Ae(f,y,s.length),M=new ee;s.forEach((g,E)=>{n.position.set(g.x,-.3,g.z),n.scale.set(g.w,g.h,g.d),n.updateMatrix(),b.setMatrixAt(E,n.matrix),b.setColorAt(E,M.copy(g.c).multiplyScalar(g.tone))}),b.frustumCulled=!1,t.add(b)});for(let s of[0,1]){let w=i.roof.filter(b=>b[6]===s),y=new Ae(s?new ge(.5,.5,1,9).translate(0,.5,0):f,new ve({color:s?"#2b2c2e":"#d5cdc0",roughness:.8}),w.length);y.material.onBeforeCompile=b=>c(b),y.material.customProgramCacheKey=()=>"cityroof",w.forEach((b,M)=>{n.position.set(b[0],b[1]-.4,b[2]),n.scale.set(b[3],b[4],b[5]),n.updateMatrix(),y.setMatrixAt(M,n.matrix)}),y.frustumCulled=!1,t.add(y)}let u=s=>new we({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,stencilWrite:!0,stencilRef:1,stencilFunc:z0,stencilZPass:C0,uniforms:{s:a.uSun,d:a.uDay},side:me,vertexShader:`uniform vec3 s;varying float f;void main(){vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);float k=min(3.2,1./max(s.y,.12));${s};p.xz-=s.xz*k*max(p.y,0.);p.y=-.12;f=length(p.xz-cameraPosition.xz);gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:"uniform vec3 s;uniform float d;varying float f;void main(){gl_FragColor=vec4(.035,.045,.06,.52*d*smoothstep(.02,.2,s.y)*exp(-f*.0016));}"}),m=i.bl.flat(),l=new Ae(f,u(""),m.length);m.forEach((s,w)=>{n.position.set(s.x,-.3,s.z),n.scale.set(s.w,s.h,s.d),n.updateMatrix(),l.setMatrixAt(w,n.matrix)});let p=[[0,250,1,1],[250,620,0,1.12]].map(([s,w,y,b])=>{let M=i.trees.filter(E=>{let C=Math.hypot(E[0],E[2]);return C>=s&&C<w}),g=new Ae(new O0(b,y),u(""),M.length);return M.forEach((E,C)=>{let L=E[3]/2.05;n.position.set(E[0],3.4*L,E[2]),n.scale.set(1.9*L,1.5*L,1.9*L),n.updateMatrix(),g.setMatrixAt(C,n.matrix)}),g});for(let s of[l,...p])s.frustumCulled=!1,s.renderOrder=-1,t.add(s);let d=s=>{let w=[],y=[],b=[];s.forEach(([g,E,C,L,V],e)=>{w.push(g,V,E,C,V,E,C,V,L,g,V,L),y.push(g,E,C,E,C,L,g,L),b.push(e*4,e*4+2,e*4+1,e*4,e*4+3,e*4+2)});let M=new he;return M.setAttribute("position",new ne(w,3)),M.setAttribute("uv",new ne(y,2)),M.setIndex(b),M.computeVertexNormals(),M};{let s=o.paver.clone();s.onBeforeCompile=o.paver.onBeforeCompile,s.customProgramCacheKey=o.paver.customProgramCacheKey,s.color.set("#b5aa98"),s.polygonOffset=!0,s.polygonOffsetFactor=-1,s.polygonOffsetUnits=-2;let w=new $(d(i.pave),s);w.renderOrder=-2,t.add(w)}{let s=[],y=(E,C,L,V,e)=>s.push([E,C,L,V,e]);_e.forEach(E=>{E!==-77&&y(E-4.5,-1180,E+4.5,1180,-.19)}),Ze.forEach(E=>{for(let[C,L]of[[-1180,-84.2],[-69.9,1180]])y(C,E-4,L,E+4,-.18)});let b=d(s),M=o.asphalt.clone();M.onBeforeCompile=o.asphalt.onBeforeCompile,M.customProgramCacheKey=o.asphalt.customProgramCacheKey,M.polygonOffset=!0,M.polygonOffsetFactor=-2,M.polygonOffsetUnits=-4;let g=new $(b,M);g.renderOrder=-2,g.receiveShadow=!0,t.add(g)}{let y=[],b=[],M=[],g=new ee,E=new ee("#5d6a3e"),C=new ee("#8a7a58"),L=new ee("#6f6354"),V=(z,S)=>{let D=Math.atan2(-S,-z),B=.22+.78*Te(-.2,.9,Math.cos(D-.9)),j=Math.hypot(z,S),U=Fe(z*.0021+3,S*.0021)*.62+Fe(z*.0052,S*.0052+9)*.28+Fe(z*.016,S*.016)*.1,ae=Te(.34,.7,U),Q=Math.floor(ae*4)/4+Te(.25,1,ae*4%1)/4;return-2+Te(1230,1750,j)*B*(ae*.45+Q*.55)*255+Fe(z*.03,S*.03)*5*Te(1230,1400,j)};for(let z=0;z<=220;z++)for(let S=0;S<=26;S++){let D=z/220*6.28319,B=1230+S/26*900,j=Math.cos(D)*B,U=Math.sin(D)*B,ae=V(j,U),Q=Math.abs(V(j+8,U)-ae)+Math.abs(V(j,U+8)-ae);y.push(j,ae,U),g.copy(E).lerp(C,Fe(j*.01,U*.01)*.7).lerp(L,Te(5,12,Q)).multiplyScalar(.8+Fe(j*.05,U*.05)*.4),b.push(g.r,g.g,g.b)}for(let z=0;z<220;z++)for(let S=0;S<26;S++){let D=z*27+S;M.push(D,D+1,D+26+1,D+1,D+26+2,D+26+1)}let e=new he;e.setAttribute("position",new ne(y,3)),e.setAttribute("color",new ne(b,3)),e.setIndex(M),e.computeVertexNormals();let r=new ve({vertexColors:!0,roughness:1,side:me});r.onBeforeCompile=z=>{c(z),z.fragmentShader=z.fragmentShader.replace("#include <fog_fragment>","float fh=.34+.4*smoothstep(1100.,2300.,vFogDepth); gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,fh);")},r.customProgramCacheKey=()=>"hills";let x=new $(e,r);t.add(x)}}var dt=t=>()=>(t=t*16807%2147483647)/2147483647,Z=(t,a,o)=>new le(t,a,o),So=t=>{let a=new Ne(t);return a.colorSpace=Mt,a.anisotropy=4,a};function To(t){let a=document.createElement("canvas"),o=a.width=a.height=512,i=a.getContext("2d"),c=dt(t.length*91+7);i.fillStyle=t==="flower"?"rgba(150,60,105,0)":"rgba(70,84,46,0)",i.fillRect(0,0,o,o);let f=(u,m,l,p,d,s,w,y)=>{i.save(),i.translate(u,m),i.rotate(l);let b=i.createLinearGradient(0,-d,0,d);b.addColorStop(0,`hsl(${s} ${w}% ${y+7}%)`),b.addColorStop(.49,`hsl(${s} ${w}% ${y+1}%)`),b.addColorStop(.51,`hsl(${s} ${w}% ${y-5}%)`),b.addColorStop(1,`hsl(${s} ${w}% ${y}%)`),i.fillStyle=b,i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(p*.45,-d*1.5,p,0),i.quadraticCurveTo(p*.45,d*1.5,0,0),i.fill(),i.restore()};if(t==="frond"){i.strokeStyle="#7d8a4a",i.lineWidth=7,i.beginPath(),i.moveTo(0,o/2),i.lineTo(o,o/2),i.stroke();for(let u=0;u<40;u++){let m=20+u*12,l=240*Math.sin(Math.PI*Math.min(.94,(u+6)/46))**.7;for(let p of[-1,1])f(m,o/2,p*(.95-u*.009)+(c()-.5)*.2,l*(.85+c()*.2),5.5,74+c()*16,38,24+c()*16)}return So(a)}let n=t==="flower"?150:120;for(let u=0;u<n;u++){let m=c()*6.283,l=Math.sqrt(c())*o*.4,p=o/2+Math.cos(m)*l,d=o/2+Math.sin(m)*l;if(t==="flower"&&c()<.36)for(let w=0;w<4;w++)f(p,d,m+w*1.57,27,12,326+c()*18,46,52+c()*18);else f(p,d,m+(c()-.5)*2,44+c()*30,13+c()*6,72+c()*24,27+c()*12,17+u/n*15+c()*7)}return So(a)}function Jt(t){let a=[],o=[],i=[],c=[];t.forEach(({p:u,s:m,a:l,b:p,n:d,sh:s},w)=>{let y=new Vt().setFromEuler(new F0(l,p,l*3));[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([M,g])=>{let E=Z(M*m,g*m,0).applyQuaternion(y).add(u);a.push(E.x,E.y,E.z),o.push(d.x,d.y,d.z),i.push((M+1)/2,(g+1)/2)});let b=w*4;c.push(b,b+1,b+2,b,b+2,b+3)});let f=new he;f.setAttribute("position",new ne(a,3)),f.setAttribute("normal",new ne(o,3)),f.setAttribute("uv",new ne(i,2));let n=new Float32Array(a.length);return t.forEach((u,m)=>n.fill(u.sh,m*12,m*12+12)),f.setAttribute("color",new ze(n,3)),f.setIndex(c),f}var zt=(t,a,o,i)=>{let c=a.clone().sub(t),f=new ge(i,o,c.length(),o>.06?7:3,1,!0);return f.translate(0,c.length()/2,0),f.applyQuaternion(new Vt().setFromUnitVectors(Z(0,1,0),c.normalize())),f.translate(t.x,t.y,t.z),f};function Eo(t){let a=dt(t*977+13),o=[],i=[],c=Z((a()-.5)*.4,1.75+a()*.35,(a()-.5)*.4);o.push(zt(Z(0,-.2,0),c,.13,.085));let f=(d,s,w,y,b)=>{let M=d.clone().addScaledVector(s,w);if(o.push(zt(d,M,y,y*.62)),b<2&&i.push(M,d.clone().lerp(M,.55)),!b)return;let g=b>1?4:3;for(let E=0;E<g;E++){let C=E/g*6.283+a()*1.2,L=.55+a()*.45;f(M,Z(Math.cos(C)*L,.55+a()*.5,Math.sin(C)*L).lerp(s,.35).normalize(),w*(.66+a()*.2),y*.6,b-1)}},n=4+(a()*2|0);for(let d=0;d<n;d++){let s=d/n*6.283+a();f(c,Z(Math.cos(s)*.75,.62+a()*.5,Math.sin(s)*.75).normalize(),.85+a()*.25,.065,2)}let u=new P0().setFromPoints(i),m=u.getCenter(Z(0,0,0)),l=u.getSize(Z(0,0,0));m.y-=l.y*.25;let p=[];for(let d=0;d<300;d++){let s=i[a()*i.length|0],w=s.clone().add(Z(a()-.5,(a()-.5)*.8,a()-.5).multiplyScalar(.75)),y=w.clone().sub(m).divide(Z(l.x/2,l.y*.7,l.z/2)),b=Math.min(1,y.length());p.push({p:w,s:.32+a()*.17,a:(a()-.5)*2.4,b:a()*6.28,n:y.normalize().add(Z((a()-.5)*.5,.25,(a()-.5)*.5)).normalize(),sh:.42+.58*b*b})}return{wood:He(o),leaf:Jt(p)}}function e0(t=44,a=1){let o=dt(311),i=[];for(let c=0;c<t;c++){let f=o()*6.28,n=o()*1.7-.7,u=Math.sqrt(Math.max(0,1-n*n)),m=Z(Math.cos(f)*u,n,Math.sin(f)*u),l=.6+o()*.4;i.push({p:Z(m.x*1.9*l,3.5+m.y*1.5*l,m.z*1.9*l),s:(.85+o()*.35)*a,a:(o()-.5)*2.4,b:o()*6,n:m.clone().add(Z(0,.3,0)).normalize(),sh:.45+.55*Math.max(0,.5+n*.5)})}return{wood:zt(Z(0,-.3,0),Z(0,2.8,0),.15,.09),leaf:Jt(i)}}function Co(){let t=dt(4242),a=[];for(let o=0;o<40;o++){let i=t()*6.28,c=t()*1.5-.5,f=Math.sqrt(Math.max(0,1-c*c)),n=Z(Math.cos(i)*f,c,Math.sin(i)*f),u=.55+t()*.4;a.push({p:n.clone().multiplyScalar(u),s:.4+t()*.18,a:(t()-.5)*2.2,b:i+t(),n:n.clone().add(Z(0,.5,0)).normalize(),sh:.4+.6*Math.max(0,u*(.6+c*.4))})}return Jt(a)}function zo(){let t=dt(77),a=[],o=Z(.35,5.6,.1),i=Z(0,0,0);for(let p=1;p<=9;p++){let d=p/9,s=Z(.35*d*d,5.6*d,.1*d);a.push(zt(i,s,.17-d*.05+.025,.155-d*.05)),i=s}let c=[],f=[],n=[],u=[],m=[];for(let p=0;p<30;p++){let d=p*2.4,s=1.05-p/30*1.35,w=2.5+t()*.4,y=Z(Math.cos(d),0,Math.sin(d)),b=Z(-y.z,0,y.x),M=c.length/3;for(let g=0;g<=7;g++){let E=g/7,C=o.clone().addScaledVector(y,w*E*(1-.15*E)).add(Z(0,s*w*E*.75-w*.62*E*E,0));for(let L of[-1,0,1]){let V=C.clone().addScaledVector(b,L*.46).add(Z(0,Math.abs(L)*(.16-E*.34),0));c.push(V.x,V.y,V.z);let e=Z(0,1,0).addScaledVector(y,E*.5).addScaledVector(b,L*.5).normalize();f.push(e.x,e.y,e.z),n.push(E,L/2+.5);let r=.6+.4*E;m.push(r,r,r)}}for(let g=0;g<7;g++)for(let E of[0,1]){let C=M+g*3+E;u.push(C,C+3,C+1,C+1,C+3,C+4)}}let l=new he;return l.setAttribute("position",new ne(c,3)),l.setAttribute("normal",new ne(f,3)),l.setAttribute("uv",new ne(n,2)),l.setAttribute("color",new ne(m,3)),l.setIndex(u),{wood:He(a),leaf:l}}function Yt(t,a=20){let o=[],i=[];for(let[f,n,u,m,l]of t)for(let p=0;p<a;p++){let d=p/a*6.2832,s=Math.cos(d),w=Math.sin(d);o.push(Math.sign(s)*Math.abs(s)**l*n,(u+m)/2+Math.sign(w)*Math.abs(w)**l*(m-u)/2,f)}for(let f=0;f+1<t.length;f++)for(let n=0;n<a;n++){let u=f*a+n,m=f*a+(n+1)%a;i.push(u,m,u+a,m,m+a,u+a)}let c=new he;return c.setAttribute("position",new ne(o,3)),c.setIndex(i),c.computeVertexNormals(),c}var Kt=(t,a=4)=>{let o=[];for(let i=0;i+1<t.length;i++){let[c,f,n,u]=[t[Math.max(0,i-1)],t[i],t[i+1],t[Math.min(t.length-1,i+2)]];for(let m=0;m<a;m++){let l=m/a;o.push(f.map((p,d)=>{let s=.5*(2*f[d]+(n[d]-c[d])*l+(2*c[d]-5*f[d]+4*n[d]-u[d])*l*l+(3*f[d]-c[d]-3*n[d]+u[d])*l*l*l);return Math.max(Math.min(f[d],n[d])-.02,Math.min(Math.max(f[d],n[d])+.02,s))}))}}return o.push(t.at(-1)),o};function At(){let a=Yt(Kt([[-2.24,.01,.5,.6,.42],[-2.22,.66,.34,.72,.42],[-2.05,.82,.26,.84,.42],[-1.2,.9,.2,.94,.42],[-.2,.91,.2,.97,.42],[1,.91,.2,1,.42],[1.8,.88,.22,1.01,.42],[2.12,.8,.28,.96,.42],[2.24,.66,.38,.86,.42],[2.26,.01,.55,.7,.42]],3),32),o=Yt(Kt([[-1.05,.01,.9,.92,.5],[-1,.72,.84,.95,.5],[-.3,.7,.84,1.36,.5],[.2,.68,.84,1.44,.5],[.9,.67,.84,1.42,.5],[1.5,.68,.84,1.16,.5],[1.75,.6,.84,.98,.5],[1.78,.01,.9,.95,.5]],3),28),i=Yt(Kt([[-.3,.3,1.35,1.368,.6],[-.1,.6,1.34,1.43,.6],[.3,.63,1.35,1.465,.6],[.9,.62,1.34,1.445,.6],[1.14,.45,1.31,1.37,.6]],3),24),c=[],f=[],n=(m,l)=>{m=m.index?m.toNonIndexed():m,m.deleteAttribute("uv");let p=new ee(l),d=m.attributes.position.count,s=new Float32Array(d*3);for(let w=0;w<d;w++)p.toArray(s,w*3);m.setAttribute("color",new ze(s,3)),f.push(m)},u=(m,l,p,d,s,w,y,b=0,M=0,g=0)=>n(new Ge(d,s,w).rotateX(M).rotateZ(g).rotateY(b).translate(m,l,p),y);for(let m of[-1,1]){for(let l of[-1.38,1.36]){c.push(new ge(.33,.33,.22,24).rotateZ(Math.PI/2).translate(m*.815,.33,l)),n(new ge(.395,.395,.05,28).rotateZ(Math.PI/2).translate(m*.882,.36,l),"#0c0c0d"),n(new ge(.235,.235,.02,22).rotateZ(Math.PI/2).translate(m*.922,.33,l),"#3a3d40"),n(new W0(.225,.017,6,24).rotateY(Math.PI/2).translate(m*.932,.33,l),"#c9cdd0");for(let p=0;p<5;p++){let d=p*1.2566;u(m*.934,.33+Math.cos(d)*.115,l+Math.sin(d)*.115,.016,.21,.05,"#c9cdd0",0,d)}}u(m*.6,.69,-2.16,.36,.1,.12,"#eef3f6",m*.42),u(m*.62,.8,2.19,.34,.11,.08,"#8e1414",-m*.38),u(m*.99,.99,-.62,.17,.11,.1,"#1b1c1e"),u(m*.898,.235,0,.03,.07,2,"#141516");for(let l of[-.68,.32,1.02])u(m*.905,.62,l,.014,.5,.012,"#0e0f10");for(let l of[.14,.86])u(m*.914,.78,l,.02,.022,.16,"#c9cdd0");u(m*.672,1.14,.36,.03,.52,.07,"#101113",0,0,m*.16)}return u(0,.6,-2.225,.74,.12,.05,"#101113"),u(0,.4,-2.19,1.1,.1,.08,"#141516"),u(0,.5,-2.245,.48,.1,.02,"#f4f4f0"),u(0,.62,2.25,.48,.11,.03,"#f4f4f0"),u(0,.38,2.2,1.1,.1,.1,"#141516"),{body:He([a,i]),cab:o,wheel:He(c),trim:He(f)}}var de=(t,a,o)=>t+(a-t)*o,Ko=t=>Math.max(0,Math.min(1,t)),xe=(t,a,o)=>{let i=Ko((o-t)/(a-t));return i*i*(3-2*i)},ue={uVol:{value:null},uNight:{value:0},uT:{value:0},uSunK:{value:3.1},uSkyK:{value:.8},uBlue:{value:0},uHide:{value:0},uSun:{value:new le(0,1,0)},uDay:{value:1},uVO:{value:new le(...ht.o)},uVS:{value:new le(...ht.n.map((t,a)=>t*ht.s[a]))}};function pe(t,{pane:a,water:o,leaf:i,macro:c,bare:f}={}){return t.onBeforeCompile=n=>{Object.assign(n.uniforms,ue),o&&(n.uniforms.uDeep={value:o}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;${a?"attribute vec4 aP;attribute vec3 aQ;varying vec4 vP;varying vec3 vQ;varying vec3 vTg;varying vec3 vNw;":""}`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
vW=(modelMatrix*wq).xyz;${a?"vP=aP;vQ=aQ;vNw=normal;vTg=normalize(cross(vec3(0.,1.,0.),normal));":""}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler3D; uniform sampler3D uVol; uniform float uNight,uT,uDay,uHide,uBlue; uniform vec3 uVO,uVS,uSun; varying vec3 vW;${o?"uniform float uDeep;":""}${a?"varying vec4 vP;varying vec3 vQ,vTg,vNw;":""}
vec2 vol(vec3 p){${f?"return vec2(.5,.42);":""}vec3 q=(p-uVO)/uVS; vec3 e=step(vec3(0.),q)*step(q,vec3(1.)); vec2 r=mix(vec2(1.,0.),texture(uVol,q).rg,e.x*e.y*e.z); float hd=smoothstep(2.,17.,p.z*uHide); return mix(r,vec2(max(r.x,.86),0.),hd*step(-27.,p.x)*step(p.x,21.5)*step(abs(p.z),44.));}
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
${o?ea:""}${a?Jo:""}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
vec3 wN=inverseTransformDirection(geometryNormal,viewMatrix); vec2 vv=vol(vW+wN*${i?"1.3":".62"}); float sv=${i?"vv.x":"mix(vv.x,vol(vW+wN*1.9).x,.4)"};
sv=clamp(sv*${i?"1.15+.12":"1.22"},.035,1.);
float il=dot(irradiance,vec3(.3,.55,.15)); irradiance=mix(irradiance,il*vec3(1.06,1.,.93),.66)*sv; irradiance+=(1.-sv)*uDay*vec3(.40,.34,.27)*max(uSun.y,0.)*1.5; irradiance+=uNight*(vec3(.13,.19,.36)*(1.+uBlue*3.2)*sv*(.65+.35*wN.y)+vec3(1.,.6,.3)*vv.y*9.);
${i?"":`vec3 wR=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix); float rv=min(vol(vW+wR*2.5).x*1.5,vol(vW+wR*13.).x*2.); radiance*=${a?"mix(.16,1.,smoothstep(.1,.8,rv))":o?"mix(.3,1.,smoothstep(.1,.7,rv))":"clamp(rv,.08,1.)"};`}${f?"radiance=mix(radiance,dot(radiance,vec3(.3,.55,.15))*vec3(1.08,1.,.9),.8)*.8;":""}`),n.fragmentShader=n.fragmentShader.replace("uniform float uNight,","uniform float uSunK,uSkyK,uNight,").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=mix(1.,${f?"4.2":i?"mix(1.,uSunK,.7)":"uSunK"},uDay); reflectedLight.directSpecular*=mix(1.,2.,uDay);${f||i?"":"reflectedLight.indirectDiffuse*=mix(1.,uSkyK,uDay);"}`),f===2&&(Object.assign(n.uniforms,so),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+io).replace("#include <begin_vertex>",`#include <begin_vertex>
`+co),n.fragmentShader=n.fragmentShader.replace("#include <clipping_planes_pars_fragment>",`#include <clipping_planes_pars_fragment>
`+lo).replace("#include <color_fragment>",`#include <color_fragment>
grainOf(); gA=contact(); diffuseColor.rgb*=gD;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if(vM>-.5) roughnessFactor=clamp(DR[int(vM+.01)]*(1.6-.6*gD),.08,1.);`).replace("reflectedLight.directDiffuse*=","reflectedLight.indirectDiffuse*=gA*mix(vec3(1.06,.97,.88),vec3(1.),gA); reflectedLight.indirectSpecular*=gA; reflectedLight.directDiffuse*=mix(1.,gA,.3); reflectedLight.directDiffuse*=")),i&&(n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
vec3 vv0=normalize(vW-cameraPosition); totalEmissiveRadiance+=diffuseColor.rgb*vec3(.9,.95,.4)*pow(max(dot(vv0,uSun),0.),3.)*.4*uDay;`)),c&&(n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
float mc=vn(vW.xz*.09)*.6+vn(vW.xz*.31+7.)*.4; diffuseColor.rgb*=mix(${c}); `)),a&&(n.fragmentShader=n.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=room();")),o&&(n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_maps>","vec3 wn=waveN(vW.xz); normal=normalize((viewMatrix*vec4(wn,0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=pool(wn);"))},t.customProgramCacheKey=()=>[a,o,i,c,f].map(String).join(),t}var Jo=`
vec3 room(){ vec3 V=normalize(vW-cameraPosition), I=-normalize(vNw); vec3 d=vec3(dot(V,vTg),V.y,max(dot(V,I),.02)); vec2 sz=vP.zw; float lift=vQ.z, dep=vQ.x; vec2 id=floor(vec2(dot(vW-vTg*vP.x,vec3(1.37,0.,2.11))*1.7,(vW.y+.3)/3.3)); float h1=hs(id),h2=hs(id+17.),h3=hs(id+41.);
 float sky=vol(vW-I*1.2).x; vec3 day=vec3(.86,.93,1.)*uDay*(.6+.6*sky); float on=max(step(.34,h1),step(6.,vQ.x))*uNight; vec3 lamp=mix(vec3(1.,.6,.3),vec3(1.,.78,.54),h2)*(.45+.75*h3);
 if(vQ.y>.5) return mix(vec3(.3,.33,.34)*day*.35,lamp*.75,on*.8)*(.8+.2*vP.y/sz.y);
 float W0=-.7-h2*.8,W1=sz.x+.7+h3*.8,H1=max(sz.y+lift+.25,2.7); vec3 p=vec3(vP.x,vP.y+lift,0.); vec3 t; t.x=(d.x>0.?W1-p.x:W0-p.x)/(abs(d.x)<1e-4?1e-4:d.x); t.y=(d.y>0.?H1-p.y:-p.y)/(abs(d.y)<1e-4?1e-4:d.y); t.z=dep/d.z; float m=min(t.x,min(t.y,t.z)); vec3 q=p+d*m, c; float ao=1.;
 if(m==t.z){ c=mix(vec3(.74,.69,.62),vec3(.56,.46,.36),step(.6,h3)); float ax=abs(q.x-mix(W0,W1,.5)),ay=abs(q.y-1.6); if(ax<.75&&ay<.42) c=mix(vec3(.16,.2,.22),vec3(.72,.55,.36),step(.5,h2)*(.4+.6*vn(q.xy*5.+h1*40.))); if(q.y<.82&&ax<1.15) c=vec3(.5,.45,.39)*(.8+.2*step(.44,q.y)); ao=smoothstep(0.,.5,q.y)*.4+.6; }
 else if(m==t.y){ if(d.y>0.){ c=vec3(.86,.84,.8); vec2 g=abs(fract(q.xz/1.5)-.5); c+=lamp*on*9.*smoothstep(.07,.045,length(g)); } else { c=mix(vec3(.5,.36,.24),vec3(.74,.7,.64),step(.5,h3))*(.9+.1*hs(floor(q.xz*vec2(7.,.7)))); if(abs(q.z-dep*.5)<1.&&abs(q.x-mix(W0,W1,.5))<1.3) c=vec3(.6,.56,.5); } }
 else { c=vec3(.78,.74,.68); ao=.85; }
 float fade=exp(-q.z*.5); vec3 o=c*ao*(day*(.05+.5*fade)+on*lamp*(1.05-.1*q.z));
 float cu=min(vP.x,sz.x-vP.x)/sz.x, cw=.1+.13*h2; if(h3<.18) cw=.6; if(sz.y>1.5&&cu<cw&&lift<1.){ float f=.5+.5*sin(vP.x*34.+sin(vP.x*9.)*2.); vec3 cc=mix(vec3(.9,.87,.81),vec3(.66,.58,.49),step(.55,h1)); o=mix(o,cc*(.55+.45*f)*(day*.34+on*lamp*.8),.86); }
 return o; }`,ea=`
vec2 wg(vec2 p,float s,vec2 v){float e=.03;vec2 q=p*s+v*uT;return vec2(vn(q+vec2(e*s,0.))-vn(q-vec2(e*s,0.)),vn(q+vec2(0.,e*s))-vn(q-vec2(0.,e*s)))/(2.*e);}
vec3 waveN(vec2 p){vec2 g=wg(p,1.1,vec2(.25,.18))*.02+wg(p,2.9,vec2(-.4,.33))*.012+wg(p,6.5,vec2(.5,-.6))*.0042; float far=1./(1.+length(vW-cameraPosition)*.018); g*=far; return normalize(vec3(-g.x,1.,-g.y));}
float cau(vec2 p){float a=0.;mat2 r=mat2(.8,-.6,.6,.8);for(int i=0;i<3;i++){p=r*p*1.23+3.1;a+=abs(vn(p+uT*.35+float(i))*2.-1.);}return pow(1.-a/3.,5.)*3.;}
vec3 pool(vec3 n){vec3 V=normalize(vW-cameraPosition),R=refract(V,n,.75);vec2 b=vW.xz+R.xz/max(-R.y,.3)*uDeep;float dist=length(vW-cameraPosition);
 vec2 g=abs(fract(b/.3)-.5);float j=mix(smoothstep(.5,.46,max(g.x,g.y)),.93,smoothstep(20.,70.,dist));vec3 tile=mix(vec3(.55,.72,.74),vec3(.3,.58,.64)+.05*hs(floor(b/.3)),j);if(uDeep<.35)tile=vec3(.035,.04,.042);
 float lane=uDeep>1.?smoothstep(.17,.13,abs(fract((b.y+5.)/2.5)-.5)*2.5):0.;tile=mix(tile,vec3(.05,.17,.24),lane*.8);float path=uDeep*(1.+1./max(-R.y,.3));vec3 ab=exp(-vec3(.42,.09,.06)*path);
 float s=vol(vW+vec3(0.,1.5,0.)).x;vec3 l=uDay*(vec3(.5,.56,.6)*s+max(uSun.y,0.)*.4*(.7+.6*cau(b*1.5)*smoothstep(90.,15.,dist)));l+=uNight*vec3(.4,1.,1.)*(.95+.35*cau(b*1.3))*(uDeep>.35?1.:.25);return tile*ab*l;}`;function be(t,a){let o=t.length,i=new Float32Array(o*72),c=new Float32Array(o*72),f=new Float32Array(o*48),n=new Uint32Array(o*36),u=0,m=0;for(let p of t){let d=[p[3]-p[0],p[4]-p[1],p[5]-p[2]];for(let s=0;s<3;s++)for(let w of[1,-1]){let y=s===0?2:0,b=s===1?2:1,M=u/3,g=a&&d[b]>d[y];for(let[C,L]of[[0,0],[1,0],[1,1],[0,1]]){i[u+s]=p[s+(w>0?3:0)],i[u+y]=p[y+C*3],i[u+b]=p[b+L*3],c[u+s]=w;let V=u/3*2;f[V]=i[u+(g?b:y)],f[V+1]=i[u+(g?y:b)],u+=3}let E=s===2==w>0;n.set(E?[M,M+1,M+2,M,M+2,M+3]:[M,M+2,M+1,M,M+3,M+2],m),m+=6}}let l=new he;return l.setAttribute("position",new ze(i,3)),l.setAttribute("normal",new ze(c,3)),l.setAttribute("uv",new ze(f,2)),l.setIndex(new ze(n,1)),l}function ta(t){let a=[],o=[],i=[],c=[],f=[];t.forEach((u,m)=>{let l=u.n[1],p=-u.n[0],d=Math.hypot(u.x1-u.x0,u.z1-u.z0),s=u.y1-u.y0,w=(u.x0+u.x1)/2,y=(u.z0+u.z1)/2;for(let[M,g]of[[0,0],[1,0],[1,1],[0,1]])a.push(w+l*d*(M-.5),u.y0+s*g,y+p*d*(M-.5)),o.push(u.n[0],0,u.n[1]),i.push(M*d,g*s,d,s),c.push(u.room,u.frost,u.lift);let b=m*4;f.push(b,b+1,b+2,b,b+2,b+3)});let n=new he;for(let[u,m,l]of[["position",a,3],["normal",o,3],["aP",i,4],["aQ",c,3]])n.setAttribute(u,new ne(m,l));return n.setIndex(f),n}var t0={aerial:{n:"Aerial",p:[-104,58,52],t:[3,9,0]},front:{n:"Front",p:[-112,15,0],t:[0,15,0]},side:{n:"Side",p:[8,24,118],t:[0,16,0]},top:{n:"Top",p:[-1,168,0],t:[0,0,0]},entrance:{n:"Entrance",p:[-45,2.3,12],t:[-22,8.2,27]},court:{n:"Pool",p:[-14.6,2.5,3.6],t:[9,4.3,-3.4]},balcony:{n:"Balconies",p:[-16,21,-2],t:[-3,19.5,-18.5]},club:{n:"Clubhouse",p:[15.6,2.9,6.2],t:[33,3.3,-4.6]}};async function Ca(t,{onProgress:a=()=>{},onMove:o=()=>{},hooks:i={on:()=>!1,pick(){},hover(){}},intro:c=1,start:f,hour:n=15}={}){let u=performance.now(),m=[];{let h=a;a=(v,T)=>{m.push(T+" "+Math.round(performance.now()-u)),h(v,T)}}let l=()=>new Promise(h=>setTimeout(h)),p=matchMedia("(pointer: coarse)").matches,d=matchMedia("(prefers-reduced-motion: reduce)").matches,s=new X0({antialias:!0,stencil:!0,powerPreference:"high-performance"}),w=Math.min(devicePixelRatio,p?1.5:2),y=Math.min(w,1.25),b=Math.min(w,1.75),M=y;s.setPixelRatio(M),s.shadowMap.enabled=!0,s.shadowMap.type=w0,s.shadowMap.autoUpdate=!1,s.toneMapping=S0,t.append(s.domElement),Q0(s.domElement),s.domElement.setAttribute("aria-label","Interactive 3D model. Drag to turn, scroll or pinch to zoom."),s.domElement.tabIndex=0;let g=new Tt,E=new q0(36,1,.4,2600),C=new Y0(E,s.domElement);C.enableDamping=!0,C.dampingFactor=.07,C.maxPolarAngle=1.53,C.minDistance=3,C.maxDistance=p||innerWidth<700?320:230,C.zoomToCursor=!0,C.listenToKeyEvents(s.domElement),a(.05,"Reading the plans");let L=Object.keys(Qt),V=p||Math.min(screen.width,innerWidth)<700,e=Promise.all(L.map(h=>go(h,p?4:8,V?"tex/s":"tex")));e.catch(()=>{});let[r]=await Promise.all([fetch("sky.gz").then(h=>{if(!h.ok)throw new Error("sky.gz is missing");return ro(h)})]),x=new k0(new Uint8Array(r),...ht.n);x.format=E0,x.minFilter=x.magFilter=bt,x.unpackAlignment=1,x.needsUpdate=!0,ue.uVol.value=x;let z=vo();await l();let S={},D=await e;for(let h=0;h<L.length;h++){let v=D[h],T=1/v.m;for(let R of["map","normalMap","roughnessMap"])v[R].repeat.set(T,T);let A=L[h]==="grass";S[L[h]]=pe(new ve({map:v.map,normalMap:v.normalMap,roughnessMap:v.roughnessMap,normalScale:new Ve(.9,.9)}),{macro:A?"vec3(.74,.8,.66),vec3(1.16,1.1,1.06),mc":["asphalt","cobble","paver","deckstone","trav","plaster","gravel"].includes(L[h])?"vec3(.91),vec3(1.05),mc":void 0})}a(.6,"Preparing surfaces"),await l();let B=(h,v={})=>pe(new ve({color:h,roughness:.8,...v}));Object.assign(S,{stone:S.white,inside:B("#8a8378"),frame:B("#24231f",{roughness:.42,metalness:.55}),bronze:B("#8a6a40",{roughness:.36,metalness:.85}),pot:B("#4b4742",{roughness:.75}),curb:B("#b9b2a6",{roughness:.9}),paint:B("#e8e5dc",{roughness:.8}),canvas:B("#d8b272",{roughness:.95}),play:B("#d0803f",{roughness:.5}),rail:pe(new ut({color:"#dcebe8",transparent:!0,opacity:.16,roughness:.04,ior:1.75,depthWrite:!1,side:me}))});{let h={map:S.grass.map.clone()};h.map.repeat.set(1/14,1/14),S.land=pe(new ve({map:h.map,roughness:1}),{macro:"vec3(.86,.8,.66),vec3(1.5,1.24,.98),smoothstep(.25,.75,vn(vW.xz*.013)*.65+vn(vW.xz*.05)*.35)"})}let j=pe(new ut({color:"#000000",roughness:.03,ior:2.05,specularColor:"#e6f0f2"}),{pane:1}),U=new Set(["timber","deck"]),ae=new Set(["rail","inside","paint","asphalt","cobble","paver","track","tile","rubber","court","grasscrete"]),Q={A:new We,B:new We},Dt=new R0,fe=new We;g.add(fe),fe.add(Q.A,Q.B);let Xe=(h,v,T,A)=>{let R=(P,k,I)=>{let O;v.length>1?(O=new Ae(P,k,v.length),v.forEach((Y,N)=>O.setMatrixAt(N,Dt.makeTranslation(0,Y,0))),O.computeBoundingSphere()):(O=new $(P,k),O.position.y=v[0]),O.castShadow=I,O.receiveShadow=!0,k===S.rail&&(O.renderOrder=3),A&&(O.userData.kit={ys:v,levels:A}),T.add(O)};for(let[P,k]of Object.entries(h.b))R(be(k,U.has(P)),S[P]??S.white,!ae.has(P));h.panes.length&&R(ta(h.panes),j,!1)};Xe(z.site,[0],fe);let Pe=new We;fe.add(Pe),Xe(z.club,[0],Pe);let oe={A:[],B:[]};z.stacks.forEach(h=>{Xe(h.kit,h.ys,Q[h.wing],h.levels),h.kit.pots.forEach(v=>h.ys.forEach(T=>oe[h.wing].push([v[0],v[1]+T,v[2],v[3],v[4]])))}),a(.68,"Building the two wings"),await l();{let h=z.site.lawn,v=k=>k*.001-65,T=k=>k*.001-55.8,A=new Gt([[h.rect[0],h.rect[1]],[h.rect[2],h.rect[1]],[h.rect[2],h.rect[3]],[h.rect[0],h.rect[3]]].map(([k,I])=>new Ve(v(k),-T(I))));h.holes.forEach(k=>A.holes.push(new Nt([[k[0],k[1]],[k[0],k[3]],[k[2],k[3]],[k[2],k[1]]].map(([I,O])=>new Ve(v(I),-T(O))))));let R=new qt(A).rotateX(-Math.PI/2);R.translate(0,-.03,0);let P=new $(R,S.grass);P.receiveShadow=!0,fe.add(P);for(let k of z.site.ramps){let I=k[2]-k[0],O=Math.atan2(3.63,I),Y=new ft(Math.hypot(I,3.63),k[3]-k[1]).rotateX(-Math.PI/2).rotateZ(-O),N=new $(Y,S.cobble);N.position.set((k[0]+k[2])/2,-1.815,(k[1]+k[3])/2),N.receiveShadow=!0,fe.add(N)}}for(let h of z.site.water){let v=h.r.map((A,R)=>A*.001-(R%2?55.8:65)),T=new $(new ft(v[2]-v[0],v[3]-v[1]).rotateX(-Math.PI/2),pe(new ut({color:"#000000",roughness:.03,ior:1.33}),{water:h.d}));T.position.set((v[0]+v[2])/2,h.y,(v[1]+v[3])/2),fe.add(T)}let ye={};for(let h of["A","B"]){let v=h==="A"?-1:1,T=[18*v,41.8*v].sort((A,R)=>A-R);ye[h]=new $(be([[-25,-.1,T[0],19.4,.06,T[1]]]),S.paver),ye[h].receiveShadow=!0,ye[h].visible=!1,fe.add(ye[h])}let Qe=B("#6d5b49",{roughness:.95}),Ye=h=>pe(new G0({map:To(h),alphaTest:.42,side:me,vertexColors:!0}),{leaf:1}),Ee={leaf:Ye("leaf"),flower:Ye("flower"),frond:Ye("frond")},Ke=new St,Ao=new ee,J=(h,v,T,A,R,P=fe)=>{if(!T.length)return;let k=new Ae(h,v,T.length);return T.forEach((I,O)=>{A(Ke,I,O),Ke.updateMatrix(),k.setMatrixAt(O,Ke.matrix),R&&k.setColorAt(O,R(Ao,O))}),k.castShadow=k.receiveShadow=!0,k.computeBoundingSphere(),P.add(k),k},se=z.P,o0=wo(),a0=o0.trees,Je=(h,v,T)=>{h.position.set(v[0],v[1],v[2]),h.rotation.set(0,T*2.4,0);let A=v[3]/2.05;h.scale.set(A,A*(1.02+T*7%5*.05),A)},et=(h,v)=>h.setHSL(.15+v*37%11*.011,.1+v*13%7*.045,.6+v*29%9*.034),Do=se.tree,n0=e0(),Bo=e0(13,1.75);{let h=a0.filter(T=>Math.hypot(T[0],T[2])<290),v=a0.filter(T=>Math.hypot(T[0],T[2])>=290);for(let T of[J(n0.wood,Qe,h,Je),J(n0.leaf,Ee.leaf,h,Je,et),J(Bo.leaf,Ee.leaf,v,Je,et)])T.castShadow=T.receiveShadow=!1}for(let h=0;h<3;h++){let v=Eo(h+1),T=Do.filter((A,R)=>R%3===h);J(v.wood,Qe,T,Je),J(v.leaf,Ee.leaf,T,Je,et),await l()}for(let h of se.shrub)Math.abs(h[2])>53&&(h[2]-=Math.sign(h[2])*.55),Math.abs(h[0])>62.4&&(h[0]-=Math.sign(h[0])*.55);let ko=Co(),Ro=(h,v,T)=>{h.position.set(v[0],v[1],v[2]),h.rotation.set(0,T*1.7,0),h.scale.setScalar(v[3])};for(let[h,v]of[[se.shrub,fe],[oe.A,Q.A],[oe.B,Q.B]])for(let T of[0,1]){let A=h.filter(P=>!!P[4]==!!T),R=J(ko,T?Ee.flower:Ee.leaf,A,Ro,et,v);R&&v!==fe&&(R.userData.pots=A)}let r0=zo(),s0=(h,v,T)=>{h.position.set(v[0],v[1],v[2]),h.rotation.set(0,T*2.1,0),h.scale.setScalar(v[3]*(1+T%3*.08))};J(r0.wood,Qe,se.palm,s0),J(r0.leaf,Ee.frond,se.palm,s0,et),a(.82,"Planting the garden"),await l();{let h=N=>be(N),v=(N,K)=>{N.position.set(K[0],K[1],K[2]),N.rotation.set(0,K[3]>0?0:Math.PI,0),N.scale.setScalar(1)},T=be([[0,0,-.7,.66,.09,0]]);T.rotateX(.62).translate(0,.33,.02),J(h([[0,.33,0,.66,.42,1.3]]),S.cushion,se.lounger,v),J(T,S.cushion,se.lounger,v),J(be([[-.03,.22,-.5,.03,.32,1.33],[.63,.22,-.5,.69,.32,1.33],[-.03,0,1.15,.03,.25,1.21],[.63,0,1.15,.69,.25,1.21],[-.03,0,-.35,.03,.25,-.29],[.63,0,-.35,.69,.25,-.29]],1),S.timber,se.lounger,v);let A=(N,K)=>{N.position.set(K[0],K[1],K[2]),N.rotation.set(0,0,0),N.scale.setScalar(1)},R=new I0(1.55,.55,8,1,!0).translate(0,2.55,0),P=B("#d2c5ae",{roughness:.95,side:me,flatShading:!0});J(R,P,se.brolly,A),J(new ge(.03,.03,2.7,8).translate(0,1.35,0),S.timber,se.brolly,A);let k=pe(new ve({color:"#f4ead8",emissive:"#ffc27a",emissiveIntensity:0}));S.lamp=k,J(h([[-.05,0,-.05,.05,3.9,.05],[-.05,3.82,-.05,.75,3.9,.05]]),S.frame,se.lamp,A),J(h([[.2,3.78,-.045,.74,3.82,.045]]),k,se.lamp,A),J(h([[-.06,0,-.06,.06,.62,.06],[-.06,.74,-.06,.06,.8,.06]]),S.frame,se.bollard,A),J(h([[-.05,.62,-.05,.05,.74,.05]]),k,se.bollard,A);let I=At(),O=(N,K)=>{N.position.set(K[0],K[1],K[2]),N.rotation.set(0,K[3],0),N.scale.setScalar(1)},Y=["#e9e8e4","#23262a","#8f979c","#5d1f22","#d8d5cd","#1f3347","#b9bdbf"];J(I.body,pe(new ut({roughness:.4,metalness:.35,clearcoat:1,clearcoatRoughness:.05,side:me})),se.car,O,(N,K)=>N.set(Y[K%7])),J(I.cab,B("#0b0d0f",{roughness:.06,metalness:.2,side:me}),se.car,O),J(I.wheel,B("#18181a",{roughness:.7}),se.car,O),J(I.trim,B("#ffffff",{vertexColors:!0,roughness:.3,metalness:.25}),se.car,O);for(let N of[Q.A,Q.B]){let K=[];z.stacks.filter(De=>Q[De.wing]===N).forEach(De=>De.kit.solar&&K.push(...De.kit.solar));let Ot=be([[-.5,-.02,-.95,.5,.02,.95]]).rotateX(.3);{let De=J(Ot,B("#0d1420",{roughness:.32,metalness:.2}),K,A,0,N);De&&(De.userData.pots=K)}}}{let h=new $((()=>{let R=(k,I)=>[[-k,-I],[k,-I],[k,I],[-k,I]].map(O=>new Ve(...O)),P=new Gt(R(2600,2600));return P.holes.push(new Nt(R(64.8,55.6).reverse())),new qt(P).rotateX(-Math.PI/2)})(),S.land);h.position.y=-.25,h.receiveShadow=!0,g.add(h);let v=(R,P,k)=>{let I=new $(be([[R[0],-.4,R[1],R[2],P,R[3]]]),k);I.receiveShadow=!0,g.add(I)};v([-84,-700,-70,700],-.05,S.asphalt),v([-69.8,-700,-65.2,700],.03,S.paver),v([-88,-700,-84.2,700],.03,S.paver);let T=[];for(let R=-400;R<400;R+=9)T.push([-77.1,-.05,R,-76.9,-.035,R+4]);let A=new $(be(T),S.paint);g.add(A),Mo(g,ue,S,o0)}let pt=new je;pt.scale.setScalar(2400),g.add(pt);let Ce=pt.material.uniforms;Ce.rayleigh.value=1.5,Ce.mieCoefficient.value=.0064,Ce.mieDirectionalG.value=.8,Ce.cloudCoverage.value=.36,Ce.cloudDensity.value=.35,Ce.cloudElevation.value=.5;let tt=new $(new V0(2200,32,24),new we({side:ct,transparent:!0,depthWrite:!1,toneMapped:!0,uniforms:{k:{value:0},glow:{value:0},bh:ue.uBlue},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float k,glow,bh;varying vec3 d;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}void main(){float y=max(d.y,0.);vec3 c=mix(vec3(.085,.12,.23),vec3(.012,.022,.06),pow(y,.45));c+=bh*mix(vec3(.34,.33,.42),vec3(.05,.11,.27),pow(y,.38));c+=vec3(.9,.34,.12)*exp(-y*9.)*pow(max(-d.z,0.),2.)*glow;vec3 q=d*260.;float s=step(.9975,h(floor(q)))*smoothstep(.45,.1,length(fract(q)-.5));c+=s*.5*(1.-bh)*smoothstep(.05,.4,y);gl_FragColor=vec4(c,k);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));tt.renderOrder=1,g.add(tt);let Fo=new Z0(s),ot=new Tt,Le=new je;Le.scale.setScalar(900),ot.add(Le);let i0=new Wt({color:"#777"}),c0=new $(new L0(880,32).rotateX(-Math.PI/2),i0);c0.position.y=-6,ot.add(c0);let Bt=new $(new ge(700,700,130,64,1,!0),new we({side:ct,transparent:!0,depthWrite:!1,uniforms:{c:{value:new ee}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c;varying vec3 p;float h(float x){return fract(sin(x*91.7)*437.5);}void main(){float a=atan(p.z,p.x)*26.;float t=mix(h(floor(a)),h(floor(a)+1.),smoothstep(.2,.8,fract(a)));gl_FragColor=vec4(c*(.75+.5*h(floor(a*1.7))),smoothstep(62.,10.,p.y-t*26.));}"}));Bt.position.y=30,ot.add(Bt);for(let h of["rayleigh","mieCoefficient","mieDirectionalG","cloudCoverage","cloudDensity","cloudElevation"])Le.material.uniforms[h].value=Ce[h].value;Le.material.uniforms.showSunDisc.value=0;let X=new j0("#fff",3);X.castShadow=!0,X.shadow.mapSize.setScalar(p?2048:4096),X.shadow.bias=-25e-5,X.shadow.normalBias=.035,X.shadow.radius=2.2,g.add(X,X.target),X.target.position.set(0,8,0),Object.assign(X.shadow.camera,{left:-86,right:86,top:70,bottom:-70,near:10,far:420}),g.fog=new _0("#c9d4dc",.0011);let kt=null,Rt=0,ce=!0,Ft=0,at=new le,_t=h=>{X.shadow.mapSize.x!==h&&(X.shadow.mapSize.setScalar(h),X.shadow.map?.dispose(),X.shadow.map=null,s.shadowMap.needsUpdate=!0)},Pt=p?2048:4096;function mt(h,v=0){Rt=h,Ft++,v&&_t(2048);let T=(h-12.4)*Math.PI/12,A=18.5*Math.PI/180,R=9*Math.PI/180;at.set(Math.cos(A)*Math.sin(R)-Math.sin(A)*Math.cos(R)*Math.cos(T),Math.sin(A)*Math.sin(R)+Math.cos(A)*Math.cos(R)*Math.cos(T),-Math.cos(R)*Math.sin(T)).normalize();let P=Math.asin(at.y)*180/Math.PI,k=xe(-7,14,P),I=1-xe(-4,7,P),O=1-xe(4,32,P);ue.uNight.value=I,ue.uDay.value=de(.012,1,k),ue.uSun.value.copy(at);let Y=at.clone();Y.y<-.07&&(Y.y=-.07),Ce.sunPosition.value.copy(Y),Le.material.uniforms.sunPosition.value.copy(Y),pt.material.uniforms.showSunDisc.value=P>-1?1:0;let N=P<-1;X.color.set(N?"#9fb4d8":"#fff").lerp(new ee("#ff9a52"),N?0:O*.85),ue.uBlue.value=xe(-13,-3,P),tt.material.uniforms.k.value=1-xe(-2,3.5,P),tt.material.uniforms.glow.value=xe(-16,-3,P),tt.visible=P<3.5,Le.visible=P>-1,ot.background=P>-1?null:new ee("#1b2b4d").lerp(new ee("#5a6c96"),ue.uBlue.value).multiplyScalar(.5),X.intensity=N?.55:de(0,3.5,xe(-1,16,P));let K=N?new le(-.5,.75,.42).normalize():at;if(X.position.copy(K).multiplyScalar(210).add(X.target.position),(!v||Ft%3===0)&&(s.shadowMap.needsUpdate=!0),s.toneMappingExposure=de(1,Lt.exp,xe(-5,40,P)),g.environmentIntensity=de(.55,Lt.env,k),g.fog.color.set("#2a3550").lerp(new ee("#c3d0da"),k).lerp(new ee("#e2b48e"),O*k*.65*xe(-2,3,P)).lerp(new ee("#56648a"),ue.uBlue.value*(1-xe(-1,4,P))*.85),i0.color.set("#98937f").multiplyScalar(de(.01,.5,k)),Bt.material.uniforms.c.value.set("#a9a496").multiplyScalar(de(.012,.62,k)),S.lamp.emissiveIntensity=I*5,!v||Ft%12===1){let Ot=kt;kt=Fo.fromScene(ot,0,1,2e3),g.environment=kt.texture,Ot?.dispose()}ce=!0}let l0=B("#0b0d0f",{roughness:.06,metalness:.2,side:me}),f0=B("#18181a",{roughness:.7}),u0=pe(new ve({color:"#ffffff",emissive:"#ffe2b0",emissiveIntensity:0})),h0=pe(new ve({color:"#7d1512",emissive:"#ff2a1c",emissiveIntensity:.2})),_o=new ft(2.6,5.2).rotateX(-Math.PI/2),Po=new Wt({transparent:!0,depthWrite:!1,toneMapped:!1,map:(()=>{let h=document.createElement("canvas");h.width=h.height=64;let v=h.getContext("2d"),T=v.createRadialGradient(32,32,10,32,32,32);return T.addColorStop(0,"rgba(10,12,16,.62)"),T.addColorStop(1,"rgba(10,12,16,0)"),v.fillStyle=T,v.fillRect(0,0,64,64),new Ne(h)})()}),Lt={exp:.47,env:.95};a(.9,"Setting the sun"),await l();let It=!1,d0=0,G=null,vt=0,Ie=0,p0=0,gt=0,xt=0,Lo=h=>h<.5?4*h**3:1-(-2*h+2)**3/2,Oe=null,oa=()=>E.aspect<1?46:36;function Io(h){Oe=h,G=null,h||C.update(),ce=!0}function Oo(h){E.position.set(...h.p),C.target.set(...h.t),E.lookAt(C.target),ce=!0}let Vo=[["A",-25.5,19.9,-42.3,-17.5,39],["B",-25.5,19.9,17.5,42.3,39],["",22,47,-19,20,7]],m0=h=>Vo.some(v=>(!v[0]||Q[v[0]].visible)&&h.x>v[1]&&h.x<v[2]&&h.z>v[3]&&h.z<v[4]&&h.y<v[5]);function v0(h,v){let T=new Be(de(h.a.radius,h.b.radius,v),de(h.a.phi,h.b.phi,v),de(h.a.theta,h.b.theta,v));return new le().setFromSpherical(T).add(new le().lerpVectors(h.c0,h.c1,v))}function nt(h,v,T=2400){Oe=null,h=new le(...h),v=new le(...v);let A=E.aspect;if(A<1.3&&h.distanceTo(v)>60&&h.sub(v).multiplyScalar(Math.min(2.3,1.3/A)).add(v),d||!T){E.position.copy(h),C.target.copy(v),C.update(),G=null,ce=!0;return}let R=E.position.clone().sub(C.target),P=h.clone().sub(v);G={t0:0,ms:T,c0:C.target.clone(),c1:v,a:new Be().setFromVector3(R),b:new Be().setFromVector3(P)};let k=G.b.theta-G.a.theta;k>Math.PI&&(G.b.theta-=6.28319),k<-Math.PI&&(G.b.theta+=6.28319);let I=!1;for(let O=2;O<40&&!I;O++)I=m0(v0(G,O/40));if(I&&s.info.render.frame>2){it(),y0(s.domElement,t,1e3);let O=P.clone().multiplyScalar(1.1),Y=new Be().setFromVector3(O);Y.theta-=.09,G={t0:0,ms:Math.max(1800,T*.8),out:1,c0:v.clone(),c1:v,a:Y,b:new Be().setFromVector3(P)};for(let N=0;N<20;N++)if(m0(v0(G,N/20))){G.a=G.b.clone();break}}}C.addEventListener("start",()=>{G=null,It=!0,o()}),C.addEventListener("end",()=>{It=!1}),C.addEventListener("change",()=>{ce=!0});function rt(){let h=t.clientWidth,v=t.clientHeight;!h||!v||(s.setPixelRatio(M),s.setSize(h,v),E.aspect=h/v,E.fov=h<v?46:36,E.updateProjectionMatrix(),ce=!0)}new ResizeObserver(rt).observe(t),rt();let st=fo({root:fe,scene:g,wings:Q,clubG:Pe,pads:ye,shade:(h=0,v=0,T=1)=>{let A=X.shadow.camera,R=X.position.clone().sub(X.target.position);X.target.position.set(h,8,v),X.target.updateMatrixWorld(),X.position.copy(X.target.position).add(R),Object.assign(A,{left:-86*T,right:86*T,top:70*T,bottom:-70*T}),A.updateProjectionMatrix(),s.shadowMap.needsUpdate=!0,ce=!0},car:At,mats:{CAB:l0,WHEEL:f0},soften:pe,fly:nt,R:s,cam:E,ctl:C,el:t,setHour:mt,still:d,hooks:i,mark:()=>{ce=!0}}),g0=!1,it=()=>{s.render(g,E),st.place()};function x0(h){if(requestAnimationFrame(x0),document.hidden||g0){vt=h;return}let v=Math.min(100,h-vt);if(vt=h,st.step(v),Wo?.(v,t.clientHeight),Oe)Oo(Oe(v));else if(G){G.t0+=v;let T=Math.min(1,G.t0/G.ms),A=G.out?1-(1-T)**3:Lo(T),R=new Be(de(G.a.radius,G.b.radius,A),de(G.a.phi,G.b.phi,A),de(G.a.theta,G.b.theta,A));C.target.lerpVectors(G.c0,G.c1,A),E.position.setFromSpherical(R).add(C.target),ce=!0,T>=1&&(G=null)}if(!G&&!Oe&&C.update(),E.position.y<.6&&(E.position.y=.6),ce){if(Ie&&(Ie=0,gt=xt=0),M!==y&&(G||It||Oe)&&(M=y,rt()),gt++,xt+=v,gt===24){let T=xt/24;T>21&&y>.75&&(y=Math.max(.75,y*.84),T>45&&(b=Math.max(1,b*.8)),M=y,rt()),gt=xt=0,p0=T}}else{let T=Ie;if(Ie+=v,T<160&&Ie>=160&&M!==b)M=b,_t(Pt),rt();else if(T<400&&Ie>=400&&X.shadow.mapSize.x!==Pt)_t(Pt),mt(Rt);else if(d||(d0=(d0+1)%3))return}ce=!1,d||(ue.uT.value+=v*.001),it()}let Wo=d?null:(()=>{let h=At(),v=["#e9e8e4","#23262a","#8f979c","#5d1f22","#1f3347"],T=B("#ffffff",{vertexColors:!0,roughness:.3,metalness:.25}),A=[[-73.9,1,9.5,-180],[-80.3,-1,8.2,120],[-73.9,1,9.5,-20],[-80.3,-1,8.2,-60],[-80.3,-1,8.2,290]],R=A.map((P,k)=>{let I=new We,O=B(v[k],{roughness:.35,metalness:.35,side:me});I.add(new $(h.body,O),new $(h.cab,l0),new $(h.wheel,f0),new $(h.trim,T));let Y=new $(_o,Po);Y.position.y=.03;let N=new $(be([[-.78,.58,-2.3,-.48,.68,-2.2],[.48,.58,-2.3,.78,.68,-2.2]]),u0),K=new $(be([[-.8,.62,2.18,-.5,.72,2.3],[.5,.62,2.18,.8,.72,2.3]]),h0);return I.add(Y,N,K),I.position.set(P[0],-.05,P[3]),I.rotation.y=P[1]>0?Math.PI:0,g.add(I),I});return P=>{let k=1+ue.uNight.value*7;u0.emissiveIntensity=ue.uNight.value*6,h0.emissiveIntensity=.2*k,R.forEach((I,O)=>{let Y=A[O];I.position.z+=Y[1]*Y[2]*P*.001,I.position.z*Y[1]>330&&(I.position.z=-330*Y[1])})}})(),b0={p:f?.p??t0.aerial.p,t:f?.t??t0.aerial.t};nt(...c?[[-150,92,110],[0,4,0]]:[b0.p,b0.t],0),mt(n),await s.compileAsync?.(g,E),m.push("programs "+s.info.programs.length);{let h=[];g.traverse(A=>{A.visible&&(A.isMesh||A.isPoints||A.isLine||A.isSprite)&&h.push(A)});let v=new Set;for(let A of h)for(let R of[A.material].flat())for(let P in R)R[P]?.isTexture&&R[P].image&&v.add(R[P]);for(let A of v){try{s.initTexture(A)}catch{}await l()}h.forEach(A=>{A.visible=!1});let T=A=>{A.forEach(R=>{R.visible=!0}),s.render(g,E),A.forEach(R=>{R.visible=!1})};a(.94,"Setting the sun");for(let A=0;A<h.length;A+=4)T(h.slice(A,A+4)),await l();h.forEach(A=>{A.visible=!0}),s.shadowMap.needsUpdate=!0}it(),a(1,"Ready"),setTimeout(async()=>{let h=st.warm();await s.compileAsync?.(h,E,g).catch(()=>0),g.remove(h),ce=!0},900),requestAnimationFrame(h=>{vt=h,x0(h)});function No(h,v=4096){let T=new $0(2048,{type:wt,generateMipmaps:!0,minFilter:yt,stencilBuffer:!0}),A=new U0(.3,2500,T),R=s.toneMapping;A.position.set(...h),g.add(A),s.toneMapping=M0,A.update(s,g),s.toneMapping=R;let P=new $(new ft(2,2),new we({uniforms:{c:{value:T.texture}},depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform samplerCube c;varying vec2 v;void main(){float a=(v.x-.5)*6.2831853,b=(v.y-.5)*3.1415927;vec3 d=vec3(cos(a)*cos(b),sin(b),sin(a)*cos(b));gl_FragColor=vec4(textureCube(c,d).rgb,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));P.frustumCulled=!1;let k=new Tt;k.add(P);let I=s.getPixelRatio(),O=s.getSize(new Ve);s.setPixelRatio(1),s.setSize(v,v/2,!1),s.render(k,E);let Y=s.domElement.toDataURL("image/webp",.78);return s.setPixelRatio(I),s.setSize(O.x,O.y),g.remove(A),T.dispose(),ce=!0,Y}return{marks:m,drive:Io,get flying(){return!!G},...Object.fromEntries(["pins","pull","open","look","drop","explode","choose","home","faceHome","side"].map(h=>[h,st[h]])),get tray(){return st.tray},sleep(h){g0=h,ce=!0},orbit(h,v=.9){C.autoRotate=h&&!d,C.autoRotateSpeed=v,ce=!0},heading:()=>{let h=C.target.clone().sub(E.position);return(Math.atan2(h.z,h.x)*180/Math.PI+360)%360},fly:nt,setHour:mt,pano:No,get hour(){return Rt},view(h,v){let T=t0[h];nt(T.p,T.t,v)},wing(h){Q.A.visible=h!=="B",Q.B.visible=h!=="A",ue.uHide.value=h==="A"?1:h==="B"?-1:0,ye.A.visible=h==="B",ye.B.visible=h==="A",s.shadowMap.needsUpdate=!0,ce=!0},zoom(h){let v=E.position.clone().sub(C.target).multiplyScalar(h).add(C.target);nt(v.toArray(),C.target.toArray(),350)},CAL:Lt,draw:it,info:()=>({...s.info.render,dpr:M,ms:p0,geo:s.info.memory.geometries,tex:s.info.memory.textures}),cam:E,ctl:C,scene:g,R:s,bench(h=30){let v=s.getContext(),T=new Uint8Array(4),A=performance.now();for(let R=0;R<h;R++)it(),v.readPixels(0,0,1,1,v.RGBA,v.UNSIGNED_BYTE,T);return(performance.now()-A)/h}}}export{t0 as a,Ca as b};
