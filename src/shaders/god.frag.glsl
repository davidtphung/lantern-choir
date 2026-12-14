// Base mineral, emissive rim, resonance and pulse radius in world units.
uniform vec3 stone,light,source;
uniform float time,wake,radius;
varying vec3 vNormal,vView,vWorld;
void main(){
 vec3 n=normalize(vNormal);
 float rim=pow(1.-abs(dot(n,normalize(vView))),3.);
 float wave=exp(-abs(distance(source,vWorld)-radius)*.9);
 vec3 oil=.55+.45*cos(5.*rim+vWorld.y+vec3(0.,2.,4.)+time*.2);
 vec3 key=normalize(vec3(-.56,.78,.3));
 float metallic=pow(max(0.,dot(n,normalize(key+normalize(vView)))),18.);
 float veins=pow(.5+.5*sin(vWorld.y*8.-time*1.4+vWorld.x*1.2),8.);
 vec3 color=stone*(.55+.45*n.y)+oil*.12*rim+light*(.055+.47*wake+wave*2.)*(rim+.2+.12*n.y);
 color+=light*(.52*metallic+veins*rim*(.19+.65*wake));
 color+=vec3(.13,.18,.26)*max(0.,dot(key,n))*.65;
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
}
