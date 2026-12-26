(()=>{const install=()=>{const logo=document.querySelector('header .logo')||document.querySelector('.logo');if(!logo)return;logo.classList.add('brand-lockup');logo.setAttribute('aria-label','خط سمپاد');logo.innerHTML='<span class="brand-symbol" aria-hidden="true"><svg viewBox="0 0 64 64" role="img"><path d="M8 17c10-4 18-2 24 4v31C25 46 17 44 8 48V17Z" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M56 17c-10-4-18-2-24 4v31c7-6 15-8 24-4V17Z" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M32 20v32M20 28l5 4m19-4-5 4" fill="none" stroke="#f5b301" stroke-width="3" stroke-linecap="round"/><path d="m32 5 2.2 5 5.4.5-4 3.5 1.2 5.2-4.8-2.7-4.8 2.7 1.2-5.2-4-3.5 5.4-.5L32 5Z" fill="#f5b301"/></svg></span><span class="brand-name"><span>خط</span><strong>سمپاد</strong></span>';};const style=document.createElement('style');style.textContent='.brand-lockup{display:inline-flex!important;align-items:center;gap:10px;white-space:nowrap;text-decoration:none}.brand-symbol{width:43px;height:43px;display:grid;place-items:center;flex:none;border:1px solid rgba(245,179,1,.65);border-radius:13px;background:rgba(255,255,255,.07);color:#fff;box-shadow:0 4px 14px rgba(0,0,0,.12)}.brand-symbol svg{width:31px;height:31px}.brand-name{display:inline-flex;align-items:baseline;gap:5px;font-weight:900;letter-spacing:-.4px;font-size:1.28rem;line-height:1}.brand-name strong{color:#f5b301;font-weight:900}.brand-lockup:focus-visible{outline:3px solid #f5b301;outline-offset:4px;border-radius:8px}@media(max-width:600px){.brand-symbol{width:38px;height:38px}.brand-symbol svg{width:28px;height:28px}.brand-name{font-size:1.12rem}}';document.head.appendChild(style);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install);else install();})();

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
