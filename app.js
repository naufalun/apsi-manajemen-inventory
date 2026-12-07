'use strict';
const IC={home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',box:'<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>',pen:'<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13 7l4 4"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',in:'<path d="M4 8h16v12H4z"/><path d="M3 4h18v4H3z"/><path d="M12 11v6M9 14l3 3 3-3"/>',out:'<path d="M4 8h16v12H4z"/><path d="M3 4h18v4H3z"/><path d="M12 17v-6M9 14l3-3 3 3"/>',scale:'<path d="M12 4v16M5 20h14M5 7h14"/><path d="M5 7l-3 7a3 3 0 006 0L5 7zM19 7l-3 7a3 3 0 006 0l-3-7z"/>',ret:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/>',note:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',logout:'<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>',back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',warn:'<path d="M12 3l10 18H2L12 3z"/><path d="M12 10v5M12 18v.01"/>',ban:'<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',ok:'<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',fac:'<path d="M3 21V9l6 4V9l6 4V4h6v17z"/><path d="M8 17h2M14 17h2"/>',tag:'<path d="M3 12V3h9l9 9-9 9-9-9z"/><circle cx="8" cy="8" r="1.4"/>',lines:'<path d="M4 7h16M4 12h16M4 17h10"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="3"/><path d="M8 11V8a4 4 0 018 0v3"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',up:'<path d="M12 19V5M6 11l6-6 6 6"/>',down:'<path d="M12 5v14M6 13l6 6 6-6"/>',chev:'<path d="M6 9l6 6 6-6"/>',bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0012 3z"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
const PRD=[['BKA-100','Botol Kaca Amber 100 ml','Botol'],['BKB-250','Botol Kaca Bening 250 ml','Botol'],['BPT-500','Botol PET 500 ml','Botol'],['BPP-030','Botol Pipet 30 ml','Botol'],['BSP-060','Botol Spray 60 ml','Botol'],['TUT-028','Tutup Flip-Top 28 mm','Tutup']];
const PEL0=['CV Herbal Sehat Nusantara','PT Jamu Sejahtera Abadi','UD Sari Wangi'];
const CFG=window.APP_CONFIG||{},SBON=!!(CFG.SUPABASE_URL&&CFG.SUPABASE_ANON_KEY&&window.supabase),sb=SBON?window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY):null;let DIRTY=false,BASE=null,LAST='',BUSYF=false;
const KEY='stokgudang_prima_v1',MIN=200,PEND='Menunggu penetapan status';
const R={KG:{n:'Kepala Gudang',d:'Catat barang masuk, keluar (termasuk ke stamping), dan koreksi stok.',nav:[['home','Beranda','home'],['stok','Stok','box'],['produk','Produk','tag'],['catat','Catat','pen'],['riwayat','Riwayat','clock'],['profil','Profil','user']]},
QC:{n:'Bagian QC',d:'Catat retur, tetapkan status retur, isi tanggal produksi dan hasil pemeriksaan.',nav:[['home','Beranda','home'],['stok','Stok','box'],['produk','Produk','tag'],['qc','Kerja QC','search'],['riwayat','Riwayat','clock'],['profil','Profil','user']]},
MG:{n:'Manajemen',d:'Pantau stok terbaru, riwayat, dan laporan. Tanpa hak mengubah data.',nav:[['home','Beranda','home'],['stok','Stok','box'],['produk','Produk','tag'],['riwayat','Riwayat','clock'],['laporan','Laporan','chart'],['profil','Profil','user']]}};
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=n=>new Intl.NumberFormat('id-ID').format(n),fd=d=>d?new Date(d).toLocaleDateString('id-ID',{day:'2-digit',month:'short',year:'numeric'}):'-';
const dd=o=>{const d=new Date();d.setDate(d.getDate()+o);return d.toISOString().slice(0,10)},today=()=>dd(0);
let S,view='home',q={s:'',j:'',a:'',b:''};
const save=()=>{DIRTY=true;if(!SBON)localStorage.setItem(KEY,JSON.stringify(S))};
const UK='stokgudang_users_v1',hs=s=>{let a=3735928559,b=1103547991;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);return(a>>>0).toString(16)+(b>>>0).toString(16)};
const DEF=[['kepala.gudang','Gudang#2026','KG','Kepala Gudang'],['qc.prima','QcPrima#2026','QC','Petugas QC'],['manajemen','Manajer#2026','MG','Manajemen']];
let U;try{U=JSON.parse(localStorage.getItem(UK))}catch(e){}
if(!U||!U.length){U=DEF.map(([u,p,r,n])=>({u,h:hs('sgp:'+p),r,n}));localStorage.setItem(UK,JSON.stringify(U))}
const saveU=()=>{DIRTY=true;if(!SBON)localStorage.setItem(UK,JSON.stringify(U))};
let cur=null,fails=0,lock=0,idle;
function enter(x){cur=x;S.role=x.r;resetIdle()}
function resetIdle(){clearTimeout(idle);if(cur)idle=setTimeout(()=>{out();toast('Sesi berakhir karena tidak aktif 10 menit',1)},600000)}
['click','keydown','touchstart'].forEach(e=>addEventListener(e,resetIdle));
const tot=k=>S.batches.filter(b=>!k||b.kode===k).reduce((a,b)=>a+b.qty,0);
const items=()=>S.produk.map(p=>[p.kode,p.nama]);
const fifo=k=>S.batches.filter(b=>b.kode===k&&b.qty>0).sort((a,b)=>a.prod.localeCompare(b.prod));
const lvl=(n,m=MIN)=>n<=0?['b-no','Habis']:n<m?['b-lo','Menipis']:['b-ok','Aman'];
const pr=k=>S.produk.find(p=>p.kode===k)||{},mn=k=>Number.isInteger(pr(k).min)?pr(k).min:MIN;
// ===== ENGINE STOK: satu-satunya fungsi yang mengubah jumlah stok =====
function applyTx(t){
 const b=S.batches.find(x=>x.id===t.batchId);if(!b)throw Error('Batch barang tidak ditemukan.');
 const before=b.qty;let delta;
 if(t.jenis==='Penyesuaian Stok'){delta=t.jumlah-before;if(!delta)throw Error('Tidak ada selisih. Jumlah fisik sama dengan stok sistem.')}
 else delta=(t.jenis==='Keluar'?-1:1)*t.jumlah;
 if(before+delta<0)throw Error('Stok tidak cukup. Tersedia '+fmt(before)+', diminta '+fmt(-delta)+'.');
 const snap=JSON.stringify(S),tg=t.tanggal||today(),pre='TRX-'+tg.replace(/-/g,'')+'-';
 try{b.qty=before+delta;const n=S.tx.filter(x=>x.id.startsWith(pre)).length+1;
  S.tx.unshift({id:pre+String(n).padStart(3,'0'),jenis:t.jenis,batchId:b.id,kode:b.kode,nama:b.nama,prod:b.prod,delta,before,after:b.qty,asal:t.asal||'',alasan:t.alasan||'',bukti:t.bukti||'',user:t.user||(cur?cur.n+' ('+cur.u+')':'Sistem'),waktu:t.waktu||new Date().toISOString(),tanggal:tg,cat:t.cat||'',pel:t.pel||'',sj:t.sj||''});save()}
 catch(e){S=JSON.parse(snap);throw Error('Gagal menyimpan. Perubahan dibatalkan dan stok tidak berubah.')}
}
function addRetur(r){const x={id:'RTR-'+String(S.retur.length+1).padStart(3,'0'),status:PEND,ket:'',...r};S.retur.unshift(x);save()}
function setStatus(id,status,ket){const r=S.retur.find(x=>x.id===id);
 if(r.status!==PEND)throw Error('Status sudah final dan tidak dapat diubah.');
 if(status==='Dapat digunakan')applyTx({jenis:'Retur Dapat Digunakan',batchId:r.batchId,jumlah:r.jumlah,asal:r.id,tanggal:today()});
 r.status=status;r.ket=ket;save()}
function seed(){const role=S&&S.role;S={role:null,batches:[],tx:[],retur:[],qc:[],pelanggan:[...PEL0],produk:PRD.map(([kode,nama,kat])=>({kode,nama,kat,min:kat==='Tutup'?300:MIN,cat:'',foto:''}))};
 [['BKA-100','Botol Kaca Amber 100 ml'],['BKB-250','Botol Kaca Bening 250 ml'],['BPT-500','Botol PET 500 ml'],['BPP-030','Botol Pipet 30 ml'],['BSP-060','Botol Spray 60 ml']].forEach(([kode,nama],k)=>{
  [[-30,600],[-12,450]].forEach(([o,qt],j)=>{const id='B'+(k*2+j+1);S.batches.push({id,kode,nama,prod:dd(o),qty:0});applyTx({jenis:'Masuk',batchId:id,jumlah:qt-k*30,asal:'Produksi',tanggal:dd(o+1),user:'Kepala Gudang'})})});
 applyTx({jenis:'Keluar',batchId:'B1',jumlah:250,asal:'Pengiriman Pelanggan',pel:PEL0[0],sj:'SJ-DEMO',tanggal:dd(-9),user:'Kepala Gudang'});
 applyTx({jenis:'Keluar',batchId:'B5',jumlah:150,asal:'Stamping',tanggal:dd(-5),user:'Kepala Gudang'});
 applyTx({jenis:'Keluar',batchId:'B7',jumlah:390,asal:'Pengiriman Pelanggan',pel:PEL0[0],sj:'SJ-DEMO',tanggal:dd(-3),user:'Kepala Gudang'});
 applyTx({jenis:'Masuk',batchId:'B5',jumlah:100,asal:'Kembali dari Stamping',tanggal:dd(-2),user:'Kepala Gudang'});
 applyTx({jenis:'Penyesuaian Stok',batchId:'B3',jumlah:S.batches[2].qty-12,alasan:'Selisih hasil hitung fisik',bukti:'BA-Opname-04',tanggal:dd(-1),user:'Kepala Gudang'});
 addRetur({batchId:'B2',jumlah:30,tanggal:dd(-4),alasan:'Botol retak dari pelanggan',kondisi:'Retak di leher botol'});
 addRetur({batchId:'B4',jumlah:20,tanggal:dd(-2),alasan:'Salah ukuran',kondisi:'Utuh, tidak rusak'});
 addRetur({batchId:'B6',jumlah:15,tanggal:dd(-1),alasan:'Label bergeser',kondisi:'Perlu dicek ulang'});
 setStatus('RTR-002','Dapat digunakan','Utuh, dikembalikan ke stok');setStatus('RTR-001','Reject','Retak, dimusnahkan');
 S.qc=[{id:'QC-001',batchId:'B8',lolos:430,reject:20,ket:'Goresan pada badan botol',tanggal:dd(-3)},{id:'QC-002',batchId:'B9',lolos:395,reject:0,ket:'',tanggal:dd(-1)}];
 S.role=role;save()}
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!S.batches)seed();
if(!S.pelanggan)S.pelanggan=[...PEL0];
if(!S.produk)S.produk=[...new Map(S.batches.map(b=>[b.kode,b.nama]))].map(([kode,nama])=>({kode,nama,kat:/tutup/i.test(nama)?'Tutup':'Botol',min:MIN,cat:'',foto:''}));
S.role=null;{const x=U.find(y=>y.u===sessionStorage.getItem('sgp_sess'));if(x)enter(x)}
// ===== DATABASE (Supabase): state S dan U disinkronkan ke tabel PostgreSQL =====
const PK={products:'kode',customers:'nama',batches:'id',transactions:'id',returns:'id',qc_checks:'id',users:'username'},ORD=Object.keys(PK);
const rowsOf=()=>({products:S.produk.map(p=>({kode:p.kode,nama:p.nama,kat:p.kat,min_stok:p.min,cat:p.cat||'',foto_url:p.foto||''})),customers:S.pelanggan.map(n=>({nama:n})),
 batches:S.batches.map(b=>({id:b.id,kode:b.kode,nama:b.nama,prod_date:b.prod})),
 transactions:S.tx.map(t=>({id:t.id,jenis:t.jenis,batch_id:t.batchId,kode:t.kode,nama:t.nama,prod_date:t.prod,delta:t.delta,qty_before:t.before,qty_after:t.after,asal:t.asal||'',alasan:t.alasan||'',bukti:t.bukti||'',cat:t.cat||'',pel:t.pel||'',sj:t.sj||'',user_name:t.user,tanggal:t.tanggal,waktu:t.waktu})),
 returns:S.retur.map(r=>({id:r.id,batch_id:r.batchId,jumlah:r.jumlah,tanggal:r.tanggal,alasan:r.alasan,kondisi:r.kondisi,pel:r.pel||'',sj:r.sj||'',status_qc:r.status,ket:r.ket||''})),
 qc_checks:S.qc.map(c=>({id:c.id,batch_id:c.batchId,lolos:c.lolos,reject:c.reject,ket:c.ket||'',tanggal:c.tanggal})),
 users:U.map(u=>({username:u.u,pass_hash:u.h,role:u.r,nama:u.n}))});
