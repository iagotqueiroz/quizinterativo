export function getUtm(){const p=new URLSearchParams(location.search),o={}; ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(k=>o[k]=p.get(k)||''); return o}
export function track(event,params={}){window.dataLayer=window.dataLayer||[]; window.dataLayer.push({event,...params}); /* Adicione aqui Meta Pixel, GA4 ou GTM reais. */}
