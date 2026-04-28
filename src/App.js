import { useState, useRef } from "react";

const NAVY  = "#1B3A6B";
const TEAL  = "#4ECDC4";
const WHITE = "#FFFFFF";
const GRAD  = "linear-gradient(135deg,#1B3A6B 0%,#2A5298 60%,#4ECDC4 100%)";

const C = {
  bg:"#F5F7FA", surface:WHITE, border:"#E2E8F0", borderMed:"#CBD5E0",
  text:NAVY, muted:"#4A6280", faint:"#8FA3BC",
  sand:"#EBF4FF", sandDark:"#D6E8FF",
  green:"#1A5C38", greenBg:"#EBF5EE", greenBorder:"#A8D5B8",
  red:"#C0392B",   redBg:"#FEF2F2",   redBorder:"#FECACA",
  gold:"#92400E",  goldBg:"#FFFBEB",  goldBorder:"#FDE68A",
  amber:"#B45309", amberBg:"#FFF7ED", amberBorder:"#FED7AA",
  teal:TEAL, tealBg:"#E6FAF9", tealBorder:"#9EEAE6",
  purple:"#5B21B6", purpleBg:"#F5F3FF", purpleBorder:"#DDD6FE",
};

const DOMAINS = [
  { id:"fiscal",      label:"Droit fiscal"      },
  { id:"social",      label:"Droit social"       },
  { id:"affaires",    label:"Droit des affaires" },
  { id:"patrimonial", label:"Droit patrimonial"  },
];

const RES_TYPES = [
  { id:"webinaire", label:"Webinaire", icon:"▶" },
  { id:"support",   label:"Support",   icon:"↓" },
  { id:"panorama",  label:"Panorama",  icon:"◎" },
];

const ROLES = [
  { id:"superadmin", label:"Super admin", desc:"Accès complet + gestion de l'équipe" },
  { id:"admin",      label:"Admin",       desc:"Questions, ressources et planification" },
];

const INIT_TEAM = [
  { id:1, name:"Martin Menguy",  email:"m.menguy@weblex.fr",  role:"superadmin", active:true,  initials:"MM" },
  { id:2, name:"Julie Perrot",   email:"j.perrot@weblex.fr",  role:"superadmin", active:true,  initials:"JP" },
  { id:3, name:"Axel Durand",    email:"a.durand@weblex.fr",  role:"superadmin", active:true,  initials:"AD" },
  { id:4, name:"Sophie Lemaire", email:"s.lemaire@weblex.fr", role:"admin",      active:true,  initials:"SL" },
  { id:5, name:"Thomas Renard",  email:"t.renard@weblex.fr",  role:"admin",      active:true,  initials:"TR" },
  { id:6, name:"Camille Vidal",  email:"c.vidal@weblex.fr",   role:"admin",      active:false, initials:"CV" },
];

const INIT_QUESTIONS = [
  { id:1, text:"Quel est le taux de TVA standard en France ?", domain:"fiscal", options:["18 %","19,6 %","20 %","21 %"], answer:2, points:10, explanation:"Le taux standard de TVA est de 20 % depuis le 1er janvier 2014.", resources:["tva2024"], optionNotes:["18 % n'a jamais existé en France.","Ancien taux jusqu'en 2013.","✓ Taux actuel.","Taux belge, pas français."], createdBy:"Sophie Lemaire", updatedAt:"17 mars 2025", archived:false },
  { id:2, text:"Quelle loi encadre la protection des données en Europe ?", domain:"fiscal", options:["CCPA","RGPD","HIPAA","SOX"], answer:1, points:10, explanation:"Le RGPD est en vigueur depuis mai 2018.", resources:["rgpdGuide"], optionNotes:["Loi californienne.","✓ Règlement européen.","Loi américaine santé.","Gouvernance financière US."], createdBy:"Thomas Renard", updatedAt:"15 mars 2025", archived:false },
  { id:3, text:"De quoi est composé un bilan comptable ?", domain:"affaires", options:["Charges et produits","Actif et passif","Recettes et dépenses","Capital et emprunts"], answer:1, points:10, explanation:"Le bilan présente l'actif et le passif.", resources:["bilanTuto"], optionNotes:["= compte de résultat.","✓ Structure du bilan.","= trésorerie.","= composantes du passif seulement."], createdBy:"Sophie Lemaire", updatedAt:"14 mars 2025", archived:false },
  { id:4, text:"Quel est l'abattement fiscal entre parents et enfants pour une donation ?", domain:"patrimonial", options:["50 000 €","80 000 €","100 000 €","150 000 €"], answer:2, points:10, explanation:"L'abattement est de 100 000 € par parent et par enfant, renouvelable tous les 15 ans.", resources:[], optionNotes:["Trop faible.","Abattement grands-parents.","✓ 100 000 € tous les 15 ans.","N'existe pas."], createdBy:"Sophie Lemaire", updatedAt:"10 mars 2025", archived:true },
];

const INIT_RESOURCES = [
  { id:"tva2024",   type:"webinaire", label:"TVA — Actualité 2024",              date:"Jan. 2025", url:"https://exemple.fr/webinaire-tva-2024",   domain:"fiscal",      description:"Tour d'horizon TVA 2024 : taux, exonérations, jurisprudence.", addedBy:"Thomas Renard",  fileName:null },
  { id:"rgpdGuide", type:"support",   label:"Guide pratique RGPD",               date:"Fév. 2025", url:"https://exemple.fr/guide-rgpd",           domain:"social",      description:"Obligations RGPD : registre, DPO, droits des personnes.", addedBy:"Sophie Lemaire", fileName:null },
  { id:"bilanTuto", type:"support",   label:"Comprendre le bilan comptable",      date:"Nov. 2024", url:"https://exemple.fr/bilan-comptable",      domain:"affaires",    description:"Lire un bilan : actif, passif, équilibre.", addedBy:"Sophie Lemaire", fileName:null },
  { id:"preavisRH", type:"panorama",  label:"Panorama droit social 2025",         date:"Fév. 2025", url:"https://exemple.fr/panorama-social-2025", domain:"social",      description:"Préavis, rupture conventionnelle, période d'essai.", addedBy:"Thomas Renard",  fileName:null },
  { id:"succGuide", type:"support",   label:"Guide successions & donations",      date:"Oct. 2024", url:"https://exemple.fr/guide-successions",   domain:"patrimonial", description:"Successions, donations et fiscalité du patrimoine.", addedBy:"Sophie Lemaire", fileName:null },
];

const INIT_QUIZZES = [
  { id:1, week:13, title:"Quiz Semaine #13", date:"2025-03-24", closeDate:"2025-03-28", status:"scheduled", questions:[1,2,3], createdBy:"Martin Menguy" },
  { id:2, week:12, title:"Quiz Semaine #12", date:"2025-03-17", closeDate:"2025-03-21", status:"closed",    questions:[1,2],   createdBy:"Julie Perrot"  },
  { id:3, week:11, title:"Quiz Semaine #11", date:"2025-03-10", closeDate:"2025-03-14", status:"closed",    questions:[3],     createdBy:"Axel Durand"   },
];