const baseOf=()=>{const r=rowsOf();return Object.fromEntries(ORD.map(t=>[t,new Map(r[t].map(x=>[x[PK[t]],x]))]))};
const ck=async p=>{const{error}=await p;if(error)throw error};
const dbErr=e=>{const m=String(e&&e.message||e);return /fetch|network|load failed/i.test(m)?'Koneksi internet bermasalah.':/duplicate key/i.test(m)?'Data sudah berubah di perangkat lain (ID bentrok).':/batches_qty_check/i.test(m)?'Stok di database tidak cukup (kemungkinan sudah berubah di perangkat lain).':m};
const busy=on=>{BUSYF=on;let b=document.getElementById('busy');if(on&&!b){b=document.createElement('div');b.id='busy';b.innerHTML='<div class="spin"></div><span>Menyimpan ke database…</span>';document.body.append(b)}if(!on&&b)b.remove()};
async function all(t,ord){let r=[],i=0;for(;;){let q=sb.from(t).select('*');for(const[c,a]of ord)q=q.order(c,{ascending:a});const{data,error}=await q.range(i,i+999);if(error)throw error;r=r.concat(data);if(data.length<1000)return r;i+=1000}}
async function pull(){const[P,C,B,T,Rt,Q,Us]=await Promise.all([all('products',[['kode',true]]),all('customers',[['nama',true]]),all('batches',[['id',true]]),all('transactions',[['waktu',false],['id',false]]),all('returns',[['id',false]]),all('qc_checks',[['id',false]]),all('users',[['username',true]])]);
 S={role:cur?cur.r:null,produk:P.map(p=>({kode:p.kode,nama:p.nama,kat:p.kat,min:p.min_stok,cat:p.cat||'',foto:p.foto_url||''})),pelanggan:C.map(c=>c.nama),batches:B.map(b=>({id:b.id,kode:b.kode,nama:b.nama,prod:b.prod_date,qty:b.qty})),
  tx:T.map(t=>({id:t.id,jenis:t.jenis,batchId:t.batch_id,kode:t.kode,nama:t.nama,prod:t.prod_date,delta:t.delta,before:t.qty_before,after:t.qty_after,asal:t.asal,alasan:t.alasan,bukti:t.bukti,cat:t.cat,pel:t.pel,sj:t.sj,user:t.user_name,waktu:t.waktu,tanggal:t.tanggal})),
  retur:Rt.map(r=>({id:r.id,batchId:r.batch_id,jumlah:r.jumlah,tanggal:r.tanggal,alasan:r.alasan,kondisi:r.kondisi,pel:r.pel,sj:r.sj,status:r.status_qc,ket:r.ket})),qc:Q.map(c=>({id:c.id,batchId:c.batch_id,lolos:c.lolos,reject:c.reject,ket:c.ket,tanggal:c.tanggal}))};
 U=Us.map(u=>({u:u.username,h:u.pass_hash,r:u.role,n:u.nama}));if(cur)cur=U.find(x=>x.u===cur.u)||cur;BASE=baseOf();LAST=JSON.stringify([S,U]);DIRTY=false;
 if(!U.length){U=DEF.map(([u,p,r,n])=>({u,h:hs('sgp:'+p),r,n}));DIRTY=true}}
async function syncDB(){const now=rowsOf();
 for(const t of ORD){const pk=PK[t],cur2=new Map(now[t].map(r=>[r[pk],r])),old=BASE[t],add=[],upd=[];
  cur2.forEach((r,k)=>{if(!old.has(k))add.push(r);else if(JSON.stringify(old.get(k))!==JSON.stringify(r))upd.push(r)});
  if(add.length)await ck(sb.from(t).insert(add));
  for(const r of upd){const{[pk]:_,...rest}=r;await ck(sb.from(t).update(rest).eq(pk,r[pk]))}
  if(t==='products')for(const k of old.keys())if(!cur2.has(k))await ck(sb.from(t).delete().eq(pk,k))}
 await pull()}
async function flush(){if(!SBON||!DIRTY)return;busy(true);try{DIRTY=false;await syncDB()}catch(e){[S,U]=JSON.parse(LAST);try{await pull()}catch(_){}throw Error(dbErr(e)+' Perubahan dibatalkan dan data dimuat ulang.')}finally{busy(false)}}
async function upFoto(kode,du){try{const bl=await(await fetch(du)).blob(),p=kode+'-'+Date.now()+'.jpg',{error}=await sb.storage.from('product-images').upload(p,bl,{contentType:'image/jpeg',upsert:true});if(error)throw error;return sb.storage.from('product-images').getPublicUrl(p).data.publicUrl}catch(e){toast('Bucket product-images belum siap, foto disimpan langsung di database.',1);return du}}
const auto=()=>{if(SBON&&cur&&!document.hidden&&!BUSYF&&!DIRTY&&!document.querySelector('.ov'))pull().then(()=>render()).catch(()=>{})};
document.addEventListener('visibilitychange',auto);setInterval(auto,60000);
// ===== UI =====
const bl=b=>`${b.kode} · ${b.nama} · prod ${fd(b.prod)} (stok ${fmt(b.qty)})`;
const bo=()=>S.batches.map(b=>[b.id,bl(b)]);
const io=()=>items().map(([k,n])=>[k,`${k} · ${n} (total ${fmt(tot(k))})`]);
const bname=id=>{const b=S.batches.find(x=>x.id===id);return b?`${b.nama} (prod ${fd(b.prod)})`:'-'};
const toast=(m,bad)=>{const e=document.createElement('div');e.className='t'+(bad?' bad':'');e.textContent=m;$('#toast').append(e);setTimeout(()=>e.remove(),3200)};
function form(title,intro,fields,ok,fn){
 const f=x=>{const r=x.req!==false?' required':'';const v=x.v!==undefined?x.v:'';
  const inp=x.t==='pel'?pelHtml():x.t==='select'?`<select name="${x.n}"${r}>${x.o.map(o=>{const q=Array.isArray(o)?o:[o,o];return `<option value="${esc(q[0])}">${esc(q[1])}</option>`}).join('')}</select>`:x.t==='textarea'?`<textarea name="${x.n}" rows="2"${r}></textarea>`:`<input name="${x.n}" type="${x.t||'text'}" value="${esc(v)}"${x.t==='number'?' min="1" step="1" inputmode="numeric"':''}${x.max?` max="${x.max}"`:''}${r}>`;
  return `<div class="fw"${x.w?` data-wn="${x.w[0]}" data-wv="${esc(x.w[1])}"`:''}><label>${x.l}${x.req===false?' (opsional)':''}</label>${inp}</div>`};
 const ov=document.createElement('div');ov.className='ov';
 ov.innerHTML=`<form class="sheet"><h3>${title}</h3><div class="note">${intro}</div>${fields.map(f).join('')}<div id="er"></div><div class="acts"><button type="button" class="btn out" id="x">Batal</button><button class="btn">${ok}</button></div></form>`;
 document.body.append(ov);ov.querySelector('#x').onclick=()=>ov.remove();
 const sync=()=>{const fm=ov.querySelector('form');ov.querySelectorAll('.fw').forEach(w=>{const on=!w.dataset.wn||fm.elements[w.dataset.wn].value===w.dataset.wv;w.hidden=!on;w.querySelectorAll('input,select,textarea').forEach(e=>e.disabled=!on)});
  ov.querySelectorAll('input[name=pn]').forEach(e=>{const s=fm.elements.pel,on=!e.closest('.fw').hidden&&s&&s.value==='__new';e.hidden=!on;e.disabled=!on;e.required=on})};
 ov.querySelector('form').onchange=sync;sync();
 ov.querySelector('form').onsubmit=async e=>{e.preventDefault();if(BUSYF)return;const v=Object.fromEntries(new FormData(e.target));
  try{if(!confirm('Simpan data ini? Pastikan isiannya sudah benar.'))return;const m=fn(v);await flush();ov.remove();toast(m);render()}
  catch(x){ov.querySelector('#er').innerHTML=`<div class="err">${esc(x.message)}</div>`}}}
const pelHtml=()=>`<select name="pel" required>${S.pelanggan.map(n=>`<option value="${esc(n)}">${esc(n)}</option>`).join('')}<option value="__new">+ Tambah pelanggan baru…</option></select><input name="pn" maxlength="60" placeholder="Nama pelanggan baru" hidden disabled>`;
const pelRes=v=>{const n=v.pel==='__new'?(v.pn||'').trim().replace(/\s+/g,' '):v.pel;if(!n)throw Error('Pilih pelanggan atau isi nama pelanggan baru.');return S.pelanggan.find(x=>x.toLowerCase()===n.toLowerCase())||n};
const pelAdd=n=>{if(n&&!S.pelanggan.includes(n)){S.pelanggan.push(n);S.pelanggan.sort((a,b)=>a.localeCompare(b))}};
const pos=(v,l)=>{v=+v;if(!Number.isInteger(v)||v<1)throw Error(l+' harus berupa bilangan bulat lebih dari 0.');return v};
const AR={
 masuk(){masukUI()},
 keluar(){keluarUI()},
 koreksi(){form('Koreksi stok manual','Hanya jika stok sistem berbeda dengan hitung fisik. Alasan dan bukti wajib. Koreksi disimpan sebagai transaksi baru.',[{n:'b',l:'Batch barang',t:'select',o:bo()},{n:'f',l:'Jumlah fisik hasil hitung',t:'number'},{n:'al',l:'Alasan selisih',t:'textarea'},{n:'bu',l:'Nomor atau catatan bukti',t:'text'}],'Simpan koreksi',v=>{const f=+v.f;if(!Number.isInteger(f)||f<0)throw Error('Jumlah fisik harus bilangan bulat 0 atau lebih.');
  if(!v.al.trim()||!v.bu.trim())throw Error('Alasan dan bukti wajib diisi.');applyTx({jenis:'Penyesuaian Stok',batchId:v.b,jumlah:f,alasan:v.al,bukti:v.bu});return 'Koreksi tercatat sebagai Penyesuaian Stok'})},
 retur(){form('Catat barang retur','Stok belum berubah. Status awal: menunggu penetapan.',[{n:'b',l:'Barang',t:'select',o:bo()},{n:'j',l:'Jumlah retur',t:'number'},{n:'pel',l:'Pelanggan',t:'pel'},{n:'sj',l:'Nomor surat jalan asal',t:'text',req:false},{n:'t',l:'Tanggal diterima',t:'date',v:today(),max:today()},{n:'al',l:'Alasan retur',t:'text'},{n:'k',l:'Kondisi barang',t:'text'}],'Simpan retur',v=>{const j=pos(v.j,'Jumlah'),pel=pelRes(v);pelAdd(pel);addRetur({batchId:v.b,jumlah:j,tanggal:v.t,alasan:v.al,kondisi:v.k,pel,sj:(v.sj||'').trim()});return 'Retur tercatat, menunggu penetapan status'})},
 status(id){const r=S.retur.find(x=>x.id===id);form('Tetapkan status '+id,`${r.jumlah} unit · ${esc(bname(r.batchId))}. “Dapat digunakan” menambah stok satu kali. “Reject” tidak mengubah stok. Status final tidak bisa diubah.`,[{n:'s',l:'Status',t:'select',o:['Dapat digunakan','Reject']},{n:'k',l:'Keterangan penanganan',t:'text',req:false}],'Tetapkan status',v=>{setStatus(id,v.s,v.k);return 'Status '+id+': '+v.s})},
 tglprod(){form('Catat tanggal produksi','Dipakai untuk urutan FIFO. Barang bertanggal paling lama diambil lebih dulu.',[{n:'b',l:'Batch barang',t:'select',o:bo()},{n:'p',l:'Tanggal produksi',t:'date',v:today(),max:today()}],'Simpan tanggal',v=>{if(!v.p||v.p>today())throw Error('Tanggal produksi tidak valid atau di masa depan.');S.batches.find(x=>x.id===v.b).prod=v.p;save();return 'Tanggal produksi tersimpan'})},
 qc(){form('Catat hasil pemeriksaan QC','Tidak mengubah jumlah stok.',[{n:'b',l:'Batch barang',t:'select',o:bo()},{n:'l',l:'Jumlah lolos',t:'number'},{n:'r',l:'Jumlah reject (0 jika tidak ada)',t:'number',v:0},{n:'k',l:'Keterangan kondisi reject',t:'text',req:false}],'Simpan hasil QC',v=>{const l=+v.l,r=+v.r;if(!Number.isInteger(l)||l<0||!Number.isInteger(r)||r<0)throw Error('Jumlah lolos dan reject harus bilangan bulat 0 atau lebih.');
  if(r>0&&!v.k.trim())throw Error('Keterangan wajib diisi jika ada produk reject.');S.qc.unshift({id:'QC-'+String(S.qc.length+1).padStart(3,'0'),batchId:v.b,lolos:l,reject:r,ket:v.k,tanggal:today()});save();return 'Hasil QC tersimpan'})}};
