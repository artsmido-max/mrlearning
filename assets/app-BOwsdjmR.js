import{_ as se}from"./index-BwyJ3ZKK.js";(function(){const W=window.__BRAND||{};W.siteName,W.sectionName;const E=(t,e)=>document.querySelector(t),n=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),L=t=>(t=+t||0,t===0?"لا وحدات":t===1?"وحدة واحدة":t===2?"وحدتان":t<=10?t+" وحدات":t+" وحدة"),T=t=>String(Math.round((+t||0)*100)/100).replace(/[0-9]/g,e=>"٠١٢٣٤٥٦٧٨٩".charAt(+e)),M=t=>(t=+t||0,t===0?"لا دروس":t===1?"درس واحد":t===2?"درسان":t<=10?t+" دروس":t+" درسًا"),R=t=>{var e=String(t??"");if(!e)return"";if(!/[\u0621-\u064A]/.test(e))return'<span class="mtx">'+n(e)+"</span>";for(var s=/^[0-9A-Za-z\u00B2\u00B3\u00B0\u221A\u221B\u00D7\u00F7=+\u2212^\/().\[\]{}%][0-9A-Za-z\u00B2\u00B3\u00B0\u221A\u221B\u00D7\u00F7=+\u2212^\/().\[\]{}%,;:]*$/,a="",i="",l=/(\s*)(\S+)/g,c,v=function(){if(i){var h=i.match(/[.,;:]+$/)||[""],d=i.slice(0,i.length-h[0].length);d&&(a+='<span class="mtx">'+n(d)+"</span>"),a+=n(h[0]),i=""}};c=l.exec(e);){var m=c[1],b=c[2];s.test(b)?i?i+=" "+b:(v(),a+=n(m),i=b):(v(),a+=n(m)+n(b))}return v(),a},k=t=>R(t).replace(/\n/g,"<br>"),u={route:{name:"home",id:"",q:new URLSearchParams},tab:"شرح",quiz:{},drawer:null,loginMode:"in",preview:null,ownerTab:"overview",openUnits:{},importing:!1,busy:!1},J=[{k:"شرح",label:"الشرح"},{k:"انفوجرافيك",label:"الإنفوجرافيك"},{k:"فيديو",label:"الفيديو"},{k:"كويز",label:"الكويز"},{k:"ورقة عمل",label:"ورقة العمل"}],lt={home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h14V10"/>',teacher:'<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 6a3 3 0 0 1 0 6"/><path d="M17 14a5 5 0 0 1 4 5"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',cup:'<path d="M7 4h10v3a5 5 0 0 1-10 0V4z"/><path d="M7 5H4v2a3 3 0 0 0 3 3M17 5h3v2a3 3 0 0 1-3 3"/><path d="M10 14h4l-1 4h-2l-1-4zM8 21h8"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',lock:'<rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',film:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>',shield:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',comment:'<path d="M21 12a8 8 0 0 1-8 8H8l-5 3 1.5-5A8 8 0 1 1 21 12z"/>',trash:'<path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/>',undo:'<path d="M9 7 4 12l5 5"/><path d="M4 12h9a6 6 0 0 1 0 12h-2"/>',plus:'<path d="M12 5v14M5 12h14"/>',print:'<path d="M7 8V4h10v4"/><rect x="4" y="8" width="16" height="8" rx="2"/><path d="M7 16h10v4H7z"/>',play:'<path d="M8 5l11 7-11 7z"/>',check:'<path d="M4 12l5 5L20 6"/>',alert:'<path d="M12 4 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',book:'<path d="M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2z"/><path d="M8 3v18"/>'};function $(t,e){return'<svg width="'+(e||14)+'" height="'+(e||14)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;flex:0 0 auto">'+(lt[t]||"")+"</svg>"}function rt(t){const e=String(t||"").trim();if(!e)return"";if(/^[\w-]{11}$/.test(e))return e;const s=e.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);return s?s[1]:""}function g(t,e){let s=document.getElementById("toasts-live");s||(s=document.createElement("div"),s.className="toasts",s.id="toasts-live",document.body.appendChild(s));const a=document.createElement("div");a.className="toast "+(e||""),a.innerHTML='<span class="tdot '+(e||"")+'"></span><span>'+n(t)+"</span>",s.appendChild(a),setTimeout(()=>{a.style.opacity="0",a.style.transform="translateY(6px)",a.style.transition=".3s",setTimeout(()=>a.remove(),320)},3e3)}function D(t){if(!t)return"";const e=new Date(t),s=(Date.now()-e)/1e3;return s<60?"دلوقتي":s<3600?"قبل "+Math.floor(s/60)+" دقيقة":s<86400?"قبل "+Math.floor(s/3600)+" ساعة":s<86400*7?"قبل "+Math.floor(s/86400)+" يوم":e.toLocaleDateString("ar-EG",{day:"numeric",month:"short",year:"numeric"})}const z=t=>({student:"طالب",teacher:"معلم",admin:"إدارة"})[t]||t,U=t=>t==="teacher"?"violet":t==="admin"?"amber":"gray",H=t=>(t||"?").trim().charAt(0);function ot(){const t=(__LOC.hash||"").replace(/^#\/?/,""),[e,s]=t.split("?"),a=e.split("/").filter(Boolean),i=new URLSearchParams(s||"");let l=a[0]||"home",c=a[1]?decodeURIComponent(a[1]):"";return l==="stage"&&(c=a[1]||"primary"),l==="lesson"&&(a.length>=3?(i.set("s",decodeURIComponent(a[1])),c=decodeURIComponent(a[2])):i.get("s")||(l="subjects",c="")),{name:l,id:c,q:i}}function ct(t){if(!t)return[];const e=t.role==="admin"?"#/admin":t.role==="teacher"?"#/teacher":"#/home",s=t.role==="admin"?"admin":t.role==="teacher"?"teacher":"home";return[{href:"#/home",label:"الرئيسية",icon:$("home",18),k:"home"},t.role==="student"?{href:"#/honor",label:"لوحة الشرف",icon:$("cup",18),k:"honor"}:t.role==="teacher"?{href:e,label:"موادي",icon:$("book",18),k:"teacher"}:{href:"#",label:"المراحل",icon:$("spark",18),k:"stages",act:"open-stages"},t.role==="student"?{href:"#/materials",label:"المواد",icon:$("book",18),k:"materials"}:{href:e,label:t.role==="teacher"?"إدارة المحتوى":"لوحتي",icon:$("teacher",18),k:s,act:t.role==="admin"?"open-dash":""},{href:"#/me",label:"حسابي",icon:$("user",18),k:"me"}]}var pt={week:"الأسبوع الحالي",month:"هذا الشهر",year:"العام الدراسي"},Y={primary:"ابتدائي",prep:"إعدادي",sec:"ثانوي",acc:"البكالوريا"};function K(t){var e=String(t||"").trim().split(/\s+/);return e[0]?e[0]+(e.length>1?" "+e[1].charAt(0)+".":""):"طالب"}function Z(t,e){var s=String(t||"؟").trim().charAt(0)||"؟";return'<span class="hb-av '+(e||"")+'">'+n(s)+"</span>"}function ut(t){return t==null?'<span class="hb-d new">جديد</span>':t>0?'<span class="hb-d up">+'+w(t)+"</span>":t<0?'<span class="hb-d down">'+w(t)+"</span>":'<span class="hb-d same">٠</span>'}function vt(t,e,s){if(!t||!t.length)return'<div class="hb-empty"><b>لسه مفيش نقط في الفترة دي</b><span>أول ما حد يخلّص درس أو يحل كويز، الاسم هيظهر هنا.</span></div>';var a=-1,i;for(i=0;i<t.length;i++)if(K(e)===t[i].display_name){a=i;break}var l=t.slice(0,3),c=t.slice(3,10),v="";if(l.length){var m=[];l[1]&&m.push({r:l[1],p:2}),l[0]&&m.push({r:l[0],p:1}),l[2]&&m.push({r:l[2],p:3}),v+='<div class="hb-podcard"><div class="hb-podium">'+m.map(function(b){var h=b.r;return'<div class="hb-pod p'+b.p+'">'+(b.p===1?'<span class="hb-crown">♛</span>':"")+Z(h.display_name,"s"+b.p)+'<span class="hb-meta"><b class="hb-nm">'+n(h.display_name)+(K(e)===h.display_name?' <em class="hb-you">أنت</em>':"")+'</b><span class="hb-pts">'+w(h.points)+' نقطة</span></span><span class="hb-bar">'+w(h.rank_no)+"</span></div>"}).join("")+"</div></div>"}return c.length&&(v+='<div class="hb-list">'+c.map(function(b,h){var d=a===h+3,r=t[2]?t[2].points:0;return'<div class="hb-row'+(d?" me":"")+'"><b class="hb-rk">'+w(b.rank_no)+"</b>"+Z(b.display_name,"sm")+'<span class="hb-mid"><b>'+n(b.display_name)+(d?' <em class="hb-you">أنت</em>':"")+"</b>"+(d&&s?'<span class="hb-sub">'+n(s)+" · متبقي "+w(Math.max(0,r-b.points))+" نقطة للمركز الثالث</span>":"")+"</span>"+ut(b.delta)+'<b class="hb-p">'+w(b.points)+"</b></div>"}).join("")+"</div>"),v}async function Q(){var t=document.getElementById("hb-body");if(t){var e=DB.auth.current()||{},s=window.__hbPeriod||"week",a=e.stage||null,i=null;try{i=await(window.SBDB&&window.SBDB.rest)("rpc/honor_board",{method:"POST",body:{p_period:s,p_stage:a}})}catch{t.innerHTML='<div class="hb-empty"><b>الترتيب مش متاح دلوقتي</b><span>جرّب تحديث الصفحة بعد شوية.</span></div>';return}t=document.getElementById("hb-body")||t,t.innerHTML=vt(Array.isArray(i)?i:[],e.name||e.full_name||"",a&&Y[a]||"")}}async function bt(){var t=DB.auth.current()||{},e=window.__hbPeriod||"week",s=t.stage&&Y[t.stage]||"",a=["week","month","year"].map(function(l){return'<button class="hb-chip'+(l===e?" on":"")+'" type="button" data-act="hb-period" data-p="'+l+'">'+(l==="week"?"هذا الأسبوع":l==="month"?"هذا الشهر":"العام الدراسي")+"</button>"}).join(""),i='<div class="hb"><div class="hb-top"><div class="hb-ttl"><h1>لوحة الشرف</h1><div class="hb-sub2">'+n((s?s+" · ":"")+pt[e])+'</div></div><span class="hb-cup">'+$("cup",30)+'</span></div><div class="hb-filters">'+a+'</div><div id="hb-body"><div class="hb-empty"><b>بنحسب الترتيب…</b></div></div><div class="hb-foot">☆ بيتحدّث تلقائيًا</div></div>';return setTimeout(function(){Q()},0),i}function tt(t,e){if(!t)return e+'<div class="toasts" id="toasts"></div>';const s=ct(t),a=u.route.name;for(var i=-1,l=0;l<s.length;l++)if(s[l].k===a){i=l;break}return s.forEach(function(c,v){c.__on=v===i}),`
      <header class="topbar"><div class="topbar-in">
        <a class="logo" href="#/home"><img class="mark-img" src="./img/logo-ref.png" srcset="./img/logo-ref.png 1x, ./img/logo-ref@2x.png 2x" alt="Mr.learning" width="88" height="88" decoding="async" fetchpriority="high"></a>
        <nav class="nav">
          ${s.map(c=>`<a href="${c.href}" data-act="${c.act||""}" class="${c.__on?"active":""}"${c.__on?' aria-current="page"':""}>${c.label}</a>`).join("")}
        </nav>
        ${t?`<div class="userchip">
          <span class="avatar ${t.role==="teacher"?"t":t.role==="admin"?"a":""}">${n(H(t.name))}</span>
          <span class="who"><b>${n(t.name)}</b><span>${z(t.role)}</span></span>
        </div>`:""}
      </div></header>
      <div class="app-body">
      <main id="view">${e}</main>
      <aside class="rail">
        <div class="rail-ttl">التنقل</div>
        ${s.map(c=>`<a href="${c.href}" data-act="${c.act||""}" class="${c.__on?"active":""}"${c.__on?' aria-current="page"':""}><i>${c.icon}</i><span>${c.label}</span></a>`).join("")}
        ${t?`<div class="rail-user"><span class="avatar ${t.role==="teacher"?"t":t.role==="admin"?"a":""}">${n(H(t.name))}</span><span class="who"><b>${n(t.name)}</b><span>${z(t.role)}</span></span></div>`:""}
      </aside>
      </div>
      <footer class="app-foot"><a href="#/privacy">سياسة الخصوصية</a><span class="sep">·</span><a href="#/terms">شروط الاستخدام</a><span class="sep">·</span><a href="#/contact">تواصل معانا</a><span class="sep">·</span><a href="#/data-deletion">حذف البيانات</a><span class="sep">·</span><span>Mr.learning</span></footer>
      ${t?`<nav class="bottombar">${s.map(c=>`<a href="${c.href}" class="${c.__on?"active":""}"${c.__on?' aria-current="page"':""}><i aria-hidden="true">${c.icon}</i><span>${c.label}</span></a>`).join("")}</nav>`:""}
             <div class="ssheet" id="stagesheet"><div class="ss-bd" data-act="close-stages"></div><div class="ss-pn"><div class="ss-ttl">المراحل</div><a href="#/stage/primary">ابتدائي</a><a href="#/stage/prep">إعدادي</a><a href="#/stage/sec">ثانوي</a><a href="#/stage/acc">محاسبة</a></div></div><div class="ssheet" id="dashsheet"><div class="ss-bd" data-act="close-dash"></div><div class="ss-pn"><div class="ss-ttl">اللوحات</div><a href="#/admin">لوحة المالك</a><a href="#/teacher">لوحة المعلم</a><a href="#/home">لوحة الطالب</a></div></div>       <div class="toasts" id="toasts"></div>`}function I(t){var e=t&&t.message||String(t||"");try{console.error("[mrlearning]",(t&&t.code?"["+t.code+"] ":"")+e)}catch{}return t&&t.code&&e&&!/^(failed to fetch|networkerror|load failed)$/i.test(e)?e:/invalid input syntax for type uuid|invalid uuid|22P02/i.test(e)?"الرابط ده مش صحيح — يمكن الدرس أو المادة اتغيّر عنوانها أو اتحذفت.":/jwt|not authenticated|invalid claim|401|permission denied|42501/i.test(e)?"محتاج تسجّل دخول تاني عشان تفتح الصفحة دي.":/failed to fetch|networkerror|load failed/i.test(e)?"النت فصل. جرّب تحديث الصفحة.":"حصلت مشكلة وإحنا بنفتح الصفحة دي. جرّب تحديث الصفحة، ولو كرّرت كلّمنا."}function ht(t){const e=I(t);return`<div class="lockcard" style="max-width:560px;margin:40px auto">
      <div class="big" style="color:var(--brand-700)">${$("lock",34)}</div>
      <h3>الصفحة دي مش متاحة لحسابك</h3>
      <p class="sub">${n(e)}</p>
      <div class="pill-row"><a class="btn btn-primary" href="#/home">رجوع للرئيسية</a></div>
    </div>`}function C(){try{var t=document.querySelector(".acc-shell");t&&(t.scrollTop=0),document.scrollingElement&&(document.scrollingElement.scrollTop=0),window.scrollTo(0,0)}catch{}}let O=0;async function y(){const t=++O;u.primaryShell=!1,u.route=ot(),u.route.name==="login"&&(u.loginMode=u.route.q.get("mode")==="signup"?"up":"in"),u.route.name!=="stage"&&(window.__stageWait=0),window.__readyP||(window.__readyP=async function(){try{DB&&DB.ready&&await DB.ready()}catch{}}()),await window.__readyP;const e=DB.auth.current();if(e&&u.route.name==="stage"&&(u.route={name:"stage-"+(u.route.id||"primary"),id:"",q:u.route.q}),window.__landing&&window.__landing.names[u.route.name]){const l=await window.__landing.html(u.route.name,!!e,u.route.id);if(t!==O)return;document.body.classList.remove("pr-shell"),E("#app").innerHTML=l+'<div class="toasts" id="toasts"></div>',C();return}if(!e&&u.route.name!=="login"&&u.route.name!=="forgot"&&u.route.name!=="reset"){if(u.route.name==="stage"&&!(window.__landing&&window.__landing.names.stage)&&t===O){const l=(window.__stageWait||0)+1;if(window.__stageWait=l,l<=10){try{E("#app").innerHTML='<div class="boot-page"><h1 class="h1">المراحل</h1><p class="sub">بنجهّز الصفحة…</p><div class="bsk-line"></div></div>'}catch{}setTimeout(y,200);return}}__LOC.hash="#/welcome";return}if(e&&u.route.name==="login"){__LOC.hash="#/home";return}const s={home:"لوحة الطالب",subject:"المادة",lesson:"الدرس",teacher:"لوحة المعلم",admin:"لوحة المالك",me:"حسابي",materials:"المواد",paywall:"الترقية"};if(t===O)try{E("#app").innerHTML=tt(e,'<div class="boot-page"><h1 class="h1">'+(s[u.route.name]||"بيتحمّل")+'</h1><p class="sub">بنجهّز الصفحة…</p><div class="bsk-line"></div><div class="bsk-line short"></div></div>')}catch{}if(window.__deferred&&(u.route.name==="lesson"||u.route.name==="subject"||u.route.name==="teacher"||u.route.name==="admin"))try{await window.__deferred}catch{}let a="";try{a=await({login:mt,home:it,subject:Bt,lesson:Dt,paywall:_t,teacher:Wt,admin:te,me:kt,materials:st,subjects:st,"stage-primary":()=>N("primary"),"stage-prep":()=>N("prep"),"stage-sec":()=>N("sec"),"stage-acc":()=>N("acc"),forgot:gt,reset:yt,soon:xt,honor:bt}[u.route.name]||it)(u.route.id,u.route.q)}catch(l){console.error(l),window.__lastErr=String(l&&(l.stack||l.message)||l),a=ht(l)}const i=u.route.name==="login"||u.route.name==="forgot"||u.route.name==="reset";t===O&&(E("#app").innerHTML=tt(i?null:e,a),document.body.classList.toggle("pr-shell",!!u.primaryShell),C(),dt(),u.drawer&&Vt(),setTimeout(C,0),setTimeout(C,60),setTimeout(C,200),setTimeout(C,500),setTimeout(function(){try{se(()=>import("./refund-SZh3pF5r.js"),[],import.meta.url).then(function(l){return l.autofill()}).catch(function(){})}catch{}try{V()}catch{}setTimeout(function(){try{V()}catch{}},1500),setTimeout(function(){try{V()}catch{}},3500)},0))}window.__render=y,window.__toast=g,window.__state=u,document.addEventListener("click",async t=>{const e=t.target.closest("[data-act]");if(!e)return;const s=e.dataset.act;try{if(s==="request-delete"){var a=DB.auth.current();if(!window.confirm("متأكد إنك عايز تطلب حذف حسابك؟ الطلب بيتسجل والمراجعة بتمسح البيانات بعدها."))return;await window.SBDB.rest("audit_log",{method:"POST",prefer:"return=minimal",body:[{actor_id:a.id,actor_name:a.name,action:"account_delete_request",entity:"profiles",row_id:a.id,detail:{source:"me-page"}}]}),g("اتسجل طلب حذف الحساب. الإدارة هتراجعه.","ok");return}if(s==="hb-period"){window.__hbPeriod=e.dataset.p||"week",Q();return}if(s==="ws-reveal"){var i=document.getElementById("ws-ans-"+e.dataset.i);i&&(i.hidden=!i.hidden,e.textContent=i.hidden?"اعرض الإجابة":"اخفي الإجابة");return}if(s==="ws-done"){var l=e.dataset.id,c=e.dataset.done!=="1";try{localStorage.setItem("ws_done_"+l,c?"1":"0")}catch{}try{DB.progress.sectionDone(l,"ورقة عمل",c)}catch{}e.dataset.done=c?"1":"0",e.className="btn btn-sm "+(c?"btn-ghost":"btn-primary"),e.textContent=c?"خلصتها":"خلّصت الورقة",g(c?"تم تسجيل إنك خلّصت ورقة العمل.":"اتشالت علامة ورقة العمل.","ok");return}if(s==="login-mode"){u.loginMode=e.dataset.mode,y();return}if(s==="open-stages"){var v=document.getElementById("stagesheet");v&&v.classList.add("on");return}if(s==="close-stages"){var m=document.getElementById("stagesheet");m&&m.classList.remove("on");return}if(s==="open-dash"){var b=document.getElementById("dashsheet");b&&b.classList.add("on");return}if(s==="close-dash"){var h=document.getElementById("dashsheet");h&&h.classList.remove("on");return}if(s==="toggle-unit"){const r=e.dataset.unit,p=!!(e.parentElement&&e.parentElement.querySelector(".unit-body"));u.openUnits[r]=!p,y();return}if(s==="open-lesson"){__LOC.hash="#/lesson/"+e.dataset.code+(e.dataset.subject?"?s="+encodeURIComponent(e.dataset.subject):"");return}if(s==="logout"){await DB.auth.signOut(),u.drawer=null,__LOC.hash="#/login";return}if(s==="tab"){u.tab=e.dataset.tab,y();return}if(s==="flip"){e.classList.toggle("on");return}if(s==="open-comments"){u.drawer={lessonId:e.dataset.lesson,block:e.dataset.block,label:e.dataset.label||"الدرس كله"},y();return}if(s==="close-drawer"){u.drawer=null,y();return}if(s==="del-comment"){await DB.comments.remove(e.dataset.id),g("تم حذف تعليقك (حذف ناعم — البيانات بتتحفظ في السجل).","ok"),y();return}if(s==="restore-comment"){await DB.comments.restore(e.dataset.id),g("تم استرجاع التعليق.","ok"),y();return}if(s==="tpl"){const r=e.tagName==="SELECT"?e.value:e.dataset.kind;await DB.teacher.setTemplate(e.dataset.id,r),g("تم تغيير شكل المخطط.","ok"),y();return}if(s==="opt"){const r=e.dataset.q,p=+e.dataset.i;if(u.quiz[r]&&(u.quiz[r].checked||u.quiz[r].pending))return;u.quiz[r]={pick:p,pending:!0},y(),It(r,p),At(r);return}if(s==="quiz-finish-retry"){nt();return}if(s==="subscribe"){await DB.access.subscribe(e.dataset.subject,e.dataset.plan),g("تم تفعيل الاشتراك (وضع تجريبي).","ok"),__LOC.hash="#/subject/"+e.dataset.subject;return}if(s==="copy-code"){const r=e.dataset.code||"";try{await navigator.clipboard.writeText(r),g("تم نسخ الكود: "+r,"ok")}catch{g("الكود: "+r,"ok")}return}if(s==="focus-code"){const r=E('[data-form="redeem"] input[name="code"]');r&&(r.focus(),r.scrollIntoView({block:"center"}));return}if(s==="quiz-results"){const r=e.dataset.id,p=e.closest(".lrow"),f=document.createElement("div");f.style.cssText="padding:8px 0 12px",f.innerHTML='<div class="hint">بيحمّل نتائج الكويز…</div>',p?p.insertAdjacentElement("afterend",f):(document.getElementById("view")||document.body).appendChild(f);try{const x=await DB.quiz.results(r),_=(await DB.quiz.summary(r)||[])[0]||{},A='<div class="hint" style="margin-bottom:6px">'+T(_.students||0)+" حلوّا · "+T(_.attempts||0)+" محاولة · متوسط أفضل درجة "+T(_.avg_best||0)+"</div>",G=(x||[]).length?'<table style="width:100%;font-size:13px"><thead><tr><th>الطالب</th><th>محاولات</th><th>أفضل درجة</th><th>آخر محاولة</th></tr></thead><tbody>'+x.map(function(B){var ae=B.last_at?new Date(B.last_at).toLocaleString("ar-EG"):"—";return"<tr><td>"+n(B.student||"طالب")+"</td><td>"+T(B.attempts||0)+"</td><td>"+T(B.best_score||0)+" / "+T(B.total||0)+"</td><td>"+n(ae)+"</td></tr>"}).join("")+"</tbody></table>":'<div class="hint">لسه محدش حل الكويز ده.</div>';f.innerHTML=A+G}catch{f.innerHTML='<div class="hint">النتائج لسه مش متفعلة على السيرفر — محتاجة تشغيل migration الصلاحيات.</div>'}return}if(s==="publish"){await DB.teacher.setStatus(e.dataset.id,e.dataset.status),g(e.dataset.status==="published"?"تم النشر.":"تم إلغاء النشر.","ok"),y();return}if(s==="archive"){await DB.teacher.archive(e.dataset.id),g("تمت الأرشفة (مفيش حذف نهائي).","warn"),y();return}if(s==="hide-comment"){await DB.moderation.hide(e.dataset.id,"مخالف لقواعد المنصة"),g("تم إخفاء التعليق (اتسجل في سجل التدقيق).","warn"),y();return}if(s==="unhide-comment"){await DB.moderation.unhide(e.dataset.id),g("تم إرجاع التعليق.","ok"),y();return}if(s==="ban-now"){const r=(__LOC.hash.split("/")[2]||"").split("?")[0];await DB.moderation.ban({subjectId:r,userId:e.dataset.id,reason:"مخالف لقواعد المنصة"}),g("تم حظر الطالب من التعليق على المادة.","warn"),y();return}if(s==="unban"){await DB.moderation.unban(e.dataset.id),g("تم فك الحظر.","ok"),y();return}if(s==="owner-tab"){u.ownerTab=e.dataset.tab,y();return}if(s==="suspend-user"){await DB.admin.setUserStatus(e.dataset.id,e.dataset.status),g(e.dataset.status==="active"?"تم تنشيط الحساب.":"تم إيقاف الحساب.","warn"),y();return}if(s==="archive-subject"){const r=e.closest("div"),p=r?r.querySelector("[name=reason]"):null,f=p?String(p.value||"").trim():"";if(f.length<3)throw new Error("اكتب سبب واضح (3 حروف على الأقل) قبل الإلغاء أو الأرشفة.");const x=e.dataset.status||"archived";await DB.teacher.setStatus(e.dataset.id,x);let j=!0;try{await DB.admin.log({action:x==="draft"?"unpublish":"archive",target:e.dataset.id,entity:"subjects",reason:f})}catch(_){j=!1,console.error("audit_log write failed",_)}g(j?"اتنفذ، والسبب اتسجل في سجل التدقيق.":"اتنفذ — بس تسجيل التدقيق فشل. بلّغ الإدارة.",j?"ok":"err"),y();return}if(s==="toggle-access"){var d=await DB.teacher.setLessonAccess(e.dataset.id,e.dataset.access);g(d===e.dataset.access?"تم تغيير نوع الدرس (مجاني/مدفوع).":"الخادم رفض التغيير — الدرس فضل زي ما هو.",d===e.dataset.access?"ok":"err"),y();return}if(s==="mark-done"){await DB.catalog.markDone(e.dataset.id,e.dataset.done==="1"),y();return}if(s==="print"){window.print();return}if(s==="demo"){const r=e.dataset.role,p={student:["sara@mail.com","12345678"],teacher:["teacher@mail.com","12345678"],admin:["admin@mail.com","12345678"]}[r],f=E("#loginForm");f&&(f.identifier.value=p[0],f.password.value=p[1]),await DB.auth.signIn(p[0],p[1]),g("أهلاً بيك — دخلت كـ"+z(r),"ok"),__LOC.hash="#/home";return}}catch(r){g(I(r),"err")}});function q(t,e,s){var a=t&&t.querySelector?t.querySelector(".auth-err"):null,i=s||I(e);a&&(a.textContent=i,a.className="auth-err"+(s?" ok":""),a.style.display="block");try{g(i,s?"ok":"err")}catch{}return i}async function et(t){if(t.__busy)return;const e=t.dataset.form,s=t.querySelector("button[type=submit]"),a=r=>t[r]?t[r].value:"",i=Array.from(t.querySelectorAll("[required]")).find(r=>!String(r.value||"").trim());if(i){i.focus(),g("املا الحقول المطلوبة الأول.","warn");return}t.__busy=!0;var l=t.querySelector(".auth-err");l&&(l.style.display="none",l.textContent="");try{if(s&&(s.disabled=!0),e==="login")try{await DB.auth.signIn(a("identifier"),a("password")),g("أهلاً بيك 👋","ok"),__LOC.hash="#/home",y()}catch(r){q(t,r);try{t.querySelector('[name="password"]').focus()}catch{}}else if(e==="forgot")try{await DB.auth.recover(a("identifier"),ft()),q(t,null,"لو الإيميل ده متسجّل عندنا، هيوصلك حالًا لينك تعيّن بيه كلمة سر جديدة. بص في صندوق الوارد (أو Spam) — اللينك صالح لمدة ساعة."),t.querySelector('[name="identifier"]').value=""}catch(r){q(t,r)}else if(e==="newpass"){var c=a("password"),v=a("password2");if(String(c).length<8){q(t,null,"كلمة السر لازم ٨ حروف على الأقل.");return}if(c!==v){q(t,null,"كلمتين السر مش متطابقتين.");return}try{await DB.auth.changePassword(c),q(t,null,"تم تعيين كلمة السر الجديدة ✅ — بنفتح لوحتك…"),setTimeout(function(){__LOC.hash="#/home",y()},900)}catch(r){q(t,r)}}else if(e==="signup")await DB.auth.signUp({name:a("name"),identifier:a("identifier"),password:a("password"),role:a("role"),stage:a("stage"),grade:a("grade")}),g("تم إنشاء الحساب.","ok"),__LOC.hash="#/stage/"+(a("stage")||"prep"),y();else if(e==="comment"){const r=u.drawer||{};await DB.comments.add({lessonId:t.dataset.lesson,blockRef:r.block||"general",body:a("body")}),t.reset(),g("تم إضافة تعليقك.","ok"),y()}else if(e==="redeem")await DB.access.redeem(a("code")),g("تم تفعيل الكود ✅","ok"),y();else if(e==="save-profile"){var m=DB.auth.current(),b=String(a("name")||"").trim(),h=String(a("phone")||"").trim();if(b.length<3)throw new Error("الاسم لازم ٣ حروف على الأقل.");await window.SBDB.rest("profiles?id=eq."+m.id,{method:"PATCH",prefer:"return=minimal",body:{full_name:b,phone:h||null}}),m.name=b,m.phone=h,g("تم حفظ التغييرات.","ok"),document.querySelectorAll(".who b").forEach(function(r){r.textContent=b});var d=document.querySelector("#view .page-head h1");d&&(d.textContent=b)}else if(e==="change-pass"){var c=a("p1"),v=a("p2");if(c.length<8)throw new Error("كلمة السر لازم ٨ حروف على الأقل.");if(c!==v)throw new Error("كلمتين السر مش متطابقتين.");await DB.auth.changePassword(c),t.reset(),g("تم تغيير كلمة السر.","ok")}else if(e==="subject"){const r=await DB.teacher.createSubject({title:a("title"),grade:a("grade"),term:a("term"),description:a("description")});g("تم إنشاء المادة كمسودة.","ok"),__LOC.hash="#/teacher/"+r.id}else if(e==="unit")await DB.teacher.addUnit({subjectId:t.dataset.subject,title:a("title"),pages:a("pages"),big:a("big")}),g("تمت إضافة الوحدة.","ok"),y();else if(e==="lesson")await DB.teacher.addLesson({subjectId:t.dataset.subject,unitId:a("unit"),title:a("title"),pages:a("pages")}),g("تمت إضافة الدرس (مسودة).","ok"),y();else if(e==="video")await DB.media.set({lessonId:t.dataset.lesson,part:a("part"),title:a("title"),youtubeId:rt(a("youtube"))}),g("تم حفظ مكان الفيديو.","ok"),y();else if(e==="ban")await DB.moderation.ban({subjectId:t.dataset.subject,userId:a("student"),reason:a("reason")}),g("تم حظر الطالب من التعليق على المادة دي.","warn"),y();else if(e==="upload-draft"){const r=t.querySelector("input[type=file]");let p=a("text");if(r&&r.files&&r.files[0]&&(p=await r.files[0].text()),!String(p||"").trim())throw new Error("مفيش محتوى — الصق النص أو ارفع ملف.");const f=IMPORTER.parse(p);if(!f.units.length)throw new Error("الملف مش مفهوم. لازم تبدأ بعناوين: الوحدة 1: ثم الدرس 1.1: — نزّل القالب النموذجي لو محتاج.");const x=a("title")==="__new"?a("title_new")||"":a("title");if(!x)throw new Error("اكتب اسم المادة.");const j=await DB.teacher.createSubject({title:x,grade:a("grade"),term:a("term"),description:a("note")});let _=0;for(const A of f.units){const G=await DB.teacher.addUnit({subjectId:j.id,title:A.title,pages:A.pages,big:A.big});for(const B of A.lessons)await DB.teacher.addLesson({subjectId:j.id,unitId:G.id,title:B.title,pages:B.pages,code:B.code,content:{blocks:B.blocks||[],infographics:[],cards:B.cards||[]},practice:B.practice||[]}),_++}g('اتعملت مادة "'+x+'" كمسودة بـ'+_+" درس.","ok"),__LOC.hash="#/teacher/"+j.id;return}else if(e==="admin-import"){const r=a("text"),p=t.querySelector("input[type=file]");let f=r;!f&&p&&p.files&&p.files[0]&&(f=await p.files[0].text());const x=IMPORTER.parse(f);u.preview=Object.assign({},x,{title:a("title")||"مادة جديدة",grade:a("grade"),term:a("term"),description:a("description")}),g("تم التحويل: "+x.stats.units+" وحدة، "+x.stats.lessons+" درس.","ok"),y()}else if(e==="admin-import-save"){const r=u.preview;if(!r)throw new Error("مفيش محتوى محوّل.");const p=await DB.teacher.createSubject({title:r.title,grade:r.grade,term:r.term,description:r.description});let f=0;for(const x of r.units){const j=await DB.teacher.addUnit({subjectId:p.id,title:x.title,pages:x.pages,big:x.big});for(const _ of x.lessons)await DB.teacher.addLesson({subjectId:p.id,unitId:j.id,title:_.title,pages:_.pages,code:_.code,content:{blocks:_.blocks||[],infographics:[],cards:_.cards||[]},practice:_.practice||[]}),f++}u.preview=null,g("اتعملت المادة بـ"+f+" درس (مسودة). راجعها وبعدين انشرها.","ok"),__LOC.hash="#/teacher/"+p.id}else if(e==="gen-code"){const r=await DB.codes.create({subjectId:t.dataset.subject,days:+a("days")||30,maxUses:+a("maxUses")||1,expiresAt:a("expires")||null});g("تم إنشاء الكود: "+(r&&r.code?r.code:""),"ok"),y()}else if(e==="codes"){const r=await DB.admin.createCodes({subjectId:a("subject"),days:+a("days"),count:+a("count"),maxUses:+a("maxUses")});g("تم توليد "+r.length+" كود.","ok"),y()}else if(e==="import"){const r=a("text"),p=t.querySelector("input[type=file]");let f=r;!f&&p&&p.files&&p.files[0]&&(f=await p.files[0].text());const x=IMPORTER.parse(f);u.preview=Object.assign({},x,{subjectId:t.dataset.subject,unitId:a("unit")}),g("تم التحويل: "+x.stats.units+" وحدة، "+x.stats.lessons+" درس.","ok"),y()}else if(e==="import-save"){const r=u.preview;if(!r)throw new Error("مفيش محتوى محوّل.");let p=0,f=0;for(const x of r.units){let j=f===0&&r.unitId&&r.unitId!=="new"?r.unitId:null;j||(j=(await DB.teacher.addUnit({subjectId:r.subjectId,title:x.title||"وحدة جديدة",pages:x.pages||"",big:x.big||""})).id);for(const _ of x.lessons)await DB.teacher.addLesson({subjectId:r.subjectId,unitId:j,title:_.title,pages:_.pages,code:_.code,content:{blocks:_.blocks||[],infographics:[],cards:_.cards||[]},practice:_.practice||[]}),p++;f++}u.preview=null,g("تم حفظ "+p+" درس في المادة.","ok"),__LOC.hash="#/teacher/"+r.subjectId}}catch(r){g(I(r),"err")}finally{s&&(s.disabled=!1),t.__busy=!1}}document.addEventListener("submit",t=>{const e=t.target.closest("form[data-form]");e&&(t.preventDefault(),et(e))}),document.addEventListener("click",t=>{const e=t.target.closest('button[type="submit"]');if(!e||e.disabled)return;const s=e.closest("form[data-form]");s&&(t.preventDefault(),et(s))}),window.addEventListener("hashchange",()=>{u.drawer=null,u.tab="شرح",y()});async function mt(){const t=u.loginMode==="up";return`<div class="auth">
      <div class="brandside">
        <div>
          <div class="logo" style="color:#fff;font-size:18px"><img class="mark-img" src="./img/logo-ref.png" srcset="./img/logo-ref.png 1x, ./img/logo-ref@2x.png 2x" alt="Mr.learning" width="88" height="88" decoding="async" fetchpriority="high"></div>
          <h2 style="margin-top:34px">مقرر المحاسبة التفاعلي<br>بقى منصة كاملة</h2>
          <p>دروس وإنفوجرافيك وكويزات وفيديوهات شرح — للطالب حساب، وللمعلم لوحة يضيف منها مادته.</p>
          <div class="feat">
            <div><i>${$("lock")}</i><span>دخول بالإيميل</span></div>
            <div><i>${$("film")}</i><span>فيديو شرح لكل جزء + تعليقات على أي سطر</span></div>
            <div><i>${$("teacher")}</i><span>المعلم يضيف مادته وأداة تحوّل ملفه لنفس التنسيق</span></div>
            <div><i>${$("shield")}</i><span>محدش يقدر يمسح بيانات حد تاني — محفوظة في سجل</span></div>
          </div>
        </div>
        <div style="font-size:12px;color:#99f6e4">${window.SB_LIVE?"نسخة حية · متوصل بالسيرفر (بيانات حقيقية) · آخر تحديث 3 ديسمبر 2026، 10:45 م":"نسخة تجريبية — البيانات بتتخزن على الجهاز ده بس"}</div>
      </div>
      <div class="authside"><div class="authbox">
        <h3 style="font-size:22px">${t?"إنشاء حساب جديد":"تسجيل الدخول"}</h3>
        <p class="sub" style="margin-bottom:16px">${t?"طالب أو معلم — الإدارة بتفعّل المواد.":"ادخل بالإيميل والباسورد."}</p>
        <div class="seg">
          <button data-act="login-mode" data-mode="in" class="${t?"":"on"}">دخول</button>
          <button data-act="login-mode" data-mode="up" class="${t?"on":""}">حساب جديد</button>
        </div>
        ${t?`
        <form data-form="signup">
          <div class="field"><label>الاسم</label><input name="name" placeholder="مثال: سارة محمد" required></div>
          <div class="field"><label>الإيميل</label><input name="identifier" inputmode="email" dir="ltr" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="username" placeholder="name@mail.com" required></div>
          <div class="field"><label>الباسورد</label><input name="password" type="password" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="6 حروف على الأقل" required></div>
          <div class="field"><label>أنا</label><select name="role"><option value="student">طالب</option><option value="teacher">معلم</option></select></div>
          <div class="field"><label>المرحلة</label><select name="stage"><option value="primary">ابتدائي</option><option value="prep">إعدادي</option><option value="sec">ثانوي</option><option value="acc">محاسبة</option></select></div>
          <div class="field"><label>الصف</label><select name="grade"><option value="أولى ابتدائي">أولى ابتدائي</option><option value="الأول الإعدادي">الأول الإعدادي</option><option value="الثاني الإعدادي">الثاني الإعدادي</option><option value="الثالث الإعدادي">الثالث الإعدادي</option><option value="الأول الثانوي">الأول الثانوي</option><option value="الثاني الثانوي">الثاني الثانوي</option><option value="الثالث الثانوي">الثالث الثانوي</option><option value="الثانية الثانوية — البكالوريا المصرية">الثانية الثانوية — البكالوريا المصرية</option></select></div>
          <button class="btn btn-primary" type="submit" style="width:100%">إنشاء الحساب</button>
        </form>`:`
        <form id="loginForm" data-form="login">
          <div class="field"><label>الإيميل</label><input name="identifier" inputmode="email" dir="ltr" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="username" placeholder="name@mail.com" required></div>
          <div class="field"><label>الباسورد</label><input name="password" type="password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="••••••••" required></div>
          <div class="auth-err" id="loginErr" role="alert" aria-live="assertive" style="display:none"></div>
          <button class="btn btn-primary" type="submit" style="width:100%">دخول</button>
          <div style="text-align:center;margin-top:12px"><a href="#/forgot" class="hint" style="font-weight:800;color:var(--brand-700);text-decoration:none">نسيت الباسورد؟</a></div>
        </form>
        ${window.SB_LIVE?"":`<div style="margin-top:16px">
          <div class="hint" style="margin-bottom:6px">دخول فوري بحساب جاهز (ضغطة واحدة):</div>
          <div class="demo">
            <button data-act="demo" data-role="student">طالب</button>
            <button data-act="demo" data-role="teacher">معلم</button>
            <button data-act="demo" data-role="admin">إدارة</button>
          </div>
          <div class="hint" style="margin-top:8px">الباسورد للكل: 12345678</div>
        </div>`}`}
        <div class="small-note" style="margin-top:18px">${window.SB_LIVE?"حسابك محفوظ على السيرفر، والباسورد مشفّر — مش على جهازك.":"في النسخة الحقيقية: تأكيد الإيميل/OTP على الموبايل، وباسورد مشفر — مش مخزّن على الجهاز."}</div>
      </div></div>
    </div>`}function ft(){try{var t=new URL(location.href);return t.origin+t.pathname}catch{return"https://artsmido-max.github.io/mrlearning/"}}function X(t,e,s){return`<div class="auth">
      <div class="brandside">
        <div>
          <div class="logo" style="color:#fff;font-size:18px"><img class="mark-img" src="./img/logo-ref.png" srcset="./img/logo-ref.png 1x, ./img/logo-ref@2x.png 2x" alt="Mr.learning" width="88" height="88" decoding="async" fetchpriority="high"></div>
          <h2 style="margin-top:34px">حسابك على Mr.learning</h2>
          <p>الدروس والتمارين وفيديوهات الشرح في مكان واحد — وحسابك محفوظ على السيرفر.</p>
          <div class="feat">
            <div><i>${$("lock")}</i><span>دخول بالإيميل والباسورد المشفّر</span></div>
            <div><i>${$("shield")}</i><span>محدش يقدر يفتح حسابك غيرك</span></div>
          </div>
        </div>
        <div style="font-size:12px;color:#99f6e4">Mr.learning — رياضيات لكل المراحل</div>
      </div>
      <div class="authside"><div class="authbox">
        <h3 style="font-size:22px">${t}</h3>
        <p class="sub" style="margin-bottom:16px">${e}</p>
        ${s}
      </div></div>
    </div>`}async function gt(){return X("استعادة كلمة السر","اكتب الإيميل اللي سجلت بيه، وهنبعتلك لينك تعيّن بيه كلمة سر جديدة.",`<form data-form="forgot">
        <div class="field"><label>الإيميل</label><input name="identifier" inputmode="email" dir="ltr" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="username" placeholder="name@mail.com" required></div>
        <div class="auth-err" id="forgotMsg" role="alert" aria-live="assertive" style="display:none"></div>
        <button class="btn btn-primary" type="submit" style="width:100%">ابعت لينك الاستعادة</button>
      </form>
      <div style="text-align:center;margin-top:14px"><a href="#/login" class="hint" style="font-weight:800;color:var(--brand-700);text-decoration:none">رجوع لتسجيل الدخول</a></div>`)}async function yt(){var t=null;try{t=DB.auth.current()}catch{t=null}return t?X("كلمة سر جديدة","اكتب كلمة السر الجديدة لحسابك"+(t.name?" ("+n(t.name)+")":"")+".",`<form data-form="newpass">
        <div class="field"><label>كلمة السر الجديدة</label><input name="password" type="password" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="٨ حروف على الأقل" required></div>
        <div class="field"><label>تأكيد كلمة السر</label><input name="password2" type="password" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="اكتبها تاني" required></div>
        <div class="auth-err" id="newpassErr" role="alert" aria-live="assertive" style="display:none"></div>
        <button class="btn btn-primary" type="submit" style="width:100%">احفظ كلمة السر</button>
      </form>`):X("لينك الاستعادة","اللينك ده مش صالح أو انتهت صلاحيته.",`<div class="auth-err" style="display:block;margin-bottom:12px">اطلب لينك جديد وهنبعتهولك على الإيميل.</div>
         <a class="btn btn-primary" href="#/forgot" style="width:100%">اطلب لينك جديد</a>
         <div style="text-align:center;margin-top:14px"><a href="#/login" class="hint" style="font-weight:800;color:var(--brand-700);text-decoration:none">رجوع لتسجيل الدخول</a></div>`)}function at(t){window.__lbCount=t>0?"أول "+w(t):"مفيش";var e=document.getElementById("lb-count");e&&(e.textContent=window.__lbCount)}async function V(){var t=document.getElementById("lb-list");if(t){for(var c=null,e=0;e<5;)try{c=await(window.SBDB&&window.SBDB.rest)("rpc/leaderboard",{method:"POST",body:{p_limit:5}});break}catch{c=null,e+=1,await new Promise(function(d){setTimeout(d,700)})}if(t=document.getElementById("lb-list")||t,Array.isArray(c)&&c.length){var s=c.filter(function(h){var d=String(h&&h.name||"");return d.indexOf("@")===-1&&!/(test|trial|admin)/i.test(d)});window.__lbHtml=s.length?s.map(function(h,d){return'<div class="lb-row"><b class="lb-n">'+w(d+1)+'</b><span class="lb-t">'+n(h.name||"طالب")+'</span><b class="lb-c">'+w(h.completed||0)+"</b></div>"}).join(""):'<div class="sub" style="padding:10px 0">مفيش طلاب في الترتيب لسه.</div>',t.innerHTML=window.__lbHtml,at(s.length);return}t=document.getElementById("lb-list")||t;var a=[];try{a=await(window.SBDB&&window.SBDB.rest)("lesson_progress?select=user_id,completed_at&limit=2000")}catch{t.innerHTML='<div class="sub" style="padding:8px 0">الترتيب العام مش متاح لحسابك دلوقتي.</div>';return}if(!Array.isArray(a)||!a.length){t.innerHTML='<div class="sub" style="padding:8px 0">لسه مفيش بيانات كفاية للترتيب.</div>';return}var i={},l=[];a.forEach(function(h){!h||!h.user_id||(i[h.user_id]||(i[h.user_id]=0,l.push(h.user_id)),i[h.user_id]+=1)}),l.sort(function(h,d){return i[d]-i[h]});var c=l.slice(0,5),v={};try{v=await D(c.concat(o.profile?[o.profile.id]:[]))}catch{}var m=o.profile?o.profile.id:"",b=l.indexOf(m)+1;t.innerHTML=c.map(function(h,d){var r=v[h]&&v[h].full_name||(h===m?"أنت":"طالب");return'<div class="lb-row '+(h===m?"me":"")+'"><b class="lb-n">'+w(d+1)+'</b><span class="lb-t">'+n(r)+'</span><b class="lb-c">'+w(i[h])+"</b></div>"}).join(""),b>5&&(t.innerHTML+='<div class="lb-row me"><b class="lb-n">'+w(b)+'</b><span class="lb-t">أنت</span><b class="lb-c">'+w(i[m]||0)+"</b></div>"),at(t.querySelectorAll(".lb-row").length)}}function $t(t){try{return Number(t||0).toLocaleString("ar-EG")}catch{return String(t||0)}}function w(t){return $t(t)}const P={primary:{title:"ابتدائي",match:t=>/ابتدائ/.test(t)},prep:{title:"إعدادي",match:t=>/إعداد/.test(t)},sec:{title:"ثانوي",match:t=>/ثانو/.test(t)&&!/بكالوريا/.test(t)},acc:{title:"البكالوريا / محاسبة",match:t=>/بكالوريا|محاسب/.test(t)}},wt={primary:["أولى ابتدائي","تانية ابتدائي","تالتة ابتدائي","رابع ابتدائي","خامس ابتدائي","سادس ابتدائي"],prep:["الأول الإعدادي","الثاني الإعدادي","الثالث الإعدادي"],sec:["الأول الثانوي","الثاني الثانوي","الثالث الثانوي"],acc:["الثانية الثانوية — البكالوريا المصرية"]};async function xt(t){const e=String(t||"").trim(),s=/ابتدائ/.test(e)?"primary":/إعداد/.test(e)?"prep":/ثانوي|بكالوريا/.test(e)?"sec":"acc";let a="الرياضيات",i=0;try{const c=(await DB.catalog.subjects()||[]).filter(function(v){return String(v.grade||"").trim()===e});c.length&&(a=c[0].title||a,i=c[0].lessons_count||0)}catch{}return`
      <div class="stage-${s} soon-page">
        <div class="page-head">
          <div>
            <div class="eyebrow">المراحل · ${n(P[s].title)}</div>
            <h1 class="h1">${n(e)}</h1>
            <div class="sub">صفحة الصف دي لسه بتتجهّز.</div>
          </div>
        </div>
        <div class="soon-hero">
          <div class="soon-hero-badge">قريبًا</div>
          <h2>${n(a)} — ${n(e)}</h2>
          <p>${i?"في "+w(i)+" درس متاح في الصف ده.":"الدروس جاية قريب."}</p>
        </div>
        <div class="subj-grid" style="margin-top:16px">
          <div class="card pad"><div class="hint">المادة</div><h3 style="margin:6px 0 0;font-size:17px;color:var(--st-a)">${n(a)}</h3></div>
          <div class="card pad"><div class="hint">عدد الدروس المتاحة</div><h3 style="margin:6px 0 0;font-size:17px;color:var(--st-a)">${i?w(i):"الدروس جاية قريب"}</h3></div>
          <div class="card pad"><div class="hint">الترم</div><h3 style="margin:6px 0 0;font-size:17px;color:var(--st-a)">الترم الأول</h3></div>
        </div>
        <div class="card pad" style="margin-top:14px">
          <div class="hint">عن الصف</div>
          <p style="margin:6px 0 0;line-height:1.9">منهج ${n(a)} لـ${n(e)} — شرح مبسّط، كروت مراجعة، وكويز بعد كل درس. أول ما الدروس تنزل هتلاقيها هنا.</p>
        </div>
        <div class="pill-row" style="margin-top:16px">
          <a class="btn btn-sm" href="#/stage/${s}">رجوع لـ${n(P[s].title)}</a>
          <a class="btn btn-sm btn-primary" href="#/subjects">شوف المواد المتاحة</a>
        </div>
      </div>`}async function N(t){const e=P[t]||P.primary,a=(await DB.catalog.subjects()).filter(function(c){return c.status==="published"&&e.match(String(c.grade||""))}),i={};a.forEach(function(c){i[String(c.grade||"").trim()]=1});const l=(wt[t]||[]).filter(function(c){return!i[c]});return`
      <div class="page-head">
        <div>
          <div class="eyebrow">المراحل</div>
          <h1 class="h1">${n(e.title)}</h1>
          <div class="sub">${w(a.length)} مادة متاحة في المرحلة دي — اختار وابدأ.</div>
        </div>
      </div>
      ${a.length?`<div class="subj-grid">${a.map(function(c){const v=c.lessons_count||0,m=c.done_count||0,b=v?Math.round(m/v*100):0;return`<div class="card pad">
                  <div class="pill-row" style="justify-content:space-between">
                    <span class="chip">${n(c.grade||"")}</span>
                    <span class="chip green">${w(b)}٪</span>
                  </div>
                  <h3 style="margin:8px 0 4px;font-size:17px">${n(c.title)}</h3>
                  <div class="sub">${w(m)} من ${w(v)} درس</div>
                  <div class="bar" style="margin-top:10px"><i style="width:${b}%"></i></div>
                  <a class="btn btn-primary btn-sm" style="margin-top:12px" href="#/subject/${c.id}">افتح المادة</a>
                </div>`}).join("")}</div>`:'<div class="card pad empty">مفيش مواد منشورة في المرحلة دي لسه.</div>'}
      ${l.length?`<div class="eyebrow" style="margin:22px 0 10px">صفوف بنجهّزها</div><div class="subj-grid">${l.map(function(c){return`<a class="card pad soon-card stage-${t}" href="#/soon/${encodeURIComponent(c)}" style="text-decoration:none;display:block">
                  <div class="pill-row" style="justify-content:space-between">
                    <span class="chip" style="background:var(--st-t);color:var(--st-a)">${n(c)}</span>
                    <span class="soon-badge">قريبًا</span>
                  </div>
                  <h3 style="margin:8px 0 4px;font-size:17px;color:var(--st-a)">الرياضيات</h3>
                  <div class="sub">الدروس جاية قريب</div>
                </a>`}).join("")}</div>`:""}`}async function st(){DB.auth.current();const e=(await DB.catalog.subjects()).filter(s=>s.status==="published");return`
      <div class="page-head">
        <div>
          <div class="eyebrow">المواد</div>
          <h1 class="h1">كل موادك</h1>
          <div class="sub">${w(e.length)} مادة متاحة — اختار وابدأ.</div>
        </div>
      </div>
      <div class="subj-grid">
        ${e.map(function(s){const a=s.lessons_count||0,i=s.done_count||0,l=a?Math.round(i/a*100):0;return`<div class="card pad">
              <div class="pill-row" style="justify-content:space-between">
                <span class="chip">${n(s.grade||"")}</span>
                <span class="chip green">${w(l)}٪</span>
              </div>
              <h3 style="margin:8px 0 4px;font-size:17px">${n(s.title)}</h3>
              <div class="sub">${w(i)} من ${w(a)} درس</div>
              <div class="bar" style="margin-top:10px"><i style="width:${l}%"></i></div>
              <a class="btn btn-primary btn-sm" style="margin-top:12px" href="#/subject/${s.id}">افتح المادة</a>
            </div>`}).join("")}
      </div>`}async function it(){const t=DB.auth.current(),e=await DB.catalog.subjects(),s=(await DB.access.mine()).filter(i=>new Date(i.ends_at)>new Date),a=e.filter(i=>i.status==="published").sort(function(i,l){var c=function(h){var d=(h.slug||"")+" "+(h.grade||"");return/accounting|محاسب/.test(d)?3:/ابتدائ|primary/.test(d)?0:/إعدادي|prep/.test(d)?1:/ثانو|sec/.test(d)?2:3},v=function(h){var d=String(h.grade||h.slug||""),r=d.match(/[0-9]+/),p=r?parseInt(r[0],10):99;return/أولى|الأول|اول/.test(d)&&(p=Math.min(p,1)),/تانية|الثاني|تاني/.test(d)&&(p=Math.min(p,2)),/تالتة|الثالث|ثالث/.test(d)&&(p=Math.min(p,3)),/رابعة|الرابع/.test(d)&&(p=Math.min(p,4)),/خامسة|الخامس/.test(d)&&(p=Math.min(p,5)),/سادسة|السادس/.test(d)&&(p=Math.min(p,6)),p},m=c(i)-c(l);if(m)return m;var b=v(i)-v(l);return b||String(i.title||"").localeCompare(String(l.title||""),"ar")});return`
      <div class="page-head">
        <div>
          <div class="eyebrow">لوحة الطالب</div>
          <h1 class="h1">أهلاً ${n(t.name.split(" ")[0])}</h1>
          <div class="sub">${t.role==="student"?"كمّل من حيث ما وقفت.":"أنت داخل بصلاحيات "+z(t.role)+"."}</div>
        </div>
        <div class="spacer"></div>
        ${s.length?`<span class="chip green">اشتراك فعّال لحد ${new Date(s[0].ends_at).toLocaleDateString("ar-EG",{day:"numeric",month:"long",year:"numeric"})}</span>`:'<span class="chip">الخطة المجانية</span>'}
      </div>
      ${(()=>{const i=a.reduce((b,h)=>b+(h.lessons_count||0),0),l=a.reduce((b,h)=>b+(h.done_count||0),0),c=i?Math.round(l/i*100):0,v=a.filter(b=>(b.done_count||0)<(b.lessons_count||0))[0]||a[0],m=v&&v.lessons_count?Math.round((v.done_count||0)/v.lessons_count*100):0;return`<div class="home-wrap">
        <div class="card pad home-next">
          <div class="pill-row" style="justify-content:space-between">
            <span class="eyebrow">أكمل الدرس</span>
            <span class="chip">${v?n(v.grade):""}</span>
          </div>
          <h3 style="margin:8px 0 4px;font-size:19px">${v?n(v.title):"مفيش مواد متاحة"}</h3>
          <div class="sub">${v?`خلصت ${w(v.done_count||0)} من ${w(v.lessons_count||0)} درس`:""}</div>
          <div class="dash-next-row">
            <div class="ring" style="--p:${m}"><b>${w(m)}٪</b></div>
            <div style="flex:1;min-width:0">
              <div class="bar"><i style="width:${m}%"></i></div>
              <a class="btn btn-primary btn-sm" style="margin-top:10px" href="${v?"#/subject/"+v.id:"#/home"}">كمّل الدرس</a>
            </div>
          </div>
        </div>
        <div class="home-side">
          <div class="card pad">
            <div class="eyebrow">تقدّمك</div>
            <div class="dash-prog">
              <div class="ring ring-lg" style="--p:${c}"><b>${w(c)}٪</b></div>
              <div>
                <b style="display:block;font-size:15px">${w(l)} من ${w(i)} درس</b>
                <span class="sub">على مستوى كل موادك</span>
              </div>
            </div>
          </div>
          <div class="card pad">
            <div class="pill-row" style="justify-content:space-between"><span class="eyebrow">المتصدرين</span><span class="chip" id="lb-count">${window.__lbCount||"أول ٥"}</span></div>
            <div id="lb-list" class="lb-list">${window.__lbHtml||'<div class="sub" style="padding:8px 0">بنحسب الترتيب…</div>'}</div>
          </div>
        </div>
      </div>`})()}
      <div class="stat-row home-stats">
        <div class="stat"><b>${w(a.length)}</b><span>مادة متاحة لك</span></div>
        <div class="stat"><b>${w(a.reduce((i,l)=>i+(l.lessons_count||0),0))}</b><span>درس في مكتبتك</span></div>
        <div class="stat"><b>${w(a.reduce((i,l)=>i+(l.done_count||0),0))}</b><span>درس خلصته</span></div>
        <div class="stat"><b>${w(s.length)}</b><span>اشتراك فعّال</span></div>
      </div>
      ${s.length||t.role!=="student"?"":`<div class="card pad home-pay" style="margin-bottom:16px;display:flex;gap:12px;align-items:center;flex-wrap:wrap">
        <div style="flex:1;min-width:220px"><b>أنت على الخطة المجانية</b><div class="sub">الدرس الأول مفتوح كامل (شرح، إنفوجرافيك، كويز، تعليقات). الترقية تفتح باقي الدروس وفيديوهات الشرح.</div></div>
        <a class="btn btn-primary btn-sm" href="#/paywall/${a[0]?a[0].id:"s-acc"}">شوف خطط الترقية</a>
      </div>`}
      ${a.length>1?'<div class="grid g2 home-subj">':""}
        ${a.length>1?a.map(i=>`
          <div class="card pad">
            <div class="pill-row" style="justify-content:space-between">
              <span class="chip">${L(i.units_count)} · ${M(i.lessons_count)}</span>
              ${i.subscribed?'<span class="chip green">مشترك</span>':'<span class="chip">الدرس الأول مجاني</span>'}
            </div>
            <h3 style="margin:10px 0 4px;font-size:18px">${n(i.title)}</h3>
            <div class="sub">${n(i.grade)} · ${n(i.term)}</div>
            <p class="sub" style="margin-top:8px">${n(i.description||"")}</p>
            <div style="height:8px;border-radius:99px;background:#eef2f6;overflow:hidden;margin:12px 0 6px">
              <i style="display:block;height:100%;width:${i.lessons_count?Math.round(i.done_count/i.lessons_count*100):0}%;background:linear-gradient(90deg,#0d9488,#14b8a6)"></i>
            </div>
            <div class="hint">خلصت ${i.done_count} من ${M(i.lessons_count)}</div>
            <div class="pill-row" style="margin-top:12px">
              <a class="btn btn-primary btn-sm" href="#/subject/${i.id}">افتح المادة</a>
              ${i.can_manage?`<a class="btn btn-sm" href="#/teacher/${i.id}">إدارة المادة</a>`:""}
            </div>
          </div>`).join(""):""}
      ${a.length>1?"</div>":""}
      ${t.role==="teacher"||t.role==="admin"?`
      <div class="grid g2" style="margin-top:16px">
        <div class="card pad">
          <span class="chip violet">معلم</span>
          <h3 style="margin:8px 0 4px">لوحة المعلم</h3>
          <p class="sub">أضف مادة، وحدات ودروس، وحوّل ملفك لنفس تنسيق البرنامج بالذكاء الاصطناعي.</p>
          <a class="btn btn-primary btn-sm" href="#/teacher">افتح لوحة المعلم</a>
        </div>
        ${t.role==="admin"?`<div class="card pad">
          <span class="chip amber">إدارة</span>
          <h3 style="margin:8px 0 4px">لوحة التحكم</h3>
          <p class="sub">نشر المواد، أكواد التفعيل، وسجل التدقيق (كل محاولة حذف أو تعديل).</p>
          <a class="btn btn-primary btn-sm" href="#/admin">افتح لوحة التحكم</a>
        </div>`:""}
      </div>`:""}`}async function _t(t){const e=await DB.catalog.subject(t),s=e.plans||[],a=s.find(l=>l.id==="free")||{name:"مجاني"},i=s.filter(l=>l.id!=="free");return`
      <div class="page-head"><div>
        <div class="eyebrow">الترقية</div>
        <h1 class="h1">اختار خطتك في ${n(e.title)}</h1>
        <div class="sub">التسجيل مجاني، والدرس الأول مفتوح. الترقية تفتح باقي المحتوى — والدفع يتفعّل وقت ما تحب.</div>
      </div></div>
      <div class="grid g2">
        <div class="card pad">
          <span class="chip">الخطة الحالية</span>
          <h3 style="margin:8px 0 4px">${n(a.name)}</h3>
          <div class="sub">تسجيل مجاني بالإيميل أو الموبايل، ويفتح:</div>
          <ul class="ul" style="font-size:13px">
            <li>الدرس الأول كامل (شرح + إنفوجرافيك + كويز + ورقة عمل)</li>
            <li>التعليق على أي جزء في الدروس المفتوحة</li>
            <li>حفظ تقدمك</li>
          </ul>
          <div style="font-weight:900;font-size:20px">مجانًا</div>
        </div>
        <div class="card pad" style="border-color:var(--brand-100);background:linear-gradient(180deg,var(--brand-50),#fff)">
          <span class="chip amber">الترقية</span>
          <h3 style="margin:8px 0 10px">تفتح باقي ${M(e.lessons_count)}</h3>
          ${i.map(l=>`
            <div style="border:1px solid var(--line);border-radius:14px;padding:13px;margin-bottom:9px;display:flex;align-items:center;gap:12px;background:#fff">
              <div style="flex:1"><b>${n(l.name)}</b><div class="hint">${l.days} يوم · كل الدروس + فيديوهات الشرح + التعليقات</div></div>
              <div style="font-weight:900;font-size:17px">${l.price} <small>ج.م</small></div>
              ${window.SB_LIVE?'<button class="btn btn-primary btn-sm" data-act="focus-code">فعّل بكود</button>':`<button class="btn btn-primary btn-sm" data-act="subscribe" data-subject="${e.id}" data-plan="${l.id}">ترقية</button>`}
            </div>`).join("")}
          <div class="small-note">الأسعار أمثلة بتتعدل من لوحة التحكم. بوابة الدفع (فوري/بيموب) تتوصل في مرحلة لوحدها — الترقية دلوقتي بكود تفعيل، ونفس الكود بيشتغل بعد ما الدفع يتوصل.</div>
        </div>
      </div>
      <div class="grid g2" style="margin-top:16px">
        <div class="card pad">
          <h3 style="margin-bottom:10px">عندك كود ترقية؟</h3>
          <form data-form="redeem">
            <div class="field"><label>الكود</label><input name="code" placeholder="ACC-XXXX-XXXX-XXXX" style="direction:ltr;text-align:center;letter-spacing:1px"></div>
            <button class="btn btn-primary" type="submit" style="width:100%">تفعيل الكود</button>
          </form>
          <div class="hint" style="margin-top:8px">${window.SB_LIVE?"الكود بيجي من معلم المادة أو من الإدارة.":'كود تجريبي: <b class="mono">ACC-TRIAL-2026</b>'}</div>
        </div>
        <div class="card pad">
          <h3 style="margin-bottom:10px">ليه الترقية منفصلة عن الدفع؟</h3>
          <div class="sub">المنصة بتسجّل الترقية في قاعدة البيانات (subscriptions + activation_codes). لما تقرر بوابة الدفع، بنربطها بنفس الجدول — من غير ما نعيد بناء المحتوى أو الصلاحيات.</div>
        </div>
      </div>`}async function kt(){const t=DB.auth.current(),e=await DB.access.mine();return`
      <div class="me-page">
      <div class="page-head"><div><div class="eyebrow">حسابي</div><h1 class="h1">${n(t.name)}</h1>
      <div class="sub">${z(t.role)}</div></div></div>
      <div class="grid g2">
        <div class="card pad">
          <h3 style="margin-bottom:10px">بيانات الحساب</h3>
          <form data-form="save-profile">
            <div class="field"><label for="me-name">الاسم</label><input id="me-name" name="name" value="${n(t.name)}" autocomplete="name" required></div>
            <div class="field"><label for="me-phone">الموبايل</label><input id="me-phone" name="phone" value="${n(t.phone||"")}" placeholder="01xxxxxxxxx" inputmode="tel" dir="ltr" autocomplete="tel"></div>
            <div class="field"><label for="me-email">الإيميل (للقراءة فقط)</label><input id="me-email" value="${n(t.email||"—")}" readonly dir="ltr"></div>
            <div class="pill-row"><button class="btn btn-primary btn-sm" type="submit">حفظ التغييرات</button>
            <button class="btn btn-sm" type="button" data-act="logout">تسجيل خروج</button></div>
          </form>
          <div class="me-sep"></div>
          <details class="me-det">
            <summary>تغيير كلمة السر</summary>
            <form data-form="change-pass">
              <div class="field"><label for="me-p1">كلمة السر الجديدة</label><input id="me-p1" name="p1" type="password" minlength="8" autocomplete="new-password" required></div>
              <div class="field"><label for="me-p2">تأكيد كلمة السر</label><input id="me-p2" name="p2" type="password" minlength="8" autocomplete="new-password" required></div>
              <button class="btn btn-sm" type="submit">تغيير كلمة السر</button>
            </form>
          </details>
          <div class="me-sep"></div>
          <button class="btn btn-sm me-danger" type="button" data-act="request-delete">طلب حذف الحساب</button>
          <div class="hint" style="margin-top:6px">الحذف مش فوري: الطلب بيتسجل والمراجعة بتمسح البيانات بعد المراجعة.</div>
        </div>
        <div class="card pad">
          <h3 style="margin-bottom:10px">اشتراكاتي</h3>
          ${e.length?e.map(s=>`<div style="display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:9px 0">
            <div style="flex:1"><b>${n(s.subject?s.subject.title:"")}</b><div class="hint">لحد ${new Date(s.ends_at).toLocaleDateString("ar-EG")}</div></div>
            <span class="chip ${new Date(s.ends_at)>new Date?"green":"red"}">${new Date(s.ends_at)>new Date?"فعّال":"منتهي"}</span>
          </div>`).join(""):'<div class="me-empty"><b>مفيش اشتراكات لحد الآن</b><span>الدرس الأول في كل مادة مجاني — ابدأ منه، والترقية بتفتح باقي الدروس.</span><a class="btn btn-primary btn-sm" href="#/home">تصفح المواد</a></div>'}
        </div>
      </div></div>`}function jt(t){const e=i=>String(i??"").replace(/[0-9]/g,l=>"٠١٢٣٤٥٦٧٨٩".charAt(+l)),s="<style>.prs{background:#0A2E4A;color:#F4FAFF;border-radius:22px;padding:16px;direction:rtl}.prs-hero{background:radial-gradient(760px 420px at 85% -20%,rgba(255,107,44,.22),transparent 62%);border-radius:18px;padding:16px;margin:0 0 14px}.prs-chip{display:inline-block;padding:5px 12px;border-radius:99px;background:rgba(250,204,21,.14);border:1px solid rgba(250,204,21,.55);color:#FACC15;font-size:12px;font-weight:900}.prs-h1{font-size:24px;font-weight:900;color:#fff;margin:10px 0 6px;line-height:1.4}.prs-h1 b{color:#FACC15}.prs-sub{color:#CFE6F5;font-size:13.5px;line-height:1.9;margin:0 0 12px}.prs-stats{display:flex;gap:8px;flex-wrap:wrap}.prs-stat{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:12px;padding:7px 12px;font-size:12px;font-weight:800;color:#DDEFFA}.prs-stat b{display:block;color:#FACC15;font-size:17px;line-height:1.3}.prs-sec h2{font-size:17px;font-weight:900;color:#fff;margin:14px 0 10px}.prs-row{display:flex;align-items:center;gap:12px;background:#fff;border-radius:16px;padding:11px 13px;margin-bottom:9px;border:1px solid #E3F0F8;color:#0B2A42}.prs-num{flex:none;width:46px;height:46px;border-radius:12px;display:grid;place-items:center;font-weight:900;font-size:15px;background:linear-gradient(135deg,#FACC15,#F59E0B);color:#3A2B00}.prs-t{display:block;font-weight:900;font-size:15px;color:#0B2A42;line-height:1.45}.prs-m{display:block;font-size:11.5px;color:#5B7A93;font-weight:800;margin-top:3px}.prs-go{margin-inline-start:auto;background:#0A2E4A;color:#FACC15;border-radius:10px;padding:9px 12px;font-size:12px;font-weight:900;white-space:nowrap}</style>",a=t.units.map(i=>{const l=i.lessons.map(c=>'<a class="prs-row" href="#/lesson/math-primary-1/'+encodeURIComponent(c.code)+'"><span class="prs-num">'+e(String(c.code).replace(".","-"))+'</span><span><span class="prs-t">'+n(c.title)+'</span><span class="prs-m">صفحة '+n(e(c.pages)||"—")+(c.access==="free"?" · مجاني":"")+'</span></span><span class="prs-go">شوف الدرس</span></a>').join("");return'<div class="prs-sec"><h2>الوحدة '+e(i.n)+": "+n(i.title)+"</h2>"+l+"</div>"}).join("");return s+'<div class="prs"><div class="prs-hero"><span class="prs-chip">ابتدائي · '+n(t.grade||"أولى ابتدائي")+'</span><h1 class="prs-h1">'+n(t.title)+"<br><b>"+n(t.term||"")+'</b></h1><p class="prs-sub">'+n(t.description||"")+'</p><div class="prs-stats"><div class="prs-stat"><b>'+e(t.lessons_count)+'</b>درس</div><div class="prs-stat"><b>'+e(t.units.length)+'</b>وحدة</div><div class="prs-stat"><b>مجاني</b>الوحدة الأولى</div></div></div>'+a+"</div>"}async function Bt(t){const e=await DB.catalog.subject(t);if(e.slug==="math-primary-1")return u.primaryShell=!0,jt(e);const s=DB.auth.current(),a=c=>s.role==="admin"||e.owner_id===s.id||e.subscribed||c.access==="free",i=e.lessons_count;let l=0;return e.units.forEach(c=>c.lessons.forEach(v=>{v.done&&l++})),`
      <div class="hero">
        <div class="pill-row">
          <span class="chip" style="background:rgba(255,255,255,.18);color:#fff;border-color:transparent">${n(e.grade)}</span>
          <span class="chip" style="background:rgba(255,255,255,.18);color:#fff;border-color:transparent">${n(e.term)}</span>
          ${e.status!=="published"?'<span class="chip amber">مسودة</span>':""}
        </div>
        <h2 style="margin-top:10px">${n(e.title)}</h2>
        <div style="color:#d1fae5;font-size:13.5px;margin-top:4px">${n(e.description||"")}</div>
        <div class="meta"><span>${L(e.units.length)}</span><span>${M(i)}</span><span>${e.subscribed?"اشتراكك فعّال":"مشتركش"}</span></div>
        <div class="bar"><i style="width:${i?Math.round(l/i*100):0}%"></i></div>
        <div style="color:#d1fae5;font-size:12px;margin-top:6px">خلصت ${l} من ${i}</div>
        <div class="pill-row" style="margin-top:14px">
          ${e.can_manage?`<a class="btn btn-sm" href="#/teacher/${e.id}">إدارة المادة</a>`:""}
          ${!e.subscribed&&s.role==="student"?`<a class="btn btn-sm" href="#/paywall/${e.id}">ترقية لفتح باقي الدروس</a>`:""}
        </div>
      </div>
      <div style="margin-top:18px">
        ${e.units.map((c,v)=>{const m=u.openUnits[c.id]!==!1&&(u.openUnits[c.id]||v===0);return`<div class="unit">
            <div class="unit-head" data-act="toggle-unit" data-unit="${c.id}">
              <div class="unit-num">${c.n}</div>
              <div style="flex:1"><h4>${n(c.title)}</h4><div class="u-meta">${n(c.pages||"")} · ${c.lessons.length} دروس</div></div>
              <span class="chip gray">${m?"▲":"▼"}</span>
            </div>
            ${m?`<div class="unit-body">${c.lessons.map(b=>`
              <div class="lrow" data-act="open-lesson" data-code="${b.code}" data-subject="${e.id}" data-slug="${n(e.slug||"")}">
                <span class="code">${n(b.code)}</span>
                <div class="t">${n(b.title)}<div class="pg">${n(b.pages||"")}</div></div>
                ${b.done?'<span class="chip green">خلصته</span>':""}
                ${b.media&&b.media.length?'<span class="badge">'+$("film",11)+"</span>":""}
                ${b.comments_count?`<span class="badge">${$("comment",11)} ${b.comments_count}</span>`:""}
                ${a(b)?b.access==="free"&&!e.subscribed?'<span class="chip" style="font-size:10px">مجاني</span>':"":'<span class="badge">'+$("lock",11)+" مدفوع</span>"}
              </div>`).join("")}</div>`:""}
          </div>`}).join("")}
      </div>`}async function Dt(t,e){let s=e&&e.get("s")||null;if(s&&!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s))try{const p=await DB.catalog.subjects(),f=(p||[]).filter(function(x){return x.slug===s})[0];s=f?f.id:s}catch{}const a=await DB.catalog.lesson(t,s),i=DB.auth.current()||{};let l=!1;if(i.role==="teacher"||i.role==="admin")try{await DB.lessonVideos.videoUrl(a.code,a.subject&&a.subject.slug||""),l=!0}catch{}const v=[(a.content&&a.content.blocks||[]).length>0,(a.content&&a.content.infographics||[]).length>0,l,(a.practice||[]).length>0,(a.practice||[]).length>0].filter(Boolean).length,m=DB.access.check(a),b=`
      <div class="page-head">
        <div>
          <div class="eyebrow"><a href="#/subject/${a.subject_id}">${n(a.subject.title)}</a> · الوحدة ${a.unit.n}</div>
          <h1 class="h1">${n(a.title)}</h1>
          <div class="sub">درس ${n(a.code)}${a.pages?" · "+n(a.pages):""} ${m.free?"· مفتوح مجانًا":""}
            ${a.needs_teacher&&["teacher","admin"].indexOf(DB.auth.current().role)>=0?'<span class="chip amber" style="margin-inline-start:6px">محتاج مراجعة معلم — محتواه قليل والأسئلة أقل من 5</span>':""}
            ${["teacher","admin"].indexOf(DB.auth.current().role)>=0?'<span class="chip '+(v===5?"green":"")+'" style="margin-inline-start:6px" title="الشرح · الإنفوجرافيك · الفيديو · الكويز · ورقة العمل">اكتمال الدرس '+w(v)+"/٥</span>":""}</div>
        </div>
        <div class="spacer"></div>
        ${m.allowed?`<button class="btn btn-sm ${a.done?"btn-ghost":""}" data-act="mark-done" data-id="${a.id}" data-done="${a.done?"0":"1"}">${a.done?$("check",12)+" خلصته":"علّمه كمكتمل"}</button>`:""}
      </div>`;if(!m.allowed)return b+`
        <div class="lockcard">
          <div class="big" style="color:var(--brand-700)">${$("lock",36)}</div>
          <h3>الدرس ده في الجزء المدفوع</h3>
          <p class="sub" style="max-width:46ch">الخطة المجانية بتفتح الدرس الأول بس. الترقية بتفتح باقي دروس ${n(a.subject.title)}: الشرح، الإنفوجرافيك، أوراق العمل، الكويزات، وفيديوهات الشرح.</p>
          <div class="pill-row">
            <a class="btn btn-primary" href="#/paywall/${a.subject_id}">ترقية الحساب</a>
            <a class="btn" href="#/subject/${a.id}">شوف درس مجاني</a>
          </div>
        </div>`;try{window.__stageFor&&a.subject&&window.__stageFor(a.subject.grade||a.subject.stage||"")}catch{}const h=await DB.comments.counts(a.id),d=`<div class="tabs">${J.map(p=>`<button class="tab ${u.tab===p.k?"active":""}" data-act="tab" data-tab="${p.k}">${p.label}${p.k==="فيديو"&&a.media.length?" ·":""}</button>`).join("")}</div>`;let r="";return u.tab==="شرح"?r=Mt(a,h)+'<div style="margin-top:18px"><div class="eyebrow" style="margin-bottom:8px">المخطط</div>'+qt(a)+'<div class="eyebrow" style="margin:18px 0 8px">الفلاش كاردز</div>'+Lt(a)+"</div>":u.tab==="انفوجرافيك"?r=Et(a):u.tab==="فيديو"?r=Nt(a):u.tab==="كويز"?r=Ot(a):r=Tt(a),b+'<div class="stage-surface">'+d+`<div class="lesson-grid">
      <div>${r}</div>
      <aside class="side-comments">${Gt(a.id,"all","كل التعليقات")}</aside>
    </div>
    </div>
    <div class="pill-row" style="margin-top:16px;justify-content:space-between">
      ${a.prev?`<a class="btn btn-sm" href="#/lesson/${a.subject.slug}/${encodeURIComponent(a.prev.code)}">→ ${n(a.prev.title)}</a>`:"<span></span>"}
      ${a.next?`<a class="btn btn-sm btn-primary" href="#/lesson/${a.subject.slug}/${encodeURIComponent(a.next.code)}">${n(a.next.title)} ←</a>`:"<span></span>"}
    </div>`}function St(t,e,s,a){const i=a&&a[e]?a[e]:0;return`<div class="b-tools"><button class="b-btn" data-act="open-comments" data-lesson="${t.id}" data-block="${e}" data-label="${n(s)}">${$("comment",11)} ${i?i+" تعليق":"علّق"}</button></div>`}function Mt(t,e){const s=t.content.blocks||[];return s.length?'<div class="card pad">'+s.map((a,i)=>{const l="b:"+i,c="سطر "+(i+1);let v="";return a.t==="def"?v=`<div class="def">${k(a.x)}</div>`:a.t==="note"?v=`<div class="note"><b>ملاحظة: </b>${k(a.x)}</div>`:a.t==="ul"?v=`<ul class="ul">${(a.x||[]).map(m=>`<li>${k(m)}</li>`).join("")}</ul>`:a.t==="tbl"?v=`<table class="tbl"><thead><tr>${(a.head||[]).map(m=>`<th>${n(m)}</th>`).join("")}</tr></thead><tbody>${(a.rows||[]).map(m=>`<tr>${m.map(b=>`<td>${k(b)}</td>`).join("")}</tr>`).join("")}</tbody></table>`:v=`<p>${k(a.x)}</p>`,`<div class="block">${St(t,l,c,e)}${v}</div>`}).join("")+`<div class="sep"></div><div class="pill-row"><button class="btn btn-sm" data-act="open-comments" data-lesson="${t.id}" data-block="general" data-label="تعليق عام على الدرس">${$("comment",11)} أضف تعليق على الدرس</button></div></div>`:'<div class="card pad empty">مفيش شرح مكتوب للدرس ده لسه.</div>'}const S=(t,e)=>{const s=String(t||"").replace(/\s+/g," ").trim();if(s.length<=e)return s;const a=s.slice(0,e),i=a.lastIndexOf(" ");return(i>e*.6?a.slice(0,i):a).replace(/[،.:؛]$/,"")+"…"};function zt(t){const e=t.content||{},s=e.blocks||[],a=[],i=s.filter(r=>r.t==="p"&&r.x),l=s.find(r=>r.t==="def"&&r.x),c=s.filter(r=>r.t==="ul"),v=s.filter(r=>r.t==="tbl"),m=s.find(r=>r.t==="note"&&r.x),b=e.cards||[],h=(((e.infographics||[])[0]||{}).cards||[]).filter(r=>r.h);if(l?a.push({t:"المفهوم",c:"teal",leaves:[S(l.x,90)]}):i.length&&a.push({t:"المفهوم",c:"teal",leaves:[S(i[0].x,90)]}),c.length){const r=c.reduce((p,f)=>p.concat(f.x||[]),[]).slice(0,4).map(p=>S(p,55));r.length&&a.push({t:"النقاط الأساسية",c:"emerald",leaves:r})}v.slice(0,2).forEach(r=>{const p=(r.rows||[]).map(f=>S(f[0],45)).slice(0,4);p.length&&a.push({t:r.head&&r.head[0]||"جدول",c:"amber",leaves:p})}),m&&a.push({t:"مثال من الكتاب",c:"violet",leaves:[S(m.x,95)]});const d=l?i:i.slice(1);if(d.length&&a.length<5&&a.push({t:"من نص الدرس",c:"emerald",leaves:d.slice(0,3).map(r=>S(r.x,60))}),h.length&&a.length<5&&a.push({t:"أفكار الدرس",c:"violet",leaves:h.map(r=>S(r.h,40)).slice(0,4)}),b.length){const r=b.slice(0,3).map(p=>S(p[0],50)).filter(Boolean);r.length&&a.push({t:"أسئلة للمراجعة",c:"sky",leaves:r})}if((t.practice||[]).length&&a.push({t:"كويز الدرس",c:"rose",leaves:[t.practice.length+" أسئلة تفاعلية","بتصحيح وتفسير فوري"]}),a.length<3&&i.length){const r=String(i[0].x).split(/[.؟!،]\s*/).map(p=>p.trim()).filter(p=>p.length>12).slice(0,4).map(p=>S(p,45));r.length>=2&&a.push({t:"المطلوب منك",c:"amber",leaves:r})}return a.length<3&&e.sim&&a.push({t:"تدريب تفاعلي",c:"rose",leaves:["افتح تبويب الورقة وحل خطوة بخطوة","النتيجة بتتحفظ مع تقدّمك"]}),{center:t.title,code:t.code,pages:t.pages,branches:a.filter(r=>r.leaves.length).slice(0,6)}}function qt(t){const e=t.template||"radial",s=DB.auth.current(),a=s&&(s.role==="admin"||t.subject&&t.subject.owner_id===s.id)?`<div class="tpl-row">
      <span class="hint" style="font-weight:700">شكل المخطط:</span>
      ${DIAGRAMS.TYPES.map(l=>`<button class="tpl-btn ${l.k===e?"on":""}" data-act="tpl" data-id="${t.id}" data-kind="${l.k}">${l.name}</button>`).join("")}
    </div>`:"",i=e==="radial"&&window.NB?window.NB.boardFor(t,t.subject):"";return i?a+'<div class="card pad">'+i+"</div>":a+DIAGRAMS.render(e,zt(t))}function Et(t,e){const s=t.content.infographics||[],a=String(t.subject&&t.subject.grade||"")+" "+String(t.subject&&t.subject.slug||""),i=/accounting|محاسب/.test(a)?"acc":/ابتدائ/.test(a)?"primary":/إعداد/.test(a)?"prep":/ثانوي|بكالوريا/.test(a)?"sec":"acc",l=window.NB&&window.NB.boardFor?window.NB.boardFor(t,t.subject):"",c=l?`<div class="card pad nb-stage-${i}" style="margin-bottom:14px">${l}</div>`:"";return c||(s.length?c+s.map((v,m)=>{const b=/^#[0-9a-f]{6}$/i.test(String(v.accent||""))?String(v.accent):"";return`<div class="card pad" style="margin-bottom:14px">
      <div class="pill-row" style="justify-content:space-between">
        <div><div class="eyebrow">${n(v.unitLabel||"")}</div><h3 style="font-size:17px">${n(v.title||"")}</h3>
        <div class="hint">${n(v.subtitle||"")}</div></div>
        <button class="b-btn" data-act="open-comments" data-lesson="${t.id}" data-block="info:${m}" data-label="إنفوجرافيك: ${n(v.title||"")}">${$("comment",11)} علّق على الإنفوجرافيك</button>
      </div>
      <div class="info-grid" style="margin-top:12px">
        ${(v.cards||[]).map(h=>`<div class="icard"${b?` style="border-color:${b}55"`:""}>
          <div class="n"${b?` style="background:${b}1f;color:${b}"`:""}>${n(h.n)}</div><h5>${n(h.h)}</h5><p>${k(h.b)}</p>
          <div style="margin-top:8px"><button class="b-btn" data-act="open-comments" data-lesson="${t.id}" data-block="info:${m}:${n(h.n)}" data-label="كارت ${n(h.n)}: ${n(h.h)}">${$("comment",11)}</button></div>
        </div>`).join("")}
      </div></div>`}).join(""):'<div class="card pad empty">الإنفوجرافيك لسه ما اتعملش للدرس ده.</div>')}function Lt(t,e){const s=t.content.cards||[];return s.length?`<div class="card pad"><div class="pill-row" style="justify-content:space-between;margin-bottom:10px">
      <div><b>${s.length} كارت</b> <span class="hint">اضغط على الكارت يظهر الجواب</span></div>
      <button class="b-btn" data-act="open-comments" data-lesson="${t.id}" data-block="cards" data-label="الفلاش كاردز">${$("comment",11)} تعليقات</button></div>
      <div class="flash">${s.map(a=>`<div class="flip" data-act="flip"><div class="q">${n(a[0])}</div><div class="a">${k(a[1])}</div></div>`).join("")}</div></div>`:'<div class="card pad empty">مفيش فلاش كاردز للدرس ده.</div>'}function Tt(t){const e=t.practice||[],s=function(){try{return localStorage.getItem("ws_done_"+t.id)==="1"}catch{return!1}}();return`<div class="card pad">
      <div class="pill-row" style="justify-content:space-between;margin-bottom:10px">
        <div><b>ورقة عمل: ${n(t.title)}</b><div class="hint">${n(t.pages||"")} · ${e.length} سؤال${s?' · <b style="color:#0E9F6E">خلصتها</b>':""}</div></div>
        <button class="btn btn-sm" data-act="print">${$("print",12)} طباعة / PDF</button>
      </div>
      ${e.length?e.map((a,i)=>`<div style="border-bottom:1px solid var(--line);padding:10px 0">
        <div style="font-weight:700;font-size:13.5px">${i+1}. ${n(a.q)}</div>
        <div class="hint" style="margin-top:4px">${(a.o||[]).map((l,c)=>["أ","ب","ج","د"][c]+") "+n(l[0])).join("   ")}</div>
        <div class="pill-row" style="margin-top:6px"><button class="btn btn-sm" type="button" data-act="ws-reveal" data-i="${i}">اعرض الإجابة</button></div>
        <div class="ws-ans" id="ws-ans-${i}" hidden style="margin-top:6px;padding:8px 10px;border-radius:10px;background:#F1F8F5;font-size:13px;font-weight:700">الإجابة: ${n(["أ","ب","ج","د"][a.a]||"—")}${a.e?" · "+n(a.e):""}</div>
      </div>`).join(""):'<div class="empty">مفيش أسئلة على الدرس ده.</div>'}
      ${e.length?`<div class="pill-row" style="margin-top:12px;justify-content:flex-end"><button class="btn ${s?"btn-ghost":"btn-primary"} btn-sm" type="button" data-act="ws-done" data-id="${t.id}" data-done="${s?"1":"0"}">${s?$("check",12)+" خلصتها":"خلّصت الورقة"}</button></div>`:""}
    </div>`}function Ct(t){for(var e=(t.o||[]).length,s=String(t.id||t.q||""),a=5381,i=0;i<s.length;i++)a=(a<<5)+a+s.charCodeAt(i)|0;a=a>>>0;for(var l=[],c=0;c<e;c++)l.push(c);for(var v=e-1;v>0;v--){a=a+1831565813|0;var m=Math.imul(a^a>>>15,1|a);m=m+Math.imul(m^m>>>7,61|m)^m;var b=((m^m>>>14)>>>0)/4294967296,h=Math.floor(b*(v+1)),d=l[v];l[v]=l[h],l[h]=d}return l}function F(t){u.__qT&&u.__qT[t]&&(clearTimeout(u.__qT[t]),delete u.__qT[t])}function At(t){u.__qT=u.__qT||{},F(t),u.__qT[t]=setTimeout(function(){u.quiz[t]&&u.quiz[t].pending&&(delete u.quiz[t],y(),g("الطلب اتأخر. جرّب تاني.","warn"))},2e4)}async function nt(){if(!(!u.__attempt||u.__finishing)){u.__finishing=!0,y();try{var t=await DB.quiz.finish(u.__attempt);t&&typeof t.score<"u"?(u.__attempt=null,u.__finishFailed=!1,g("تم تسجيل درجتك: "+t.score+" من "+(t.total||0),"ok")):(u.__finishFailed=!0,g("مقدرناش نسجّل درجتك دلوقتي. اضغط «جرّب تسجيل الدرجة تاني».","warn"))}catch{u.__finishFailed=!0,g("مقدرناش نسجّل درجتك دلوقتي. اضغط «جرّب تسجيل الدرجة تاني».","warn")}u.__finishing=!1,y()}}async function It(t,e){try{var s=u.__ql,a=u.__items||[];if(!s||!s.id||!a.length){F(t),delete u.quiz[t],y();return}if(!DB.auth.current()){F(t),u.quiz[t]={pick:e,checked:!0,guest:!0},y();return}if(u.__attempt||(u.__attempt=await DB.quiz.start(s.id,s.total)),!u.__attempt)throw new Error("no-attempt");var i=await DB.quiz.answerRpc(u.__attempt,t,e);if(!i||typeof i.is_correct>"u")throw new Error("no-result");F(t),u.quiz[t]={pick:e,checked:!0,ok:!!i.is_correct,ans:i.correct_index,exp:i.explanation||""},y();var l=a.every(function(c){var v=u.quiz[c.id];return v&&v.checked&&!v.guest});l&&await nt()}catch{F(t),delete u.quiz[t],y(),g("مقدرناش نتأكد من الإجابة دلوقتي. جرّب تاني.","warn")}}function Ot(t){const e=t.practice||[];if(u.__ql&&u.__ql.id!==t.id&&(u.__attempt=null,u.__finishFailed=!1),u.__ql={id:t.id,total:e.length},u.__items=e,!e.length)return'<div class="card pad empty">مفيش كويز على الدرس ده لسه.</div>';let s=0,a=0;return e.forEach(i=>{const l=u.quiz[i.id];l&&l.checked&&!l.guest&&(a++,l.ok&&s++)}),`<div class="card pad">
      <div class="pill-row" style="justify-content:space-between;margin-bottom:12px">
        <div><b>كويز الدرس</b><div class="hint">${e.length} أسئلة اختيار من متعدد</div></div>
        <span class="chip ${a===e.length?s===e.length?"green":"amber":"gray"}">${a?s+" / "+e.length:"لسه مبدءتش"}</span>
      </div>
      ${e.map(i=>{const l=u.quiz[i.id]||{},c=Ct(i);return`<div class="q"><div class="qq">${R(i.q)}</div>
          ${c.map((v,m)=>`<div class="opt ${l.checked&&!l.guest?v===l.ans?"ok":l.pick===v?"bad":"":l.pick===v?"sel":""}" data-act="opt" data-q="${i.id}" data-i="${v}"><span class="k">${["أ","ب","ج","د"][m]}</span><span>${R(((i.o||[])[v]||[""])[0])}</span></div>`).join("")}
          ${l.checked?`<div class="exp">${l.guest?"سجّل دخولك عشان تشوف إجابتك صح ولا غلط، وتشوف التفسير.":(l.ok?"صح. ":"غلط — الإجابة الصح: "+["أ","ب","ج","د"][c.indexOf(l.ans)]+". ")+n(l.exp||"")}</div>`:l.pending?'<div class="exp">بنراجع إجابتك…</div>':""}
        </div>`}).join("")}
      ${a===e.length&&u.__finishFailed?`<div class="pill-row" style="margin-top:12px"><button class="btn btn-primary btn-sm" type="button" data-act="quiz-finish-retry">${u.__finishing?"بنسجّل…":"جرّب تسجيل الدرجة تاني"}</button></div>`:""}
    </div>`}var Ft={2.1:1,2.2:1,2.3:1,2.4:1,2.5:1};function Pt(t){return'<div class="video" style="margin-bottom:12px"><video controls preload="auto" playsinline controlslist="nodownload" disablepictureinpicture style="width:100%;border-radius:12px;background:#000;display:block"'+(Ft[String(t.code)]?' poster="./videos/lesson-'+String(t.code).replace(".","-")+'.jpg"':"")+' data-local-video="'+n(String(t.code))+"|"+n(t.subject&&t.subject.slug||"")+'"></video><div class="cap"><b>'+n(t.title||"فيديو الشرح")+"</b><span></span></div></div>"}function Nt(t){const e=t.media||[],s=DB.auth.current().role==="admin"||t.subject.owner_id===DB.auth.current().id;return`<div class="card pad">
      <h3 style="margin-bottom:10px">فيديوهات الشرح</h3>
      ${Pt(t)}
      ${e.filter(function(a){return!!a.youtube_id}).length?e.filter(function(a){return!!a.youtube_id}).map(a=>`
        <div class="video ${a.youtube_id?"":"empty"}" style="margin-bottom:12px">
          <div class="frame">
            <span class="tag chip">${n(a.part||"شرح")}</span>
            ${a.youtube_id?`<iframe src="https://www.youtube-nocookie.com/embed/${n(a.youtube_id)}" title="${n(a.title||"")}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe>`:`<div class="play" data-act="open-comments" data-lesson="${t.id}" data-block="video" data-label="فيديو الشرح">${$("film",18)}</div>`}
          </div>
          <div class="cap"><b style="color:#fff">${n(a.title||"فيديو الشرح")}</b><span>${n(a.duration||"")}</span>
          <span style="margin-inline-start:auto">${a.youtube_id?"يوتيوب غير مدرج":"مكان الفيديو — لسه فاضي"}</span></div>
        </div>`).join(""):""}
      <div class="pill-row" style="margin-top:12px"><button class="btn btn-sm" data-act="open-comments" data-lesson="${t.id}" data-block="video" data-label="فيديو الشرح">💬 تعليقات على الفيديو</button></div>
      ${s?`<div class="sep"></div>
        <details><summary style="cursor:pointer;font-weight:800;font-size:13px">إضافة / تعديل فيديو الدرس</summary>
        <form data-form="video" data-lesson="${t.id}" style="margin-top:10px">
          <div class="grid g2">
            <div class="field"><label>الجزء</label><select name="part">${J.map(a=>`<option>${a.k}</option>`).join("")}</select></div>
            <div class="field"><label>لينك الفيديو من يوتيوب</label><input name="youtube" placeholder="https://youtu.be/XXXXXXXXXXX" dir="ltr"></div>
          </div>
          <div class="field"><label>عنوان الفيديو</label><input name="title" placeholder="فيديو شرح: ..."></div>
          <button class="btn btn-primary btn-sm" type="submit">حفظ</button>
          <div class="hint" style="margin-top:6px">الفيديو يترفع على قناتك على يوتيوب (غير مدرج) واللينك بيتحط هنا — المشغّل جوه الدرس، ومفيش تكلفة استضافة عندنا.</div>
        </form></details>`:""}
    </div>`}function Rt(t){return t.length?(DB.auth.current(),t.map(e=>`<div class="cmt ${e.deleted_at?"deleted":""}">
      <div class="ch">
        <span class="avatar ${e.author_role==="teacher"?"t":e.author_role==="admin"?"a":""}" style="width:22px;height:22px;font-size:10px">${n(H(e.author))}</span>
        <b>${n(e.author)}</b>
        <span class="chip ${U(e.author_role)}" style="font-size:10px;padding:1px 6px">${z(e.author_role)}</span>
        <span class="when">${D(e.created_at)}</span>
      </div>
      <p>${k(e.body)}</p>
      ${e.hidden?`<div class="warnbox" style="margin:6px 0;font-size:11.5px">مخفي ${e.hidden_by_name?"بواسطة "+n(e.hidden_by_name):""}${e.hidden_reason?" — "+n(e.hidden_reason):""}</div>`:""}
      <div class="acts">
        ${e.block_ref&&e.block_ref!=="general"?`<span class="anchor">${n(Ut(e.block_ref))}</span>`:""}
        ${e.deleted_at?`<span class="hint">محذوف ${e.deleted_by_name?"بواسطة "+n(e.deleted_by_name):""} — البيانات محفوظة في السجل</span>`:""}
        ${e.can_hide?`<button class="b-btn" data-act="hide-comment" data-id="${e.id}">${$("shield",11)} إخفاء</button>`:""}
        ${e.can_unhide?`<button class="b-btn" data-act="unhide-comment" data-id="${e.id}">${$("undo",11)} إرجاع</button>`:""}
        ${e.can_delete?`<button class="b-btn" data-act="del-comment" data-id="${e.id}">${$("trash",11)} حذف</button>`:""}
        ${e.can_restore?`<button class="b-btn" data-act="restore-comment" data-id="${e.id}">${$("undo",11)} استرجاع</button>`:""}
      </div></div>`).join("")):'<div class="empty">مفيش تعليقات هنا لسه. كن أول واحد يعلّق.</div>'}function Ut(t){return t.startsWith("b:")?"سطر "+(+t.slice(2)+1):t.startsWith("info:")?"إنفوجرافيك":t==="video"?"فيديو الشرح":t==="cards"?"فلاش كاردز":t}function Ht(){document.querySelectorAll("video[data-local-video]").forEach(function(t){if(t.__h)return;t.__h=1;var e=t.getAttribute("data-local-video")||"",s=e.split("|"),a=0,i=DB.lessonVideos?DB.lessonVideos.videoUrl(s[0],s[1]||"").catch(function(){}):null;function l(b){var h=t.parentNode&&t.parentNode.querySelector(".cap span");h&&(h.textContent=b)}async function c(b){try{if(!DB.lessonVideos)throw new Error("no media");var h=await DB.lessonVideos.videoUrl(s[0],s[1]||"");i&&(i=null),t.src=h,t.muted=!1,t.volume=1,t.controls=!0,t.addEventListener("loadeddata",function(){if(t.parentNode&&!t.parentNode.querySelector(".sound-hint")&&!t.__playedOnce){var d=document.createElement("button");d.className="sound-hint",d.type="button",d.textContent="▶ اضغط للتشغيل بالصوت",d.style.cssText="position:absolute;top:10px;left:0;right:0;margin:auto;height:max-content;z-index:5;width:max-content;max-width:90%;padding:10px 16px;border-radius:999px;border:0;background:#0d9488;color:#fff;font:800 14px/1.2 system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 20px -8px #000",getComputedStyle(t.parentNode).position==="static"&&(t.parentNode.style.position="relative"),d.addEventListener("click",function(){t.muted=!1,t.volume=1;var r=t.play();r&&r.catch&&r.catch(function(){}),d.remove()}),t.parentNode.appendChild(d)}},{once:!0}),t.addEventListener("playing",function(){t.__playedOnce=1;var d=t.parentNode&&t.parentNode.querySelector(".sound-hint");d&&d.remove()}),b&&t.addEventListener("loadedmetadata",function(){try{t.currentTime=b.t,b.play&&t.play()}catch{}},{once:!0}),clearTimeout(t.__rt),t.__rt=setTimeout(function(){t.__dead||!t.isConnected||c({t:v,play:m})},9e4)}catch{t.__dead=1,t.parentNode&&t.parentNode.classList&&t.parentNode.classList.contains("video")?t.parentNode.innerHTML='<div style="padding:14px;border:1px solid var(--line);border-radius:12px;background:#f8fafc;font-size:13px;color:#475569">الفيديو لسه مش متاح للدرس ده</div>':t.style.display="none"}}t.addEventListener("loadedmetadata",function(){try{var b=t.duration;if(b&&isFinite(b)){var h=Math.floor(b/60),d=Math.round(b%60);l(h+":"+(d<10?"0":"")+d)}}catch{}});var v=0,m=!1;t.addEventListener("timeupdate",function(){t.currentTime>0&&(v=t.currentTime),m=!t.paused}),t.addEventListener("loadeddata",function(){a=0}),t.addEventListener("error",function(){a++<3?c({t:v,play:m}):l("تعذر تشغيل الفيديو، حدّث الصفحة")}),c()})}async function dt(){Ht();const t=Array.from(document.querySelectorAll("[data-comments]"));for(const e of t){const[s,a]=e.dataset.comments.split("|");try{e.innerHTML=Rt(await DB.comments.list(s,a==="all"?null:a))}catch(i){e.innerHTML='<div class="empty">'+n(I(i))+"</div>"}}}function Xt(t,e,s){return`<section class="cmt-inline" id="cmt-inline">
        <div class="dh"><div style="flex:1"><b>التعليقات</b><div class="hint">${n(s||"")}</div></div>
        <button class="btn btn-sm" data-act="close-drawer">× إغلاق</button></div>
        <div class="db" data-comments="${t}|${e}"></div>
        <div class="df"><form data-form="comment" data-lesson="${t}">
          <textarea name="body" placeholder="اكتب تعليقك…" required style="width:100%;min-height:64px;border:1px solid var(--line);border-radius:10px;padding:9px;font-family:inherit;font-size:13px;resize:vertical"></textarea>
          <button class="btn btn-primary btn-sm" type="submit" style="width:100%;margin-top:8px">إرسال التعليق</button>
          <div class="hint" style="margin-top:6px">التعليق بيتسجل باسمك ووقته، ومحدش يقدر يمسحه غيرك (أو الإدارة).</div>
        </form></div>
      </section>`}function Vt(){const t=u.drawer;if(!t||document.getElementById("cmt-inline"))return;const e=t.block||"general",s=Xt(t.lessonId,e,t.label);let a=null;try{const i=document.querySelectorAll('[data-act="open-comments"]');for(const l of i)if((l.dataset.block||"general")===e&&(a=l.closest(".block, .icard, .card, .pill-row"),a))break}catch{}if(a)a.insertAdjacentHTML("afterend",s);else{const i=document.getElementById("view");i&&i.insertAdjacentHTML("afterbegin",s)}try{dt()}catch{}}function Gt(t,e,s){return`<div class="card">
      <div class="pill-row" style="justify-content:space-between;padding:12px 14px;border-bottom:1px solid var(--line)">
        <b style="font-size:13px">${n(s)}</b>
        <button class="b-btn" data-act="open-comments" data-lesson="${t}" data-block="${e}" data-label="${n(s)}">${$("plus",11)} تعليق</button>
      </div>
      <div style="padding:12px 14px;max-height:520px;overflow:auto" data-comments="${t}|${e}"></div>
    </div>`}async function Wt(t){if(t)return Jt(t);if(DB.auth.current().role==="student")throw new Error("لوحة المعلم للمعلمين والإدارة بس.");const e=await DB.teacher.mySubjects();return`
      <div class="page-head">
        <div><div class="eyebrow">لوحة المعلم</div><h1 class="h1">موادي</h1>
        <div class="sub">ارفع ملفك أو الصق المحتوى، والمادة بتتعمل على طول كمسودة تحت إيدك — تراجعها وتنشرها بنفسك.</div></div>
      </div>
      <div class="grid g3" style="margin-bottom:16px">
        <div class="kpi"><b>${e.length}</b><span>مادة</span></div>
        <div class="kpi"><b>${e.reduce((s,a)=>s+a.lessons_count,0)}</b><span>درس</span></div>
        <div class="kpi"><b>${e.reduce((s,a)=>s+a.comments_count,0)}</b><span>تعليق من الطلبة</span></div>
      </div>
      <div class="grid g2">
        ${e.map(s=>`<div class="card pad">
          <div class="pill-row" style="justify-content:space-between">
            <span class="chip ${s.status==="published"?"green":s.status==="archived"?"red":"amber"}">${s.status==="published"?"منشورة":s.status==="archived"?"مؤرشفة":"مسودة"}</span>
            <span class="hint">${L(s.units_count)} · ${M(s.lessons_count)} · ${s.free_count} مجاني</span>
          </div>
          <h3 style="margin:10px 0 4px">${n(s.title)}</h3>
          <div class="sub">${n(s.grade||"")} ${n(s.term||"")}</div>
          <div class="pill-row" style="margin-top:12px">
            <a class="btn btn-primary btn-sm" href="#/teacher/${s.id}">إدارة المحتوى</a>
            ${s.status!=="published"?`<button class="btn btn-sm" data-act="publish" data-id="${s.id}" data-status="published">نشر</button>`:`<button class="btn btn-sm" data-act="publish" data-id="${s.id}" data-status="draft">إلغاء النشر</button>`}
          </div>
        </div>`).join("")}
      </div>
      <div class="card pad" style="margin-top:16px;border-color:var(--brand-100)">
        <h3 style="margin-bottom:6px">${$("plus",16)} أنشئ مادة من ملف</h3>
        <p class="sub">اختار الملف واسم المادة، والمحتوى بيتحوّل لتنسيق المنصة وتتعمل المادة كمسودة تحت إيدك تراجعها وتنشرها.</p>
        <form data-form="upload-draft">           <div class="grid g3">             <div class="field"><label>اسم المادة</label><select name="title" required><option value="">اختار المادة</option>${e.map(s=>`<option value="${n(s.title)}">${n(s.title)}</option>`).join("")}<option value="__new">مادة جديدة</option></select><input name="title_new" placeholder="اسم المادة الجديدة" style="margin-top:8px"></div>             <div class="field"><label>الصف</label><select name="grade"><option value="">اختار الصف</option><option value="أولى ابتدائي">أولى ابتدائي</option><option value="تانية ابتدائي">تانية ابتدائي</option><option value="تالتة ابتدائي">تالتة ابتدائي</option><option value="رابعة ابتدائي">رابعة ابتدائي</option><option value="خامسة ابتدائي">خامسة ابتدائي</option><option value="سادسة ابتدائي">سادسة ابتدائي</option><option value="الأول الإعدادي">الأول الإعدادي</option><option value="الثاني الإعدادي">الثاني الإعدادي</option><option value="الثالث الإعدادي">الثالث الإعدادي</option><option value="الأول الثانوي">الأول الثانوي</option><option value="الثاني الثانوي">الثاني الثانوي</option><option value="الثالث الثانوي">الثالث الثانوي</option></select></div>             <div class="field"><label>الترم</label><select name="term"><option value="">اختار الترم</option><option value="الترم الأول">الترم الأول</option><option value="الترم الثاني">الترم الثاني</option></select></div></div>
          </div>
          <div class="grid g2">
            <div class="field"><label>الملف (نص / Markdown / JSON)</label><input type="file" name="file" accept=".txt,.md,.markdown,.json"></div>
            <div class="field"><label>أو الصق المحتوى</label><textarea name="text" placeholder="الوحدة 1: ...&#10;الدرس 1.1: ..."></textarea></div>
          </div>
          <div class="field"><label>ملاحظات للمراجعة</label><input name="note" placeholder="مثال: الدرس الثالث لسه ناقص"></div>
          <div class="sticky-submit"><a class="btn btn-sm" href="./templates/lesson-template.json" download>تحميل قالب نموذجي</a><button class="btn btn-primary btn-sm" type="submit">أنشئ المادة كمسودة</button></div>
        </form>
      </div>
      <div class="card pad" style="margin-top:16px">
        <h3 style="margin-bottom:10px">إضافة مادة جديدة</h3>
        <form data-form="subject">
          <div class="grid g2">
            <div class="field"><label>اسم المادة</label><input name="title" placeholder="مثال: الاقتصاد" required></div>
            <div class="field"><label>الصف</label><input name="grade" placeholder="الصف الدراسي"></div>
            <div class="field"><label>الترم</label><input name="term" placeholder="الترم الأول"></div>
            <div class="field"><label>وصف قصير</label><input name="description" placeholder="عن المادة في سطر"></div>
          </div>
          <button class="btn btn-primary" type="submit">إنشاء المادة (مسودة)</button>
        </form>
      </div>`}async function Jt(t){const e=await DB.catalog.subject(t);if(!e.can_manage)throw new Error("المادة دي مش بتاعتك — مينفعش تعدل فيها.");const s=e.units.reduce((p,f)=>p+f.lessons.length,0),a=e.units.reduce((p,f)=>p.concat(f.lessons.map(x=>x.id)),[]),i=[],l=await Promise.all([DB.moderation.list(e.id),DB.codes.list(e.id),DB.auth.current().role==="admin"?DB.admin.users():Promise.resolve([]),DB.comments.listMany(a.slice(0,6)).catch(function(){return[]})]);(l[3]||[]).forEach(function(p){i.push(p)}),i.sort((p,f)=>new Date(f.created_at)-new Date(p.created_at)),i.splice(8);const c=l[0],v=l[1],m=l[2],b={},h={},d=m.length?m:i.filter(function(p){return p.author_role==="student"&&p.user_id&&!h[p.user_id]&&(h[p.user_id]=1)}).map(function(p){return{id:p.user_id,name:p.author||"طالب",role:"student"}});i.forEach(p=>{p.author_role==="student"&&(b[p.user_id]=!0)});const r=d.filter(p=>p.role==="student").sort((p,f)=>(b[f.id]?1:0)-(b[p.id]?1:0));return`
      <div class="page-head">
        <div><div class="eyebrow"><a href="#/teacher">لوحة المعلم</a> · إدارة المادة</div>
        <h1 class="h1">${n(e.title)}</h1>
        <div class="sub">${L(e.units.length)} · ${M(s)} · صاحبها: ${n(e.owner)}</div></div>
        <div class="spacer"></div>
        <div class="pill-row">
          <span class="chip ${e.status==="published"?"green":"amber"}">${e.status==="published"?"منشورة":"مسودة"}</span>
          ${e.status==="published"?`<button class="btn btn-sm" data-act="publish" data-id="${e.id}" data-status="draft">إلغاء النشر</button>`:`<button class="btn btn-primary btn-sm" data-act="publish" data-id="${e.id}" data-status="published">نشر المادة</button>`}
          <a class="btn btn-sm" href="#/subject/${e.id}">معاينة كطالب</a>
        </div>
      </div>
      <div class="grid g2">
        <div>
          ${e.units.map(p=>`<div class="unit">
            <div class="unit-head"><div class="unit-num">${p.n}</div>
              <div style="flex:1"><h4>${n(p.title)}</h4><div class="u-meta">${n(p.pages||"")} · ${p.lessons.length} دروس</div></div></div>
            <div class="unit-body">${p.lessons.map(f=>`<div class="lrow">
              <span class="code">${n(f.code)}</span>
              <div class="t">${n(f.title)}<div class="pg">${n(f.pages||"")} · ${(f.content.blocks||[]).length} فقرة · ${(f.content.cards||[]).length} كارت · ${(f.practice||[]).length} سؤال</div></div>
              <button class="b-btn" data-act="toggle-access" data-id="${f.id}" data-access="${f.access==="free"?"paid":"free"}" title="اضغط لتغيير النوع">${f.access==="free"?"مجاني":"مدفوع"}</button>
              <button class="b-btn" data-act="quiz-results" data-id="${f.id}" title="نتائج الكويز">نتائج الكويز</button>
              <select data-act="tpl" data-id="${f.id}" style="font-size:11px;border-radius:8px;padding:4px 6px">
                ${DIAGRAMS.TYPES.map(x=>`<option value="${x.k}" ${(f.template||"radial")===x.k?"selected":""}>${x.short}</option>`).join("")}
              </select>
              <span class="chip ${f.status==="published"?"green":"gray"}" style="font-size:10px">${f.status==="published"?"منشور":"مسودة"}</span>
            </div>`).join("")||'<div class="empty">مفيش دروس في الوحدة دي.</div>'}</div>
          </div>`).join("")||'<div class="card pad empty">مفيش وحدات. ابدأ بإضافة وحدة.</div>'}
          <div class="card pad" style="margin-top:12px">
            <h3 style="margin-bottom:10px">إضافة وحدة</h3>
            <form data-form="unit" data-subject="${e.id}">
              <div class="grid g2">
                <div class="field"><label>عنوان الوحدة</label><input name="title" placeholder="الوحدة 1: ..." required></div>
                <div class="field"><label>الصفحات</label><input name="pages" placeholder="ص 11 - 34"></div>
              </div>
              <div class="field"><label>الفكرة الكبيرة</label><input name="big" placeholder="سطر واحد يلخص الوحدة"></div>
              <button class="btn btn-primary btn-sm" type="submit">إضافة الوحدة</button>
            </form>
          </div>
        </div>
        <div>
          <div class="card pad" style="margin-bottom:12px">
            <h3 style="margin-bottom:6px">${$("shield",16)} الإشراف على التعليقات</h3>
            <p class="sub">إخفاء تعليق مخالف، أو حظر طالب من التعليق على المادة دي. مفيش حذف نهائي — الإدارة تقدر ترجع أي إجراء.</p>
            <div class="sep"></div>
            <b style="font-size:13px">آخر التعليقات</b>
            <div style="margin-top:8px;max-height:260px;overflow:auto">
              ${i.length?i.map(p=>`<div class="cmt ${p.hidden?"deleted":""}">
                <div class="ch"><b>${n(p.author)}</b><span class="chip ${U(p.author_role)}" style="font-size:10px;padding:1px 6px">${z(p.author_role)}</span><span class="when">${D(p.created_at)}</span></div>
                <p>${k(p.body)}</p>
                <div class="acts">
                  ${p.hidden?`<span class="chip red" style="font-size:10px">مخفي</span><button class="b-btn" data-act="unhide-comment" data-id="${p.id}">${$("undo",11)} إرجاع</button>`:`<button class="b-btn" data-act="hide-comment" data-id="${p.id}">${$("shield",11)} إخفاء</button>`}
                  ${p.author_role==="student"?`<button class="b-btn" data-act="ban-now" data-id="${p.user_id}">حظر الطالب</button>`:""}
                </div></div>`).join(""):'<div class="empty">مفيش تعليقات على المادة دي.</div>'}
            </div>
            <div class="sep"></div>
            <b style="font-size:13px">المحظورون (${c.length})</b>
            ${c.length?c.map(p=>`<div style="display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:7px 0">
              <div style="flex:1"><b style="font-size:12.5px">${n(p.student)}</b><div class="hint">${n(p.reason)} · ${D(p.created_at)}</div></div>
              <button class="b-btn" data-act="unban" data-id="${p.id}">فك الحظر</button>
            </div>`).join(""):'<div class="hint" style="margin:6px 0">مفيش طلبة محظورين.</div>'}
            <form data-form="ban" data-subject="${e.id}" style="margin-top:10px">
              <div class="grid g2">
                <div class="field"><label>حظر طالب</label><select name="student">${r.map(p=>`<option value="${p.id}">${n(p.name)}</option>`).join("")}</select></div>
                <div class="field"><label>السبب</label><input name="reason" placeholder="مثال: إساءة أو كلام خارج الموضوع"></div>
              </div>
              <button class="btn btn-danger btn-sm" type="submit">حظر من التعليق على المادة</button>
            </form>
          </div>
          <div class="card pad">
            <h3 style="margin-bottom:6px">${$("spark",16)} استيراد محتوى من ملف</h3>
            <p class="sub">ارفع ملف (نص/Markdown/JSON) أو الصق المحتوى، والتحويل بيحصل جوه المنصة بدون أي خدمة مدفوعة، وتشوف معاينة قبل الحفظ.</p>
            <form data-form="import" data-subject="${e.id}">
              <div class="field"><label>الملف</label><input type="file" name="file" accept=".txt,.md,.markdown,.json"></div>
              <div class="field"><label>أو الصق المحتوى هنا</label><textarea name="text" placeholder="الوحدة 1: مدخل...&#10;الدرس 1.1: ...&#10;تعريف: ..."></textarea></div>
              <div class="field"><label>ضيف الدروس على وحدة</label>
                <select name="unit"><option value="new">وحدة جديدة (من الملف)</option>${e.units.map(p=>`<option value="${p.id}">${n(p.title)}</option>`).join("")}</select>
              </div>
              <button class="btn btn-primary btn-sm" type="submit" style="width:100%">حوّل وعاين</button>
            </form>
            <div class="small-note" style="margin-top:10px">التنسيق المطلوب: <b>الوحدة 1:</b> ثم <b>الدرس 1.1:</b> ثم العناوين الخمسة: <b>## الشرح</b> · <b>## إنفوجرافيك</b> · <b>## فيديو</b> · <b>## الكويز</b> · <b>## ورقة العمل</b>. وكمان بيقبل الصيغة القديمة: «تعريف:» و«ملاحظة:» و«- » للنقاط و«س: / ج:» للكروت و«كويز:» للأسئلة.</div>
          </div>
          ${Kt(e,v)}
          ${u.preview?Zt():""}
        </div>
      </div>`}function Yt(t){const e=t.max_uses||1,s=(t.used_count||0)>=e,a=t.expires_at&&new Date(t.expires_at).getTime()<Date.now();return s?["خلص","red"]:a?["منتهي","amber"]:["شغال","green"]}function Kt(t,e){return`<div class="card pad" id="codes" style="margin-top:14px;border-color:var(--brand-100)">
      <div class="pill-row" style="justify-content:space-between">
        <h3 style="margin:0">${$("spark",16)} أكواد التفعيل</h3>
        <span class="chip">${e.length} كود</span>
      </div>
      <p class="sub" style="margin:6px 0 10px">الكود بيفتح باقي دروس المادة للطالب لمدة الأيام اللي تحددها، وبيتقفل بعد عدد الاستخدامات.</p>
      <form data-form="gen-code" data-subject="${t.id}">
        <div class="grid g3">
          <div class="field"><label>عدد الأيام</label><input name="days" type="number" min="1" value="30" required></div>
          <div class="field"><label>عدد الاستخدامات</label><input name="maxUses" type="number" min="1" value="5" required></div>
          <div class="field"><label>ينتهي في (اختياري)</label><input name="expires" type="date"></div>
        </div>
        <button class="btn btn-primary btn-sm" type="submit">إنشاء كود</button>
      </form>
      <div class="sep"></div>
      ${e.length?`<div class="tbl-wrap"><table class="data">
        <thead><tr><th>الكود</th><th>الأيام</th><th>الاستخدامات</th><th>الانتهاء</th><th>الإنشاء</th><th>الحالة</th><th></th></tr></thead>
        <tbody>${e.map(s=>{const a=Yt(s);return`<tr>
            <td class="mono" style="font-size:12.5px;letter-spacing:.5px">${n(s.code)}</td>
            <td>${s.days}</td>
            <td>${s.used_count||0} / ${s.max_uses||1}</td>
            <td class="hint">${s.expires_at?D(s.expires_at):"من غير انتهاء"}</td>
            <td class="hint">${D(s.created_at)}</td>
            <td><span class="chip ${a[1]}">${a[0]}</span></td>
            <td><button class="b-btn" data-act="copy-code" data-code="${n(s.code)}">نسخ</button></td>
          </tr>`}).join("")}</tbody></table></div>`:'<div class="empty">مفيش أكواد لسه — اعمل أول كود من الفورم فوق.</div>'}
    </div>`}function Zt(){const t=u.preview,e=t.units[0]||{lessons:[]},s=e.lessons[0]||{blocks:[]};return`<div class="card pad" style="margin-top:12px;border-color:var(--brand-100)">
      <div class="pill-row" style="justify-content:space-between"><b>معاينة قبل الحفظ</b><span class="chip green">${L(t.stats.units)} · ${M(t.stats.lessons)}</span></div>
      ${t.warnings.length?`<div class="warnbox" style="margin-top:8px">${t.warnings.map(n).join("<br>")}</div>`:'<div class="okbox" style="margin-top:8px">الملف اتفهم كامل، مفيش تحذيرات.</div>'}
      ${t.report&&t.report.length?`<div class="warnbox" style="margin-top:8px"><b>أقسام ناقصة:</b><br>${t.report.slice(0,8).map(a=>n("درس "+a.code+" — "+a.missing.join(" · "))).join("<br>")}${t.report.length>8?"<br>… و"+w(t.report.length-8)+" درس كمان":""}</div>`:'<div class="okbox" style="margin-top:8px">الخمسة أقسام موجودة في كل الدروس.</div>'}
      <div class="imp-preview" style="margin-top:10px">
        <div class="eyebrow">${n(e.title||"")}</div>
        <b>${n(s.title||"")}</b>
        <div style="margin-top:6px;font-size:13px">
          ${(s.blocks||[]).slice(0,3).map(a=>a.t==="def"?`<div class="def">${k(a.x)}</div>`:a.t==="ul"?`<ul class="ul">${(a.x||[]).map(i=>`<li>${k(i)}</li>`).join("")}</ul>`:`<p>${k(a.x)}</p>`).join("")}
        </div>
      </div>
      <form data-form="import-save" style="margin-top:10px">
        <button class="btn btn-primary btn-sm" type="submit">حفظ ${t.stats.lessons} درس في المادة</button>
      </form>
    </div>`}function Qt(){const t=u.preview,e=t.units.reduce((s,a)=>s+a.lessons.length,0);return`<div class="imp-preview" style="margin-top:12px">
      <div class="pill-row" style="justify-content:space-between">
        <b>${n(t.title)}</b><span class="chip green">${L(t.units.length)} · ${M(e)}</span>
      </div>
      ${t.warnings.length?`<div class="warnbox" style="margin-top:8px">${t.warnings.map(n).join("<br>")}</div>`:'<div class="okbox" style="margin-top:8px">الملف اتفهم كامل.</div>'}
      <div style="margin-top:8px;font-size:12.5px">${t.units.map(s=>`<div style="border-bottom:1px solid var(--line);padding:5px 0"><b>${n(s.title)}</b> — ${s.lessons.map(a=>n(a.title)).join(" · ")}</div>`).join("")}</div>
      <form data-form="admin-import-save" style="margin-top:10px">
        <button class="btn btn-primary btn-sm" type="submit">إنشاء المادة كمسودة (${e} درس)</button>
        <span class="hint" style="margin-inline-start:8px">بعد الإنشاء تفتح صفحة المادة وتراجعها وتنشرها.</span>
      </form>
    </div>`}async function te(){const t=DB.auth.current();if(t.role!=="admin")throw new Error("لوحة المالك للإدارة بس.");const e=await DB.admin.stats(),s=await DB.catalog.subjects(),a=await DB.admin.codes(),i=await DB.admin.activity(),l=await DB.admin.audit(60),c=await DB.admin.users(),v=await DB.moderation.queue(),m=u.ownerTab||"overview",b=`<div class="tabs">${[["overview","نظرة عامة"],["subjects","المواد"],["users","المستخدمون"],["comments","التعليقات والمراجعة"],["codes","أكواد التفعيل"],["activity","آخر النشاط والمراجعة"],["audit","سجل التدقيق"]].map(([d,r])=>`<button class="tab ${m===d?"active":""}" data-act="owner-tab" data-tab="${d}">${r}${d==="comments"&&v.hidden.length?" · "+v.hidden.length:""}${d==="activity"&&i.filter(p=>p.status!=="published").length?" · "+i.filter(p=>p.status!=="published").length:""}</button>`).join("")}</div>`;let h="";return m==="overview"?h=`
        <div class="grid g3" style="margin-bottom:16px">
          <div class="kpi"><b>${e.students}</b><span>طالب</span></div>
          <div class="kpi"><b>${e.teachers}</b><span>معلم</span></div>
          <div class="kpi"><b>${e.subjects}</b><span>مادة</span></div>
          <div class="kpi"><b>${e.lessons}</b><span>درس</span></div>
          <div class="kpi"><b>${e.comments}</b><span>تعليق ظاهر</span></div>
          <div class="kpi"><b class="${e.denied?"result-denied":""}">${e.denied}</b><span>محاولة مرفوضة</span></div>
        </div>
        <div class="grid g2">
          <div class="card pad">
            <h3 style="margin-bottom:8px">محتاج نظرة</h3>
            <div style="display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:8px 0"><div style="flex:1">تعليقات مخفية</div><span class="chip ${v.hidden.length?"amber":"gray"}">${v.hidden.length}</span></div>
            <div style="display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:8px 0"><div style="flex:1">طلبات معلمين مفتوحة</div><span class="chip ${i.filter(d=>d.status!=="published").length?"amber":"gray"}">${i.filter(d=>d.status!=="published").length}</span></div>
            <div style="display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:8px 0"><div style="flex:1">طلبة محظورين</div><span class="chip ${v.bans.length?"red":"gray"}">${v.bans.length}</span></div>
            <div style="display:flex;gap:8px;align-items:center;padding:8px 0"><div style="flex:1">محاولات مرفوضة</div><span class="chip ${e.denied?"red":"gray"}">${e.denied}</span></div>
          </div>
          <div class="card pad">
            <h3 style="margin-bottom:8px">آخر الحركات</h3>
            ${l.slice(0,6).map(d=>`<div style="display:flex;gap:8px;border-bottom:1px solid var(--line);padding:6px 0;font-size:12px">
              <span class="hint">${D(d.at)}</span><b>${n(d.actor_name)}</b><span style="flex:1">${n(d.action)}</span>
              <span class="${d.result==="denied"?"result-denied":"result-ok"}">${d.result==="denied"?"مرفوض":"تم"}</span></div>`).join("")}
          </div>
        </div>`:m==="subjects"?h=`<div class="card pad">
        <h3 style="margin-bottom:10px">المواد</h3>
        <div class="tbl-wrap"><table class="data">
          <thead><tr><th>المادة</th><th>المعلم</th><th>دروس</th><th>الحالة</th><th>إجراءات</th></tr></thead>
          <tbody>${s.map(d=>`<tr>
            <td><b>${n(d.title)}</b><div class="hint">${n(d.grade||"")}</div></td>
            <td>${n(d.owner)}</td><td>${d.lessons_count}</td>
            <td><span class="chip ${d.status==="published"?"green":"amber"}">${d.status==="published"?"منشورة":"مسودة"}</span></td>
            <td class="pill-row">
              <a class="b-btn" href="#/teacher/${d.id}">إدارة</a>
              ${d.status==="published"?`<button class="b-btn" data-act="publish" data-id="${d.id}" data-status="draft">إلغاء النشر</button>`:`<button class="b-btn" data-act="publish" data-id="${d.id}" data-status="published">نشر</button>`}
              <button class="b-btn" data-act="archive" data-id="${d.id}">أرشفة</button>
            </td></tr>`).join("")}</tbody>
        </table></div>
        <div class="hint" style="margin-top:8px">مفيش زرار "حذف" في المنصة كلها — أرشفة بس، والبيانات تفضل في السجل.</div>
      </div>`:m==="users"?h=`<div class="card pad">
        <h3 style="margin-bottom:10px">المستخدمون (${c.length})</h3>
        <div class="tbl-wrap"><table class="data">
          <thead><tr><th>الاسم</th><th>النوع</th><th>الدخول</th><th>تعليقات</th><th>اشتراك</th><th>حظر</th><th>الحالة</th><th></th></tr></thead>
          <tbody>${c.map(d=>`<tr>
            <td><b>${n(d.name)}</b></td>
            <td><span class="chip ${U(d.role)}">${z(d.role)}</span></td>
            <td class="hint" dir="ltr">${n(d.email||d.phone||"")}</td>
            <td>${d.comments}</td><td>${d.subs}</td><td>${d.bans}</td>
            <td><span class="chip ${d.status==="active"?"green":"red"}">${d.status==="active"?"نشط":"موقوف"}</span></td>
            <td>${d.id===t.id?"":`<button class="b-btn" data-act="suspend-user" data-id="${d.id}" data-status="${d.status==="active"?"suspended":"active"}">${d.status==="active"?"إيقاف":"تنشيط"}</button>`}</td>
          </tr>`).join("")}</tbody>
        </table></div>
      </div>`:m==="comments"?h=`<div class="grid g2">
        <div class="card pad">
          <h3 style="margin-bottom:8px">مخفي — محتاج مراجعة (${v.hidden.length})</h3>
          ${v.hidden.length?v.hidden.map(d=>`<div class="cmt deleted">
            <div class="ch"><b>${n(d.author)}</b><span class="when">${D(d.created_at)}</span></div>
            <p>${k(d.body)}</p>
            <div class="acts"><span class="anchor">${n(d.code||"")} · ${n(d.lesson||"")}</span>
            <span class="hint">أخفاه ${n(d.by_name)}</span>
            <button class="b-btn" data-act="unhide-comment" data-id="${d.id}">إرجاع</button></div>
          </div>`).join(""):'<div class="empty">مفيش تعليقات مخفية.</div>'}
        </div>
        <div class="card pad">
          <h3 style="margin-bottom:8px">آخر التعليقات الظاهرة</h3>
          ${v.latest.map(d=>`<div class="cmt">
            <div class="ch"><b>${n(d.author)}</b><span class="when">${D(d.created_at)}</span></div>
            <p>${k(d.body)}</p>
            <div class="acts"><span class="anchor">${n(d.code||"")} · ${n(d.lesson||"")}</span>
            <button class="b-btn" data-act="hide-comment" data-id="${d.id}">إخفاء</button></div>
          </div>`).join("")||'<div class="empty">مفيش تعليقات.</div>'}
        </div>
      </div>
      <div class="card pad" style="margin-top:14px">
        <h3 style="margin-bottom:8px">طلبة محظورين (${v.bans.length})</h3>
        ${v.bans.length?`<div class="tbl-wrap"><table class="data"><thead><tr><th>الطالب</th><th>المادة</th><th>السبب</th><th>مين</th><th></th></tr></thead>
          <tbody>${v.bans.map(d=>`<tr><td><b>${n(d.student)}</b></td><td>${n(d.subject||"")}</td><td>${n(d.reason)}</td><td class="hint">${n(d.by_name)} · ${D(d.created_at)}</td>
          <td><button class="b-btn" data-act="unban" data-id="${d.id}">فك الحظر</button></td></tr>`).join("")}</tbody></table></div>`:'<div class="empty">مفيش حظر نشط.</div>'}
      </div>`:m==="codes"?h=`<div class="grid g2">
        <div class="card pad">
          <h3 style="margin-bottom:10px">توليد أكواد</h3>
          <form data-form="codes">
            <div class="grid g2">
              <div class="field"><label>المادة</label><select name="subject">${s.map(d=>`<option value="${d.id}">${n(d.title)}</option>`).join("")}</select></div>
              <div class="field"><label>عدد الأيام</label><input name="days" type="number" value="30" min="1"></div>
              <div class="field"><label>عدد الأكواد</label><input name="count" type="number" value="3" min="1" max="50"></div>
              <div class="field"><label>مرات الاستخدام لكل كود</label><input name="maxUses" type="number" value="1" min="1" max="100"></div>
            </div>
            <button class="btn btn-primary btn-sm" type="submit">توليد</button>
          </form>
        </div>
        <div class="card pad">
          <h3 style="margin-bottom:10px">الأكواد (${a.length})</h3>
          <div style="max-height:420px;overflow:auto">${a.map(d=>`<div style="display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:7px 0">
            <b class="mono" style="font-size:12px">${n(d.code)}</b>
            <span class="hint">${d.days} يوم · ${d.used_by.length}/${d.max_uses}</span>
            <span class="chip ${d.used_by.length>=d.max_uses?"red":"green"}" style="margin-inline-start:auto;font-size:10px">${d.used_by.length>=d.max_uses?"مستنفد":"متاح"}</span>
          </div>`).join("")||'<div class="empty">مفيش أكواد.</div>'}</div>
        </div>
      </div>`:m==="activity"?h=`<div class="card pad">
        <h3 style="margin-bottom:6px">آخر النشاط والمراجعة</h3>
        <p class="sub">آخر المواد بترتيب آخر تعديل — المعلم، التاريخ، الحالة. تقدر تعاينها كطالب، وتلغي النشر أو تؤرشف بسبب مكتوب بيتسجل في سجل التدقيق.</p>
        ${i.length?`<div style="display:flex;flex-direction:column;gap:10px">${i.map(d=>`<div style="border:1px solid var(--line);border-radius:12px;padding:10px">
            <div class="pill-row" style="justify-content:space-between;gap:8px">
              <b style="font-size:14px">${n(d.title)}</b>
              <span class="chip ${d.status==="published"?"green":d.status==="archived"?"red":"amber"}">${d.status==="published"?"منشورة":d.status==="archived"?"مؤرشفة":"مسودة"}</span>
            </div>
            <div class="hint" style="margin-top:4px">${n(d.grade||"")} ${n(d.term||"")} · ${n(d.owner||"—")} · ${D(d.updated_at||d.created_at)}</div>
            <div class="pill-row" style="margin-top:8px;gap:6px;flex-wrap:wrap">
              <a class="b-btn" href="#/subject/${d.id}">معاينة</a>
              <input name="reason" placeholder="سبب الإلغاء / الأرشفة" style="flex:1;min-width:120px">
              <button class="b-btn" type="button" data-act="archive-subject" data-id="${d.id}" data-status="draft">إلغاء النشر</button>
              <button class="b-btn" type="button" data-act="archive-subject" data-id="${d.id}" data-status="archived">أرشفة</button>
            </div>
          </div>`).join("")}</div>`:'<div class="empty">مفيش نشاط لسه.</div>'}
      </div>
      <div class="card pad" style="margin-top:14px">
        <h3 style="margin-bottom:6px">إضافة مادة من ملف محوّل</h3>
        <p class="sub">مسار مباشر للإدارة لو الملف اتسلّم بره المنصة.</p>
        <form data-form="admin-import">
          <div class="grid g3">
            <div class="field"><label>اسم المادة</label><input name="title" placeholder="مثال: الاقتصاد"></div>
            <div class="field"><label>الصف</label><input name="grade" placeholder="الصف الدراسي"></div>
            <div class="field"><label>الترم</label><input name="term" placeholder="الترم الأول"></div>
          </div>
          <div class="grid g2">
            <div class="field"><label>ملف (نص / Markdown / JSON)</label><input type="file" name="file" accept=".txt,.md,.markdown,.json"></div>
            <div class="field"><label>أو الصق المحتوى</label><textarea name="text"></textarea></div>
          </div>
          <button class="btn btn-primary btn-sm" type="submit">حوّل وعاين</button>
        </form>
        ${u.preview&&u.preview.title?Qt():""}
      </div>`:h=`<div class="card pad">
        <h3 style="margin-bottom:10px">سجل التدقيق (${l.length})</h3>
        <div class="tbl-wrap" style="max-height:600px"><table class="data">
          <thead><tr><th>الوقت</th><th>مين</th><th>العملية</th><th>التفاصيل</th><th>النتيجة</th></tr></thead>
          <tbody>${l.map(d=>`<tr>
            <td class="hint">${D(d.at)}</td><td>${n(d.actor_name)}</td>
            <td class="mono" style="font-size:11.5px">${n(d.action)}</td>
            <td class="hint">${n(d.detail||"")}</td>
            <td class="${d.result==="denied"?"result-denied":"result-ok"}">${d.result==="denied"?"مرفوض":"تم"}</td>
          </tr>`).join("")}</tbody>
        </table></div>
        <div class="hint" style="margin-top:8px">السجل append-only: محدش يقدر يعدله أو يمسح منه — حتى الإدارة.</div>
      </div>`,`
      <div class="page-head"><div><div class="eyebrow">لوحة المالك</div><h1 class="h1">كل حاجة في مكان واحد</h1>
      <div class="sub">المواد، المستخدمون، التعليقات والمراجعة، الأكواد، آخر النشاط والمراجعة، والسجل.</div></div></div>
      ${b}${h}`}async function ee(){try{var t=String(location.hash||"").replace(/^#/,"");if(t.indexOf("access_token=")===-1)return;var e=new URLSearchParams(t);if(e.get("type")!=="recovery")return;var s=e.get("access_token"),a=e.get("refresh_token");if(!s)return;try{await DB.auth.adoptSession(s,a)}catch{}try{history.replaceState(null,"",location.pathname+location.search+"#/reset")}catch{}window.__LOC.hash="#/reset"}catch{}}window.__boot=async()=>{await ee(),await DB.ready(),__LOC.hash||(__LOC.hash=DB.auth.current()?"#/home":"#/welcome"),await y()}})();
