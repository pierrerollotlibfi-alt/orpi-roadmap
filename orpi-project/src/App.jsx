import { useState, useMemo, useEffect, useCallback } from "react";

// ─── LOGO ORPI DÉCLIC IMMO ────────────────────────────────────────────────────
function OrpiLogo({ size = 40 }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
      <svg width={size * 2} height={size} viewBox="0 0 80 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="80" height="40" rx="6" fill="#E63946"/>
        <text x="6" y="27" fontFamily="Arial Black,sans-serif" fontSize="18" fontWeight="900" fill="white" letterSpacing="1">ORPI</text>
        <polygon points="60,6 74,16 74,8 78,8 78,16 80,16 80,18 58,18" fill="white" opacity="0.9"/>
        <rect x="62" y="18" width="16" height="14" fill="white" opacity="0.9"/>
        <rect x="67" y="22" width="6" height="10" fill="#E63946"/>
      </svg>
      <div style={{ display:"flex", flexDirection:"column", lineHeight:1.1 }}>
        <span style={{ color:"#fff", fontWeight:900, fontSize:13, letterSpacing:1.5, fontFamily:"Arial Black,sans-serif" }}>DÉCLIC</span>
        <span style={{ color:"#A8D8EA", fontWeight:600, fontSize:10, letterSpacing:2 }}>IMMO</span>
      </div>
    </div>
  );
}

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const AGENTS = [
  { id:1, nom:"Sophie Martin",   role:"senior", email:"s.martin@orpi-amiens.fr" },
  { id:2, nom:"Thomas Dupont",   role:"junior", email:"t.dupont@orpi-amiens.fr" },
  { id:3, nom:"Amélie Bertrand", role:"senior", email:"a.bertrand@orpi-amiens.fr" },
  { id:4, nom:"Lucas Moreau",    role:"junior", email:"l.moreau@orpi-amiens.fr" },
  { id:5, nom:"Claire Fontaine", role:"senior", email:"c.fontaine@orpi-amiens.fr" },
];

const today = new Date();
const daysAgo   = (d) => new Date(today - d * 86400000).toISOString().slice(0,10);
const daysAhead = (d) => new Date(today.getTime() + d * 86400000).toISOString().slice(0,10);
const todayStr  = today.toISOString().slice(0,10); // calculé au démarrage
const getToday  = () => new Date().toISOString().slice(0,10); // toujours frais