// ===== STOK MASUK: pilih barang (daftar + tombol +/-), asal, tanggal, catatan =====
const ld=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,16)};
function masukUI(){
 const m={q:{},asal:'Produksi',dt:ld(),prod:ld().slice(0,10),cat:''},ov=document.createElement('div');ov.className='ov mov';document.body.append(ov);
 const sel=()=>items().filter(([k])=>m.q[k]>0),sum=()=>Object.values(m.q).reduce((a,v)=>a+(v>0?v:0),0),$o=x=>ov.querySelector(x);
 function main(){const s=sel();
  ov.innerHTML=`<div class="mpage"><div class="mbar"><button type="button" class="mback" id="mx" aria-label="Kembali">${ic('back')}</button><h3>Stok Masuk</h3></div>
  <div class="mcard tap" id="mp" role="button" tabindex="0"><div class="mh"><i>${ic('in')}</i>Pilih Barang</div>${s.length?s.map(([k,n])=>`<div class="mrow"><span>${esc(n)}<small>${k}</small></span><b>+${fmt(m.q[k])}</b></div>`).join(''):'<div class="mempty">Tidak ada barang yang dipilih</div>'}</div>
  <div class="mcard"><div class="mh"><i>${ic('fac')}</i>Asal Barang</div><select id="ma">${['Produksi','Kembali dari Stamping','Kembali dari proses eksternal'].map(o=>`<option${o===m.asal?' selected':''}>${o}</option>`).join('')}</select></div>
  <div class="mcard"><div class="mh"><i>${ic('cal')}</i>Tanggal Transaksi</div><input type="datetime-local" id="md" value="${m.dt}" max="${ld()}"></div>
  <div class="mcard"><div class="mh"><i>${ic('tag')}</i>Tanggal Produksi (untuk FIFO)</div><input type="date" id="mq" value="${m.prod}" max="${ld().slice(0,10)}"></div>
  <div class="mcard"><div class="mh"><i>${ic('lines')}</i>Catatan</div><textarea id="mc" rows="3" maxlength="150" placeholder="Opsional">${esc(m.cat)}</textarea><div class="mcnt" id="mn">${m.cat.length}/150</div></div>
  <div id="er"></div><button type="button" class="btn mgo" id="ms">Simpan</button></div>`;
  const sync=()=>{m.asal=$o('#ma').value;m.dt=$o('#md').value;m.prod=$o('#mq').value;m.cat=$o('#mc').value};
  $o('#mc').oninput=e=>{$o('#mn').textContent=e.target.value.length+'/150'};
  $o('#mx').onclick=()=>ov.remove();
  $o('#mp').onclick=()=>{sync();pick()};$o('#mp').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();sync();pick()}};
  $o('#ms').onclick=async()=>{if(BUSYF)return;sync();try{await save_()}catch(x){$o('#er').innerHTML=`<div class="err">${esc(x.message)}</div>`}}}
 async function save_(){const s=sel(),day=m.dt.slice(0,10);
  if(!s.length)throw Error('Pilih minimal satu barang dan isi jumlahnya.');
  if(!m.dt||new Date(m.dt)>new Date())throw Error('Tanggal transaksi tidak valid atau di masa depan.');
  if(!m.prod||m.prod>ld().slice(0,10))throw Error('Tanggal produksi tidak valid atau di masa depan.');
  if(m.prod>day)throw Error('Tanggal produksi tidak boleh setelah tanggal transaksi.');
  if(s.some(([k])=>!Number.isInteger(m.q[k])))throw Error('Jumlah harus berupa bilangan bulat lebih dari 0.');
  if(!confirm('Simpan data ini? Pastikan isiannya sudah benar.'))return;
  const snap=JSON.stringify(S);
  try{s.forEach(([k,n])=>{let b=S.batches.find(x=>x.kode===k&&x.prod===m.prod);if(!b){b={id:'B'+(S.batches.length+1),kode:k,nama:n,prod:m.prod,qty:0};S.batches.push(b)}
   applyTx({jenis:'Masuk',batchId:b.id,jumlah:m.q[k],asal:m.asal,tanggal:day,waktu:new Date(m.dt).toISOString(),cat:m.cat.trim()})})}
  catch(e){S=JSON.parse(snap);save();throw e}
  await flush();ov.remove();toast(s.length+' barang masuk dicatat, total '+fmt(sum())+' unit');render()}
 function pick(){let qs='';
  const row=([k,n])=>`<div class="prow"><span class="pth sm">${pimg(pr(k))}</span><div style="flex:1"><b>${esc(n)}</b><small>${k}</small></div><div class="pstk">Sisa stok: ${fmt(tot(k))}<div class="step"><button type="button" data-k="${k}" data-d="-1" aria-label="Kurangi">−</button><input type="number" min="0" step="1" inputmode="numeric" data-k="${k}" value="${m.q[k]||0}" aria-label="Jumlah ${esc(n)}"><button type="button" data-k="${k}" data-d="1" aria-label="Tambah">+</button></div></div></div>`;
  const list=()=>{const s=qs.toLowerCase(),l=items().filter(([k,n])=>!s||(k+n).toLowerCase().includes(s));$o('#pl').innerHTML=l.map(row).join('')||'<div class="empty">Barang tidak ditemukan. Coba kata kunci lain.</div>'};
  const foot=()=>{$o('#pt').innerHTML=`<small>Total (${sel().length} Barang)</small><b>${fmt(sum())} unit</b>`};
  ov.innerHTML=`<div class="mpage"><div class="mbar"><button type="button" class="mback" id="pb" aria-label="Kembali">${ic('back')}</button><h3>Pilih Barang</h3></div><input class="msrch" id="ps" placeholder="Cari kode atau nama barang"><div id="pl"></div><div class="mfoot"><div id="pt"></div><button type="button" class="btn" id="po">Simpan</button></div></div>`;
  list();foot();
  $o('#ps').oninput=e=>{qs=e.target.value;list()};
  $o('#pb').onclick=$o('#po').onclick=main;
  $o('#pl').onclick=e=>{const b=e.target.closest('button[data-d]');if(!b)return;const k=b.dataset.k;m.q[k]=Math.max(0,(m.q[k]||0)+ +b.dataset.d);b.parentNode.querySelector('input').value=m.q[k];foot()};
  $o('#pl').oninput=e=>{const k=e.target.dataset.k;if(!k)return;m.q[k]=Math.max(0,parseInt(e.target.value,10)||0);foot()}}
 main()}
