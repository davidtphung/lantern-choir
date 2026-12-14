// Shell projected along the nave. Life fades the luminous trailing ripples.
varying vec2 vUv;
uniform float life;
uniform vec3 light;
void main(){
 float d=length(vUv-.5)*2.;
 float a=exp(-180.*abs(d-.92))+.38*exp(-30.*abs(d-.91))+.32*exp(-200.*abs(d-.78));
 gl_FragColor=vec4(light*2.,a*(1.-life));
}
