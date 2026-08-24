"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Link from "next/link";

const API = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080";
type Section = "dashboard" | "beranda" | "tentang" | "angkatan" | "anggota" | "kenangan" | "pendiri" | "pengaturan";

type Row = Record<string, any>;

export default function AdminPage() {
  const [section, setSection] = useState<Section>("dashboard");
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [login, setLogin] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  useEffect(() => { fetch(`${API}/api/admin/auth/me`, { credentials: "include" }).then((r) => setAuthed(r.ok)).catch(() => setAuthed(false)); }, []);

  async function signIn(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!login.username.trim() || !login.password) {
      setError("Username dan password wajib diisi.");
      return;
    }

    try {
      const res = await fetch(`${API}/api/admin/auth/login`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: login.username.trim(), password: login.password }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setError(body.message || "Username atau password salah.");
        return;
      }

      setAuthed(true);
    } catch {
      setError(
        `Tidak dapat terhubung ke server KAPPAL di ${API}. Pastikan backend sedang berjalan dan konfigurasi CORS sudah benar.`,
      );
    }
  }

  async function signOut() {
    try {
      await fetch(`${API}/api/admin/auth/logout`, { method: "POST", credentials: "include" });
    } finally {
      setAuthed(false);
    }
  }

  if (authed === null) return <div className="kadmin-screen">Memuat panel KAPPAL...</div>;
  if (!authed) return <Login login={login} setLogin={setLogin} onSubmit={signIn} error={error} />;
  return <AdminShell section={section} setSection={setSection} signOut={signOut} />;
}

function Login({ login, setLogin, onSubmit, error }: any) {
  return (
    <main className="kadmin-login-page">
      <div className="kadmin-login-background" aria-hidden="true">
        <div className="kadmin-login-grid" />
        <div className="kadmin-login-glow" />
        <span className="kadmin-login-mark kadmin-login-mark-one">K</span>
        <span className="kadmin-login-mark kadmin-login-mark-two">KAPPAL</span>
      </div>

      <div className="kadmin-login-layout">
        <section className="kadmin-login-story">
          <Link href="/" className="kadmin-login-brand">
            <strong>KAPPAL</strong>
            <span>Kelompok Aktivitas Pelajar<br />Pecinta Alam dan Lingkungan</span>
          </Link>
          <div className="kadmin-login-story-copy">
            <span className="kadmin-eyebrow">RUANG PENGELOLA</span>
            <h1>Menjaga cerita KAPPAL tetap hidup.</h1>
            <p>
              Kelola angkatan, anggota, nomor rimba, kenangan, dan informasi KAPPAL
              dari satu tempat. Sederhana untuk dipakai, rapi untuk diteruskan.
            </p>
          </div>
          <div className="kadmin-login-story-footer">
            <span>“Satria Wira Dharma Buana”</span>
            <span>© KAPPAL</span>
          </div>
        </section>

        <section className="kadmin-login-panel">
          <form onSubmit={onSubmit} className="kadmin-login-card">
            <div className="kadmin-login-card-head">
              <span className="kadmin-eyebrow">PANEL ADMIN KAPPAL</span>
              <div className="kadmin-login-number">01</div>
            </div>
            <div>
              <h2>Masuk</h2>
              <p>Gunakan akun pengelola untuk melanjutkan.</p>
            </div>

            <label className="kadmin-login-field">
              <span>USERNAME</span>
              <input
                value={login.username}
                onChange={(e) => setLogin({ ...login, username: e.target.value })}
                autoComplete="username"
                autoFocus
                placeholder="Masukkan username"
              />
            </label>

            <label className="kadmin-login-field">
              <span>PASSWORD</span>
              <input
                type="password"
                value={login.password}
                onChange={(e) => setLogin({ ...login, password: e.target.value })}
                autoComplete="current-password"
                placeholder="Masukkan password"
              />
            </label>

            {error && (
              <div className="kadmin-login-error" role="alert">
                <strong>Login belum berhasil.</strong>
                <span>{error}</span>
              </div>
            )}

            <button className="kadmin-login-submit" type="submit">
              <span>Masuk ke panel</span>
              <b>↗</b>
            </button>

            <Link href="/" className="kadmin-login-back">
              ← Kembali ke website KAPPAL
            </Link>
          </form>
        </section>
      </div>
      <AdminStyles />
    </main>
  );
}

