(()=>{const install=()=>{const logo=document.querySelector('header .logo')||document.querySelector('.logo');if(!logo)return;logo.classList.add('brand-lockup');logo.setAttribute('aria-label','خط سمپاد');logo.innerHTML='<span class="khat-emblem" aria-hidden="true"><svg viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg" role="img"><defs><linearGradient id="kg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff2b8"/><stop offset=".52" stop-color="#f5b301"/><stop offset="1" stop-color="#d18a00"/></linearGradient></defs><path d="M12 55Q29 43 48 57Q67 43 84 55V79Q65 69 48 84Q31 69 12 79Z" fill="#0b3156" stroke="url(#kg)" stroke-width="3.5" stroke-linejoin="round"/><path d="M48 58V83M17 57Q32 49 45 60M79 57Q64 49 51 60" fill="none" stroke="url(#kg)" stroke-width="2.4" stroke-linecap="round"/><path d="M48 12C38 5 27 12 29 23C18 27 20 41 31 43C34 53 44 54 48 46C53 54 64 52 66 43C78 41 78 27 67 23C69 12 57 5 48 12Z" fill="#123d63" stroke="url(#kg)" stroke-width="3.2" stroke-linejoin="round"/><path d="M48 16V45M48 27C42 21 37 22 34 27M48 35C55 28 60 29 63 33" fill="none" stroke="url(#kg)" stroke-width="2.5" stroke-linecap="round"/><path d="M9 20L48 5L87 20L48 35Z" fill="#0a2540" stroke="url(#kg)" stroke-width="3.2" stroke-linejoin="round"/><path d="M77 24V39M73 40Q77 46 81 40" fill="none" stroke="url(#kg)" stroke-width="2.6" stroke-linecap="round"/></svg></span><span class="brand-name"><span>خط</span><strong>سمپاد</strong></span>';};const style=document.createElement('style');style.textContent='.brand-lockup{display:inline-flex!important;align-items:center;gap:10px;white-space:nowrap;text-decoration:none}.khat-emblem{display:grid;place-items:center;width:54px;height:54px;flex:none;border-radius:15px;background:linear-gradient(145deg,#123c65,#06172d);border:1.5px solid #e6ad23;box-shadow:0 4px 13px rgba(0,0,0,.22)}.khat-emblem svg{width:48px;height:48px;display:block}.brand-name{display:inline-flex;align-items:baseline;gap:5px;font-weight:900;letter-spacing:-.4px;font-size:1.28rem;line-height:1}.brand-name strong{color:#f5b301;font-weight:900}.brand-symbol{width:43px;height:43px;display:grid;place-items:center;flex:none;border:1px solid rgba(245,179,1,.65);border-radius:13px;background:rgba(255,255,255,.07);color:#fff;box-shadow:0 4px 14px rgba(0,0,0,.12)}.brand-symbol svg{width:31px;height:31px}.brand-name{display:inline-flex;align-items:baseline;gap:5px;font-weight:900;letter-spacing:-.4px;font-size:1.28rem;line-height:1}.brand-name strong{color:#f5b301;font-weight:900}.brand-lockup:focus-visible{outline:3px solid #f5b301;outline-offset:4px;border-radius:8px}@media(max-width:600px){.khat-emblem{width:45px;height:45px;border-radius:13px}.khat-emblem svg{width:41px;height:41px}.brand-name{font-size:1.12rem}}';document.head.appendChild(style);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install);else install();})();