// ===== STOK KELUAR: banyak barang sekaligus, FIFO per barang, atomik (rollback snapshot) =====
function keluarUI(){
 const m={q:{},asal:'Pengiriman Pelanggan',pel:S.pelanggan[0]||'__new',pn:'',sj:'',dt:ld(),cat:''},ov=document.createElement('div');ov.className='ov mov';document.body.append(ov);
 const sel=()=>items().filter(([k])=>m.q[k]>0),sum=()=>Object.values(m.q).reduce((a,v)=>a+(v>0?v:0),0),$o=x=>ov.querySelector(x),cust=()=>m.asal==='Pengiriman Pelanggan';
 const plan=(k,j)=>{let r=j;const o=[];for(const b of fifo(k)){if(r<=0)break;const x=Math.min(r,b.qty);o.push(fd(b.prod)+' ('+fmt(x)+')');r-=x}return o.join(', ')};
 function main(){const s=sel();
  ov.innerHTML=`<div class="mpage"><div class="mbar"><button type="button" class="mback" id="mx" aria-label="Kembali">${ic('back')}</button><h3>Stok Keluar</h3></div>
  <div class="mcard tap" id="mp" role="button" tabindex="0"><div class="mh"><i>${ic('out')}</i>Pilih Barang</div>${s.length?s.map(([k,n])=>`<div class="mrow"><span>${esc(n)}<small>${k} · FIFO: batch ${plan(k,m.q[k])}</small></span><b class="neg">-${fmt(m.q[k])} unit</b></div>`).join(''):'<div class="mempty">Tidak ada barang yang dipilih</div>'}</div>
  <div class="mcard"><div class="mh"><i>${ic('fac')}</i>Tujuan Barang Keluar</div><select id="ma">${['Pengiriman Pelanggan','Stamping','Sampel','Lainnya'].map(o=>`<option${o===m.asal?' selected':''}>${o}</option>`).join('')}</select></div>
  ${cust()?`<div class="mcard"><div class="mh"><i>${ic('user')}</i>Data Pelanggan dan Surat Jalan</div><select id="mpl">${S.pelanggan.map(n=>`<option value="${esc(n)}"${n===m.pel?' selected':''}>${esc(n)}</option>`).join('')}<option value="__new"${m.pel==='__new'?' selected':''}>+ Tambah pelanggan baru…</option></select>${m.pel==='__new'?`<input id="mpn" class="msub" maxlength="60" placeholder="Nama pelanggan baru" value="${esc(m.pn)}">`:''}<input id="msj" class="msub" maxlength="40" placeholder="Nomor surat jalan (wajib)" value="${esc(m.sj)}" aria-label="Nomor surat jalan"></div>`:''}
  <div class="mcard"><div class="mh"><i>${ic('cal')}</i>Tanggal Transaksi</div><input type="datetime-local" id="md" value="${m.dt}" max="${ld()}"></div>
  <div class="mcard"><div class="mh"><i>${ic('lines')}</i>Catatan</div><textarea id="mc" rows="3" maxlength="150" placeholder="Opsional">${esc(m.cat)}</textarea><div class="mcnt" id="mn">${m.cat.length}/150</div></div>
  <div id="er"></div><button type="button" class="btn mgo" id="ms">Simpan</button></div>`;
  const sync=()=>{m.asal=$o('#ma').value;m.dt=$o('#md').value;m.cat=$o('#mc').value;if($o('#mpl'))m.pel=$o('#mpl').value;if($o('#mpn'))m.pn=$o('#mpn').value;if($o('#msj'))m.sj=$o('#msj').value};
  $o('#mc').oninput=e=>{$o('#mn').textContent=e.target.value.length+'/150'};
  $o('#mx').onclick=()=>ov.remove();
  $o('#ma').onchange=()=>{sync();main()};if($o('#mpl'))$o('#mpl').onchange=()=>{sync();main()};
  $o('#mp').onclick=()=>{sync();pick()};$o('#mp').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();sync();pick()}};
  $o('#ms').onclick=async()=>{if(BUSYF)return;sync();try{await save_()}catch(x){$o('#er').innerHTML=`<div class="err">${esc(x.message)}</div>`}}}
 async function save_(){const s=sel(),day=m.dt.slice(0,10);
  if(!s.length)throw Error('Pilih minimal satu barang dan isi jumlahnya.');
  if(s.some(([k])=>!Number.isInteger(m.q[k])||m.q[k]<1))throw Error('Jumlah harus berupa bilangan bulat lebih dari 0.');
  const bad=s.find(([k])=>m.q[k]>tot(k));if(bad)throw Error('Stok tidak cukup untuk '+bad[1]+'. Tersedia '+fmt(tot(bad[0]))+', diminta '+fmt(m.q[bad[0]])+'.');
  if(!m.dt||new Date(m.dt)>new Date())throw Error('Tanggal transaksi tidak valid atau di masa depan.');
  let pel='',sj='';
  if(cust()){pel=pelRes({pel:m.pel,pn:m.pn});sj=(m.sj||'').trim();if(!sj)throw Error('Nomor surat jalan wajib diisi untuk pengiriman.')}
  if(!confirm('Simpan data ini? Pastikan isiannya sudah benar.'))return;
  const snap=JSON.stringify(S),used=[];
  try{pelAdd(pel);s.forEach(([k])=>{let j=m.q[k];for(const b of fifo(k)){if(j<=0)break;const x=Math.min(j,b.qty);applyTx({jenis:'Keluar',batchId:b.id,jumlah:x,asal:m.asal,pel,sj,tanggal:day,waktu:new Date(m.dt).toISOString(),cat:m.cat.trim()});j-=x}if(j>0)throw Error('Stok tidak cukup untuk '+k+'.')})}
  catch(e){S=JSON.parse(snap);save();throw e}
  await flush();const n=s.length,t=sum();ov.remove();toast(n+' barang keluar dicatat, total '+fmt(t)+' unit');render()}
 function pick(){let qs='';
  const row=([k,n])=>{const mx=tot(k),q=m.q[k]||0;return `<div class="prow"><span class="pth sm">${pimg(pr(k))}</span><div style="flex:1"><b>${esc(n)}</b><small>${k}</small></div><div class="pstk">${mx?'Sisa stok: '+fmt(mx):'Stok habis'}<div class="step"><button type="button" data-k="${k}" data-d="-1" aria-label="Kurangi">−</button><input type="number" min="0" max="${mx}" step="1" inputmode="numeric" data-k="${k}" value="${q}" ${mx?'':'disabled'} aria-label="Jumlah ${esc(n)}"><button type="button" data-k="${k}" data-d="1" aria-label="Tambah" ${q>=mx?'disabled':''}>+</button></div></div></div>`};
  const list=()=>{const s=qs.toLowerCase(),l=items().filter(([k,n])=>!s||(k+n).toLowerCase().includes(s));$o('#pl').innerHTML=l.map(row).join('')||'<div class="empty">Barang tidak ditemukan. Coba kata kunci lain.</div>'};
  const foot=()=>{$o('#pt').innerHTML=`<small>Total (${sel().length} Barang)</small><b>${fmt(sum())} unit</b>`};
  const warn=t=>{$o('#pw').innerHTML=t?`<div class="err" role="alert">${esc(t)}</div>`:''};
  ov.innerHTML=`<div class="mpage"><div class="mbar"><button type="button" class="mback" id="pb" aria-label="Kembali">${ic('back')}</button><h3>Pilih Barang</h3></div><input class="msrch" id="ps" placeholder="Cari kode atau nama barang"><div id="pw"></div><div id="pl"></div><div class="mfoot"><div id="pt"></div><button type="button" class="btn" id="po">Simpan</button></div></div>`;
  list();foot();
  $o('#ps').oninput=e=>{qs=e.target.value;list()};
  $o('#pb').onclick=$o('#po').onclick=main;
  $o('#pl').onclick=e=>{const b=e.target.closest('button[data-d]');if(!b||b.disabled)return;const k=b.dataset.k,mx=tot(k);m.q[k]=Math.min(mx,Math.max(0,(m.q[k]||0)+ +b.dataset.d));warn('');const w=b.closest('.step');w.querySelector('input').value=m.q[k];w.querySelector('button[data-d="1"]').disabled=m.q[k]>=mx;foot()};
  $o('#pl').oninput=e=>{const k=e.target.dataset.k;if(!k)return;const mx=tot(k);let v=Math.max(0,parseInt(e.target.value,10)||0);warn('');if(v>mx){v=mx;e.target.value=mx;warn('Jumlah melebihi stok. Maksimal '+fmt(mx)+' unit untuk '+(pr(k).nama||k)+'.')}m.q[k]=v;e.target.parentNode.querySelector('button[data-d="1"]').disabled=v>=mx;foot()}}
 main()}
// ===== KELOLA PRODUK (master produk + foto) =====
let pq={s:'',k:'',st:''};
const SV='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">',BOT=SV+'<path d="M19 5h10v6l3 5v26a3 3 0 01-3 3H19a3 3 0 01-3-3V16l3-5V5z"/><path d="M16 24h16M16 33h16"/></svg>',CAP=SV+'<rect x="9" y="14" width="30" height="8" rx="3"/><path d="M12 22v12a3 3 0 003 3h18a3 3 0 003-3V22M18 27v6M24 27v6M30 27v6"/></svg>';
const pimg=p=>p.foto?`<img class="ph" src="${p.foto}" alt="${esc(p.nama||'Produk')}">`:`<span class="ph ph0">${p.kat==='Tutup'?CAP:BOT}</span>`;
const pfoto=f=>new Promise((ok,no)=>{if(!f||!f.type.startsWith('image/'))return no(Error('File harus berupa gambar.'));if(f.size>2*1048576)return no(Error('Ukuran foto maksimal 2 MB.'));const r=new FileReader();r.onerror=()=>no(Error('Gagal membaca file.'));r.onload=()=>{const im=new Image();im.onerror=()=>no(Error('Gambar tidak bisa dibuka.'));im.onload=()=>{const sc=Math.min(1,400/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);ok(c.toDataURL('image/jpeg',.78))};im.src=r.result};r.readAsDataURL(f)});
const plist=()=>{const s=pq.s.toLowerCase(),l=S.produk.filter(p=>(!s||(p.kode+p.nama).toLowerCase().includes(s))&&(!pq.k||p.kat===pq.k)&&(!pq.st||lvl(tot(p.kode),mn(p.kode))[1]===pq.st));
 return l.length?l.map(p=>{const t=tot(p.kode),lv=lvl(t,mn(p.kode));return `<div class="pc2 stk-${lv[0]}" onclick="detailP('${p.kode}')"><div class="pth">${pimg(p)}</div><div class="pi"><small>${p.kode} · ${p.kat}</small><b>${esc(p.nama)}</b><span class="m">Min. ${fmt(mn(p.kode))}</span></div><div class="pr"><b>${fmt(t)}</b><span class="badge ${lv[0]}">${lv[1]}</span></div></div>`}).join(''):'<div class="empty">Produk tidak ditemukan. Coba kata kunci atau filter lain.</div>'};
const popt=(a,v)=>a.map(([x,l])=>`<option value="${x}"${x===v?' selected':''}>${l}</option>`).join('');
function produkv(){return `<div class="tools"><input placeholder="Cari kode atau nama produk" value="${esc(pq.s)}" oninput="pq.s=this.value;pfind()"><select onchange="pq.k=this.value;pfind()">${popt([['','Semua kategori'],['Botol','Botol'],['Tutup','Tutup']],pq.k)}</select><select onchange="pq.st=this.value;pfind()">${popt([['','Semua status'],['Aman','Aman'],['Menipis','Menipis'],['Habis','Habis']],pq.st)}</select>${S.role==='KG'?`<button class="btn sm" onclick="A.produk()">${ic('tag')}Tambah produk</button>`:''}</div><div id="pl2">${plist()}</div>`}
window.pfind=()=>{$('#pl2').innerHTML=plist()};
window.detailP=k=>{const p=pr(k);if(!p.kode)return;const t=tot(k),lv=lvl(t,mn(k)),kg=S.role==='KG',ov=document.createElement('div');ov.className='ov';
 ov.innerHTML=`<div class="sheet"><div class="pth big">${pimg(p)}</div><h3>${esc(p.nama)}</h3><div class="m" style="color:var(--mu)">${p.kode} · ${p.kat}</div><div class="pst"><div class="pb"><b>${fmt(t)}</b><span>Total stok</span></div><div class="pb"><b>${fmt(mn(k))}</b><span>Stok minimum</span></div><div class="pb"><b><span class="badge ${lv[0]}">${lv[1]}</span></b><span>Status</span></div></div>${p.cat?`<div class="note">${esc(p.cat)}</div>`:''}<h3 style="margin-top:16px;font-size:15px">Batch produksi</h3>${S.batches.filter(b=>b.kode===k).sort((a,b)=>a.prod.localeCompare(b.prod)).map(b=>`<div class="row"><span>Produksi ${fd(b.prod)}</span><b>${fmt(b.qty)}</b></div>`).join('')||'<div class="m" style="color:var(--mu)">Belum ada batch.</div>'}<div class="acts"><button class="btn out" id="dx">Tutup</button>${kg?'<button class="btn out" id="dh">Hapus</button><button class="btn" id="de">Edit</button>':''}</div></div>`;
 document.body.append(ov);const o=s=>ov.querySelector(s);o('#dx').onclick=()=>ov.remove();ov.onclick=e=>{if(e.target===ov)ov.remove()};if(kg){o('#de').onclick=()=>{ov.remove();A.produk(k)};o('#dh').onclick=()=>{ov.remove();A.hapusProduk(k)}}};
