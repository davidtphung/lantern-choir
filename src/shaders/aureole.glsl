// An engraved halo behind each singer. Derivatives keep hairlines stable in flight.
varying vec2 vUv;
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
}