/* Site-wide premium visual system */
(()=>{if(document.getElementById('khat-global-visual-system'))return;const s=document.createElement('style');s.id='khat-global-visual-system';s.textContent=`
:root{--khat-navy:#0a2540;--khat-navy-deep:#071b30;--khat-gold:#f5b301;--khat-paper:#f5f7fb;--khat-line:#e4eaf2;--khat-shadow:0 14px 36px rgba(10,37,64,.09)}
html{scroll-behavior:smooth}
body{background:radial-gradient(ellipse at 92% 8%,rgba(245,179,1,.075),transparent 25%),linear-gradient(180deg,#f8fafd 0%,#f1f5fa 100%);color:#182b40}
header{position:relative;z-index:5;box-shadow:0 8px 26px rgba(5,25,46,.13)}
header .wrap,.nav{gap:16px}
nav a{transition:background .2s,color .2s,transform .2s}
nav a:hover{transform:translateY(-1px)}
.hero{position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(118deg,#071b30 0%,#0a3152 58%,#145078 100%);box-shadow:inset 0 -1px rgba(255,255,255,.1)}
.hero:before{content:"";position:absolute;z-index:-1;left:-100px;top:-190px;width:360px;height:360px;border:1px solid rgba(245,179,1,.24);border-radius:50%;box-shadow:0 0 0 30px rgba(245,179,1,.045),0 0 0 65px rgba(245,179,1,.035);pointer-events:none}
.hero:after{content:"";position:absolute;z-index:-1;right:-110px;bottom:-220px;width:330px;height:330px;border:1px solid rgba(255,255,255,.13);border-radius:50%;pointer-events:none}
.hero h1{letter-spacing:-.7px;text-wrap:balance}
.hero p{line-height:2}
button,.btn,[class*="button"],input[type="submit"]{transition:transform .2s,box-shadow .2s,filter .2s}
button:hover,.btn:hover,[class*="button"]:hover,input[type="submit"]:hover{filter:brightness(1.035);transform:translateY(-2px);box-shadow:0 9px 22px rgba(10,37,64,.14)}
.card,.feature-card,.resource-card,.exam-card,.video-card,.stat-card,.dashboard-card,.subject-card,.question-card,.content-card,.info-card,.service-card,.link-card{border:1px solid var(--khat-line);border-radius:18px;box-shadow:0 7px 22px rgba(10,37,64,.055);transition:transform .22s,border-color .22s,box-shadow .22s}
.card:hover,.feature-card:hover,.resource-card:hover,.exam-card:hover,.video-card:hover,.subject-card:hover,.info-card:hover,.service-card:hover,.link-card:hover{transform:translateY(-4px);border-color:#d6b95e;box-shadow:var(--khat-shadow)}
input,textarea,select{border-radius:11px;transition:border-color .2s,box-shadow .2s}
input:focus,textarea:focus,select:focus{outline:none;border-color:#c99500;box-shadow:0 0 0 4px rgba(245,179,1,.16)}
section{scroll-margin-top:24px}
footer{background:linear-gradient(110deg,#071b30,#0a3152);color:#d8e2ed}
@media(max-width:700px){.hero{overflow:hidden}.hero h1{line-height:1.45}.card,.feature-card,.resource-card,.exam-card,.video-card,.subject-card{border-radius:15px}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;transition:none!important;animation:none!important}}
`;document.head.appendChild(s);})();


