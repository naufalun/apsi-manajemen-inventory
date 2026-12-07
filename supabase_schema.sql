-- StokGudang Prima (CV. Prima Widya) - skema Supabase (PostgreSQL)
-- Jalankan seluruh isi file ini di Supabase > SQL Editor > New query > Run.
-- Aman dijalankan ulang (IF NOT EXISTS / ON CONFLICT DO NOTHING).

create table if not exists products(
  kode text primary key, nama text not null,
  kat text not null default 'Botol' check (kat in ('Botol','Tutup')),
  min_stok int not null default 200 check (min_stok >= 0),
  cat text default '', foto_url text default '', created_at timestamptz default now());

create table if not exists customers(nama text primary key);

create table if not exists batches(
  id text primary key,
  kode text not null references products(kode) on update cascade,
  nama text not null, prod_date date not null,
  qty int not null default 0 constraint batches_qty_check check (qty >= 0));  -- dikelola trigger di bawah

create table if not exists transactions(
  id text primary key, jenis text not null,
  batch_id text not null references batches(id),
  kode text, nama text, prod_date date,
  delta int not null, qty_before int, qty_after int,
  asal text default '', alasan text default '', bukti text default '', cat text default '',
  pel text default '', sj text default '', user_name text,
  tanggal date not null, waktu timestamptz not null default now());
create index if not exists idx_tx_waktu on transactions(waktu desc, id desc);
create index if not exists idx_tx_batch on transactions(batch_id);

create table if not exists returns(
  id text primary key, batch_id text not null references batches(id),
  jumlah int not null check (jumlah > 0), tanggal date, alasan text, kondisi text,
  pel text default '', sj text default '',
  status_qc text not null default 'Menunggu penetapan status'
    check (status_qc in ('Menunggu penetapan status','Dapat digunakan','Reject')),
  ket text default '');

create table if not exists qc_checks(
  id text primary key, batch_id text not null references batches(id),
  lolos int not null check (lolos >= 0), reject int not null check (reject >= 0),
  ket text default '', tanggal date);

create table if not exists users(
  username text primary key, pass_hash text not null,
  role text not null check (role in ('KG','QC','MG')), nama text not null);

-- Saldo batch = jumlah seluruh delta transaksi. Trigger ini menjaga saldo tetap benar
-- walau dua perangkat menyimpan bersamaan, dan MENOLAK transaksi yang membuat stok < 0.
create or replace function apply_tx_qty() returns trigger language plpgsql as $$
begin
  update batches set qty = qty + new.delta where id = new.batch_id;
  return null;
end $$;
drop trigger if exists trg_tx_qty on transactions;
create trigger trg_tx_qty after insert on transactions
  for each row execute function apply_tx_qty();

-- Row Level Security: aplikasi memakai anon key dan autentikasi di sisi aplikasi,
-- jadi anon diberi akses penuh ke tabel aplikasi (lihat catatan keamanan di README).
do $$ declare t text; begin
  foreach t in array array['products','customers','batches','transactions','returns','qc_checks','users'] loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists app_all on %I', t);
    execute format('create policy app_all on %I for all to anon, authenticated using (true) with check (true)', t);
  end loop; end $$;

-- Bucket foto produk (publik) + kebijakan akses.
insert into storage.buckets(id, name, public) values ('product-images','product-images',true)
  on conflict (id) do nothing;
drop policy if exists product_images_all on storage.objects;
create policy product_images_all on storage.objects for all to anon, authenticated
  using (bucket_id = 'product-images') with check (bucket_id = 'product-images');

-- ================= DATA AWAL (DEMO) =================
insert into products(kode,nama,kat,min_stok,cat,foto_url) values
  ('BKA-100','Botol Kaca Amber 100 ml','Botol',200,'',''),
  ('BKB-250','Botol Kaca Bening 250 ml','Botol',200,'',''),
  ('BPT-500','Botol PET 500 ml','Botol',200,'',''),
  ('BPP-030','Botol Pipet 30 ml','Botol',200,'',''),
  ('BSP-060','Botol Spray 60 ml','Botol',200,'',''),
  ('TUT-028','Tutup Flip-Top 28 mm','Tutup',300,'','')
