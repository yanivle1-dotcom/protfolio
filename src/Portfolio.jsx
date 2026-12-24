import React, {useEffect, useRef, useState} from 'react';
import {portfolio} from './portfolio-data.js';
import portrait from './photos/yaniv.webp';

const ids = ['about','work','method','contact'];
const number = i => String(i).padStart(2,'0');
const languageKey = 'yaniv-portfolio-language';

function initialLanguage() {
  try {
    return window.localStorage.getItem(languageKey) === 'he' ? 'he' : 'en';
  } catch {
    return 'en';
  }
}

function Arrow({up=false}) {
  return up ? <span aria-hidden="true">↑</span> : <span className="pf-arrow" aria-hidden="true">↘</span>;
}
function Mark() {
  return <svg viewBox="0 0 42 42" width="30" height="30" fill="none" aria-hidden="true"><rect x="1" y="1" width="40" height="40" rx="12" stroke="currentColor" strokeWidth="1.5"/><path d="M10 27h8l6-12h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><circle cx="10" cy="27" r="2.5" fill="currentColor"/><circle cx="32" cy="15" r="2.5" fill="currentColor"/></svg>;
}
function CaseArt({i,labels}) {
  return <div className={`pf-drawing pf-drawing-${i}`} aria-hidden="true" dir="ltr">
    <div className="pf-drawing-label"><span>0{i+1} / {['FLOW','LOOP','SYSTEM'][i]}</span><span>●</span></div>
    <svg viewBox="0 0 380 124" preserveAspectRatio="xMidYMid meet" focusable="false">
      {i===0 && <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="24" y="23" width="88" height="78" rx="11"/><path d="M41 44h53M41 60h32M41 77h26M112 62h41"/><rect x="153" y="39" width="66" height="45" rx="9"/><path d="M169 56h34M169 68h20M219 62h43"/><rect x="262" y="27" width="94" height="70" rx="11" fill="#d9e8a7"/><path d="m297 62 10 10 17-21" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><circle cx="132" cy="62" r="4" fill="currentColor"/><circle cx="241" cy="62" r="4" fill="currentColor"/>
      </g>}
      {i===1 && <g fill="none" stroke="currentColor" strokeWidth="2">
        <path className="pf-track" d="M65 74C65 23 143 22 151 55S201 101 221 67s83-40 96 7" strokeWidth="2.5"/><path d="m308 67 10 8 4-13" strokeLinecap="round"/><circle cx="65" cy="74" r="21" fill="#e9e3f7"/><circle cx="190" cy="82" r="21" fill="#e9e3f7"/><circle cx="318" cy="74" r="21" fill="#e9e3f7"/><path d="M65 66v16m-8-8h16m110 8 5 5 8-12m114-2 5 6 9-10" strokeLinecap="round" strokeLinejoin="round"/>
      </g>}
      {i===2 && <g fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M63 60h252M63 60v23m126-23v23m126-23v23M189 60V39"/><rect x="140" y="7" width="98" height="31" rx="8" fill="#f9d47a"/><path d="M156 22h45"/><rect x="26" y="83" width="74" height="32" rx="7" fill="#fff1d2"/><rect x="152" y="83" width="74" height="32" rx="7" fill="#fff1d2"/><rect x="278" y="83" width="74" height="32" rx="7" fill="#fff1d2"/><path d="M42 100h36m88 0h36m92 0h36"/><circle cx="189" cy="60" r="4" fill="currentColor"/>
      </g>}
    </svg>
    <div className="pf-drawing-caption">{labels.map(label=><span key={label}><bdi>{label}</bdi></span>)}</div>
  </div>;
}

