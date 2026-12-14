// Radius in screen heights. Orbiting ticks and rotating eclipse.
vec3 portal(vec2 p,float radius){
 float d=length(p),a=atan(p.y,p.x);
 float x=abs(d-radius), y=abs(d-radius*1.17);
 float ticks=pow(max(0.,cos(a*80.+time*3.)),16.);
 float rays=pow(max(0.,cos(a*12.-time*2.)),22.);
 float ring=.0025/(x+.001)+.001/(y+.002)+ticks*exp(-y*30.)+rays*exp(-x*11.)*.76;
 return vec3(1.,.59,.19)*ring;
}