function AdminShell({ section, setSection, signOut }: { section: Section; setSection: (s: Section)=>void; signOut:()=>void }) {
 const [data,setData]=useState<Row[]>([]); const [overview,setOverview]=useState<Row>({}); const [content,setContent]=useState<Row>({}); const [refresh,setRefresh]=useState(0); const [search,setSearch]=useState("");
 useEffect(()=>{ (async()=>{ if(section==="dashboard") setOverview(await api("/api/admin/overview")); if(section==="beranda"||section==="tentang"){const rows=await api("/api/admin/content"); setContent(Object.fromEntries(rows.map((x:Row)=>[x.content_key,x.content_value])));} if(["angkatan","anggota","kenangan","pendiri"].includes(section)) setData(await api(`/api/admin/${section === "angkatan" ? "generations" : section === "anggota" ? "members" : section === "kenangan" ? "memories" : "founders"}`)); })(); },[section,refresh]);
 const filtered=useMemo(()=>data.filter(x=>JSON.stringify(x).toLowerCase().includes(search.toLowerCase())),[data,search]);
 return <main className="kadmin"><aside className="kadmin-side"><Link href="/" className="kadmin-logo">KAPPAL<span>Panel Pengelola</span></Link><div className="kadmin-menu">{(["dashboard","beranda","tentang","angkatan","anggota","kenangan","pendiri","pengaturan"] as Section[]).map(s=><button key={s} className={section===s?"active":""} onClick={()=>setSection(s)}>{labels[s]}</button>)}</div><div className="kadmin-side-bottom"><small>Administrator</small><button onClick={signOut}>Keluar</button></div></aside><section className="kadmin-main"><header><div><span className="kadmin-eyebrow">KAPPAL · PANEL PENGELOLA</span><h1>{labels[section]}</h1></div><span className="kadmin-live"><i/> Website aktif</span></header><div className="kadmin-content">{section==="dashboard"&&<Dashboard overview={overview} />}{(section==="beranda"||section==="tentang")&&<ContentEditor section={section} content={content} setContent={setContent} refresh={()=>setRefresh(refresh+1)} />}{["angkatan","anggota","kenangan","pendiri"].includes(section)&&<CrudList section={section} rows={filtered} search={search} setSearch={setSearch} refresh={()=>setRefresh(refresh+1)} />}{section==="pengaturan"&&<Settings/>}</div></section><AdminStyles/></main>;
}

const labels:Record<Section,string>={dashboard:"Dashboard",beranda:"Beranda",tentang:"Tentang KAPPAL",angkatan:"Angkatan",anggota:"Anggota",kenangan:"Kenangan",pendiri:"Elang Rimba",pengaturan:"Pengaturan"};
async function api(path:string, init:RequestInit = {}) {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");

  let response: Response;
  try {
    response = await fetch(`${API}${path}`, { ...init, credentials: "include", headers });
  } catch {
    throw new Error(`Tidak dapat menghubungi API KAPPAL di ${API}. Periksa backend dan CORS.`);
  }

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || `Request gagal (${response.status})`);
  }
  return response.status === 204 ? null : response.json();
}

function Dashboard({overview}:{overview:Row}){return <><div className="kadmin-welcome"><div><span className="kadmin-eyebrow">SELAMAT DATANG</span><h2>Kelola cerita KAPPAL dari sini.</h2><p>Tambahkan anggota, perbarui angkatan, simpan kenangan kegiatan, dan jaga informasi KAPPAL tetap rapi untuk generasi berikutnya.</p></div><Link className="kadmin-outline" href="/">Lihat website ↗</Link></div><div className="kadmin-stats">{[[overview.generations||0,"Angkatan"],[overview.members||0,"Nomor rimba"],[overview.memories||0,"Kenangan"],[overview.founders||0,"Elang Rimba"]].map(([n,l])=><div key={String(l)}><strong>{n}</strong><span>{l}</span></div>)}</div><div className="kadmin-note"><b>Catatan</b><p>Data di panel ini tersimpan langsung ke database melalui API admin.</p></div></>}