export default function Portfolio() {
  const [lang,setLang] = useState(initialLanguage);
  const page = useRef(null);
  const t = portfolio[lang];
  useEffect(()=>{
    if (!('IntersectionObserver' in window) || !page.current) return;
    const observer = new IntersectionObserver(entries=>{
      entries.forEach(entry=>{ if(entry.isIntersecting) { entry.target.classList.add('pf-in'); observer.unobserve(entry.target); } });
    },{threshold:.34});
    page.current.querySelectorAll('.pf-drawing,.pf-method-line').forEach(el=>observer.observe(el));
    return ()=>observer.disconnect();
  },[]);
  useEffect(()=>{
    const root = document.documentElement;
    if (window.self === window.top && !document.querySelector('.file-card')) { root.lang=lang; root.dir=lang === 'he' ? 'rtl':'ltr'; }
  },[lang]);
  function chooseLanguage(nextLanguage) {
    setLang(nextLanguage);
    try {
      window.localStorage.setItem(languageKey,nextLanguage);
    } catch {
      // The toggle still works when browser storage is unavailable.
    }
  }
  function jump(e,id,focus=false) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const target=page.current?.querySelector(`#${id}`);
    if(!target) return;
    e.preventDefault();
    target.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    if(focus) target.focus({preventScroll:true});
  }
  return <div className="pf" ref={page} lang={lang} dir={lang==='he'?'rtl':'ltr'}>
    <a className="pf-skip" href="#portfolio-content" onClick={e=>jump(e,'portfolio-content',true)}>{t.skip}</a>
    <header className="pf-top" id="portfolio-top" tabIndex={-1}>
      <div className="pf-wrap pf-navrow">
        <a className="pf-wordmark" href="#portfolio-top" onClick={e=>jump(e,'portfolio-top')}><Mark/><span>{t.name}</span></a>
        <nav aria-label={lang==='he'?'ניווט ראשי':'Main navigation'}>{t.nav.map((text,i)=><a key={ids[i]} href={`#${ids[i]}`} onClick={e=>jump(e,ids[i],true)}>{text}</a>)}</nav>
        <div className="pf-languages" aria-label={lang==='he'?'שפה':'Language'} role="group" dir="ltr">
          <button type="button" lang="en" aria-label="English" aria-pressed={lang==='en'} onClick={()=>chooseLanguage('en')}>EN</button>
          <button type="button" lang="he" aria-label="עברית" aria-pressed={lang==='he'} onClick={()=>chooseLanguage('he')}>עב</button>
        </div>
      </div>
    </header>
    <main id="portfolio-content" tabIndex={-1}>
      <section className="pf-hero">
        <div className="pf-wrap pf-herogrid">
          <div className="pf-herotext">
            <p className="pf-eyebrow"><span className="pf-dot"/>{t.hello}</p>
            <h1>{t.headline[0]}<br/><em>{t.headline[1]}</em></h1>
            <p className="pf-role">{t.role}</p>
            <p className="pf-intro">{t.intro}</p>
            <div className="pf-actions"><a className="pf-button" href="#work" onClick={e=>jump(e,'work',true)}>{t.workCta}<Arrow/></a><a className="pf-textlink" href="#about" onClick={e=>jump(e,'about',true)}>{t.aboutCta}</a></div>
          </div>
          <figure className="pf-portrait">
            <img src={portrait} alt={t.picture} width="200" height="200" fetchPriority="high"/>
            <figcaption dir="ltr"><span>YL / PRODUCT IN PRACTICE</span><span>01</span></figcaption>
          </figure>
        </div>
      </section>
      <section className="pf-about" id="about" tabIndex={-1}>
        <div className="pf-wrap pf-editorial">
          <div className="pf-kicker" dir="ltr"><span>01</span> PROFILE</div>
          <div><h2>{t.aboutTitle}</h2><p>{t.aboutBody}</p><ul className="pf-proof">{t.proof.map(([value,label])=><li key={value}><strong><bdi>{value}</bdi></strong><span>{label}</span></li>)}</ul><p className="pf-aside">{t.practice}</p></div>
        </div>
      </section>
      <section className="pf-work" id="work" tabIndex={-1}>
        <div className="pf-wrap">
          <div className="pf-kicker" dir="ltr"><span>02</span> SELECTED WORK</div><h2>{t.workTitle}</h2>
          <div className="pf-cases">{t.cases.map((c,i)=><article key={c.brand} className="pf-case">
            <div className="pf-case-copy"><p className="pf-case-meta"><bdi>{c.brand}</bdi><span>{c.field}</span></p><h3>{c.title}</h3><p><strong>{t.goalLabel}:</strong> {c.goal}</p><p><strong>{t.shippedLabel}:</strong> {c.desc}</p><p className="pf-result"><span aria-hidden="true">↳</span> <span><strong>{t.resultLabel}:</strong> {c.result}</span></p></div>
            <CaseArt i={i} labels={c.labels}/>
          </article>)}</div>
          <details className="pf-earlier"><summary>{t.more}<span aria-hidden="true"/></summary><dl>{t.past.map(([title,body])=><div key={title}><dt><bdi>{title}</bdi></dt><dd>{body}</dd></div>)}</dl></details>
        </div>
      </section>
      <section className="pf-method" id="method" tabIndex={-1}>
        <div className="pf-wrap">
          <div className="pf-kicker" dir="ltr"><span>03</span> PLAYBOOK</div><h2>{t.methodTitle}</h2>
          <ol className="pf-steps pf-method-line">{t.method.map(([title,body],i)=><li key={i}><span className="pf-step-num" aria-hidden="true">{number(i+1)}</span><h3>{title}</h3><p>{body}</p></li>)}</ol>
        </div>
      </section>
      <section className="pf-lab" aria-labelledby="lab-title">
        <div className="pf-wrap">
          <div className="pf-kicker" dir="ltr"><span>04</span> SIDE PROJECTS</div><h2 id="lab-title">{t.labTitle}</h2><p className="pf-lab-intro">{t.labIntro}</p>
          <ul>{t.lab.map(([title,body])=><li key={title}><h3 lang="en"><bdi>{title}</bdi></h3><p>{body}</p></li>)}</ul>
        </div>
      </section>
      <footer className="pf-contact" id="contact" tabIndex={-1}>
        <div className="pf-wrap"><div className="pf-kicker" dir="ltr"><span>05</span> CONTACT</div><h2>{t.contactTitle}</h2><p>{t.contactBody}</p>
          <div className="pf-actions"><a className="pf-button" href="mailto:yanivle1@gmail.com">{t.mail}<span aria-hidden="true">↗</span></a><a className="pf-textlink" href="https://www.linkedin.com/in/yaniv--levi/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></div>
          <div className="pf-footer"><span>{t.name}</span><a href="#portfolio-top" onClick={e=>jump(e,'portfolio-top',true)}>{t.back} <Arrow up/></a></div>
        </div>
      </footer>
    </main>
  </div>;
}
