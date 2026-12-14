// World direction, elapsed seconds, horizon and nebula colours.
varying vec3 dir;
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
}
