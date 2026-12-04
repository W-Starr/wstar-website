// The three PlantIQ GLBs each contain one baked mesh with PBR material groups.
type Accessor = { bufferView: number; byteOffset?: number; componentType: number; count: number; min?: number[]; max?: number[] };
type Primitive = { attributes: { POSITION: number; NORMAL: number }; indices: number; material: number };
type Model = {
  accessors: Accessor[];
  bufferViews: { byteOffset?: number; byteLength: number }[];
  materials: { pbrMetallicRoughness?: { baseColorFactor?: number[] } }[];
  meshes: { primitives: Primitive[] }[];
};

const vertex = `
  attribute vec3 point, normal;
  uniform vec3 center;
  uniform vec2 frame;
  uniform vec3 camera;
  uniform float radius;
  varying vec3 lightNormal;
  void main() {
    float c=cos(camera.x), s=sin(camera.x), u=cos(camera.y), v=sin(camera.y);
    mat3 orbit=mat3(c,-s*v,s*u, 0.,u,v, -s,-c*v,c*u);
    vec3 p=orbit*(point-center)/radius;
    gl_Position=vec4(p.xy*frame*camera.z, -p.z*.3, 1.);
    lightNormal=orbit*normal;
  }`;
const fragment = `
  precision mediump float;
  uniform vec3 albedo;
  varying vec3 lightNormal;
  void main() {
    vec3 n=normalize(lightNormal);
    float key=max(dot(n,normalize(vec3(-.45,.85,.8))),0.);
    float rim=max(dot(n,normalize(vec3(.8,.55,-.45))),0.);
    vec3 linear=albedo*(.39+.67*key+.20*rim);
    gl_FragColor=vec4(pow(linear,vec3(.4545)),1.);
  }`;

// Canvas uses the same mesh on browsers where hardware acceleration is disabled.
function softwareRenderer(el: HTMLCanvasElement, data: ArrayBuffer, model: Model, binary: number) {
  const ctx = el.getContext("2d");
  if (!ctx) throw Error("Canvas unavailable");
  const points: number[] = [];
  const faces: { a:number; b:number; c:number; tint:number[]; light:number[]; depth:number }[] = [];
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  const offset = (a: Accessor) => binary + (model.bufferViews[a.bufferView].byteOffset ?? 0) + (a.byteOffset ?? 0);
  for (const part of model.meshes[0].primitives) {
    const pa = model.accessors[part.attributes.POSITION], na = model.accessors[part.attributes.NORMAL], ia = model.accessors[part.indices];
    const p = new Float32Array(data, offset(pa), pa.count * 3);
    const n = new Float32Array(data, offset(na), na.count * 3);
    const indices = ia.componentType === 5123 ? new Uint16Array(data, offset(ia), ia.count) : new Uint8Array(data, offset(ia), ia.count);
    const tint = model.materials[part.material].pbrMetallicRoughness?.baseColorFactor ?? [1,1,1];
    const base = points.length / 3;
    for (let k = 0; k < p.length; k++) {
      points.push(p[k]); min[k%3] = Math.min(min[k%3],p[k]); max[k%3] = Math.max(max[k%3],p[k]);
    }
    for (let k = 0; k < indices.length; k += 3) {
      const [a,b,c] = [indices[k],indices[k+1],indices[k+2]];
      const light = [0,1,2].map(j => (n[a*3+j] + n[b*3+j] + n[c*3+j]) / 3);
      faces.push({a:(a+base)*3,b:(b+base)*3,c:(c+base)*3,tint,light,depth:0});
    }
  }
  const center = max.map((v,i)=>(v+min[i])/2);
  const radius = Math.max(...max.map((v,i)=>v-min[i])) * .70;
  const p = Float32Array.from(points, (v,i)=>(v-center[i%3])/radius), screen = new Float32Array(p.length);
  return {
    dispose() { faces.length = 0; },
    draw(yaw:number,pitch:number,zoom:number) {
      const w=Math.max(1,Math.round(el.clientWidth)),h=Math.max(1,Math.round(el.clientHeight));
      if(el.width!==w || el.height!==h){el.width=w;el.height=h;}
      ctx.clearRect(0,0,w,h);
      const c=Math.cos(yaw),s=Math.sin(yaw),u=Math.cos(pitch),v=Math.sin(pitch),scale=Math.min(w,h)*zoom/2;
      for(let i=0;i<p.length;i+=3){
        const z=s*p[i]+c*p[i+2];
        screen[i]=w/2+(c*p[i]-s*p[i+2])*scale;
        screen[i+1]=h/2-(u*p[i+1]-v*z)*scale;
        screen[i+2]=v*p[i+1]+u*z;
      }
      for (const f of faces) f.depth=screen[f.a+2]+screen[f.b+2]+screen[f.c+2];
      faces.sort((a,b)=>a.depth-b.depth);
      for (const f of faces) {
        const [x,y,z]=f.light,depth=s*x+c*z;
        const light=.4+.65*Math.max(0,(-.45*(c*x-s*z)+.85*(u*y-v*depth)+.8*(v*y+u*depth))/1.25);
        ctx.fillStyle="rgb("+f.tint.slice(0,3).map(value=>Math.round(255*Math.pow(value*light,.4545))).join(",")+")";
        ctx.beginPath();ctx.moveTo(screen[f.a],screen[f.a+1]);ctx.lineTo(screen[f.b],screen[f.b+1]);ctx.lineTo(screen[f.c],screen[f.c+1]);ctx.closePath();ctx.fill();
      }
    },
  };
}

