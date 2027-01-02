(()=>{
/* UTM WGS84 */
const a=6378137,f=1/298.257223563,e2=f*(2-f),p=e2/(1-e2),k=.9996,R=Math.PI/180,
A0=1-e2/4-3*e2*e2/64-5*e2**3/256;
function toLL(x,y,z,s){x-=5e5;if(s)y-=1e7;const m=y/k/(a*A0),e=(1-Math.sqrt(1-e2))/(1+Math.sqrt(1-e2)),
 q=m+(1.5*e-27*e**3/32)*Math.sin(2*m)+(21*e*e/16-55*e**4/32)*Math.sin(4*m)+151*e**3/96*Math.sin(6*m)+1097*e**4/512*Math.sin(8*m),
 S=Math.sin(q),C=Math.cos(q),T=(S/C)**2,c=p*C*C,N=a/Math.sqrt(1-e2*S*S),r=a*(1-e2)/(1-e2*S*S)**1.5,D=x/(N*k);
 return[(q-N*(S/C)/r*(D*D/2-(5+3*T+10*c-4*c*c-9*p)*D**4/24+(61+90*T+298*c+45*T*T-252*p-3*c*c)*D**6/720))/R,
 z*6-183+(D-(1+2*T+c)*D**3/6+(5-2*c+28*T-3*c*c+8*p+24*T*T)*D**5/120)/C/R]}
function toUTM(la,lo,z,s){const q=la*R,S=Math.sin(q),C=Math.cos(q),T=(S/C)**2,c=p*C*C,N=a/Math.sqrt(1-e2*S*S),A=(lo-(z*6-183))*R*C,
 M=a*(A0*q-(3*e2/8+3*e2*e2/32+45*e2**3/1024)*Math.sin(2*q)+(15*e2*e2/256+45*e2**3/1024)*Math.sin(4*q)-35*e2**3/3072*Math.sin(6*q));
 return[5e5+k*N*(A+(1-T+c)*A**3/6+(5-18*T+T*T+72*c-58*p)*A**5/120),
 (s?1e7:0)+k*(M+N*(S/C)*(A*A/2+(5-T+9*c+4*c*c)*A**4/24+(61-58*T+T*T+600*c-330*p)*A**6/720))]}
const dms=(v,h)=>{let t=Math.round(Math.abs(v)*36e5)/1000,d=Math.floor(t/3600),m=Math.floor(t%3600/60);return`${d}° ${m}' ${(t%60).toFixed(3)}" ${h[v<0?1:0]}`};
window.UTM={toLL,toUTM,dms};
})();
