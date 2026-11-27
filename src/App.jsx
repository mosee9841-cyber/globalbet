import React, { useMemo, useState } from "react";
import { Activity, ArrowDownToLine, ArrowUpFromLine, BadgeCheck, Bell, ChevronRight, CircleUserRound, Clock3, Goal, Menu, Search, ShieldCheck, Trophy, Wallet, X } from "lucide-react";

const matches = [
  { league:"ENGLISH PREMIER LEAGUE", time:"Today · 20:00", home:"Arsenal", away:"Chelsea", h:"1.86", d:"3.60", a:"4.20", initials:["ARS","CHE"], live:false },
  { league:"UEFA CHAMPIONS LEAGUE", time:"Today · 21:00", home:"Real Madrid", away:"Manchester City", h:"2.55", d:"3.40", a:"2.62", initials:["RMA","MCI"], live:false },
  { league:"SERIE A", time:"Today · 21:45", home:"Inter", away:"Juventus", h:"2.10", d:"3.10", a:"3.55", initials:["INT","JUV"], live:false },
  { league:"LA LIGA", time:"Tomorrow · 19:30", home:"Barcelona", away:"Atletico Madrid", h:"1.92", d:"3.50", a:"3.80", initials:["BAR","ATM"], live:false },
];
const sports = ["All sports","Football","Basketball","Tennis","Rugby"];

