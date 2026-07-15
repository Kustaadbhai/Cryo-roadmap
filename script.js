(function(){
function __init(){
/* ============================================================
   CRYO OPERATIONS ROADMAP — data model (both views read this)
   ============================================================ */
const PHASES = [
  {id:"P0", win:"Day 1–2", name:"Onboarding", m:"M0", mname:"Engagement Live", extra:false, done:true, active:false,
   h:"Get every dependency out of the way.",
   p:"We confirm access to your booking system, calendar, phone line, ad accounts and lead sources, send the intake, and run a 45-minute kickoff to lock your North Star metric — usually consult conversion or program revenue. Invisible work, but skipping it costs days later.",
   we:["Send the pre-audit intake packet","Run the 45-min kickoff call","Assign your Fractional Ops Director","Stand up your engagement in our command center"],
   you:["Complete the intake (~10 min)","Grant access to current systems","Name your single point of contact","Attend the kickoff call"]},

  {id:"P1", win:"Week 1", name:"Operational Audit", m:"M1", mname:"Operations Map Delivered", extra:false, done:true, active:false,
   h:"Map every leak. Score every Pillar.",
   p:"We audit all 5 Pillars end-to-end — lead capture, consult conversion, program fulfillment, retention, and your data layer — score each on the Operational RSI scale, quantify every leak in dollars-per-month, and lock the install sequence.",
   we:["Audit all 5 Operational Pillars","Score each Pillar on RSI (0–100)","Quantify each leak in $/month","Sequence the install by Vector"],
   you:["Make your point of contact available for ~2–3 short async threads","Attend the 60-min Audit Delivery Call"]},

  {id:"P2", win:"Week 2", name:"Engine Build", m:"M2", mname:"Engine Live", extra:false, done:false, active:true,
   h:"Build the engine. You carry none of it.",
   p:"The heaviest build week. We deploy fixes by Vector in the locked sequence — the 5-minute speed-to-lead engine and the consult-conversion system first — stress-test against your real historical inquiries, and QA every workflow before it goes live.",
   we:["Deploy Speed + Consistency plays first","Wire lead capture, consult booking, deposits, reminders","Stress-test against historical inquiry data","QA every workflow, trigger and handoff"],
   you:["Stay available for 3–4 quick approvals","Review client-facing copy before it ships","Forward new inquiries normally"]},

  {id:"P2.5", win:"Week 2–3", name:"First Consult Converted", m:"M2.5", mname:"First Consult Converted on the New Engine", extra:true, done:false, active:false,
   h:"The first proof the engine works.",
   p:"The first concrete win — a lead that comes in through the new speed-to-lead system, books a consult, and closes into a booked program. Small, early, and real. This is the moment the engagement stops being a promise and becomes a number on your board.",
   we:["Surface and log the first converted consult","Report it in the Weekly Brief immediately"],
   you:["Read it. Smile. Keep staying out of the engine."]},

  {id:"P3", win:"Week 3", name:"Operational Takeover", m:"M3", mname:"Operational Sovereignty", extra:false, done:false, active:false,
   h:"Our team takes the wheel.",
   p:"The week the owner trap ends. Our Fractional Ops Director assumes day-to-day ownership, monitors every workflow live, and handles edge cases before they reach you. Retention, review, and reactivation engines begin producing.",
   we:["Assume day-to-day operational ownership","Monitor live; intervene on edge cases","Launch retention + reactivation engines","Issue Weekly Operations Brief #1"],
   you:["Stop logging in — seriously","Read the first Weekly Brief (10 min)","Flag only the high-context client situations"]},

  {id:"P4", win:"Week 4", name:"Optimization", m:"M4", mname:"Recovery Quantified", extra:false, done:false, active:false,
   h:"Compound the wins. Prove the recovery.",
   p:"We re-score every Pillar against the Week-1 baseline, quantify the Admin Tax recovered in real dollars and hours, surface the second wave of leaks, and sequence the phased rollout for Month 2 onward.",
   we:["Re-score RSI against baseline","Quantify Admin Tax recovered","Surface second-tier leaks","Sequence the Compounding Plays roadmap"],
   you:["Attend the 60-min 30-Day Review","Decide on continuation terms"]},

  {id:"P5", win:"Month 2+", name:"Managed Ops + Phased Rollout", m:"M5", mname:"Ongoing", extra:false, done:false, active:false,
   h:"Full engine, rolled out over time.",
   p:"Capture & Consult Conversion are live; now the rest phases in — Program & Financing (M5.1), Retention & Membership (M5.2), and the full Practice Intelligence dashboard (M5.3). We run everything daily, issue the Weekly Brief, and run a Monthly Strategic Review.",
   we:["Run the engine end-to-end daily","Roll out remaining Pillars (M5.1–M5.3)","Hunt new leaks as you grow","Weekly Brief + Monthly Strategic Review"],
   you:["Read the Weekly Brief (10 min/wk)","Attend the Monthly Strategic Review","Stay out unless you choose to enter"]}
];

const PILLARS = [
  {id:"P1", name:"Lead Capture & Speed-to-Consult", sub:"Demand Capture & Response",
   desc:"Web forms, missed-call text-back, after-hours & weekend inquiries, IG/FB DMs — every lead engaged in under 5 minutes, before it goes cold or books elsewhere.",
   vectors:["v1","v2"], rsi:32},
  {id:"P2", name:"Consultation Conversion", sub:"The core revenue event",
   desc:"Consult booking, deposit capture, automated pre-consult prep (photos, intake, what-to-expect), no-show recovery, and the consult-to-plan close that turns a visit into a booked program.",
   vectors:["v1","v2"], rsi:38},
  {id:"P3", name:"Program & Package Fulfillment", sub:"Conversion Infrastructure",
   desc:"Multi-session program scheduling, financing presentation (CareCredit/Cherry), package & series tracking, adherence nudges, and rebooking the next session before they leave.",
   vectors:["v2","v3"], rsi:40},
  {id:"P4", name:"Retention & Reactivation", sub:"Lifecycle & Retention",
   desc:"Post-program follow-up, maintenance & membership conversion, lapsed-client reactivation, before/after milestone check-ins, and review + referral engines. Where the LTV compounds.",
   vectors:["v3","v2"], rsi:35},
  {id:"P5", name:"Practice Intelligence", sub:"Visibility & Decision Intelligence",
   desc:"Consult conversion %, speed-to-lead, no-show %, program completion %, revenue per consult, financing attach, and lifetime value — the live command center you read instead of logging in.",
   vectors:["v4"], rsi:52}
];

/* leak values grounded in 2026 med-spa / body-contouring benchmarks */
const LEAKS = [
  {name:"Consults that don't convert (two-thirds walk out to \"think about it\")", pillar:"P2 · Consultation Conversion", vec:"v2", cost:12800, hi:true},
  {name:"Slow lead response — leads booked elsewhere (5-min = 21× conversion)", pillar:"P1 · Speed-to-Consult", vec:"v1", cost:7400, hi:true},
  {name:"No-shows on high-ticket consults & sessions", pillar:"P2 · Consultation Conversion", vec:"v3", cost:4300, hi:false},
  {name:"Financing never presented — average ticket capped", pillar:"P3 · Program & Fulfillment", vec:"v2", cost:5100, hi:false},
  {name:"Clients who finish a program and are never re-engaged", pillar:"P4 · Retention & Reactivation", vec:"v3", cost:6200, hi:true},
  {name:"5-star results earned but reviews never requested", pillar:"P4 · Retention & Reactivation", vec:"v2", cost:1600, hi:false},
  {name:"No daily visibility into consult conversion or LTV", pillar:"P5 · Practice Intelligence", vec:"v4", cost:1300, hi:false}
];

const BRIEFS = [
  {date:"Week 3 · Mon", h:"Operational sovereignty established", n:"Our team now owns day-to-day operations. The engine runs unattended. Reactivation campaign launched to past clients who completed a program but never returned for maintenance.",
   stats:[["Consults booked","+9"],["Avg response","38s"],["Hours back","17h"]]},
  {date:"Week 2 · Fri", h:"First consult converted on the new engine (M2.5)", n:"A weekend Instagram DM was answered in under 4 minutes by the speed-to-lead engine, booked a consult Monday, and closed into a 12-session program. First revenue the engine earned on its own.",
   stats:[["Program value","$3,400"],["Response","3m 51s"]]},
  {date:"Week 2 · Mon", h:"Engine live on priority Pillars (M2)", n:"Speed-to-lead + consult conversion deployed and QA'd. Every new inquiry — web, missed call, DM — now engaged in under 5 minutes with automated pre-consult prep.",
   stats:[["Workflows live","16"],["Pillars wired","2 of 5"]]}
];

const GLOSSARY = [
  ["Operational Pillar","One of the 5 operational areas every cryo/aesthetics practice runs on — Capture, Consult Conversion, Program Fulfillment, Retention, Practice Intelligence."],
  ["Automation Vector","One of 4 fix categories for every leak — Speed (V1), Consistency (V2), Recovery (V3), Visibility (V4)."],
  ["Operational RSI","A 0–100 strength score per Pillar. Below 30 = Critical Leak Zone · 31–69 = Friction Zone · 70+ = Optimized."],
  ["Operational Health Index","The composite score across all 5 Pillars — the single headline number on your Operations Map."],
  ["Admin Tax","The monthly dollar cost of owner/front-desk hours spent on revenue-protecting admin instead of clients."],
  ["Leak Ledger","The audit deliverable: every leak found, ranked by $/month, mapped to its Pillar and Vector."],
  ["Operations Map","Your one-page command document — RSI scorecard, Leak Ledger, ROI projection, install sequence."],
  ["Speed-to-Lead","Minutes from a new inquiry arriving to first human-quality response. Under 5 minutes converts at up to 21× a 30-minute response."],
  ["Consult-to-Treatment Close","The % of consultations that convert into a booked program. Most practices sit at 40–55%; strong ones hit 75–85%."],
  ["Deposit-Based Consult","A small refundable deposit that filters casual browsers and cuts consult no-shows to the 10–15% range."],
  ["Program / Series","A multi-session treatment plan (e.g. a cryo slimming or body-contouring package) sold as a whole, not one-off sessions."],
  ["Series Completion / Adherence","The % of clients who finish all sessions in their program — directly tied to results, reviews, and rebooking."],
  ["Financing Attach Rate","The % of programs sold with financing (CareCredit / Cherry / PatientFi). Offering it lifts average ticket 15–30%."],
  ["Average Ticket","The average revenue per client transaction — first-visit values commonly run $380–$820."],
  ["Lifetime Value (LTV)","Total revenue a retained client generates — roughly $1,600–$2,100/yr, $5,000+ over three years before referrals."],
  ["Maintenance Phase","Ongoing sessions or membership after a client completes their initial program — the retention revenue layer."],
  ["Reactivation Loop","An automated sequence that re-engages past clients who lapsed after finishing a program."],
  ["Body Mapping / Thermal Imaging","The diagnostic assessment used at consult to set baseline and make the treatment plan concrete and measurable."],
  ["HIPAA-Compliant Messaging","Client communication on BAA-covered tooling — required wherever PHI or medical weight loss is involved."],
  ["Weekly Operations Brief","Your standing weekly scorecard: consults booked, speed-to-lead, conversion %, retention activity, RSI delta."]
];

const VLABEL = {v1:"V1 Speed",v2:"V2 Consist.",v3:"V3 Recovery",v4:"V4 Visibility"};

/* ============================================================ RENDER ============================================================ */
const $ = s=>document.querySelector(s);
const fmt = n=>"$"+n.toLocaleString();
function zoneOf(s){ if(s<30)return["z-crit","Critical Leak Zone","var(--red)"]; if(s<70)return["z-fric","Friction Zone","var(--amber)"]; return["z-opt","Optimized Zone","var(--signal-deep)"]; }

function renderPhases(){
  $("#phaserail").innerHTML = PHASES.map((p,i)=>`
    <div class="phase ${p.done?'done':''} ${p.active?'active-phase':''}" data-i="${i}">
      <div class="node"></div>
      <div class="when">
        <div class="win">${p.win}</div>
        <div class="ph">${p.name}</div>
        <button class="phase-toggle admin-only" data-toggle="${i}">${p.done?'✓ done':'mark done'}</button>
      </div>
      <div class="body">
        <h3>${p.h} <span class="mstone ${p.extra?'extra':''}">${p.m} · ${p.mname}</span></h3>
        <p>${p.p}</p>
        <div class="ownrow">
          <div class="col"><b>We do</b><ul>${p.we.map(x=>`<li>${x}</li>`).join("")}</ul></div>
          <div class="col"><b>You do</b><ul>${p.you.map(x=>`<li>${x}</li>`).join("")}</ul></div>
        </div>
      </div>
    </div>`).join("");

  const strip = PHASES.filter(p=>!p.extra);
  $("#progressStrip").innerHTML = strip.map(p=>{
    const cls = p.done?'done':(p.active?'now':'');
    return `<div class="pstep ${cls}"><div class="pi">${p.id}</div><div class="pn">${p.name}</div><div class="pm">${p.m} ${p.done?'✓':''}</div></div>`;
  }).join("");

  document.querySelectorAll('[data-toggle]').forEach(b=>{
    b.onclick = e=>{ e.stopPropagation(); const i=+b.dataset.toggle; PHASES[i].done=!PHASES[i].done; if(PHASES[i].done)PHASES[i].active=false; renderPhases(); };
  });
}

function renderPillars(){
  $("#pillarGrid").innerHTML = PILLARS.map(p=>`
    <div class="pillar">
      <div class="pid">${p.id}</div>
      <h3>${p.name}</h3>
      <div class="sub">${p.sub}</div>
      <p>${p.desc}</p>
      <div class="vtags">${p.vectors.map(v=>`<span class="vtag ${v}">${VLABEL[v]}</span>`).join("")}</div>
    </div>`).join("");
}

function colorFor(s){ return zoneOf(s)[2]; }

function renderRSI(){
  $("#rsiGrid").innerHTML = PILLARS.map(p=>{
    const z=zoneOf(p.rsi);
    return `<div class="gauge">
      <div class="gh"><span class="nm">${p.name}</span><span class="sc" style="color:${z[2]}">${p.rsi}</span></div>
      <div class="bar"><i style="width:${p.rsi}%;background:${z[2]}"></i></div>
      <div class="zone ${z[0]}"><span class="zdot"></span>${z[1]}</div>
    </div>`;
  }).join("");

  const ohi = Math.round(PILLARS.reduce((a,p)=>a+p.rsi,0)/PILLARS.length);
  $("#ohi").textContent = ohi;
  $("#ohi").style.color = colorFor(ohi);

  $("#rsiEditors").innerHTML = PILLARS.map((p,i)=>`
    <div class="rsi-editrow">
      <label>${p.id} · ${p.name}</label>
      <input type="range" min="0" max="100" value="${p.rsi}" data-rsi="${i}">
      <span class="val" data-val="${i}">${p.rsi}</span>
    </div>`).join("");
  document.querySelectorAll('[data-rsi]').forEach(r=>{
    r.oninput = ()=>{ const i=+r.dataset.rsi; PILLARS[i].rsi=+r.value; document.querySelector(`[data-val="${i}"]`).textContent=r.value; renderRSI(); };
  });
}

function renderLedger(){
  const total = LEAKS.reduce((a,l)=>a+l.cost,0);
  $("#ledgerTable").innerHTML = `
    <thead><tr><th>Leak identified</th><th>Vector</th><th style="text-align:right">$ / month</th></tr></thead>
    <tbody>
      ${LEAKS.map(l=>`<tr>
        <td><span class="leakname">${l.name}</span><span class="pillchip">${l.pillar}</span></td>
        <td><span class="vtag ${l.vec}">${VLABEL[l.vec]}</span></td>
        <td class="cost ${l.hi?'hi':''}" style="text-align:right">${fmt(l.cost)}</td>
      </tr>`).join("")}
    </tbody>
    <tfoot>
      <tr><td>Total estimated monthly leak</td><td></td><td class="cost" style="text-align:right">${fmt(total)}</td></tr>
      <tr><td style="color:var(--muted);font-weight:600">Annualized</td><td></td><td class="cost" style="text-align:right;color:var(--red)">${fmt(total*12)}</td></tr>
    </tfoot>`;
}

function renderBriefs(){
  $("#briefFeed").innerHTML = BRIEFS.map(b=>`
    <div class="brief">
      <div class="bdate">${b.date}</div>
      <div class="bbody">
        <h4>${b.h}</h4>
        <p>${b.n}</p>
        ${b.stats?`<div class="briefstats">${b.stats.map(s=>`<span class="bs">${s[0]}: <b>${s[1]}</b></span>`).join("")}</div>`:""}
      </div>
    </div>`).join("");
}

function renderGlossary(){
  $("#glossList").innerHTML = GLOSSARY.map(g=>`<dt>${g[0]}</dt><dd>${g[1]}</dd>`).join("");
}

/* ============================================================ NAV + VIEW SWITCH ============================================================ */
function showPage(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.dataset.page===id));
  document.querySelectorAll('.navlink').forEach(n=>n.classList.toggle('active',n.dataset.page===id));
  window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('.navlink').forEach(n=> n.onclick=()=>showPage(n.dataset.page));
document.querySelectorAll('[data-jump]').forEach(a=> a.onclick=e=>{e.preventDefault();showPage(a.dataset.jump);});

$("#viewswitch").addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b)return;
  document.querySelectorAll('#viewswitch button').forEach(x=>x.classList.remove('active'));
  b.classList.add('active');
  document.body.classList.toggle('admin', b.dataset.view==='admin');
  document.body.classList.toggle('client', b.dataset.view==='client');
});