const CONTENT_GROUPS = {
  beranda: [
    { title: "01 · Hero", description: "Tulisan utama yang pertama kali dilihat pengunjung website.", fields: [
      ["home.hero.title", "Judul utama", "input"], ["home.hero.description", "Deskripsi", "textarea"],
      ["home.hero.primary_label", "Tombol utama", "input"], ["home.hero.secondary_label", "Tombol kedua", "input"],
    ]},
    { title: "02 · Tentang KAPPAL", description: "Intro singkat yang tampil setelah hero.", fields: [
      ["home.intro.kicker", "Label section", "input"], ["home.intro.title", "Judul", "input"],
      ["home.intro.description", "Deskripsi", "textarea"], ["home.intro.values", "Nilai utama", "input"],
    ]},
    { title: "03 · Kegiatan", description: "Headline dan teks pengantar bagian foto kegiatan.", fields: [
      ["home.moments.kicker", "Label section", "input"], ["home.moments.title", "Judul", "input"],
      ["home.moments.description", "Deskripsi", "textarea"], ["home.moment1.label", "Kegiatan 1 · Label", "input"],
      ["home.moment1.title", "Kegiatan 1 · Judul", "input"], ["home.moment2.label", "Kegiatan 2 · Label", "input"],
      ["home.moment2.title", "Kegiatan 2 · Judul", "input"], ["home.moment3.label", "Kegiatan 3 · Label", "input"],
      ["home.moment3.title", "Kegiatan 3 · Judul", "input"],
    ]},
    { title: "04 · Elang Rimba", description: "Bagian pengantar pendiri yang tampil di Beranda.", fields: [
      ["home.founders.kicker", "Label section", "input"], ["home.founders.title", "Judul", "input"],
      ["home.founders.description", "Deskripsi", "textarea"], ["home.founders.link_label", "Teks tautan", "input"],
    ]},
    { title: "05 · Lintas Generasi", description: "Bagian ringkasan angkatan di Beranda.", fields: [
      ["home.generations.kicker", "Label section", "input"], ["home.generations.title", "Judul", "input"],
      ["home.generations.description", "Deskripsi", "textarea"], ["home.generations.link_label", "Teks tautan", "input"],
    ]},
    { title: "06 · Nomor Rimba", description: "Bagian edukasi nomor rimba di Beranda.", fields: [
      ["home.number.kicker", "Label section", "input"], ["home.number.title", "Judul", "input"],
      ["home.number.description", "Deskripsi", "textarea"], ["home.number.button_label", "Tombol", "input"],
    ]},
    { title: "07 · Kenangan", description: "Headline arsip kenangan di Beranda.", fields: [
      ["home.archive.kicker", "Label section", "input"], ["home.archive.title", "Judul", "input"],
      ["home.archive.link_label", "Teks tautan", "input"],
    ]},
  ],
  tentang: [
    { title: "01 · Hero", description: "Headline halaman Tentang KAPPAL.", fields: [
      ["about.hero.kicker", "Label", "input"], ["about.hero.title", "Judul", "input"], ["about.hero.motto", "Semboyan", "textarea"],
    ]},
    { title: "02 · Pengantar", description: "Penjelasan utama tentang identitas KAPPAL.", fields: [
      ["about.intro.label", "Label organisasi", "input"], ["about.intro.title", "Judul", "input"], ["about.intro.description", "Deskripsi", "textarea"],
    ]},
    { title: "03 · Elang Rimba", description: "Teks bagian pendiri pada halaman Tentang.", fields: [
      ["about.founders.kicker", "Label", "input"], ["about.founders.title", "Judul", "input"],
      ["about.founders.description", "Deskripsi", "textarea"], ["about.founders.link_label", "Teks tautan", "input"],
    ]},
    { title: "04 · Empat Pilar", description: "Judul dan penjelasan nilai utama KAPPAL.", fields: [
      ["about.pillar1.title", "Pilar 1 · Judul", "input"], ["about.pillar1.description", "Pilar 1 · Deskripsi", "textarea"],
      ["about.pillar2.title", "Pilar 2 · Judul", "input"], ["about.pillar2.description", "Pilar 2 · Deskripsi", "textarea"],
      ["about.pillar3.title", "Pilar 3 · Judul", "input"], ["about.pillar3.description", "Pilar 3 · Deskripsi", "textarea"],
      ["about.pillar4.title", "Pilar 4 · Judul", "input"], ["about.pillar4.description", "Pilar 4 · Deskripsi", "textarea"],
    ]},
    { title: "05 · Penutup", description: "Semboyan dan tombol pada bagian akhir halaman Tentang.", fields: [
      ["about.creed.label", "Label", "input"], ["about.creed.title", "Semboyan", "textarea"], ["about.creed.button_label", "Tombol", "input"],
    ]},
  ],
} as const;

