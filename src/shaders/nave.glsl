// Nave stone, thin pooling water and candle reflections in world coordinates.
uniform float time,accord;
varying vec3 world;
void main(){
 vec2 p=world.xz;
 float dist=length(world-cameraPosition);
 vec3 view=normalize(cameraPosition-world);
 float fresnel=pow(1.-abs(view.y),3.);
 float r=sin(p.y*27.+3.*sin(p.x*12.+time)+time)*sin(p.y*53.+p.x*8.-time);
 float x=p.x+r*.19;
 float candle=exp(-abs(abs(x)-5.)*2.4)*(.58+.42*cos(p.y*1.3))*(.45+.55*r);
 float path=exp(-abs(x)*1.35)*(.6+.4*r);
 vec2 seam=abs(fract(p*vec2(.53,.36))-.5);
 vec3 c=mix(vec3(.002,.004,.009),vec3(.023,.041,.09),fresnel);
 c*=.66+.34*smoothstep(0.,.022,min(seam.x,seam.y));
 c+=vec3(1.,.43,.09)*(candle*.35+path*(.042+.22*accord))*fresnel;
 c+=vec3(.065,.044,.018)*exp(-90.*abs(abs(p.x)-2.82));
 c=mix(c,vec3(.035,.059,.12),smoothstep(8.,55.,dist));
 gl_FragColor=vec4(c,1.);
}
