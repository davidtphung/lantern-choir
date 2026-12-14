// Wake spreads the ribs; time gives each shard an independent tide.
uniform float time,wake;
varying vec3 vNormal,vView,vWorld;
void main(){
 vec4 p=instanceMatrix*vec4(position,1.);
 float id=float(gl_InstanceID);
 p.y+=sin(time*.8+id)*(.05+.17*wake)+wake*.48;
 p.x*=1.+.15*wake+.02*sin(time);
 vec4 world=modelMatrix*p;
 vWorld=world.xyz;vView=cameraPosition-world.xyz;
 vNormal=mat3(modelMatrix)*transpose(inverse(mat3(instanceMatrix)))*normal;
 gl_Position=projectionMatrix*viewMatrix*world;
}