type ContentField = readonly [string, string, "input" | "textarea"];
type ContentGroup = {
  title: string;
  description: string;
  fields: readonly ContentField[];
};

type ContentGroups = {
  beranda: readonly ContentGroup[];
  tentang: readonly ContentGroup[];
};

const typedContentGroups = CONTENT_GROUPS as ContentGroups;

function ContentEditor({section,content,setContent,refresh}:{section:Section;content:Row;setContent:(x:Row)=>void;refresh:()=>void}) {
  const groups: readonly ContentGroup[] = section === "beranda" || section === "tentang" ? typedContentGroups[section] : [];
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const fields = groups.flatMap((group) => group.fields);

  async function save() {
    setSaving(true); setMessage(""); setError("");
    try {
      for (const [key, label] of fields) {
        try {
          await api(`/api/admin/content/${encodeURIComponent(key)}`, {
            method: "PUT",
            body: JSON.stringify({ value: String(content[key] ?? "") }),
          });
        } catch (err) {
          const detail = err instanceof Error ? err.message : "Request gagal.";
          throw new Error(`${label} (${key}): ${detail}`);
        }
      }
      setMessage("Perubahan berhasil disimpan.");
      refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Perubahan gagal disimpan.");
    } finally {
      setSaving(false);
    }
  }

  return <div className="kadmin-editor kadmin-content-editor">
    <p className="kadmin-description">Kelola tulisan halaman publik. Perubahan disimpan ke database dan digunakan langsung oleh website KAPPAL.</p>
    {groups.map((group) => <section key={group.title} className="kadmin-content-group">
      <div><span className="kadmin-section-number">{group.title.split(" · ")[0]}</span><h2>{group.title.split(" · ")[1] || group.title}</h2><p>{group.description}</p></div>
      <div className="kadmin-content-fields">
        {group.fields.map(([key,label,type]) => <label key={key}>{label}
          {type === "textarea" ? <textarea value={content[key] || ""} onChange={(e)=>setContent({...content,[key]:e.target.value})} rows={5} /> : <input value={content[key] || ""} onChange={(e)=>setContent({...content,[key]:e.target.value})} />}
          {key === "home.intro.values" && <small>Pisahkan dengan koma, contoh: PERSAUDARAAN, KEBERANIAN, TANGGUNG JAWAB.</small>}
        </label>)}
      </div>
    </section>)}
    {error && <div className="kadmin-save-error" role="alert"><b>Gagal menyimpan.</b><span>{error}</span></div>}
    {message && <div className="kadmin-save-success" role="status">{message}</div>}
    <button className="kadmin-primary" onClick={save} disabled={saving}>{saving ? "Menyimpan..." : "Simpan perubahan"}</button>
  </div>;
}

function CrudList({section,rows,search,setSearch,refresh}:{section:Section;rows:Row[];search:string;setSearch:(s:string)=>void;refresh:()=>void}){const [editing,setEditing]=useState<Row|null>(null); const singular=section==="angkatan"?"Angkatan":section==="anggota"?"Anggota":section==="kenangan"?"Kenangan":"Pendiri"; return <div><div className="kadmin-list-head"><div><p className="kadmin-description">Kelola {singular.toLowerCase()} KAPPAL.</p></div><button className="kadmin-primary" onClick={()=>setEditing({})}>+ Tambah {singular}</button></div><div className="kadmin-toolbar"><input placeholder={`Cari ${singular.toLowerCase()}...`} value={search} onChange={e=>setSearch(e.target.value)}/></div><div className="kadmin-table">{rows.map((r:Row)=><div className="kadmin-row" key={r.id}><div><b>{r.full_name||r.name||r.title}</b><small>{r.generation_name||r.code||r.nickname||r.location||r.role_label}</small></div><span>{r.forest_prefix&&`${r.forest_prefix} ${r.forest_sequence} ${r.generation_code}`}</span><span>{r.year||r.event_date||r.membership_status||r.group_name||""}</span><div><button onClick={()=>setEditing(r)}>Edit</button><button onClick={async()=>{if(confirm(`Hapus ${r.full_name||r.name||r.title}?`)){await api(`/api/admin/${section==="angkatan"?"generations":section==="anggota"?"members":section==="kenangan"?"memories":"founders"}/${r.id}`,{method:"DELETE"});refresh();}}}>Hapus</button></div></div>)}</div>{editing&&<EditorModal section={section} row={editing} close={()=>setEditing(null)} done={()=>{setEditing(null);refresh();}}/>}</div>}