/* ============================================================ INTAKE ============================================================ */
document.querySelectorAll('.chk input').forEach(c=>{ c.onchange=()=>c.closest('.chk').classList.toggle('on',c.checked); });

function collectIntake(){
  const f=$("#intakeForm"); const data={};
  f.querySelectorAll('input[name],select[name],textarea[name]').forEach(el=>{ if(el.type!=='checkbox') data[el.name]=el.value; });
  ['services','sources'].forEach(grp=>{
    data[grp]=[...document.querySelectorAll(`[data-check="${grp}"] input:checked`)].map(x=>x.value).join(", ");
  });
  return data;
}

if($("#briefAdd")){
  $("#briefAdd").onclick=()=>{
    const h=$("#briefH").value.trim(), d=$("#briefD").value.trim()||"New", n=$("#briefN").value.trim();
    if(!h){return;}
    BRIEFS.unshift({date:d,h:h,n:n,stats:null});
    $("#briefH").value=$("#briefD").value=$("#briefN").value="";
    renderBriefs();
  };
}

$("#intakeSubmit").onclick=()=>{ collectIntake(); $("#intakeMsg").textContent = "Intake captured ✓  — this would post to your command center and trigger M0."; };
$("#intakeDownload").onclick=()=>{
  const d=collectIntake();
  let out="GHL SUCCESS PATH — CRYO PRACTICE INTAKE\n=========================================\n\n";
  Object.entries(d).forEach(([k,v])=>{ if(v) out+= k.replace(/^b_/,'[Pass B] ').replace(/_/g,' ')+": "+v+"\n"; });
  const blob=new Blob([out],{type:"text/plain"});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download="cryo-practice-intake.txt"; a.click();
};

/* init */
renderPhases(); renderPillars(); renderRSI(); renderLedger(); renderBriefs(); renderGlossary();
}
if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', __init); } else { __init(); }
})();