const initialMandats = [
  { id:1,  ref:"MAN-001", typeMandat:"exclusif", adresse:"12 Rue Saint-Leu, Amiens",       prix:285000, commission:8550,  statut:"mandat",    agentId:1, dateMandat:daysAgo(15),  dateExpiration:daysAhead(75),  dateCompromis:null,        dateSignature:null,          clausesSuspensivesLevees:false },
  { id:2,  ref:"MAN-002", typeMandat:"simple",   adresse:"8 Bd de Belfort, Amiens",         prix:195000, commission:5850,  statut:"compromis", agentId:2, dateMandat:daysAgo(45),  dateExpiration:daysAhead(45),  dateCompromis:daysAgo(10), dateSignature:daysAhead(80), clausesSuspensivesLevees:false },
  { id:3,  ref:"MAN-003", typeMandat:"exclusif", adresse:"45 Rue de Noyon, Amiens",         prix:340000, commission:10200, statut:"vendu",     agentId:3, dateMandat:daysAgo(90),  dateExpiration:daysAhead(0),   dateCompromis:daysAgo(60), dateSignature:daysAhead(5),  clausesSuspensivesLevees:true  },
  { id:4,  ref:"MAN-004", typeMandat:"exclusif", adresse:"3 Place Gambetta, Amiens",        prix:420000, commission:12600, statut:"compromis", agentId:1, dateMandat:daysAgo(30),  dateExpiration:daysAhead(60),  dateCompromis:daysAgo(5),  dateSignature:daysAhead(90), clausesSuspensivesLevees:true  },
  { id:5,  ref:"MAN-005", typeMandat:"simple",   adresse:"22 Rue Gresset, Amiens",          prix:167000, commission:5010,  statut:"mandat",    agentId:4, dateMandat:daysAgo(5),   dateExpiration:daysAhead(85),  dateCompromis:null,        dateSignature:null,          clausesSuspensivesLevees:false },
  { id:6,  ref:"MAN-006", typeMandat:"simple",   adresse:"7 Allée des Acacias, Longueau",   prix:255000, commission:7650,  statut:"mandat",    agentId:2, dateMandat:daysAgo(80),  dateExpiration:daysAhead(10),  dateCompromis:null,        dateSignature:null,          clausesSuspensivesLevees:false },
  { id:7,  ref:"MAN-007", typeMandat:"exclusif", adresse:"18 Rue de Paris, Amiens",         prix:310000, commission:9300,  statut:"compromis", agentId:5, dateMandat:daysAgo(55),  dateExpiration:daysAhead(35),  dateCompromis:daysAgo(20), dateSignature:daysAhead(60), clausesSuspensivesLevees:false },
  { id:8,  ref:"MAN-008", typeMandat:"simple",   adresse:"29 Rue Victor Hugo, Amiens",      prix:189000, commission:5670,  statut:"vendu",     agentId:3, dateMandat:daysAgo(120), dateExpiration:daysAgo(5),     dateCompromis:daysAgo(80), dateSignature:daysAgo(10),   clausesSuspensivesLevees:true  },
  { id:9,  ref:"MAN-009", typeMandat:"exclusif", adresse:"54 Rue Delambre, Amiens",         prix:375000, commission:11250, statut:"mandat",    agentId:5, dateMandat:daysAgo(25),  dateExpiration:daysAhead(65),  dateCompromis:null,        dateSignature:null,          clausesSuspensivesLevees:false },
  { id:10, ref:"MAN-010", typeMandat:"simple",   adresse:"11 Impasse des Lilas, Rivery",    prix:210000, commission:6300,  statut:"compromis", agentId:4, dateMandat:daysAgo(60),  dateExpiration:daysAhead(30),  dateCompromis:daysAgo(15), dateSignature:daysAhead(75), clausesSuspensivesLevees:false },
  { id:11, ref:"MAN-011", typeMandat:"exclusif", adresse:"6 Rue des Jacobins, Amiens",      prix:298000, commission:8940,  statut:"vendu",     agentId:1, dateMandat:daysAgo(200), dateExpiration:daysAgo(80),    dateCompromis:daysAgo(150),dateSignature:daysAgo(30),   clausesSuspensivesLevees:true  },
  { id:12, ref:"MAN-012", typeMandat:"simple",   adresse:"33 Rue Vulfran Warmé, Amiens",    prix:145000, commission:4350,  statut:"vendu",     agentId:2, dateMandat:daysAgo(180), dateExpiration:daysAgo(60),    dateCompromis:daysAgo(120),dateSignature:daysAgo(15),   clausesSuspensivesLevees:false },
  { id:13, ref:"MAN-013", typeMandat:"exclusif", adresse:"19 Bd du Port, Amiens",           prix:520000, commission:15600, statut:"compromis", agentId:5, dateMandat:daysAgo(20),  dateExpiration:daysAhead(70),  dateCompromis:daysAgo(3),  dateSignature:daysAhead(95), clausesSuspensivesLevees:false },
  { id:14, ref:"MAN-014", typeMandat:"simple",   adresse:"47 Av de la République, Amiens",  prix:175000, commission:5250,  statut:"mandat",    agentId:3, dateMandat:daysAgo(10),  dateExpiration:daysAhead(80),  dateCompromis:null,        dateSignature:null,          clausesSuspensivesLevees:false },
  { id:15, ref:"MAN-015", typeMandat:"exclusif", adresse:"2 Rue du Maréchal Foch, Amiens",  prix:390000, commission:11700, statut:"vendu",     agentId:1, dateMandat:daysAgo(300), dateExpiration:daysAgo(120),   dateCompromis:daysAgo(200),dateSignature:daysAgo(60),   clausesSuspensivesLevees:true  },
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const fmt = (n) => n?.toLocaleString("fr-FR",{style:"currency",currency:"EUR",maximumFractionDigits:0}) ?? "—";
const fmtDate = (d) => d ? new Date(d).toLocaleDateString("fr-FR") : "—";
const diffDays = (a,b) => Math.round((new Date(b)-new Date(a))/86400000);


// ─── SYSTÈME DE BADGE (PWA App Icon Badge) ────────────────────────────────────
// Met à jour le badge numérique sur l'icône de l'app (PWA)
// Fonctionne sur Android Chrome, Safari iOS 16.4+, et dans l'app installée
function updateAppBadge(count) {
  try {
    if (count > 0) {
      if (navigator.setAppBadge) navigator.setAppBadge(count);
    } else {
      if (navigator.clearAppBadge) navigator.clearAppBadge();
    }
  } catch(e) {}
}

function inPeriod(dateStr, period) {
  if (!dateStr || period === "all") return true;
  const d = new Date(dateStr), t = new Date();
  if (period === "month")   return d.getMonth()===t.getMonth() && d.getFullYear()===t.getFullYear();
  if (period === "quarter") return d.getFullYear()===t.getFullYear() && Math.floor(d.getMonth()/3)===Math.floor(t.getMonth()/3);
  if (period === "year")    return d.getFullYear()===t.getFullYear();
  return true;
}

const MEDAL = ["🥇","🥈","🥉"];
const AVATAR_COLORS = ["#E63946","#F59E0B","#3B82F6","#10B981","#8B5CF6","#EC4899"];
const td = { padding:"11px 13px", borderBottom:"1px solid #F3F4F6", fontSize:13, verticalAlign:"middle" };

const STATUT_META = {
  mandat:    { label:"Mandat",    color:"#3B82F6", bg:"#EFF6FF" },
  compromis: { label:"Compromis", color:"#F59E0B", bg:"#FFFBEB" },
  vendu:     { label:"Vendu",     color:"#10B981", bg:"#ECFDF5" },
};
const TYPE_META = {
  exclusif: { label:"EXCLUSIF", color:"#E63946", bg:"#FEF2F2" },
  simple:   { label:"SIMPLE",   color:"#6B7280", bg:"#F3F4F6" },
};

function Badge({ statut }) {
  const m = STATUT_META[statut]||{label:statut,color:"#6B7280",bg:"#F3F4F6"};
  return <span style={{background:m.bg,color:m.color,border:`1px solid ${m.color}33`,padding:"2px 9px",borderRadius:20,fontSize:11,fontWeight:700}}>{m.label.toUpperCase()}</span>;
}
function TypeBadge({ typeMandat }) {
  const m = TYPE_META[typeMandat]||TYPE_META.simple;
  return <span style={{background:m.bg,color:m.color,border:`1px solid ${m.color}44`,padding:"2px 8px",borderRadius:6,fontSize:11,fontWeight:800}}>{m.label}</span>;
}

function KpiCard({ label, value, sub, trend, color="#1D3557", icon }) {
  const up=trend>0,dn=trend<0;
  return (
    <div style={{background:"#fff",borderRadius:16,padding:"16px 15px",boxShadow:"0 2px 14px #0001",
      borderLeft:`4px solid ${color}`,display:"flex",flexDirection:"column",gap:5}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div style={{fontSize:11,color:"#6B7280",fontWeight:700,letterSpacing:1,textTransform:"uppercase"}}>{label}</div>
        {icon && <span style={{fontSize:18}}>{icon}</span>}
      </div>
      <div style={{fontSize:26,fontWeight:800,color:"#1D3557",lineHeight:1}}>{value}</div>
      {sub && <div style={{fontSize:11,color:"#9CA3AF"}}>{sub}</div>}
      {trend!==undefined && (
        <div style={{fontSize:11,fontWeight:700,color:up?"#10B981":dn?"#EF4444":"#6B7280",display:"flex",alignItems:"center",gap:3}}>
          {up?"▲":dn?"▼":"—"} {Math.abs(trend)}% vs période préc.
        </div>
      )}
    </div>
  );
}

function PeriodSelector({ value, onChange, customFrom, customTo, onCustomFrom, onCustomTo }) {
  const opts = [["month","Ce mois"],["quarter","Ce trimestre"],["year","Cette année"],["all","Tout"]];
  return (
    <div style={{display:"flex",gap:7,alignItems:"center",flexWrap:"wrap"}}>
      {opts.map(([k,l])=>(
        <button key={k} onClick={()=>onChange(k)}
          style={{padding:"10px 16px",borderRadius:20,border:`1.5px solid ${value===k?"#E63946":"#E5E7EB"}`,
background:value===k?"#E63946":"#fff",color:value===k?"#fff":"#6B7280",
fontWeight:700,fontSize:14,cursor:"pointer",transition:"all .15s"}}>
          {l}
        </button>
      ))}
      <button onClick={()=>onChange("custom")}
        style={{padding:"10px 16px",borderRadius:20,border:`1.5px solid ${value==="custom"?"#E63946":"#E5E7EB"}`,
background:value==="custom"?"#E63946":"#fff",color:value==="custom"?"#fff":"#6B7280",
fontWeight:700,fontSize:14,cursor:"pointer"}}>Période perso</button>
      {value==="custom" && (
        <>
          <input type="date" value={customFrom} onChange={e=>onCustomFrom(e.target.value)}
            style={{border:"1px solid #E5E7EB",borderRadius:8,padding:"5px 9px",fontSize:12}}/>
          <span style={{color:"#9CA3AF",fontSize:12}}>→</span>
          <input type="date" value={customTo} onChange={e=>onCustomTo(e.target.value)}
            style={{border:"1px solid #E5E7EB",borderRadius:8,padding:"5px 9px",fontSize:12}}/>
        </>
      )}
    </div>
  );
}

function MandatForm({ agents, onSave, onCancel, initial={} }) {
  const [form, setForm] = useState({
    ref:"", typeMandat:"simple", adresse:"", prix:"", commission:"",
    statut:"mandat", agentId:"", dateMandat:todayStr,
    dateExpiration:"", dateCompromis:"", dateSignature:"",
    clausesSuspensivesLevees:false, ...initial
  });
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  return (
    <div style={{position:"fixed",inset:0,background:"#0008",zIndex:200,display:"flex",alignItems:"flex-end",justifyContent:"center"}}>
      <div style={{background:"#fff",borderRadius:"22px 22px 0 0",padding:"0 0 24px",width:"100%",maxWidth:640,maxHeight:"92vh",overflowY:"auto",boxShadow:"0 -8px 40px #0004"}}>
        {/* Handle */}
        <div style={{width:44,height:5,background:"#E2E8F0",borderRadius:3,margin:"14px auto 0"}}/>
        <div style={{padding:"16px 20px 20px"}}>
        <h2 style={{margin:"0 0 20px",color:"#1D3557",fontSize:18,fontWeight:800}}>
          {initial.id ? "✏️ Modifier le mandat" : "➕ Nouveau mandat"}
        </h2>
        <div style={{display:"grid",gridTemplateColumns:"1fr",gap:14}}>
          <div>
            <label style={{fontSize:11,color:"#6B7280",fontWeight:700,textTransform:"uppercase",letterSpacing:.8}}>Référence</label>
            <input value={form.ref} onChange={e=>set("ref",e.target.value)}
              style={{width:"100%",border:"1.5px solid #E5E7EB",borderRadius:12,padding:"13px 14px",fontSize:15,marginTop:6,boxSizing:"border-box"}}/>
          </div>
          <div>
            <label style={{fontSize:11,color:"#6B7280",fontWeight:700,textTransform:"uppercase",letterSpacing:.8}}>Type de mandat</label>
            <div style={{display:"flex",gap:8,marginTop:6}}>
              {[["simple","📄 Simple"],["exclusif","⭐ Exclusif"]].map(([v,l])=>(
                <button key={v} onClick={()=>set("typeMandat",v)}
                  style={{flex:1,padding:"9px",borderRadius:8,border:`2px solid ${form.typeMandat===v?(v==="exclusif"?"#E63946":"#6B7280"):"#E5E7EB"}`,
                    background:form.typeMandat===v?(v==="exclusif"?"#FEF2F2":"#F3F4F6"):"#fff",
                    color:form.typeMandat===v?(v==="exclusif"?"#E63946":"#374151"):"#9CA3AF",
                    fontWeight:800,fontSize:13,cursor:"pointer"}}>
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div style={{gridColumn:"1/-1"}}>
            <label style={{fontSize:11,color:"#6B7280",fontWeight:700,textTransform:"uppercase",letterSpacing:.8}}>Adresse</label>
            <input value={form.adresse} onChange={e=>set("adresse",e.target.value)}
              style={{width:"100%",border:"1.5px solid #E5E7EB",borderRadius:12,padding:"13px 14px",fontSize:15,marginTop:6,boxSizing:"border-box"}}/>
          </div>
          <div>
            <label style={{fontSize:11,color:"#6B7280",fontWeight:700,textTransform:"uppercase",letterSpacing:.8}}>Prix (€)</label>
            <input type="number" value={form.prix} onChange={e=>set("prix",e.target.value)}
              style={{width:"100%",border:"1.5px solid #E5E7EB",borderRadius:12,padding:"13px 14px",fontSize:15,marginTop:6,boxSizing:"border-box"}}/>
          </div>
          <div>
            <label style={{fontSize:11,color:"#6B7280",fontWeight:700,textTransform:"uppercase",letterSpacing:.8}}>Commission (€)</label>
            <input type="number" value={form.commission} onChange={e=>set("commission",e.target.value)}
              style={{width:"100%",border:"1.5px solid #E5E7EB",borderRadius:12,padding:"13px 14px",fontSize:15,marginTop:6,boxSizing:"border-box"}}/>
          </div>
          <div>
            <label style={{fontSize:11,color:"#6B7280",fontWeight:700,textTransform:"uppercase",letterSpacing:.8}}>Statut</label>
            <select value={form.statut} onChange={e=>set("statut",e.target.value)}
              style={{width:"100%",border:"1.5px solid #E5E7EB",borderRadius:12,padding:"13px 14px",fontSize:15,marginTop:6}}>
              <option value="mandat">Mandat</option>
              <option value="compromis">Compromis</option>
              <option value="vendu">Vendu</option>
            </select>
          </div>
          <div>
            <label style={{fontSize:11,color:"#6B7280",fontWeight:700,textTransform:"uppercase",letterSpacing:.8}}>Agent co</label>
            <select value={form.agentId} onChange={e=>set("agentId",Number(e.target.value))}
              style={{width:"100%",border:"1.5px solid #E5E7EB",borderRadius:12,padding:"13px 14px",fontSize:15,marginTop:6}}>
              <option value="">— Choisir —</option>
              {agents.map(a=><option key={a.id} value={a.id}>{a.nom} ({a.role})</option>)}
            </select>
          </div>
          {[["Date mandat","dateMandat"],["Date expiration","dateExpiration"],
            ["Date compromis","dateCompromis"],["Signature prévisionnelle","dateSignature"]].map(([lbl,key])=>(
            <div key={key}>
              <label style={{fontSize:11,color:"#6B7280",fontWeight:700,textTransform:"uppercase",letterSpacing:.8}}>{lbl}</label>
              <input type="date" value={form[key]||""} onChange={e=>set(key,e.target.value)}
                style={{width:"100%",border:"1.5px solid #E5E7EB",borderRadius:12,padding:"13px 14px",fontSize:15,marginTop:6,boxSizing:"border-box"}}/>
            </div>
          ))}
          {(form.statut==="compromis"||form.statut==="vendu") && (
            <div style={{gridColumn:"1/-1",display:"flex",alignItems:"center",gap:12,padding:"12px 16px",
              background:"#F0FDF4",borderRadius:10,border:"1px solid #A7F3D0"}}>
              <input type="checkbox" id="cs" checked={!!form.clausesSuspensivesLevees}
                onChange={e=>set("clausesSuspensivesLevees",e.target.checked)}
                style={{width:18,height:18,cursor:"pointer"}}/>
              <label htmlFor="cs" style={{fontWeight:700,color:"#065F46",fontSize:14,cursor:"pointer"}}>
                ✅ Clauses suspensives levées — commission encaissable
              </label>
            </div>
          )}
        </div>
        <div style={{display:"flex",gap:10,marginTop:22}}>
          <button onClick={onCancel} style={{flex:1,padding:"14px",borderRadius:12,border:"1.5px solid #E5E7EB",
            background:"#fff",cursor:"pointer",fontWeight:700,color:"#6B7280",fontSize:15}}>Annuler</button>
          <button onClick={()=>onSave(form)} style={{flex:2,padding:"14px",borderRadius:12,border:"none",
            background:"#E63946",cursor:"pointer",fontWeight:800,color:"#fff",fontSize:15}}>
            {initial.id ? "✓ Enregistrer" : "✓ Créer le mandat"}
          </button>
        </div>
        </div>{/* inner padding */}
      </div>
    </div>
  );
}

// ─── CLASSEMENT ───────────────────────────────────────────────────────────────
function ClassementAgents({ mandats, agents, period, customFrom, customTo }) {
  const filtered = useMemo(()=>mandats.filter(m=>{
    const ref = m.statut==="vendu" ? m.dateSignature : m.dateMandat;
    if (!ref) return false;
    if (period==="custom") return (!customFrom||ref>=customFrom)&&(!customTo||ref<=customTo);
    return inPeriod(ref, period);
  }),[mandats,period,customFrom,customTo]);

  const ranking = agents.map((a,i)=>{
    const myM   = filtered.filter(m=>m.agentId===a.id);
    const vend  = myM.filter(m=>m.statut==="vendu");
    const comps = myM.filter(m=>m.statut==="compromis");
    const actifs= myM.filter(m=>m.statut==="mandat");
    return {
      ...a, idx:i,
      caRealise:     vend.reduce((s,m)=>s+m.commission,0),
      caSigne:       comps.reduce((s,m)=>s+m.commission,0),
      caEncaissable: comps.filter(m=>m.clausesSuspensivesLevees).reduce((s,m)=>s+m.commission,0),
      caStock:       actifs.reduce((s,m)=>s+m.commission,0),
      nbVendus:vend.length, nbCompromis:comps.length, nbMandats:actifs.length,
      exclusifs: myM.filter(m=>m.typeMandat==="exclusif").length,
    };
  }).sort((a,b)=>b.caRealise-a.caRealise);

  const maxCa = Math.max(...ranking.map(r=>r.caRealise),1);

  const RANK_COLORS = ["#E63946","#F59E0B","#3B82F6","#10B981","#8B5CF6"];
  return (
    <div>
      <div style={{fontWeight:800,color:"#1D3557",fontSize:16,marginBottom:14,display:"flex",alignItems:"center",gap:8}}>
        🏆 Classement agents <span style={{fontSize:13,color:"#9CA3AF",fontWeight:500}}>({ranking.length})</span>
      </div>
      {ranking.map((a,i)=>{
        const col = RANK_COLORS[i] || AVATAR_COLORS[a.idx%AVATAR_COLORS.length];
        const pct = Math.round(a.caRealise/maxCa*100);
        return (
          <div key={a.id} style={{background:"#fff",borderRadius:16,boxShadow:"0 2px 12px #0001",
            padding:"16px",marginBottom:10,borderLeft:`4px solid ${col}`}}>
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
              <span style={{fontSize:26,minWidth:32,textAlign:"center"}}>{MEDAL[i]||`${i+1}.`}</span>
              <div style={{width:46,height:46,borderRadius:23,background:col,flexShrink:0,
                display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:900,fontSize:18}}>
                {a.nom.charAt(0)}
              </div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontWeight:800,fontSize:16,color:"#1D3557"}}>{a.nom}</div>
                <div style={{display:"flex",gap:6,marginTop:4,flexWrap:"wrap"}}>
                  <span style={{fontSize:12,fontWeight:800,padding:"2px 9px",borderRadius:20,
                    background:a.role==="senior"?"#FEF3C7":"#EFF6FF",
                    color:a.role==="senior"?"#D97706":"#3B82F6"}}>
                    {a.role==="senior"?"🏆 Senior":"🌱 Junior"}
                  </span>
                  <span style={{fontSize:12,fontWeight:700,padding:"2px 9px",borderRadius:20,background:"#EFF6FF",color:"#3B82F6"}}>{a.nbMandats} mandats</span>
                  {a.exclusifs>0 && <span style={{fontSize:12,fontWeight:700,padding:"2px 9px",borderRadius:20,background:"#FEF2F2",color:"#E63946"}}>⭐ {a.exclusifs} excl.</span>}
                </div>
              </div>
              <div style={{textAlign:"right",flexShrink:0}}>
                <div style={{fontWeight:900,fontSize:18,color:"#1D3557"}}>{fmt(a.caRealise)}</div>
                <div style={{fontSize:12,color:"#9CA3AF",marginTop:2}}>CA réalisé</div>
              </div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:12}}>
              <div style={{background:"#F8FAFC",borderRadius:10,padding:"10px 12px",textAlign:"center"}}>
                <div style={{fontWeight:900,fontSize:16,color:"#10B981"}}>{fmt(a.caRealise)}</div>
                <div style={{fontSize:11,color:"#9CA3AF",marginTop:2}}>Réalisé</div>
              </div>
              <div style={{background:"#F8FAFC",borderRadius:10,padding:"10px 12px",textAlign:"center"}}>
                <div style={{fontWeight:900,fontSize:16,color:"#10B981"}}>{fmt(a.caEncaissable)}</div>
                <div style={{fontSize:11,color:"#9CA3AF",marginTop:2}}>Encaissable</div>
              </div>
              <div style={{background:"#F8FAFC",borderRadius:10,padding:"10px 12px",textAlign:"center"}}>
                <div style={{fontWeight:900,fontSize:16,color:"#8B5CF6"}}>{fmt(a.caStock)}</div>
                <div style={{fontSize:11,color:"#9CA3AF",marginTop:2}}>Stock</div>
              </div>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <div style={{flex:1,height:9,background:"#F3F4F6",borderRadius:5,overflow:"hidden"}}>
                <div style={{height:"100%",width:`${pct}%`,background:col,borderRadius:5}}/>
              </div>
              <span style={{fontSize:13,fontWeight:800,color:col,minWidth:36,textAlign:"right"}}>{pct}%</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}


// ─── VUE TÂCHES AGENT ─────────────────────────────────────────────────────────
function AgentTasksView({ agent, tasks, setTasks }) {
  const myTasks = tasks.filter(t => t.agentId === agent.id && t.statut !== "terminee");
  const doneTasks = tasks.filter(t => t.agentId === agent.id && t.statut === "terminee");

  const PRIO = {
    urgente: { label:"🔴 Urgente", color:"#EF4444", bg:"#FEF2F2" },
    haute:   { label:"🟠 Haute",   color:"#F59E0B", bg:"#FFFBEB" },
    normale: { label:"🔵 Normale", color:"#3B82F6", bg:"#EFF6FF" },
  };

  const updateTask = (id, updates) => {
    setTasks(prev => prev.map(t => t.id === id ? {...t,...updates} : t));
  };

  if (myTasks.length === 0 && doneTasks.length === 0) {
    return (
      <div style={{textAlign:"center",padding:"50px 20px",color:"#9CA3AF"}}>
        <div style={{fontSize:44,marginBottom:12}}>✅</div>
        <div style={{fontWeight:700,fontSize:16,color:"#374151"}}>Aucune mission en cours</div>
        <div style={{fontSize:14,marginTop:6}}>Votre manager vous assignera des tâches ici</div>
      </div>
    );
  }

  return (
    <div>
      {myTasks.length > 0 && (
        <div style={{marginBottom:20}}>
          <div style={{fontWeight:800,color:"#1D3557",fontSize:16,marginBottom:12}}>
            📋 Mes missions ({myTasks.length})
          </div>
          {myTasks.map(t => {
            const p = PRIO[t.priorite] || PRIO.normale;
            const ech = t.echeance ? diffDays(todayStr, t.echeance) : null;
            const late = ech !== null && ech < 0;
            return (
              <div key={t.id} style={{background:"#fff",borderRadius:16,
                boxShadow:"0 2px 12px #0001",padding:"16px",marginBottom:10,
                borderLeft:`4px solid ${p.color}`}}>
                <div style={{display:"flex",alignItems:"flex-start",gap:10,marginBottom:10}}>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{display:"flex",alignItems:"center",gap:7,flexWrap:"wrap",marginBottom:6}}>
                      <span style={{background:p.bg,color:p.color,padding:"3px 10px",
                        borderRadius:20,fontSize:12,fontWeight:700}}>{p.label}</span>
                      {t.echeance && (
                        <span style={{fontSize:12,fontWeight:700,
                          color:late?"#EF4444":ech<=2?"#F59E0B":"#10B981"}}>
                          📅 {late?"Dépassé":ech===0?"Auj.":fmtDate(t.echeance)}
                        </span>
                      )}
                    </div>
                    <div style={{fontWeight:800,color:"#1D3557",fontSize:15,marginBottom:5}}>{t.titre}</div>
                    {t.detail && <div style={{fontSize:13,color:"#374151",lineHeight:1.6}}>{t.detail}</div>}
                  </div>
                </div>
                <div style={{display:"flex",gap:8}}>
                  {t.statut === "en_attente" && (
                    <button onClick={()=>updateTask(t.id,{statut:"en_cours"})}
                      style={{flex:1,background:"#EFF6FF",border:"none",color:"#3B82F6",
                        padding:"12px",borderRadius:12,cursor:"pointer",fontWeight:700,fontSize:14}}>
                      ▶ Démarrer
                    </button>
                  )}
                  {t.statut === "en_cours" && (
                    <div style={{flex:1,background:"#EFF6FF",borderRadius:12,padding:"12px",
                      textAlign:"center",fontSize:13,fontWeight:700,color:"#3B82F6"}}>
                      ▶ En cours…
                    </div>
                  )}
                  <button onClick={()=>updateTask(t.id,{statut:"terminee"})}
                    style={{flex:2,background:"#10B981",border:"none",color:"#fff",
                      padding:"12px",borderRadius:12,cursor:"pointer",fontWeight:800,fontSize:14}}>
                    ✅ Marquer terminée
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {doneTasks.length > 0 && (
        <div>
          <div style={{fontWeight:700,color:"#9CA3AF",fontSize:14,marginBottom:10}}>
            ✅ Terminées récemment ({doneTasks.length})
          </div>
          {doneTasks.slice(0,5).map(t => (
            <div key={t.id} style={{background:"#F0FDF4",borderRadius:12,
              padding:"12px 14px",marginBottom:7,border:"1px solid #A7F3D0"}}>
              <div style={{fontWeight:700,color:"#065F46",fontSize:14}}>{t.titre}</div>
              <div style={{fontSize:12,color:"#9CA3AF",marginTop:3}}>Terminée · {fmtDate(t.echeance||t.dateCreation)}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── AGENT VIEW ───────────────────────────────────────────────────────────────
function AgentView({ agent, mandats, onSave, onLogout, tasks, setTasks }) {
  const myMandats = mandats.filter(m=>m.agentId===agent.id);
  const [showForm, setShowForm] = useState(false);
  const [editing,  setEditing]  = useState(null);
  const [agentTab, setAgentTab]         = useState("mandats");
  const [showNotifCenter, setShowNotifCenter] = useState(false);
  const myPendingTasks = tasks.filter(t=>t.agentId===agent.id&&t.statut!=="terminee");
  const handleSave = (form) => {
    onSave({...form, agentId:agent.id, id:editing?.id||Date.now(), prix:Number(form.prix), commission:Number(form.commission)});
    setShowForm(false); setEditing(null);
  };
  const s = {
    exclusifs: myMandats.filter(m=>m.statut==="mandat"&&m.typeMandat==="exclusif").length,
    simples:   myMandats.filter(m=>m.statut==="mandat"&&m.typeMandat==="simple").length,
    compromis: myMandats.filter(m=>m.statut==="compromis").length,
    vendus:    myMandats.filter(m=>m.statut==="vendu").length,
    caStock:   myMandats.filter(m=>m.statut==="mandat").reduce((a,m)=>a+m.commission,0),
    caSigne:   myMandats.filter(m=>m.statut==="compromis").reduce((a,m)=>a+m.commission,0),
    caEnc:     myMandats.filter(m=>m.statut==="compromis"&&m.clausesSuspensivesLevees).reduce((a,m)=>a+m.commission,0),
    caReal:    myMandats.filter(m=>m.statut==="vendu").reduce((a,m)=>a+m.commission,0),
  };
  return (
    <div style={{minHeight:"100vh",background:"#F1F5F9",fontFamily:"'DM Sans',system-ui,sans-serif",
      paddingBottom:16}}>
      {/* TOPBAR AGENT */}
      <div style={{background:"#1D3557",padding:"13px 16px",display:"flex",alignItems:"center",
        gap:12,position:"sticky",top:0,zIndex:20,boxShadow:"0 2px 12px #0003"}}>
        <div style={{width:42,height:42,borderRadius:21,background:"#E63946",display:"flex",
          alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:900,color:"#fff",flexShrink:0}}>
          {agent.nom.charAt(0)}
        </div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{color:"#fff",fontWeight:800,fontSize:15}}>{agent.nom}</div>
          <div style={{color:"#A8D8EA",fontSize:11}}>{agent.role==="senior"?"🏆 Senior":"🌱 Junior"} · ORPI Déclic Immo</div>
        </div>
        <button onClick={()=>setShowNotifCenter(true)} style={{background:"rgba(255,255,255,.12)",
          border:"none",color:"#fff",width:44,height:44,borderRadius:10,cursor:"pointer",
          fontSize:20,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",
          position:"relative"}}>
          🔔
          {myPendingTasks.length>0 && (
            <span style={{position:"absolute",top:5,right:5,minWidth:18,height:18,
              borderRadius:9,background:"#E63946",border:"2px solid #1D3557",
              color:"#fff",fontSize:11,fontWeight:900,
              display:"flex",alignItems:"center",justifyContent:"center",
              padding:"0 3px",lineHeight:1}}>
              {myPendingTasks.length}
            </span>
          )}
        </button>
        <button onClick={()=>setShowForm(true)} style={{background:"#E63946",border:"none",color:"#fff",
          padding:"10px 16px",borderRadius:10,fontWeight:800,cursor:"pointer",fontSize:13,
          flexShrink:0,whiteSpace:"nowrap"}}>+ Mandat</button>
        <button onClick={onLogout} style={{background:"rgba(255,255,255,.12)",border:"none",color:"#A8D8EA",
          width:42,height:42,borderRadius:10,cursor:"pointer",fontSize:18,flexShrink:0,
          display:"flex",alignItems:"center",justifyContent:"center"}}>↩</button>
      </div>
      <div style={{padding:"14px 14px",maxWidth:900,margin:"0 auto"}}>
        {/* TABS AGENT */}
        <div style={{display:"flex",gap:4,background:"#F1F5F9",borderRadius:14,padding:4,marginBottom:16}}>
          <button onClick={()=>setAgentTab("mandats")}
            style={{flex:1,padding:"12px",borderRadius:11,border:"none",
              background:agentTab==="mandats"?"#fff":"transparent",
              color:agentTab==="mandats"?"#1D3557":"#94A3B8",
              fontWeight:700,fontSize:14,cursor:"pointer",
              boxShadow:agentTab==="mandats"?"0 1px 4px rgba(0,0,0,.1)":"none"}}>
            📋 Mes mandats
          </button>
          <button onClick={()=>setAgentTab("taches")}
            style={{flex:1,padding:"12px",borderRadius:11,border:"none",position:"relative",
              background:agentTab==="taches"?"#fff":"transparent",
              color:agentTab==="taches"?"#1D3557":"#94A3B8",
              fontWeight:700,fontSize:14,cursor:"pointer",
              boxShadow:agentTab==="taches"?"0 1px 4px rgba(0,0,0,.1)":"none"}}>
            ✅ Mes missions
            {myPendingTasks.length>0 && (
              <span style={{position:"absolute",top:7,right:7,background:"#E63946",color:"#fff",
                borderRadius:20,padding:"1px 7px",fontSize:11,fontWeight:800,lineHeight:1.4}}>
                {myPendingTasks.length}
              </span>
            )}
          </button>
        </div>
        {agentTab==="mandats" && <>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
          <KpiCard label="CA Stock mandats" value={fmt(s.caStock)} color="#8B5CF6" icon="📦"
            sub={`${s.exclusifs} excl · ${s.simples} simples`}/>
          <KpiCard label="CA Signé" value={fmt(s.caSigne)} color="#F59E0B" icon="✍️"
            sub={`${s.compromis} compromis`}/>
          <KpiCard label="CA Encaissable" value={fmt(s.caEnc)} color="#10B981" icon="💰"
            sub="Clauses levées"/>
          <KpiCard label="CA Réalisé" value={fmt(s.caReal)} color="#E63946" icon="🏆"
            sub={`${s.vendus} ventes`}/>
        </div>
        <div>
          <div style={{fontWeight:800,color:"#1D3557",fontSize:16,marginBottom:14}}>
            Mes mandats ({myMandats.length})
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {myMandats.map((m)=>{
              const exp = m.dateExpiration && diffDays(todayStr,m.dateExpiration)<=14 && m.statut==="mandat";
              const sm = STATUT_META[m.statut]||STATUT_META.mandat;
              const tm = TYPE_META[m.typeMandat]||TYPE_META.simple;
              return (
                <div key={m.id} style={{background:"#fff",borderRadius:16,boxShadow:"0 2px 12px #0001",
                  padding:"16px",borderLeft:`4px solid ${sm.color}`}}>
                  <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:10}}>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:5}}>
                        <span style={{fontWeight:900,color:"#1D3557",fontSize:15}}>{m.ref}</span>
                        <span style={{background:tm.bg,color:tm.color,border:`1px solid ${tm.color}44`,
                          padding:"3px 9px",borderRadius:6,fontSize:12,fontWeight:800}}>{tm.label}</span>
                        <Badge statut={m.statut}/>
                      </div>
                      <div style={{fontSize:14,color:"#374151",marginBottom:3,lineHeight:1.3}}>{m.adresse}</div>
                    </div>
                    <div style={{textAlign:"right",flexShrink:0,marginLeft:12}}>
                      <div style={{fontWeight:900,color:"#10B981",fontSize:18}}>{fmt(m.commission)}</div>
                      <div style={{fontSize:12,color:"#9CA3AF",marginTop:2}}>{fmt(m.prix)}</div>
                    </div>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:12}}>
                    <div style={{background:"#F8FAFC",borderRadius:10,padding:"10px 12px"}}>
                      <div style={{fontSize:11,color:"#9CA3AF",marginBottom:2}}>Date mandat</div>
                      <div style={{fontWeight:600,fontSize:13,color:"#1D3557"}}>{fmtDate(m.dateMandat)}</div>
                    </div>
                    <div style={{background:exp?"#FEF2F2":"#F8FAFC",borderRadius:10,padding:"10px 12px"}}>
                      <div style={{fontSize:11,color:"#9CA3AF",marginBottom:2}}>Expiration</div>
                      <div style={{fontWeight:700,fontSize:13,color:exp?"#EF4444":"#1D3557"}}>
                        {exp&&"⚠️ "}{fmtDate(m.dateExpiration)}
                      </div>
                    </div>
                    {m.statut!=="mandat" && <>
                      <div style={{background:"#F8FAFC",borderRadius:10,padding:"10px 12px"}}>
                        <div style={{fontSize:11,color:"#9CA3AF",marginBottom:2}}>Compromis</div>
                        <div style={{fontWeight:600,fontSize:13,color:"#1D3557"}}>{fmtDate(m.dateCompromis)}</div>
                      </div>
                      <div style={{background:m.clausesSuspensivesLevees?"#F0FDF4":"#FFFBEB",borderRadius:10,padding:"10px 12px"}}>
                        <div style={{fontSize:11,color:"#9CA3AF",marginBottom:2}}>CS</div>
                        <div style={{fontWeight:700,fontSize:13,color:m.clausesSuspensivesLevees?"#10B981":"#F59E0B"}}>
                          {m.clausesSuspensivesLevees?"✅ Levées":"⏳ Attente"}
                        </div>
                      </div>
                    </>}
                  </div>
                  <button onClick={()=>{setEditing(m);setShowForm(true);}}
                    style={{width:"100%",background:"#EFF6FF",border:"none",color:"#3B82F6",padding:"12px",
                      borderRadius:12,cursor:"pointer",fontWeight:700,fontSize:14}}>✏️ Modifier ce mandat</button>
                </div>
              );
            })}
          </div>
        </>}

        {/* ── ONGLET MISSIONS ── */}
        {agentTab==="taches" && <AgentTasksView agent={agent} tasks={tasks} setTasks={setTasks}/>}
      </div>
      {showNotifCenter && <NotifCenter mandats={mandats} tasks={tasks} agents={[agent]} user={agent} onClose={()=>setShowNotifCenter(false)}/>}
      {showForm && <MandatForm agents={[agent]} onSave={handleSave} onCancel={()=>{setShowForm(false);setEditing(null);}} initial={editing||{}}/>}
    </div>
  );
}


// ─── PANNEAU TÂCHES MANAGER ───────────────────────────────────────────────────
function TaskManagerPanel({ agents, tasks, setTasks, onClose }) {
  const [titre, setTitre]       = useState("");
  const [detail, setDetail]     = useState("");
  const [priorite, setPriorite] = useState("normale");
  const [cible, setCible]       = useState("tous"); // "tous" | agentId
  const [echeance, setEcheance] = useState("");
  const [sending, setSending]   = useState(false);
  const [sent, setSent]         = useState(false);

  const PRIO = {
    urgente: { label:"🔴 Urgente", color:"#EF4444", bg:"#FEF2F2" },
    haute:   { label:"🟠 Haute",   color:"#F59E0B", bg:"#FFFBEB" },
    normale: { label:"🔵 Normale", color:"#3B82F6", bg:"#EFF6FF" },
  };

  const handleSend = async () => {
    if (!titre.trim()) return;
    setSending(true);
    const agentCibles = cible === "tous" ? agents : agents.filter(a => a.id === Number(cible));
    const newTasks = agentCibles.map(a => ({
      id: Date.now() + a.id,
      titre: titre.trim(),
      detail: detail.trim(),
      priorite,
      agentId: a.id,
      agentNom: a.nom,
      echeance: echeance || null,
      dateCreation: todayStr,
      statut: "en_attente", // en_attente | en_cours | terminee
      luePar: false,
    }));

    setTasks(prev => [...prev, ...newTasks]);

    setSending(false);
    setSent(true);
    setTimeout(() => { setSent(false); setTitre(""); setDetail(""); setEcheance(""); }, 2000);
  };

  const pending = tasks.filter(t => t.statut !== "terminee");
  const done    = tasks.filter(t => t.statut === "terminee");

  return (
    <div style={{position:"fixed",inset:0,background:"#0008",zIndex:200,display:"flex",alignItems:"flex-end"}}>
      <div style={{background:"#fff",borderRadius:"22px 22px 0 0",width:"100%",maxWidth:680,
        margin:"0 auto",maxHeight:"90vh",overflowY:"auto",boxShadow:"0 -8px 40px #0004"}}>
        {/* Handle */}
        <div style={{width:44,height:5,background:"#E2E8F0",borderRadius:3,margin:"14px auto 0"}}/>

        <div style={{padding:"18px 20px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
            <div>
              <div style={{fontWeight:900,color:"#1D3557",fontSize:18}}>📋 Tâches & Missions</div>
              <div style={{fontSize:13,color:"#9CA3AF",marginTop:2}}>Confier une mission aux agents</div>
            </div>
            <button onClick={onClose} style={{width:36,height:36,borderRadius:18,background:"#F1F5F9",
              border:"none",fontSize:18,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>×</button>
          </div>

          {/* ── Formulaire nouvelle tâche ── */}
          <div style={{background:"#F8FAFC",borderRadius:16,padding:"16px",marginBottom:20,
            border:"1px solid #E2E8F0"}}>
            <div style={{fontWeight:800,color:"#1D3557",fontSize:15,marginBottom:14}}>
              ➕ Nouvelle mission
            </div>

            {/* Titre */}
            <div style={{marginBottom:12}}>
              <label style={{fontSize:11,color:"#6B7280",fontWeight:700,textTransform:"uppercase",
                letterSpacing:.8,display:"block",marginBottom:5}}>Titre de la mission *</label>
              <input value={titre} onChange={e=>setTitre(e.target.value)}
                placeholder="Ex: Relancer les vendeurs expirant ce mois..."
                style={{width:"100%",border:"1.5px solid #E5E7EB",borderRadius:12,padding:"12px 14px",
                  fontSize:14,boxSizing:"border-box"}}/>
            </div>

            {/* Détails */}
            <div style={{marginBottom:12}}>
              <label style={{fontSize:11,color:"#6B7280",fontWeight:700,textTransform:"uppercase",
                letterSpacing:.8,display:"block",marginBottom:5}}>Détails / Instructions</label>
              <textarea value={detail} onChange={e=>setDetail(e.target.value)}
                placeholder="Instructions détaillées pour l'agent..."
                rows={3} style={{width:"100%",border:"1.5px solid #E5E7EB",borderRadius:12,
                  padding:"12px 14px",fontSize:14,boxSizing:"border-box",
                  resize:"none",fontFamily:"inherit"}}/>
            </div>

            {/* Priorité + Échéance */}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
              <div>
                <label style={{fontSize:11,color:"#6B7280",fontWeight:700,textTransform:"uppercase",
                  letterSpacing:.8,display:"block",marginBottom:5}}>Priorité</label>
                <div style={{display:"flex",flexDirection:"column",gap:6}}>
                  {Object.entries(PRIO).map(([k,v])=>(
                    <button key={k} onClick={()=>setPriorite(k)}
                      style={{padding:"10px 12px",borderRadius:10,border:`2px solid ${priorite===k?v.color:"#E5E7EB"}`,
                        background:priorite===k?v.bg:"#fff",color:priorite===k?v.color:"#9CA3AF",
                        fontWeight:700,fontSize:13,cursor:"pointer",textAlign:"left"}}>
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label style={{fontSize:11,color:"#6B7280",fontWeight:700,textTransform:"uppercase",
                  letterSpacing:.8,display:"block",marginBottom:5}}>Échéance</label>
                <input type="date" value={echeance} onChange={e=>setEcheance(e.target.value)}
                  style={{width:"100%",border:"1.5px solid #E5E7EB",borderRadius:12,
                    padding:"12px 14px",fontSize:14,boxSizing:"border-box"}}/>
              </div>
            </div>

            {/* Destinataire */}
            <div style={{marginBottom:16}}>
              <label style={{fontSize:11,color:"#6B7280",fontWeight:700,textTransform:"uppercase",
                letterSpacing:.8,display:"block",marginBottom:8}}>Destinataire</label>
              <div style={{display:"flex",flexDirection:"column",gap:7}}>
                {/* Tous */}
                <button onClick={()=>setCible("tous")}
                  style={{padding:"12px 14px",borderRadius:12,
                    border:`2px solid ${cible==="tous"?"#E63946":"#E5E7EB"}`,
                    background:cible==="tous"?"#FEF2F2":"#fff",
                    color:cible==="tous"?"#E63946":"#374151",
                    fontWeight:700,fontSize:14,cursor:"pointer",
                    display:"flex",alignItems:"center",gap:10,textAlign:"left"}}>
                  <span style={{fontSize:20}}>👥</span>
                  <div>
                    <div style={{fontWeight:800}}>Toute l'équipe</div>
                    <div style={{fontSize:11,color:"#9CA3AF",fontWeight:500,marginTop:1}}>
                      Notifier tous les {agents.length} agents
                    </div>
                  </div>
                  {cible==="tous" && <span style={{marginLeft:"auto",fontSize:18}}>✅</span>}
                </button>
                {/* Agents individuels */}
                {agents.map((a,i)=>(
                  <button key={a.id} onClick={()=>setCible(a.id)}
                    style={{padding:"12px 14px",borderRadius:12,
                      border:`2px solid ${cible===a.id?"#E63946":"#E5E7EB"}`,
                      background:cible===a.id?"#FEF2F2":"#fff",
                      color:cible===a.id?"#E63946":"#374151",
                      fontWeight:700,fontSize:14,cursor:"pointer",
                      display:"flex",alignItems:"center",gap:10,textAlign:"left"}}>
                    <div style={{width:36,height:36,borderRadius:18,
                      background:AVATAR_COLORS[i%AVATAR_COLORS.length],
                      display:"flex",alignItems:"center",justifyContent:"center",
                      color:"#fff",fontWeight:900,fontSize:15,flexShrink:0}}>
                      {a.nom.charAt(0)}
                    </div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontWeight:800,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{a.nom}</div>
                      <div style={{fontSize:11,color:"#9CA3AF",fontWeight:500,marginTop:1}}>
                        {a.role==="senior"?"🏆 Senior":"🌱 Junior"}
                      </div>
                    </div>
                    {cible===a.id && <span style={{fontSize:18}}>✅</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Bouton envoyer */}
            <button onClick={handleSend} disabled={!titre.trim()||sending}
              style={{width:"100%",background:sent?"#10B981":titre.trim()?"#E63946":"#D1D5DB",
                border:"none",color:"#fff",padding:"15px",borderRadius:12,fontWeight:900,
                fontSize:15,cursor:titre.trim()?"pointer":"default",
                display:"flex",alignItems:"center",justifyContent:"center",gap:10,
                transition:"background .2s"}}>
              {sending ? "⏳ Envoi en cours..." : sent ? "✅ Mission envoyée !" :
                cible==="tous"
                  ? `🚀 Envoyer à toute l'équipe (${agents.length} agents)`
                  : `📤 Envoyer à ${agents.find(a=>a.id===cible)?.nom||"l'agent"}`}
            </button>
          </div>

          {/* ── Liste tâches en cours ── */}
          {pending.length > 0 && (
            <div style={{marginBottom:16}}>
              <div style={{fontWeight:800,color:"#1D3557",fontSize:15,marginBottom:12}}>
                ⏳ Missions en cours ({pending.length})
              </div>
              {pending.map(t => {
                const p = PRIO[t.priorite]||PRIO.normale;
                const ech = t.echeance ? diffDays(todayStr,t.echeance) : null;
                const late = ech !== null && ech < 0;
                return (
                  <div key={t.id} style={{background:"#fff",borderRadius:14,border:`1px solid ${p.color}44`,
                    padding:"14px",marginBottom:8,borderLeft:`4px solid ${p.color}`}}>
                    <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:10}}>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{display:"flex",alignItems:"center",gap:7,flexWrap:"wrap",marginBottom:5}}>
                          <span style={{background:p.bg,color:p.color,padding:"2px 9px",borderRadius:20,
                            fontSize:11,fontWeight:700}}>{p.label}</span>
                          <span style={{fontWeight:800,color:"#1D3557",fontSize:14}}>{t.titre}</span>
                        </div>
                        {t.detail && <div style={{fontSize:13,color:"#374151",marginBottom:6,lineHeight:1.5}}>{t.detail}</div>}
                        <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
                          <span style={{fontSize:12,color:"#9CA3AF"}}>→ {t.agentNom}</span>
                          {t.echeance && (
                            <span style={{fontSize:12,fontWeight:700,
                              color:late?"#EF4444":ech<=3?"#F59E0B":"#10B981"}}>
                              {late?"⚠️ Dépassé":ech===0?"Aujourd'hui":`J+${ech}`}
                            </span>
                          )}
                          <span style={{fontSize:11,background:
                            t.statut==="en_cours"?"#EFF6FF":t.statut==="terminee"?"#F0FDF4":"#F8FAFC",
                            color:t.statut==="en_cours"?"#3B82F6":t.statut==="terminee"?"#10B981":"#9CA3AF",
                            padding:"2px 8px",borderRadius:20,fontWeight:700}}>
                            {t.statut==="en_cours"?"▶ En cours":t.statut==="terminee"?"✅ Terminée":"⏳ En attente"}
                          </span>
                        </div>
                      </div>
                      <button onClick={()=>setTasks(prev=>prev.filter(x=>x.id!==t.id))}
                        style={{background:"#FEF2F2",border:"none",color:"#EF4444",width:34,height:34,
                          borderRadius:10,cursor:"pointer",fontSize:16,flexShrink:0,
                          display:"flex",alignItems:"center",justifyContent:"center"}}>🗑</button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ── Tâches terminées ── */}
          {done.length > 0 && (
            <div>
              <div style={{fontWeight:800,color:"#9CA3AF",fontSize:14,marginBottom:10}}>
                ✅ Terminées ({done.length})
              </div>
              {done.slice(0,5).map(t=>(
                <div key={t.id} style={{background:"#F0FDF4",borderRadius:12,padding:"12px 14px",
                  marginBottom:7,border:"1px solid #A7F3D0",opacity:.85}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <div>
                      <div style={{fontWeight:700,color:"#065F46",fontSize:14}}>{t.titre}</div>
                      <div style={{fontSize:12,color:"#9CA3AF",marginTop:2}}>{t.agentNom} · {fmtDate(t.dateCreation)}</div>
                    </div>
                    <button onClick={()=>setTasks(prev=>prev.filter(x=>x.id!==t.id))}
                      style={{background:"#D1FAE5",border:"none",color:"#065F46",width:32,height:32,
                        borderRadius:10,cursor:"pointer",fontSize:15,flexShrink:0}}>🗑</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── PANNEAU NOTIFICATION MANAGER ─────────────────────────────────────────────
function NotifManagerPanel({ agents, onClose }) {
  const [msg, setMsg]     = useState("");
  const [cible, setCible] = useState("tous");
  const [type, setType]   = useState("info"); // info | urgent | bravo
  const [sent, setSent]   = useState(false);

  const TYPES = {
    info:   { icon:"📢", label:"Info",    color:"#3B82F6", bg:"#EFF6FF" },
    urgent: { icon:"🚨", label:"Urgent",  color:"#EF4444", bg:"#FEF2F2" },
    bravo:  { icon:"🏆", label:"Bravo !",  color:"#10B981", bg:"#F0FDF4" },
  };

  const handleSend = async () => {
    if (!msg.trim()) return;
    const t = TYPES[type];
    const agentsCibles = cible === "tous" ? agents : agents.filter(a => a.id === Number(cible));
    // Les notifications passent par le système interne (badge + centre de notifs)
    setSent(true);
    setTimeout(() => { setSent(false); setMsg(""); }, 2500);
  };

  return (
    <div style={{position:"fixed",inset:0,background:"#0008",zIndex:200,display:"flex",alignItems:"flex-end"}}>
      <div style={{background:"#fff",borderRadius:"22px 22px 0 0",width:"100%",maxWidth:680,
        margin:"0 auto",maxHeight:"80vh",overflowY:"auto",boxShadow:"0 -8px 40px #0004"}}>
        <div style={{width:44,height:5,background:"#E2E8F0",borderRadius:3,margin:"14px auto 0"}}/>
        <div style={{padding:"18px 20px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
            <div>
              <div style={{fontWeight:900,color:"#1D3557",fontSize:18}}>📣 Notification d'équipe</div>
              <div style={{fontSize:13,color:"#9CA3AF",marginTop:2}}>Envoyer un message push direct</div>
            </div>
            <button onClick={onClose} style={{width:36,height:36,borderRadius:18,background:"#F1F5F9",
              border:"none",fontSize:18,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>×</button>
          </div>

          {/* Type */}
          <div style={{marginBottom:14}}>
            <label style={{fontSize:11,color:"#6B7280",fontWeight:700,textTransform:"uppercase",
              letterSpacing:.8,display:"block",marginBottom:8}}>Type de message</label>
            <div style={{display:"flex",gap:8}}>
              {Object.entries(TYPES).map(([k,v])=>(
                <button key={k} onClick={()=>setType(k)}
                  style={{flex:1,padding:"11px 8px",borderRadius:12,
                    border:`2px solid ${type===k?v.color:"#E5E7EB"}`,
                    background:type===k?v.bg:"#fff",
                    color:type===k?v.color:"#9CA3AF",
                    fontWeight:700,fontSize:13,cursor:"pointer"}}>
                  {v.icon} {v.label}
                </button>
              ))}
            </div>
          </div>

          {/* Message */}
          <div style={{marginBottom:14}}>
            <label style={{fontSize:11,color:"#6B7280",fontWeight:700,textTransform:"uppercase",
              letterSpacing:.8,display:"block",marginBottom:5}}>Message</label>
            <textarea value={msg} onChange={e=>setMsg(e.target.value)}
              placeholder="Votre message à l'équipe..."
              rows={3} style={{width:"100%",border:"1.5px solid #E5E7EB",borderRadius:12,
                padding:"13px 14px",fontSize:14,boxSizing:"border-box",
                resize:"none",fontFamily:"inherit"}}/>
          </div>

          {/* Destinataire */}
          <div style={{marginBottom:20}}>
            <label style={{fontSize:11,color:"#6B7280",fontWeight:700,textTransform:"uppercase",
              letterSpacing:.8,display:"block",marginBottom:8}}>Destinataire</label>
            <select value={cible} onChange={e=>setCible(e.target.value==="tous"?"tous":Number(e.target.value))}
              style={{width:"100%",border:"1.5px solid #E5E7EB",borderRadius:12,
                padding:"13px 14px",fontSize:14,background:"#fff"}}>
              <option value="tous">👥 Toute l'équipe ({agents.length} agents)</option>
              {agents.map(a=>(
                <option key={a.id} value={a.id}>
                  {a.nom} — {a.role==="senior"?"Senior":"Junior"}
                </option>
              ))}
            </select>
          </div>

          <button onClick={handleSend} disabled={!msg.trim()}
            style={{width:"100%",background:sent?"#10B981":msg.trim()?"#E63946":"#D1D5DB",
              border:"none",color:"#fff",padding:"15px",borderRadius:12,fontWeight:900,
              fontSize:15,cursor:msg.trim()?"pointer":"default",
              display:"flex",alignItems:"center",justifyContent:"center",gap:10}}>
            {sent ? "✅ Notification envoyée !" :
              cible==="tous"
                ? `📣 Envoyer à toute l'équipe`
                : `📤 Envoyer à ${agents.find(a=>a.id===cible)?.nom||"l'agent"}`}
          </button>
        </div>
      </div>
    </div>
  );
}


// ─── CENTRE DE NOTIFICATIONS INTERNE ──────────────────────────────────────────
function NotifCenter({ mandats, tasks, agents, user, onClose }) {
  const notifs = [];

  if (user?.role === "manager") {
    // Mandats expirant bientôt
    mandats?.forEach(m => {
      if (m.statut === "mandat" && m.dateExpiration) {
        const d = diffDays(todayStr, m.dateExpiration);
        if (d >= 0 && d <= 14) {
          notifs.push({
            id: "exp-" + m.id,
            icon: "⚠️",
            color: d <= 7 ? "#EF4444" : "#F59E0B",
            bg:   d <= 7 ? "#FEF2F2" : "#FFFBEB",
            titre: `Mandat ${m.ref} expire dans ${d}j`,
            detail: m.adresse,
            urgent: d <= 7,
          });
        }
      }
      // CS bloquées
      if (m.statut === "compromis" && !m.clausesSuspensivesLevees && m.dateCompromis) {
        const d = diffDays(m.dateCompromis, todayStr);
        if (d >= 30) {
          notifs.push({
            id: "cs-" + m.id,
            icon: "🔁",
            color: d >= 45 ? "#EF4444" : "#F59E0B",
            bg:   d >= 45 ? "#FEF2F2" : "#FFFBEB",
            titre: `CS non levées — ${m.ref} (${d}j)`,
            detail: `${agents.find(a=>a.id===m.agentId)?.nom||"?"} · ${m.adresse}`,
            urgent: d >= 45,
          });
        }
      }
    });
    // Tâches en retard
    tasks?.filter(t => t.statut !== "terminee" && t.echeance && diffDays(todayStr, t.echeance) < 0)
      .forEach(t => notifs.push({
        id: "task-" + t.id,
        icon: "📋",
        color: "#EF4444",
        bg: "#FEF2F2",
        titre: `Tâche en retard — ${t.titre}`,
        detail: `→ ${t.agentNom}`,
        urgent: true,
      }));
  } else {
    // Agent : ses tâches en attente
    tasks?.filter(t => t.agentId === user?.id && t.statut !== "terminee")
      .forEach(t => {
        const PRIO = { urgente:"🔴", haute:"🟠", normale:"🔵" };
        const ech = t.echeance ? diffDays(todayStr, t.echeance) : null;
        notifs.push({
          id: "mytask-" + t.id,
          icon: PRIO[t.priorite] || "🔵",
          color: t.priorite==="urgente"?"#EF4444":t.priorite==="haute"?"#F59E0B":"#3B82F6",
          bg: t.priorite==="urgente"?"#FEF2F2":t.priorite==="haute"?"#FFFBEB":"#EFF6FF",
          titre: t.titre,
          detail: ech===null?"":ech<0?"⚠️ Échéance dépassée":ech===0?"À faire aujourd'hui":`Échéance dans ${ech}j`,
          urgent: t.priorite==="urgente"||(ech!==null&&ech<=0),
        });
      });
  }

  // Trier : urgents en premier
  notifs.sort((a,b) => (b.urgent?1:0)-(a.urgent?1:0));

  return (
    <div style={{position:"fixed",inset:0,background:"#0006",zIndex:300,display:"flex",alignItems:"flex-end"}}
      onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:"22px 22px 0 0",
        width:"100%",maxWidth:680,margin:"0 auto",maxHeight:"75vh",overflowY:"auto",
        boxShadow:"0 -8px 40px #0004"}}>
        {/* Handle */}
        <div style={{width:44,height:5,background:"#E2E8F0",borderRadius:3,margin:"14px auto 0"}}/>

        <div style={{padding:"16px 20px 28px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
            <div>
              <div style={{fontWeight:900,color:"#1D3557",fontSize:18}}>
                🔔 Notifications
                {notifs.length > 0 && (
                  <span style={{marginLeft:10,background:"#E63946",color:"#fff",
                    borderRadius:20,padding:"2px 10px",fontSize:13,fontWeight:800}}>
                    {notifs.length}
                  </span>
                )}
              </div>
              <div style={{fontSize:13,color:"#9CA3AF",marginTop:3}}>
                {notifs.length === 0 ? "Tout est à jour ✅" : `${notifs.filter(n=>n.urgent).length} urgente(s)`}
              </div>
            </div>
            <button onClick={onClose} style={{width:38,height:38,borderRadius:19,
              background:"#F1F5F9",border:"none",fontSize:20,cursor:"pointer",
              display:"flex",alignItems:"center",justifyContent:"center"}}>×</button>
          </div>

          {notifs.length === 0 ? (
            <div style={{textAlign:"center",padding:"40px 20px"}}>
              <div style={{fontSize:52,marginBottom:14}}>✅</div>
              <div style={{fontWeight:700,fontSize:16,color:"#374151"}}>Aucune alerte</div>
              <div style={{fontSize:14,color:"#9CA3AF",marginTop:6}}>Tout est sous contrôle</div>
            </div>
          ) : (
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {notifs.map(n => (
                <div key={n.id} style={{background:n.bg,borderRadius:16,padding:"14px 16px",
                  borderLeft:`4px solid ${n.color}`,display:"flex",alignItems:"flex-start",gap:13}}>
                  <span style={{fontSize:22,flexShrink:0,marginTop:1}}>{n.icon}</span>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontWeight:800,color:"#1D3557",fontSize:14,lineHeight:1.3,marginBottom:4}}>
                      {n.titre}
                    </div>
                    {n.detail && (
                      <div style={{fontSize:13,color:"#64748B",lineHeight:1.4}}>{n.detail}</div>
                    )}
                  </div>
                  {n.urgent && (
                    <span style={{background:n.color,color:"#fff",borderRadius:20,
                      padding:"3px 10px",fontSize:11,fontWeight:800,flexShrink:0,alignSelf:"center"}}>
                      Urgent
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════════════════════════
// GESTIONNAIRE DE SAUVEGARDES — Export/Import/Historique
// ═══════════════════════════════════════════════════════════════════════════════
function BackupManager({ mandats, tasks, setMandats, setTasks, onClose }) {
  const [history, setHistory]     = useState([]);
  const [loading, setLoading]     = useState(true);
  const [importing, setImporting] = useState(false);
  const [importMsg, setImportMsg] = useState(null); // {ok, text}
  const [snapshotNow, setSnapshotNow] = useState(false);

  // Charger l'historique au montage
  useEffect(() => {
    async function load() {
      const h = await safeGet(KEYS.history, null, [], true);
      setHistory(h || []);
      setLoading(false);
    }
    load();
  }, []);

  // ── Sauvegarde manuelle immédiate ──────────────────────────────────────────
  const handleSnapshot = async () => {
    setSnapshotNow(true);
    await addToHistory(mandats, tasks);
    const h = await safeGet(KEYS.history, null, [], true);
    setHistory(h || []);
    setSnapshotNow(false);
  };

  // ── Export données complètes (toutes versions incluses) ────────────────────
  const handleExportFull = () => {
    const payload = {
      version:       "orpi_backup_v1",
      exportedAt:    new Date().toISOString(),
      exportedBy:    "Manager ORPI Déclic Immo",
      application:   "TEAM ORPI DECLIC IMMO — Pilotage Commercial",
      // ─ Données en cours ─
      current: {
        mandats,
        tasks,
        stats: {
          totalMandats:   mandats.length,
          totalVendus:    mandats.filter(m=>m.statut==="vendu").length,
          totalCompromis: mandats.filter(m=>m.statut==="compromis").length,
          totalTasks:     tasks.length,
          caRealise:      mandats.filter(m=>m.statut==="vendu").reduce((s,m)=>s+m.commission,0),
          caCompromis:    mandats.filter(m=>m.statut==="compromis").reduce((s,m)=>s+m.commission,0),
        }
      },
      // ─ Historique complet ─
      history,
    };
    const date = new Date().toLocaleDateString("fr-FR").replace(/\//g,"-");
    exportJSON(payload, `orpi_sauvegarde_complete_${date}.json`);
  };

  // ── Export données courantes uniquement ────────────────────────────────────
  const handleExportCurrent = () => {
    const payload = {
      version:    "orpi_backup_v1",
      exportedAt: new Date().toISOString(),
      mandats,
      tasks,
    };
    const date = new Date().toLocaleDateString("fr-FR").replace(/\//g,"-");
    exportJSON(payload, `orpi_mandats_${date}.json`);
  };

  // ── Export un snapshot de l'historique ────────────────────────────────────
  const handleExportSnapshot = (snap) => {
    exportJSON({
      version:    "orpi_backup_v1",
      exportedAt: new Date().toISOString(),
      snapshotDate: snap.ts,
      mandats:    snap.mandats,
      tasks:      snap.tasks,
    }, `orpi_snapshot_${snap.date.replace(/\//g,"-")}_${snap.heure.replace(/:/g,"h")}.json`);
  };

  // ── Import : restaurer depuis un fichier JSON ──────────────────────────────
  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImporting(true);
    setImportMsg(null);
    try {
      const data = await importJSON(file);
      // Accepter les deux formats : direct ou enveloppé
      const mandatsData = data.current?.mandats || data.mandats;
      const tasksData   = data.current?.tasks   || data.tasks;

      if (!validateMandats(mandatsData)) {
        setImportMsg({ok:false, text:"❌ Format de mandats invalide. Vérifiez le fichier."});
        setImporting(false);
        return;
      }
      if (tasksData && !validateTasks(tasksData)) {
        setImportMsg({ok:false, text:"❌ Format de tâches invalide. Vérifiez le fichier."});
        setImporting(false);
        return;
      }
      // Sauvegarder l'état actuel avant d'importer (filet de sécurité)
      await addToHistory(mandats, tasks);
      // Appliquer les données importées
      setMandats(mandatsData);
      if (tasksData) setTasks(tasksData);
      setImportMsg({ok:true, text:`✅ Importé : ${mandatsData.length} mandats${tasksData?", "+tasksData.length+" tâches":""}`});
      // Rafraîchir l'historique
      const h = await safeGet(KEYS.history, null, [], true);
      setHistory(h || []);
    } catch(err) {
      setImportMsg({ok:false, text:"❌ Erreur : " + err.message});
    }
    setImporting(false);
    e.target.value = "";
  };

  // ── Restaurer depuis un snapshot ──────────────────────────────────────────
  const handleRestoreSnapshot = async (snap) => {
    if (!window.confirm(`Restaurer la sauvegarde du ${snap.date} à ${snap.heure} ?

Vos données actuelles seront d'abord sauvegardées dans l'historique.`)) return;
    await addToHistory(mandats, tasks);
    setMandats(snap.mandats);
    if (snap.tasks) setTasks(snap.tasks);
    const h = await safeGet(KEYS.history, null, [], true);
    setHistory(h || []);
    setImportMsg({ok:true, text:`✅ Restauré depuis le ${snap.date} à ${snap.heure}`});
  };

  return (
    <div style={{position:"fixed",inset:0,background:"#0008",zIndex:300,
      display:"flex",alignItems:"flex-end"}}>
      <div onClick={e=>e.stopPropagation()} style={{background:"#fff",
        borderRadius:"22px 22px 0 0",width:"100%",maxWidth:680,margin:"0 auto",
        maxHeight:"92vh",overflowY:"auto",boxShadow:"0 -8px 40px #0004",
        display:"flex",flexDirection:"column"}}>

        {/* Handle */}
        <div style={{width:44,height:5,background:"#E2E8F0",borderRadius:3,
          margin:"14px auto 0",flexShrink:0}}/>

        <div style={{padding:"18px 20px 32px",overflowY:"auto"}}>

          {/* Header */}
          <div style={{display:"flex",justifyContent:"space-between",
            alignItems:"center",marginBottom:20}}>
            <div>
              <div style={{fontWeight:900,color:"#1D3557",fontSize:19}}>💾 Sauvegardes</div>
              <div style={{fontSize:13,color:"#9CA3AF",marginTop:3}}>
                {mandats.length} mandats · {tasks.length} tâches · {history.length} snapshot(s)
              </div>
            </div>
            <button onClick={onClose} style={{width:38,height:38,borderRadius:19,
              background:"#F1F5F9",border:"none",fontSize:20,cursor:"pointer",
              display:"flex",alignItems:"center",justifyContent:"center"}}>×</button>
          </div>

          {/* Message d'import */}
          {importMsg && (
            <div style={{background:importMsg.ok?"#F0FDF4":"#FEF2F2",
              border:`1px solid ${importMsg.ok?"#A7F3D0":"#FECACA"}`,
              borderRadius:12,padding:"12px 16px",marginBottom:16,
              fontSize:14,fontWeight:600,
              color:importMsg.ok?"#065F46":"#DC2626"}}>
              {importMsg.text}
            </div>
          )}

          {/* ─ Snapshot maintenant ─ */}
          <div style={{background:"#1D3557",borderRadius:16,padding:"16px",
            marginBottom:16,display:"flex",alignItems:"center",gap:14}}>
            <span style={{fontSize:28,flexShrink:0}}>📸</span>
            <div style={{flex:1}}>
              <div style={{color:"#fff",fontWeight:800,fontSize:15}}>
                Sauvegarder maintenant
              </div>
              <div style={{color:"rgba(255,255,255,.55)",fontSize:13,marginTop:2}}>
                Crée un snapshot horodaté dans l'historique
              </div>
            </div>
            <button onClick={handleSnapshot} disabled={snapshotNow}
              style={{background:snapshotNow?"#94A3B8":"#E63946",border:"none",
                color:"#fff",padding:"11px 16px",borderRadius:12,fontWeight:800,
                cursor:snapshotNow?"default":"pointer",fontSize:13,flexShrink:0,
                whiteSpace:"nowrap"}}>
              {snapshotNow?"⏳ En cours…":"📸 Snapshot"}
            </button>
          </div>

          {/* ─ Export ─ */}
          <div style={{marginBottom:20}}>
            <div style={{fontWeight:800,color:"#1D3557",fontSize:15,marginBottom:11}}>
              ⬇️ Télécharger
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:9}}>
              <button onClick={handleExportFull}
                style={{width:"100%",background:"#EFF6FF",border:"1.5px solid #BFDBFE",
                  borderRadius:14,padding:"14px 16px",cursor:"pointer",
                  display:"flex",alignItems:"center",gap:13,textAlign:"left"}}>
                <span style={{fontSize:24,flexShrink:0}}>📦</span>
                <div style={{flex:1}}>
                  <div style={{fontWeight:800,color:"#1D4ED8",fontSize:14}}>
                    Sauvegarde complète + historique
                  </div>
                  <div style={{fontSize:12,color:"#60A5FA",marginTop:2}}>
                    Mandats + tâches + les {history.length} derniers snapshots
                  </div>
                </div>
                <span style={{color:"#3B82F6",fontSize:16,flexShrink:0}}>→</span>
              </button>
              <button onClick={handleExportCurrent}
                style={{width:"100%",background:"#F0FDF4",border:"1.5px solid #A7F3D0",
                  borderRadius:14,padding:"14px 16px",cursor:"pointer",
                  display:"flex",alignItems:"center",gap:13,textAlign:"left"}}>
                <span style={{fontSize:24,flexShrink:0}}>📋</span>
                <div style={{flex:1}}>
                  <div style={{fontWeight:800,color:"#065F46",fontSize:14}}>
                    Données actuelles uniquement
                  </div>
                  <div style={{fontSize:12,color:"#34D399",marginTop:2}}>
                    {mandats.length} mandats + {tasks.length} tâches — format léger
                  </div>
                </div>
                <span style={{color:"#10B981",fontSize:16,flexShrink:0}}>→</span>
              </button>
            </div>
          </div>

          {/* ─ Import ─ */}
          <div style={{marginBottom:20}}>
            <div style={{fontWeight:800,color:"#1D3557",fontSize:15,marginBottom:11}}>
              ⬆️ Importer / Restaurer depuis un fichier
            </div>
            <label style={{display:"flex",alignItems:"center",gap:13,
              width:"100%",background:"#FFFBEB",border:"1.5px dashed #FDE68A",
              borderRadius:14,padding:"14px 16px",cursor:"pointer",boxSizing:"border-box"}}>
              <span style={{fontSize:24,flexShrink:0}}>📂</span>
              <div style={{flex:1}}>
                <div style={{fontWeight:800,color:"#92400E",fontSize:14}}>
                  {importing ? "⏳ Import en cours…" : "Choisir un fichier .json"}
                </div>
                <div style={{fontSize:12,color:"#D97706",marginTop:2}}>
                  Compatible avec tous les exports ORPI
                </div>
              </div>
              <input type="file" accept=".json" onChange={handleImport}
                style={{display:"none"}} disabled={importing}/>
            </label>
          </div>

          {/* ─ Historique ─ */}
          <div>
            <div style={{fontWeight:800,color:"#1D3557",fontSize:15,marginBottom:11,
              display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <span>🕐 Historique ({history.length}/30)</span>
              {history.length > 0 && (
                <button onClick={async()=>{
                  if(window.confirm("Vider tout l'historique ?")) {
                    await safeSet(KEYS.history,[],true);
                    setHistory([]);
                  }
                }} style={{background:"none",border:".5px solid #E2E8F0",borderRadius:20,
                  padding:"5px 13px",cursor:"pointer",fontSize:12,color:"#94A3B8",fontWeight:600}}>
                  Vider
                </button>
              )}
            </div>

            {loading ? (
              <div style={{textAlign:"center",padding:"20px",color:"#94A3B8",fontSize:14}}>
                Chargement…
              </div>
            ) : history.length === 0 ? (
              <div style={{background:"#F8FAFC",borderRadius:14,padding:"20px",
                textAlign:"center",color:"#94A3B8"}}>
                <div style={{fontSize:32,marginBottom:8}}>📭</div>
                <div style={{fontSize:14}}>Aucun snapshot enregistré</div>
                <div style={{fontSize:12,marginTop:4}}>Cliquez sur "📸 Snapshot" pour créer le premier</div>
              </div>
            ) : (
              <div style={{display:"flex",flexDirection:"column",gap:9}}>
                {history.map((snap, i) => (
                  <div key={snap.ts} style={{background:"#F8FAFC",borderRadius:14,
                    padding:"13px 15px",border:".5px solid #E2E8F0"}}>
                    <div style={{display:"flex",alignItems:"center",
                      justifyContent:"space-between",marginBottom:8}}>
                      <div>
                        <div style={{fontWeight:800,color:"#1D3557",fontSize:14}}>
                          {i===0?"🟢 ":""}
                          {snap.date} à {snap.heure}
                          {i===0&&<span style={{marginLeft:8,background:"#ECFDF5",
                            color:"#065F46",padding:"1px 8px",borderRadius:20,
                            fontSize:11,fontWeight:700}}>Dernier</span>}
                        </div>
                        <div style={{fontSize:12,color:"#94A3B8",marginTop:3,display:"flex",gap:10,flexWrap:"wrap"}}>
                          <span>📋 {snap.stats?.totalMandats||0} mandats</span>
                          <span>🤝 {snap.stats?.totalCompromis||0} compromis</span>
                          <span>✅ {snap.stats?.totalVendus||0} vendus</span>
                          <span style={{color:"#10B981",fontWeight:700}}>
                            💰 {((snap.stats?.caRealise||0)/1000).toFixed(0)}k€
                          </span>
                        </div>
                      </div>
                    </div>
                    <div style={{display:"flex",gap:8}}>
                      <button onClick={()=>handleRestoreSnapshot(snap)}
                        style={{flex:1,background:"#EFF6FF",border:"none",color:"#3B82F6",
                          padding:"10px",borderRadius:10,cursor:"pointer",
                          fontWeight:700,fontSize:13}}>
                        ↩ Restaurer
                      </button>
                      <button onClick={()=>handleExportSnapshot(snap)}
                        style={{flex:1,background:"#F0FDF4",border:"none",color:"#059669",
                          padding:"10px",borderRadius:10,cursor:"pointer",
                          fontWeight:700,fontSize:13}}>
                        ⬇️ Exporter
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── BACK OFFICE ─────────────────────────────────────────────────────────────
function BackOffice({ mandats, agents, onSave, onDelete, onLogout, tasks, setTasks, setMandats, lastSaved, saveError }) {
  const [tab,setTab]                   = useState("dashboard");
  const [showForm,setShowForm]         = useState(false);
  const [editing,setEditing]           = useState(null);
  const [showTasks,setShowTasks]           = useState(false);
  const [showNotif,setShowNotif]           = useState(false);
  const [showNotifCenter,setShowNotifCenter] = useState(false);
  const [showBackup,setShowBackup]           = useState(false);

  // Calcul du badge manager (alertes urgentes)
  const badgeCount = (() => {
    let n = 0;
    mandats.forEach(m => {
      if (m.statut==="mandat" && m.dateExpiration && diffDays(todayStr,m.dateExpiration)<=7 && diffDays(todayStr,m.dateExpiration)>=0) n++;
      if (m.statut==="compromis" && !m.clausesSuspensivesLevees && m.dateCompromis && diffDays(m.dateCompromis,todayStr)>=45) n++;
    });
    tasks.forEach(t => { if (t.statut!=="terminee" && t.echeance && diffDays(todayStr,t.echeance)<0) n++; });
    return n;
  })();
  const [filterAgent,setFilterAgent]   = useState("");
  const [filterStatut,setFilterStatut] = useState("");
  const [filterType,setFilterType]     = useState("");
  const [period,setPeriod]             = useState("year");
  const [customFrom,setCustomFrom]     = useState("");
  const [customTo,setCustomTo]         = useState("");

  const active    = mandats.filter(m=>m.statut==="mandat");
  const compromis = mandats.filter(m=>m.statut==="compromis");
  const vendus    = mandats.filter(m=>m.statut==="vendu");

  const caStock        = active.reduce((s,m)=>s+m.commission,0);
  const caSigne        = compromis.reduce((s,m)=>s+m.commission,0);
  const caEncaissable  = compromis.filter(m=>m.clausesSuspensivesLevees).reduce((s,m)=>s+m.commission,0);
  const caRealise      = vendus.reduce((s,m)=>s+m.commission,0);

  const lt1m  = active.filter(m=>diffDays(m.dateMandat,todayStr)<=30);
  const lt3m  = active.filter(m=>diffDays(m.dateMandat,todayStr)<=90);
  const lt6m  = active.filter(m=>diffDays(m.dateMandat,todayStr)<=180);
  const gt6m  = active.filter(m=>diffDays(m.dateMandat,todayStr)>180);
  const nbExclusifs = active.filter(m=>m.typeMandat==="exclusif").length;
  const nbSimples   = active.filter(m=>m.typeMandat==="simple").length;
  const upcomingSig = compromis.filter(m=>m.dateSignature).sort((a,b)=>new Date(a.dateSignature)-new Date(b.dateSignature));

  const handleSave = (form) => {
    onSave({...form, id:editing?.id||Date.now(), prix:Number(form.prix), commission:Number(form.commission)});
    setShowForm(false); setEditing(null);
  };

  const filtered = useMemo(()=>mandats.filter(m=>{
    if (filterAgent  && m.agentId!==Number(filterAgent)) return false;
    if (filterStatut && m.statut!==filterStatut) return false;
    if (filterType   && m.typeMandat!==filterType) return false;
    return true;
  }),[mandats,filterAgent,filterStatut,filterType]);

  const TABS_BO = [
    {k:"dashboard", icon:"📊", l:"Dashboard"},
    {k:"mandats",   icon:"📋", l:"Mandats"},
    {k:"compromis", icon:"🤝", l:"Compromis"},
    {k:"classement",icon:"🏆", l:"Classement"},
    {k:"agents",    icon:"👥", l:"Agents"},
    {k:"__tasks__", icon:"📋", l:"Tâches", action:()=>setShowTasks(true)},
  ];

  return (
    <div style={{minHeight:"100vh",background:"#F1F5F9",fontFamily:"'DM Sans',system-ui,sans-serif",
      paddingBottom:72}}>

      {/* ── TOPBAR ── */}
      <div style={{background:"#1D3557",padding:"13px 16px",position:"sticky",top:0,zIndex:20,
        display:"flex",alignItems:"center",gap:12,boxShadow:"0 2px 12px #0003"}}>
        <OrpiLogo size={28}/>
        <div style={{flex:1,minWidth:0}}>
          <div style={{color:"#fff",fontSize:15,fontWeight:800}}>
            {TABS_BO.find(t=>t.k===tab)?.icon} {TABS_BO.find(t=>t.k===tab)?.l}
          </div>
          <div style={{display:"flex",alignItems:"center",gap:5}}>
            {saveError
              ? <span style={{color:"#EF4444",fontSize:11,fontWeight:700}}>⚠️ Erreur sauvegarde</span>
              : lastSaved
                ? <span style={{color:"#A8D8EA",fontSize:11}}>
                    💾 {lastSaved.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})}
                  </span>
                : <span style={{color:"#A8D8EA",fontSize:11}}>Pilotage · Amiens</span>
            }
          </div>
        </div>
        {/* Bouton cloche avec badge */}
        <button onClick={()=>setShowNotifCenter(true)} style={{background:"rgba(255,255,255,.12)",
          border:"none",color:"#fff",width:44,height:44,borderRadius:10,cursor:"pointer",
          fontSize:20,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",
          position:"relative"}} title="Notifications">
          🔔
          {badgeCount > 0 && (
            <span style={{position:"absolute",top:5,right:5,minWidth:18,height:18,
              borderRadius:9,background:"#E63946",border:"2px solid #1D3557",
              color:"#fff",fontSize:11,fontWeight:900,
              display:"flex",alignItems:"center",justifyContent:"center",
              padding:"0 3px",lineHeight:1}}>
              {badgeCount > 99 ? "99+" : badgeCount}
            </span>
          )}
        </button>
        <button onClick={()=>setShowTasks(true)} style={{background:"rgba(255,255,255,.12)",border:"none",
          color:"#fff",width:44,height:44,borderRadius:10,cursor:"pointer",fontSize:20,flexShrink:0,
          display:"flex",alignItems:"center",justifyContent:"center",position:"relative"}}
          title="Tâches & missions">
          📋
          {tasks.filter(t=>t.statut!=="terminee").length>0 && (
            <span style={{position:"absolute",top:5,right:5,minWidth:18,height:18,
              borderRadius:9,background:"#E63946",border:"2px solid #1D3557",
              color:"#fff",fontSize:11,fontWeight:900,
              display:"flex",alignItems:"center",justifyContent:"center",
              padding:"0 3px",lineHeight:1}}>
              {tasks.filter(t=>t.statut!=="terminee").length}
            </span>
          )}
        </button>
        <button onClick={()=>setShowNotif(true)} style={{background:"rgba(255,255,255,.12)",border:"none",
          color:"#fff",width:44,height:44,borderRadius:10,cursor:"pointer",fontSize:20,flexShrink:0,
          display:"flex",alignItems:"center",justifyContent:"center"}}
          title="Notifier l'équipe">📣</button>
        <button onClick={()=>setShowBackup(true)} style={{background:"rgba(255,255,255,.12)",border:"none",
          color:"#fff",width:44,height:44,borderRadius:10,cursor:"pointer",fontSize:20,flexShrink:0,
          display:"flex",alignItems:"center",justifyContent:"center"}}
          title="Sauvegardes">💾</button>
        <button onClick={()=>setShowForm(true)} style={{background:"#E63946",border:"none",color:"#fff",
          padding:"11px 16px",borderRadius:10,fontWeight:800,cursor:"pointer",fontSize:14,
          flexShrink:0,whiteSpace:"nowrap"}}>+ Mandat</button>
        <button onClick={onLogout} style={{background:"rgba(255,255,255,.12)",border:"none",color:"#A8D8EA",
          width:44,height:44,borderRadius:10,cursor:"pointer",fontSize:18,flexShrink:0,
          display:"flex",alignItems:"center",justifyContent:"center"}}>↩</button>
      </div>

      {/* ── CONTENT ── */}
      <div style={{padding:"16px 14px",maxWidth:1400,margin:"0 auto"}}>

        {/* ─── DASHBOARD ─── */}
        {tab==="dashboard" && <>
          <div style={{background:"#fff",borderRadius:14,padding:"14px 14px",marginBottom:14,
boxShadow:"0 1px 6px #0001",display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
            <span style={{fontWeight:700,color:"#1D3557",fontSize:12,letterSpacing:.5}}>📅 Période :</span>
            <PeriodSelector value={period} onChange={setPeriod} customFrom={customFrom} customTo={customTo}
              onCustomFrom={setCustomFrom} onCustomTo={setCustomTo}/>
          </div>



          {/* ─── NOTIFICATION RAPIDE ─── */}
          <div style={{background:"linear-gradient(135deg,#1D3557,#2a4a7a)",borderRadius:16,
            padding:"16px",marginBottom:16,display:"flex",alignItems:"center",gap:14}}>
            <span style={{fontSize:32,flexShrink:0}}>📣</span>
            <div style={{flex:1}}>
              <div style={{color:"#fff",fontWeight:800,fontSize:15}}>Notifier l'équipe</div>
              <div style={{color:"rgba(255,255,255,.55)",fontSize:13,marginTop:2}}>
                Envoyez un message push à tous vos agents
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:8,flexShrink:0}}>
              <button onClick={()=>setShowNotif(true)}
                style={{background:"#E63946",border:"none",color:"#fff",padding:"10px 16px",
                  borderRadius:10,fontWeight:800,cursor:"pointer",fontSize:13,whiteSpace:"nowrap"}}>
                📣 Notifier
              </button>
              <button onClick={()=>setShowTasks(true)}
                style={{background:"rgba(255,255,255,.15)",border:"none",color:"#fff",padding:"10px 16px",
                  borderRadius:10,fontWeight:700,cursor:"pointer",fontSize:13,whiteSpace:"nowrap"}}>
                📋 Tâche
              </button>
            </div>
          </div>

          {/* ─── TÂCHES EN COURS ─── */}
          {tasks.filter(t=>t.statut!=="terminee").length > 0 && (
            <div style={{marginBottom:16}}>
              <div style={{fontWeight:800,color:"#1D3557",fontSize:15,marginBottom:10,
                display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <span>📋 Missions en cours ({tasks.filter(t=>t.statut!=="terminee").length})</span>
                <button onClick={()=>setShowTasks(true)}
                  style={{background:"#EFF6FF",border:"none",color:"#3B82F6",padding:"7px 14px",
                    borderRadius:10,cursor:"pointer",fontWeight:700,fontSize:13}}>
                  Gérer →
                </button>
              </div>
              {tasks.filter(t=>t.statut!=="terminee").slice(0,3).map(t=>{
                const PRIO={urgente:{label:"🔴",color:"#EF4444"},haute:{label:"🟠",color:"#F59E0B"},normale:{label:"🔵",color:"#3B82F6"}};
                const p=PRIO[t.priorite]||PRIO.normale;
                const ech=t.echeance?diffDays(todayStr,t.echeance):null;
                return (
                  <div key={t.id} style={{background:"#fff",borderRadius:14,padding:"13px 15px",
                    marginBottom:8,boxShadow:"0 1px 8px #0001",borderLeft:`4px solid ${p.color}`,
                    display:"flex",alignItems:"center",gap:10}}>
                    <span style={{fontSize:18,flexShrink:0}}>{p.label}</span>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontWeight:700,fontSize:14,color:"#1D3557",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.titre}</div>
                      <div style={{fontSize:12,color:"#9CA3AF",marginTop:2}}>
                        → {t.agentNom}
                        {ech!==null && <span style={{marginLeft:8,fontWeight:700,color:ech<0?"#EF4444":ech<=2?"#F59E0B":"#10B981"}}>
                          {ech<0?"⚠️ Dépassé":ech===0?"Auj.":` J+${ech}`}
                        </span>}
                      </div>
                    </div>
                    <span style={{fontSize:12,fontWeight:700,padding:"3px 9px",borderRadius:20,flexShrink:0,
                      background:t.statut==="en_cours"?"#EFF6FF":"#F8FAFC",
                      color:t.statut==="en_cours"?"#3B82F6":"#9CA3AF"}}>
                      {t.statut==="en_cours"?"▶ En cours":"⏳ Attente"}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pipeline CA */}
          <div style={{marginBottom:10,fontWeight:700,color:"#6B7280",fontSize:12,letterSpacing:.8,textTransform:"uppercase"}}>
            Pipeline des commissions
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr",gap:11,marginBottom:16}}>
            <KpiCard label="CA Stock (mandats)" value={fmt(caStock)} color="#8B5CF6" icon="📦"
              sub={`${nbExclusifs} excl. · ${nbSimples} simples`} trend={+7}/>
            <KpiCard label="CA Signé (compromis)" value={fmt(caSigne)} color="#F59E0B" icon="✍️"
              sub={`${compromis.length} compromis actifs`} trend={+5}/>
            <KpiCard label="CA Encaissable" value={fmt(caEncaissable)} color="#10B981" icon="💰"
              sub="Clauses suspensives levées" trend={+12}/>
            <KpiCard label="CA Réalisé" value={fmt(caRealise)} color="#E63946" icon="🏆"
              sub={`${vendus.length} ventes actées`} trend={+18}/>
          </div>

          {/* KPIs secondaires */}
          <div style={{display:"grid",gridTemplateColumns:"1fr",gap:11,marginBottom:16}}>
            <KpiCard label="Mandats actifs" value={active.length} color="#3B82F6"
              sub={`${lt1m.length} < 1 mois · ${gt6m.length} > 6 mois`}/>
            <KpiCard label="Mandats exclusifs" value={nbExclusifs} color="#E63946"
              sub={`${Math.round(nbExclusifs/(active.length||1)*100)}% du stock`}/>
            <KpiCard label="Sous compromis" value={compromis.length} color="#F59E0B"
              sub={`${upcomingSig.length} signatures planif.`}/>
            <KpiCard label="Taux transformation" value={`${Math.round(vendus.length/Math.max(vendus.length+active.length+compromis.length,1)*100)}%`}
              color="#10B981" trend={+3}/>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"3fr 1fr",gap:16}}>
            {/* Signatures */}
            <div style={{background:"#fff",borderRadius:14,boxShadow:"0 2px 12px #0001",overflow:"hidden"}}>
              <div style={{padding:"14px 20px",borderBottom:"1px solid #F3F4F6",fontWeight:800,color:"#1D3557",fontSize:14}}>
                📅 Signatures prévisionnelles à venir
              </div>
              <div style={{overflowX:"auto"}}>
                <table style={{width:"100%",borderCollapse:"collapse"}}>
                  <thead>
                    <tr style={{background:"#F8FAFC"}}>
                      {["Réf","Type","Adresse","Agent","Commission","CS","Date","J-"].map(h=>(
                        <th key={h} style={{padding:"10px 12px",textAlign:"left",fontSize:10,color:"#9CA3AF",
                          fontWeight:700,letterSpacing:.8,textTransform:"uppercase",borderBottom:"1px solid #F3F4F6"}}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {upcomingSig.map((m,i)=>{
                      const a=agents.find(x=>x.id===m.agentId);
                      const j=diffDays(todayStr,m.dateSignature);
                      return (
                        <tr key={m.id} style={{background:i%2?"#FAFAFA":"#fff"}}>
                          <td style={td}><span style={{fontWeight:800,color:"#1D3557"}}>{m.ref}</span></td>
                          <td style={td}><TypeBadge typeMandat={m.typeMandat}/></td>
                          <td style={{...td,fontSize:11,maxWidth:140}}>{m.adresse}</td>
                          <td style={{...td,fontWeight:600,fontSize:12}}>{a?.nom}</td>
                          <td style={{...td,fontWeight:800,color:"#10B981",fontSize:12}}>{fmt(m.commission)}</td>
                          <td style={td}>{m.clausesSuspensivesLevees?<span>✅</span>:<span style={{color:"#D1D5DB"}}>—</span>}</td>
                          <td style={{...td,fontSize:11}}>{fmtDate(m.dateSignature)}</td>
                          <td style={td}>
                            <span style={{background:j<=30?"#FEF3C7":j<=60?"#EFF6FF":"#F0FDF4",
                              color:j<=30?"#D97706":j<=60?"#3B82F6":"#10B981",
                              padding:"3px 9px",borderRadius:20,fontSize:11,fontWeight:800}}>J-{j}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Ancienneté + type */}
            <div style={{background:"#fff",borderRadius:14,boxShadow:"0 2px 12px #0001",padding:20}}>
              <div style={{fontWeight:800,color:"#1D3557",fontSize:14,marginBottom:16}}>⏱ Ancienneté mandats</div>
              {[
                {label:"< 1 mois", count:lt1m.length, color:"#10B981"},
                {label:"1-3 mois", count:lt3m.length-lt1m.length, color:"#3B82F6"},
                {label:"3-6 mois", count:lt6m.length-lt3m.length, color:"#F59E0B"},
                {label:"> 6 mois", count:gt6m.length, color:"#EF4444"},
              ].map(r=>(
                <div key={r.label} style={{marginBottom:12}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                    <span style={{fontSize:12,color:"#374151",fontWeight:600}}>{r.label}</span>
                    <span style={{fontSize:13,fontWeight:800,color:r.color}}>{r.count}</span>
                  </div>
                  <div style={{height:8,background:"#F3F4F6",borderRadius:4,overflow:"hidden"}}>
                    <div style={{height:"100%",width:`${active.length>0?r.count/active.length*100:0}%`,background:r.color,borderRadius:4}}/>
                  </div>
                </div>
              ))}
              <div style={{borderTop:"1px solid #F3F4F6",paddingTop:14,marginTop:8}}>
                <div style={{fontWeight:700,color:"#1D3557",fontSize:13,marginBottom:10}}>📋 Simple vs Exclusif</div>
                {[{label:"Exclusifs",count:nbExclusifs,color:"#E63946"},{label:"Simples",count:nbSimples,color:"#6B7280"}].map(r=>(
                  <div key={r.label} style={{marginBottom:10}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                      <span style={{fontSize:12,fontWeight:600,color:"#374151"}}>{r.label}</span>
                      <span style={{fontSize:13,fontWeight:800,color:r.color}}>{r.count}</span>
                    </div>
                    <div style={{height:8,background:"#F3F4F6",borderRadius:4,overflow:"hidden"}}>
                      <div style={{height:"100%",width:`${active.length>0?r.count/active.length*100:0}%`,background:r.color,borderRadius:4}}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>}

        {/* ─── MANDATS ─── */}
        {tab==="mandats" && <>
          <div style={{display:"flex",gap:10,marginBottom:16,alignItems:"center",flexWrap:"wrap"}}>
            <select value={filterAgent} onChange={e=>setFilterAgent(e.target.value)}
              style={{border:"1px solid #E5E7EB",borderRadius:10,padding:"11px 13px",fontSize:14}}>
              <option value="">Tous les agents</option>
              {agents.map(a=><option key={a.id} value={a.id}>{a.nom}</option>)}
            </select>
            <select value={filterStatut} onChange={e=>setFilterStatut(e.target.value)}
              style={{border:"1px solid #E5E7EB",borderRadius:10,padding:"11px 13px",fontSize:14}}>
              <option value="">Tous statuts</option>
              <option value="mandat">Mandat</option>
              <option value="compromis">Compromis</option>
              <option value="vendu">Vendu</option>
            </select>
            <select value={filterType} onChange={e=>setFilterType(e.target.value)}
              style={{border:"1px solid #E5E7EB",borderRadius:10,padding:"11px 13px",fontSize:14}}>
              <option value="">Simple & Exclusif</option>
              <option value="exclusif">Exclusif uniquement</option>
              <option value="simple">Simple uniquement</option>
            </select>
            <span style={{color:"#9CA3AF",fontSize:13}}>{filtered.length} résultat(s)</span>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {filtered.map((m)=>{
              const a = agents.find(x=>x.id===m.agentId);
              const exp = m.dateExpiration && diffDays(todayStr,m.dateExpiration)<=14 && m.statut==="mandat";
              const sm = STATUT_META[m.statut]||STATUT_META.mandat;
              const tm = TYPE_META[m.typeMandat]||TYPE_META.simple;
              return (
                <div key={m.id} style={{background:"#fff",borderRadius:16,boxShadow:"0 2px 12px #0001",
                  padding:"16px",borderLeft:`4px solid ${sm.color}`}}>
                  <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:10}}>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:5}}>
                        <span style={{fontWeight:900,color:"#1D3557",fontSize:15}}>{m.ref}</span>
                        <span style={{background:tm.bg,color:tm.color,border:`1px solid ${tm.color}44`,
                          padding:"3px 9px",borderRadius:6,fontSize:12,fontWeight:800}}>{tm.label}</span>
                        <Badge statut={m.statut}/>
                      </div>
                      <div style={{fontSize:14,color:"#374151",marginBottom:3,lineHeight:1.3}}>{m.adresse}</div>
                      <div style={{fontSize:13,color:"#9CA3AF",display:"flex",gap:8,flexWrap:"wrap"}}>
                        <span>{a?.nom||"—"}</span>
                        <span style={{background:a?.role==="senior"?"#FEF3C7":"#EFF6FF",
                          color:a?.role==="senior"?"#D97706":"#3B82F6",
                          padding:"1px 7px",borderRadius:20,fontSize:11,fontWeight:700}}>
                          {a?.role==="senior"?"🏆 Senior":"🌱 Junior"}
                        </span>
                      </div>
                    </div>
                    <div style={{textAlign:"right",flexShrink:0,marginLeft:12}}>
                      <div style={{fontWeight:900,color:"#10B981",fontSize:18}}>{fmt(m.commission)}</div>
                      <div style={{fontSize:12,color:"#9CA3AF",marginTop:2}}>{fmt(m.prix)}</div>
                    </div>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:10}}>
                    <div style={{background:"#F8FAFC",borderRadius:10,padding:"10px 12px"}}>
                      <div style={{fontSize:11,color:"#9CA3AF",marginBottom:2}}>Date mandat</div>
                      <div style={{fontWeight:600,fontSize:13,color:"#1D3557"}}>{fmtDate(m.dateMandat)}</div>
                    </div>
                    <div style={{background:exp?"#FEF2F2":"#F8FAFC",borderRadius:10,padding:"10px 12px"}}>
                      <div style={{fontSize:11,color:"#9CA3AF",marginBottom:2}}>Expiration</div>
                      <div style={{fontWeight:700,fontSize:13,color:exp?"#EF4444":"#1D3557"}}>
                        {exp&&"⚠️ "}{fmtDate(m.dateExpiration)}
                      </div>
                    </div>
                    {m.statut!=="mandat" && <>
                      <div style={{background:"#F8FAFC",borderRadius:10,padding:"10px 12px"}}>
                        <div style={{fontSize:11,color:"#9CA3AF",marginBottom:2}}>Compromis</div>
                        <div style={{fontWeight:600,fontSize:13,color:"#1D3557"}}>{fmtDate(m.dateCompromis)}</div>
                      </div>
                      <div style={{background:m.clausesSuspensivesLevees?"#F0FDF4":"#FFFBEB",borderRadius:10,padding:"10px 12px"}}>
                        <div style={{fontSize:11,color:"#9CA3AF",marginBottom:2}}>CS</div>
                        <div style={{fontWeight:700,fontSize:13,color:m.clausesSuspensivesLevees?"#10B981":"#F59E0B"}}>
                          {m.clausesSuspensivesLevees?"✅ Levées":"⏳ Attente"}
                        </div>
                      </div>
                    </>}
                  </div>
                  <div style={{display:"flex",gap:8}}>
                    <button onClick={()=>{setEditing(m);setShowForm(true);}}
                      style={{flex:1,background:"#EFF6FF",border:"none",color:"#3B82F6",padding:"11px",
                        borderRadius:11,cursor:"pointer",fontWeight:700,fontSize:14}}>✏️ Modifier</button>
                    <button onClick={()=>onDelete(m.id)}
                      style={{background:"#FEF2F2",border:"none",color:"#EF4444",padding:"11px 16px",
                        borderRadius:11,cursor:"pointer",fontWeight:700,fontSize:14}}>🗑</button>
                  </div>
                </div>
              );
            })}
          </div>
        </>}

        {/* ─── COMPROMIS ─── */}
        {tab==="compromis" && <>
          <div style={{display:"grid",gridTemplateColumns:"1fr",gap:11,marginBottom:16}}>
            <KpiCard label="CA total signé" value={fmt(caSigne)} color="#F59E0B" icon="✍️"
              sub={`${compromis.length} compromis actifs`}/>
            <KpiCard label="CA encaissable" value={fmt(caEncaissable)} color="#10B981" icon="💰"
              sub="Clauses suspensives levées"/>
            <KpiCard label="CA en attente CS" value={fmt(caSigne-caEncaissable)} color="#9CA3AF" icon="⏳"
              sub="CS non encore levées"/>
          </div>
          <div style={{borderRadius:14,overflow:"hidden"}}>
            <div style={{fontWeight:800,color:"#1D3557",fontSize:15,marginBottom:14}}>
              🤝 Suivi des compromis ({compromis.length})
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {compromis.map((m)=>{
                const a = agents.find(x=>x.id===m.agentId);
                const daysToSig = m.dateSignature ? diffDays(todayStr,m.dateSignature) : null;
                const sigColor = daysToSig===null?"#9CA3AF":daysToSig<0?"#EF4444":daysToSig<30?"#F59E0B":"#10B981";
                return (
                  <div key={m.id} style={{background:"#fff",borderRadius:16,boxShadow:"0 2px 12px #0001",
                    padding:"16px",borderLeft:`4px solid ${m.clausesSuspensivesLevees?"#10B981":"#F59E0B"}`}}>
                    <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:12}}>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:5}}>
                          <span style={{fontWeight:900,color:"#1D3557",fontSize:15}}>{m.ref}</span>
                          <Badge statut={m.statut}/>
                          <TypeBadge typeMandat={m.typeMandat}/>
                        </div>
                        <div style={{fontSize:14,color:"#374151",marginBottom:3}}>{m.adresse}</div>
                        <div style={{fontSize:13,color:"#9CA3AF"}}>{a?.nom||"—"} · {a?.role==="senior"?"🏆 Senior":"🌱 Junior"}</div>
                      </div>
                      <div style={{textAlign:"right",flexShrink:0,marginLeft:12}}>
                        <div style={{fontWeight:900,color:"#10B981",fontSize:18}}>{fmt(m.commission)}</div>
                        <button onClick={()=>{setEditing(m);setShowForm(true);}}
                          style={{background:"#EFF6FF",border:"none",color:"#3B82F6",padding:"9px 14px",
                            borderRadius:10,cursor:"pointer",fontWeight:700,fontSize:13,marginTop:8,
                            display:"block",width:"100%"}}>✏️ Modifier</button>
                      </div>
                    </div>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
                      <div style={{background:"#F8FAFC",borderRadius:10,padding:"10px 12px",textAlign:"center"}}>
                        <div style={{fontSize:11,color:"#9CA3AF",marginBottom:3}}>Compromis</div>
                        <div style={{fontWeight:700,fontSize:12,color:"#1D3557"}}>{fmtDate(m.dateCompromis)}</div>
                      </div>
                      <div style={{background:"#F8FAFC",borderRadius:10,padding:"10px 12px",textAlign:"center"}}>
                        <div style={{fontSize:11,color:"#9CA3AF",marginBottom:3}}>Signature</div>
                        <div style={{fontWeight:700,fontSize:13,color:sigColor}}>
                          {daysToSig!==null?(daysToSig<0?"⚠️ Dépassé":daysToSig===0?"Auj.":"J+"+daysToSig):"—"}
                        </div>
                      </div>
                      <div style={{background:m.clausesSuspensivesLevees?"#F0FDF4":"#FFFBEB",borderRadius:10,padding:"10px 12px",textAlign:"center"}}>
                        <div style={{fontSize:11,color:"#9CA3AF",marginBottom:3}}>CS</div>
                        <div style={{fontWeight:700,fontSize:13,color:m.clausesSuspensivesLevees?"#10B981":"#F59E0B"}}>
                          {m.clausesSuspensivesLevees?"✅ Levées":"⏳ Attente"}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>}

        {/* ─── CLASSEMENT ─── */}
        {tab==="classement" && <>
          <div style={{background:"#fff",borderRadius:14,padding:"14px 14px",marginBottom:14,
boxShadow:"0 1px 6px #0001",display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
            <span style={{fontWeight:700,color:"#1D3557",fontSize:12,letterSpacing:.5}}>📅 Période :</span>
            <PeriodSelector value={period} onChange={setPeriod} customFrom={customFrom} customTo={customTo}
              onCustomFrom={setCustomFrom} onCustomTo={setCustomTo}/>
          </div>
          <ClassementAgents mandats={mandats} agents={agents} period={period} customFrom={customFrom} customTo={customTo}/>
        </>}

        {/* ─── AGENTS ─── */}
        {tab==="agents" && <>
          <div style={{display:"grid",gridTemplateColumns:"1fr",gap:13,marginBottom:20}}>
            <KpiCard label="Agents seniors" value={agents.filter(a=>a.role==="senior").length} color="#F59E0B"/>
            <KpiCard label="Agents juniors"  value={agents.filter(a=>a.role==="junior").length}  color="#3B82F6"/>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {agents.map((a,i)=>{
              const myM=mandats.filter(m=>m.agentId===a.id);
              const act=myM.filter(m=>m.statut==="mandat");
              const com=myM.filter(m=>m.statut==="compromis");
              const ven=myM.filter(m=>m.statut==="vendu");
              const caReal=ven.reduce((s,m)=>s+m.commission,0);
              const caSign=com.reduce((s,m)=>s+m.commission,0);
              const caEnc=com.filter(m=>m.clausesSuspensivesLevees).reduce((s,m)=>s+m.commission,0);
              const caStk=act.reduce((s,m)=>s+m.commission,0);
              const col=AVATAR_COLORS[i%AVATAR_COLORS.length];
              return (
                <div key={a.id} style={{background:"#fff",borderRadius:16,boxShadow:"0 2px 12px #0001",
                  padding:"16px",borderLeft:`4px solid ${col}`}}>
                  <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
                    <div style={{width:48,height:48,borderRadius:24,background:col,flexShrink:0,
                      display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:900,fontSize:20}}>
                      {a.nom.charAt(0)}
                    </div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontWeight:800,fontSize:16,color:"#1D3557"}}>{a.nom}</div>
                      <div style={{fontSize:13,color:"#9CA3AF",marginTop:2}}>{a.email}</div>
                      <span style={{fontSize:12,fontWeight:800,padding:"2px 9px",borderRadius:20,marginTop:4,display:"inline-block",
                        background:a.role==="senior"?"#FEF3C7":"#EFF6FF",color:a.role==="senior"?"#D97706":"#3B82F6"}}>
                        {a.role==="senior"?"🏆 Senior":"🌱 Junior"}
                      </span>
                    </div>
                    <div style={{textAlign:"right",flexShrink:0}}>
                      <div style={{fontWeight:900,fontSize:18,color:"#1D3557"}}>{fmt(caReal)}</div>
                      <div style={{fontSize:11,color:"#9CA3AF",marginTop:2}}>CA réalisé</div>
                    </div>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:8,marginBottom:8}}>
                    <div style={{background:"#F8FAFC",borderRadius:10,padding:"10px 12px"}}>
                      <div style={{fontSize:11,color:"#9CA3AF",marginBottom:2}}>Mandats actifs</div>
                      <div style={{fontWeight:700,fontSize:14,color:"#3B82F6"}}>
                        {act.length} <span style={{fontSize:12,color:"#E63946"}}>({act.filter(m=>m.typeMandat==="exclusif").length} excl.)</span>
                      </div>
                    </div>
                    <div style={{background:"#F8FAFC",borderRadius:10,padding:"10px 12px"}}>
                      <div style={{fontSize:11,color:"#9CA3AF",marginBottom:2}}>Compromis / Vendus</div>
                      <div style={{fontWeight:700,fontSize:14,color:"#F59E0B"}}>
                        {com.length} <span style={{fontSize:12,color:"#10B981"}}>/ {ven.length}</span>
                      </div>
                    </div>
                    <div style={{background:"#F8FAFC",borderRadius:10,padding:"10px 12px"}}>
                      <div style={{fontSize:11,color:"#9CA3AF",marginBottom:2}}>CA Signé</div>
                      <div style={{fontWeight:700,fontSize:13,color:"#F59E0B"}}>{fmt(caSign)}</div>
                    </div>
                    <div style={{background:"#F0FDF4",borderRadius:10,padding:"10px 12px"}}>
                      <div style={{fontSize:11,color:"#9CA3AF",marginBottom:2}}>Encaissable</div>
                      <div style={{fontWeight:700,fontSize:13,color:"#059669"}}>{fmt(caEnc)}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>}
      </div>
      {showForm && <MandatForm agents={agents} onSave={handleSave} onCancel={()=>{setShowForm(false);setEditing(null);}} initial={editing||{}}/>}
      {showNotifCenter && <NotifCenter mandats={mandats} tasks={tasks} agents={agents} user={{role:"manager"}} onClose={()=>setShowNotifCenter(false)}/>}
      {showBackup && <BackupManager mandats={mandats} tasks={tasks} setMandats={setMandats} setTasks={setTasks} onClose={()=>setShowBackup(false)}/>}
      {showTasks && <TaskManagerPanel agents={agents} tasks={tasks} setTasks={setTasks} onClose={()=>setShowTasks(false)}/>}
      {showNotif && <NotifManagerPanel agents={agents} onClose={()=>setShowNotif(false)}/>}

      {/* BOTTOM NAV */}
      <div style={{position:"fixed",bottom:0,left:0,right:0,height:68,background:"#fff",
        borderTop:"1px solid #E2E8F0",display:"flex",alignItems:"center",zIndex:20,
        boxShadow:"0 -4px 20px #0001"}}>
        {TABS_BO.map(({k,icon,l,action})=>(
          <button key={k} onClick={()=>action?action():setTab(k)} style={{flex:1,height:"100%",display:"flex",
            flexDirection:"column",alignItems:"center",justifyContent:"center",gap:4,
            border:"none",background:"transparent",cursor:"pointer",position:"relative"}}>
            <span style={{fontSize:22,lineHeight:1}}>{icon}</span>
            <span style={{fontSize:11,fontWeight:tab===k?800:500,
              color:tab===k?"#E63946":"#94A3B8",lineHeight:1}}>{l}</span>
            {tab===k && <span style={{position:"absolute",bottom:0,width:28,height:3,
              background:"#E63946",borderRadius:"3px 3px 0 0"}}/>}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── LOGIN ────────────────────────────────────────────────────────────────────
const USERS = [
  { id:0, nom:"Gérant", role:"manager", email:"gerant@orpi-amiens.fr", password:"manager" },
  ...AGENTS.map(a=>({...a, password:a.nom.split(" ")[1].toLowerCase()})),
];


// ═══════════════════════════════════════════════════════════════════════════════
// SYSTÈME DE STOCKAGE ROBUSTE — avec validation, historique et export JSON
// ═══════════════════════════════════════════════════════════════════════════════

const KEYS = {
  mandats:  "orpi_mandats_v1",
  tasks:    "orpi_tasks_v1",
  history:  "orpi_history_v1",   // historique des 30 dernières sauvegardes
  meta:     "orpi_meta_v1",       // métadonnées (dates, compteurs)
};

// ── Validation des données ────────────────────────────────────────────────────
function validateMandats(data) {
  if (!Array.isArray(data)) return false;
  return data.every(m =>
    m && typeof m === "object" &&
    typeof m.id === "number" &&
    typeof m.ref === "string" &&
    typeof m.adresse === "string" &&
    typeof m.prix === "number" &&
    typeof m.commission === "number" &&
    ["mandat","compromis","vendu"].includes(m.statut)
  );
}

function validateTasks(data) {
  if (!Array.isArray(data)) return false;
  return data.every(t =>
    t && typeof t === "object" &&
    typeof t.id === "number" &&
    typeof t.titre === "string" &&
    ["en_attente","en_cours","terminee"].includes(t.statut)
  );
}

// ── Sauvegarde sécurisée avec try/catch explicite ─────────────────────────────
async function safeSet(key, value, shared = true) {
  try {
    const json = JSON.stringify(value);
    // Vérification taille (~4MB max pour être safe)
    if (json.length > 3_500_000) {
      console.error(`[Storage] ${key} trop volumineux (${json.length} chars)`);
      return false;
    }
    await window.storage.set(key, json, shared);
    return true;
  } catch(e) {
    console.error(`[Storage] Erreur sauvegarde ${key}:`, e);
    return false;
  }
}

// ── Lecture sécurisée avec validation ─────────────────────────────────────────
async function safeGet(key, validator = null, fallback = null, shared = true) {
  try {
    const result = await window.storage.get(key, shared);
    if (!result || !result.value) return fallback;
    const parsed = JSON.parse(result.value);
    if (validator && !validator(parsed)) {
      console.warn(`[Storage] Données invalides pour ${key}, fallback utilisé`);
      return fallback;
    }
    return parsed;
  } catch(e) {
    console.error(`[Storage] Erreur lecture ${key}:`, e);
    return fallback;
  }
}

// ── Historique des sauvegardes (30 snapshots max) ─────────────────────────────
async function addToHistory(mandats, tasks) {
  try {
    const existing = await safeGet(KEYS.history, null, [], true) || [];
    const snapshot = {
      ts:      new Date().toISOString(),
      date:    new Date().toLocaleDateString("fr-FR", {day:"2-digit",month:"2-digit",year:"numeric"}),
      heure:   new Date().toLocaleTimeString("fr-FR", {hour:"2-digit",minute:"2-digit"}),
      mandats: mandats || [],
      tasks:   tasks   || [],
      stats: {
        totalMandats:   (mandats||[]).length,
        totalVendus:    (mandats||[]).filter(m=>m.statut==="vendu").length,
        totalCompromis: (mandats||[]).filter(m=>m.statut==="compromis").length,
        totalTasks:     (tasks||[]).length,
        caRealise:      (mandats||[]).filter(m=>m.statut==="vendu").reduce((s,m)=>s+m.commission,0),
      }
    };
    // Garder les 30 derniers snapshots
    const updated = [snapshot, ...existing].slice(0, 30);
    await safeSet(KEYS.history, updated, true);
  } catch(e) {
    console.error("[History] Erreur:", e);
  }
}

// ── Export JSON téléchargeable ─────────────────────────────────────────────────
function exportJSON(data, filename) {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], {type: "application/json"});
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href     = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// ── Import JSON (réintégration) ───────────────────────────────────────────────
function importJSON(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => {
      try { resolve(JSON.parse(e.target.result)); }
      catch { reject(new Error("Fichier JSON invalide")); }
    };
    reader.onerror = () => reject(new Error("Erreur lecture fichier"));
    reader.readAsText(file);
  });
}

// ── Hook mandats robuste ───────────────────────────────────────────────────────
function usePersistedMandats() {
  const [mandats, setMandatsState]   = useState(null);
  const [storageReady, setReady]     = useState(false);
  const [lastSaved, setLastSaved]    = useState(null);
  const [saveError, setSaveError]    = useState(false);

  useEffect(() => {
    async function load() {
      const data = await safeGet(KEYS.mandats, validateMandats, null, true);
      setMandatsState(data !== null ? data : initialMandats);
      if (data === null) {
        // Première utilisation : sauvegarder les données de démo
        await safeSet(KEYS.mandats, initialMandats, true);
      }
      setReady(true);
    }
    load();
  }, []);

  const setMandats = useCallback((updater) => {
    setMandatsState(prev => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      // Sauvegarde principale (non bloquante)
      safeSet(KEYS.mandats, next, true)
        .then(ok => {
          if (ok) {
            setLastSaved(new Date());
            setSaveError(false);
          } else {
            setSaveError(true);
          }
        });
      return next;
    });
  }, []);

  return { mandats, setMandats, storageReady, lastSaved, saveError };
}

// ── Hook tâches robuste ────────────────────────────────────────────────────────
function usePersistedTasks() {
  const [tasks, setTasksState] = useState([]);

  useEffect(() => {
    async function load() {
      const data = await safeGet(KEYS.tasks, validateTasks, [], true);
      setTasksState(data);
    }
    load();
  }, []);

  const setTasks = useCallback((updater) => {
    setTasksState(prev => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      safeSet(KEYS.tasks, next, true).catch(() => {});
      return next;
    });
  }, []);

  return { tasks, setTasks };
}

export default function App() {
  const [user,setUser]   = useState(null);

  const [login,setLogin] = useState("");
  const [pwd,setPwd]     = useState("");
  const [err,setErr]     = useState("");
  const { mandats, setMandats, storageReady, lastSaved, saveError } = usePersistedMandats();
  const { tasks, setTasks } = usePersistedTasks();



  const handleLogin = () => {
    const u = USERS.find(u=>u.email===login&&u.password===pwd);
    if (u) { setUser(u); setErr(""); } else setErr("Identifiants incorrects");
  };
  const handleSave = (form) => setMandats(prev => {
    const ex = prev.find(m=>m.id===form.id);
    return ex ? prev.map(m=>m.id===form.id?form:m) : [...prev,form];
  });
  const handleDelete = (id) => setMandats(prev => prev.filter(m=>m.id!==id));

  // ── Snapshot automatique à la connexion (si > 4h depuis le dernier) ─────────
  useEffect(() => {
    if (!mandats || !user) return;
    (async () => {
      try {
        const meta = await safeGet(KEYS.meta, null, {}, true) || {};
        const lastSnap = meta.lastAutoSnapshot ? new Date(meta.lastAutoSnapshot) : null;
        const hoursElapsed = lastSnap ? (new Date() - lastSnap) / 3600000 : 999;
        if (hoursElapsed >= 4) {
          await addToHistory(mandats, tasks);
          await safeSet(KEYS.meta, {...meta, lastAutoSnapshot: new Date().toISOString()}, true);
          console.log("[AutoSnapshot] Sauvegarde automatique effectuée");
        }
      } catch(e) { console.warn("[AutoSnapshot] Erreur:", e); }
    })();
  }, [user]); // Déclenché une seule fois à la connexion

  // ── Badge PWA : nombre d'alertes sur l'icône de l'app ────────────────────────
  useEffect(() => {
    if (!user) return;
    let count = 0;
    if (user.role === "manager") {
      if (mandats) {
        mandats.forEach(m => {
          if (m.statut === "mandat" && m.dateExpiration) {
            const d = diffDays(todayStr, m.dateExpiration);
            if (d >= 0 && d <= 7) count++;
          }
          if (m.statut === "compromis" && !m.clausesSuspensivesLevees && m.dateCompromis) {
            if (diffDays(m.dateCompromis, todayStr) >= 45) count++;
          }
        });
      }
      if (tasks) tasks.forEach(t => {
        if (t.statut !== "terminee" && t.echeance && diffDays(todayStr, t.echeance) < 0) count++;
      });
    } else {
      if (tasks) count = tasks.filter(t => t.agentId === user.id && t.statut === "en_attente").length;
    }
    updateAppBadge(count);
  }, [mandats, tasks, user]);


  // Écran de chargement
  if (!storageReady || mandats === null) return (
    <div style={{minHeight:"100vh",background:"#1D3557",display:"flex",alignItems:"center",
      justifyContent:"center",flexDirection:"column",gap:20,fontFamily:"'DM Sans',system-ui,sans-serif"}}>
      <svg width="100" height="52" viewBox="0 0 80 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="80" height="40" rx="6" fill="#E63946"/>
        <text x="6" y="27" fontFamily="Arial Black,sans-serif" fontSize="18" fontWeight="900" fill="white" letterSpacing="1">ORPI</text>
        <polygon points="60,6 74,16 74,8 78,8 78,16 80,16 80,18 58,18" fill="white" opacity="0.9"/>
        <rect x="62" y="18" width="16" height="14" fill="white" opacity="0.9"/>
        <rect x="67" y="22" width="6" height="10" fill="#E63946"/>
      </svg>
      <div style={{color:"#A8D8EA",fontSize:15,fontWeight:600,letterSpacing:1}}>Chargement des données…</div>
      <div style={{width:180,height:4,background:"#ffffff22",borderRadius:2,overflow:"hidden"}}>
        <div style={{height:"100%",background:"#E63946",borderRadius:2,
          animation:"loadbar 1.2s ease-in-out infinite",width:"60%"}}/>
      </div>
      <style>{`@keyframes loadbar{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}`}</style>
    </div>
  );

  if (!user) return (
    <div style={{minHeight:"100vh",background:"linear-gradient(140deg,#1D3557 55%,#E63946 100%)",
      display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'DM Sans',system-ui,sans-serif"}}>
      <div style={{background:"#fff",borderRadius:22,padding:46,width:"min(420px, 94vw)",boxShadow:"0 40px 100px #0005"}}>
        <div style={{textAlign:"center",marginBottom:30}}>
          <div style={{display:"flex",justifyContent:"center",marginBottom:16}}>
            <div style={{display:"flex",alignItems:"center",gap:14}}>
              <svg width="80" height="42" viewBox="0 0 80 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="0" y="0" width="80" height="40" rx="6" fill="#E63946"/>
                <text x="6" y="27" fontFamily="Arial Black,sans-serif" fontSize="18" fontWeight="900" fill="white" letterSpacing="1">ORPI</text>
                <polygon points="60,6 74,16 74,8 78,8 78,16 80,16 80,18 58,18" fill="white" opacity="0.9"/>
                <rect x="62" y="18" width="16" height="14" fill="white" opacity="0.9"/>
                <rect x="67" y="22" width="6" height="10" fill="#E63946"/>
              </svg>
              <div style={{textAlign:"left"}}>
                <div style={{fontWeight:900,fontSize:20,letterSpacing:2,color:"#E63946",fontFamily:"Arial Black,sans-serif"}}>DÉCLIC</div>
                <div style={{fontWeight:700,fontSize:12,letterSpacing:3,color:"#9CA3AF"}}>IMMO</div>
              </div>
            </div>
          </div>
          <div style={{color:"#1D3557",fontWeight:800,fontSize:17}}>Pilotage Commercial</div>
          <div style={{color:"#9CA3AF",fontSize:12,marginTop:4}}>Amiens · Accès sécurisé</div>
        </div>
        <div style={{marginBottom:13}}>
          <label style={{fontSize:11,color:"#6B7280",fontWeight:700,textTransform:"uppercase",letterSpacing:1}}>Email</label>
          <input value={login} onChange={e=>setLogin(e.target.value)} type="email" placeholder="votre@email.fr"
            style={{width:"100%",border:"1.5px solid #E5E7EB",borderRadius:10,padding:"13px 14px",
fontSize:15,marginTop:5,boxSizing:"border-box"}}/>
        </div>
        <div style={{marginBottom:10}}>
          <label style={{fontSize:11,color:"#6B7280",fontWeight:700,textTransform:"uppercase",letterSpacing:1}}>Mot de passe</label>
          <input value={pwd} onChange={e=>setPwd(e.target.value)} type="password"
            onKeyDown={e=>e.key==="Enter"&&handleLogin()}
            style={{width:"100%",border:"1.5px solid #E5E7EB",borderRadius:10,padding:"13px 14px",
fontSize:15,marginTop:5,boxSizing:"border-box"}}/>
        </div>
        {err && <div style={{color:"#EF4444",fontSize:13,marginBottom:8,fontWeight:700}}>{err}</div>}
        <button onClick={handleLogin} style={{width:"100%",background:"#E63946",border:"none",
          color:"#fff",padding:15,borderRadius:12,fontWeight:900,fontSize:16,cursor:"pointer",marginTop:10,
          boxShadow:"0 4px 16px #E6394640"}}>
          Connexion →
        </button>
        <div style={{marginTop:22,padding:14,background:"#F8FAFC",borderRadius:10,fontSize:12,color:"#6B7280",lineHeight:2}}>
          <div style={{fontWeight:800,marginBottom:4,color:"#374151"}}>Comptes démo :</div>
          <div>🔑 <b>Gérant :</b> gerant@orpi-amiens.fr / manager</div>
          <div>🔑 <b>Senior :</b> s.martin@orpi-amiens.fr / martin</div>
          <div>🔑 <b>Junior :</b> t.dupont@orpi-amiens.fr / dupont</div>
        </div>
        <div style={{marginTop:14,display:"flex",alignItems:"center",justifyContent:"center",gap:6,
          background:"#F0FDF4",borderRadius:8,padding:"8px 14px"}}>
          <span style={{fontSize:15}}>💾</span>
          <span style={{fontSize:12,color:"#059669",fontWeight:700}}>Données sauvegardées automatiquement</span>
        </div>
      </div>
    </div>
  );

  if (user.role==="manager")
    return <BackOffice mandats={mandats} agents={AGENTS} onSave={handleSave} onDelete={handleDelete} onLogout={()=>setUser(null)} tasks={tasks} setTasks={setTasks} setMandats={setMandats} lastSaved={lastSaved} saveError={saveError}/>;
  return <AgentView agent={user} mandats={mandats} onSave={handleSave} onLogout={()=>setUser(null)} tasks={tasks} setTasks={setTasks}/>;
}

// ─── Note: données sauvegardées via window.storage (partagé entre sessions) ──
