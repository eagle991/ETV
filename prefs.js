(function(root){'use strict';
const defaults=Object.freeze({showProgramme:true,showCounters:true,showInstallGuidance:true,initialView:'home'}),keys=Object.keys(defaults),views=new Set(['home','channels','main','world']);
function validate(raw){if(!raw||typeof raw!=='object'||Array.isArray(raw)||Object.keys(raw).length!==keys.length||keys.some(k=>!Object.prototype.hasOwnProperty.call(raw,k)))return null;for(const k of keys.slice(0,3))if(typeof raw[k]!=='boolean')return null;if(!views.has(raw.initialView))return null;return Object.freeze(Object.fromEntries(keys.map(k=>[k,raw[k]])))}
function resolve(raw){return validate(raw)||defaults}
function start(prefs,hash,hasChannel){const explicit=String(hash||'').replace(/^#/,''); if(explicit&&['home','channels','main','world','favorites','frequent','views'].includes(explicit)&&!(explicit==='views'&&!prefs.showCounters))return explicit;return hasChannel?'home':prefs.initialView}
const api={defaults,validate,resolve,start};if(typeof module!=='undefined')module.exports=api;else{root.ETV_PREFS=api;root.ETV_DISPLAY_SETTINGS=resolve(root.ETV_CURATION?.settings)}
})(globalThis);