AR.produk=function(k){const e0=k?pr(k):null,m={foto:e0?e0.foto:''},ov=document.createElement('div');ov.className='ov';
 ov.innerHTML=`<div class="sheet"><h3>${e0?'Edit produk':'Tambah produk'}</h3><form id="pf" novalidate><div class="pup"><div class="pth" id="pv"></div><div><label class="btn out sm" for="pfile">${ic('in')}Pilih foto</label><input id="pfile" type="file" accept="image/*" hidden><button type="button" class="btn out sm" id="pdel">Hapus foto</button><div class="m" style="color:var(--mu);font-size:12.5px">Maks. 2 MB, otomatis dikecilkan ke 400 px.</div></div></div><div id="pw" role="alert" aria-live="assertive"></div>
 <label>Kode produk</label><input name="kode" maxlength="20" value="${e0?esc(e0.kode):''}" ${e0?'readonly':''} placeholder="Contoh: BKA-100">${e0?'<div class="m" style="color:var(--mu);font-size:12.5px">Kode dikunci supaya riwayat tetap konsisten.</div>':''}
 <label>Nama produk</label><input name="nama" maxlength="60" value="${e0?esc(e0.nama):''}"><label>Kategori</label><select name="kat">${popt([['Botol','Botol'],['Tutup','Tutup']],e0?e0.kat:'Botol')}</select>
 <label>Stok minimum</label><input name="min" type="number" min="0" step="1" inputmode="numeric" value="${e0?e0.min:MIN}"><label>Catatan (opsional)</label><textarea name="cat" rows="2" maxlength="150">${e0?esc(e0.cat||''):''}</textarea>
 <div id="er"></div><div class="acts"><button type="button" class="btn out" id="px">Batal</button><button class="btn" type="submit">Simpan</button></div></form></div>`;
 document.body.append(ov);const o=s=>ov.querySelector(s),pv=()=>{o('#pv').innerHTML=pimg({foto:m.foto,kat:o('[name=kat]').value,nama:'Pratinjau'})},err=t=>{o('#er').innerHTML=t?`<div class="err">${esc(t)}</div>`:''};pv();
 o('#px').onclick=()=>ov.remove();o('[name=kat]').onchange=pv;o('#pdel').onclick=()=>{m.foto='';pv();pw('')};
 const pw=h=>{o('#pw').innerHTML=h;if(h)o('#pw').scrollIntoView({block:'nearest',behavior:'smooth'})},pe=(t,b)=>pw(`<div class="pwarn">${ic('warn')}<div><b>${t}</b><span>${b}</span></div></div>`);
 o('#pfile').onchange=async ev=>{const f=ev.target.files[0];pw('');err('');if(!f)return;
  if(f.size>2*1024*1024){const mb=(Math.ceil(f.size/1048576*100)/100).toLocaleString('id-ID',{minimumFractionDigits:2,maximumFractionDigits:2});
   pe('Foto terlalu besar: '+mb+' MB (batas maksimal 2 MB)','Berkas "'+esc(f.name)+'" tidak dipakai. Pilih foto lain dengan ukuran maksimal 2 MB, atau kecilkan dulu fotonya lewat fitur ubah ukuran atau kompres di galeri HP atau aplikasi edit foto.'+(m.foto?' Foto yang sekarang tetap dipakai.':''));
   toast('Foto terlalu besar ('+mb+' MB). Maksimal 2 MB, pilih foto yang lebih kecil.',1);ev.target.value='';return}
  try{m.foto=await pfoto(f);pv()}catch(x){pe('Foto tidak bisa dipakai',esc(x.message)+(m.foto?' Foto yang sekarang tetap dipakai.':''))}ev.target.value=''};
 o('#pf').onsubmit=async ev=>{ev.preventDefault();if(BUSYF)return;const f=Object.fromEntries(new FormData(ev.target));try{const e=k?pr(k):null,kode=(k||f.kode||'').trim().toUpperCase(),nama=(f.nama||'').trim().replace(/\s+/g,' ');
  if(!/^[A-Z0-9][A-Z0-9-]{1,19}$/.test(kode))throw Error('Kode wajib diisi (2-20 karakter: huruf, angka, atau tanda minus).');
  if(!e&&S.produk.some(p=>p.kode===kode))throw Error('Kode '+kode+' sudah dipakai produk lain.');
  if(!nama)throw Error('Nama produk wajib diisi.');const mi=f.min===''?MIN:Number(f.min);if(!Number.isInteger(mi)||mi<0)throw Error('Stok minimum harus bilangan bulat 0 atau lebih.');
  const d={kode,nama,kat:f.kat,min:mi,cat:(f.cat||'').trim(),foto:m.foto},snap=JSON.stringify(S);
  if(SBON&&d.foto.startsWith('data:')){busy(true);try{d.foto=await upFoto(kode,d.foto)}finally{busy(false)}}
  try{if(e){Object.assign(e,d);S.batches.forEach(b=>{if(b.kode===kode)b.nama=nama});S.tx.forEach(t=>{if(t.kode===kode)t.nama=nama})}else S.produk.push(d);S.produk.sort((a,b)=>a.kode.localeCompare(b.kode));save()}
  catch(x){S=JSON.parse(snap);throw Error(/quota/i.test(x.name+x.message)?'Penyimpanan browser penuh. Gunakan foto yang lebih kecil.':x.message)}
  await flush();ov.remove();toast(e?'Produk diperbarui':'Produk ditambahkan');render()}catch(x){err(x.message)}}};
AR.hapusProduk=async function(k){const p=pr(k);if(!p.kode)return;
 if(tot(k)>0)return toast('Tidak bisa dihapus: produk masih punya stok '+fmt(tot(k))+' unit.',1);
 if(S.batches.some(b=>b.kode===k)||S.tx.some(t=>t.kode===k))return toast('Tidak bisa dihapus: produk sudah tercatat di riwayat transaksi, retur, atau QC. Riwayat dijaga untuk audit.',1);
 if(!confirm('Hapus produk '+p.nama+' ('+k+')? Tindakan ini tidak bisa dibatalkan.'))return;S.produk=S.produk.filter(x=>x.kode!==k);save();try{await flush()}catch(e){toast(e.message,1);return render()}toast('Produk dihapus');render()};
const SCENE='<svg class="scn" viewBox="0 0 520 440" aria-hidden="true" fill="none"><path class="bl b1" d="M110 70C185 8 335 18 410 85s95 160 45 245-180 105-275 72S35 265 48 180 65 112 110 70z" fill="#DCEBE2"/><path class="bl b2" d="M372 36c46-12 100 22 110 66s-32 78-76 78-88-34-88-78 12-56 54-66z" fill="#F4E5C2"/><path class="bl b3" d="M20 330c30-34 90-30 110 6s-14 80-60 84-76-20-50-90z" fill="#E7F0EB"/><path d="M24 352C120 292 172 396 272 352S410 276 500 318" stroke="#2E6F56" stroke-opacity=".4" stroke-width="2" stroke-dasharray="3 9" stroke-linecap="round"/><path d="M60 60C110 100 90 150 150 170" stroke="#C98A2E" stroke-opacity=".5" stroke-width="2" stroke-dasharray="3 9" stroke-linecap="round"/><g class="lf1"><path d="M52 150c26-44 78-46 92-34-4 46-52 76-92 34z" fill="#9CCDB5" opacity=".75"/><path d="M60 146c24-18 50-28 78-30" stroke="#2E6F56" stroke-opacity=".5" stroke-width="1.5" stroke-linecap="round"/></g><g class="lf2"><path d="M430 300c-6-40 22-70 54-72 6 36-14 70-54 72z" fill="#86bfa3" opacity=".7"/><path d="M436 296c14-22 28-40 44-62" stroke="#2E6F56" stroke-opacity=".5" stroke-width="1.5" stroke-linecap="round"/></g><g class="fl1" stroke="#2E6F56" stroke-opacity=".55" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="#fff"><path d="M92 262h26v-9l-4-6v-10h-18v10l-4 6z"/><rect x="96" y="226" width="18" height="6" rx="2"/></g><g class="fl2" stroke="#C98A2E" stroke-opacity=".75" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="#fff"><rect x="402" y="96" width="46" height="14" rx="5"/><path d="M406 110v22a5 5 0 005 5h30a5 5 0 005-5v-22M416 118v14M425 118v14M434 118v14"/></g><circle cx="470" cy="60" r="5" fill="#C98A2E" opacity=".5"/><circle cx="70" cy="320" r="4" fill="#2E6F56" opacity=".35"/><circle cx="250" cy="30" r="3.5" fill="#2E6F56" opacity=".3"/></svg>';
const need={produk:'KG',hapusProduk:'KG',masuk:'KG',keluar:'KG',koreksi:'KG',retur:'QC',status:'QC',tglprod:'QC',qc:'QC'};
window.A=new Proxy(AR,{get:(t,k)=>(...a)=>{if(need[k]&&need[k]!==S.role)return toast('Akses ditolak: fitur ini bukan untuk peran '+R[S.role].n,1);t[k](...a)}});
window.go=v=>{view=v;render()};window.login=e=>{e.preventDefault();const f=new FormData(e.target),u=f.get('u').trim().toLowerCase(),p=f.get('p'),er=$('#le');
 if(Date.now()<lock)return er.textContent='Terlalu banyak percobaan. Coba lagi dalam '+Math.ceil((lock-Date.now())/1000)+' detik.';
 const x=U.find(y=>y.u===u);if(!x||x.h!==hs('sgp:'+p)){if(++fails>=3){lock=Date.now()+30000;fails=0}return er.textContent='Username atau password salah.'}
 fails=0;sessionStorage.setItem('sgp_sess',x.u);enter(x);view='home';render()};
