// Polar stained glass. bands = bass, voice and air from the master FFT.
uniform vec3 bands;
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