function uid() { return Math.random().toString(36).slice(2,8); }

// ── ATOMS ─────────────────────────────────────────────────────────────────

function Chip(p) {
  return <span style={Object.assign({ fontSize:11, fontWeight:600, letterSpacing:"0.05em", textTransform:"uppercase", padding:"4px 10px", borderRadius:20, background:p.bg||C.sand, color:p.color||C.muted, border:"1px solid "+(p.border||C.border), whiteSpace:"nowrap" }, p.style||{})}>{p.children}</span>;
}

function StatusChip(p) {
  var map = {
    scheduled: { label:"Planifié", color:NAVY,    bg:C.sand,    border:C.border      },
    active:    { label:"En cours", color:C.green,  bg:C.greenBg, border:C.greenBorder },
    closed:    { label:"Terminé",  color:C.faint,  bg:"#F4F4F5", border:"#E4E4E7"     },
    draft:     { label:"Brouillon",color:C.amber,  bg:C.amberBg, border:C.amberBorder },
  };
  var s = map[p.status] || map.draft;
  return <Chip color={s.color} bg={s.bg} border={s.border}>{s.label}</Chip>;
}

function RoleChip(p) {
  var isSA = p.role === "superadmin";
  return <Chip color={isSA?C.purple:NAVY} bg={isSA?C.purpleBg:C.sand} border={isSA?C.purpleBorder:C.border}>{isSA?"Super admin":"Admin"}</Chip>;
}

function TealBtn(p) {
  return <button onClick={p.onClick} disabled={p.disabled} style={Object.assign({ padding:"9px 22px", borderRadius:30, border:"none", background:TEAL, color:WHITE, fontSize:13, fontWeight:700, cursor:p.disabled?"not-allowed":"pointer", opacity:p.disabled?.6:1, display:"inline-flex", alignItems:"center", gap:6, transition:"opacity .2s", whiteSpace:"nowrap" }, p.style||{})}>{p.children}</button>;
}

function GhostBtn(p) {
  return <button onClick={p.onClick} style={Object.assign({ padding:"8px 18px", borderRadius:30, border:"2px solid "+(p.borderColor||C.border), background:"transparent", color:p.color||NAVY, fontSize:13, fontWeight:600, cursor:"pointer", display:"inline-flex", alignItems:"center", gap:6, transition:"all .2s", whiteSpace:"nowrap" }, p.style||{})}>{p.children}</button>;
}

function DangerBtn(p) {
  return <button onClick={p.onClick} style={Object.assign({ padding:"7px 14px", borderRadius:30, border:"2px solid "+C.redBorder, background:"transparent", color:C.red, fontSize:12, fontWeight:600, cursor:"pointer", whiteSpace:"nowrap" }, p.style||{})}>{p.children}</button>;
}

function Avatar(p) {
  return <div style={{ width:p.size||30, height:p.size||30, borderRadius:"50%", background:GRAD, display:"flex", alignItems:"center", justifyContent:"center", fontSize:p.size?Math.round(p.size*.36):11, fontWeight:700, color:WHITE, flexShrink:0 }}>{p.initials}</div>;
}

function Input(p) {
  return <input type={p.type||"text"} value={p.value} onChange={function(e){ p.onChange(e.target.value); }} placeholder={p.placeholder||""}
    style={{ width:"100%", padding:"10px 14px", borderRadius:10, border:"1px solid "+C.border, fontSize:13, color:NAVY, background:WHITE, outline:"none", boxSizing:"border-box", ...(p.style||{}) }}/>;
}

function Textarea(p) {
  return <textarea value={p.value} onChange={function(e){ p.onChange(e.target.value); }} placeholder={p.placeholder||""} rows={p.rows||3}
    style={{ width:"100%", padding:"10px 14px", borderRadius:10, border:"1px solid "+C.border, fontSize:13, color:NAVY, background:WHITE, outline:"none", boxSizing:"border-box", resize:"vertical", fontFamily:"inherit" }}/>;
}

function Select(p) {
  return <select value={p.value} onChange={function(e){ p.onChange(e.target.value); }}
    style={{ width:"100%", padding:"10px 14px", borderRadius:10, border:"1px solid "+C.border, fontSize:13, color:NAVY, background:WHITE, outline:"none", boxSizing:"border-box" }}>
    {p.children}
  </select>;
}

function Label(p) {
  return <label style={{ fontSize:11, fontWeight:700, letterSpacing:"0.07em", textTransform:"uppercase", color:C.faint, display:"block", marginBottom:6 }}>{p.children}</label>;
}

function Field(p) {
  return <div style={{ marginBottom:16 }}><Label>{p.label}</Label>{p.children}</div>;
}

function Card(p) {
  return <div style={Object.assign({ background:WHITE, border:"1px solid "+C.border, borderRadius:16, padding:"20px 22px", boxShadow:"0 2px 10px rgba(27,58,107,.05)" }, p.style||{})}>{p.children}</div>;
}

function Modal(p) {
  if(!p.open) return null;
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(27,58,107,.25)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:200, padding:20 }}>
      <div style={{ background:WHITE, borderRadius:20, border:"1px solid "+C.border, width:"100%", maxWidth:p.wide?760:540, maxHeight:"92vh", overflow:"auto", boxShadow:"0 12px 48px rgba(27,58,107,.18)" }}>
        <div style={{ padding:"18px 24px", borderBottom:"1px solid "+C.border, display:"flex", justifyContent:"space-between", alignItems:"center", position:"sticky", top:0, background:WHITE, zIndex:1 }}>
          <span style={{ fontSize:16, fontWeight:800, fontStyle:"italic", color:NAVY }}>{p.title}</span>
          <button onClick={p.onClose} style={{ background:"none", border:"none", fontSize:22, color:C.faint, cursor:"pointer", lineHeight:1, padding:"0 4px" }}>×</button>
        </div>
        <div style={{ padding:"22px 24px" }}>{p.children}</div>
      </div>
    </div>
  );
}

function Toast(p) {
  if(!p.msg) return null;
  var ok = p.type !== "error";
  return <div style={{ position:"fixed", top:18, right:18, padding:"12px 20px", borderRadius:30, background:ok?C.greenBg:C.redBg, border:"1px solid "+(ok?C.greenBorder:C.redBorder), color:ok?C.green:C.red, fontSize:13, fontWeight:700, zIndex:400, boxShadow:"0 4px 16px rgba(0,0,0,.10)" }}>{p.msg}</div>;
}

// ── FILE DROP ZONE ─────────────────────────────────────────────────────────

