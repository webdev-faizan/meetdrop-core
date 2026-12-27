"use strict";const t=["B","KB","MB","GB","TB"];exports.cn=(...t)=>t.filter(Boolean).join(" "),exports.formatBytes=(o,e=1)=>{if(!Number.isFinite(o)||o<=0)return"0 B";const r=Math.min(Math.floor(Math.log(o)/Math.log(1024)),t.length-1),n=o/Math.pow(1024,r);return`${parseFloat(n.toFixed(e))} ${t[r]}`};
//# sourceMappingURL=index.cjs.map