function App(){
  const [tab,setTab]=useState("All sports");
  const [selected,setSelected]=useState(null);
  const [slip,setSlip]=useState([]);
  const [stake,setStake]=useState("100");
  const [modal,setModal]=useState("");
  const [verified,setVerified]=useState(false);
  const [kyc,setKyc]=useState({fullName:"",email:"",phone:"",idType:"National ID"});
  const [notice,setNotice]=useState("");
  const [mobileMenu,setMobileMenu]=useState(false);
  const balance=0;
  const bonus=0;
  const potential=useMemo(()=>slip.length ? (Number(stake||0)*slip.reduce((v,s)=>v*Number(s.odds),1)).toFixed(2):"0.00",[slip,stake]);
  function addPick(match,market,odds){
    const id=match.home+market;
    setSlip(old=>old.some(x=>x.id===id)?old.filter(x=>x.id!==id):[...old,{id,match:match.home+" vs "+match.away,market,odds}]);
    setSelected(id);
  }
  function submitKyc(e){e.preventDefault();setNotice("Verification request saved in this demo. Connect a secure, compliant KYC provider before collecting identity documents.");}
  function deposit(){setNotice("Demo only: no payment has been taken and no wallet has been credited. A licensed payment provider and server-side payment verification are required.");setModal("");}
  function requestWithdrawal(){if(!verified){setModal("verify");return;}setNotice("Withdrawal requests are disabled in this demo until a licensed operator and secure payment backend are configured.");setModal("");}
  return <div className="app-shell">
    <header className="topbar">
      <button className="icon-btn mobile-only" onClick={()=>setMobileMenu(!mobileMenu)} aria-label="Menu"><Menu size={20}/></button>
      <a className="brand" href="#"><span className="brand-mark"><Goal size={22}/></span><span>GLOBAL<span className="brand-accent">BET</span><small>THE GAME STARTS HERE</small></span></a>
      <nav className={mobileMenu?"nav open":"nav"}><a className="active" href="#matches">Sports</a><a href="#matches">Live scores</a><a href="#promos">Promotions</a><a href="#responsible">Responsible play</a></nav>
      <div className="top-actions"><button className="login-btn" onClick={()=>setModal("account")}><CircleUserRound size={17}/> Log in</button><button className="join-btn" onClick={()=>setModal("account")}>Join now</button></div>
    </header>
    <main>
      <section className="hero">
        <div className="hero-copy"><div className="eyebrow"><span className="pulse"/> YOUR SPORTS. YOUR MOMENT.</div><h1>MAKE EVERY<br/><em>MOMENT</em> COUNT.</h1><p>Your match-day destination. Follow the action, explore fixtures and stay close to every game.</p><a className="hero-cta" href="#matches">Explore matches <ChevronRight size={17}/></a></div>
        <div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-ball">⚽</div><div className="floating-score"><span>LIVE MATCH CENTRE</span><strong>90<span>′</span></strong><small>THE ACTION NEVER STOPS</small></div></div>
        <div className="hero-stats"><div><strong>24/7</strong><span>SPORTS HUB</span></div><div><strong>LIVE</strong><span>MATCH UPDATES</span></div><div><strong>ONE</strong><span>GLOBAL COMMUNITY</span></div></div>
      </section>
      <section className="content-grid" id="matches">
        <div className="main-column">
          <div className="section-heading"><div><div className="eyebrow muted">THE ACTION</div><h2>Match centre</h2></div><button className="text-link">View fixtures <ChevronRight size={16}/></button></div>
          <div className="sport-tabs">{sports.map(s=><button key={s} className={tab===s?"sport-tab active":"sport-tab"} onClick={()=>setTab(s)}>{s}</button>)}</div>
          <div className="match-list">{matches.map((m,i)=><article className="match-card" key={m.home}>
            <div className="match-meta"><span>{m.league}</span><span><Clock3 size={13}/>{m.time}</span></div>
            <div className="match-body"><div className="team"><div className="team-badge">{m.initials[0]}</div><strong>{m.home}</strong></div><div className="versus">VS</div><div className="team away"><div className="team-badge">{m.initials[1]}</div><strong>{m.away}</strong></div></div>
            <div className="odds-row">{[["1",m.h],["X",m.d],["2",m.a]].map(([market,odds])=><button key={market} className={slip.some(x=>x.id===m.home+market)?"odd selected":"odd"} onClick={()=>addPick(m,market,odds)}><small>{market}</small><strong>{odds}</strong></button>)}</div>
          </article>)}</div>
          <div className="demo-note"><ShieldCheck size={17}/><span>Displayed fixtures and odds are illustrative demo data, not live markets. No real bets can be placed.</span></div>
        </div>
        <aside className="side-column">
          <div className="wallet-card"><div className="wallet-top"><span><Wallet size={17}/> MY WALLET</span><span className="secure"><ShieldCheck size={13}/> SECURE</span></div><div className="wallet-label">Available balance</div><div className="wallet-balance">KES {balance.toLocaleString("en-KE",{minimumFractionDigits:2})}</div><div className="wallet-sub">Bonus balance <strong>KES {bonus.toFixed(2)}</strong></div><div className="wallet-actions"><button onClick={()=>setModal("deposit")}><ArrowDownToLine size={16}/> Deposit</button><button className="withdraw" onClick={requestWithdrawal}><ArrowUpFromLine size={16}/> Withdraw</button></div><p className="wallet-foot">Demo wallet · No real funds</p></div>
          <div className="verify-card"><div className="verify-icon"><BadgeCheck size={22}/></div><div><h3>{verified?"Identity submitted":"Verify your account"}</h3><p>{verified?"Your demo profile is marked as submitted.":"Identity verification is required before any withdrawal can be enabled."}</p></div><button onClick={()=>setModal("verify")}>{verified?"View status":"Start verification"} <ChevronRight size={16}/></button></div>
          <div className="slip-card"><div className="slip-heading"><h3>Bet slip</h3><span>{slip.length}</span></div>{slip.length===0?<div className="empty-slip"><Trophy size={27}/><strong>Your slip is waiting</strong><p>Select an illustrative price to add a pick.</p></div>:<><div className="slip-picks">{slip.map(p=><div className="pick" key={p.id}><div><strong>{p.match}</strong><small>Selection: {p.market}</small></div><b>{p.odds}</b><button onClick={()=>setSlip(s=>s.filter(x=>x.id!==p.id))}><X size={14}/></button></div>)}</div><label className="field-label">Demo stake (KES)</label><input className="stake-input" value={stake} onChange={e=>setStake(e.target.value.replace(/[^0-9.]/g,""))} inputMode="decimal"/><div className="potential"><span>Illustrative return</span><strong>KES {potential}</strong></div><button className="place-btn" onClick={()=>setNotice("Bet placement is disabled. This is a visual demo with no wagering.")}>Place bet · Demo only</button></>}</div>
        </aside>
      </section>
      <section className="promo" id="promos"><div><div className="eyebrow">A LITTLE EXTRA</div><h2>Welcome bonus</h2><p>Illustrative promotion: 10% bonus on eligible deposits of KES 100 or KES 500 and above.</p><small>Bonus rules, wagering requirements, limits and eligibility must be approved and published before launch.</small></div><div className="bonus-stamp"><strong>10%</strong><span>WELCOME<br/>BONUS*</span></div></section>
      <section className="responsible" id="responsible"><ShieldCheck size={22}/><div><strong>Play responsibly. Stay in control.</strong><p>GlobalBet is currently a non-wagering prototype. Any real-money service must be licensed, age-restricted and compliant with applicable Kenyan requirements before launch.</p></div><a href="#matches">Learn more <ChevronRight size={15}/></a></section>
    </main>
    <footer><a className="brand footer-brand" href="#"><span className="brand-mark"><Goal size={20}/></span><span>GLOBAL<span className="brand-accent">BET</span></span></a><span>© 2026 GlobalBet · Prototype experience</span><span>18+ · Play responsibly</span></footer>
    {notice&&<div className="toast" role="status"><ShieldCheck size={18}/><span>{notice}</span><button onClick={()=>setNotice("")}><X size={16}/></button></div>}
    {modal&&<div className="modal-backdrop" onClick={()=>setModal("")}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setModal("")}><X size={19}/></button>
      {modal==="deposit"&&<><div className="modal-icon"><Wallet/></div><div className="eyebrow muted">WALLET</div><h2>Make a deposit</h2><p>This prototype does not accept payments or add funds. A licensed payment provider and verified server-side callbacks must be integrated before deposits can go live.</p><button className="primary-wide" onClick={deposit}>Got it</button></>}
      {modal==="verify"&&<><div className="modal-icon"><BadgeCheck/></div><div className="eyebrow muted">ACCOUNT SECURITY</div><h2>Identity verification</h2><p>Withdrawal access must remain locked until identity and age checks are reviewed and approved by the licensed operator.</p><form onSubmit={submitKyc}><label>Full legal name</label><input required value={kyc.fullName} onChange={e=>setKyc({...kyc,fullName:e.target.value})} placeholder="As shown on your ID"/><label>Email address</label><input required type="email" value={kyc.email} onChange={e=>setKyc({...kyc,email:e.target.value})} placeholder="you@example.com"/><label>Phone number</label><input required value={kyc.phone} onChange={e=>setKyc({...kyc,phone:e.target.value})} placeholder="+254..."/><label>Identity document type</label><select value={kyc.idType} onChange={e=>setKyc({...kyc,idType:e.target.value})}><option>National ID</option><option>Passport</option><option>Alien ID</option></select><div className="form-warning">Do not upload or send identity documents in this demo. Connect a secure KYC provider for document collection and verification.</div><button className="primary-wide" type="submit">Submit demo details</button></form></>}
      {modal==="account"&&<><div className="modal-icon"><CircleUserRound/></div><div className="eyebrow muted">WELCOME TO GLOBALBET</div><h2>Account access</h2><p>Registration and authentication will be enabled after a secure identity, age-verification and account backend is connected.</p><button className="primary-wide" onClick={()=>setModal("verify")}>Preview verification</button></>}
    </div></div>}
  </div>
}
export default App;
