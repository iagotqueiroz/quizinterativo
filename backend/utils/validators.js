function cleanText(v=''){return String(v).trim().replace(/[<>]/g,'').slice(0,255)}
function onlyDigits(v=''){return String(v).replace(/\D/g,'')}
function isEmail(v=''){return !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)}
function validateLead(body){const errors={}; const lead=body.lead||{}; const nome=cleanText(lead.nome); const telefone=onlyDigits(lead.telefone); const email=cleanText(lead.email).toLowerCase(); if(nome.length<2)errors.nome='Informe um nome válido.'; if(telefone.length<10||telefone.length>11)errors.telefone='Informe um WhatsApp válido com DDD.'; if(email&&!isEmail(email))errors.email='Informe um e-mail válido.'; if(!body.consentimento)errors.consentimento='O consentimento é obrigatório.'; return {valid:Object.keys(errors).length===0,errors,data:{nome,telefone,email,respostas:body.respostas||{},utm:body.utm||{},origem:cleanText(body.origem||'')}}}
module.exports={cleanText,onlyDigits,validateLead};
