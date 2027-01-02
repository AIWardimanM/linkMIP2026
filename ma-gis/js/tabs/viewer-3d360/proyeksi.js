(()=>{
/* proyeksi panorama -> equirectangular */
window.mgProj=(img,mode,buf)=>{const W=img.width,H=img.height,c=document.createElement("canvas"),g=c.getContext("2d");
 if(mode=="spherical"||mode=="unknown")return img;
 if(mode=="c360"||mode=="c180"){const fw=mode=="c360"?W:W*2;c.width=Math.min(4096,fw);const s=c.width/fw,h=c.width/2;c.height=h;g.drawImage(img,(c.width-W*s)/2,(h-H*s)/2,W*s,H*s);return c}
 if(mode=="gpano"){const t=new TextDecoder("latin1").decode(buf.slice(0,262144)),n=k=>+(t.match(new RegExp("GPano:"+k+'(?:="|>)(\\d+)'))||[])[1];
  const fw=n("FullPanoWidthPixels");if(!fw){alert("Foto ini tidak punya metadata GPano.");return img}
  c.width=Math.min(4096,fw);const s=c.width/fw,aw=n("CroppedAreaImageWidthPixels")||W;c.height=c.width/2;
  g.drawImage(img,(n("CroppedAreaLeftPixels")||0)*s,(n("CroppedAreaTopPixels")||0)*s,aw*s,(n("CroppedAreaImageHeightPixels")||H)*s);return c}
 const strip=mode=="strip",n=strip?W/6:W/4,src=document.createElement("canvas");src.width=W;src.height=H;const sg=src.getContext("2d");sg.drawImage(img,0,0);
 const p=sg.getImageData(0,0,W,H).data,w=2048,h=1024;c.width=w;c.height=h;const o=g.createImageData(w,h);
 /* urutan muka: kanan,kiri,atas,bawah,depan,belakang */
 const at=strip?[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0]]:[[2,1],[0,1],[1,0],[1,2],[1,1],[3,1]];
 for(let j=0;j<h;j++){const la=(.5-(j+.5)/h)*Math.PI;for(let i=0;i<w;i++){const lo=((i+.5)/w-.5)*2*Math.PI,x=Math.cos(la)*Math.sin(lo),y=Math.sin(la),z=Math.cos(la)*Math.cos(lo),X=Math.abs(x),Y=Math.abs(y),Z=Math.abs(z);
  let F,u,v;if(X>=Y&&X>=Z){F=x>0?0:1;u=(x>0?-z:z)/X;v=-y/X}else if(Y>=Z){F=y>0?2:3;u=x/Y;v=(y>0?z:-z)/Y}else{F=z>0?4:5;u=(z>0?x:-x)/Z;v=-y/Z}
  const sx=Math.floor((at[F][0]+Math.min(.999,(u+1)/2))*n),sy=Math.floor((at[F][1]+Math.min(.999,(v+1)/2))*n),s=(sy*W+sx)*4,d=(j*w+i)*4;
  o.data[d]=p[s];o.data[d+1]=p[s+1];o.data[d+2]=p[s+2];o.data[d+3]=255}}
 g.putImageData(o,0,0);return c};
})();