export function plantRenderer(el: HTMLCanvasElement, data: ArrayBuffer) {
  const header=new DataView(data);
  if (header.getUint32(0,true)!==0x46546c67) throw Error("Invalid model");
  const size=header.getUint32(12,true);
  const model:Model=JSON.parse(new TextDecoder().decode(new Uint8Array(data,20,size)));
  const binary=28+size;
  const gl=el.getContext("webgl",{alpha:true,antialias:true});
  if (!gl) return softwareRenderer(el,data,model,binary);
  const program=gl.createProgram();
  if (!program) throw Error("WebGL unavailable");
  const buffers:WebGLBuffer[]=[];
  const dispose=()=>{buffers.forEach(b=>gl.deleteBuffer(b));gl.deleteProgram(program);};
  try {
    for(const [kind,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]] as const){
      const shader=gl.createShader(kind);
      if(!shader) throw Error("Shader unavailable");
      gl.shaderSource(shader,source);gl.compileShader(shader);gl.attachShader(program,shader);gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error("Shader unavailable");
    gl.useProgram(program);
    const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
    const upload=(accessor:Accessor,target:number)=>{
      const view=model.bufferViews[accessor.bufferView];
      const buffer=gl.createBuffer();if(!buffer) throw Error("Buffer unavailable");
      buffers.push(buffer);gl.bindBuffer(target,buffer);
      gl.bufferData(target,new Uint8Array(data,binary+(view.byteOffset??0),view.byteLength),gl.STATIC_DRAW);
      return buffer;
    };
    const parts=model.meshes[0].primitives.map(part=>{
      const pos=model.accessors[part.attributes.POSITION],norm=model.accessors[part.attributes.NORMAL],indices=model.accessors[part.indices];
      for(let i=0;i<3;i++){min[i]=Math.min(min[i],pos.min![i]);max[i]=Math.max(max[i],pos.max![i]);}
      if(indices.componentType!==gl.UNSIGNED_SHORT && indices.componentType!==gl.UNSIGNED_BYTE) throw Error("Unsupported mesh");
      return {p:upload(pos,gl.ARRAY_BUFFER),n:upload(norm,gl.ARRAY_BUFFER),i:upload(indices,gl.ELEMENT_ARRAY_BUFFER),
        pos,norm,indices,color:model.materials[part.material].pbrMetallicRoughness?.baseColorFactor??[1,1,1,1]};
    });
    const location=(name:string)=>gl.getUniformLocation(program,name);
    const camera=location("camera"),frame=location("frame"),albedo=location("albedo");
    const pt=gl.getAttribLocation(program,"point"),nm=gl.getAttribLocation(program,"normal");
    gl.uniform3f(location("center"),(min[0]+max[0])/2,(min[1]+max[1])/2,(min[2]+max[2])/2);
    gl.uniform1f(location("radius"),Math.max(...max.map((v,i)=>v-min[i]))*.70);
    gl.enableVertexAttribArray(pt);gl.enableVertexAttribArray(nm);gl.enable(gl.DEPTH_TEST);
    return {dispose,draw(yaw:number,pitch:number,zoom:number){
      const ratio=Math.min(window.devicePixelRatio||1,2);
      const w=Math.max(1,Math.round(el.clientWidth*ratio)),h=Math.max(1,Math.round(el.clientHeight*ratio));
      if(el.width!==w || el.height!==h){el.width=w;el.height=h;}
      gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniform3f(camera,yaw,pitch,zoom);gl.uniform2f(frame,Math.min(1,h/w),Math.min(1,w/h));
      for(const part of parts){
        gl.uniform3f(albedo,part.color[0],part.color[1],part.color[2]);
        gl.bindBuffer(gl.ARRAY_BUFFER,part.p);gl.vertexAttribPointer(pt,3,gl.FLOAT,false,0,part.pos.byteOffset??0);
        gl.bindBuffer(gl.ARRAY_BUFFER,part.n);gl.vertexAttribPointer(nm,3,gl.FLOAT,false,0,part.norm.byteOffset??0);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,part.i);gl.drawElements(gl.TRIANGLES,part.indices.count,part.indices.componentType,part.indices.byteOffset??0);
      }
    }};
  } catch(error){dispose();throw error;}
}
