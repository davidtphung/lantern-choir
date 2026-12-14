#include "tunnel.glsl"
#include "halo.glsl"
// Linear HDR scene, depth, thresholded bloom pyramid and KTX2 grain.
uniform sampler2D base,depthMap,bright,grain;
uniform vec2 resolution;
uniform float bloom,speed,trip,halo,flash,fade,focus,quiet;
varying vec2 vUv;
void main(){
 vec2 v=vUv-.5,p=v*vec2(resolution.x/resolution.y,1.);
 vec2 uv=.5+v*(1.+.17*halo);
 float d=texture2D(depthMap,uv).r;
 float distanceZ=9./(180.-d*179.95);
 float coc=smoothstep(focus+4.,focus+38.,distanceZ)*1.4;
 vec3 c=texture2D(base,uv).rgb;
 if(quality>2.&&coc>.01){
   vec2 b=coc/resolution;
   c=(c*2.+texture2D(base,uv+b).rgb+texture2D(base,uv-b).rgb+texture2D(base,uv+vec2(b.x,-b.y)).rgb+texture2D(base,uv+vec2(-b.x,b.y)).rgb)/6.;
 }
 vec3 glow=textureLod(bright,uv,1.).rgb+textureLod(bright,uv,3.).rgb*1.42+textureLod(bright,uv,5.).rgb*2.2;
 vec2 ray=uv-vec2(.5,.63);
 for(int i=1;i<=8;i++)glow+=textureLod(bright,uv-ray*float(i)*.045,3.).rgb*.052;
 c+=glow*bloom*(1.+speed*1.72);
 if(speed>.01){
   vec3 blur=vec3(0.);
   for(int i=0;i<9;i++)blur+=texture2D(base,uv-v*float(i)*.028*speed).rgb;
   c=mix(c,blur/9.+glow,.55*speed);
   c.rb+=vec2(texture2D(base,uv+v*.026*speed).r,texture2D(base,uv-v*.026*speed).b)*.42*speed;
 }
 if(halo>0.)c+=portal(p,.15*halo+.68*pow(halo,8.))*min(halo*5.,1.);
 if(trip>.001)c=mix(c,tunnel(p)+.24*c,trip);
 c*=1.-dot(v,v)*(.87-.7*quiet);
 c=mix(c,vec3(2.),flash);
 c=mix(c,vec3(.001),fade);
 c+=.027*quiet;
 c=pow(max(vec3(0.),c),vec3(.94));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(texture2D(grain,gl_FragCoord.xy/128.+fract(time*2.)).r-.5)*.033;
}
