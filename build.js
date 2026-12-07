// Dijalankan Vercel saat build: menulis config.js dari Environment Variables.
const fs=require('fs');
const cfg={SUPABASE_URL:process.env.SUPABASE_URL||'',SUPABASE_ANON_KEY:process.env.SUPABASE_ANON_KEY||''};
fs.writeFileSync('config.js','window.APP_CONFIG='+JSON.stringify(cfg)+';\n');
console.log('config.js dibuat. Supabase '+(cfg.SUPABASE_URL?'terkonfigurasi':'BELUM dikonfigurasi (mode lokal)'));
