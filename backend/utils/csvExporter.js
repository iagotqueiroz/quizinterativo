function esc(v){return `"${String(v??'').replace(/"/g,'""')}"`}
function toCsv(rows){const h=['id','nome','telefone','email','data_criacao','nivel_diagnostico','objetivo','principal_obstaculo','intencao_inicio','utm_source','utm_medium','utm_campaign'];return [h.join(','),...rows.map(r=>h.map(k=>esc(r[k])).join(','))].join('\n')}
module.exports={toCsv};
