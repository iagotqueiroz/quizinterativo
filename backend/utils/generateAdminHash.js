const bcrypt=require('bcryptjs'); const pass=process.argv[2]; if(!pass){console.log('Uso: npm run admin:hash -- SuaSenhaForte');process.exit(1)} bcrypt.hash(pass,12).then(console.log);