function FileDropZone(p) {
  var dragSt = useState(false); var isDragging = dragSt[0]; var setDragging = dragSt[1];
  var fileRef = useRef(null);

  function handleDrop(e) {
    e.preventDefault(); setDragging(false);
    var f = e.dataTransfer.files[0];
    if(f) p.onFile(f);
  }
  function handleChange(e) {
    var f = e.target.files[0];
    if(f) p.onFile(f);
  }

  return (
    <div
      onDragOver={function(e){ e.preventDefault(); setDragging(true); }}
      onDragLeave={function(){ setDragging(false); }}
      onDrop={handleDrop}
      onClick={function(){ fileRef.current && fileRef.current.click(); }}
      style={{ border:"2px dashed "+(isDragging?TEAL:C.border), borderRadius:14, padding:"28px 20px", textAlign:"center", cursor:"pointer", background:isDragging?C.tealBg:C.bg, transition:"all .2s" }}>
      <input ref={fileRef} type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.mp4,.mov" onChange={handleChange} style={{ display:"none" }}/>
      {p.fileName ? (
        <div>
          <div style={{ fontSize:28, marginBottom:8 }}>📄</div>
          <div style={{ fontSize:13, fontWeight:700, color:NAVY, marginBottom:4 }}>{p.fileName}</div>
          <div style={{ fontSize:11, color:C.faint }}>Cliquer pour changer le fichier</div>
        </div>
      ) : (
        <div>
          <div style={{ fontSize:32, marginBottom:10 }}>⬆</div>
          <div style={{ fontSize:14, fontWeight:700, color:NAVY, marginBottom:4 }}>Glissez-déposez un fichier ici</div>
          <div style={{ fontSize:12, color:C.faint, marginBottom:12 }}>ou cliquez pour sélectionner</div>
          <div style={{ display:"inline-flex", gap:6, flexWrap:"wrap", justifyContent:"center" }}>
            {["PDF","Word","PowerPoint","Vidéo"].map(function(t){ return <Chip key={t} color={NAVY} bg={C.sand} border={C.border}>{t}</Chip>; })}
          </div>
        </div>
      )}
    </div>
  );
}

// ── QUESTIONS ─────────────────────────────────────────────────────────────

