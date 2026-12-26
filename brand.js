undefined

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
