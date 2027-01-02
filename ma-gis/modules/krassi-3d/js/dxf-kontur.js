export function parseDXF(text){
  const a=text.split(/\r?\n/),out=[];let inEnt=false,e=null,poly=null;
  const flush=()=>{
    if(!e)return;
    const {t,d}=e;
    if(t==='LWPOLYLINE'){
      const z=d.z38||0,p=e.xs.map((x,i)=>[x,e.ys[i],z]);
      if(d.f&1&&p.length)p.push(p[0]);
      out.push({layer:d.layer,p});
    }else if(t==='POLYLINE'){poly={layer:d.layer,p:[],f:d.f||0,z:d.z||0};}
    else if(t==='VERTEX'&&poly){poly.p.push([d.x,d.y,(poly.f&8)?(d.z||0):poly.z]);}
    else if(t==='SEQEND'&&poly){
      if(!(poly.f&80)){if(poly.f&1&&poly.p.length)poly.p.push(poly.p[0]);out.push(poly);}
      poly=null;
    }else if(t==='LINE')out.push({layer:d.layer,p:[[d.x,d.y,d.z||0],[d.x2,d.y2,d.z2||0]]});
    else if(t==='POINT')out.push({layer:d.layer,p:[[d.x,d.y,d.z||0]]});
    e=null;
  };
  for(let i=0;i+1<a.length;i+=2){
    const c=+a[i],v=a[i+1].trim();
    if(c===0){flush();if(v==='ENDSEC')inEnt=false;else if(inEnt)e={t:v,d:{layer:'0'},xs:[],ys:[]};continue;}
    if(c===2&&v==='ENTITIES'){inEnt=true;continue;}
    if(!e)continue;
    const d=e.d,n=+v;
    if(c===8)d.layer=v;else if(c===70)d.f=n;else if(c===38)d.z38=n;
    else if(c===10){d.x=n;e.xs.push(n);}else if(c===20){d.y=n;e.ys.push(n);}
    else if(c===30)d.z=n;else if(c===11)d.x2=n;else if(c===21)d.y2=n;else if(c===31)d.z2=n;
  }
  flush();
  return out.filter(l=>l.p.every(q=>q.every(Number.isFinite)));
}
