const t=(...t)=>t.filter(Boolean).join(" "),o=["B","KB","MB","GB","TB"],e=(t,e=1)=>{if(!Number.isFinite(t)||t<=0)return"0 B";const n=Math.min(Math.floor(Math.log(t)/Math.log(1024)),o.length-1),r=t/Math.pow(1024,n);return`${parseFloat(r.toFixed(e))} ${o[n]}`};export{t as cn,e as formatBytes};
//# sourceMappingURL=index.js.map