/* Distinct visual icons + unified Contact entry */
(()=>{const run=()=>{
 document.querySelectorAll('nav a[href="contact.html"]').forEach(a=>a.remove());
 const paths={
 'مرکز آزمون':'<path d="M5 4h14v16H5z"/><path d="M8 8h8M8 12h5M8 16h8"/><path d="m15 11 2 2 4-5"/>',
 'آزمون جامع':'<path d="M5 3h14v18H5z"/><path d="M8 7h8M8 11h3m3 0h2M8 16h8"/>',
 'آزمون تک‌درس':'<circle cx="12" cy="12" r="9"/><path d="M8 12h8M12 8v8"/>',
 'کتابخانه جزوه‌ها':'<path d="M4 5a2 2 0 0 1 2-2h13v17H6a2 2 0 0 1-2-2z"/><path d="M4 6h12M8 10h7m-7 4h7"/>',
 'ویدیوهای آموزشی':'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m10 8 6 4-6 4z"/>',
 'کارنامه و پیشرفت':'<path d="M4 19V5m0 14h17"/><path d="m7 15 4-4 3 2 5-7"/>',
 'زیست‌شناسی':'<path d="M19 4C9 4 4 9 5 17c7 3 14-2 14-13Z"/><path d="M5 19c3-5 6-8 11-11"/>',
 'ریاضی':'<path d="M5 5h14v14H5z"/><path d="m8 15 3-6 5 6M8 12h8"/>',
 'فیزیک':'<circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="9" ry="4"/><ellipse cx="12" cy="12" rx="4" ry="9" transform="rotate(45 12 12)"/>',
 'شیمی':'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M8 15h8"/>',
 'زبان انگلیسی':'<path d="M4 5h16M12 5c0 7-3 11-7 14m4-8c2 3 5 5 9 7"/>',
 'عربی':'<path d="M4 7h16M7 4v6m10-6v6M5 13h14M7 17h10"/>',
 'ادبیات':'<path d="M5 4h14v16H5z"/><path d="M8 8h8m-8 4h8m-8 4h5"/>',
 'هندسه':'<path d="m12 3 9 17H3z"/><path d="M12 3v17M3 20h18"/>',
 'حساب':'<path d="M5 5h14v14H5z"/><path d="M8 12h8M12 8v8"/>',
 'درباره خط سمپاد':'<path d="M4 19V5m0 14h16"/><path d="M7 15c2-7 8-7 10-2m-5-9v4m-2-2h4"/>',
 'ارتباط با ما':'<path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/>'
 };
 const colors=['violet','blue','teal','gold','rose','indigo','cyan'];
 document.querySelectorAll('main .grid article.card,main .grid article:not(.feature),main .subject-grid article').forEach((card,i)=>{
  if(card.querySelector('.khat-card-icon'))return;
  const title=card.querySelector('h2,h3,h4');if(!title)return;
  const label=title.textContent.trim();let path=paths[label];
  if(!path){const key=Object.keys(paths).find(k=>label.includes(k));if(key)path=paths[key]}
  if(!path)return;
  const box=document.createElement('div');box.className='khat-card-icon '+colors[i%colors.length];box.setAttribute('aria-hidden','true');
  box.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>';
  card.insertBefore(box,title);
 });
};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();

(()=>{if(document.getElementById('khat-icon-polish'))return;const s=document.createElement('style');s.id='khat-icon-polish';s.textContent=`
.khat-card-icon{width:66px;height:66px;display:grid;place-items:center;margin:0 0 19px;border-radius:21px;color:#fff;box-shadow:0 13px 25px rgba(10,37,64,.19);position:relative;overflow:hidden;transform:translateZ(0)}.khat-card-icon:after{content:"";position:absolute;width:62px;height:62px;border:1px solid rgba(255,255,255,.25);border-radius:50%;right:-24px;top:-28px}.khat-card-icon svg{width:34px;height:34px;filter:drop-shadow(0 3px 3px rgba(0,0,0,.2));stroke-width:1.8}
.khat-card-icon.violet{background:linear-gradient(145deg,#7654c8,#4c35a1)}.khat-card-icon.blue{background:linear-gradient(145deg,#3994df,#1760a8)}.khat-card-icon.teal{background:linear-gradient(145deg,#26b6a4,#087c78)}.khat-card-icon.gold{background:linear-gradient(145deg,#f7c94d,#d58a00)}.khat-card-icon.rose{background:linear-gradient(145deg,#f17d9a,#bd426e)}.khat-card-icon.indigo{background:linear-gradient(145deg,#6577df,#3849a4)}.khat-card-icon.cyan{background:linear-gradient(145deg,#48bdd2,#16879e)}
.feature-icon{width:74px!important;height:74px!important;border-radius:24px!important;display:grid;place-items:center;box-shadow:0 13px 27px rgba(10,37,64,.18);border:1px solid rgba(255,255,255,.75);position:relative;overflow:hidden}.feature-icon:after{content:"";position:absolute;width:55px;height:55px;right:-24px;top:-26px;border:1px solid currentColor;border-radius:50%;opacity:.25}.feature:nth-child(1) .feature-icon{background:linear-gradient(145deg,#174f80,#0a2540)!important;color:#fff}.feature:nth-child(2) .feature-icon{background:linear-gradient(145deg,#f8d36c,#e6a900)!important;color:#422d00}.feature:nth-child(3) .feature-icon{background:linear-gradient(145deg,#36b6a2,#087c78)!important;color:#fff}.feature:nth-child(4) .feature-icon{background:linear-gradient(145deg,#8c75df,#5741ae)!important;color:#fff}.feature:nth-child(5) .feature-icon{background:linear-gradient(145deg,#e77f9b,#ad3d69)!important;color:#fff}.feature-icon svg{width:35px!important;height:35px!important;stroke-width:1.9!important;filter:drop-shadow(0 3px 4px rgba(0,0,0,.2));position:relative;z-index:1}@media(max-width:600px){.khat-card-icon{width:52px;height:52px;border-radius:16px}.feature-icon{width:58px!important;height:58px!important}}
`;document.head.appendChild(s)})();

/* Readability and contrast pass — shared across pages */
(()=>{if(document.getElementById('khat-readability-pass'))return;const s=document.createElement('style');s.id='khat-readability-pass';s.textContent=`
:root{--khat-text:#1d2b3b;--khat-text-soft:#405168;--khat-muted:#596b80;--khat-border:#d8e1eb;--khat-focus:#b77d00}
html{font-size:16px;text-size-adjust:100%;-webkit-text-size-adjust:100%}
body{font-size:16px;line-height:1.95;color:var(--khat-text);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
main :is(p,li,label,dd,dt,figcaption,blockquote){color:var(--khat-text-soft)!important;line-height:2!important}
main :is(small,.muted,.subtitle,.description,.hint,.meta,.eyebrow,.helper-text,.form-hint){color:var(--khat-muted)!important}
main :is(p,li){font-size:1rem}
main :is(label,legend){font-weight:700;color:#26384d!important}
main :is(input,textarea,select){font:inherit;color:#1d2b3b;background-color:#fff;border:1px solid #aebdcd;min-height:44px}
main :is(input,textarea,select)::placeholder{color:#66778a;opacity:1}
main :is(input,textarea,select):focus-visible,main button:focus-visible,main a:focus-visible,header a:focus-visible,footer a:focus-visible{outline:3px solid #bd8500!important;outline-offset:3px!important;box-shadow:0 0 0 3px rgba(245,179,1,.2)}
main :is(.card,.feature-card,.resource-card,.exam-card,.video-card,.stat-card,.dashboard-card,.subject-card,.question-card,.content-card,.info-card,.service-card,.link-card){background-color:#fff}
main :is(.card,.feature-card,.resource-card,.exam-card,.video-card,.subject-card) :is(h2,h3,h4){color:#172b43}
main :is(.card,.feature-card,.resource-card,.exam-card,.video-card,.subject-card) :is(p,li,small){color:#405168!important}
main .hero :is(h1,h2,h3,p,li,small,.eyebrow){color:#fff!important}
main .hero :is(.muted,.subtitle,.description){color:#edf3fa!important}
header nav a{color:#f4f7fb}
header nav a:hover,header nav a:focus-visible{color:#ffd45a}
footer :is(p,li,a,small){color:#e5edf6}
button,.btn,input[type=submit],input[type=button]{font:inherit;font-weight:700}
button:disabled,.btn[aria-disabled=true],input:disabled{opacity:.68;cursor:not-allowed}
@media(max-width:600px){body{font-size:16px}main :is(p,li){font-size:1rem;line-height:2.05!important}main :is(h1,h2){line-height:1.55}}
@media(prefers-contrast:more){main :is(p,li,label,small,.muted,.subtitle,.description){color:#172536!important}main :is(input,textarea,select){border-color:#526477}}
`;document.head.appendChild(s)})();

/* Heading spacing correction — keep Persian titles naturally connected */
(()=>{if(document.getElementById('khat-heading-spacing-fix'))return;const s=document.createElement('style');s.id='khat-heading-spacing-fix';s.textContent='h1,h2,h3,h4,h5,h6,main h1,main h2,main h3,main h4,main h5,main h6,.hero h1,.hero h2,.section-title,.page-title,.card h2,.card h3,.feature h2,.feature h3,header .brand-name,header nav a{letter-spacing:normal!important;word-spacing:normal!important;font-kerning:normal;font-variant-ligatures:normal}h1,h2,h3,h4,h5,h6{text-wrap:pretty}';document.head.appendChild(s)})();

/* Advice-inspired heading and section presentation across the site */
(()=>{if(document.getElementById('khat-advice-inspired-headings'))return;const s=document.createElement('style');s.id='khat-advice-inspired-headings';s.textContent='main :is(h1,h2,h3,h4){letter-spacing:normal!important;word-spacing:normal!important;font-kerning:normal}main h1,main h2{font-weight:900;text-wrap:balance;line-height:1.55}main h2{display:block;position:relative;width:fit-content;max-width:100%;margin:0 auto 22px;padding:0 0 12px;color:#0a2540}main h2:after{content:"";position:absolute;bottom:0;right:50%;transform:translateX(50%);width:54px;height:4px;border-radius:8px;background:linear-gradient(90deg,#f5b301,#e4c15b)}main h3{font-weight:850;line-height:1.75}main :is(.section-title,.section-heading,.section-header){margin-bottom:28px}main :is(.section-title,.section-heading,.section-header) p{max-width:720px;margin:6px auto 0;line-height:2}main :is(.card,.feature-card,.resource-card,.exam-card,.video-card,.subject-card) h3{margin-top:8px;margin-bottom:8px}main :is(.card,.feature-card,.resource-card,.exam-card,.video-card,.subject-card) h2{margin-top:0;margin-bottom:12px}main :is(.card,.feature-card,.resource-card,.exam-card,.video-card,.subject-card) h2:after{display:none}main .hero h1{font-weight:900;line-height:1.45;letter-spacing:normal!important;word-spacing:normal!important}main .hero h1 span{display:inline;color:#f5b301}main :is(.kicker,.eyebrow){font-weight:850}main :is(.card,.feature-card,.resource-card,.exam-card,.video-card,.subject-card){padding:clamp(18px,2.2vw,25px);border-radius:18px}';document.head.appendChild(s)})();

/* Align library, notes and feature cards into a compact consistent grid */
(()=>{if(document.getElementById('khat-compact-card-layout'))return;const s=document.createElement('style');s.id='khat-compact-card-layout';s.textContent='.feature-grid,.resource-grid,.subject-grid,.article-grid,.card-grid,.video-grid,.exam-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px!important;align-items:stretch}.feature-grid>.feature,.resource-grid>*,.subject-grid>*,.article-grid>*,.card-grid>*,.video-grid>*,.exam-grid>*{min-width:0;width:100%;height:100%;margin:0!important}.feature-grid>.feature{display:flex;flex-direction:column;align-items:flex-start}.feature-grid>.feature p{margin-bottom:14px}.feature-grid>.feature .text-link{margin-top:auto}.feature-grid>.feature:last-child:nth-child(3n+2){grid-column:2}@media(max-width:850px){.feature-grid,.resource-grid,.subject-grid,.article-grid,.card-grid,.video-grid,.exam-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px!important}.feature-grid>.feature:last-child:nth-child(3n+2){grid-column:auto}}@media(max-width:560px){.feature-grid,.resource-grid,.subject-grid,.article-grid,.card-grid,.video-grid,.exam-grid{grid-template-columns:1fr;gap:11px!important}.feature-grid>.feature{padding:18px!important}}';document.head.appendChild(s)})();


/* Consistent RTL heading alignment: flush, balanced and evenly inset */
(()=>{if(document.getElementById('khat-rtl-heading-alignment'))return;const s=document.createElement('style');s.id='khat-rtl-heading-alignment';s.textContent=`
main :is(h1,h2,h3,h4,h5,h6,.section-title,.page-title){box-sizing:border-box;width:100%;max-width:100%;text-align:right!important;letter-spacing:normal!important;word-spacing:normal!important;text-indent:0!important;}
main h2{width:100%!important;max-width:100%!important;margin-inline:0!important;padding-inline:0!important;text-align:right!important;}
main h2:after{right:0!important;left:auto!important;transform:none!important;width:58px;height:4px;}
main :is(.section-head,.section-heading,.section-header){text-align:right!important;align-items:flex-start!important;}
main :is(.card,.feature,.feature-card,.resource-card,.exam-card,.video-card,.subject-card) :is(h2,h3,h4){display:block;width:100%;max-width:100%;text-align:right!important;margin-inline:0!important;line-height:1.75!important;overflow-wrap:normal;}
main :is(.card,.feature,.feature-card,.resource-card,.exam-card,.video-card,.subject-card){text-align:right;}
main :is(.card,.feature,.feature-card,.resource-card,.exam-card,.video-card,.subject-card) :is(p,small,.description){text-align:right;}
main .hero :is(h1,h2,h3){text-align:right!important;}
`;document.head.appendChild(s)})();


/* Full-bleed page canvas: background reaches every viewport edge */
(()=>{if(document.getElementById('khat-full-bleed-canvas'))return;const s=document.createElement('style');s.id='khat-full-bleed-canvas';s.textContent=`
html,body{width:100%;min-height:100%;margin:0!important;padding:0}
html{min-height:100%;background:#f3f6fb}
body{min-height:100vh;min-height:100svh;width:100%;background-color:#f3f6fb;background-image:radial-gradient(ellipse at 92% 5%,rgba(245,179,1,.10),transparent 30%),radial-gradient(ellipse at 5% 90%,rgba(35,104,157,.08),transparent 32%),linear-gradient(180deg,#f8fafd 0%,#f1f5fa 100%);background-repeat:no-repeat;background-size:cover;background-attachment:fixed;overflow-x:hidden}
body>header,body>footer{width:100%;margin-inline:0!important}
@media(max-width:700px){body{background-attachment:scroll;background-size:100% 100%}}
`;document.head.appendChild(s)})();


/* One official Khat Sampad mark everywhere; remove the temporary خ placeholder. */
(()=> {
 const emblem = '<svg viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="khatOfficialGold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff2b8"/><stop offset=".52" stop-color="#f5b301"/><stop offset="1" stop-color="#d18a00"/></linearGradient></defs><path d="M12 55Q29 43 48 57Q67 43 84 55V79Q65 69 48 84Q31 69 12 79Z" fill="#0b3156" stroke="url(#khatOfficialGold)" stroke-width="3.5" stroke-linejoin="round"/><path d="M48 58V83M17 57Q32 49 45 60M79 57Q64 49 51 60" fill="none" stroke="url(#khatOfficialGold)" stroke-width="2.4" stroke-linecap="round"/><path d="M48 12C38 5 27 12 29 23C18 27 20 41 31 43C34 53 44 54 48 46C53 54 64 52 66 43C78 41 78 27 67 23C69 12 57 5 48 12Z" fill="#123d63" stroke="url(#khatOfficialGold)" stroke-width="3.2" stroke-linejoin="round"/><path d="M48 16V45M48 27C42 21 37 22 34 27M48 35C55 28 60 29 63 33" fill="none" stroke="url(#khatOfficialGold)" stroke-width="2.5" stroke-linecap="round"/><path d="M9 20L48 5L87 20L48 35Z" fill="#0a2540" stroke="url(#khatOfficialGold)" stroke-width="3.2" stroke-linejoin="round"/><path d="M77 24V39M73 40Q77 46 81 40" fill="none" stroke="url(#khatOfficialGold)" stroke-width="2.6" stroke-linecap="round"/></svg>';
 const css=document.createElement('style');
 css.id='khat-official-mark-global';
 css.textContent='.brand-lockup:before,header .brand-lockup:before{content:none!important;display:none!important}.brand-lockup .khat-emblem{display:grid!important;place-items:center!important;flex:none!important;width:54px;height:54px;border-radius:15px;background:linear-gradient(145deg,#123c65,#06172d);border:1.5px solid #e6ad23;box-shadow:0 4px 13px rgba(0,0,0,.22)}.brand-lockup .khat-emblem svg{width:48px;height:48px;display:block}.khat-official-ai-mark{display:inline-grid!important;place-items:center!important;flex:none!important;width:38px!important;height:38px!important;border-radius:11px!important;background:linear-gradient(145deg,#123c65,#06172d)!important;border:1px solid #e6ad23!important;color:#fff!important;overflow:hidden!important}.khat-official-ai-mark svg{width:31px!important;height:31px!important;display:block!important}@media(max-width:600px){.brand-lockup .khat-emblem{width:45px;height:45px}.brand-lockup .khat-emblem svg{width:41px;height:41px}}';
 document.head.appendChild(css);
 const replaceGemini=()=>{
  const selectors='.gemini-icon,.gemini-logo,.ai-icon,.ai-logo,[data-icon="gemini"],[data-provider="gemini"],[aria-label*="Gemini" i],[title*="Gemini" i],[aria-label*="هوش مصنوعی"],[title*="هوش مصنوعی"]';
  document.querySelectorAll(selectors).forEach(el=>{
   if(el.classList.contains('brand-lockup')||el.classList.contains('khat-official-ai-mark'))return;
   el.classList.add('khat-official-ai-mark');
   el.removeAttribute('title');
   el.setAttribute('aria-label','نشان خط سمپاد');
   el.innerHTML=emblem;
  });
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',replaceGemini);else replaceGemini();
 new MutationObserver(replaceGemini).observe(document.documentElement,{childList:true,subtree:true});
})();