window.out=()=>{cur=null;S.role=null;sessionStorage.removeItem('sgp_sess');clearTimeout(idle);render()};
window.pw=()=>form('Ganti password','Minimal 8 karakter. Password lama diperlukan untuk konfirmasi.',[{n:'o',l:'Password lama',t:'password'},{n:'n',l:'Password baru',t:'password'},{n:'c',l:'Ulangi password baru',t:'password'}],'Simpan password',v=>{if(hs('sgp:'+v.o)!==cur.h)throw Error('Password lama salah.');if(v.n.length<8)throw Error('Password baru minimal 8 karakter.');if(v.n!==v.c)throw Error('Ulangi password tidak sama.');cur.h=hs('sgp:'+v.n);saveU();return 'Password diperbarui'});
window.reset=()=>{if(SBON)return toast('Reset tidak tersedia di mode database. Jalankan ulang bagian seed di supabase_schema.sql.',1);if(confirm('Kembalikan semua data ke contoh awal?')){seed();toast('Data demo direset');render()}};
const LOGO='<svg class="logo" viewBox="0 0 48 48" role="img" aria-label="Logo StokGudang Prima"><defs><linearGradient id="lgG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F7E0AA"/><stop offset="1" stop-color="#DDAE55"/></linearGradient></defs><rect width="48" height="48" rx="14" fill="url(#lgG)"/><rect x="18.5" y="8" width="11" height="6" rx="2.4" fill="#2E7D5B"/><path d="M20.5 15h7v4.2c0 1.3 1 2.3 2.5 3.3 2.6 1.7 4 3.7 4 6.5V35a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4v-6c0-2.8 1.4-4.8 4-6.5 1.5-1 2.5-2 2.5-3.3z" fill="#173D2F"/><path transform="rotate(22 24 37)" d="M24 37c-4.4-2.7-5.2-8.4 0-13 5.2 4.6 4.4 10.3 0 13z" fill="#F7E0AA"/></svg>';
const BOTS='<svg class="bots" viewBox="0 0 240 130"><defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6bf72"/><stop offset="1" stop-color="#b9822d"/></linearGradient><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86bfa3"/><stop offset="1" stop-color="#2e6f56"/></linearGradient></defs><path d="M20 50h34v12l12 14v44H8V76l12-14z" fill="url(#g2)" opacity=".85"/><path d="M92 6h56v18l16 22v84H76V46l16-22z" fill="url(#g1)"/><rect x="90" y="2" width="60" height="10" rx="4" fill="#fff" opacity=".9"/><rect x="92" y="70" width="56" height="34" rx="6" fill="#fff" opacity=".85"/><path d="M178 40h38v14l14 16v60h-66V70l14-16z" fill="url(#g2)"/></svg>';
const pb=s=>`<span class="badge ${s==='Dapat digunakan'?'b-ok':s==='Reject'?'b-no':'b-in'}">${s}</span>`;
const txRow=t=>`<div class="row"><div><b>${esc(t.jenis)}</b> · ${esc(t.nama)}<div class="m">${t.id} · ${fd(t.tanggal)} · ${esc(t.asal)} · oleh ${esc(t.user)}${t.alasan?`<br>Alasan: ${esc(t.alasan)} · Bukti: ${esc(t.bukti)}`:''}${t.cat?`<br>Catatan: ${esc(t.cat)}`:''}${t.pel?`<br>Pelanggan: ${esc(t.pel)} · SJ: ${esc(t.sj)}`:''}<br>Stok ${fmt(t.before)} → ${fmt(t.after)}</div></div><span class="${t.delta>0?'pos':'neg'}">${t.delta>0?'+':''}${fmt(t.delta)}</span></div>`;
const guide=()=>({KG:['Lihat stok dan batch di tab Stok. Batch berlabel “Ambil dulu” harus dikeluarkan lebih dulu.','Buka tab Catat. Pilih Barang Masuk atau Barang Keluar sesuai kejadian di gudang.','Jika jumlah fisik berbeda dengan sistem, pakai Koreksi Stok dan isi alasan serta bukti.'],QC:['Barang retur datang? Tekan Catat Retur di tab Kerja QC.','Setelah diperiksa, tekan Tetapkan Status pada retur: Dapat digunakan (stok naik) atau Reject.','Isi tanggal produksi dan hasil pemeriksaan agar FIFO dan laporan akurat.'],MG:['Lihat ringkasan stok terbaru di bawah ini. Data selalu mutakhir tanpa menunggu laporan.','Buka Riwayat untuk menelusuri setiap perubahan stok beserta pelakunya.','Buka Laporan untuk memilih jenis dan periode, lalu ekspor CSV atau cetak.']}[S.role]);
// ===== DASHBOARD: grafik masuk/keluar dan donat komposisi stok =====
let hp=7,dSel=-1,dAll=false,CD=[],DD=[],DT=0,cw=0;
const PAL=['#2E7D5B','#6C7FB5','#C98A2E','#C9715E','#4FA3A5','#9A7FA6','#8FA35B','#A8B3AD'];
const dl=d=>new Date(d).toLocaleDateString('id-ID',{day:'numeric',month:'short',timeZone:'UTC'});
const nice=m=>{m=Math.max(m,4);const r=m/4,e=10**Math.floor(Math.log10(r)),f=r/e;return(f<=1?1:f<=2?2:f<=5?5:10)*e*4};
const sumBy=(d,sg)=>S.tx.filter(x=>x.tanggal===d&&x.jenis!=='Penyesuaian Stok'&&(sg>0?x.delta>0:x.delta<0)).reduce((a,x)=>a+Math.abs(x.delta),0);
const sumP=(n,sg,off)=>[...Array(n)].reduce((s,_,i)=>s+sumBy(dd(i-n+1-off),sg),0);
const dlt=(a,b)=>{if(!(b>0))return '';const p=Math.round((a-b)/b*100);return `<em class="dlt" title="Dibanding ${hp} hari sebelumnya">${ic(p>=0?'up':'down')}${Math.abs(p)}%</em>`};
// Grafik batang: lebar mengikuti wadah (cw) supaya tidak terpotong di desktop maupun mobile
function barChart(){
 const n=hp,days=[...Array(n)].map((_,i)=>dd(i-n+1));CD=days.map(d=>({l:dl(d),a:sumBy(d,1),b:sumBy(d,-1)}));
 const W=Math.max(260,cw||320),H=W<460?200:W<620?236:292,L=40,T=18,B=28,pw=W-L-6,ph=H-T-B,mx=nice(Math.max(...CD.map(c=>Math.max(c.a,c.b)))),st=pw/n,bw=Math.max(3,Math.min(18,st/2-3)),base=T+ph,y=v=>Math.min(base-2,base-v/mx*ph),sh=v=>v>=1000?(v/1000).toLocaleString('id-ID')+'rb':v,ev=Math.ceil(n/(W<460?5:7)),showV=n<=7&&st>=48;
 let g='<defs><linearGradient id="gA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3F9672"/><stop offset="1" stop-color="#2E7D5B"/></linearGradient><linearGradient id="gB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DE917E"/><stop offset="1" stop-color="#C9715E"/></linearGradient></defs>';
 for(let i=0;i<=4;i++){const v=mx/4*i,yy=base-v/mx*ph;g+=`<line x1="${L}" x2="${W-6}" y1="${yy}" y2="${yy}" class="gl${i?'':' z'}"/><text x="${L-8}" y="${yy+4}" text-anchor="end" class="ax">${sh(v)}</text>`}
 const bar=(v,x,k)=>{if(v<=0)return '';const yt=y(v),r=Math.min(5,bw/2,base-yt);return `<path class="${k}" d="M${x} ${base}V${yt+r}Q${x} ${yt} ${x+r} ${yt}H${x+bw-r}Q${x+bw} ${yt} ${x+bw} ${yt+r}V${base}Z"/>`};
 CD.forEach((c,i)=>{const cx=L+st*i+st/2,vl=(v,x)=>v>0&&showV?`<text x="${x+bw/2}" y="${y(v)-5}" text-anchor="middle" class="vl">${sh(v)}</text>`:'';
  g+=`<g class="bg" data-k="${i}" style="--i:${i}" onmouseenter="cTip(${i})" onclick="cTip(${i})"><title>${c.l}: masuk ${fmt(c.a)}, keluar ${fmt(c.b)}</title><rect x="${L+st*i}" y="${T}" width="${st}" height="${ph}" rx="8" class="hit"/>${bar(c.a,cx-bw-1,'b1')}${bar(c.b,cx+1,'b2')}${vl(c.a,cx-bw-1)}${vl(c.b,cx+1)}</g>${i%ev===0?`<text x="${cx}" y="${H-8}" text-anchor="middle" class="ax">${c.l}</text>`:''}`});
 return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Grafik barang masuk dan keluar ${n} hari terakhir">${g}</svg>`}
function cTip(i){const c=CD[i];if(!c)return;document.querySelectorAll('.bg').forEach(e=>e.classList.toggle('on',+e.dataset.k===i));const t=document.getElementById('ctip');if(t)t.innerHTML=`<b>${c.l}</b><span class="k1">Masuk ${fmt(c.a)}</span><span class="k2">Keluar ${fmt(c.b)}</span>`}
// Sesuaikan lebar grafik dengan wadahnya, lalu tampilkan angka hari terakhir sebagai bawaan
function fitChart(){const el=document.querySelector('.cg');if(!el)return;const w=Math.floor(el.clientWidth);if(w>0&&Math.abs(w-cw)>3){cw=w;el.innerHTML=barChart()}cTip(CD.length-1)}
function dHi(i){document.querySelectorAll('#dn [data-i]').forEach(e=>{e.classList.toggle('dim',i>=0&&+e.dataset.i!==i);e.classList.toggle('hi',i>=0&&+e.dataset.i===i)});const a=document.getElementById('dc1'),b=document.getElementById('dc2'),x=DD[i];if(a&&b){a.textContent=x?(x.k||x.n):'Total stok';b.textContent=fmt(x?x.v:DT)}}
function dClk(i){dSel=dSel===i?-1:i;dHi(dSel)}
function donut(){dSel=-1;const all=items().map(([k,n])=>({k,n,v:tot(k)})).filter(x=>x.v>0).sort((a,b)=>b.v-a.v);DT=all.reduce((a,x)=>a+x.v,0);
 if(!DT)return '<div class="card"><h3>Komposisi Stok per Jenis Barang</h3><div class="empty">Belum ada stok untuk ditampilkan.</div></div>';
 DD=all.length>6?[...all.slice(0,5),{k:'',n:'Lainnya',v:all.slice(5).reduce((a,x)=>a+x.v,0)}]:all;
 const R=70,C=2*Math.PI*R,gap=DD.length>1?3:0;let cum=0,arcs='',lab='';
 DD.forEach((x,i)=>{const f=x.v/DT,len=Math.max(0,f*C-gap);arcs+=`<circle class="sg" data-i="${i}" cx="100" cy="100" r="${R}" fill="none" stroke="${i===5&&all.length>6?PAL[7]:PAL[i%7]}" stroke-width="26" stroke-dasharray="${len} ${C-len}" stroke-dashoffset="${-cum*C}" transform="rotate(-90 100 100)" onmouseenter="dHi(${i})" onmouseleave="dHi(dSel)" onclick="dClk(${i})"/>`;
  if(f>=.07){const a=(cum+f/2)*2*Math.PI-Math.PI/2;lab+=`<text x="${(100+R*Math.cos(a)).toFixed(1)}" y="${(100+R*Math.sin(a)).toFixed(1)}" class="pl" text-anchor="middle" dominant-baseline="central">${Math.round(f*100)}%</text>`}cum+=f});
 const ex=dAll&&all.length>6,rows=(ex?all.map((x,i)=>({...x,gi:i<5?i:5})):DD.map((x,i)=>({...x,gi:i}))).map(x=>`<div class="lr" data-i="${x.gi}" onmouseenter="dHi(${x.gi})" onmouseleave="dHi(dSel)" onclick="dClk(${x.gi})"><i style="background:${x.gi===5&&all.length>6?PAL[7]:PAL[x.gi%7]}"></i><span><b>${esc(x.n)}</b>${x.k?`<small>${x.k}</small>`:''}</span><span class="pc">${(x.v/DT*100).toFixed(1).replace('.',',')}%</span><b class="qv">${fmt(x.v)}</b></div>`).join('');
 return `<div class="card cq"><h3>Komposisi Stok per Jenis Barang</h3><div class="dn" id="dn"><svg viewBox="0 0 200 200" class="dsv" role="img" aria-label="Donat komposisi stok per jenis barang">${arcs}${lab}<text id="dc1" class="dc1" x="100" y="93" text-anchor="middle">Total stok</text><text id="dc2" class="dc2" x="100" y="116" text-anchor="middle">${fmt(DT)}</text></svg><div class="dl">${rows}${all.length>6?`<button class="more" onclick="dAll=!dAll;render()">${dAll?'Ringkas':'Lihat semua ('+all.length+' jenis)'}</button>`:''}</div></div></div>`}
// Tren total stok N hari terakhir (hanya membaca riwayat, tidak mengubah data)
function spark(n=14){const t=tot(),pts=[...Array(n)].map((_,i)=>{const d=dd(i-n+1);return t-S.tx.filter(x=>x.tanggal>d).reduce((a,x)=>a+x.delta,0)});
 const lo=Math.min(...pts),hi=Math.max(...pts),W=220,H=64,p=6,x=i=>p+i*(W-2*p)/(n-1),y=v=>hi===lo?H/2:H-p-(v-lo)/(hi-lo)*(H-2*p),ln=pts.map((v,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)).join('');
 return{n,net:pts[n-1]-pts[0],svg:`<svg class="spk" viewBox="0 0 ${W} ${H}" role="img" aria-label="Tren total stok ${n} hari terakhir"><defs><linearGradient id="skg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><path d="${ln}L${x(n-1).toFixed(1)} ${H}L${x(0).toFixed(1)} ${H}Z" fill="url(#skg)"/><path class="ln" pathLength="1" d="${ln}" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${x(n-1).toFixed(1)}" cy="${y(pts[n-1]).toFixed(1)}" r="4" fill="#F6DDA3" stroke="#fff" stroke-width="1.5"/></svg>`}}
const greet=()=>{const h=new Date().getHours();return h<11?'Selamat pagi':h<15?'Selamat siang':h<18?'Selamat sore':'Selamat malam'};
const fdl=()=>new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
// Angka hero naik halus saat pindah tab (dilewati jika pengguna memilih mengurangi gerak)
function countUp(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;document.querySelectorAll('.cu').forEach(el=>{const n=+el.dataset.n;if(!n)return;const t0=performance.now(),D=700;el.textContent='0';const f=now=>{const p=Math.min(1,(now-t0)/D);el.textContent=fmt(Math.round(n*(1-Math.pow(1-p,3))));if(p<1&&el.isConnected)requestAnimationFrame(f)};requestAnimationFrame(f)})}
const qa=(c,i,t,s,on,bd)=>`<button class="qa ${c}" onclick="${on}"><i class="qi">${ic(i)}</i><span class="qt"><b>${t}</b><small>${s}</small></span>${bd?`<em class="qn">${bd}</em>`:''}<i class="go">${ic('arrow')}</i></button>`;
function home(){const role=S.role,t=tot(),low=items().filter(([k])=>tot(k)<mn(k)).length,pl=S.retur.filter(r=>r.status===PEND),pn=pl.length,ok=okInt();
 const chipOk=`<span class="${ok?'':'bad'}">${ic(ok?'ok':'warn')}${ok?'Stok sinkron dengan riwayat':'Perlu dicek ulang'}</span>`;
 const hero=cta=>{const sp=spark();return `<section class="hero" data-r="${role}"><div class="hx"><div class="hl">Total stok barang jadi siap pakai</div><div class="big"><span class="cu" data-n="${t}">${fmt(t)}</span><small>unit</small></div><div class="chips"><span>${items().length} jenis barang</span><span>${S.batches.filter(b=>b.qty>0).length} batch aktif</span>${chipOk}</div>${cta||''}</div><div class="hs">${sp.svg}<div class="hsc"><span>${sp.n} hari terakhir</span><b>${sp.net<0?'−':'+'}${fmt(Math.abs(sp.net))} unit</b></div></div></section>`};
 const chartCard=()=>{const a=sumP(hp,1,0),b=sumP(hp,-1,0);return `<div class="card cq"><div class="ch"><h3>Grafik Barang Masuk dan Keluar</h3><div class="seg" role="group" aria-label="Periode grafik">${[7,14,30].map(v=>`<button class="${hp===v?'on':''}" aria-pressed="${hp===v}" onclick="hp=${v};render()">${v} hari</button>`).join('')}</div></div><div class="lgd"><span><i class="d1"></i>Barang Masuk<b>${fmt(a)}</b></span><span><i class="d2"></i>Barang Keluar<b>${fmt(b)}</b></span></div><div id="ctip" class="ctip">Arahkan atau sentuh batang untuk melihat angka pasti.</div><div class="cg">${barChart()}</div></div>`};
 const act=n=>`<div class="card"><div class="ch"><h3>Aktivitas terakhir</h3><button class="more" onclick="go('riwayat')">Lihat semua</button></div>${S.tx.slice(0,n).map(txRow).join('')||'<div class="empty">Belum ada aktivitas.</div>'}</div>`;
 const gd=()=>`<details class="card guide"><summary>${ic('bulb')}<b>Cara memakai sebagai ${R[role].n}</b><i class="chev">${ic('chev')}</i></summary><ol>${guide().map(x=>`<li>${x}</li>`).join('')}</ol></details>`;
 if(role==='KG'){
  const att=items().map(([k,n])=>({k,n,v:tot(k),m:mn(k)})).filter(x=>x.v<x.m).sort((a,b)=>a.v/a.m-b.v/b.m).slice(0,5);
  return hero()+`<div class="qas q3">${qa('pri','in','Barang masuk','Dari produksi atau stamping','A.masuk()')}${qa('sec','out','Barang keluar','Kirim ke pelanggan atau stamping','A.keluar()')}${qa('ter','scale','Koreksi stok','Jika fisik beda dengan sistem','A.koreksi()')}</div>
  <div class="grid g3"><div class="st ${low?'warn':''}"><i class="ic">${ic('warn')}</i><div><b>${low}</b><span>Stok menipis</span></div></div><div class="st ${pn?'warn':''}"><i class="ic">${ic('ret')}</i><div><b>${pn}</b><span>Retur menunggu status</span></div></div><div class="st rj"><i class="ic">${ic('ban')}</i><div><b>${S.retur.filter(r=>r.status==='Reject').length}</b><span>Retur reject</span></div></div></div>
  <div class="g2">${chartCard()}<div class="card cq"><div class="ch"><h3>Perlu perhatian</h3><button class="more" onclick="go('stok')">Lihat stok</button></div>${att.map(x=>{const lv=lvl(x.v,x.m);return `<button type="button" class="at" onclick="detailP('${x.k}')"><span class="pth sm">${pimg(pr(x.k))}</span><span class="ai"><b>${esc(x.n)}</b><small>${x.k} · min. ${fmt(x.m)}</small><span class="bar ${lv[0].slice(2)}"><i style="width:${Math.max(4,Math.min(100,x.v/x.m*100)).toFixed(0)}%"></i></span></span><span class="aq"><b>${fmt(x.v)}</b><span class="badge ${lv[0]}">${lv[1]}</span></span></button>`}).join('')||`<div class="okmsg">${ic('ok')}Semua stok di atas batas minimum.</div>`}${pn?`<h3 style="margin:16px 0 4px;font-size:14px">Retur menunggu status QC</h3>${pl.slice(0,3).map(r=>`<div class="row"><div><b>${r.id}</b> · ${r.jumlah} unit<div class="m">${esc(bname(r.batchId))}</div></div><span class="badge b-in">Menunggu</span></div>`).join('')}`:''}</div></div>
  <div class="g2 r">${donut()}${act(4)}</div>`+gd()}
 if(role==='QC'){
  const ql=S.qc.reduce((a,c)=>a+c.lolos,0),qr=S.qc.reduce((a,c)=>a+c.reject,0),qt=ql+qr,rate=qt?ql/qt*100:0,rt=S.retur.length,done=rt-pn,pd=rt?Math.round(done/rt*100):100,pu=pl.reduce((a,r)=>a+r.jumlah,0),C=2*Math.PI*40,rc=n=>S.retur.filter(r=>r.status===n).length;
  return `<section class="hero" data-r="QC"><div class="hx"><div class="hl">Antrean retur menunggu penetapan</div><div class="big"><span class="cu" data-n="${pn}">${pn}</span><small>retur</small></div><div class="chips"><span>${fmt(pu)} unit menunggu</span><span>${rt} retur tercatat</span>${chipOk}</div>${pn?`<button class="hbtn" onclick="go('qc')">Tetapkan status${ic('arrow')}</button>`:''}</div>
  <div class="hs"><div class="ringw"><svg class="rg" viewBox="0 0 100 100" role="img" aria-label="${pd}% retur sudah ditetapkan"><circle class="tk" cx="50" cy="50" r="40" fill="none" stroke-width="9"/><circle class="pg2" cx="50" cy="50" r="40" fill="none" stroke-width="9" stroke-linecap="round" stroke-dasharray="${(C*pd/100).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 50 50)"/><text class="rgt" x="50" y="50" text-anchor="middle" dominant-baseline="central">${pd}%</text></svg><div><b>${done} dari ${rt} retur</b><small>${pn?'sudah ditetapkan, sisanya menunggu':'semua retur sudah ditetapkan'}</small></div></div></div></section>
  <div class="qas q4">${qa('pri','ret','Catat retur','Barang kembali dari pelanggan','A.retur()')}${qa('sec','search','Kerja QC',pn?pn+' retur menunggu status':'Antrean kosong',"go('qc')",pn||'')}${qa('ter','note','Hasil QC','Catat lolos dan reject','A.qc()')}${qa('ter','cal','Tanggal produksi','Untuk urutan FIFO','A.tglprod()')}</div>
  <div class="grid g3"><div class="st"><i class="ic">${ic('ok')}</i><div><b>${fmt(ql)}</b><span>Unit lolos QC</span></div></div><div class="st rj"><i class="ic">${ic('ban')}</i><div><b>${fmt(qr)}</b><span>Unit reject QC</span></div></div><div class="st ${pn?'warn':''}"><i class="ic">${ic('ret')}</i><div><b>${done}/${rt}</b><span>Retur sudah ditetapkan</span></div></div></div>
  <div class="g2 e"><div class="card"><div class="ch"><h3>Antrean retur</h3><button class="more" onclick="go('qc')">Lihat semua</button></div>${pl.slice(0,4).map(r=>`<div class="row"><div><b>${r.id}</b> · ${r.jumlah} unit<div class="m">${esc(bname(r.batchId))} · ${fd(r.tanggal)}<br>${esc(r.alasan)}</div></div><button class="btn sm" onclick="A.status('${r.id}')">Tetapkan</button></div>`).join('')||`<div class="okmsg">${ic('ok')}Tidak ada retur yang menunggu penetapan.</div>`}</div>
  <div class="card"><div class="ch"><h3>Ringkasan pemeriksaan</h3><button class="more" onclick="go('qc')">Detail</button></div>${qt?`<div class="rate"><b>${rate.toFixed(1).replace('.',',')}%</b><span>unit lolos pemeriksaan</span></div><div class="pbar" role="img" aria-label="Lolos ${ql}, reject ${qr}"><i class="ps1" style="width:${rate}%"></i><i class="ps2" style="width:${100-rate}%"></i></div><div class="lgd"><span><i class="d1"></i>Lolos<b>${fmt(ql)}</b></span><span><i class="d2"></i>Reject<b>${fmt(qr)}</b></span></div>`:'<div class="empty">Belum ada hasil pemeriksaan.</div>'}<div class="pst"><div class="pb"><b>${pn}</b><span>Menunggu</span></div><div class="pb"><b>${rc('Dapat digunakan')}</b><span>Dapat digunakan</span></div><div class="pb"><b>${rc('Reject')}</b><span>Reject</span></div></div>${S.qc.slice(0,2).map(c=>`<div class="row"><div><b>${esc(bname(c.batchId))}</b><div class="m">${fd(c.tanggal)}${c.ket?' · '+esc(c.ket):''}</div></div><span><span class="badge b-ok">Lolos ${c.lolos}</span> <span class="badge ${c.reject?'b-no':'b-ok'}">Reject ${c.reject}</span></span></div>`).join('')}</div></div>`+act(3)+gd()}
 // Manajemen: ringkasan eksekutif (hanya lihat)
 const a=sumP(hp,1,0),b=sumP(hp,-1,0);
 return hero(`<button class="hbtn" onclick="go('laporan')">Buka laporan${ic('arrow')}</button>`)+`<div class="grid g3"><div class="st"><i class="ic">${ic('in')}</i><div><b>${fmt(a)}</b><span>Masuk · ${hp} hari${dlt(a,sumP(hp,1,hp))}</span></div></div><div class="st rj"><i class="ic">${ic('out')}</i><div><b>${fmt(b)}</b><span>Keluar · ${hp} hari${dlt(b,sumP(hp,-1,hp))}</span></div></div><div class="st ${low?'warn':''}"><i class="ic">${ic('warn')}</i><div><b>${low}</b><span>Stok menipis</span></div></div></div>
 <div class="g2">${chartCard()}${donut()}</div>`+act(4)+gd()}
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(cur&&view==='home'&&document.querySelector('.cg')&&!document.querySelector('.ov'))fitChart()},150)});
function stok(){const s=q.s.toLowerCase();const list=items().filter(([k,n])=>!s||(k+n).toLowerCase().includes(s)||S.batches.some(b=>b.kode===k&&(b.prod.includes(s)||fd(b.prod).toLowerCase().includes(s))));
 return `<div class="tools"><input id="sq" placeholder="Cari kode, nama, atau tanggal produksi" value="${esc(q.s)}" oninput="q.s=this.value;sfind()"></div><div id="sl">${slist(list)}</div>`}
