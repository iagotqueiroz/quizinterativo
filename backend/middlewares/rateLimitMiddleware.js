const rateLimit=require('express-rate-limit');
exports.leadLimiter=rateLimit({windowMs:15*60*1000,limit:20,standardHeaders:true,legacyHeaders:false,message:{message:'Muitas tentativas. Tente novamente em alguns minutos.'}});
exports.loginLimiter=rateLimit({windowMs:15*60*1000,limit:8,standardHeaders:true,legacyHeaders:false,message:{message:'Muitas tentativas de login. Aguarde alguns minutos.'}});