function QuestionsTab(p) {
  var questions = p.questions, setQ = p.setQ, resources = p.resources, currentUser = p.currentUser;
  var modal = useState(false), editing = useState(null), toast = useState(null);
  var search = useState(""), domFilter = useState("all"), showArchived = useState(false);
  var emptyF = { text:"", domain:"fiscal", options:["","","",""], answer:0, points:10, explanation:"", resources:[], optionNotes:["","","",""] };
  var form = useState(emptyF);

  function showToast(msg, type) { toast[1]({msg,type}); setTimeout(function(){ toast[1](null); }, 2200); }
  function openNew() { editing[1](null); form[1](emptyF); modal[1](true); }
  function openEdit(q) { editing[1](q.id); form[1]({ text:q.text, domain:q.domain, options:[...q.options], answer:q.answer, points:q.points, explanation:q.explanation, resources:[...q.resources], optionNotes:[...q.optionNotes] }); modal[1](true); }

  function save() {
    var f = form[0];
    if(!f.text.trim() || f.options.some(function(o){ return !o.trim(); })) { showToast("Remplissez tous les champs","error"); return; }
    if(editing[0]) {
      setQ(function(qs){ return qs.map(function(q){ return q.id===editing[0] ? Object.assign({},q,f,{updatedAt:new Date().toLocaleDateString("fr-FR")}) : q; }); });
    } else {
      setQ(function(qs){ return qs.concat([Object.assign({},f,{id:Date.now(),createdBy:currentUser.name,updatedAt:new Date().toLocaleDateString("fr-FR"),archived:false})]); });
    }
    modal[1](false); showToast(editing[0]?"Question mise à jour ✓":"Question ajoutée ✓");
  }

  function del(id) { setQ(function(qs){ return qs.filter(function(q){ return q.id!==id; }); }); showToast("Question supprimée"); }

  function toggleArchive(id) {
    setQ(function(qs){ return qs.map(function(q){
      if(q.id !== id) return q;
      var next = !q.archived;
      showToast(next ? "Question archivée" : "Question restaurée ✓");
      return Object.assign({}, q, { archived:next, archivedAt:next?new Date().toLocaleDateString("fr-FR"):null, archivedBy:next?currentUser.name:null });
    }); });
  }

  var active   = questions.filter(function(q){ return !q.archived; });
  var archived = questions.filter(function(q){ return q.archived; });
  var filtered = (showArchived[0] ? archived : active).filter(function(q){
    var dOk = domFilter[0]==="all" || q.domain===domFilter[0];
    var sq  = search[0].toLowerCase();
    return dOk && (!sq || q.text.toLowerCase().indexOf(sq) > -1);
  });

  var f = form[0], sf = form[1];
  function setOpt(i, v) { var o=[...f.options]; o[i]=v; sf({...f,options:o}); }
  function setNote(i, v) { var n=[...f.optionNotes]; n[i]=v; sf({...f,optionNotes:n}); }
  function toggleRes(id) { sf({...f, resources: f.resources.indexOf(id)>-1 ? f.resources.filter(function(x){ return x!==id; }) : [...f.resources,id]}); }

  return (
    <div>
      <Toast msg={toast[0]&&toast[0].msg} type={toast[0]&&toast[0].type}/>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <h2 style={{ fontSize:20, fontWeight:800, fontStyle:"italic", color:NAVY, margin:"0 0 2px" }}>Questions</h2>
          <p style={{ fontSize:13, color:C.muted, margin:0 }}>
            <span style={{ color:NAVY, fontWeight:700 }}>{active.length} active{active.length!==1?"s":""}</span>
            <span style={{ margin:"0 8px", color:C.faint }}>·</span>
            <span style={{ color:C.faint }}>{archived.length} archivée{archived.length!==1?"s":""}</span>
          </p>
        </div>
        <div style={{ display:"flex", gap:8 }}>
          {archived.length > 0 && (
            <GhostBtn onClick={function(){ showArchived[1](function(v){ return !v; }); }}>
              {showArchived[0] ? "← Banque active" : "Archives ("+archived.length+")"}
            </GhostBtn>
          )}
          {!showArchived[0] && <TealBtn onClick={openNew}>+ Nouvelle question</TealBtn>}
        </div>
      </div>

      {showArchived[0] && (
        <div style={{ padding:"12px 18px", borderRadius:12, background:C.amberBg, border:"1px solid "+C.amberBorder, marginBottom:18, fontSize:13, color:C.amber, fontWeight:600 }}>
          Questions archivées — masquées lors de la création d'un quiz, mais visibles dans les quiz déjà publiés.
        </div>
      )}

      <div style={{ display:"flex", gap:10, marginBottom:18, flexWrap:"wrap" }}>
        <div style={{ flex:1, minWidth:180, position:"relative" }}>
          <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:C.faint, fontSize:14, pointerEvents:"none" }}>⌕</span>
          <input value={search[0]} onChange={function(e){ search[1](e.target.value); }} placeholder="Rechercher une question…"
            style={{ width:"100%", padding:"10px 14px 10px 34px", borderRadius:30, border:"1px solid "+C.border, fontSize:13, color:NAVY, background:WHITE, outline:"none", boxSizing:"border-box" }}/>
        </div>
        <div style={{ display:"flex", gap:2, background:C.sand, padding:3, borderRadius:30 }}>
          {[["all","Tous"]].concat(DOMAINS.map(function(d){ return [d.id, d.label]; })).map(function(it){
            return <button key={it[0]} onClick={function(){ domFilter[1](it[0]); }}
              style={{ padding:"7px 14px", borderRadius:28, border:"none", cursor:"pointer", fontSize:12, fontWeight:domFilter[0]===it[0]?700:400, background:domFilter[0]===it[0]?NAVY:"transparent", color:domFilter[0]===it[0]?WHITE:C.muted, transition:"all .2s" }}>{it[1]}</button>;
          })}
        </div>
      </div>

      {filtered.length === 0
        ? <div style={{ textAlign:"center", padding:"48px", color:C.faint }}><p style={{ margin:0, fontSize:14 }}>Aucune question{showArchived[0]?" archivée":""} pour ces filtres</p></div>
        : <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {filtered.map(function(q){
            var dom = DOMAINS.find(function(d){ return d.id===q.domain; }) || DOMAINS[0];
            return (
              <Card key={q.id} style={{ padding:"16px 20px", opacity:q.archived?.8:1 }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:12 }}>
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", gap:6, marginBottom:8, flexWrap:"wrap", alignItems:"center" }}>
                      <Chip color={NAVY} bg={C.sand} border={C.border}>{dom.label}</Chip>
                      <Chip color={C.gold} bg={C.goldBg} border={C.goldBorder}>{q.points} pts</Chip>
                      {q.resources.length > 0 && <Chip color={C.green} bg={C.greenBg} border={C.greenBorder}>{q.resources.length} ressource{q.resources.length>1?"s":""}</Chip>}
                      {q.archived && <Chip color={C.amber} bg={C.amberBg} border={C.amberBorder}>Archivée</Chip>}
                    </div>
                    <p style={{ fontSize:14, fontWeight:700, color:q.archived?C.muted:NAVY, margin:"0 0 8px", lineHeight:1.45 }}>{q.text}</p>
                    <div style={{ display:"flex", gap:5, flexWrap:"wrap", marginBottom:6 }}>
                      {q.options.map(function(o,j){
                        return <span key={j} style={{ fontSize:11, padding:"3px 10px", borderRadius:20, background:j===q.answer?C.greenBg:"#F4F4F5", color:j===q.answer?C.green:C.muted, border:"1px solid "+(j===q.answer?C.greenBorder:"#E4E4E7"), fontWeight:j===q.answer?700:400 }}>{String.fromCharCode(65+j)}. {o}</span>;
                      })}
                    </div>
                    <div style={{ fontSize:11, color:C.faint }}>Créée par {q.createdBy} · Modifiée le {q.updatedAt}</div>
                  </div>
                  <div style={{ display:"flex", gap:6, flexShrink:0, flexDirection:"column", alignItems:"flex-end" }}>
                    {!q.archived && <GhostBtn onClick={function(){ openEdit(q); }} style={{ padding:"6px 14px", fontSize:12 }}>Modifier</GhostBtn>}
                    <button onClick={function(){ toggleArchive(q.id); }}
                      style={{ padding:"6px 14px", borderRadius:30, border:"2px solid "+(q.archived?C.greenBorder:C.amberBorder), background:"transparent", color:q.archived?C.green:C.amber, fontSize:12, fontWeight:600, cursor:"pointer" }}>
                      {q.archived ? "Restaurer" : "Archiver"}
                    </button>
                    {q.archived && <DangerBtn onClick={function(){ del(q.id); }}>Supprimer</DangerBtn>}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      }

      <Modal open={modal[0]} onClose={function(){ modal[1](false); }} title={editing[0]?"Modifier la question":"Nouvelle question"} wide>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
          <div>
            <Field label="Énoncé *"><Textarea value={f.text} onChange={function(v){ sf({...f,text:v}); }} placeholder="Saisir la question…" rows={2}/></Field>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              <Field label="Domaine">
                <Select value={f.domain} onChange={function(v){ sf({...f,domain:v}); }}>
                  {DOMAINS.map(function(d){ return <option key={d.id} value={d.id}>{d.label}</option>; })}
                </Select>
              </Field>
              <Field label="Points">
                <Select value={f.points} onChange={function(v){ sf({...f,points:+v}); }}>
                  {[5,10,15,20].map(function(pt){ return <option key={pt} value={pt}>{pt} pts</option>; })}
                </Select>
              </Field>
            </div>
            <Field label="Explication (fiche réponse)"><Textarea value={f.explanation} onChange={function(v){ sf({...f,explanation:v}); }} placeholder="Explication affichée dans la fiche…" rows={3}/></Field>
            <Field label="Ressources associées">
              {resources.length === 0
                ? <p style={{ fontSize:12, color:C.faint, margin:0 }}>Ajoutez d'abord des ressources dans l'onglet Ressources.</p>
                : <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                  {resources.map(function(r){
                    var sel = f.resources.indexOf(r.id) > -1;
                    return (
                      <label key={r.id} style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer", padding:"9px 12px", borderRadius:10, border:"1px solid "+(sel?TEAL:C.border), background:sel?C.tealBg:WHITE, transition:"all .15s" }}>
                        <input type="checkbox" checked={sel} onChange={function(){ toggleRes(r.id); }} style={{ accentColor:TEAL }}/>
                        <span style={{ fontSize:13, color:NAVY, fontWeight:sel?700:400 }}>{r.label}</span>
                        <span style={{ fontSize:11, color:C.faint, marginLeft:"auto" }}>{r.type}</span>
                      </label>
                    );
                  })}
                </div>
              }
            </Field>
          </div>
          <div>
            <Label>Réponses — cliquer le cercle pour marquer la bonne</Label>
            <p style={{ fontSize:11, color:C.faint, margin:"0 0 12px" }}>Saisissez aussi une note pour chaque option.</p>
            {f.options.map(function(opt, i){
              return (
                <div key={i} style={{ marginBottom:16 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:5 }}>
                    <div onClick={function(){ sf({...f,answer:i}); }}
                      style={{ width:18, height:18, borderRadius:"50%", border:"2px solid "+(f.answer===i?TEAL:C.borderMed), background:f.answer===i?TEAL:"transparent", cursor:"pointer", flexShrink:0, transition:"all .15s" }}/>
                    <input value={opt} onChange={function(e){ setOpt(i,e.target.value); }} placeholder={"Option "+String.fromCharCode(65+i)}
                      style={{ flex:1, padding:"9px 12px", borderRadius:10, border:"1px solid "+(f.answer===i?TEAL:C.border), fontSize:13, color:NAVY, background:WHITE, outline:"none" }}/>
                    {f.answer===i && <span style={{ fontSize:11, color:C.green, fontWeight:700, flexShrink:0 }}>✓ Bonne</span>}
                  </div>
                  <div style={{ paddingLeft:28 }}>
                    <input value={f.optionNotes[i]} onChange={function(e){ setNote(i,e.target.value); }} placeholder="Pourquoi juste/fausse…"
                      style={{ width:"100%", padding:"7px 12px", borderRadius:8, border:"1px solid "+C.border, fontSize:12, color:C.muted, background:C.bg, outline:"none", boxSizing:"border-box" }}/>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:22, paddingTop:18, borderTop:"1px solid "+C.border }}>
          <span style={{ fontSize:12, color:C.faint }}>Par {currentUser.name}</span>
          <div style={{ display:"flex", gap:8 }}>
            <GhostBtn onClick={function(){ modal[1](false); }}>Annuler</GhostBtn>
            <TealBtn onClick={save}>{editing[0] ? "Enregistrer" : "Ajouter la question"}</TealBtn>
          </div>
        </div>
      </Modal>
    </div>
  );
}

// ── RESOURCES ─────────────────────────────────────────────────────────────

function ResourcesTab(p) {
  var resources = p.resources, setR = p.setR, currentUser = p.currentUser;
  var modal = useState(false), editing = useState(null), toast = useState(null);
  var typeFilter = useState("all");
  var emptyF = { id:"", type:"webinaire", label:"", date:"", url:"", domain:"fiscal", description:"", fileName:null };
  var form = useState(emptyF);

  function showToast(msg, type) { toast[1]({msg,type}); setTimeout(function(){ toast[1](null); }, 2200); }
  function openNew() { editing[1](null); form[1]({...emptyF, id:uid()}); modal[1](true); }
  function openEdit(r) { editing[1](r.id); form[1]({...r}); modal[1](true); }

  function save() {
    var f = form[0];
    if(!f.label.trim()) { showToast("Le titre est requis","error"); return; }
    if(!f.url.trim() && !f.fileName) { showToast("Ajoutez une URL ou un fichier","error"); return; }
    if(editing[0]) { setR(function(rs){ return rs.map(function(r){ return r.id===editing[0] ? f : r; }); }); }
    else { setR(function(rs){ return rs.concat([Object.assign({}, f, {addedBy:currentUser.name})]); }); }
    modal[1](false); showToast(editing[0] ? "Ressource mise à jour ✓" : "Ressource ajoutée ✓");
  }

  function del(id) { setR(function(rs){ return rs.filter(function(r){ return r.id!==id; }); }); showToast("Ressource supprimée"); }
  function handleFile(file) { form[1](function(f){ return {...f, fileName:file.name, url:""}; }); }

  var filtered = resources.filter(function(r){ return typeFilter[0]==="all" || r.type===typeFilter[0]; });
  var byDomain = {};
  DOMAINS.forEach(function(d){ byDomain[d.id] = filtered.filter(function(r){ return r.domain===d.id; }); });

  var TYPE_COLORS = {
    webinaire: { color:NAVY, bg:C.sand,    border:C.border      },
    support:   { color:TEAL, bg:C.tealBg,  border:C.tealBorder  },
    panorama:  { color:NAVY, bg:C.sand,    border:C.border      },
  };

  return (
    <div>
      <Toast msg={toast[0]&&toast[0].msg} type={toast[0]&&toast[0].type}/>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <h2 style={{ fontSize:20, fontWeight:800, fontStyle:"italic", color:NAVY, margin:"0 0 2px" }}>Ressources</h2>
          <p style={{ fontSize:13, color:C.muted, margin:0 }}>{resources.length} ressource{resources.length!==1?"s":""} dans le catalogue</p>
        </div>
        <TealBtn onClick={openNew}>+ Nouvelle ressource</TealBtn>
      </div>

      <div style={{ display:"flex", gap:2, background:C.sand, padding:3, borderRadius:30, marginBottom:24, width:"fit-content" }}>
        {[["all","Tous formats"]].concat(RES_TYPES.map(function(t){ return [t.id, t.icon+" "+t.label]; })).map(function(it){
          return <button key={it[0]} onClick={function(){ typeFilter[1](it[0]); }}
            style={{ padding:"7px 16px", borderRadius:28, border:"none", cursor:"pointer", fontSize:12, fontWeight:typeFilter[0]===it[0]?700:400, background:typeFilter[0]===it[0]?NAVY:"transparent", color:typeFilter[0]===it[0]?WHITE:C.muted, transition:"all .2s" }}>{it[1]}</button>;
        })}
      </div>

      {DOMAINS.map(function(d){
        var items = byDomain[d.id]; if(!items || !items.length) return null;
        return (
          <div key={d.id} style={{ marginBottom:32 }}>
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14, paddingBottom:12, borderBottom:"2px solid "+C.border }}>
              <div style={{ width:5, height:26, borderRadius:3, background:TEAL, flexShrink:0 }}/>
              <div style={{ flex:1 }}>
                <h3 style={{ fontSize:16, fontWeight:800, fontStyle:"italic", color:NAVY, margin:0 }}>{d.label}</h3>
                <span style={{ fontSize:12, color:C.faint }}>{items.length} contenu{items.length>1?"s":""}</span>
              </div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(2,minmax(0,1fr))", gap:10 }}>
              {items.map(function(r){
                var tm = TYPE_COLORS[r.type] || TYPE_COLORS.webinaire;
                var rt = RES_TYPES.find(function(t){ return t.id===r.type; }) || RES_TYPES[0];
                return (
                  <Card key={r.id} style={{ padding:"16px 18px" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
                      <Chip color={tm.color} bg={tm.bg} border={tm.border}>{rt.icon} {rt.label}</Chip>
                      <span style={{ fontSize:11, color:C.faint }}>{r.date}</span>
                    </div>
                    <p style={{ fontSize:13, fontWeight:700, color:NAVY, margin:"0 0 4px", lineHeight:1.35 }}>{r.label}</p>
                    <p style={{ fontSize:11, color:C.muted, margin:"0 0 10px", lineHeight:1.5 }}>{r.description}</p>
                    {r.fileName && <div style={{ fontSize:11, color:TEAL, fontWeight:600, marginBottom:8 }}>📄 {r.fileName}</div>}
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                      <span style={{ fontSize:11, color:C.faint }}>Par {r.addedBy}</span>
                      <div style={{ display:"flex", gap:6 }}>
                        <GhostBtn onClick={function(){ openEdit(r); }} style={{ padding:"5px 12px", fontSize:11 }}>Modifier</GhostBtn>
                        <DangerBtn onClick={function(){ del(r.id); }} style={{ padding:"5px 10px", fontSize:11 }}>Supprimer</DangerBtn>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        );
      })}
      {filtered.length === 0 && <div style={{ textAlign:"center", padding:"48px", color:C.faint }}><p style={{ margin:0, fontSize:14 }}>Aucune ressource</p></div>}

      <Modal open={modal[0]} onClose={function(){ modal[1](false); }} title={editing[0]?"Modifier la ressource":"Nouvelle ressource"} wide>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
          <div>
            <Field label="Titre *"><Input value={form[0].label} onChange={function(v){ form[1]({...form[0],label:v}); }} placeholder="Nom du webinaire, support ou panorama"/></Field>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              <Field label="Type">
                <Select value={form[0].type} onChange={function(v){ form[1]({...form[0],type:v}); }}>
                  {RES_TYPES.map(function(t){ return <option key={t.id} value={t.id}>{t.label}</option>; })}
                </Select>
              </Field>
              <Field label="Domaine">
                <Select value={form[0].domain} onChange={function(v){ form[1]({...form[0],domain:v}); }}>
                  {DOMAINS.map(function(d){ return <option key={d.id} value={d.id}>{d.label}</option>; })}
                </Select>
              </Field>
            </div>
            <Field label="Date de publication"><Input value={form[0].date} onChange={function(v){ form[1]({...form[0],date:v}); }} placeholder="Ex : Jan. 2025"/></Field>
            <Field label="Description"><Textarea value={form[0].description} onChange={function(v){ form[1]({...form[0],description:v}); }} placeholder="Résumé en 1-2 phrases…" rows={2}/></Field>
          </div>
          <div>
            <Label>Contenu — URL ou fichier</Label>
            <p style={{ fontSize:12, color:C.faint, margin:"0 0 12px" }}>Renseignez une URL de lien externe, ou déposez directement un fichier.</p>
            <Field label="URL externe">
              <Input value={form[0].url} onChange={function(v){ form[1]({...form[0],url:v,fileName:null}); }} placeholder="https://…" style={{ opacity:form[0].fileName?0.4:1 }}/>
            </Field>
            <div style={{ display:"flex", alignItems:"center", gap:10, margin:"8px 0", color:C.faint, fontSize:12, fontWeight:600 }}>
              <div style={{ flex:1, height:1, background:C.border }}/> OU <div style={{ flex:1, height:1, background:C.border }}/>
            </div>
            <Label>Fichier à déposer</Label>
            <FileDropZone fileName={form[0].fileName} onFile={handleFile}/>
            {form[0].fileName && (
              <button onClick={function(){ form[1]({...form[0],fileName:null}); }}
                style={{ marginTop:8, background:"none", border:"none", color:C.red, fontSize:12, cursor:"pointer", fontWeight:600 }}>
                ✕ Retirer le fichier
              </button>
            )}
          </div>
        </div>
        <div style={{ display:"flex", justifyContent:"flex-end", gap:8, marginTop:22, paddingTop:18, borderTop:"1px solid "+C.border }}>
          <GhostBtn onClick={function(){ modal[1](false); }}>Annuler</GhostBtn>
          <TealBtn onClick={save}>{editing[0] ? "Enregistrer" : "Ajouter la ressource"}</TealBtn>
        </div>
      </Modal>
    </div>
  );
}

// ── PLANNING ──────────────────────────────────────────────────────────────

function PlanningTab(p) {
  var quizzes = p.quizzes, setQZ = p.setQZ, questions = p.questions, currentUser = p.currentUser;
  var modal = useState(false), editing = useState(null), toast = useState(null);
  var emptyF = { id:0, week:"", title:"", date:"", closeDate:"", status:"draft", questions:[] };
  var form = useState(emptyF);

  function showToast(msg, type) { toast[1]({msg,type}); setTimeout(function(){ toast[1](null); }, 2200); }
  function openNew() { editing[1](null); form[1]({...emptyF, id:Date.now()}); modal[1](true); }
  function openEdit(qz) { editing[1](qz.id); form[1]({...qz, questions:[...qz.questions]}); modal[1](true); }

  function save() {
    var f = form[0];
    if(!f.title.trim() || !f.date) { showToast("Titre et date requis","error"); return; }
    if(f.questions.length === 0) { showToast("Sélectionnez au moins une question","error"); return; }
    if(editing[0]) { setQZ(function(qs){ return qs.map(function(q){ return q.id===editing[0] ? f : q; }); }); }
    else { setQZ(function(qs){ return [Object.assign({}, f, {createdBy:currentUser.name})].concat(qs); }); }
    modal[1](false); showToast(editing[0] ? "Quiz mis à jour ✓" : "Quiz planifié ✓");
  }

  function del(id) { setQZ(function(qs){ return qs.filter(function(q){ return q.id!==id; }); }); showToast("Quiz supprimé"); }
  function toggleQ(id) { var f2=form[0]; form[1]({...f2, questions:f2.questions.indexOf(id)>-1 ? f2.questions.filter(function(x){ return x!==id; }) : [...f2.questions,id]}); }

  var activeQ   = questions.filter(function(q){ return !q.archived; });
  var totalPts  = form[0].questions.reduce(function(acc,qid){ var q=questions.find(function(x){ return x.id===qid; }); return acc+(q?q.points:0); }, 0);

  return (
    <div>
      <Toast msg={toast[0]&&toast[0].msg} type={toast[0]&&toast[0].type}/>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <h2 style={{ fontSize:20, fontWeight:800, fontStyle:"italic", color:NAVY, margin:"0 0 2px" }}>Planification</h2>
          <p style={{ fontSize:13, color:C.muted, margin:0 }}>Créez et gérez les quiz hebdomadaires</p>
        </div>
        <TealBtn onClick={openNew}>+ Nouveau quiz</TealBtn>
      </div>

      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {quizzes.map(function(qz){
          var pts = qz.questions.reduce(function(acc,qid){ var q=questions.find(function(x){ return x.id===qid; }); return acc+(q?q.points:0); }, 0);
          return (
            <Card key={qz.id} style={{ padding:"16px 20px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:12 }}>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6, flexWrap:"wrap" }}>
                    <span style={{ fontSize:15, fontWeight:800, fontStyle:"italic", color:NAVY }}>{qz.title}</span>
                    <StatusChip status={qz.status}/>
                    <Chip color={C.gold} bg={C.goldBg} border={C.goldBorder}>{pts} pts</Chip>
                  </div>
                  <div style={{ display:"flex", gap:14, fontSize:12, color:C.muted, flexWrap:"wrap" }}>
                    <span>Ouverture : <strong style={{ color:NAVY }}>{qz.date||"—"}</strong></span>
                    <span>Clôture : <strong style={{ color:NAVY }}>{qz.closeDate||"—"}</strong></span>
                    <span>{qz.questions.length} question{qz.questions.length!==1?"s":""}</span>
                    <span>Par {qz.createdBy}</span>
                  </div>
                </div>
                <div style={{ display:"flex", gap:6, flexShrink:0 }}>
                  <GhostBtn onClick={function(){ openEdit(qz); }} style={{ padding:"6px 14px", fontSize:12 }}>Modifier</GhostBtn>
                  {qz.status === "draft" && <DangerBtn onClick={function(){ del(qz.id); }}>Supprimer</DangerBtn>}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Modal open={modal[0]} onClose={function(){ modal[1](false); }} title={editing[0]?"Modifier le quiz":"Nouveau quiz"} wide>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
          <div>
            <Field label="Titre *"><Input value={form[0].title} onChange={function(v){ form[1]({...form[0],title:v}); }} placeholder="Ex : Quiz Semaine #14"/></Field>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              <Field label="Date d'ouverture *">
                <input type="date" value={form[0].date} onChange={function(e){ form[1]({...form[0],date:e.target.value}); }}
                  style={{ width:"100%", padding:"10px 14px", borderRadius:10, border:"1px solid "+C.border, fontSize:13, color:NAVY, background:WHITE, outline:"none", boxSizing:"border-box" }}/>
              </Field>
              <Field label="Date de clôture">
                <input type="date" value={form[0].closeDate} onChange={function(e){ form[1]({...form[0],closeDate:e.target.value}); }}
                  style={{ width:"100%", padding:"10px 14px", borderRadius:10, border:"1px solid "+C.border, fontSize:13, color:NAVY, background:WHITE, outline:"none", boxSizing:"border-box" }}/>
              </Field>
            </div>
            <Field label="Statut">
              <Select value={form[0].status} onChange={function(v){ form[1]({...form[0],status:v}); }}>
                <option value="draft">Brouillon</option>
                <option value="scheduled">Planifié</option>
                <option value="active">En cours</option>
                <option value="closed">Terminé</option>
              </Select>
            </Field>
            {form[0].questions.length > 0 && (
              <div style={{ padding:"14px 16px", borderRadius:12, background:C.tealBg, border:"1px solid "+C.tealBorder }}>
                <div style={{ fontSize:13, fontWeight:700, color:NAVY, marginBottom:3 }}>{form[0].questions.length} question{form[0].questions.length!==1?"s":""} sélectionnée{form[0].questions.length!==1?"s":""}</div>
                <div style={{ fontSize:12, color:C.muted }}>{totalPts} points au total</div>
              </div>
            )}
          </div>
          <div>
            <Label>Questions disponibles</Label>
            <p style={{ fontSize:11, color:C.faint, margin:"0 0 12px" }}>Seules les questions actives sont affichées.</p>
            <div style={{ maxHeight:320, overflowY:"auto", display:"flex", flexDirection:"column", gap:6 }}>
              {activeQ.length === 0
                ? <p style={{ fontSize:12, color:C.faint }}>Aucune question active.</p>
                : activeQ.map(function(q){
                  var sel = form[0].questions.indexOf(q.id) > -1;
                  var dom = DOMAINS.find(function(d){ return d.id===q.domain; }) || DOMAINS[0];
                  return (
                    <label key={q.id} style={{ display:"flex", alignItems:"flex-start", gap:10, cursor:"pointer", padding:"10px 14px", borderRadius:12, border:"1px solid "+(sel?TEAL:C.border), background:sel?C.tealBg:WHITE, transition:"all .15s" }}>
                      <input type="checkbox" checked={sel} onChange={function(){ toggleQ(q.id); }} style={{ accentColor:TEAL, marginTop:2, flexShrink:0 }}/>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:12, fontWeight:600, color:NAVY, lineHeight:1.4, marginBottom:4 }}>{q.text}</div>
                        <div style={{ display:"flex", gap:5 }}>
                          <Chip style={{ fontSize:10, padding:"2px 7px" }}>{dom.label}</Chip>
                          <Chip style={{ fontSize:10, padding:"2px 7px" }} color={C.gold} bg={C.goldBg} border={C.goldBorder}>{q.points} pts</Chip>
                        </div>
                      </div>
                    </label>
                  );
                })
              }
            </div>
          </div>
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:22, paddingTop:18, borderTop:"1px solid "+C.border }}>
          <span style={{ fontSize:12, color:C.faint }}>Par {currentUser.name}</span>
          <div style={{ display:"flex", gap:8 }}>
            <GhostBtn onClick={function(){ modal[1](false); }}>Annuler</GhostBtn>
            <TealBtn onClick={save}>{editing[0] ? "Enregistrer" : "Planifier le quiz"}</TealBtn>
          </div>
        </div>
      </Modal>
    </div>
  );
}

// ── TEAM ──────────────────────────────────────────────────────────────────

function TeamTab(p) {
  var team = p.team, setTeam = p.setTeam;
  var modal = useState(false), editing = useState(null), toast = useState(null);
  var emptyF = { id:0, name:"", email:"", role:"admin", active:true, initials:"" };
  var form = useState(emptyF);

  function showToast(msg, type) { toast[1]({msg,type}); setTimeout(function(){ toast[1](null); }, 2200); }
  function initials(name) { return name.split(" ").filter(Boolean).slice(0,2).map(function(w){ return w[0].toUpperCase(); }).join(""); }
  function openNew() { editing[1](null); form[1]({...emptyF, id:Date.now()}); modal[1](true); }
  function openEdit(u) { editing[1](u.id); form[1]({...u}); modal[1](true); }

  function save() {
    var f = form[0];
    if(!f.name.trim() || !f.email.trim()) { showToast("Nom et email requis","error"); return; }
    var ini = initials(f.name);
    if(editing[0]) { setTeam(function(ts){ return ts.map(function(u){ return u.id===editing[0] ? {...f,initials:ini} : u; }); }); }
    else { setTeam(function(ts){ return ts.concat([{...f,initials:ini}]); }); }
    modal[1](false); showToast(editing[0] ? "Membre mis à jour ✓" : "Membre ajouté ✓");
  }

  function toggle(id) { setTeam(function(ts){ return ts.map(function(u){ return u.id===id ? {...u,active:!u.active} : u; }); }); }

  var sa = team.filter(function(u){ return u.role==="superadmin"; });
  var ad = team.filter(function(u){ return u.role==="admin"; });

  function Section(pp) {
    return (
      <div style={{ marginBottom:28 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14, paddingBottom:12, borderBottom:"2px solid "+C.border }}>
          <div style={{ width:5, height:24, borderRadius:3, background:TEAL }}/>
          <h3 style={{ fontSize:15, fontWeight:800, fontStyle:"italic", color:NAVY, margin:0, flex:1 }}>{pp.title}</h3>
          <Chip color={NAVY} bg={C.sand} border={C.border}>{pp.items.length} membre{pp.items.length!==1?"s":""}</Chip>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {pp.items.map(function(u){
            return (
              <Card key={u.id} style={{ padding:"14px 18px" }}>
                <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                  <Avatar initials={u.initials} size={38}/>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:14, fontWeight:700, color:u.active?NAVY:C.faint }}>{u.name}</div>
                    <div style={{ fontSize:12, color:C.muted }}>{u.email}</div>
                  </div>
                  <RoleChip role={u.role}/>
                  <span style={{ fontSize:12, fontWeight:700, color:u.active?C.green:C.faint, minWidth:48 }}>{u.active?"Actif":"Inactif"}</span>
                  <div style={{ display:"flex", gap:6 }}>
                    <GhostBtn onClick={function(){ openEdit(u); }} style={{ padding:"5px 12px", fontSize:11 }}>Modifier</GhostBtn>
                    <button onClick={function(){ toggle(u.id); }}
                      style={{ padding:"5px 12px", borderRadius:30, border:"2px solid "+(u.active?C.redBorder:C.greenBorder), background:"transparent", color:u.active?C.red:C.green, fontSize:11, fontWeight:600, cursor:"pointer" }}>
                      {u.active ? "Désactiver" : "Activer"}
                    </button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div>
      <Toast msg={toast[0]&&toast[0].msg} type={toast[0]&&toast[0].type}/>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <h2 style={{ fontSize:20, fontWeight:800, fontStyle:"italic", color:NAVY, margin:"0 0 2px" }}>Équipe</h2>
          <p style={{ fontSize:13, color:C.muted, margin:0 }}>{sa.length} super admin{sa.length!==1?"s":""} · {ad.length} admin{ad.length!==1?"s":""}</p>
        </div>
        <TealBtn onClick={openNew}>+ Ajouter un membre</TealBtn>
      </div>
      <Section title="Super admins" items={sa}/>
      <Section title="Admins" items={ad}/>

      <Modal open={modal[0]} onClose={function(){ modal[1](false); }} title={editing[0]?"Modifier le membre":"Nouveau membre"}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
          <Field label="Nom complet *"><Input value={form[0].name} onChange={function(v){ form[1]({...form[0],name:v}); }} placeholder="Prénom Nom"/></Field>
          <Field label="Email *"><Input value={form[0].email} onChange={function(v){ form[1]({...form[0],email:v}); }} placeholder="email@weblex.fr" type="email"/></Field>
        </div>
        <Field label="Rôle">
          <Select value={form[0].role} onChange={function(v){ form[1]({...form[0],role:v}); }}>
            {ROLES.map(function(r){ return <option key={r.id} value={r.id}>{r.label} — {r.desc}</option>; })}
          </Select>
        </Field>
        <div style={{ padding:"14px 16px", borderRadius:12, background:C.tealBg, border:"1px solid "+C.tealBorder, marginBottom:16 }}>
          <p style={{ fontSize:12, color:NAVY, margin:0, lineHeight:1.6 }}>
            <strong>Super admin</strong> : accès complet, y compris la gestion de l'équipe.<br/>
            <strong>Admin</strong> : questions, ressources et planification. Ne peut pas gérer l'équipe.
          </p>
        </div>
        <div style={{ display:"flex", justifyContent:"flex-end", gap:8, paddingTop:16, borderTop:"1px solid "+C.border }}>
          <GhostBtn onClick={function(){ modal[1](false); }}>Annuler</GhostBtn>
          <TealBtn onClick={save}>{editing[0] ? "Enregistrer" : "Ajouter"}</TealBtn>
        </div>
      </Modal>
    </div>
  );
}

// ── APP ───────────────────────────────────────────────────────────────────

export default function App() {
  var questions = useState(INIT_QUESTIONS);
  var resources = useState(INIT_RESOURCES);
  var quizzes   = useState(INIT_QUIZZES);
  var team      = useState(INIT_TEAM);
  var tab       = useState("questions");

  var currentUser = { id:1, name:"Martin Menguy", initials:"MM", role:"superadmin" };
  var isSA        = currentUser.role === "superadmin";

  var tabs = [["questions","Questions"],["resources","Ressources"],["planning","Planification"]];
  if(isSA) tabs.push(["team","Équipe"]);

  return (
    <div style={{ minHeight:"100vh", background:C.bg, fontFamily:"-apple-system,'Inter',sans-serif" }}>

      {/* NAVBAR */}
      <div style={{ background:NAVY, padding:"0 32px", display:"flex", alignItems:"center", justifyContent:"space-between", height:58, position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <span style={{ fontSize:16, fontWeight:800, fontStyle:"italic", color:WHITE, letterSpacing:"-0.3px" }}>
            Quiz<span style={{ color:TEAL }}>WebLex</span>
          </span>
          <span style={{ fontSize:11, padding:"4px 12px", borderRadius:20, background:"rgba(78,205,196,.2)", color:TEAL, border:"1px solid rgba(78,205,196,.3)", fontWeight:700, letterSpacing:"0.05em", textTransform:"uppercase" }}>
            Back-office
          </span>
        </div>
        <div style={{ display:"flex", gap:2 }}>
          {tabs.map(function(t){
            var active = tab[0] === t[0];
            return (
              <button key={t[0]} onClick={function(){ tab[1](t[0]); }}
                style={{ padding:"7px 16px", borderRadius:6, border:"none", cursor:"pointer", fontSize:13, fontWeight:active?700:400, background:active?TEAL:"transparent", color:active?WHITE:"rgba(255,255,255,.7)", transition:"all .2s" }}>
                {t[1]}
              </button>
            );
          })}
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontSize:12, fontWeight:700, color:WHITE }}>{currentUser.name}</div>
            <div style={{ fontSize:10, color:TEAL, fontWeight:700, letterSpacing:"0.04em", textTransform:"uppercase" }}>Super admin</div>
          </div>
          <Avatar initials={currentUser.initials} size={34}/>
        </div>
      </div>

      <div style={{ maxWidth:1060, margin:"0 auto", padding:"40px 28px" }}>
        {tab[0]==="questions" && <QuestionsTab questions={questions[0]} setQ={questions[1]} resources={resources[0]} currentUser={currentUser}/>}
        {tab[0]==="resources" && <ResourcesTab resources={resources[0]} setR={resources[1]} currentUser={currentUser}/>}
        {tab[0]==="planning"  && <PlanningTab  quizzes={quizzes[0]} setQZ={quizzes[1]} questions={questions[0]} currentUser={currentUser}/>}
        {tab[0]==="team"      && isSA && <TeamTab team={team[0]} setTeam={team[1]}/>}
      </div>
    </div>
  );
}
