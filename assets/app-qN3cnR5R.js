(function(){const F=window.__BRAND||{};F.siteName,F.sectionName;const I=(t,e)=>document.querySelector(t),d=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),S=t=>(t=+t||0,t===0?"لا وحدات":t===1?"وحدة واحدة":t===2?"وحدتان":t<=10?t+" وحدات":t+" وحدة"),B=t=>(t=+t||0,t===0?"لا دروس":t===1?"درس واحد":t===2?"درسان":t<=10?t+" دروس":t+" درسًا"),T=t=>{var e=String(t??"");if(!e)return"";if(!/[\u0621-\u064A]/.test(e))return'<span class="mtx">'+d(e)+"</span>";for(var s=/[0-9A-Za-z\u00B2\u00B3\u00B0\u221A\u221B\u00D7\u00F7\u003D\u002B\u2212\u002D\u005E\/()\[\]{}\u002E\u002C\u0025\s]+/g,a="",i=0,c;c=s.exec(e);){var p=c[0],u=p.match(/^\s*/)[0].length,v=p.match(/\s*$/)[0].length,m=p.slice(u,p.length-v);a+=d(e.slice(i,c.index))+p.slice(0,u),m&&/[0-9]/.test(m)?a+='<span class="mtx">'+d(m)+"</span>":a+=d(m),a+=p.slice(p.length-v),i=c.index+p.length}return a+d(e.slice(i))},_=t=>T(t).replace(/\n/g,"<br>"),h={route:{name:"home",id:"",q:new URLSearchParams},tab:"شرح",quiz:{},drawer:null,loginMode:"in",preview:null,ownerTab:"overview",openUnits:{},importing:!1,busy:!1},N=[{k:"شرح",label:"الشرح"},{k:"انفوجرافيك",label:"الإنفوجرافيك"},{k:"فيديو",label:"الفيديو"},{k:"كويز",label:"الكويز"},{k:"ورقة عمل",label:"ورقة العمل"}],W={home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h14V10"/>',teacher:'<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 6a3 3 0 0 1 0 6"/><path d="M17 14a5 5 0 0 1 4 5"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',cup:'<path d="M7 4h10v3a5 5 0 0 1-10 0V4z"/><path d="M7 5H4v2a3 3 0 0 0 3 3M17 5h3v2a3 3 0 0 1-3 3"/><path d="M10 14h4l-1 4h-2l-1-4zM8 21h8"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',lock:'<rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',film:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>',shield:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',comment:'<path d="M21 12a8 8 0 0 1-8 8H8l-5 3 1.5-5A8 8 0 1 1 21 12z"/>',trash:'<path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/>',undo:'<path d="M9 7 4 12l5 5"/><path d="M4 12h9a6 6 0 0 1 0 12h-2"/>',plus:'<path d="M12 5v14M5 12h14"/>',print:'<path d="M7 8V4h10v4"/><rect x="4" y="8" width="16" height="8" rx="2"/><path d="M7 16h10v4H7z"/>',play:'<path d="M8 5l11 7-11 7z"/>',check:'<path d="M4 12l5 5L20 6"/>',alert:'<path d="M12 4 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>'};function y(t,e){return'<svg width="'+(e||14)+'" height="'+(e||14)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;flex:0 0 auto">'+(W[t]||"")+"</svg>"}function Z(t){const e=String(t||"").trim();if(!e)return"";if(/^[\w-]{11}$/.test(e))return e;const s=e.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);return s?s[1]:""}function f(t,e){let s=document.getElementById("toasts-live");s||(s=document.createElement("div"),s.className="toasts",s.id="toasts-live",document.body.appendChild(s));const a=document.createElement("div");a.className="toast "+(e||""),a.innerHTML='<span class="tdot '+(e||"")+'"></span><span>'+d(t)+"</span>",s.appendChild(a),setTimeout(()=>{a.style.opacity="0",a.style.transform="translateY(6px)",a.style.transition=".3s",setTimeout(()=>a.remove(),320)},3e3)}function k(t){if(!t)return"";const e=new Date(t),s=(Date.now()-e)/1e3;return s<60?"دلوقتي":s<3600?"قبل "+Math.floor(s/60)+" دقيقة":s<86400?"قبل "+Math.floor(s/3600)+" ساعة":s<86400*7?"قبل "+Math.floor(s/86400)+" يوم":e.toLocaleDateString("ar-EG",{day:"numeric",month:"short",year:"numeric"})}const D=t=>({student:"طالب",teacher:"معلم",admin:"إدارة"})[t]||t,A=t=>t==="teacher"?"violet":t==="admin"?"amber":"gray",q=t=>(t||"?").trim().charAt(0);function K(){const t=(__LOC.hash||"").replace(/^#\/?/,""),[e,s]=t.split("?"),a=e.split("/").filter(Boolean),i=new URLSearchParams(s||"");let c=a[0]||"home",p=a[1]?decodeURIComponent(a[1]):"";return c==="lesson"&&(a.length>=3?(i.set("s",decodeURIComponent(a[1])),p=decodeURIComponent(a[2])):i.get("s")||(c="subjects",p="")),{name:c,id:p,q:i}}function Q(t){if(!t)return[];const e=t.role==="admin"?"#/admin":t.role==="teacher"?"#/teacher":"#/home",s=t.role==="admin"?"admin":t.role==="teacher"?"teacher":"home";return[{href:"#/home",label:"الرئيسية",icon:y("home",18),k:"home"},t.role==="student"?{href:"#/honor",label:"لوحة الشرف",icon:y("cup",18),k:"honor"}:{href:"#",label:"المراحل",icon:y("spark",18),k:"stages",act:"open-stages"},{href:e,label:"لوحتي",icon:y("teacher",18),k:s,act:t.role==="admin"?"open-dash":""},{href:"#/me",label:"حسابي",icon:y("user",18),k:"me"}]}var tt={week:"الأسبوع الحالي",month:"هذا الشهر",year:"العام الدراسي"},U={primary:"ابتدائي",prep:"إعدادي",sec:"ثانوي",acc:"البكالوريا"};function H(t){var e=String(t||"").trim().split(/\s+/);return e[0]?e[0]+(e.length>1?" "+e[1].charAt(0)+".":""):"طالب"}function R(t,e){var s=String(t||"؟").trim().charAt(0)||"؟";return'<span class="hb-av '+(e||"")+'">'+d(s)+"</span>"}function et(t){return t==null?'<span class="hb-d new">جديد</span>':t>0?'<span class="hb-d up">+'+$(t)+"</span>":t<0?'<span class="hb-d down">'+$(t)+"</span>":'<span class="hb-d same">٠</span>'}function at(t,e,s){if(!t||!t.length)return'<div class="hb-empty"><b>لسه مفيش نقط في الفترة دي</b><span>أول ما حد يخلّص درس أو يحل كويز، الاسم هيظهر هنا.</span></div>';var a=-1,i;for(i=0;i<t.length;i++)if(H(e)===t[i].display_name){a=i;break}var c=t.slice(0,3),p=t.slice(3,10),u="";if(c.length){var v=[];c[1]&&v.push({r:c[1],p:2}),c[0]&&v.push({r:c[0],p:1}),c[2]&&v.push({r:c[2],p:3}),u+='<div class="hb-podcard"><div class="hb-podium">'+v.map(function(m){var r=m.r;return'<div class="hb-pod p'+m.p+'">'+(m.p===1?'<span class="hb-crown">♛</span>':"")+R(r.display_name,"s"+m.p)+'<b class="hb-nm">'+d(r.display_name)+(H(e)===r.display_name?' <em class="hb-you">أنت</em>':"")+'</b><span class="hb-pts">'+$(r.points)+' نقطة</span><span class="hb-bar">'+$(r.rank_no)+"</span></div>"}).join("")+"</div></div>"}return p.length&&(u+='<div class="hb-list">'+p.map(function(m,r){var n=a===r+3,l=t[2]?t[2].points:0;return'<div class="hb-row'+(n?" me":"")+'"><b class="hb-rk">'+$(m.rank_no)+"</b>"+R(m.display_name,"sm")+'<span class="hb-mid"><b>'+d(m.display_name)+(n?' <em class="hb-you">أنت</em>':"")+"</b>"+(n&&s?'<span class="hb-sub">'+d(s)+" · متبقي "+$(Math.max(0,l-m.points))+" نقطة للمركز الثالث</span>":"")+"</span>"+et(m.delta)+'<b class="hb-p">'+$(m.points)+"</b></div>"}).join("")+"</div>"),u}async function X(){var t=document.getElementById("hb-body");if(t){var e=DB.auth.current()||{},s=window.__hbPeriod||"week",a=e.stage||null,i=null;try{i=await(window.SBDB&&window.SBDB.rest)("rpc/honor_board",{method:"POST",body:{p_period:s,p_stage:a}})}catch{t.innerHTML='<div class="hb-empty"><b>الترتيب مش متاح دلوقتي</b><span>جرّب تحديث الصفحة بعد شوية.</span></div>';return}t=document.getElementById("hb-body")||t,t.innerHTML=at(Array.isArray(i)?i:[],e.name||e.full_name||"",a&&U[a]||"")}}async function st(){var t=DB.auth.current()||{},e=window.__hbPeriod||"week",s=t.stage&&U[t.stage]||"",a=["week","month","year"].map(function(c){return'<button class="hb-chip'+(c===e?" on":"")+'" type="button" data-act="hb-period" data-p="'+c+'">'+(c==="week"?"هذا الأسبوع":c==="month"?"هذا الشهر":"العام الدراسي")+"</button>"}).join(""),i='<div class="hb"><div class="hb-top"><div class="hb-ttl"><h1>لوحة الشرف</h1><div class="hb-sub2">'+d((s?s+" · ":"")+tt[e])+'</div></div><span class="hb-cup">'+y("cup",30)+'</span></div><div class="hb-filters">'+a+'</div><div id="hb-body"><div class="hb-empty"><b>بنحسب الترتيب…</b></div></div><div class="hb-foot">☆ بيتحدّث تلقائيًا</div></div>';return setTimeout(function(){X()},0),i}function P(t,e){if(!t)return e+'<div class="toasts" id="toasts"></div>';const s=Q(t),a=h.route.name;return`
      <header class="topbar"><div class="topbar-in">
        <a class="logo" href="#/home"><img class="mark-img" src="./img/logo-ref.png" srcset="./img/logo-ref.png 1x, ./img/logo-ref@2x.png 2x" alt="Mr.learning" width="88" height="88"></a>
        <nav class="nav">
          ${s.map(i=>`<a href="${i.href}" data-act="${i.act||""}" class="${a===i.k?"active":""}"${a===i.k?' aria-current="page"':""}>${i.label}</a>`).join("")}
        </nav>
        ${t?`<div class="userchip">
          <span class="avatar ${t.role==="teacher"?"t":t.role==="admin"?"a":""}">${d(q(t.name))}</span>
          <span class="who"><b>${d(t.name)}</b><span>${D(t.role)}</span></span>
        </div>`:""}
      </div></header>
      <div class="app-body">
      <main id="view">${e}</main>
      <aside class="rail">
        <div class="rail-ttl">التنقل</div>
        ${s.map(i=>`<a href="${i.href}" data-act="${i.act||""}" class="${a===i.k?"active":""}"${a===i.k?' aria-current="page"':""}><i>${i.icon}</i><span>${i.label}</span></a>`).join("")}
        ${t?`<div class="rail-user"><span class="avatar ${t.role==="teacher"?"t":t.role==="admin"?"a":""}">${d(q(t.name))}</span><span class="who"><b>${d(t.name)}</b><span>${D(t.role)}</span></span></div>`:""}
      </aside>
      </div>
      ${t?`<nav class="bottombar">${s.map(i=>`<a href="${i.href}" class="${a===i.k?"active":""}"${a===i.k?' aria-current="page"':""}><i aria-hidden="true">${i.icon}</i><span>${i.label}</span></a>`).join("")}</nav>`:""}
             <div class="ssheet" id="stagesheet"><div class="ss-bd" data-act="close-stages"></div><div class="ss-pn"><div class="ss-ttl">المراحل</div><a href="#/stage/primary">ابتدائي</a><a href="#/stage/prep">إعدادي</a><a href="#/stage/sec">ثانوي</a><a href="#/stage/acc">محاسبة</a></div></div><div class="ssheet" id="dashsheet"><div class="ss-bd" data-act="close-dash"></div><div class="ss-pn"><div class="ss-ttl">اللوحات</div><a href="#/admin">لوحة المالك</a><a href="#/teacher">لوحة المعلم</a><a href="#/home">لوحة الطالب</a></div></div>       <div class="toasts" id="toasts"></div>`}function z(t){var e=t&&t.message||String(t||"");try{console.error("[mrlearning]",e)}catch{}return/invalid input syntax for type uuid|invalid uuid|22P02/i.test(e)?"الرابط ده مش صحيح — يمكن الدرس أو المادة اتغيّر عنوانها أو اتحذفت.":/jwt|not authenticated|invalid claim|401|permission denied|42501/i.test(e)?"محتاج تسجّل دخول تاني عشان تفتح الصفحة دي.":/failed to fetch|networkerror|load failed/i.test(e)?"النت فصل. جرّب تحديث الصفحة.":"حصلت مشكلة وإحنا بنفتح الصفحة دي. جرّب تحديث الصفحة، ولو كرّرت كلّمنا."}function it(t){const e=z(t);return`<div class="lockcard" style="max-width:560px;margin:40px auto">
      <div class="big" style="color:var(--brand-700)">${y("lock",34)}</div>
      <h3>الصفحة دي مش متاحة لحسابك</h3>
      <p class="sub">${d(e)}</p>
      <div class="pill-row"><a class="btn btn-primary" href="#/home">رجوع للرئيسية</a></div>
    </div>`}function E(){try{var t=document.querySelector(".acc-shell");t&&(t.scrollTop=0),document.scrollingElement&&(document.scrollingElement.scrollTop=0),window.scrollTo(0,0)}catch{}}let C=0;async function g(){const t=++C;h.primaryShell=!1,h.route=K(),h.route.name==="login"&&h.route.q.get("mode")==="signup"&&(h.loginMode="up");const e=DB.auth.current();if(window.__landing&&window.__landing.names[h.route.name]){const i=await window.__landing.html(h.route.name,!!e,h.route.id);if(t!==C)return;document.body.classList.remove("pr-shell"),I("#app").innerHTML=i+'<div class="toasts" id="toasts"></div>',E();return}if(!e&&h.route.name!=="login"){__LOC.hash="#/welcome";return}if(e&&h.route.name==="login"){__LOC.hash="#/home";return}const s={home:"لوحة الطالب",subject:"المادة",lesson:"الدرس",teacher:"لوحة المعلم",admin:"لوحة المالك",me:"حسابي",paywall:"الترقية"};if(t===C)try{I("#app").innerHTML=P(e,'<div class="boot-page"><h1 class="h1">'+(s[h.route.name]||"بيتحمّل")+'</h1><p class="sub">بنجهّز الصفحة…</p><div class="bsk-line"></div><div class="bsk-line short"></div></div>')}catch{}if(window.__deferred&&(h.route.name==="lesson"||h.route.name==="subject"||h.route.name==="teacher"||h.route.name==="admin"))try{await window.__deferred}catch{}let a="";try{a=await({login:nt,home:J,subject:ct,lesson:pt,paywall:lt,teacher:Et,admin:Tt,me:ot,honor:st}[h.route.name]||J)(h.route.id,h.route.q)}catch(i){console.error(i),window.__lastErr=String(i&&(i.stack||i.message)||i),a=it(i)}t===C&&(I("#app").innerHTML=P(e,a),document.body.classList.toggle("pr-shell",!!h.primaryShell),E(),Y(),h.drawer&&Dt(),setTimeout(E,0),setTimeout(E,60),setTimeout(E,200),setTimeout(E,500),setTimeout(function(){try{O()}catch{}setTimeout(function(){try{O()}catch{}},1500),setTimeout(function(){try{O()}catch{}},3500)},0))}window.__render=g,window.__toast=f,window.__state=h,document.addEventListener("click",async t=>{const e=t.target.closest("[data-act]");if(!e)return;const s=e.dataset.act;try{if(s==="request-delete"){var a=DB.auth.current();if(!window.confirm("متأكد إنك عايز تطلب حذف حسابك؟ الطلب بيتسجل والمراجعة بتمسح البيانات بعدها."))return;await window.SBDB.rest("audit_log",{method:"POST",prefer:"return=minimal",body:[{actor_id:a.id,actor_name:a.name,action:"account_delete_request",entity:"profiles",row_id:a.id,detail:{source:"me-page"}}]}),f("اتسجل طلب حذف الحساب. الإدارة هتراجعه.","ok");return}if(s==="hb-period"){window.__hbPeriod=e.dataset.p||"week",X();return}if(s==="ws-reveal"){var i=document.getElementById("ws-ans-"+e.dataset.i);i&&(i.hidden=!i.hidden,e.textContent=i.hidden?"اعرض الإجابة":"اخفي الإجابة");return}if(s==="ws-done"){var c=e.dataset.id,p=e.dataset.done!=="1";try{localStorage.setItem("ws_done_"+c,p?"1":"0")}catch{}e.dataset.done=p?"1":"0",e.className="btn btn-sm "+(p?"btn-ghost":"btn-primary"),e.textContent=p?"خلصتها":"خلّصت الورقة",f(p?"تم تسجيل إنك خلّصت ورقة العمل.":"اتشالت علامة ورقة العمل.","ok");return}if(s==="login-mode"){h.loginMode=e.dataset.mode,g();return}if(s==="open-stages"){var u=document.getElementById("stagesheet");u&&u.classList.add("on");return}if(s==="close-stages"){var v=document.getElementById("stagesheet");v&&v.classList.remove("on");return}if(s==="open-dash"){var m=document.getElementById("dashsheet");m&&m.classList.add("on");return}if(s==="close-dash"){var r=document.getElementById("dashsheet");r&&r.classList.remove("on");return}if(s==="toggle-unit"){const n=e.dataset.unit,l=!!(e.parentElement&&e.parentElement.querySelector(".unit-body"));h.openUnits[n]=!l,g();return}if(s==="open-lesson"){__LOC.hash="#/lesson/"+e.dataset.code+(e.dataset.subject?"?s="+encodeURIComponent(e.dataset.subject):"");return}if(s==="logout"){await DB.auth.signOut(),h.drawer=null,__LOC.hash="#/login";return}if(s==="tab"){h.tab=e.dataset.tab,g();return}if(s==="flip"){e.classList.toggle("on");return}if(s==="open-comments"){h.drawer={lessonId:e.dataset.lesson,block:e.dataset.block,label:e.dataset.label||"الدرس كله"},g();return}if(s==="close-drawer"){h.drawer=null,g();return}if(s==="del-comment"){await DB.comments.remove(e.dataset.id),f("تم حذف تعليقك (حذف ناعم — البيانات بتتحفظ في السجل).","ok"),g();return}if(s==="restore-comment"){await DB.comments.restore(e.dataset.id),f("تم استرجاع التعليق.","ok"),g();return}if(s==="tpl"){const n=e.tagName==="SELECT"?e.value:e.dataset.kind;await DB.teacher.setTemplate(e.dataset.id,n),f("تم تغيير شكل المخطط.","ok"),g();return}if(s==="opt"){const n=e.dataset.q,l=+e.dataset.i;h.quiz[n]={pick:l,checked:!0},g();return}if(s==="subscribe"){await DB.access.subscribe(e.dataset.subject,e.dataset.plan),f("تم تفعيل الاشتراك (وضع تجريبي).","ok"),__LOC.hash="#/subject/"+e.dataset.subject;return}if(s==="copy-code"){const n=e.dataset.code||"";try{await navigator.clipboard.writeText(n),f("تم نسخ الكود: "+n,"ok")}catch{f("الكود: "+n,"ok")}return}if(s==="focus-code"){const n=I('[data-form="redeem"] input[name="code"]');n&&(n.focus(),n.scrollIntoView({block:"center"}));return}if(s==="publish"){await DB.teacher.setStatus(e.dataset.id,e.dataset.status),f(e.dataset.status==="published"?"تم النشر.":"تم إلغاء النشر.","ok"),g();return}if(s==="archive"){await DB.teacher.archive(e.dataset.id),f("تمت الأرشفة (مفيش حذف نهائي).","warn"),g();return}if(s==="hide-comment"){await DB.moderation.hide(e.dataset.id,"مخالف لقواعد المنصة"),f("تم إخفاء التعليق (اتسجل في سجل التدقيق).","warn"),g();return}if(s==="unhide-comment"){await DB.moderation.unhide(e.dataset.id),f("تم إرجاع التعليق.","ok"),g();return}if(s==="ban-now"){const n=(__LOC.hash.split("/")[2]||"").split("?")[0];await DB.moderation.ban({subjectId:n,userId:e.dataset.id,reason:"مخالف لقواعد المنصة"}),f("تم حظر الطالب من التعليق على المادة.","warn"),g();return}if(s==="unban"){await DB.moderation.unban(e.dataset.id),f("تم فك الحظر.","ok"),g();return}if(s==="owner-tab"){h.ownerTab=e.dataset.tab,g();return}if(s==="suspend-user"){await DB.admin.setUserStatus(e.dataset.id,e.dataset.status),f(e.dataset.status==="active"?"تم تنشيط الحساب.":"تم إيقاف الحساب.","warn"),g();return}if(s==="archive-subject"){const n=e.closest("div"),l=n?n.querySelector("[name=reason]"):null,b=l?String(l.value||"").trim():"";if(b.length<3)throw new Error("اكتب سبب واضح (3 حروف على الأقل) قبل الإلغاء أو الأرشفة.");const w=e.dataset.status||"archived";await DB.teacher.setStatus(e.dataset.id,w);let x=!0;try{await DB.admin.log({action:w==="draft"?"unpublish":"archive",target:e.dataset.id,entity:"subjects",reason:b})}catch(M){x=!1,console.error("audit_log write failed",M)}f(x?"اتنفذ، والسبب اتسجل في سجل التدقيق.":"اتنفذ — بس تسجيل التدقيق فشل. بلّغ الإدارة.",x?"ok":"err"),g();return}if(s==="toggle-access"){await DB.teacher.setLessonAccess(e.dataset.id,e.dataset.access),f("تم تغيير نوع الدرس (مجاني/مدفوع).","ok"),g();return}if(s==="mark-done"){await DB.catalog.markDone(e.dataset.id,e.dataset.done==="1"),g();return}if(s==="print"){window.print();return}if(s==="demo"){const n=e.dataset.role,l={student:["sara@mail.com","12345678"],teacher:["teacher@mail.com","12345678"],admin:["admin@mail.com","12345678"]}[n],b=I("#loginForm");b&&(b.identifier.value=l[0],b.password.value=l[1]),await DB.auth.signIn(l[0],l[1]),f("أهلاً بيك — دخلت كـ"+D(n),"ok"),__LOC.hash="#/home";return}}catch(n){f(z(n),"err")}});async function V(t){if(t.__busy)return;const e=t.dataset.form,s=t.querySelector("button[type=submit]"),a=r=>t[r]?t[r].value:"",i=Array.from(t.querySelectorAll("[required]")).find(r=>!String(r.value||"").trim());if(i){i.focus(),f("املا الحقول المطلوبة الأول.","warn");return}t.__busy=!0;try{if(s&&(s.disabled=!0),e==="login")await DB.auth.signIn(a("identifier"),a("password")),f("أهلاً بيك 👋","ok"),__LOC.hash="#/home",g();else if(e==="signup")await DB.auth.signUp({name:a("name"),identifier:a("identifier"),password:a("password"),role:a("role"),stage:a("stage"),grade:a("grade")}),f("تم إنشاء الحساب.","ok"),__LOC.hash="#/stage/"+(a("stage")||"prep"),g();else if(e==="comment"){const r=h.drawer||{};await DB.comments.add({lessonId:t.dataset.lesson,blockRef:r.block||"general",body:a("body")}),t.reset(),f("تم إضافة تعليقك.","ok"),g()}else if(e==="redeem")await DB.access.redeem(a("code")),f("تم تفعيل الكود ✅","ok"),g();else if(e==="save-profile"){var c=DB.auth.current(),p=String(a("name")||"").trim(),u=String(a("phone")||"").trim();if(p.length<3)throw new Error("الاسم لازم ٣ حروف على الأقل.");await window.SBDB.rest("profiles?id=eq."+c.id,{method:"PATCH",prefer:"return=minimal",body:{full_name:p,phone:u||null}}),c.name=p,c.phone=u,f("تم حفظ التغييرات.","ok"),g()}else if(e==="change-pass"){var v=a("p1"),m=a("p2");if(v.length<8)throw new Error("كلمة السر لازم ٨ حروف على الأقل.");if(v!==m)throw new Error("كلمتين السر مش متطابقتين.");await DB.auth.changePassword(v),t.reset(),f("تم تغيير كلمة السر.","ok")}else if(e==="subject"){const r=await DB.teacher.createSubject({title:a("title"),grade:a("grade"),term:a("term"),description:a("description")});f("تم إنشاء المادة كمسودة.","ok"),__LOC.hash="#/teacher/"+r.id}else if(e==="unit")await DB.teacher.addUnit({subjectId:t.dataset.subject,title:a("title"),pages:a("pages"),big:a("big")}),f("تمت إضافة الوحدة.","ok"),g();else if(e==="lesson")await DB.teacher.addLesson({subjectId:t.dataset.subject,unitId:a("unit"),title:a("title"),pages:a("pages")}),f("تمت إضافة الدرس (مسودة).","ok"),g();else if(e==="video")await DB.media.set({lessonId:t.dataset.lesson,part:a("part"),title:a("title"),youtubeId:Z(a("youtube"))}),f("تم حفظ مكان الفيديو.","ok"),g();else if(e==="ban")await DB.moderation.ban({subjectId:t.dataset.subject,userId:a("student"),reason:a("reason")}),f("تم حظر الطالب من التعليق على المادة دي.","warn"),g();else if(e==="upload-draft"){const r=t.querySelector("input[type=file]");let n=a("text");if(r&&r.files&&r.files[0]&&(n=await r.files[0].text()),!String(n||"").trim())throw new Error("مفيش محتوى — الصق النص أو ارفع ملف.");const l=IMPORTER.parse(n);if(!l.units.length)throw new Error("الملف مش مفهوم. لازم تبدأ بعناوين: الوحدة 1: ثم الدرس 1.1: — نزّل القالب النموذجي لو محتاج.");const b=a("title")==="__new"?a("title_new")||"":a("title");if(!b)throw new Error("اكتب اسم المادة.");const w=await DB.teacher.createSubject({title:b,grade:a("grade"),term:a("term"),description:a("note")});let x=0;for(const M of l.units){const At=await DB.teacher.addUnit({subjectId:w.id,title:M.title,pages:M.pages,big:M.big});for(const L of M.lessons)await DB.teacher.addLesson({subjectId:w.id,unitId:At.id,title:L.title,pages:L.pages,code:L.code,content:{blocks:L.blocks||[],infographics:[],cards:L.cards||[]},practice:L.practice||[]}),x++}f('اتعملت مادة "'+b+'" كمسودة بـ'+x+" درس.","ok"),__LOC.hash="#/teacher/"+w.id;return}else if(e==="admin-import"){const r=a("text"),n=t.querySelector("input[type=file]");let l=r;!l&&n&&n.files&&n.files[0]&&(l=await n.files[0].text());const b=IMPORTER.parse(l);h.preview=Object.assign({},b,{title:a("title")||"مادة جديدة",grade:a("grade"),term:a("term"),description:a("description")}),f("تم التحويل: "+b.stats.units+" وحدة، "+b.stats.lessons+" درس.","ok"),g()}else if(e==="admin-import-save"){const r=h.preview;if(!r)throw new Error("مفيش محتوى محوّل.");const n=await DB.teacher.createSubject({title:r.title,grade:r.grade,term:r.term,description:r.description});let l=0;for(const b of r.units){const w=await DB.teacher.addUnit({subjectId:n.id,title:b.title,pages:b.pages,big:b.big});for(const x of b.lessons)await DB.teacher.addLesson({subjectId:n.id,unitId:w.id,title:x.title,pages:x.pages,code:x.code,content:{blocks:x.blocks||[],infographics:[],cards:x.cards||[]},practice:x.practice||[]}),l++}h.preview=null,f("اتعملت المادة بـ"+l+" درس (مسودة). راجعها وبعدين انشرها.","ok"),__LOC.hash="#/teacher/"+n.id}else if(e==="gen-code"){const r=await DB.codes.create({subjectId:t.dataset.subject,days:+a("days")||30,maxUses:+a("maxUses")||1,expiresAt:a("expires")||null});f("تم إنشاء الكود: "+(r&&r.code?r.code:""),"ok"),g()}else if(e==="codes"){const r=await DB.admin.createCodes({subjectId:a("subject"),days:+a("days"),count:+a("count"),maxUses:+a("maxUses")});f("تم توليد "+r.length+" كود.","ok"),g()}else if(e==="import"){const r=a("text"),n=t.querySelector("input[type=file]");let l=r;!l&&n&&n.files&&n.files[0]&&(l=await n.files[0].text());const b=IMPORTER.parse(l);h.preview=Object.assign({},b,{subjectId:t.dataset.subject,unitId:a("unit")}),f("تم التحويل: "+b.stats.units+" وحدة، "+b.stats.lessons+" درس.","ok"),g()}else if(e==="import-save"){const r=h.preview;if(!r)throw new Error("مفيش محتوى محوّل.");let n=0,l=0;for(const b of r.units){let w=l===0&&r.unitId&&r.unitId!=="new"?r.unitId:null;w||(w=(await DB.teacher.addUnit({subjectId:r.subjectId,title:b.title||"وحدة جديدة",pages:b.pages||"",big:b.big||""})).id);for(const x of b.lessons)await DB.teacher.addLesson({subjectId:r.subjectId,unitId:w,title:x.title,pages:x.pages,code:x.code,content:{blocks:x.blocks||[],infographics:[],cards:x.cards||[]},practice:x.practice||[]}),n++;l++}h.preview=null,f("تم حفظ "+n+" درس في المادة.","ok"),__LOC.hash="#/teacher/"+r.subjectId}}catch(r){f(z(r),"err")}finally{s&&(s.disabled=!1),t.__busy=!1}}document.addEventListener("submit",t=>{const e=t.target.closest("form[data-form]");e&&(t.preventDefault(),V(e))}),document.addEventListener("click",t=>{const e=t.target.closest('button[type="submit"]');if(!e||e.disabled)return;const s=e.closest("form[data-form]");s&&(t.preventDefault(),V(s))}),window.addEventListener("hashchange",()=>{h.drawer=null,h.tab="شرح",g()});async function nt(){const t=h.loginMode==="up";return`<div class="auth">
      <div class="brandside">
        <div>
          <div class="logo" style="color:#fff;font-size:18px"><img class="mark-img" src="./img/logo-ref.png" srcset="./img/logo-ref.png 1x, ./img/logo-ref@2x.png 2x" alt="Mr.learning" width="88" height="88"></div>
          <h2 style="margin-top:34px">مقرر المحاسبة التفاعلي<br>بقى منصة كاملة</h2>
          <p>دروس وإنفوجرافيك وكويزات وفيديوهات شرح — للطالب حساب، وللمعلم لوحة يضيف منها مادته.</p>
          <div class="feat">
            <div><i>${y("lock")}</i><span>دخول بالإيميل</span></div>
            <div><i>${y("film")}</i><span>فيديو شرح لكل جزء + تعليقات على أي سطر</span></div>
            <div><i>${y("teacher")}</i><span>المعلم يضيف مادته وأداة تحوّل ملفه لنفس التنسيق</span></div>
            <div><i>${y("shield")}</i><span>محدش يقدر يمسح بيانات حد تاني — محفوظة في سجل</span></div>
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
          <button class="btn btn-primary" type="submit" style="width:100%">دخول</button>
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
    </div>`}function G(t){window.__lbCount=t>0?"أول "+$(t):"مفيش";var e=document.getElementById("lb-count");e&&(e.textContent=window.__lbCount)}async function O(){var t=document.getElementById("lb-list");if(t){for(var p=null,e=0;e<5;)try{p=await(window.SBDB&&window.SBDB.rest)("rpc/leaderboard",{method:"POST",body:{p_limit:5}});break}catch{p=null,e+=1,await new Promise(function(n){setTimeout(n,700)})}if(t=document.getElementById("lb-list")||t,Array.isArray(p)&&p.length){var s=p.filter(function(r){var n=String(r&&r.name||"");return n.indexOf("@")===-1&&!/(test|trial|admin)/i.test(n)});window.__lbHtml=s.length?s.map(function(r,n){return'<div class="lb-row"><b class="lb-n">'+$(n+1)+'</b><span class="lb-t">'+d(r.name||"طالب")+'</span><b class="lb-c">'+$(r.completed||0)+"</b></div>"}).join(""):'<div class="sub" style="padding:10px 0">مفيش طلاب في الترتيب لسه.</div>',t.innerHTML=window.__lbHtml,G(s.length);return}t=document.getElementById("lb-list")||t;var a=[];try{a=await(window.SBDB&&window.SBDB.rest)("lesson_progress?select=user_id,completed_at&limit=2000")}catch{t.innerHTML='<div class="sub" style="padding:8px 0">الترتيب العام مش متاح لحسابك دلوقتي.</div>';return}if(!Array.isArray(a)||!a.length){t.innerHTML='<div class="sub" style="padding:8px 0">لسه مفيش بيانات كفاية للترتيب.</div>';return}var i={},c=[];a.forEach(function(r){!r||!r.user_id||(i[r.user_id]||(i[r.user_id]=0,c.push(r.user_id)),i[r.user_id]+=1)}),c.sort(function(r,n){return i[n]-i[r]});var p=c.slice(0,5),u={};try{u=await k(p.concat(o.profile?[o.profile.id]:[]))}catch{}var v=o.profile?o.profile.id:"",m=c.indexOf(v)+1;t.innerHTML=p.map(function(r,n){var l=u[r]&&u[r].full_name||(r===v?"أنت":"طالب");return'<div class="lb-row '+(r===v?"me":"")+'"><b class="lb-n">'+$(n+1)+'</b><span class="lb-t">'+d(l)+'</span><b class="lb-c">'+$(i[r])+"</b></div>"}).join(""),m>5&&(t.innerHTML+='<div class="lb-row me"><b class="lb-n">'+$(m)+'</b><span class="lb-t">أنت</span><b class="lb-c">'+$(i[v]||0)+"</b></div>"),G(t.querySelectorAll(".lb-row").length)}}function dt(t){try{return Number(t||0).toLocaleString("ar-EG")}catch{return String(t||0)}}function $(t){return dt(t)}async function J(){const t=DB.auth.current(),e=await DB.catalog.subjects(),s=(await DB.access.mine()).filter(i=>new Date(i.ends_at)>new Date),a=e.filter(i=>i.status==="published").sort(function(i,c){var p=function(u){var v=(u.slug||"")+" "+(u.grade||"");return/accounting|محاسب/.test(v)?3:/ابتدائ|primary/.test(v)?0:/إعدادي|prep/.test(v)?1:/ثانو|sec/.test(v)?2:3};return p(i)-p(c)});return`
      <div class="page-head">
        <div>
          <div class="eyebrow">لوحة الطالب</div>
          <h1 class="h1">أهلاً ${d(t.name.split(" ")[0])}</h1>
          <div class="sub">${t.role==="student"?"كمّل من حيث ما وقفت.":"أنت داخل بصلاحيات "+D(t.role)+"."}</div>
        </div>
        <div class="spacer"></div>
        ${s.length?`<span class="chip green">اشتراك فعّال لحد ${new Date(s[0].ends_at).toLocaleDateString("ar-EG",{day:"numeric",month:"long"})}</span>`:'<span class="chip">الخطة المجانية</span>'}
      </div>
      ${(()=>{const i=a.reduce((m,r)=>m+(r.lessons_count||0),0),c=a.reduce((m,r)=>m+(r.done_count||0),0),p=i?Math.round(c/i*100):0,u=a.filter(m=>(m.done_count||0)<(m.lessons_count||0))[0]||a[0],v=u&&u.lessons_count?Math.round((u.done_count||0)/u.lessons_count*100):0;return`<div class="dash-cols">
        <div class="card pad dash-next">
          <div class="pill-row" style="justify-content:space-between">
            <span class="eyebrow">أكمل الدرس</span>
            <span class="chip">${u?d(u.grade):""}</span>
          </div>
          <h3 style="margin:8px 0 4px;font-size:19px">${u?d(u.title):"مفيش مواد متاحة"}</h3>
          <div class="sub">${u?`خلصت ${$(u.done_count||0)} من ${$(u.lessons_count||0)} درس`:""}</div>
          <div class="dash-next-row">
            <div class="ring" style="--p:${v}"><b>${$(v)}٪</b></div>
            <div style="flex:1;min-width:0">
              <div class="bar"><i style="width:${v}%"></i></div>
              <a class="btn btn-primary btn-sm" style="margin-top:10px" href="${u?"#/subject/"+u.id:"#/home"}">كمّل الدرس</a>
            </div>
          </div>
        </div>
        <div class="dash-side">
          <div class="card pad">
            <div class="eyebrow">تقدّمك</div>
            <div class="dash-prog">
              <div class="ring ring-lg" style="--p:${p}"><b>${$(p)}٪</b></div>
              <div>
                <b style="display:block;font-size:15px">${$(c)} من ${$(i)} درس</b>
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
      <div class="stat-row">
        <div class="stat"><b>${$(a.length)}</b><span>مادة متاحة لك</span></div>
        <div class="stat"><b>${$(a.reduce((i,c)=>i+(c.lessons_count||0),0))}</b><span>درس في مكتبتك</span></div>
        <div class="stat"><b>${$(a.reduce((i,c)=>i+(c.done_count||0),0))}</b><span>درس خلصته</span></div>
        <div class="stat"><b>${$(s.length)}</b><span>اشتراك فعّال</span></div>
      </div>
      ${s.length||t.role!=="student"?"":`<div class="card pad" style="margin-bottom:16px;display:flex;gap:12px;align-items:center;flex-wrap:wrap">
        <div style="flex:1;min-width:220px"><b>أنت على الخطة المجانية</b><div class="sub">الدرس الأول مفتوح كامل (شرح، إنفوجرافيك، كويز، تعليقات). الترقية تفتح باقي الدروس وفيديوهات الشرح.</div></div>
        <a class="btn btn-primary btn-sm" href="#/paywall/${a[0]?a[0].id:"s-acc"}">شوف خطط الترقية</a>
      </div>`}
      <div class="grid g2">
        ${a.map(i=>`
          <div class="card pad">
            <div class="pill-row" style="justify-content:space-between">
              <span class="chip">${S(i.units_count)} · ${B(i.lessons_count)}</span>
              ${i.subscribed?'<span class="chip green">مشترك</span>':'<span class="chip">الدرس الأول مجاني</span>'}
            </div>
            <h3 style="margin:10px 0 4px;font-size:18px">${d(i.title)}</h3>
            <div class="sub">${d(i.grade)} · ${d(i.term)}</div>
            <p class="sub" style="margin-top:8px">${d(i.description||"")}</p>
            <div style="height:8px;border-radius:99px;background:#eef2f6;overflow:hidden;margin:12px 0 6px">
              <i style="display:block;height:100%;width:${i.lessons_count?Math.round(i.done_count/i.lessons_count*100):0}%;background:linear-gradient(90deg,#0d9488,#14b8a6)"></i>
            </div>
            <div class="hint">خلصت ${i.done_count} من ${B(i.lessons_count)}</div>
            <div class="pill-row" style="margin-top:12px">
              <a class="btn btn-primary btn-sm" href="#/subject/${i.id}">افتح المادة</a>
              ${i.can_manage?`<a class="btn btn-sm" href="#/teacher/${i.id}">إدارة المادة</a>`:""}
            </div>
          </div>`).join("")}
      </div>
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
      </div>`:""}`}async function lt(t){const e=await DB.catalog.subject(t),s=e.plans||[],a=s.find(c=>c.id==="free")||{name:"مجاني"},i=s.filter(c=>c.id!=="free");return`
      <div class="page-head"><div>
        <div class="eyebrow">الترقية</div>
        <h1 class="h1">اختار خطتك في ${d(e.title)}</h1>
        <div class="sub">التسجيل مجاني، والدرس الأول مفتوح. الترقية تفتح باقي المحتوى — والدفع يتفعّل وقت ما تحب.</div>
      </div></div>
      <div class="grid g2">
        <div class="card pad">
          <span class="chip">الخطة الحالية</span>
          <h3 style="margin:8px 0 4px">${d(a.name)}</h3>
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
          <h3 style="margin:8px 0 10px">تفتح باقي ${B(e.lessons_count)}</h3>
          ${i.map(c=>`
            <div style="border:1px solid var(--line);border-radius:14px;padding:13px;margin-bottom:9px;display:flex;align-items:center;gap:12px;background:#fff">
              <div style="flex:1"><b>${d(c.name)}</b><div class="hint">${c.days} يوم · كل الدروس + فيديوهات الشرح + التعليقات</div></div>
              <div style="font-weight:900;font-size:17px">${c.price} <small>ج.م</small></div>
              ${window.SB_LIVE?'<button class="btn btn-primary btn-sm" data-act="focus-code">فعّل بكود</button>':`<button class="btn btn-primary btn-sm" data-act="subscribe" data-subject="${e.id}" data-plan="${c.id}">ترقية</button>`}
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
      </div>`}async function ot(){const t=DB.auth.current(),e=await DB.access.mine();return`
      <div class="me-page">
      <div class="page-head"><div><div class="eyebrow">حسابي</div><h1 class="h1">${d(t.name)}</h1>
      <div class="sub">${D(t.role)}</div></div></div>
      <div class="grid g2">
        <div class="card pad">
          <h3 style="margin-bottom:10px">بيانات الحساب</h3>
          <form data-form="save-profile">
            <div class="field"><label for="me-name">الاسم</label><input id="me-name" name="name" value="${d(t.name)}" autocomplete="name" required></div>
            <div class="field"><label for="me-phone">الموبايل</label><input id="me-phone" name="phone" value="${d(t.phone||"")}" placeholder="01xxxxxxxxx" inputmode="tel" dir="ltr" autocomplete="tel"></div>
            <div class="field"><label for="me-email">الإيميل (للقراءة فقط)</label><input id="me-email" value="${d(t.email||"—")}" readonly dir="ltr"></div>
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
            <div style="flex:1"><b>${d(s.subject?s.subject.title:"")}</b><div class="hint">لحد ${new Date(s.ends_at).toLocaleDateString("ar-EG")}</div></div>
            <span class="chip ${new Date(s.ends_at)>new Date?"green":"red"}">${new Date(s.ends_at)>new Date?"فعّال":"منتهي"}</span>
          </div>`).join(""):'<div class="me-empty"><b>مفيش اشتراكات لحد الآن</b><span>الدرس الأول في كل مادة مجاني — ابدأ منه، والترقية بتفتح باقي الدروس.</span><a class="btn btn-primary btn-sm" href="#/home">تصفح المواد</a></div>'}
        </div>
      </div></div>`}function rt(t){const e=i=>String(i??"").replace(/[0-9]/g,c=>"٠١٢٣٤٥٦٧٨٩".charAt(+c)),s="<style>.prs{background:#0A2E4A;color:#F4FAFF;border-radius:22px;padding:16px;direction:rtl}.prs-hero{background:radial-gradient(760px 420px at 85% -20%,rgba(255,107,44,.22),transparent 62%);border-radius:18px;padding:16px;margin:0 0 14px}.prs-chip{display:inline-block;padding:5px 12px;border-radius:99px;background:rgba(250,204,21,.14);border:1px solid rgba(250,204,21,.55);color:#FACC15;font-size:12px;font-weight:900}.prs-h1{font-size:24px;font-weight:900;color:#fff;margin:10px 0 6px;line-height:1.4}.prs-h1 b{color:#FACC15}.prs-sub{color:#CFE6F5;font-size:13.5px;line-height:1.9;margin:0 0 12px}.prs-stats{display:flex;gap:8px;flex-wrap:wrap}.prs-stat{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:12px;padding:7px 12px;font-size:12px;font-weight:800;color:#DDEFFA}.prs-stat b{display:block;color:#FACC15;font-size:17px;line-height:1.3}.prs-sec h2{font-size:17px;font-weight:900;color:#fff;margin:14px 0 10px}.prs-row{display:flex;align-items:center;gap:12px;background:#fff;border-radius:16px;padding:11px 13px;margin-bottom:9px;border:1px solid #E3F0F8;color:#0B2A42}.prs-num{flex:none;width:46px;height:46px;border-radius:12px;display:grid;place-items:center;font-weight:900;font-size:15px;background:linear-gradient(135deg,#FACC15,#F59E0B);color:#3A2B00}.prs-t{display:block;font-weight:900;font-size:15px;color:#0B2A42;line-height:1.45}.prs-m{display:block;font-size:11.5px;color:#5B7A93;font-weight:800;margin-top:3px}.prs-go{margin-inline-start:auto;background:#0A2E4A;color:#FACC15;border-radius:10px;padding:9px 12px;font-size:12px;font-weight:900;white-space:nowrap}</style>",a=t.units.map(i=>{const c=i.lessons.map(p=>'<a class="prs-row" href="#/lesson/math-primary-1/'+encodeURIComponent(p.code)+'"><span class="prs-num">'+e(String(p.code).replace(".","-"))+'</span><span><span class="prs-t">'+d(p.title)+'</span><span class="prs-m">صفحة '+d(e(p.pages)||"—")+(p.access==="free"?" · مجاني":"")+'</span></span><span class="prs-go">شوف الدرس</span></a>').join("");return'<div class="prs-sec"><h2>الوحدة '+e(i.n)+": "+d(i.title)+"</h2>"+c+"</div>"}).join("");return s+'<div class="prs"><div class="prs-hero"><span class="prs-chip">ابتدائي · '+d(t.grade||"أولى ابتدائي")+'</span><h1 class="prs-h1">'+d(t.title)+"<br><b>"+d(t.term||"")+'</b></h1><p class="prs-sub">'+d(t.description||"")+'</p><div class="prs-stats"><div class="prs-stat"><b>'+e(t.lessons_count)+'</b>درس</div><div class="prs-stat"><b>'+e(t.units.length)+'</b>وحدة</div><div class="prs-stat"><b>مجاني</b>الوحدة الأولى</div></div></div>'+a+"</div>"}async function ct(t){const e=await DB.catalog.subject(t);if(e.slug==="math-primary-1")return h.primaryShell=!0,rt(e);const s=DB.auth.current(),a=p=>s.role==="admin"||e.owner_id===s.id||e.subscribed||p.access==="free",i=e.lessons_count;let c=0;return e.units.forEach(p=>p.lessons.forEach(u=>{u.done&&c++})),`
      <div class="hero">
        <div class="pill-row">
          <span class="chip" style="background:rgba(255,255,255,.18);color:#fff;border-color:transparent">${d(e.grade)}</span>
          <span class="chip" style="background:rgba(255,255,255,.18);color:#fff;border-color:transparent">${d(e.term)}</span>
          ${e.status!=="published"?'<span class="chip amber">مسودة</span>':""}
        </div>
        <h2 style="margin-top:10px">${d(e.title)}</h2>
        <div style="color:#d1fae5;font-size:13.5px;margin-top:4px">${d(e.description||"")}</div>
        <div class="meta"><span>${S(e.units.length)}</span><span>${B(i)}</span><span>${e.subscribed?"اشتراكك فعّال":"مشتركش"}</span></div>
        <div class="bar"><i style="width:${i?Math.round(c/i*100):0}%"></i></div>
        <div style="color:#d1fae5;font-size:12px;margin-top:6px">خلصت ${c} من ${i}</div>
        <div class="pill-row" style="margin-top:14px">
          ${e.can_manage?`<a class="btn btn-sm" href="#/teacher/${e.id}">إدارة المادة</a>`:""}
          ${!e.subscribed&&s.role==="student"?`<a class="btn btn-sm" href="#/paywall/${e.id}">ترقية لفتح باقي الدروس</a>`:""}
        </div>
      </div>
      <div style="margin-top:18px">
        ${e.units.map((p,u)=>{const v=h.openUnits[p.id]!==!1&&(h.openUnits[p.id]||u===0);return`<div class="unit">
            <div class="unit-head" data-act="toggle-unit" data-unit="${p.id}">
              <div class="unit-num">${p.n}</div>
              <div style="flex:1"><h4>${d(p.title)}</h4><div class="u-meta">${d(p.pages||"")} · ${p.lessons.length} دروس</div></div>
              <span class="chip gray">${v?"▲":"▼"}</span>
            </div>
            ${v?`<div class="unit-body">${p.lessons.map(m=>`
              <div class="lrow" data-act="open-lesson" data-code="${m.code}" data-subject="${e.id}" data-slug="${d(e.slug||"")}">
                <span class="code">${d(m.code)}</span>
                <div class="t">${d(m.title)}<div class="pg">${d(m.pages||"")}</div></div>
                ${m.done?'<span class="chip green">خلصته</span>':""}
                ${m.media&&m.media.length?'<span class="badge">'+y("film",11)+"</span>":""}
                ${m.comments_count?`<span class="badge">${y("comment",11)} ${m.comments_count}</span>`:""}
                ${a(m)?m.access==="free"&&!e.subscribed?'<span class="chip" style="font-size:10px">مجاني</span>':"":'<span class="badge">'+y("lock",11)+" مدفوع</span>"}
              </div>`).join("")}</div>`:""}
          </div>`}).join("")}
      </div>`}async function pt(t,e){let s=e&&e.get("s")||null;if(s&&!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s))try{const n=await DB.catalog.subjects(),l=(n||[]).filter(function(b){return b.slug===s})[0];s=l?l.id:s}catch{}const a=await DB.catalog.lesson(t,s);DB.auth.current();const c=[(a.content&&a.content.blocks||[]).length>0,(a.content&&a.content.infographics||[]).length>0,(a.media||[]).length>0,(a.practice||[]).length>0,(a.practice||[]).length>0].filter(Boolean).length,p=DB.access.check(a),u=`
      <div class="page-head">
        <div>
          <div class="eyebrow"><a href="#/subject/${a.subject_id}">${d(a.subject.title)}</a> · الوحدة ${a.unit.n}</div>
          <h1 class="h1">${d(a.title)}</h1>
          <div class="sub">درس ${d(a.code)}${a.pages?" · "+d(a.pages):""} ${p.free?"· مفتوح مجانًا":""}
            ${a.needs_teacher&&["teacher","admin"].indexOf(DB.auth.current().role)>=0?'<span class="chip amber" style="margin-inline-start:6px">محتاج مراجعة معلم — محتواه قليل والأسئلة أقل من 5</span>':""}
            ${["teacher","admin"].indexOf(DB.auth.current().role)>=0?'<span class="chip '+(c===5?"green":"")+'" style="margin-inline-start:6px" title="الشرح · الإنفوجرافيك · الفيديو · الكويز · ورقة العمل">اكتمال الدرس '+$(c)+"/٥</span>":""}</div>
        </div>
        <div class="spacer"></div>
        ${p.allowed?`<button class="btn btn-sm ${a.done?"btn-ghost":""}" data-act="mark-done" data-id="${a.id}" data-done="${a.done?"0":"1"}">${a.done?y("check",12)+" خلصته":"علّمه كمكتمل"}</button>`:""}
      </div>`;if(!p.allowed)return u+`
        <div class="lockcard">
          <div class="big" style="color:var(--brand-700)">${y("lock",36)}</div>
          <h3>الدرس ده في الجزء المدفوع</h3>
          <p class="sub" style="max-width:46ch">الخطة المجانية بتفتح الدرس الأول بس. الترقية بتفتح باقي دروس ${d(a.subject.title)}: الشرح، الإنفوجرافيك، أوراق العمل، الكويزات، وفيديوهات الشرح.</p>
          <div class="pill-row">
            <a class="btn btn-primary" href="#/paywall/${a.subject_id}">ترقية الحساب</a>
            <a class="btn" href="#/subject/${a.id}">شوف درس مجاني</a>
          </div>
        </div>`;try{window.__stageFor&&a.subject&&window.__stageFor(a.subject.grade||a.subject.stage||"")}catch{}const v=await DB.comments.counts(a.id),m=`<div class="tabs">${N.map(n=>`<button class="tab ${h.tab===n.k?"active":""}" data-act="tab" data-tab="${n.k}">${n.label}${n.k==="فيديو"&&a.media.length?" ·":""}</button>`).join("")}</div>`;let r="";return h.tab==="شرح"?r=bt(a,v)+'<div style="margin-top:18px"><div class="eyebrow" style="margin-bottom:8px">المخطط</div>'+mt(a)+'<div class="eyebrow" style="margin:18px 0 8px">الفلاش كاردز</div>'+ft(a)+"</div>":h.tab==="انفوجرافيك"?r=ht(a):h.tab==="فيديو"?r=xt(a):h.tab==="كويز"?r=yt(a):r=gt(a),u+'<div class="stage-surface">'+m+`<div class="lesson-grid">
      <div>${r}</div>
      <aside class="side-comments">${St(a.id,"all","كل التعليقات")}</aside>
    </div>
    </div>
    <div class="pill-row" style="margin-top:16px;justify-content:space-between">
      ${a.prev?`<a class="btn btn-sm" href="#/lesson/${a.subject.slug}/${encodeURIComponent(a.prev.code)}">→ ${d(a.prev.title)}</a>`:"<span></span>"}
      ${a.next?`<a class="btn btn-sm btn-primary" href="#/lesson/${a.subject.slug}/${encodeURIComponent(a.next.code)}">${d(a.next.title)} ←</a>`:"<span></span>"}
    </div>`}function ut(t,e,s,a){const i=a&&a[e]?a[e]:0;return`<div class="b-tools"><button class="b-btn" data-act="open-comments" data-lesson="${t.id}" data-block="${e}" data-label="${d(s)}">${y("comment",11)} ${i?i+" تعليق":"علّق"}</button></div>`}function bt(t,e){const s=t.content.blocks||[];return s.length?'<div class="card pad">'+s.map((a,i)=>{const c="b:"+i,p="سطر "+(i+1);let u="";return a.t==="def"?u=`<div class="def">${_(a.x)}</div>`:a.t==="note"?u=`<div class="note"><b>ملاحظة: </b>${_(a.x)}</div>`:a.t==="ul"?u=`<ul class="ul">${(a.x||[]).map(v=>`<li>${_(v)}</li>`).join("")}</ul>`:a.t==="tbl"?u=`<table class="tbl"><thead><tr>${(a.head||[]).map(v=>`<th>${d(v)}</th>`).join("")}</tr></thead><tbody>${(a.rows||[]).map(v=>`<tr>${v.map(m=>`<td>${_(m)}</td>`).join("")}</tr>`).join("")}</tbody></table>`:u=`<p>${_(a.x)}</p>`,`<div class="block">${ut(t,c,p,e)}${u}</div>`}).join("")+`<div class="sep"></div><div class="pill-row"><button class="btn btn-sm" data-act="open-comments" data-lesson="${t.id}" data-block="general" data-label="تعليق عام على الدرس">${y("comment",11)} أضف تعليق على الدرس</button></div></div>`:'<div class="card pad empty">مفيش شرح مكتوب للدرس ده لسه.</div>'}const j=(t,e)=>{const s=String(t||"").replace(/\s+/g," ").trim();if(s.length<=e)return s;const a=s.slice(0,e),i=a.lastIndexOf(" ");return(i>e*.6?a.slice(0,i):a).replace(/[،.:؛]$/,"")+"…"};function vt(t){const e=t.content||{},s=e.blocks||[],a=[],i=s.filter(l=>l.t==="p"&&l.x),c=s.find(l=>l.t==="def"&&l.x),p=s.filter(l=>l.t==="ul"),u=s.filter(l=>l.t==="tbl"),v=s.find(l=>l.t==="note"&&l.x),m=e.cards||[],r=(((e.infographics||[])[0]||{}).cards||[]).filter(l=>l.h);if(c?a.push({t:"المفهوم",c:"teal",leaves:[j(c.x,90)]}):i.length&&a.push({t:"المفهوم",c:"teal",leaves:[j(i[0].x,90)]}),p.length){const l=p.reduce((b,w)=>b.concat(w.x||[]),[]).slice(0,4).map(b=>j(b,55));l.length&&a.push({t:"النقاط الأساسية",c:"emerald",leaves:l})}u.slice(0,2).forEach(l=>{const b=(l.rows||[]).map(w=>j(w[0],45)).slice(0,4);b.length&&a.push({t:l.head&&l.head[0]||"جدول",c:"amber",leaves:b})}),v&&a.push({t:"مثال من الكتاب",c:"violet",leaves:[j(v.x,95)]});const n=c?i:i.slice(1);if(n.length&&a.length<5&&a.push({t:"من نص الدرس",c:"emerald",leaves:n.slice(0,3).map(l=>j(l.x,60))}),r.length&&a.length<5&&a.push({t:"أفكار الدرس",c:"violet",leaves:r.map(l=>j(l.h,40)).slice(0,4)}),m.length){const l=m.slice(0,3).map(b=>j(b[0],50)).filter(Boolean);l.length&&a.push({t:"أسئلة للمراجعة",c:"sky",leaves:l})}if((t.practice||[]).length&&a.push({t:"كويز الدرس",c:"rose",leaves:[t.practice.length+" أسئلة تفاعلية","بتصحيح وتفسير فوري"]}),a.length<3&&i.length){const l=String(i[0].x).split(/[.؟!،]\s*/).map(b=>b.trim()).filter(b=>b.length>12).slice(0,4).map(b=>j(b,45));l.length>=2&&a.push({t:"المطلوب منك",c:"amber",leaves:l})}return a.length<3&&e.sim&&a.push({t:"تدريب تفاعلي",c:"rose",leaves:["افتح تبويب الورقة وحل خطوة بخطوة","النتيجة بتتحفظ مع تقدّمك"]}),{center:t.title,code:t.code,pages:t.pages,branches:a.filter(l=>l.leaves.length).slice(0,6)}}function mt(t){const e=t.template||"radial",s=DB.auth.current(),a=s&&(s.role==="admin"||t.subject&&t.subject.owner_id===s.id)?`<div class="tpl-row">
      <span class="hint" style="font-weight:700">شكل المخطط:</span>
      ${DIAGRAMS.TYPES.map(c=>`<button class="tpl-btn ${c.k===e?"on":""}" data-act="tpl" data-id="${t.id}" data-kind="${c.k}">${c.name}</button>`).join("")}
    </div>`:"",i=e==="radial"&&window.NB?window.NB.boardFor(t,t.subject):"";return i?a+'<div class="card pad">'+i+"</div>":a+DIAGRAMS.render(e,vt(t))}function ht(t,e){const s=t.content.infographics||[],a=window.NB&&window.NB.boardFor?window.NB.boardFor(t,t.subject):"",i=a?`<div class="card pad" style="margin-bottom:14px">${a}</div>`:"";return s.length?i+s.map((c,p)=>`<div class="card pad" style="margin-bottom:14px">
      <div class="pill-row" style="justify-content:space-between">
        <div><div class="eyebrow">${d(c.unitLabel||"")}</div><h3 style="font-size:17px">${d(c.title||"")}</h3>
        <div class="hint">${d(c.subtitle||"")}</div></div>
        <button class="b-btn" data-act="open-comments" data-lesson="${t.id}" data-block="info:${p}" data-label="إنفوجرافيك: ${d(c.title||"")}">${y("comment",11)} علّق على الإنفوجرافيك</button>
      </div>
      <div class="info-grid" style="margin-top:12px">
        ${(c.cards||[]).map(u=>`<div class="icard">
          <div class="n">${d(u.n)}</div><h5>${d(u.h)}</h5><p>${_(u.b)}</p>
          <div style="margin-top:8px"><button class="b-btn" data-act="open-comments" data-lesson="${t.id}" data-block="info:${p}:${d(u.n)}" data-label="كارت ${d(u.n)}: ${d(u.h)}">${y("comment",11)}</button></div>
        </div>`).join("")}
      </div></div>`).join(""):i||'<div class="card pad empty">الإنفوجرافيك لسه ما اتعملش للدرس ده.</div>'}function ft(t,e){const s=t.content.cards||[];return s.length?`<div class="card pad"><div class="pill-row" style="justify-content:space-between;margin-bottom:10px">
      <div><b>${s.length} كارت</b> <span class="hint">اضغط على الكارت يظهر الجواب</span></div>
      <button class="b-btn" data-act="open-comments" data-lesson="${t.id}" data-block="cards" data-label="الفلاش كاردز">${y("comment",11)} تعليقات</button></div>
      <div class="flash">${s.map(a=>`<div class="flip" data-act="flip"><div class="q">${d(a[0])}</div><div class="a">${_(a[1])}</div></div>`).join("")}</div></div>`:'<div class="card pad empty">مفيش فلاش كاردز للدرس ده.</div>'}function gt(t){const e=t.practice||[],s=function(){try{return localStorage.getItem("ws_done_"+t.id)==="1"}catch{return!1}}();return`<div class="card pad">
      <div class="pill-row" style="justify-content:space-between;margin-bottom:10px">
        <div><b>ورقة عمل: ${d(t.title)}</b><div class="hint">${d(t.pages||"")} · ${e.length} سؤال${s?' · <b style="color:#0E9F6E">خلصتها</b>':""}</div></div>
        <button class="btn btn-sm" data-act="print">${y("print",12)} طباعة / PDF</button>
      </div>
      ${e.length?e.map((a,i)=>`<div style="border-bottom:1px solid var(--line);padding:10px 0">
        <div style="font-weight:700;font-size:13.5px">${i+1}. ${d(a.q)}</div>
        <div class="hint" style="margin-top:4px">${(a.o||[]).map((c,p)=>["أ","ب","ج","د"][p]+") "+d(c[0])).join("   ")}</div>
        <div class="pill-row" style="margin-top:6px"><button class="btn btn-sm" type="button" data-act="ws-reveal" data-i="${i}">اعرض الإجابة</button></div>
        <div class="ws-ans" id="ws-ans-${i}" hidden style="margin-top:6px;padding:8px 10px;border-radius:10px;background:#F1F8F5;font-size:13px;font-weight:700">الإجابة: ${d(["أ","ب","ج","د"][a.a]||"—")}${a.e?" · "+d(a.e):""}</div>
      </div>`).join(""):'<div class="empty">مفيش أسئلة على الدرس ده.</div>'}
      ${e.length?`<div class="pill-row" style="margin-top:12px;justify-content:flex-end"><button class="btn ${s?"btn-ghost":"btn-primary"} btn-sm" type="button" data-act="ws-done" data-id="${t.id}" data-done="${s?"1":"0"}">${s?y("check",12)+" خلصتها":"خلّصت الورقة"}</button></div>`:""}
    </div>`}function yt(t){const e=t.practice||[];if(!e.length)return'<div class="card pad empty">مفيش كويز على الدرس ده لسه.</div>';let s=0,a=0;return e.forEach(i=>{const c=h.quiz[i.id];c&&(a++,c.pick===i.a&&s++)}),`<div class="card pad">
      <div class="pill-row" style="justify-content:space-between;margin-bottom:12px">
        <div><b>كويز الدرس</b><div class="hint">${e.length} أسئلة اختيار من متعدد</div></div>
        <span class="chip ${a===e.length?s===e.length?"green":"amber":"gray"}">${a?s+" / "+e.length:"لسه مبدءتش"}</span>
      </div>
      ${e.map(i=>{const c=h.quiz[i.id]||{};return`<div class="q"><div class="qq">${T(i.q)}</div>
          ${(i.o||[]).map((p,u)=>`<div class="opt ${c.checked?u===i.a?"ok":c.pick===u?"bad":"":c.pick===u?"sel":""}" data-act="opt" data-q="${i.id}" data-i="${u}"><span class="k">${["أ","ب","ج","د"][u]}</span><span>${T(p[0])}</span></div>`).join("")}
          ${c.checked?`<div class="exp">${c.pick===i.a?"صح. ":"غلط — الإجابة الصح: "+["أ","ب","ج","د"][i.a]+". "}${d(i.e||"")}</div>`:""}
        </div>`}).join("")}
    </div>`}var $t={2.1:1,2.2:1,2.3:1,2.4:1,2.5:1};function wt(t){return'<div class="video" style="margin-bottom:12px"><video controls preload="metadata" playsinline controlslist="nodownload" disablepictureinpicture style="width:100%;border-radius:12px;background:#000;display:block"'+($t[String(t.code)]?' poster="./videos/lesson-'+String(t.code).replace(".","-")+'.jpg"':"")+' data-local-video="'+d(String(t.code))+"|"+d(t.subject&&t.subject.slug||"")+'"></video><div class="cap"><b>'+d(t.title||"فيديو الشرح")+"</b><span></span></div></div>"}function xt(t){const e=t.media||[],s=DB.auth.current().role==="admin"||t.subject.owner_id===DB.auth.current().id;return`<div class="card pad">
      <h3 style="margin-bottom:10px">فيديوهات الشرح</h3>
      ${wt(t)}
      ${e.filter(function(a){return!!a.youtube_id}).length?e.filter(function(a){return!!a.youtube_id}).map(a=>`
        <div class="video ${a.youtube_id?"":"empty"}" style="margin-bottom:12px">
          <div class="frame">
            <span class="tag chip">${d(a.part||"شرح")}</span>
            ${a.youtube_id?`<iframe src="https://www.youtube-nocookie.com/embed/${d(a.youtube_id)}" title="${d(a.title||"")}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe>`:`<div class="play" data-act="open-comments" data-lesson="${t.id}" data-block="video" data-label="فيديو الشرح">${y("film",18)}</div>`}
          </div>
          <div class="cap"><b style="color:#fff">${d(a.title||"فيديو الشرح")}</b><span>${d(a.duration||"")}</span>
          <span style="margin-inline-start:auto">${a.youtube_id?"يوتيوب غير مدرج":"مكان الفيديو — لسه فاضي"}</span></div>
        </div>`).join(""):""}
      <div class="pill-row" style="margin-top:12px"><button class="btn btn-sm" data-act="open-comments" data-lesson="${t.id}" data-block="video" data-label="فيديو الشرح">💬 تعليقات على الفيديو</button></div>
      ${s?`<div class="sep"></div>
        <details><summary style="cursor:pointer;font-weight:800;font-size:13px">إضافة / تعديل فيديو الدرس</summary>
        <form data-form="video" data-lesson="${t.id}" style="margin-top:10px">
          <div class="grid g2">
            <div class="field"><label>الجزء</label><select name="part">${N.map(a=>`<option>${a.k}</option>`).join("")}</select></div>
            <div class="field"><label>لينك الفيديو من يوتيوب</label><input name="youtube" placeholder="https://youtu.be/XXXXXXXXXXX" dir="ltr"></div>
          </div>
          <div class="field"><label>عنوان الفيديو</label><input name="title" placeholder="فيديو شرح: ..."></div>
          <button class="btn btn-primary btn-sm" type="submit">حفظ</button>
          <div class="hint" style="margin-top:6px">الفيديو يترفع على قناتك على يوتيوب (غير مدرج) واللينك بيتحط هنا — المشغّل جوه الدرس، ومفيش تكلفة استضافة عندنا.</div>
        </form></details>`:""}
    </div>`}function _t(t){return t.length?(DB.auth.current(),t.map(e=>`<div class="cmt ${e.deleted_at?"deleted":""}">
      <div class="ch">
        <span class="avatar ${e.author_role==="teacher"?"t":e.author_role==="admin"?"a":""}" style="width:22px;height:22px;font-size:10px">${d(q(e.author))}</span>
        <b>${d(e.author)}</b>
        <span class="chip ${A(e.author_role)}" style="font-size:10px;padding:1px 6px">${D(e.author_role)}</span>
        <span class="when">${k(e.created_at)}</span>
      </div>
      <p>${_(e.body)}</p>
      ${e.hidden?`<div class="warnbox" style="margin:6px 0;font-size:11.5px">مخفي ${e.hidden_by_name?"بواسطة "+d(e.hidden_by_name):""}${e.hidden_reason?" — "+d(e.hidden_reason):""}</div>`:""}
      <div class="acts">
        ${e.block_ref&&e.block_ref!=="general"?`<span class="anchor">${d(kt(e.block_ref))}</span>`:""}
        ${e.deleted_at?`<span class="hint">محذوف ${e.deleted_by_name?"بواسطة "+d(e.deleted_by_name):""} — البيانات محفوظة في السجل</span>`:""}
        ${e.can_hide?`<button class="b-btn" data-act="hide-comment" data-id="${e.id}">${y("shield",11)} إخفاء</button>`:""}
        ${e.can_unhide?`<button class="b-btn" data-act="unhide-comment" data-id="${e.id}">${y("undo",11)} إرجاع</button>`:""}
        ${e.can_delete?`<button class="b-btn" data-act="del-comment" data-id="${e.id}">${y("trash",11)} حذف</button>`:""}
        ${e.can_restore?`<button class="b-btn" data-act="restore-comment" data-id="${e.id}">${y("undo",11)} استرجاع</button>`:""}
      </div></div>`).join("")):'<div class="empty">مفيش تعليقات هنا لسه. كن أول واحد يعلّق.</div>'}function kt(t){return t.startsWith("b:")?"سطر "+(+t.slice(2)+1):t.startsWith("info:")?"إنفوجرافيك":t==="video"?"فيديو الشرح":t==="cards"?"فلاش كاردز":t}function jt(){document.querySelectorAll("video[data-local-video]").forEach(function(t){if(t.__h)return;t.__h=1;var e=t.getAttribute("data-local-video")||"",s=e.split("|"),a=0;function i(v){var m=t.parentNode&&t.parentNode.querySelector(".cap span");m&&(m.textContent=v)}async function c(v){try{if(!DB.lessonVideos)throw new Error("no media");var m=await DB.lessonVideos.videoUrl(s[0],s[1]||"");t.src=m,t.muted=!1,t.volume=1,t.controls=!0,t.addEventListener("loadeddata",function(){if(t.parentNode&&!t.parentNode.querySelector(".sound-hint")&&!t.__playedOnce){var r=document.createElement("button");r.className="sound-hint",r.type="button",r.textContent="▶ اضغط للتشغيل بالصوت",r.style.cssText="position:absolute;top:10px;left:0;right:0;margin:auto;height:max-content;z-index:5;width:max-content;max-width:90%;padding:10px 16px;border-radius:999px;border:0;background:#0d9488;color:#fff;font:800 14px/1.2 system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 20px -8px #000",getComputedStyle(t.parentNode).position==="static"&&(t.parentNode.style.position="relative"),r.addEventListener("click",function(){t.muted=!1,t.volume=1;var n=t.play();n&&n.catch&&n.catch(function(){}),r.remove()}),t.parentNode.appendChild(r)}},{once:!0}),t.addEventListener("playing",function(){t.__playedOnce=1;var r=t.parentNode&&t.parentNode.querySelector(".sound-hint");r&&r.remove()}),v&&t.addEventListener("loadedmetadata",function(){try{t.currentTime=v.t,v.play&&t.play()}catch{}},{once:!0}),clearTimeout(t.__rt),t.__rt=setTimeout(function(){t.__dead||!t.isConnected||c({t:p,play:u})},9e4)}catch{t.__dead=1,t.parentNode&&t.parentNode.classList&&t.parentNode.classList.contains("video")?t.parentNode.innerHTML='<div style="padding:14px;border:1px solid var(--line);border-radius:12px;background:#f8fafc;font-size:13px;color:#475569">الفيديو لسه مش متاح للدرس ده</div>':t.style.display="none"}}t.addEventListener("loadedmetadata",function(){try{var v=t.duration;if(v&&isFinite(v)){var m=Math.floor(v/60),r=Math.round(v%60);i(m+":"+(r<10?"0":"")+r)}}catch{}});var p=0,u=!1;t.addEventListener("timeupdate",function(){t.currentTime>0&&(p=t.currentTime),u=!t.paused}),t.addEventListener("loadeddata",function(){a=0}),t.addEventListener("error",function(){a++<3?c({t:p,play:u}):i("تعذر تشغيل الفيديو، حدّث الصفحة")}),c()})}async function Y(){jt();const t=Array.from(document.querySelectorAll("[data-comments]"));for(const e of t){const[s,a]=e.dataset.comments.split("|");try{e.innerHTML=_t(await DB.comments.list(s,a==="all"?null:a))}catch(i){e.innerHTML='<div class="empty">'+d(z(i))+"</div>"}}}function Bt(t,e,s){return`<section class="cmt-inline" id="cmt-inline">
        <div class="dh"><div style="flex:1"><b>التعليقات</b><div class="hint">${d(s||"")}</div></div>
        <button class="btn btn-sm" data-act="close-drawer">× إغلاق</button></div>
        <div class="db" data-comments="${t}|${e}"></div>
        <div class="df"><form data-form="comment" data-lesson="${t}">
          <textarea name="body" placeholder="اكتب تعليقك…" required style="width:100%;min-height:64px;border:1px solid var(--line);border-radius:10px;padding:9px;font-family:inherit;font-size:13px;resize:vertical"></textarea>
          <button class="btn btn-primary btn-sm" type="submit" style="width:100%;margin-top:8px">إرسال التعليق</button>
          <div class="hint" style="margin-top:6px">التعليق بيتسجل باسمك ووقته، ومحدش يقدر يمسحه غيرك (أو الإدارة).</div>
        </form></div>
      </section>`}function Dt(){const t=h.drawer;if(!t||document.getElementById("cmt-inline"))return;const e=t.block||"general",s=Bt(t.lessonId,e,t.label);let a=null;try{const i=document.querySelectorAll('[data-act="open-comments"]');for(const c of i)if((c.dataset.block||"general")===e&&(a=c.closest(".block, .icard, .card, .pill-row"),a))break}catch{}if(a)a.insertAdjacentHTML("afterend",s);else{const i=document.getElementById("view");i&&i.insertAdjacentHTML("afterbegin",s)}try{Y()}catch{}}function St(t,e,s){return`<div class="card">
      <div class="pill-row" style="justify-content:space-between;padding:12px 14px;border-bottom:1px solid var(--line)">
        <b style="font-size:13px">${d(s)}</b>
        <button class="b-btn" data-act="open-comments" data-lesson="${t}" data-block="${e}" data-label="${d(s)}">${y("plus",11)} تعليق</button>
      </div>
      <div style="padding:12px 14px;max-height:520px;overflow:auto" data-comments="${t}|${e}"></div>
    </div>`}async function Et(t){if(t)return Mt(t);if(DB.auth.current().role==="student")throw new Error("لوحة المعلم للمعلمين والإدارة بس.");const e=await DB.teacher.mySubjects();return`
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
            <span class="hint">${S(s.units_count)} · ${B(s.lessons_count)} · ${s.free_count} مجاني</span>
          </div>
          <h3 style="margin:10px 0 4px">${d(s.title)}</h3>
          <div class="sub">${d(s.grade||"")} ${d(s.term||"")}</div>
          <div class="pill-row" style="margin-top:12px">
            <a class="btn btn-primary btn-sm" href="#/teacher/${s.id}">إدارة المحتوى</a>
            ${s.status!=="published"?`<button class="btn btn-sm" data-act="publish" data-id="${s.id}" data-status="published">نشر</button>`:`<button class="btn btn-sm" data-act="publish" data-id="${s.id}" data-status="draft">إلغاء النشر</button>`}
          </div>
        </div>`).join("")}
      </div>
      <div class="card pad" style="margin-top:16px;border-color:var(--brand-100)">
        <h3 style="margin-bottom:6px">${y("plus",16)} أنشئ مادة من ملف</h3>
        <p class="sub">اختار الملف واسم المادة، والمحتوى بيتحوّل لتنسيق المنصة وتتعمل المادة كمسودة تحت إيدك تراجعها وتنشرها.</p>
        <form data-form="upload-draft">           <div class="grid g3">             <div class="field"><label>اسم المادة</label><select name="title" required><option value="">اختار المادة</option>${e.map(s=>`<option value="${d(s.title)}">${d(s.title)}</option>`).join("")}<option value="__new">مادة جديدة</option></select><input name="title_new" placeholder="اسم المادة الجديدة" style="margin-top:8px"></div>             <div class="field"><label>الصف</label><select name="grade"><option value="">اختار الصف</option><option value="أولى ابتدائي">أولى ابتدائي</option><option value="تانية ابتدائي">تانية ابتدائي</option><option value="تالتة ابتدائي">تالتة ابتدائي</option><option value="رابعة ابتدائي">رابعة ابتدائي</option><option value="خامسة ابتدائي">خامسة ابتدائي</option><option value="سادسة ابتدائي">سادسة ابتدائي</option><option value="الأول الإعدادي">الأول الإعدادي</option><option value="الثاني الإعدادي">الثاني الإعدادي</option><option value="الثالث الإعدادي">الثالث الإعدادي</option><option value="الأول الثانوي">الأول الثانوي</option><option value="الثاني الثانوي">الثاني الثانوي</option><option value="الثالث الثانوي">الثالث الثانوي</option></select></div>             <div class="field"><label>الترم</label><select name="term"><option value="">اختار الترم</option><option value="الترم الأول">الترم الأول</option><option value="الترم الثاني">الترم الثاني</option></select></div></div>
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
      </div>`}async function Mt(t){const e=await DB.catalog.subject(t);if(!e.can_manage)throw new Error("المادة دي مش بتاعتك — مينفعش تعدل فيها.");const s=e.units.reduce((l,b)=>l+b.lessons.length,0),a=e.units.reduce((l,b)=>l.concat(b.lessons.map(w=>w.id)),[]),i=[];for(const l of a.slice(0,6))(await DB.comments.list(l,null)).forEach(b=>i.push(b));i.sort((l,b)=>new Date(b.created_at)-new Date(l.created_at)),i.splice(8);const c=await DB.moderation.list(e.id),p=await DB.codes.list(e.id),u=DB.auth.current().role==="admin"?await DB.admin.users():[],v={},m={},r=u.length?u:i.filter(function(l){return l.author_role==="student"&&l.user_id&&!m[l.user_id]&&(m[l.user_id]=1)}).map(function(l){return{id:l.user_id,name:l.author||"طالب",role:"student"}});i.forEach(l=>{l.author_role==="student"&&(v[l.user_id]=!0)});const n=r.filter(l=>l.role==="student").sort((l,b)=>(v[b.id]?1:0)-(v[l.id]?1:0));return`
      <div class="page-head">
        <div><div class="eyebrow"><a href="#/teacher">لوحة المعلم</a> · إدارة المادة</div>
        <h1 class="h1">${d(e.title)}</h1>
        <div class="sub">${S(e.units.length)} · ${B(s)} · صاحبها: ${d(e.owner)}</div></div>
        <div class="spacer"></div>
        <div class="pill-row">
          <span class="chip ${e.status==="published"?"green":"amber"}">${e.status==="published"?"منشورة":"مسودة"}</span>
          ${e.status==="published"?`<button class="btn btn-sm" data-act="publish" data-id="${e.id}" data-status="draft">إلغاء النشر</button>`:`<button class="btn btn-primary btn-sm" data-act="publish" data-id="${e.id}" data-status="published">نشر المادة</button>`}
          <a class="btn btn-sm" href="#/subject/${e.id}">معاينة كطالب</a>
        </div>
      </div>
      <div class="grid g2">
        <div>
          ${e.units.map(l=>`<div class="unit">
            <div class="unit-head"><div class="unit-num">${l.n}</div>
              <div style="flex:1"><h4>${d(l.title)}</h4><div class="u-meta">${d(l.pages||"")} · ${l.lessons.length} دروس</div></div></div>
            <div class="unit-body">${l.lessons.map(b=>`<div class="lrow">
              <span class="code">${d(b.code)}</span>
              <div class="t">${d(b.title)}<div class="pg">${d(b.pages||"")} · ${(b.content.blocks||[]).length} فقرة · ${(b.content.cards||[]).length} كارت · ${(b.practice||[]).length} سؤال</div></div>
              <button class="b-btn" data-act="toggle-access" data-id="${b.id}" data-access="${b.access==="free"?"paid":"free"}" title="اضغط لتغيير النوع">${b.access==="free"?"مجاني":"مدفوع"}</button>
              <select data-act="tpl" data-id="${b.id}" style="font-size:11px;border-radius:8px;padding:4px 6px">
                ${DIAGRAMS.TYPES.map(w=>`<option value="${w.k}" ${(b.template||"radial")===w.k?"selected":""}>${w.short}</option>`).join("")}
              </select>
              <span class="chip ${b.status==="published"?"green":"gray"}" style="font-size:10px">${b.status==="published"?"منشور":"مسودة"}</span>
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
            <h3 style="margin-bottom:6px">${y("shield",16)} الإشراف على التعليقات</h3>
            <p class="sub">إخفاء تعليق مخالف، أو حظر طالب من التعليق على المادة دي. مفيش حذف نهائي — الإدارة تقدر ترجع أي إجراء.</p>
            <div class="sep"></div>
            <b style="font-size:13px">آخر التعليقات</b>
            <div style="margin-top:8px;max-height:260px;overflow:auto">
              ${i.length?i.map(l=>`<div class="cmt ${l.hidden?"deleted":""}">
                <div class="ch"><b>${d(l.author)}</b><span class="chip ${A(l.author_role)}" style="font-size:10px;padding:1px 6px">${D(l.author_role)}</span><span class="when">${k(l.created_at)}</span></div>
                <p>${_(l.body)}</p>
                <div class="acts">
                  ${l.hidden?`<span class="chip red" style="font-size:10px">مخفي</span><button class="b-btn" data-act="unhide-comment" data-id="${l.id}">${y("undo",11)} إرجاع</button>`:`<button class="b-btn" data-act="hide-comment" data-id="${l.id}">${y("shield",11)} إخفاء</button>`}
                  ${l.author_role==="student"?`<button class="b-btn" data-act="ban-now" data-id="${l.user_id}">حظر الطالب</button>`:""}
                </div></div>`).join(""):'<div class="empty">مفيش تعليقات على المادة دي.</div>'}
            </div>
            <div class="sep"></div>
            <b style="font-size:13px">المحظورون (${c.length})</b>
            ${c.length?c.map(l=>`<div style="display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:7px 0">
              <div style="flex:1"><b style="font-size:12.5px">${d(l.student)}</b><div class="hint">${d(l.reason)} · ${k(l.created_at)}</div></div>
              <button class="b-btn" data-act="unban" data-id="${l.id}">فك الحظر</button>
            </div>`).join(""):'<div class="hint" style="margin:6px 0">مفيش طلبة محظورين.</div>'}
            <form data-form="ban" data-subject="${e.id}" style="margin-top:10px">
              <div class="grid g2">
                <div class="field"><label>حظر طالب</label><select name="student">${n.map(l=>`<option value="${l.id}">${d(l.name)}</option>`).join("")}</select></div>
                <div class="field"><label>السبب</label><input name="reason" placeholder="مثال: إساءة أو كلام خارج الموضوع"></div>
              </div>
              <button class="btn btn-danger btn-sm" type="submit">حظر من التعليق على المادة</button>
            </form>
          </div>
          <div class="card pad">
            <h3 style="margin-bottom:6px">${y("spark",16)} استيراد محتوى من ملف</h3>
            <p class="sub">ارفع ملف (نص/Markdown/JSON) أو الصق المحتوى، والتحويل بيحصل جوه المنصة بدون أي خدمة مدفوعة، وتشوف معاينة قبل الحفظ.</p>
            <form data-form="import" data-subject="${e.id}">
              <div class="field"><label>الملف</label><input type="file" name="file" accept=".txt,.md,.markdown,.json"></div>
              <div class="field"><label>أو الصق المحتوى هنا</label><textarea name="text" placeholder="الوحدة 1: مدخل...&#10;الدرس 1.1: ...&#10;تعريف: ..."></textarea></div>
              <div class="field"><label>ضيف الدروس على وحدة</label>
                <select name="unit"><option value="new">وحدة جديدة (من الملف)</option>${e.units.map(l=>`<option value="${l.id}">${d(l.title)}</option>`).join("")}</select>
              </div>
              <button class="btn btn-primary btn-sm" type="submit" style="width:100%">حوّل وعاين</button>
            </form>
            <div class="small-note" style="margin-top:10px">التنسيق المطلوب: <b>الوحدة 1:</b> ثم <b>الدرس 1.1:</b> ثم العناوين الخمسة: <b>## الشرح</b> · <b>## إنفوجرافيك</b> · <b>## فيديو</b> · <b>## الكويز</b> · <b>## ورقة العمل</b>. وكمان بيقبل الصيغة القديمة: «تعريف:» و«ملاحظة:» و«- » للنقاط و«س: / ج:» للكروت و«كويز:» للأسئلة.</div>
          </div>
          ${It(e,p)}
          ${h.preview?zt():""}
        </div>
      </div>`}function Lt(t){const e=t.max_uses||1,s=(t.used_count||0)>=e,a=t.expires_at&&new Date(t.expires_at).getTime()<Date.now();return s?["خلص","red"]:a?["منتهي","amber"]:["شغال","green"]}function It(t,e){return`<div class="card pad" id="codes" style="margin-top:14px;border-color:var(--brand-100)">
      <div class="pill-row" style="justify-content:space-between">
        <h3 style="margin:0">${y("spark",16)} أكواد التفعيل</h3>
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
        <tbody>${e.map(s=>{const a=Lt(s);return`<tr>
            <td class="mono" style="font-size:12.5px;letter-spacing:.5px">${d(s.code)}</td>
            <td>${s.days}</td>
            <td>${s.used_count||0} / ${s.max_uses||1}</td>
            <td class="hint">${s.expires_at?k(s.expires_at):"من غير انتهاء"}</td>
            <td class="hint">${k(s.created_at)}</td>
            <td><span class="chip ${a[1]}">${a[0]}</span></td>
            <td><button class="b-btn" data-act="copy-code" data-code="${d(s.code)}">نسخ</button></td>
          </tr>`}).join("")}</tbody></table></div>`:'<div class="empty">مفيش أكواد لسه — اعمل أول كود من الفورم فوق.</div>'}
    </div>`}function zt(){const t=h.preview,e=t.units[0]||{lessons:[]},s=e.lessons[0]||{blocks:[]};return`<div class="card pad" style="margin-top:12px;border-color:var(--brand-100)">
      <div class="pill-row" style="justify-content:space-between"><b>معاينة قبل الحفظ</b><span class="chip green">${S(t.stats.units)} · ${B(t.stats.lessons)}</span></div>
      ${t.warnings.length?`<div class="warnbox" style="margin-top:8px">${t.warnings.map(d).join("<br>")}</div>`:'<div class="okbox" style="margin-top:8px">الملف اتفهم كامل، مفيش تحذيرات.</div>'}
      ${t.report&&t.report.length?`<div class="warnbox" style="margin-top:8px"><b>أقسام ناقصة:</b><br>${t.report.slice(0,8).map(a=>d("درس "+a.code+" — "+a.missing.join(" · "))).join("<br>")}${t.report.length>8?"<br>… و"+$(t.report.length-8)+" درس كمان":""}</div>`:'<div class="okbox" style="margin-top:8px">الخمسة أقسام موجودة في كل الدروس.</div>'}
      <div class="imp-preview" style="margin-top:10px">
        <div class="eyebrow">${d(e.title||"")}</div>
        <b>${d(s.title||"")}</b>
        <div style="margin-top:6px;font-size:13px">
          ${(s.blocks||[]).slice(0,3).map(a=>a.t==="def"?`<div class="def">${_(a.x)}</div>`:a.t==="ul"?`<ul class="ul">${(a.x||[]).map(i=>`<li>${_(i)}</li>`).join("")}</ul>`:`<p>${_(a.x)}</p>`).join("")}
        </div>
      </div>
      <form data-form="import-save" style="margin-top:10px">
        <button class="btn btn-primary btn-sm" type="submit">حفظ ${t.stats.lessons} درس في المادة</button>
      </form>
    </div>`}function Ct(){const t=h.preview,e=t.units.reduce((s,a)=>s+a.lessons.length,0);return`<div class="imp-preview" style="margin-top:12px">
      <div class="pill-row" style="justify-content:space-between">
        <b>${d(t.title)}</b><span class="chip green">${S(t.units.length)} · ${B(e)}</span>
      </div>
      ${t.warnings.length?`<div class="warnbox" style="margin-top:8px">${t.warnings.map(d).join("<br>")}</div>`:'<div class="okbox" style="margin-top:8px">الملف اتفهم كامل.</div>'}
      <div style="margin-top:8px;font-size:12.5px">${t.units.map(s=>`<div style="border-bottom:1px solid var(--line);padding:5px 0"><b>${d(s.title)}</b> — ${s.lessons.map(a=>d(a.title)).join(" · ")}</div>`).join("")}</div>
      <form data-form="admin-import-save" style="margin-top:10px">
        <button class="btn btn-primary btn-sm" type="submit">إنشاء المادة كمسودة (${e} درس)</button>
        <span class="hint" style="margin-inline-start:8px">بعد الإنشاء تفتح صفحة المادة وتراجعها وتنشرها.</span>
      </form>
    </div>`}async function Tt(){const t=DB.auth.current();if(t.role!=="admin")throw new Error("لوحة المالك للإدارة بس.");const e=await DB.admin.stats(),s=await DB.catalog.subjects(),a=await DB.admin.codes(),i=await DB.admin.activity(),c=await DB.admin.audit(60),p=await DB.admin.users(),u=await DB.moderation.queue(),v=h.ownerTab||"overview",m=`<div class="tabs">${[["overview","نظرة عامة"],["subjects","المواد"],["users","المستخدمون"],["comments","التعليقات والمراجعة"],["codes","أكواد التفعيل"],["activity","آخر النشاط والمراجعة"],["audit","سجل التدقيق"]].map(([n,l])=>`<button class="tab ${v===n?"active":""}" data-act="owner-tab" data-tab="${n}">${l}${n==="comments"&&u.hidden.length?" · "+u.hidden.length:""}${n==="activity"&&i.filter(b=>b.status!=="published").length?" · "+i.filter(b=>b.status!=="published").length:""}</button>`).join("")}</div>`;let r="";return v==="overview"?r=`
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
            <div style="display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:8px 0"><div style="flex:1">تعليقات مخفية</div><span class="chip ${u.hidden.length?"amber":"gray"}">${u.hidden.length}</span></div>
            <div style="display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:8px 0"><div style="flex:1">طلبات معلمين مفتوحة</div><span class="chip ${i.filter(n=>n.status!=="published").length?"amber":"gray"}">${i.filter(n=>n.status!=="published").length}</span></div>
            <div style="display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:8px 0"><div style="flex:1">طلبة محظورين</div><span class="chip ${u.bans.length?"red":"gray"}">${u.bans.length}</span></div>
            <div style="display:flex;gap:8px;align-items:center;padding:8px 0"><div style="flex:1">محاولات مرفوضة</div><span class="chip ${e.denied?"red":"gray"}">${e.denied}</span></div>
          </div>
          <div class="card pad">
            <h3 style="margin-bottom:8px">آخر الحركات</h3>
            ${c.slice(0,6).map(n=>`<div style="display:flex;gap:8px;border-bottom:1px solid var(--line);padding:6px 0;font-size:12px">
              <span class="hint">${k(n.at)}</span><b>${d(n.actor_name)}</b><span style="flex:1">${d(n.action)}</span>
              <span class="${n.result==="denied"?"result-denied":"result-ok"}">${n.result==="denied"?"مرفوض":"تم"}</span></div>`).join("")}
          </div>
        </div>`:v==="subjects"?r=`<div class="card pad">
        <h3 style="margin-bottom:10px">المواد</h3>
        <div class="tbl-wrap"><table class="data">
          <thead><tr><th>المادة</th><th>المعلم</th><th>دروس</th><th>الحالة</th><th>إجراءات</th></tr></thead>
          <tbody>${s.map(n=>`<tr>
            <td><b>${d(n.title)}</b><div class="hint">${d(n.grade||"")}</div></td>
            <td>${d(n.owner)}</td><td>${n.lessons_count}</td>
            <td><span class="chip ${n.status==="published"?"green":"amber"}">${n.status==="published"?"منشورة":"مسودة"}</span></td>
            <td class="pill-row">
              <a class="b-btn" href="#/teacher/${n.id}">إدارة</a>
              ${n.status==="published"?`<button class="b-btn" data-act="publish" data-id="${n.id}" data-status="draft">إلغاء النشر</button>`:`<button class="b-btn" data-act="publish" data-id="${n.id}" data-status="published">نشر</button>`}
              <button class="b-btn" data-act="archive" data-id="${n.id}">أرشفة</button>
            </td></tr>`).join("")}</tbody>
        </table></div>
        <div class="hint" style="margin-top:8px">مفيش زرار "حذف" في المنصة كلها — أرشفة بس، والبيانات تفضل في السجل.</div>
      </div>`:v==="users"?r=`<div class="card pad">
        <h3 style="margin-bottom:10px">المستخدمون (${p.length})</h3>
        <div class="tbl-wrap"><table class="data">
          <thead><tr><th>الاسم</th><th>النوع</th><th>الدخول</th><th>تعليقات</th><th>اشتراك</th><th>حظر</th><th>الحالة</th><th></th></tr></thead>
          <tbody>${p.map(n=>`<tr>
            <td><b>${d(n.name)}</b></td>
            <td><span class="chip ${A(n.role)}">${D(n.role)}</span></td>
            <td class="hint" dir="ltr">${d(n.email||n.phone||"")}</td>
            <td>${n.comments}</td><td>${n.subs}</td><td>${n.bans}</td>
            <td><span class="chip ${n.status==="active"?"green":"red"}">${n.status==="active"?"نشط":"موقوف"}</span></td>
            <td>${n.id===t.id?"":`<button class="b-btn" data-act="suspend-user" data-id="${n.id}" data-status="${n.status==="active"?"suspended":"active"}">${n.status==="active"?"إيقاف":"تنشيط"}</button>`}</td>
          </tr>`).join("")}</tbody>
        </table></div>
      </div>`:v==="comments"?r=`<div class="grid g2">
        <div class="card pad">
          <h3 style="margin-bottom:8px">مخفي — محتاج مراجعة (${u.hidden.length})</h3>
          ${u.hidden.length?u.hidden.map(n=>`<div class="cmt deleted">
            <div class="ch"><b>${d(n.author)}</b><span class="when">${k(n.created_at)}</span></div>
            <p>${_(n.body)}</p>
            <div class="acts"><span class="anchor">${d(n.code||"")} · ${d(n.lesson||"")}</span>
            <span class="hint">أخفاه ${d(n.by_name)}</span>
            <button class="b-btn" data-act="unhide-comment" data-id="${n.id}">إرجاع</button></div>
          </div>`).join(""):'<div class="empty">مفيش تعليقات مخفية.</div>'}
        </div>
        <div class="card pad">
          <h3 style="margin-bottom:8px">آخر التعليقات الظاهرة</h3>
          ${u.latest.map(n=>`<div class="cmt">
            <div class="ch"><b>${d(n.author)}</b><span class="when">${k(n.created_at)}</span></div>
            <p>${_(n.body)}</p>
            <div class="acts"><span class="anchor">${d(n.code||"")} · ${d(n.lesson||"")}</span>
            <button class="b-btn" data-act="hide-comment" data-id="${n.id}">إخفاء</button></div>
          </div>`).join("")||'<div class="empty">مفيش تعليقات.</div>'}
        </div>
      </div>
      <div class="card pad" style="margin-top:14px">
        <h3 style="margin-bottom:8px">طلبة محظورين (${u.bans.length})</h3>
        ${u.bans.length?`<div class="tbl-wrap"><table class="data"><thead><tr><th>الطالب</th><th>المادة</th><th>السبب</th><th>مين</th><th></th></tr></thead>
          <tbody>${u.bans.map(n=>`<tr><td><b>${d(n.student)}</b></td><td>${d(n.subject||"")}</td><td>${d(n.reason)}</td><td class="hint">${d(n.by_name)} · ${k(n.created_at)}</td>
          <td><button class="b-btn" data-act="unban" data-id="${n.id}">فك الحظر</button></td></tr>`).join("")}</tbody></table></div>`:'<div class="empty">مفيش حظر نشط.</div>'}
      </div>`:v==="codes"?r=`<div class="grid g2">
        <div class="card pad">
          <h3 style="margin-bottom:10px">توليد أكواد</h3>
          <form data-form="codes">
            <div class="grid g2">
              <div class="field"><label>المادة</label><select name="subject">${s.map(n=>`<option value="${n.id}">${d(n.title)}</option>`).join("")}</select></div>
              <div class="field"><label>عدد الأيام</label><input name="days" type="number" value="30" min="1"></div>
              <div class="field"><label>عدد الأكواد</label><input name="count" type="number" value="3" min="1" max="50"></div>
              <div class="field"><label>مرات الاستخدام لكل كود</label><input name="maxUses" type="number" value="1" min="1" max="100"></div>
            </div>
            <button class="btn btn-primary btn-sm" type="submit">توليد</button>
          </form>
        </div>
        <div class="card pad">
          <h3 style="margin-bottom:10px">الأكواد (${a.length})</h3>
          <div style="max-height:420px;overflow:auto">${a.map(n=>`<div style="display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:7px 0">
            <b class="mono" style="font-size:12px">${d(n.code)}</b>
            <span class="hint">${n.days} يوم · ${n.used_by.length}/${n.max_uses}</span>
            <span class="chip ${n.used_by.length>=n.max_uses?"red":"green"}" style="margin-inline-start:auto;font-size:10px">${n.used_by.length>=n.max_uses?"مستنفد":"متاح"}</span>
          </div>`).join("")||'<div class="empty">مفيش أكواد.</div>'}</div>
        </div>
      </div>`:v==="activity"?r=`<div class="card pad">
        <h3 style="margin-bottom:6px">آخر النشاط والمراجعة</h3>
        <p class="sub">آخر المواد بترتيب آخر تعديل — المعلم، التاريخ، الحالة. تقدر تعاينها كطالب، وتلغي النشر أو تؤرشف بسبب مكتوب بيتسجل في سجل التدقيق.</p>
        ${i.length?`<div style="display:flex;flex-direction:column;gap:10px">${i.map(n=>`<div style="border:1px solid var(--line);border-radius:12px;padding:10px">
            <div class="pill-row" style="justify-content:space-between;gap:8px">
              <b style="font-size:14px">${d(n.title)}</b>
              <span class="chip ${n.status==="published"?"green":n.status==="archived"?"red":"amber"}">${n.status==="published"?"منشورة":n.status==="archived"?"مؤرشفة":"مسودة"}</span>
            </div>
            <div class="hint" style="margin-top:4px">${d(n.grade||"")} ${d(n.term||"")} · ${d(n.owner||"—")} · ${k(n.updated_at||n.created_at)}</div>
            <div class="pill-row" style="margin-top:8px;gap:6px;flex-wrap:wrap">
              <a class="b-btn" href="#/subject/${n.id}">معاينة</a>
              <input name="reason" placeholder="سبب الإلغاء / الأرشفة" style="flex:1;min-width:120px">
              <button class="b-btn" type="button" data-act="archive-subject" data-id="${n.id}" data-status="draft">إلغاء النشر</button>
              <button class="b-btn" type="button" data-act="archive-subject" data-id="${n.id}" data-status="archived">أرشفة</button>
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
        ${h.preview&&h.preview.title?Ct():""}
      </div>`:r=`<div class="card pad">
        <h3 style="margin-bottom:10px">سجل التدقيق (${c.length})</h3>
        <div class="tbl-wrap" style="max-height:600px"><table class="data">
          <thead><tr><th>الوقت</th><th>مين</th><th>العملية</th><th>التفاصيل</th><th>النتيجة</th></tr></thead>
          <tbody>${c.map(n=>`<tr>
            <td class="hint">${k(n.at)}</td><td>${d(n.actor_name)}</td>
            <td class="mono" style="font-size:11.5px">${d(n.action)}</td>
            <td class="hint">${d(n.detail||"")}</td>
            <td class="${n.result==="denied"?"result-denied":"result-ok"}">${n.result==="denied"?"مرفوض":"تم"}</td>
          </tr>`).join("")}</tbody>
        </table></div>
        <div class="hint" style="margin-top:8px">السجل append-only: محدش يقدر يعدله أو يمسح منه — حتى الإدارة.</div>
      </div>`,`
      <div class="page-head"><div><div class="eyebrow">لوحة المالك</div><h1 class="h1">كل حاجة في مكان واحد</h1>
      <div class="sub">المواد، المستخدمون، التعليقات والمراجعة، الأكواد، آخر النشاط والمراجعة، والسجل.</div></div></div>
      ${m}${r}`}window.__boot=async()=>{await DB.ready(),__LOC.hash||(__LOC.hash=DB.auth.current()?"#/home":"#/welcome"),await g()}})();
