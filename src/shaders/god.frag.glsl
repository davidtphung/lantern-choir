// Base mineral, emissive rim, resonance and pulse radius in world units.
uniform vec3 stone,light,source;
uniform float time,wake,radius;
varying vec3 vNormal,vView,vWorld;
void main(){
 vec3 n=normalize(vNormal);
 float rim=pow(1.-abs(dot(n,normalize(vView))),3.);
 float wave=exp(-abs(distance(source,vWorld)-radius)*.9);
 vec3 oil=.55+.45*cos(5.*rim+vWorld.y+vec3(0.,2.,4.)+time*.2);
 vec3 color=stone*(.55+.45*n.y)+oil*.12*rim+light*(.07+.64*wake+wave*2.)*(rim+.2+.12*n.y);
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
}