on conflict do nothing;
insert into customers(nama) values
  ('CV Herbal Sehat Nusantara'),
  ('PT Jamu Sejahtera Abadi'),
  ('UD Sari Wangi')
on conflict do nothing;
insert into batches(id,kode,nama,prod_date) values
  ('B1','BKA-100','Botol Kaca Amber 100 ml',(current_date-30)),
  ('B2','BKA-100','Botol Kaca Amber 100 ml',(current_date-12)),
  ('B3','BKB-250','Botol Kaca Bening 250 ml',(current_date-30)),
  ('B4','BKB-250','Botol Kaca Bening 250 ml',(current_date-12)),
  ('B5','BPT-500','Botol PET 500 ml',(current_date-30)),
  ('B6','BPT-500','Botol PET 500 ml',(current_date-12)),
  ('B7','BPP-030','Botol Pipet 30 ml',(current_date-30)),
  ('B8','BPP-030','Botol Pipet 30 ml',(current_date-12)),
  ('B9','BSP-060','Botol Spray 60 ml',(current_date-30)),
  ('B10','BSP-060','Botol Spray 60 ml',(current_date-12))
on conflict do nothing;
insert into transactions(id,jenis,batch_id,kode,nama,prod_date,delta,qty_before,qty_after,asal,alasan,bukti,cat,pel,sj,user_name,tanggal,waktu) values
  ('TRX-20261106-001','Masuk','B1','BKA-100','Botol Kaca Amber 100 ml',(current_date-30),600,0,600,'Produksi','','','','','','Kepala Gudang',(current_date-29),(((current_date-29))::timestamp+interval '9 hours'+interval '0 minutes')),
  ('TRX-20261124-001','Masuk','B2','BKA-100','Botol Kaca Amber 100 ml',(current_date-12),450,0,450,'Produksi','','','','','','Kepala Gudang',(current_date-11),(((current_date-11))::timestamp+interval '9 hours'+interval '1 minutes')),
  ('TRX-20261106-002','Masuk','B3','BKB-250','Botol Kaca Bening 250 ml',(current_date-30),570,0,570,'Produksi','','','','','','Kepala Gudang',(current_date-29),(((current_date-29))::timestamp+interval '9 hours'+interval '2 minutes')),
  ('TRX-20261124-002','Masuk','B4','BKB-250','Botol Kaca Bening 250 ml',(current_date-12),420,0,420,'Produksi','','','','','','Kepala Gudang',(current_date-11),(((current_date-11))::timestamp+interval '9 hours'+interval '3 minutes')),
  ('TRX-20261106-003','Masuk','B5','BPT-500','Botol PET 500 ml',(current_date-30),540,0,540,'Produksi','','','','','','Kepala Gudang',(current_date-29),(((current_date-29))::timestamp+interval '9 hours'+interval '4 minutes')),
  ('TRX-20261124-003','Masuk','B6','BPT-500','Botol PET 500 ml',(current_date-12),390,0,390,'Produksi','','','','','','Kepala Gudang',(current_date-11),(((current_date-11))::timestamp+interval '9 hours'+interval '5 minutes')),
  ('TRX-20261106-004','Masuk','B7','BPP-030','Botol Pipet 30 ml',(current_date-30),510,0,510,'Produksi','','','','','','Kepala Gudang',(current_date-29),(((current_date-29))::timestamp+interval '9 hours'+interval '6 minutes')),
  ('TRX-20261124-004','Masuk','B8','BPP-030','Botol Pipet 30 ml',(current_date-12),360,0,360,'Produksi','','','','','','Kepala Gudang',(current_date-11),(((current_date-11))::timestamp+interval '9 hours'+interval '7 minutes')),
  ('TRX-20261106-005','Masuk','B9','BSP-060','Botol Spray 60 ml',(current_date-30),480,0,480,'Produksi','','','','','','Kepala Gudang',(current_date-29),(((current_date-29))::timestamp+interval '9 hours'+interval '8 minutes')),
  ('TRX-20261124-005','Masuk','B10','BSP-060','Botol Spray 60 ml',(current_date-12),330,0,330,'Produksi','','','','','','Kepala Gudang',(current_date-11),(((current_date-11))::timestamp+interval '9 hours'+interval '9 minutes')),
  ('TRX-20261126-001','Keluar','B1','BKA-100','Botol Kaca Amber 100 ml',(current_date-30),-250,600,350,'Pengiriman Pelanggan','','','','CV Herbal Sehat Nusantara','SJ-DEMO','Kepala Gudang',(current_date-9),(((current_date-9))::timestamp+interval '9 hours'+interval '10 minutes')),
  ('TRX-20261130-001','Keluar','B5','BPT-500','Botol PET 500 ml',(current_date-30),-150,540,390,'Stamping','','','','','','Kepala Gudang',(current_date-5),(((current_date-5))::timestamp+interval '9 hours'+interval '11 minutes')),
  ('TRX-20261202-001','Keluar','B7','BPP-030','Botol Pipet 30 ml',(current_date-30),-390,510,120,'Pengiriman Pelanggan','','','','CV Herbal Sehat Nusantara','SJ-DEMO','Kepala Gudang',(current_date-3),(((current_date-3))::timestamp+interval '9 hours'+interval '12 minutes')),
  ('TRX-20261203-001','Masuk','B5','BPT-500','Botol PET 500 ml',(current_date-30),100,390,490,'Kembali dari Stamping','','','','','','Kepala Gudang',(current_date-2),(((current_date-2))::timestamp+interval '9 hours'+interval '13 minutes')),
  ('TRX-20261204-001','Penyesuaian Stok','B3','BKB-250','Botol Kaca Bening 250 ml',(current_date-30),-12,570,558,'','Selisih hasil hitung fisik','BA-Opname-04','','','','Kepala Gudang',(current_date-1),(((current_date-1))::timestamp+interval '9 hours'+interval '14 minutes')),
  ('TRX-20261205-001','Retur Dapat Digunakan','B4','BKB-250','Botol Kaca Bening 250 ml',(current_date-12),20,420,440,'RTR-002','','','','','','Sistem',(current_date-0),(((current_date-0))::timestamp+interval '9 hours'+interval '15 minutes'))
on conflict do nothing;
insert into returns(id,batch_id,jumlah,tanggal,alasan,kondisi,pel,sj,status_qc,ket) values
  ('RTR-001','B2',30,(current_date-4),'Botol retak dari pelanggan','Retak di leher botol','','','Reject','Retak, dimusnahkan'),
  ('RTR-002','B4',20,(current_date-2),'Salah ukuran','Utuh, tidak rusak','','','Dapat digunakan','Utuh, dikembalikan ke stok'),
  ('RTR-003','B6',15,(current_date-1),'Label bergeser','Perlu dicek ulang','','','Menunggu penetapan status','')
on conflict do nothing;
insert into qc_checks(id,batch_id,lolos,reject,ket,tanggal) values
  ('QC-002','B9',395,0,'',(current_date-1)),
  ('QC-001','B8',430,20,'Goresan pada badan botol',(current_date-3))
on conflict do nothing;
insert into users(username,pass_hash,role,nama) values
  ('kepala.gudang','86ff582ec6e892a','KG','Kepala Gudang'),
  ('qc.prima','7b4d94bd4a5cbee1','QC','Petugas QC'),
  ('manajemen','64c016fe8fd3fbb6','MG','Manajemen')
on conflict do nothing;
