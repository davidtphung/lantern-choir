// Endpoints in screen heights, lock/beat/flight in [0,1], realm tint in linear RGB.
uniform vec2 lantern,shrine;
uniform vec3 chord;
uniform float lock,beat,flight,still;

vec3 resonance(vec2 p){
  vec2 line=shrine-lantern;
  float span=max(.001,length(line));
  vec2 axis=line/span;
  vec2 local=p-lantern;
  float s=clamp(dot(local,axis)/span,0.,1.);
  float transverse=dot(local,vec2(-axis.y,axis.x));
  float envelope=sin(3.141593*s);
  float motion=time*(1.-still);
  vec3 light=vec3(0.);
  if(lock>0.005 && abs(transverse)<.12 && envelope>0.){
    // Three standing waves, one per voice. The outer strings converge on the beat.
    for(int i=-1;i<=1;i++){
      float n=float(i);
      float wave=sin(s*12.566+motion*2.4+n*2.09);
      float path=envelope*(n*(.021+.013*(1.-beat))+.016*wave);
      float distanceToString=abs(transverse-path);
      float fine=exp(-distanceToString*680.);
      float glow=exp(-distanceToString*104.);
      float dash=pow(.5+.5*cos(s*55.-motion*9.+n),6.);
      light+=mix(chord,vec3(1.,.86,.49),.52+n*.29)*lock*envelope
        *((.26+beat*.38+dash)*fine+.13*glow);
    }
  }
  if(flight>0.){
    vec2 q=p-mix(lantern,shrine,flight);
    float r=length(q),fadeIn=sin(flight*3.141593);
    float ring=abs(r-.047*fadeIn);
    float wave=exp(-ring*375.)*.48+exp(-r*70.)*2.8;
    light+=chord*mix(wave,exp(-length(p-shrine)*28.)*.5,still);
  }
  return light;
}