function EditorModal({section,row,close,done}:{section:Section;row:Row;close:()=>void;done:()=>void}) {
  const [form,setForm]=useState<Row>({...row});
  const [generations,setGenerations]=useState<Row[]>([]);
  const [loadingGenerations,setLoadingGenerations]=useState(section === "anggota");
  const key=section==="angkatan"?"generations":section==="anggota"?"members":section==="kenangan"?"memories":"founders";
  const isNew=!row.id;

  useEffect(()=>{
    if(section !== "anggota") return;
    let active = true;
    api("/api/admin/generations")
      .then((rows)=>{
        if (!active) return;
        setGenerations(rows as Row[]);
        setLoadingGenerations(false);
      })
      .catch(() => {
        if (active) setLoadingGenerations(false);
      });
    return ()=>{ active=false; };
  },[section]);

  async function save(){
    if(section === "anggota" && (!form.fullName?.trim() || !form.forestSequence?.trim() || !form.generationId)) {
      alert("Nama lengkap, nomor rimba, dan angkatan wajib diisi.");
      return;
    }
    await api(`/api/admin/${key}${isNew?"":`/${row.id}`}`,{method:isNew?"POST":"PUT",body:JSON.stringify(form)});
    done();
  }

  return <div className="kadmin-modal"><div className="kadmin-modal-card">
    <button className="close" onClick={close}>×</button>
    <h2>{isNew?"Tambah":"Edit"} {labels[section]}</h2>

    {section==="angkatan"&&<>
      <Field label="Nama" v={form.name} set={v=>setForm({...form,name:v})}/>
      <Field label="Kode" v={form.code} set={v=>setForm({...form,code:v})}/>
      <Field label="Tahun" v={form.year} set={v=>setForm({...form,year:v})}/>
      <Field label="Arti nama" v={form.meaning} set={v=>setForm({...form,meaning:v})}/>
      <Field label="Deskripsi" v={form.description} set={v=>setForm({...form,description:v})}/>
    </>}

    {section==="anggota"&&<>
      <Field label="Nama lengkap" v={form.fullName} set={v=>setForm({...form,fullName:v})}/>
      <label>Angkatan
        <select value={form.generationId||""} onChange={e=>setForm({...form,generationId:e.target.value})} disabled={loadingGenerations}>
          <option value="">{loadingGenerations ? "Memuat angkatan..." : "Pilih angkatan"}</option>
          {generations.map((generation)=><option key={generation.id} value={generation.id}>{generation.generation_number ? `${String(generation.generation_number).padStart(2,"0")} · ` : ""}{generation.name}{generation.code ? ` (${generation.code})` : ""}</option>)}
        </select>
      </label>
      <Field label="Nomor rimba" v={form.forestSequence} set={v=>setForm({...form,forestSequence:v})}/>
    </>}

    {section==="kenangan"&&<>
      <Field label="Judul" v={form.title} set={v=>setForm({...form,title:v})}/>
      <Field label="Generation ID" v={form.generationId} set={v=>setForm({...form,generationId:v})}/>
      <Field label="Tanggal" v={form.eventDate} set={v=>setForm({...form,eventDate:v})}/>
      <Field label="Lokasi" v={form.location} set={v=>setForm({...form,location:v})}/>
      <Field label="Cerita" v={form.story} set={v=>setForm({...form,story:v})} area/>
    </>}

    {section==="pendiri"&&<>
      <Field label="Nama" v={form.fullName} set={v=>setForm({...form,fullName:v})}/>
      <Field label="Nama panggilan" v={form.nickname} set={v=>setForm({...form,nickname:v})}/>
      <Field label="Urutan" v={form.sortOrder} set={v=>setForm({...form,sortOrder:v})}/>
    </>}

    <button className="kadmin-primary" onClick={save}>Simpan</button>
  </div></div>;
}

function Field({label,v,set,area=false}:{label:string;v:any;set:(x:string)=>void;area?:boolean}){return <label>{label}{area?<textarea value={v||""} onChange={e=>set(e.target.value)} rows={6}/>:<input value={v||""} onChange={e=>set(e.target.value)}/>}</label>}
function Settings(){return <div className="kadmin-editor"><p className="kadmin-description">Akun admin memakai credential dari environment backend. Jangan simpan password admin di source code.</p><div className="kadmin-note"><b>Environment backend</b><p>KAPPAL_ADMIN_USERNAME · KAPPAL_ADMIN_PASSWORD · KAPPAL_ADMIN_SECRET</p></div></div>}
function prettyKey(k:string){return k.split(".").pop()!.replaceAll("_"," ").replace(/\b\w/g,m=>m.toUpperCase())}