const slist=l=>l.length?l.map(([k,n])=>{const s=tot(k),lv=lvl(s,mn(k)),f=fifo(k)[0];return `<div class="card stk-${lv[0]}"><div style="display:flex;justify-content:space-between;gap:8px"><div><b>${esc(n)}</b><div class="m" style="color:var(--mu)">${k}</div></div><div style="text-align:right"><b style="font-size:22px">${fmt(s)}</b><br><span class="badge ${lv[0]}">${lv[1]}</span></div></div>
 ${S.batches.filter(b=>b.kode===k).sort((a,b)=>a.prod.localeCompare(b.prod)).map(b=>`<div class="row"><span>Produksi ${fd(b.prod)} ${f&&f.id===b.id?'<span class="badge fifo">Ambil dulu (FIFO)</span>':''}</span><b>${fmt(b.qty)}</b></div>`).join('')}</div>`}).join(''):'<div class="empty">Barang tidak ditemukan. Coba kata kunci lain.</div>';
window.sfind=()=>{const s=q.s.toLowerCase();$('#sl').innerHTML=slist(items().filter(([k,n])=>!s||(k+n).toLowerCase().includes(s)||S.batches.some(b=>b.kode===k&&(b.prod.includes(s)||fd(b.prod).toLowerCase().includes(s)))))};
function catat(){return `<div class="top"><h2>Catat transaksi</h2></div><div class="act"><button class="btn" onclick="A.masuk()">${ic('in')}Barang masuk<small>Produksi atau kembali dari stamping</small></button><button class="btn am" onclick="A.keluar()">${ic('out')}Barang keluar<small>Pelanggan, stamping, sampel</small></button><button class="btn out" onclick="A.koreksi()">${ic('scale')}Koreksi stok<small>Wajib alasan dan bukti</small></button></div><div class="card"><h3>Stok tidak bisa diedit langsung</h3><p>Setiap perubahan stok harus lewat transaksi sehingga selalu ada jejak: siapa, kapan, dan berapa.</p></div><div class="card"><h3>Transaksi terakhir</h3>${S.tx.slice(0,6).map(txRow).join('')}</div>`}
function qcv(){return `<div class="act"><button class="btn" onclick="A.retur()">${ic('ret')}Catat retur</button><button class="btn out" onclick="A.tglprod()">${ic('cal')}Tanggal produksi</button><button class="btn am" onclick="A.qc()">${ic('note')}Hasil pemeriksaan</button></div>
 <div class="card"><h3>Daftar retur</h3>${S.retur.map(r=>`<div class="row"><div><b>${r.id}</b> · ${r.jumlah} unit · ${esc(bname(r.batchId))}<div class="m">${fd(r.tanggal)} · ${esc(r.alasan)} · ${esc(r.kondisi)}${r.pel?`<br>Pelanggan: ${esc(r.pel)}${r.sj?' · SJ: '+esc(r.sj):''}`:''}${r.ket?'<br>Penanganan: '+esc(r.ket):''}</div></div>${r.status===PEND?`<button class="btn sm" onclick="A.status('${r.id}')">Tetapkan</button>`:pb(r.status)}</div>`).join('')||'<div class="empty">Belum ada retur.</div>'}</div>
 <div class="card"><h3>Hasil pemeriksaan QC</h3>${S.qc.map(c=>`<div class="row"><div><b>${esc(bname(c.batchId))}</b><div class="m">${fd(c.tanggal)}${c.ket?' · '+esc(c.ket):''}</div></div><span><span class="badge b-ok">Lolos ${c.lolos}</span> <span class="badge ${c.reject?'b-no':'b-ok'}">Reject ${c.reject}</span></span></div>`).join('')}</div>`}
const okInt=()=>S.batches.every(b=>S.tx.filter(t=>t.batchId===b.id).reduce((a,t)=>a+t.delta,0)===b.qty);
function filt(){return S.tx.filter(t=>(!q.j||t.jenis===q.j)&&(!q.a||t.tanggal>=q.a)&&(!q.b||t.tanggal<=q.b)&&(!q.s||(t.nama+t.kode+t.id).toLowerCase().includes(q.s.toLowerCase())))}
function riwayat(){return `<div class="ver ${okInt()?'pos':'neg'}">${okInt()?ic('ok')+' Stok terverifikasi dengan riwayat transaksi':ic('warn')+' Stok tidak cocok dengan riwayat, periksa data'}</div>
 <div class="tools"><input placeholder="Cari barang atau ID" value="${esc(q.s)}" oninput="q.s=this.value;document.getElementById('rl').innerHTML=rl()"><select onchange="q.j=this.value;render()"><option value="">Semua jenis</option>${['Masuk','Keluar','Retur Dapat Digunakan','Penyesuaian Stok'].map(j=>`<option ${q.j===j?'selected':''}>${j}</option>`).join('')}</select><input type="date" value="${q.a}" onchange="q.a=this.value;render()" title="Dari"><input type="date" value="${q.b}" onchange="q.b=this.value;render()" title="Sampai"></div>
 <div class="card" id="rl">${rl()}</div>`}
const rl=()=>filt().map(txRow).join('')||'<div class="empty">Riwayat tidak tersedia untuk kriteria ini.</div>';
let rp={t:'Stok Terkini',a:dd(-30),b:today()};
function rows(){const inr=d=>d>=rp.a&&d<=rp.b;const T=rp.t;
 if(T==='Stok Terkini')return[['Kode','Barang','Tgl Produksi','Stok'],S.batches.map(b=>[b.kode,b.nama,b.prod,b.qty])];
 if(T==='Transaksi Masuk/Keluar')return[['ID','Tanggal','Jenis','Barang','Jumlah','Asal/Tujuan','Pelanggan','No. surat jalan'],S.tx.filter(t=>inr(t.tanggal)&&['Masuk','Keluar'].includes(t.jenis)).map(t=>[t.id,t.tanggal,t.jenis,t.nama,t.delta,t.asal,t.pel||'',t.sj||''])];
 if(T==='Retur dan Reject')return[['ID','Tanggal','Barang','Jumlah','Status','Alasan','Pelanggan','No. surat jalan'],S.retur.filter(r=>inr(r.tanggal)).map(r=>[r.id,r.tanggal,bname(r.batchId),r.jumlah,r.status,r.alasan,r.pel||'',r.sj||''])];
 if(T==='Hasil QC')return[['ID','Tanggal','Barang','Lolos','Reject','Keterangan'],S.qc.filter(c=>inr(c.tanggal)).map(c=>[c.id,c.tanggal,bname(c.batchId),c.lolos,c.reject,c.ket])];
 return[['ID','Tanggal','Barang','Sebelum','Sesudah','Alasan','Bukti'],S.tx.filter(t=>inr(t.tanggal)&&t.jenis==='Penyesuaian Stok').map(t=>[t.id,t.tanggal,t.nama,t.before,t.after,t.alasan,t.bukti])]}
window.csv=()=>{if(rp.b<rp.a)return toast('Tanggal akhir tidak boleh sebelum tanggal awal',1);const[h,r]=rows();const c=[h,...r].map(x=>x.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([c],{type:'text/csv'}));a.download='laporan.csv';a.click()};
function laporan(){const bad=rp.b<rp.a,[h,r]=bad?[[],[]]:rows();
 return `<div class="tools"><select onchange="rp.t=this.value;render()">${['Stok Terkini','Transaksi Masuk/Keluar','Retur dan Reject','Hasil QC','Penyesuaian Stok'].map(x=>`<option ${rp.t===x?'selected':''}>${x}</option>`).join('')}</select><input type="date" value="${rp.a}" onchange="rp.a=this.value;render()"><input type="date" value="${rp.b}" onchange="rp.b=this.value;render()"></div>
 ${bad?'<div class="err">Periode tidak valid. Tanggal akhir tidak boleh sebelum tanggal awal.</div>':`<div class="card sc">${r.length?`<table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${r.map(x=>`<tr>${x.map(v=>`<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</table>`:'<div class="empty">Data tidak tersedia pada periode ini.</div>'}</div><div class="acts"><button class="btn" onclick="csv()">Ekspor CSV</button><button class="btn out" onclick="print()">Cetak</button></div>`}`}
function profil(){const my=S.tx.filter(t=>t.user.includes('('+cur.u+')'));
 return `<div class="card"><h3>Akun saya</h3><div class="row"><span>Nama</span><b>${esc(cur.n)}</b></div><div class="row"><span>Username</span><b>${esc(cur.u)}</b></div><div class="row"><span>Peran</span><b>${R[cur.r].n}</b></div><div class="act" style="margin-top:12px"><button class="btn out" onclick="pw()">${ic('key')}Ganti password</button><button class="btn am" onclick="out()">${ic('logout')}Keluar</button></div></div><div class="card"><h3>Hak akses peran ini</h3><p>${R[cur.r].d}</p></div><div class="card"><h3>Aktivitas saya (${my.length})</h3>${my.slice(0,8).map(txRow).join('')||'<div class="empty">Belum ada transaksi dari akun ini.</div>'}</div>`}
let pv=null;
function render(){const app=$('#app');
 if(!cur){pv=null;app.innerHTML=`<div class="lg"><div class="lg-bg"></div>
 <header class="lg-top"><div class="lg-brand">${LOGO}<span class="bt"><b>StokGudang <em>Prima</em></b><small>CV. Prima Widya</small></span></div><details class="lg-pop"><summary>${ic('info')}Info peran</summary><div class="pop"><b>Menu mengikuti peran akun</b>${Object.values(R).map(r=>`<p><b>${r.n}</b>${r.d}</p>`).join('')}</div></details></header>
 <div class="lg-main"><section class="lg-vis"><div class="lg-art">${SCENE}${BOTS}</div><div class="lg-copy"><span class="lg-chip">Gudang botol dan tutup herbal</span><h1>Stok rapi,<br>riwayat <em>jelas</em>.</h1><p>Catat barang masuk, keluar, retur, dan koreksi stok di satu tempat, lengkap dengan jejak siapa, kapan, dan berapa.</p><div class="lg-ft"><span>${ic('in')}Masuk dan keluar</span><span>${ic('ret')}Retur dan QC</span><span>${ic('note')}Riwayat dan laporan</span></div></div></section>
 <div class="lg-card"><h2>Masuk</h2><p class="lg-sub">Gunakan akun Anda. Menu dan hak akses mengikuti peran akun.</p><form class="lf" onsubmit="login(event)"><label>Username</label><div class="fi">${ic('user')}<input name="u" autocomplete="username" placeholder="Masukkan username" required></div><label>Password</label><div class="fi pw">${ic('lock')}<input name="p" type="password" autocomplete="current-password" placeholder="Masukkan password" required><button type="button" class="eye" aria-label="Tampilkan atau sembunyikan password" onclick="const i=this.parentNode.querySelector('input');i.type=i.type==='password'?'text':'password'">${ic('eye')}</button></div><div id="le" class="err"></div><button class="btn lg-go">Masuk${ic('back')}</button></form><details class="demo"><summary>Akun demo (password awal)</summary><table>${DEF.map(d=>`<tr><td>${R[d[2]].n}</td><td>${d[0]}</td><td>${d[1]}</td></tr>`).join('')}</table><small>Hapus daftar ini sebelum dipakai sungguhan.</small></details></div></div></div>`;return}
 const r=R[S.role],T={produk:['Produk',produkv],home:['Beranda',home],stok:['Stok barang',stok],catat:['Catat',catat],qc:['Kerja QC',qcv],riwayat:['Riwayat',riwayat],laporan:['Laporan',laporan],profil:['Profil',profil]};
 if(!r.nav.some(n=>n[0]===view))view='home';
 const fresh=pv!==view;pv=view;
 app.innerHTML=`<div class="shell" data-r="${S.role}"><nav aria-label="Navigasi utama"><div class="brand">${LOGO}<span class="bt"><b>StokGudang <em>Prima</em></b><small>CV. Prima Widya</small></span></div>${r.nav.map(n=>`<button class="${view===n[0]?'on':''}"${view===n[0]?' aria-current="page"':''} onclick="go('${n[0]}')"><i>${ic(n[2])}</i><span>${n[1]}</span></button>`).join('')}</nav><main class="${fresh?'in':''}"><div class="top"><div><h2>${view==='home'?greet():T[view][0]}</h2>${view==='home'?`<p>${fdl()}</p>`:''}</div><span class="who" data-r="${S.role}" title="Peran aktif"><i class="av">${ic({KG:'fac',QC:'search',MG:'chart'}[S.role])}</i>${r.n}</span></div><div class="pg">${T[view][1]()}${cur.r==='KG'?'<p style="text-align:center;margin-top:20px"><button class="btn sm out" onclick="reset()">Reset data demo</button></p>':''}</div></main></div>`;
 if(fresh)scrollTo(0,0);
 if(document.querySelector('.cg'))fitChart();
 if(fresh)countUp()}
if(SBON){app.innerHTML='<div class="boot"><div class="spin"></div><p>Menghubungkan ke database…</p></div>';
 pull().then(async()=>{if(DIRTY)await flush();{const x=U.find(y=>y.u===sessionStorage.getItem('sgp_sess'));if(x)enter(x)}render()}).catch(e=>{app.innerHTML=`<div class="boot"><h3>Gagal terhubung ke database</h3><p>${esc(dbErr(e))}</p><p class="s">Periksa SUPABASE_URL dan SUPABASE_ANON_KEY, dan pastikan supabase_schema.sql sudah dijalankan.</p><button class="btn" onclick="location.reload()">Coba lagi</button></div>`})}
else{render();setTimeout(()=>toast('Mode lokal: Supabase belum dikonfigurasi, data hanya tersimpan di perangkat ini.',1),400)}