function AdminStyles(){return <style jsx global>{`
.kadmin,.kadmin *{box-sizing:border-box}.kadmin{min-height:100vh;background:#f4f1e8;color:#1c241e;font-family:Arial,Helvetica,sans-serif;display:flex}.kadmin-side{width:260px;background:#17231b;color:#eef1ea;padding:28px 20px;display:flex;flex-direction:column;gap:32px;position:sticky;top:0;height:100vh}.kadmin-logo{font-size:25px;font-weight:800;letter-spacing:.06em;color:#fff;text-decoration:none}.kadmin-logo span{display:block;font-size:11px;font-weight:500;letter-spacing:.08em;opacity:.58;margin-top:6px}.kadmin-menu{display:grid;gap:5px}.kadmin-menu button,.kadmin-side-bottom button{background:none;border:0;color:inherit;text-align:left;padding:11px 13px;border-radius:8px;cursor:pointer;font:inherit;font-size:14px}.kadmin-menu button.active{background:#c87532;color:#fff}.kadmin-side-bottom{margin-top:auto;display:flex;justify-content:space-between;align-items:center;gap:10px;border-top:1px solid rgba(255,255,255,.1);padding-top:18px}.kadmin-side-bottom small{opacity:.55}.kadmin-main{flex:1;min-width:0}.kadmin-main header{height:92px;border-bottom:1px solid #d7d1c5;background:#faf8f2;padding:0 44px;display:flex;align-items:center;justify-content:space-between}.kadmin-eyebrow{font-size:10px;letter-spacing:.16em;font-weight:700;opacity:.52}.kadmin-main h1{margin:5px 0 0;font-size:30px;letter-spacing:-.03em}.kadmin-live{font-size:12px;color:#516053}.kadmin-live i{display:inline-block;width:7px;height:7px;background:#5b8f62;border-radius:50%;margin-right:8px}.kadmin-content{padding:44px;max-width:1280px}.kadmin-welcome{background:#27382b;color:#f5f2e9;border-radius:16px;padding:34px;display:flex;justify-content:space-between;gap:30px;align-items:flex-end}.kadmin-welcome h2{font-size:36px;line-height:1.05;max-width:620px;margin:10px 0 12px}.kadmin-welcome p{max-width:640px;color:#d5ddcf;line-height:1.7;margin:0}.kadmin-outline{border:1px solid rgba(255,255,255,.35);color:#fff;padding:12px 16px;text-decoration:none;border-radius:8px;font-size:13px}.kadmin-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:18px 0}.kadmin-stats>div{background:#fffdf8;border:1px solid #ded8cb;padding:24px;border-radius:12px}.kadmin-stats strong{display:block;font-size:32px}.kadmin-stats span{display:block;margin-top:4px}.kadmin-note{background:#eee8da;border:1px solid #dcd3c2;padding:18px;border-radius:10px}.kadmin-note p{margin:5px 0 0;opacity:.7}.kadmin-description{color:#687066;line-height:1.7;max-width:760px}.kadmin-editor input,.kadmin-editor textarea{color:#1c241e!important;-webkit-text-fill-color:#1c241e!important;caret-color:#1c241e!important}.kadmin-editor input::placeholder,.kadmin-editor textarea::placeholder{color:#8b8f88!important;opacity:1}.kadmin-modal-card select{width:100%;border:1px solid #d8d1c4;background:#fffdf9;color:#1c241e;border-radius:8px;padding:12px 13px;font:inherit;outline:none}.kadmin-modal-card select:focus{border-color:#8b9a8a;box-shadow:0 0 0 3px rgba(94,117,94,.12)}.kadmin-content-group{display:grid;grid-template-columns:minmax(220px,.65fr) minmax(0,1fr);gap:28px;padding:28px 0;border-top:1px solid #ddd6c9}.kadmin-content-group:first-of-type{border-top:0;padding-top:0}.kadmin-content-group h2{margin:3px 0 7px;font-size:20px}.kadmin-content-group p{margin:0;color:#71766f;line-height:1.65}.kadmin-section-number{font-size:10px;font-weight:800;letter-spacing:.16em;color:#c87532}.kadmin-content-fields{display:grid;gap:14px}.kadmin-content-fields small{font-size:11px;color:#7d837b;font-weight:400}.kadmin-save-error{display:grid;gap:4px;padding:12px 14px;border-left:3px solid #9c3b2d;background:#f4deda;color:#702d24;font-size:12px}.kadmin-save-success{padding:12px 14px;border-left:3px solid #557b59;background:#e0eadf;color:#37543a;font-size:12px}.kadmin-primary:disabled{opacity:.6;cursor:wait}.kadmin-editor{display:grid;gap:18px;max-width:850px}.kadmin-editor label,.kadmin-login-card label,.kadmin-modal-card label{display:grid;gap:7px;font-size:12px;font-weight:700}.kadmin-editor input,.kadmin-editor textarea,.kadmin-login-card input,.kadmin-modal-card input,.kadmin-modal-card textarea,.kadmin-toolbar input{width:100%;border:1px solid #d8d1c4;background:#fffdf9;border-radius:8px;padding:12px 13px;font:inherit;outline:none}.kadmin-editor input:focus,.kadmin-editor textarea:focus,.kadmin-modal-card input:focus,.kadmin-modal-card textarea:focus{border-color:#8b9a8a;box-shadow:0 0 0 3px rgba(94,117,94,.12)}.kadmin-primary{border:0;background:#c87532;color:white;border-radius:8px;padding:12px 18px;font-weight:700;cursor:pointer;width:max-content}.kadmin-list-head{display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:16px}.kadmin-toolbar{margin-bottom:12px}.kadmin-toolbar input{max-width:450px}.kadmin-table{border:1px solid #ddd6c9;background:#fffdf9;border-radius:12px;overflow:hidden}.kadmin-row{display:grid;grid-template-columns:2fr 1fr 1fr auto;gap:18px;align-items:center;padding:15px 18px;border-top:1px solid #eee8dc}.kadmin-row:first-child{border-top:0}.kadmin-row small{display:block;color:#7b8078;margin-top:4px}.kadmin-row button{border:0;background:none;cursor:pointer;margin-left:10px;color:#6a4d36}.kadmin-modal{position:fixed;inset:0;background:rgba(15,22,17,.45);display:grid;place-items:center;padding:20px;z-index:20}.kadmin-modal-card{position:relative;width:min(620px,100%);background:#faf8f2;border-radius:14px;padding:28px;display:grid;gap:14px;max-height:90vh;overflow:auto}.kadmin-modal-card h2{margin:0 0 6px}.kadmin-modal-card .close{position:absolute;right:16px;top:14px;background:none;border:0;font-size:26px;cursor:pointer}.kadmin-screen{min-height:100vh;display:grid;place-items:center;background:#080808}.kadmin-login-page{position:relative;min-height:100vh;overflow:hidden;background:#080808;color:#f5eae9}.kadmin-login-background{position:absolute;inset:0;pointer-events:none;overflow:hidden}.kadmin-login-grid{position:absolute;inset:-10%;background-image:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);background-size:64px 64px;transform:rotate(-7deg) scale(1.12);opacity:.28}.kadmin-login-glow{position:absolute;width:60vw;height:60vw;left:-22vw;top:-25vw;background:radial-gradient(circle,rgba(249,82,11,.19),transparent 66%)}.kadmin-login-mark{position:absolute;color:rgba(249,82,11,.09);font-weight:950;line-height:.8}.kadmin-login-mark-one{font-size:min(48vw,650px);right:-7vw;bottom:-9vw;letter-spacing:-.12em}.kadmin-login-mark-two{font-size:clamp(70px,12vw,170px);left:7vw;bottom:4vh;letter-spacing:.25em}.kadmin-login-layout{position:relative;z-index:1;min-height:100vh;width:min(1240px,calc(100% - 56px));margin:0 auto;display:grid;grid-template-columns:1fr minmax(390px,500px);align-items:center;gap:8vw;padding:42px 0}.kadmin-login-story{align-self:stretch;display:flex;flex-direction:column;justify-content:space-between;padding:18px 0}.kadmin-login-brand{display:flex;align-items:center;gap:16px;width:max-content}.kadmin-login-brand strong{font-size:25px;letter-spacing:.22em;color:#f9520b}.kadmin-login-brand span{padding-left:16px;border-left:1px solid rgba(255,255,255,.2);font-size:9px;line-height:1.45;letter-spacing:.12em;text-transform:uppercase;color:#a99e99}.kadmin-login-story-copy{max-width:650px;margin-top:auto;margin-bottom:auto;padding:70px 0}.kadmin-login-story-copy h1{max-width:650px;margin:17px 0 20px;font-size:clamp(56px,6.5vw,96px);line-height:.91;letter-spacing:-.065em}.kadmin-login-story-copy p{max-width:560px;margin:0;color:#a99e99;font-size:15px;line-height:1.8}.kadmin-login-story-footer{display:flex;justify-content:space-between;gap:20px;color:#6f6662;font-size:10px;letter-spacing:.14em;text-transform:uppercase}.kadmin-login-panel{display:flex;justify-content:flex-end}.kadmin-login-card{position:relative;width:100%;background:#f5eae9;color:#080808;border:1px solid rgba(255,255,255,.15);padding:38px;box-shadow:0 30px 90px rgba(0,0,0,.35);display:grid;gap:18px}.kadmin-login-card::before{content:"";position:absolute;inset:10px;border:1px solid rgba(8,8,8,.08);pointer-events:none}.kadmin-login-card-head{position:relative;display:flex;justify-content:space-between;align-items:flex-start;padding-bottom:18px;border-bottom:1px solid rgba(8,8,8,.12)}.kadmin-login-number{font-size:10px;font-weight:900;letter-spacing:.18em;color:#f9520b}.kadmin-login-card h2{position:relative;margin:2px 0 7px;font-size:42px;letter-spacing:-.055em;line-height:1}.kadmin-login-card p{position:relative;margin:0;color:#6e625e;font-size:13px;line-height:1.7}.kadmin-login-field{position:relative;display:grid;gap:8px}.kadmin-login-field>span{font-size:9px;font-weight:900;letter-spacing:.18em;color:#6e625e}.kadmin-login-field input{width:100%;height:52px;border:1px solid rgba(8,8,8,.15);background:#fff8f5;color:#080808;border-radius:0;padding:0 14px;outline:none}.kadmin-login-field input::placeholder{color:#9a8d88}.kadmin-login-field input:focus{border-color:#f9520b;box-shadow:0 0 0 3px rgba(249,82,11,.12)}.kadmin-login-error{position:relative;display:grid;gap:4px;padding:12px 14px;border-left:3px solid #962e1e;background:#f2d9d5;color:#6c2a20;font-size:12px;line-height:1.55}.kadmin-login-error strong{font-size:11px;letter-spacing:.06em;text-transform:uppercase}.kadmin-login-submit{position:relative;height:54px;border:0;background:#080808;color:#f5eae9;display:flex;align-items:center;justify-content:space-between;padding:0 17px;font-size:12px;font-weight:900;letter-spacing:.05em;cursor:pointer;transition:background .18s ease,transform .18s ease}.kadmin-login-submit b{color:#f9520b;font-size:17px}.kadmin-login-submit:hover{background:#171717;transform:translateY(-1px)}.kadmin-login-back{position:relative;color:#6e625e;text-align:center;text-decoration:none;font-size:11px;font-weight:800}.kadmin-login-back:hover{color:#080808}
@media(max-width:900px){.kadmin-login-layout{width:min(720px,calc(100% - 32px));grid-template-columns:1fr;gap:30px;padding:26px 0}.kadmin-login-story{min-height:0;padding:8px 0}.kadmin-login-story-copy{padding:55px 0 20px}.kadmin-login-story-copy h1{font-size:clamp(47px,14vw,78px)}.kadmin-login-story-footer{display:none}.kadmin-login-panel{justify-content:stretch}.kadmin-login-card{padding:30px 24px}.kadmin-login-mark-one{font-size:90vw;right:-22vw;bottom:4vh}.kadmin-login-mark-two{display:none}.kadmin{display:block}.kadmin-side{width:auto;height:auto;position:static;padding:16px;gap:16px}.kadmin-menu{display:flex;overflow:auto}.kadmin-menu button{white-space:nowrap}.kadmin-side-bottom{display:none}.kadmin-main header{padding:20px;height:auto;align-items:flex-start;gap:15px}.kadmin-content{padding:20px}.kadmin-stats{grid-template-columns:repeat(2,1fr)}.kadmin-welcome{display:block}.kadmin-outline{display:inline-block;margin-top:20px}.kadmin-row{grid-template-columns:1fr;gap:7px}.kadmin-row>div:last-child{justify-self:start}}
`}</style>}
