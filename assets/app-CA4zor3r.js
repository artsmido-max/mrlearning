(function(){const I=window.__BRAND||{};I.siteName,I.sectionName;const D=(t,e)=>document.querySelector(t),n=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),k=t=>(t=+t||0,t===0?"لا وحدات":t===1?"وحدة واحدة":t===2?"وحدتان":t<=10?t+" وحدات":t+" وحدة"),w=t=>(t=+t||0,t===0?"لا دروس":t===1?"درس واحد":t===2?"درسان":t<=10?t+" دروس":t+" درسًا"),B=t=>{var e=String(t??"");if(!e)return"";if(!/[\u0621-\u064A]/.test(e))return'<span class="mtx">'+n(e)+"</span>";for(var s=/[0-9A-Za-z\u00B2\u00B3\u00B0\u221A\u221B\u00D7\u00F7\u003D\u002B\u2212\u002D\u005E\/()\[\]{}\u002E\u002C\u0025\s]+/g,a="",d=0,l;l=s.exec(e);){var c=l[0],o=c.match(/^\s*/)[0].length,r=c.match(/\s*$/)[0].length,u=c.slice(o,c.length-r);a+=n(e.slice(d,l.index))+c.slice(0,o),u&&/[0-9]/.test(u)?a+='<span class="mtx">'+n(u)+"</span>":a+=n(u),a+=c.slice(c.length-r),d=l.index+c.length}return a+n(e.slice(d))},$=t=>B(t).replace(/\n/g,"<br>"),b={route:{name:"home",id:"",q:new URLSearchParams},tab:"شرح",quiz:{},drawer:null,loginMode:"in",preview:null,ownerTab:"overview",openUnits:{},importing:!1,busy:!1},S=[{k:"شرح",label:"الشرح"},{k:"انفوجرافيك",label:"الإنفوجرافيك"},{k:"خريطة",label:"المخطط"},{k:"كروت",label:"الفلاش كاردز"},{k:"ورقة عمل",label:"ورقة العمل"},{k:"كويز",label:"الكويز"},{k:"فيديو",label:"الفيديو"}],U={home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h14V10"/>',teacher:'<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 6a3 3 0 0 1 0 6"/><path d="M17 14a5 5 0 0 1 4 5"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',lock:'<rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',film:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>',shield:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',comment:'<path d="M21 12a8 8 0 0 1-8 8H8l-5 3 1.5-5A8 8 0 1 1 21 12z"/>',trash:'<path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/>',undo:'<path d="M9 7 4 12l5 5"/><path d="M4 12h9a6 6 0 0 1 0 12h-2"/>',plus:'<path d="M12 5v14M5 12h14"/>',print:'<path d="M7 8V4h10v4"/><rect x="4" y="8" width="16" height="8" rx="2"/><path d="M7 16h10v4H7z"/>',play:'<path d="M8 5l11 7-11 7z"/>',check:'<path d="M4 12l5 5L20 6"/>',alert:'<path d="M12 4 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>'};function g(t,e){return'<svg width="'+(e||14)+'" height="'+(e||14)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;flex:0 0 auto">'+(U[t]||"")+"</svg>"}function N(t){const e=String(t||"").trim();if(!e)return"";if(/^[\w-]{11}$/.test(e))return e;const s=e.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);return s?s[1]:""}function m(t,e){const s=D("#toasts");if(!s){alert(t);return}const a=document.createElement("div");a.className="toast "+(e||""),a.innerHTML='<span class="tdot '+(e||"")+'"></span><span>'+n(t)+"</span>",s.appendChild(a),setTimeout(()=>{a.style.opacity="0",a.style.transform="translateY(6px)",a.style.transition=".3s",setTimeout(()=>a.remove(),320)},4200)}function y(t){if(!t)return"";const e=new Date(t),s=(Date.now()-e)/1e3;return s<60?"دلوقتي":s<3600?"قبل "+Math.floor(s/60)+" دقيقة":s<86400?"قبل "+Math.floor(s/3600)+" ساعة":s<86400*7?"قبل "+Math.floor(s/86400)+" يوم":e.toLocaleDateString("ar-EG",{day:"numeric",month:"short",year:"numeric"})}const z=t=>({submitted:"تم الإرسال",review:"تحت المراجعة",published:"منشور",rejected:"محتاج تعديل"})[t]||t,C=t=>({submitted:"gray",review:"amber",published:"green",rejected:"red"})[t]||"gray",_=t=>({student:"طالب",teacher:"معلم",admin:"إدارة"})[t]||t,L=t=>t==="teacher"?"violet":t==="admin"?"amber":"gray",q=t=>(t||"?").trim().charAt(0);function F(){const t=(__LOC.hash||"").replace(/^#\/?/,""),[e,s]=t.split("?"),a=e.split("/").filter(Boolean),d=new URLSearchParams(s||"");let l=a[0]||"home",c=a[1]?decodeURIComponent(a[1]):"";return l==="lesson"&&(a.length>=3?(d.set("s",decodeURIComponent(a[1])),c=decodeURIComponent(a[2])):d.get("s")||(l="subjects",c="")),{name:l,id:c,q:d}}function R(t){if(!t)return[];const e=t.role==="admin"?"#/admin":t.role==="teacher"?"#/teacher":"#/home",s=t.role==="admin"?"admin":t.role==="teacher"?"teacher":"home";return[{href:"#/home",label:"الرئيسية",icon:g("home",18),k:"home"},{href:"#",label:"المراحل",icon:g("spark",18),k:"stages",act:"open-stages"},{href:e,label:"لوحتي",icon:g("teacher",18),k:s,act:t.role==="admin"?"open-dash":""},{href:"#/me",label:"حسابي",icon:g("user",18),k:"me"}]}function X(t,e){if(!t)return e+'<div class="toasts" id="toasts"></div>';const s=R(t),a=b.route.name;return`
      <header class="topbar"><div class="topbar-in">
        <a class="logo" href="#/home"><img class="mark-img" src="./img/logo-ref.png" srcset="./img/logo-ref.png 1x, ./img/logo-ref@2x.png 2x" alt="Mr.learning" width="88" height="88"></a>
        <nav class="nav">
          ${s.map(d=>`<a href="${d.href}" data-act="${d.act||""}" class="${a===d.k?"active":""}">${d.label}</a>`).join("")}
        </nav>
        ${t?`<div class="userchip">
          <span class="avatar ${t.role==="teacher"?"t":t.role==="admin"?"a":""}">${n(q(t.name))}</span>
          <span class="who"><b>${n(t.name)}</b><span>${_(t.role)}</span></span>
        </div>`:""}
      </div></header>
      <main id="view">${e}</main>
      ${t?`<nav class="bottombar">${s.map(d=>`<a href="${d.href}" class="${a===d.k?"active":""}"><i>${d.icon}</i><span>${d.label}</span></a>`).join("")}</nav>`:""}
             <div class="ssheet" id="stagesheet"><div class="ss-bd" data-act="close-stages"></div><div class="ss-pn"><div class="ss-ttl">المراحل</div><a href="#/primary">ابتدائي</a><a href="#/stage/prep">إعدادي</a><a href="#/stage/sec">ثانوي</a><a href="#/stage/acc">محاسبة</a></div></div><div class="ssheet" id="dashsheet"><div class="ss-bd" data-act="close-dash"></div><div class="ss-pn"><div class="ss-ttl">اللوحات</div><a href="#/admin">لوحة المالك</a><a href="#/teacher">لوحة المعلم</a><a href="#/home">لوحة الطالب</a></div></div>       <div class="toasts" id="toasts"></div>`}function V(t){const e=t&&t.message||String(t);return`<div class="lockcard" style="max-width:560px;margin:40px auto">
      <div class="big" style="color:var(--brand-700)">${g("lock",34)}</div>
      <h3>الصفحة دي مش متاحة لحسابك</h3>
      <p class="sub">${n(e)}</p>
      <div class="pill-row"><a class="btn btn-primary" href="#/home">رجوع للرئيسية</a></div>
    </div>`}function j(){try{var t=document.querySelector(".acc-shell");t&&(t.scrollTop=0),document.scrollingElement&&(document.scrollingElement.scrollTop=0),window.scrollTo(0,0)}catch{}}let M=0;async function h(){const t=++M;b.primaryShell=!1,b.route=F(),b.route.name==="login"&&b.route.q.get("mode")==="signup"&&(b.loginMode="up");const e=DB.auth.current();if(window.__landing&&window.__landing.names[b.route.name]){const a=await window.__landing.html(b.route.name,!!e,b.route.id);if(t!==M)return;document.body.classList.remove("pr-shell"),D("#app").innerHTML=a+'<div class="toasts" id="toasts"></div>',j();return}if(!e&&b.route.name!=="login"){__LOC.hash="#/welcome";return}if(e&&b.route.name==="login"){__LOC.hash="#/home";return}let s="";try{s=await({login:P,home:T,subject:Y,lesson:W,paywall:H,teacher:vt,admin:yt,me:G}[b.route.name]||T)(b.route.id,b.route.q)}catch(a){console.error(a),s=V(a)}t===M&&(D("#app").innerHTML=X(e,s),document.body.classList.toggle("pr-shell",!!b.primaryShell),j(),O(),b.drawer&&ut(),setTimeout(j,0),setTimeout(j,60),setTimeout(j,200),setTimeout(j,500))}window.__render=h,window.__toast=m,window.__state=b,document.addEventListener("click",async t=>{const e=t.target.closest("[data-act]");if(!e)return;const s=e.dataset.act;try{if(s==="login-mode"){b.loginMode=e.dataset.mode,h();return}if(s==="open-stages"){var a=document.getElementById("stagesheet");a&&a.classList.add("on");return}if(s==="close-stages"){var d=document.getElementById("stagesheet");d&&d.classList.remove("on");return}if(s==="open-dash"){var l=document.getElementById("dashsheet");l&&l.classList.add("on");return}if(s==="close-dash"){var c=document.getElementById("dashsheet");c&&c.classList.remove("on");return}if(s==="toggle-unit"){const o=e.dataset.unit,r=!!(e.parentElement&&e.parentElement.querySelector(".unit-body"));b.openUnits[o]=!r,h();return}if(s==="open-lesson"){if(e.dataset.slug==="math-primary-1"){__LOC.hash="#/primary-lesson/"+encodeURIComponent(e.dataset.code);return}__LOC.hash="#/lesson/"+e.dataset.code+(e.dataset.subject?"?s="+encodeURIComponent(e.dataset.subject):"");return}if(s==="logout"){await DB.auth.signOut(),b.drawer=null,__LOC.hash="#/login";return}if(s==="tab"){b.tab=e.dataset.tab,h();return}if(s==="flip"){e.classList.toggle("on");return}if(s==="open-comments"){b.drawer={lessonId:e.dataset.lesson,block:e.dataset.block,label:e.dataset.label||"الدرس كله"},h();return}if(s==="close-drawer"){b.drawer=null,h();return}if(s==="del-comment"){await DB.comments.remove(e.dataset.id),m("تم حذف تعليقك (حذف ناعم — البيانات بتتحفظ في السجل).","ok"),h();return}if(s==="restore-comment"){await DB.comments.restore(e.dataset.id),m("تم استرجاع التعليق.","ok"),h();return}if(s==="tpl"){const o=e.tagName==="SELECT"?e.value:e.dataset.kind;await DB.teacher.setTemplate(e.dataset.id,o),m("تم تغيير شكل المخطط.","ok"),h();return}if(s==="opt"){const o=e.dataset.q,r=+e.dataset.i;b.quiz[o]={pick:r,checked:!0},h();return}if(s==="subscribe"){await DB.access.subscribe(e.dataset.subject,e.dataset.plan),m("تم تفعيل الاشتراك (وضع تجريبي).","ok"),__LOC.hash="#/subject/"+e.dataset.subject;return}if(s==="copy-code"){const o=e.dataset.code||"";try{await navigator.clipboard.writeText(o),m("تم نسخ الكود: "+o,"ok")}catch{m("الكود: "+o,"ok")}return}if(s==="focus-code"){const o=D('[data-form="redeem"] input[name="code"]');o&&(o.focus(),o.scrollIntoView({block:"center"}));return}if(s==="publish"){await DB.teacher.setStatus(e.dataset.id,e.dataset.status),m(e.dataset.status==="published"?"تم النشر.":"تم إلغاء النشر.","ok"),h();return}if(s==="archive"){await DB.teacher.archive(e.dataset.id),m("تمت الأرشفة (مفيش حذف نهائي).","warn"),h();return}if(s==="hide-comment"){await DB.moderation.hide(e.dataset.id,"مخالف لقواعد المنصة"),m("تم إخفاء التعليق (اتسجل في سجل التدقيق).","warn"),h();return}if(s==="unhide-comment"){await DB.moderation.unhide(e.dataset.id),m("تم إرجاع التعليق.","ok"),h();return}if(s==="ban-now"){const o=(__LOC.hash.split("/")[2]||"").split("?")[0];await DB.moderation.ban({subjectId:o,userId:e.dataset.id,reason:"مخالف لقواعد المنصة"}),m("تم حظر الطالب من التعليق على المادة.","warn"),h();return}if(s==="unban"){await DB.moderation.unban(e.dataset.id),m("تم فك الحظر.","ok"),h();return}if(s==="owner-tab"){b.ownerTab=e.dataset.tab,h();return}if(s==="suspend-user"){await DB.admin.setUserStatus(e.dataset.id,e.dataset.status),m(e.dataset.status==="active"?"تم تنشيط الحساب.":"تم إيقاف الحساب.","warn"),h();return}if(s==="upload-review"){await DB.uploads.setStatus(e.dataset.id,"review"),m("الطلب بقى تحت المراجعة.","ok"),h();return}if(s==="upload-reject"){await DB.uploads.setStatus(e.dataset.id,"rejected","محتاج تعديل — راجع الملاحظات"),m("تم رفض الطلب (مسجل في التدقيق).","warn"),h();return}if(s==="upload-publish"){const o=(await DB.uploads.list()).find(i=>i.id===e.dataset.id);if(!o)throw new Error("الطلب مش موجود.");const r=IMPORTER.parse(o.text);if(!r.units.length)throw new Error("الملف مش مفهوم — راجع التنسيق.");const u=await DB.teacher.createSubject({title:o.title,grade:o.grade,term:o.term,description:o.note});let v=0;for(const i of r.units){const p=await DB.teacher.addUnit({subjectId:u.id,title:i.title,pages:i.pages,big:i.big});for(const f of i.lessons)await DB.teacher.addLesson({subjectId:u.id,unitId:p.id,title:f.title,pages:f.pages,code:f.code,content:{blocks:f.blocks||[],infographics:[],cards:f.cards||[]},practice:f.practice||[]}),v++}await DB.teacher.setStatus(u.id,"published"),await DB.uploads.markPublished(o.id,u.id),m('اتنشرت مادة "'+o.title+'" بـ'+v+" درس.","ok"),__LOC.hash="#/subject/"+u.id;return}if(s==="toggle-access"){await DB.teacher.setLessonAccess(e.dataset.id,e.dataset.access),m("تم تغيير نوع الدرس (مجاني/مدفوع).","ok"),h();return}if(s==="mark-done"){await DB.catalog.markDone(e.dataset.id,e.dataset.done==="1"),h();return}if(s==="print"){window.print();return}if(s==="demo"){const o=e.dataset.role,r={student:["sara@mail.com","12345678"],teacher:["teacher@mail.com","12345678"],admin:["admin@mail.com","12345678"]}[o],u=D("#loginForm");u&&(u.identifier.value=r[0],u.password.value=r[1]),await DB.auth.signIn(r[0],r[1]),m("أهلاً بيك — دخلت كـ"+_(o),"ok"),__LOC.hash="#/home";return}if(s==="reset-demo"){DB.reset(),__LOC.hash="#/login",h();return}}catch(o){m(o.message||String(o),"err")}});async function A(t){if(t.__busy)return;const e=t.dataset.form,s=t.querySelector("button[type=submit]"),a=l=>t[l]?t[l].value:"",d=Array.from(t.querySelectorAll("[required]")).find(l=>!String(l.value||"").trim());if(d){d.focus(),m("املا الحقول المطلوبة الأول.","warn");return}t.__busy=!0;try{if(s&&(s.disabled=!0),e==="login")await DB.auth.signIn(a("identifier"),a("password")),m("أهلاً بيك 👋","ok"),__LOC.hash="#/home",h();else if(e==="signup")await DB.auth.signUp({name:a("name"),identifier:a("identifier"),password:a("password"),role:a("role"),stage:a("stage"),grade:a("grade")}),m("تم إنشاء الحساب.","ok"),__LOC.hash="#/stage/"+(a("stage")||"prep"),h();else if(e==="comment"){const l=b.drawer||{};await DB.comments.add({lessonId:t.dataset.lesson,blockRef:l.block||"general",body:a("body")}),t.reset(),m("تم إضافة تعليقك.","ok"),h()}else if(e==="redeem")await DB.access.redeem(a("code")),m("تم تفعيل الكود ✅","ok"),h();else if(e==="subject"){const l=await DB.teacher.createSubject({title:a("title"),grade:a("grade"),term:a("term"),description:a("description")});m("تم إنشاء المادة كمسودة.","ok"),__LOC.hash="#/teacher/"+l.id}else if(e==="unit")await DB.teacher.addUnit({subjectId:t.dataset.subject,title:a("title"),pages:a("pages"),big:a("big")}),m("تمت إضافة الوحدة.","ok"),h();else if(e==="lesson")await DB.teacher.addLesson({subjectId:t.dataset.subject,unitId:a("unit"),title:a("title"),pages:a("pages")}),m("تمت إضافة الدرس (مسودة).","ok"),h();else if(e==="video")await DB.media.set({lessonId:t.dataset.lesson,part:a("part"),title:a("title"),youtubeId:N(a("youtube"))}),m("تم حفظ مكان الفيديو.","ok"),h();else if(e==="ban")await DB.moderation.ban({subjectId:t.dataset.subject,userId:a("student"),reason:a("reason")}),m("تم حظر الطالب من التعليق على المادة دي.","warn"),h();else if(e==="upload"){const l=t.querySelector("input[type=file]");let c=a("text"),o="نص ملصوق";l&&l.files&&l.files[0]&&(c=await l.files[0].text(),o=l.files[0].name),await DB.uploads.create({title:a("title")==="__new"?a("title_new")||"مادة جديدة":a("title"),grade:a("grade"),term:a("term"),note:a("note"),filename:o,text:c}),t.reset(),m('تم إرسال الملف — هيتحوّل ويتراجع ويتنشر باسم "'+a("title")+'".',"ok"),h()}else if(e==="admin-import"){const l=a("text"),c=t.querySelector("input[type=file]");let o=l;!o&&c&&c.files&&c.files[0]&&(o=await c.files[0].text());const r=IMPORTER.parse(o);b.preview=Object.assign({},r,{title:a("title")||"مادة جديدة",grade:a("grade"),term:a("term"),description:a("description")}),m("تم التحويل: "+r.stats.units+" وحدة، "+r.stats.lessons+" درس.","ok"),h()}else if(e==="admin-import-save"){const l=b.preview;if(!l)throw new Error("مفيش محتوى محوّل.");const c=await DB.teacher.createSubject({title:l.title,grade:l.grade,term:l.term,description:l.description});let o=0;for(const r of l.units){const u=await DB.teacher.addUnit({subjectId:c.id,title:r.title,pages:r.pages,big:r.big});for(const v of r.lessons)await DB.teacher.addLesson({subjectId:c.id,unitId:u.id,title:v.title,pages:v.pages,code:v.code,content:{blocks:v.blocks||[],infographics:[],cards:v.cards||[]},practice:v.practice||[]}),o++}b.preview=null,m("اتعملت المادة بـ"+o+" درس (مسودة). راجعها وبعدين انشرها.","ok"),__LOC.hash="#/teacher/"+c.id}else if(e==="gen-code"){const l=await DB.codes.create({subjectId:t.dataset.subject,days:+a("days")||30,maxUses:+a("maxUses")||1,expiresAt:a("expires")||null});m("تم إنشاء الكود: "+(l&&l.code?l.code:""),"ok"),h()}else if(e==="codes"){const l=await DB.admin.createCodes({subjectId:a("subject"),days:+a("days"),count:+a("count"),maxUses:+a("maxUses")});m("تم توليد "+l.length+" كود.","ok"),h()}else if(e==="import"){const l=a("text"),c=t.querySelector("input[type=file]");let o=l;!o&&c&&c.files&&c.files[0]&&(o=await c.files[0].text());const r=IMPORTER.parse(o);b.preview=Object.assign({},r,{subjectId:t.dataset.subject,unitId:a("unit")}),m("تم التحويل: "+r.stats.units+" وحدة، "+r.stats.lessons+" درس.","ok"),h()}else if(e==="import-save"){const l=b.preview;if(!l)throw new Error("مفيش محتوى محوّل.");let c=0,o=0;for(const r of l.units){let u=o===0&&l.unitId&&l.unitId!=="new"?l.unitId:null;u||(u=(await DB.teacher.addUnit({subjectId:l.subjectId,title:r.title||"وحدة جديدة",pages:r.pages||"",big:r.big||""})).id);for(const v of r.lessons)await DB.teacher.addLesson({subjectId:l.subjectId,unitId:u,title:v.title,pages:v.pages,code:v.code,content:{blocks:v.blocks||[],infographics:[],cards:v.cards||[]},practice:v.practice||[]}),c++;o++}b.preview=null,m("تم حفظ "+c+" درس في المادة.","ok"),__LOC.hash="#/teacher/"+l.subjectId}}catch(l){m(l.message||String(l),"err")}finally{s&&(s.disabled=!1),t.__busy=!1}}document.addEventListener("submit",t=>{const e=t.target.closest("form[data-form]");e&&(t.preventDefault(),A(e))}),document.addEventListener("click",t=>{const e=t.target.closest('button[type="submit"]');if(!e||e.disabled)return;const s=e.closest("form[data-form]");s&&(t.preventDefault(),A(s))}),window.addEventListener("hashchange",()=>{b.drawer=null,b.tab="شرح",h()});async function P(){const t=b.loginMode==="up";return`<div class="auth">
      <div class="brandside">
        <div>
          <div class="logo" style="color:#fff;font-size:18px"><img class="mark-img" src="./img/logo-ref.png" srcset="./img/logo-ref.png 1x, ./img/logo-ref@2x.png 2x" alt="Mr.learning" width="88" height="88"></div>
          <h2 style="margin-top:34px">مقرر المحاسبة التفاعلي<br>بقى منصة كاملة</h2>
          <p>دروس وإنفوجرافيك وكويزات وفيديوهات شرح — للطالب حساب، وللمعلم لوحة يضيف منها مادته.</p>
          <div class="feat">
            <div><i>${g("lock")}</i><span>دخول بالإيميل أو رقم الموبايل</span></div>
            <div><i>${g("film")}</i><span>فيديو شرح لكل جزء + تعليقات على أي سطر</span></div>
            <div><i>${g("teacher")}</i><span>المعلم يضيف مادته وأداة تحوّل ملفه لنفس التنسيق</span></div>
            <div><i>${g("shield")}</i><span>محدش يقدر يمسح بيانات حد تاني — محفوظة في سجل</span></div>
          </div>
        </div>
        <div style="font-size:12px;color:#99f6e4">${window.SB_LIVE?"نسخة حية · متوصل بالسيرفر (بيانات حقيقية) · آخر تحديث 3 ديسمبر 2026، 10:45 م":"نسخة تجريبية — البيانات بتتخزن على الجهاز ده بس"}</div>
      </div>
      <div class="authside"><div class="authbox">
        <h3 style="font-size:22px">${t?"إنشاء حساب جديد":"تسجيل الدخول"}</h3>
        <p class="sub" style="margin-bottom:16px">${t?"طالب أو معلم — الإدارة بتفعّل المواد.":"ادخل بالإيميل أو رقم الموبايل والباسورد."}</p>
        <div class="seg">
          <button data-act="login-mode" data-mode="in" class="${t?"":"on"}">دخول</button>
          <button data-act="login-mode" data-mode="up" class="${t?"on":""}">حساب جديد</button>
        </div>
        ${t?`
        <form data-form="signup">
          <div class="field"><label>الاسم</label><input name="name" placeholder="مثال: سارة محمد" required></div>
          <div class="field"><label>الإيميل أو رقم الموبايل</label><input name="identifier" inputmode="email" dir="ltr" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="username" placeholder="name@mail.com أو 01012345678" required></div>
          <div class="field"><label>الباسورد</label><input name="password" type="password" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="6 حروف على الأقل" required></div>
          <div class="field"><label>أنا</label><select name="role"><option value="student">طالب</option><option value="teacher">معلم</option></select></div>
          <div class="field"><label>المرحلة</label><select name="stage"><option value="primary">ابتدائي</option><option value="prep">إعدادي</option><option value="sec">ثانوي</option><option value="acc">محاسبة</option></select></div>
          <div class="field"><label>الصف</label><select name="grade"><option value="أولى ابتدائي">أولى ابتدائي</option><option value="الأول الإعدادي">الأول الإعدادي</option><option value="الثاني الإعدادي">الثاني الإعدادي</option><option value="الثالث الإعدادي">الثالث الإعدادي</option><option value="الأول الثانوي">الأول الثانوي</option><option value="الثاني الثانوي">الثاني الثانوي</option><option value="الثالث الثانوي">الثالث الثانوي</option><option value="الثانية الثانوية — البكالوريا المصرية">الثانية الثانوية — البكالوريا المصرية</option></select></div>
          <button class="btn btn-primary" type="submit" style="width:100%">إنشاء الحساب</button>
        </form>`:`
        <form id="loginForm" data-form="login">
          <div class="field"><label>الإيميل أو رقم الموبايل</label><input name="identifier" inputmode="email" dir="ltr" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="username" placeholder="name@mail.com أو 01012345678" required></div>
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
    </div>`}async function T(){const t=DB.auth.current(),e=await DB.catalog.subjects(),s=(await DB.access.mine()).filter(d=>new Date(d.ends_at)>new Date),a=e.filter(d=>d.status==="published").sort(function(d,l){var c=function(o){var r=(o.slug||"")+" "+(o.grade||"");return/accounting|محاسب/.test(r)?3:/ابتدائ|primary/.test(r)?0:/إعدادي|prep/.test(r)?1:/ثانو|sec/.test(r)?2:3};return c(d)-c(l)});return`
      <div class="page-head">
        <div>
          <div class="eyebrow">لوحة الطالب</div>
          <h1 class="h1">أهلاً ${n(t.name.split(" ")[0])}</h1>
          <div class="sub">${t.role==="student"?"كمّل من حيث ما وقفت.":"أنت داخل بصلاحيات "+_(t.role)+"."}</div>
        </div>
        <div class="spacer"></div>
        ${s.length?`<span class="chip green">اشتراك فعّال لحد ${new Date(s[0].ends_at).toLocaleDateString("ar-EG",{day:"numeric",month:"long"})}</span>`:'<span class="chip">الخطة المجانية</span>'}
      </div>
      ${s.length?"":`<div class="card pad" style="margin-bottom:16px;display:flex;gap:12px;align-items:center;flex-wrap:wrap">
        <div style="flex:1;min-width:220px"><b>أنت على الخطة المجانية</b><div class="sub">الدرس الأول مفتوح كامل (شرح، إنفوجرافيك، كويز، تعليقات). الترقية تفتح باقي الدروس وفيديوهات الشرح.</div></div>
        <a class="btn btn-primary btn-sm" href="#/paywall/${a[0]?a[0].id:"s-acc"}">شوف خطط الترقية</a>
      </div>`}
      <div class="grid g2">
        ${a.map(d=>`
          <div class="card pad">
            <div class="pill-row" style="justify-content:space-between">
              <span class="chip">${k(d.units_count)} · ${w(d.lessons_count)}</span>
              ${d.subscribed?'<span class="chip green">مشترك</span>':'<span class="chip">مجاني</span>'}
            </div>
            <h3 style="margin:10px 0 4px;font-size:18px">${n(d.title)}</h3>
            <div class="sub">${n(d.grade)} · ${n(d.term)}</div>
            <p class="sub" style="margin-top:8px">${n(d.description||"")}</p>
            <div style="height:8px;border-radius:99px;background:#eef2f6;overflow:hidden;margin:12px 0 6px">
              <i style="display:block;height:100%;width:${d.lessons_count?Math.round(d.done_count/d.lessons_count*100):0}%;background:linear-gradient(90deg,#0d9488,#14b8a6)"></i>
            </div>
            <div class="hint">خلصت ${d.done_count} من ${w(d.lessons_count)}</div>
            <div class="pill-row" style="margin-top:12px">
              <a class="btn btn-primary btn-sm" href="#/subject/${d.id}">افتح المادة</a>
              ${d.can_manage?`<a class="btn btn-sm" href="#/teacher/${d.id}">إدارة المادة</a>`:""}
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
      </div>`:""}`}async function H(t){const e=await DB.catalog.subject(t),s=e.plans||[],a=s.find(l=>l.id==="free")||{name:"مجاني"},d=s.filter(l=>l.id!=="free");return`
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
          <h3 style="margin:8px 0 10px">تفتح باقي ${w(e.lessons_count)}</h3>
          ${d.map(l=>`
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
            <div class="field"><label>الكود</label><input name="code" placeholder="ACC-XXXX-XXXX" style="direction:ltr;text-align:center;letter-spacing:1px"></div>
            <button class="btn btn-primary" type="submit" style="width:100%">تفعيل الكود</button>
          </form>
          <div class="hint" style="margin-top:8px">${window.SB_LIVE?"الكود بيجي من معلم المادة أو من الإدارة.":'كود تجريبي: <b class="mono">ACC-TRIAL-2026</b>'}</div>
        </div>
        <div class="card pad">
          <h3 style="margin-bottom:10px">ليه الترقية منفصلة عن الدفع؟</h3>
          <div class="sub">المنصة بتسجّل الترقية في قاعدة البيانات (subscriptions + activation_codes). لما تقرر بوابة الدفع، بنربطها بنفس الجدول — من غير ما نعيد بناء المحتوى أو الصلاحيات.</div>
        </div>
      </div>`}async function G(){const t=DB.auth.current(),e=await DB.access.mine();return`
      <div class="page-head"><div><div class="eyebrow">حسابي</div><h1 class="h1">${n(t.name)}</h1>
      <div class="sub">${_(t.role)} · ${n(t.email||t.phone)}</div></div></div>
      <div class="grid g2">
        <div class="card pad">
          <h3 style="margin-bottom:10px">بيانات الحساب</h3>
          <div class="field"><label>الاسم</label><input value="${n(t.name)}" readonly></div>
          <div class="field"><label>الإيميل</label><input value="${n(t.email||"—")}" readonly></div>
          <div class="field"><label>الموبايل</label><input value="${n(t.phone||"—")}" readonly dir="ltr"></div>
          <div class="pill-row"><button class="btn" data-act="logout">تسجيل خروج</button>
          <button class="btn btn-danger" data-act="reset-demo">مسح بيانات النسخة التجريبية</button></div>
        </div>
        <div class="card pad">
          <h3 style="margin-bottom:10px">اشتراكاتي</h3>
          ${e.length?e.map(s=>`<div style="display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:9px 0">
            <div style="flex:1"><b>${n(s.subject?s.subject.title:"")}</b><div class="hint">لحد ${new Date(s.ends_at).toLocaleDateString("ar-EG")}</div></div>
            <span class="chip ${new Date(s.ends_at)>new Date?"green":"red"}">${new Date(s.ends_at)>new Date?"فعّال":"منتهي"}</span>
          </div>`).join(""):'<div class="empty">مفيش اشتراكات.</div>'}
          <a class="btn btn-sm" href="#/home">تصفح المواد</a>
        </div>
      </div>`}function J(t){const e=d=>String(d??"").replace(/[0-9]/g,l=>"٠١٢٣٤٥٦٧٨٩".charAt(+l)),s="<style>.prs{background:#0A2E4A;color:#F4FAFF;border-radius:22px;padding:16px;direction:rtl}.prs-hero{background:radial-gradient(760px 420px at 85% -20%,rgba(56,189,248,.42),transparent 62%);border-radius:18px;padding:16px;margin:0 0 14px}.prs-chip{display:inline-block;padding:5px 12px;border-radius:99px;background:rgba(250,204,21,.14);border:1px solid rgba(250,204,21,.55);color:#FACC15;font-size:12px;font-weight:900}.prs-h1{font-size:24px;font-weight:900;color:#fff;margin:10px 0 6px;line-height:1.4}.prs-h1 b{color:#FACC15}.prs-sub{color:#CFE6F5;font-size:13.5px;line-height:1.9;margin:0 0 12px}.prs-stats{display:flex;gap:8px;flex-wrap:wrap}.prs-stat{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:12px;padding:7px 12px;font-size:12px;font-weight:800;color:#DDEFFA}.prs-stat b{display:block;color:#FACC15;font-size:17px;line-height:1.3}.prs-sec h2{font-size:17px;font-weight:900;color:#fff;margin:14px 0 10px}.prs-row{display:flex;align-items:center;gap:12px;background:#fff;border-radius:16px;padding:11px 13px;margin-bottom:9px;border:1px solid #E3F0F8;color:#0B2A42}.prs-num{flex:none;width:46px;height:46px;border-radius:12px;display:grid;place-items:center;font-weight:900;font-size:15px;background:linear-gradient(135deg,#FACC15,#F59E0B);color:#3A2B00}.prs-t{display:block;font-weight:900;font-size:15px;color:#0B2A42;line-height:1.45}.prs-m{display:block;font-size:11.5px;color:#5B7A93;font-weight:800;margin-top:3px}.prs-go{margin-inline-start:auto;background:#0A2E4A;color:#FACC15;border-radius:10px;padding:9px 12px;font-size:12px;font-weight:900;white-space:nowrap}</style>",a=t.units.map(d=>{const l=d.lessons.map(c=>'<a class="prs-row" href="#/primary-lesson/'+encodeURIComponent(c.code)+'"><span class="prs-num">'+e(String(c.code).replace(".","-"))+'</span><span><span class="prs-t">'+n(c.title)+'</span><span class="prs-m">صفحة '+n(e(c.pages)||"—")+(c.access==="free"?" · مجاني":"")+'</span></span><span class="prs-go">شوف الدرس</span></a>').join("");return'<div class="prs-sec"><h2>الوحدة '+e(d.n)+": "+n(d.title)+"</h2>"+l+"</div>"}).join("");return s+'<div class="prs"><div class="prs-hero"><span class="prs-chip">ابتدائي · '+n(t.grade||"أولى ابتدائي")+'</span><h1 class="prs-h1">'+n(t.title)+"<br><b>"+n(t.term||"")+'</b></h1><p class="prs-sub">'+n(t.description||"")+'</p><div class="prs-stats"><div class="prs-stat"><b>'+e(t.lessons_count)+'</b>درس</div><div class="prs-stat"><b>'+e(t.units.length)+'</b>وحدة</div><div class="prs-stat"><b>مجاني</b>الوحدة الأولى</div></div></div>'+a+"</div>"}async function Y(t){const e=await DB.catalog.subject(t);if(e.slug==="math-primary-1")return b.primaryShell=!0,J(e);const s=DB.auth.current(),a=c=>s.role==="admin"||e.owner_id===s.id||e.subscribed||c.access==="free",d=e.lessons_count;let l=0;return e.units.forEach(c=>c.lessons.forEach(o=>{o.done&&l++})),`
      <div class="hero">
        <div class="pill-row">
          <span class="chip" style="background:rgba(255,255,255,.18);color:#fff;border-color:transparent">${n(e.grade)}</span>
          <span class="chip" style="background:rgba(255,255,255,.18);color:#fff;border-color:transparent">${n(e.term)}</span>
          ${e.status!=="published"?'<span class="chip amber">مسودة</span>':""}
        </div>
        <h2 style="margin-top:10px">${n(e.title)}</h2>
        <div style="color:#d1fae5;font-size:13.5px;margin-top:4px">${n(e.description||"")}</div>
        <div class="meta"><span>${k(e.units.length)}</span><span>${w(d)}</span><span>${e.subscribed?"اشتراكك فعّال":"مشتركش"}</span></div>
        <div class="bar"><i style="width:${d?Math.round(l/d*100):0}%"></i></div>
        <div style="color:#d1fae5;font-size:12px;margin-top:6px">خلصت ${l} من ${d}</div>
        <div class="pill-row" style="margin-top:14px">
          ${e.can_manage?`<a class="btn btn-sm" href="#/teacher/${e.id}">إدارة المادة</a>`:""}
          ${!e.subscribed&&s.role==="student"?`<a class="btn btn-sm" href="#/paywall/${e.id}">ترقية لفتح باقي الدروس</a>`:""}
        </div>
      </div>
      <div style="margin-top:18px">
        ${e.units.map((c,o)=>{const r=b.openUnits[c.id]!==!1&&(b.openUnits[c.id]||o===0);return`<div class="unit">
            <div class="unit-head" data-act="toggle-unit" data-unit="${c.id}">
              <div class="unit-num">${c.n}</div>
              <div style="flex:1"><h4>${n(c.title)}</h4><div class="u-meta">${n(c.pages||"")} · ${c.lessons.length} دروس</div></div>
              <span class="chip gray">${r?"▲":"▼"}</span>
            </div>
            ${r?`<div class="unit-body">${c.lessons.map(u=>`
              <div class="lrow" data-act="open-lesson" data-code="${u.code}" data-subject="${e.id}" data-slug="${n(e.slug||"")}">
                <span class="code">${n(u.code)}</span>
                <div class="t">${n(u.title)}<div class="pg">${n(u.pages||"")}</div></div>
                ${u.done?'<span class="chip green">خلصته</span>':""}
                ${u.media&&u.media.length?'<span class="badge">'+g("film",11)+"</span>":""}
                ${u.comments_count?`<span class="badge">${g("comment",11)} ${u.comments_count}</span>`:""}
                ${a(u)?u.access==="free"&&!e.subscribed?'<span class="chip" style="font-size:10px">مجاني</span>':"":'<span class="badge">'+g("lock",11)+" مدفوع</span>"}
              </div>`).join("")}</div>`:""}
          </div>`}).join("")}
      </div>`}async function W(t,e){let s=e&&e.get("s")||null;if(s&&!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s))try{const u=await DB.catalog.subjects(),v=(u||[]).filter(function(i){return i.slug===s})[0];s=v?v.id:s}catch{}const a=await DB.catalog.lesson(t,s);if(a.subject&&a.subject.slug==="math-primary-1")return __LOC.hash="#/primary-lesson/"+encodeURIComponent(a.code),"";DB.auth.current();const d=DB.access.check(a),l=`
      <div class="page-head">
        <div>
          <div class="eyebrow"><a href="#/subject/${a.subject_id}">${n(a.subject.title)}</a> · الوحدة ${a.unit.n}</div>
          <h1 class="h1">${n(a.title)}</h1>
          <div class="sub">درس ${n(a.code)}${a.pages?" · "+n(a.pages):""} ${d.free?"· مفتوح مجانًا":""}
            ${a.needs_teacher&&["teacher","admin"].indexOf(DB.auth.current().role)>=0?'<span class="chip amber" style="margin-inline-start:6px">محتاج مراجعة معلم — محتواه قليل والأسئلة أقل من 5</span>':""}</div>
        </div>
        <div class="spacer"></div>
        ${d.allowed?`<button class="btn btn-sm ${a.done?"btn-ghost":""}" data-act="mark-done" data-id="${a.id}" data-done="${a.done?"0":"1"}">${a.done?g("check",12)+" خلصته":"علّمه كمكتمل"}</button>`:""}
      </div>`;if(!d.allowed)return l+`
        <div class="lockcard">
          <div class="big" style="color:var(--brand-700)">${g("lock",36)}</div>
          <h3>الدرس ده في الجزء المدفوع</h3>
          <p class="sub" style="max-width:46ch">الخطة المجانية بتفتح الدرس الأول بس. الترقية بتفتح باقي دروس ${n(a.subject.title)}: الشرح، الإنفوجرافيك، أوراق العمل، الكويزات، وفيديوهات الشرح.</p>
          <div class="pill-row">
            <a class="btn btn-primary" href="#/paywall/${a.subject_id}">ترقية الحساب</a>
            <a class="btn" href="#/subject/${a.id}">شوف درس مجاني</a>
          </div>
        </div>`;const c=await DB.comments.counts(a.id),o=`<div class="tabs">${S.map(u=>`<button class="tab ${b.tab===u.k?"active":""}" data-act="tab" data-tab="${u.k}">${u.label}${u.k==="فيديو"&&a.media.length?" ·":""}</button>`).join("")}</div>`;let r="";return b.tab==="شرح"?r=K(a,c):b.tab==="انفوجرافيك"?r=et(a):b.tab==="خريطة"?r=tt(a):b.tab==="كروت"?r=at(a):b.tab==="ورقة عمل"?r=st(a):b.tab==="كويز"?r=it(a):r=lt(a),l+o+`<div class="lesson-grid">
      <div>${r}</div>
      <aside class="side-comments">${bt(a.id,"all","كل التعليقات")}</aside>
    </div>
    <div class="pill-row" style="margin-top:16px;justify-content:space-between">
      ${a.prev?`<a class="btn btn-sm" href="#/lesson/${a.subject.slug}/${encodeURIComponent(a.prev.code)}">→ ${n(a.prev.title)}</a>`:"<span></span>"}
      ${a.next?`<a class="btn btn-sm btn-primary" href="#/lesson/${a.subject.slug}/${encodeURIComponent(a.next.code)}">${n(a.next.title)} ←</a>`:"<span></span>"}
    </div>`}function Z(t,e,s,a){const d=a&&a[e]?a[e]:0;return`<div class="b-tools"><button class="b-btn" data-act="open-comments" data-lesson="${t.id}" data-block="${e}" data-label="${n(s)}">${g("comment",11)} ${d?d+" تعليق":"علّق"}</button></div>`}function K(t,e){const s=t.content.blocks||[];return s.length?'<div class="card pad">'+s.map((a,d)=>{const l="b:"+d,c="سطر "+(d+1);let o="";return a.t==="def"?o=`<div class="def">${$(a.x)}</div>`:a.t==="note"?o=`<div class="note"><b>ملاحظة: </b>${$(a.x)}</div>`:a.t==="ul"?o=`<ul class="ul">${(a.x||[]).map(r=>`<li>${$(r)}</li>`).join("")}</ul>`:a.t==="tbl"?o=`<table class="tbl"><thead><tr>${(a.head||[]).map(r=>`<th>${n(r)}</th>`).join("")}</tr></thead><tbody>${(a.rows||[]).map(r=>`<tr>${r.map(u=>`<td>${$(u)}</td>`).join("")}</tr>`).join("")}</tbody></table>`:o=`<p>${$(a.x)}</p>`,`<div class="block">${Z(t,l,c,e)}${o}</div>`}).join("")+`<div class="sep"></div><div class="pill-row"><button class="btn btn-sm" data-act="open-comments" data-lesson="${t.id}" data-block="general" data-label="تعليق عام على الدرس">${g("comment",11)} أضف تعليق على الدرس</button></div></div>`:'<div class="card pad empty">مفيش شرح مكتوب للدرس ده لسه.</div>'}const x=(t,e)=>{const s=String(t||"").replace(/\s+/g," ").trim();if(s.length<=e)return s;const a=s.slice(0,e),d=a.lastIndexOf(" ");return(d>e*.6?a.slice(0,d):a).replace(/[،.:؛]$/,"")+"…"};function Q(t){const e=t.content||{},s=e.blocks||[],a=[],d=s.filter(p=>p.t==="p"&&p.x),l=s.find(p=>p.t==="def"&&p.x),c=s.filter(p=>p.t==="ul"),o=s.filter(p=>p.t==="tbl"),r=s.find(p=>p.t==="note"&&p.x),u=e.cards||[],v=(((e.infographics||[])[0]||{}).cards||[]).filter(p=>p.h);if(l?a.push({t:"المفهوم",c:"teal",leaves:[x(l.x,90)]}):d.length&&a.push({t:"المفهوم",c:"teal",leaves:[x(d[0].x,90)]}),c.length){const p=c.reduce((f,E)=>f.concat(E.x||[]),[]).slice(0,4).map(f=>x(f,55));p.length&&a.push({t:"النقاط الأساسية",c:"emerald",leaves:p})}o.slice(0,2).forEach(p=>{const f=(p.rows||[]).map(E=>x(E[0],45)).slice(0,4);f.length&&a.push({t:p.head&&p.head[0]||"جدول",c:"amber",leaves:f})}),r&&a.push({t:"مثال من الكتاب",c:"violet",leaves:[x(r.x,95)]});const i=l?d:d.slice(1);if(i.length&&a.length<5&&a.push({t:"من نص الدرس",c:"emerald",leaves:i.slice(0,3).map(p=>x(p.x,60))}),v.length&&a.length<5&&a.push({t:"أفكار الدرس",c:"violet",leaves:v.map(p=>x(p.h,40)).slice(0,4)}),u.length){const p=u.slice(0,3).map(f=>x(f[0],50)).filter(Boolean);p.length&&a.push({t:"أسئلة للمراجعة",c:"sky",leaves:p})}if((t.practice||[]).length&&a.push({t:"كويز الدرس",c:"rose",leaves:[t.practice.length+" أسئلة تفاعلية","بتصحيح وتفسير فوري"]}),a.length<3&&d.length){const p=String(d[0].x).split(/[.؟!،]\s*/).map(f=>f.trim()).filter(f=>f.length>12).slice(0,4).map(f=>x(f,45));p.length>=2&&a.push({t:"المطلوب منك",c:"amber",leaves:p})}return a.length<3&&e.sim&&a.push({t:"تدريب تفاعلي",c:"rose",leaves:["افتح تبويب الورقة وحل خطوة بخطوة","النتيجة بتتحفظ مع تقدّمك"]}),{center:t.title,code:t.code,pages:t.pages,branches:a.filter(p=>p.leaves.length).slice(0,6)}}function tt(t){const e=t.template||"radial",s=DB.auth.current(),a=s&&(s.role==="admin"||t.subject&&t.subject.owner_id===s.id)?`<div class="tpl-row">
      <span class="hint" style="font-weight:700">شكل المخطط:</span>
      ${DIAGRAMS.TYPES.map(l=>`<button class="tpl-btn ${l.k===e?"on":""}" data-act="tpl" data-id="${t.id}" data-kind="${l.k}">${l.name}</button>`).join("")}
    </div>`:"",d=e==="radial"&&window.NB?window.NB.boardFor(t):"";return d?a+'<div class="card pad">'+d+"</div>":a+DIAGRAMS.render(e,Q(t))}function et(t,e){const s=t.content.infographics||[],a=window.NB&&window.NB.boardFor?window.NB.boardFor(t):"",d=a?`<div class="card pad" style="margin-bottom:14px">${a}</div>`:"";return s.length?d+s.map((l,c)=>`<div class="card pad" style="margin-bottom:14px">
      <div class="pill-row" style="justify-content:space-between">
        <div><div class="eyebrow">${n(l.unitLabel||"")}</div><h3 style="font-size:17px">${n(l.title||"")}</h3>
        <div class="hint">${n(l.subtitle||"")}</div></div>
        <button class="b-btn" data-act="open-comments" data-lesson="${t.id}" data-block="info:${c}" data-label="إنفوجرافيك: ${n(l.title||"")}">${g("comment",11)} علّق على الإنفوجرافيك</button>
      </div>
      <div class="info-grid" style="margin-top:12px">
        ${(l.cards||[]).map(o=>`<div class="icard">
          <div class="n">${n(o.n)}</div><h5>${n(o.h)}</h5><p>${$(o.b)}</p>
          <div style="margin-top:8px"><button class="b-btn" data-act="open-comments" data-lesson="${t.id}" data-block="info:${c}:${n(o.n)}" data-label="كارت ${n(o.n)}: ${n(o.h)}">${g("comment",11)}</button></div>
        </div>`).join("")}
      </div></div>`).join(""):d||'<div class="card pad empty">الإنفوجرافيك لسه ما اتعملش للدرس ده.</div>'}function at(t,e){const s=t.content.cards||[];return s.length?`<div class="card pad"><div class="pill-row" style="justify-content:space-between;margin-bottom:10px">
      <div><b>${s.length} كارت</b> <span class="hint">اضغط على الكارت يظهر الجواب</span></div>
      <button class="b-btn" data-act="open-comments" data-lesson="${t.id}" data-block="cards" data-label="الفلاش كاردز">${g("comment",11)} تعليقات</button></div>
      <div class="flash">${s.map(a=>`<div class="flip" data-act="flip"><div class="q">${n(a[0])}</div><div class="a">${$(a[1])}</div></div>`).join("")}</div></div>`:'<div class="card pad empty">مفيش فلاش كاردز للدرس ده.</div>'}function st(t){const e=t.practice||[];return`<div class="card pad">
      <div class="pill-row" style="justify-content:space-between;margin-bottom:10px">
        <div><b>ورقة عمل: ${n(t.title)}</b><div class="hint">${n(t.pages||"")} · ${e.length} سؤال</div></div>
        <button class="btn btn-sm" data-act="print">${g("print",12)} طباعة / PDF</button>
      </div>
      ${e.length?e.map((s,a)=>`<div style="border-bottom:1px solid var(--line);padding:10px 0">
        <div style="font-weight:700;font-size:13.5px">${a+1}. ${n(s.q)}</div>
        <div class="hint" style="margin-top:4px">${(s.o||[]).map((d,l)=>["أ","ب","ج","د"][l]+") "+n(d[0])).join("   ")}</div>
      </div>`).join(""):'<div class="empty">مفيش أسئلة على الدرس ده.</div>'}
      <div class="small-note" style="margin-top:10px">في النسخة النهائية: ورقة العمل تتولد PDF باسم الطالب وتتصحح تلقائيًا.</div>
    </div>`}function it(t){const e=t.practice||[];if(!e.length)return'<div class="card pad empty">مفيش كويز على الدرس ده لسه.</div>';let s=0,a=0;return e.forEach(d=>{const l=b.quiz[d.id];l&&(a++,l.pick===d.a&&s++)}),`<div class="card pad">
      <div class="pill-row" style="justify-content:space-between;margin-bottom:12px">
        <div><b>كويز الدرس</b><div class="hint">${e.length} أسئلة اختيار من متعدد</div></div>
        <span class="chip ${a===e.length?s===e.length?"green":"amber":"gray"}">${a?s+" / "+e.length:"لسه مبدءتش"}</span>
      </div>
      ${e.map(d=>{const l=b.quiz[d.id]||{};return`<div class="q"><div class="qq">${B(d.q)}</div>
          ${(d.o||[]).map((c,o)=>`<div class="opt ${l.checked?o===d.a?"ok":l.pick===o?"bad":"":l.pick===o?"sel":""}" data-act="opt" data-q="${d.id}" data-i="${o}"><span class="k">${["أ","ب","ج","د"][o]}</span><span>${B(c[0])}</span></div>`).join("")}
          ${l.checked?`<div class="exp">${l.pick===d.a?"صح. ":"غلط — الإجابة الصح: "+["أ","ب","ج","د"][d.a]+". "}${n(d.e||"")}</div>`:""}
        </div>`}).join("")}
    </div>`}var nt={2.1:1,2.2:1,2.3:1,2.4:1,2.5:1};function dt(t){return'<div class="video" style="margin-bottom:12px"><video controls preload="metadata" playsinline style="width:100%;border-radius:12px;background:#000;display:block"'+(nt[String(t.code)]?' poster="./videos/lesson-'+String(t.code).replace(".","-")+'.jpg"':"")+' data-local-video="'+n(String(t.code))+"|"+n(t.subject&&t.subject.slug||"")+'"></video><div class="cap"><b>'+n(t.title||"فيديو الشرح")+"</b><span></span></div></div>"}function lt(t){const e=t.media||[],s=DB.auth.current().role==="admin"||t.subject.owner_id===DB.auth.current().id;return`<div class="card pad">
      <h3 style="margin-bottom:10px">فيديوهات الشرح</h3>
      ${dt(t)}
      ${e.filter(function(a){return!!a.youtube_id}).length?e.filter(function(a){return!!a.youtube_id}).map(a=>`
        <div class="video ${a.youtube_id?"":"empty"}" style="margin-bottom:12px">
          <div class="frame">
            <span class="tag chip">${n(a.part||"شرح")}</span>
            ${a.youtube_id?`<iframe src="https://www.youtube-nocookie.com/embed/${n(a.youtube_id)}" title="${n(a.title||"")}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe>`:`<div class="play" data-act="open-comments" data-lesson="${t.id}" data-block="video" data-label="فيديو الشرح">${g("film",18)}</div>`}
          </div>
          <div class="cap"><b style="color:#fff">${n(a.title||"فيديو الشرح")}</b><span>${n(a.duration||"")}</span>
          <span style="margin-inline-start:auto">${a.youtube_id?"يوتيوب غير مدرج":"مكان الفيديو — لسه فاضي"}</span></div>
        </div>`).join(""):""}
      <div class="pill-row" style="margin-top:12px"><button class="btn btn-sm" data-act="open-comments" data-lesson="${t.id}" data-block="video" data-label="فيديو الشرح">💬 تعليقات على الفيديو</button></div>
      ${s?`<div class="sep"></div>
        <details><summary style="cursor:pointer;font-weight:800;font-size:13px">إضافة / تعديل فيديو الدرس</summary>
        <form data-form="video" data-lesson="${t.id}" style="margin-top:10px">
          <div class="grid g2">
            <div class="field"><label>الجزء</label><select name="part">${S.map(a=>`<option>${a.k}</option>`).join("")}</select></div>
            <div class="field"><label>لينك الفيديو من يوتيوب</label><input name="youtube" placeholder="https://youtu.be/XXXXXXXXXXX" dir="ltr"></div>
          </div>
          <div class="field"><label>عنوان الفيديو</label><input name="title" placeholder="فيديو شرح: ..."></div>
          <button class="btn btn-primary btn-sm" type="submit">حفظ</button>
          <div class="hint" style="margin-top:6px">الفيديو يترفع على قناتك على يوتيوب (غير مدرج) واللينك بيتحط هنا — المشغّل جوه الدرس، ومفيش تكلفة استضافة عندنا.</div>
        </form></details>`:""}
    </div>`}function ot(t){return t.length?(DB.auth.current(),t.map(e=>`<div class="cmt ${e.deleted_at?"deleted":""}">
      <div class="ch">
        <span class="avatar ${e.author_role==="teacher"?"t":e.author_role==="admin"?"a":""}" style="width:22px;height:22px;font-size:10px">${n(q(e.author))}</span>
        <b>${n(e.author)}</b>
        <span class="chip ${L(e.author_role)}" style="font-size:10px;padding:1px 6px">${_(e.author_role)}</span>
        <span class="when">${y(e.created_at)}</span>
      </div>
      <p>${$(e.body)}</p>
      ${e.hidden?`<div class="warnbox" style="margin:6px 0;font-size:11.5px">مخفي ${e.hidden_by_name?"بواسطة "+n(e.hidden_by_name):""}${e.hidden_reason?" — "+n(e.hidden_reason):""}</div>`:""}
      <div class="acts">
        ${e.block_ref&&e.block_ref!=="general"?`<span class="anchor">${n(rt(e.block_ref))}</span>`:""}
        ${e.deleted_at?`<span class="hint">محذوف ${e.deleted_by_name?"بواسطة "+n(e.deleted_by_name):""} — البيانات محفوظة في السجل</span>`:""}
        ${e.can_hide?`<button class="b-btn" data-act="hide-comment" data-id="${e.id}">${g("shield",11)} إخفاء</button>`:""}
        ${e.can_unhide?`<button class="b-btn" data-act="unhide-comment" data-id="${e.id}">${g("undo",11)} إرجاع</button>`:""}
        ${e.can_delete?`<button class="b-btn" data-act="del-comment" data-id="${e.id}">${g("trash",11)} حذف</button>`:""}
        ${e.can_restore?`<button class="b-btn" data-act="restore-comment" data-id="${e.id}">${g("undo",11)} استرجاع</button>`:""}
      </div></div>`).join("")):'<div class="empty">مفيش تعليقات هنا لسه. كن أول واحد يعلّق.</div>'}function rt(t){return t.startsWith("b:")?"سطر "+(+t.slice(2)+1):t.startsWith("info:")?"إنفوجرافيك":t==="video"?"فيديو الشرح":t==="cards"?"فلاش كاردز":t}function ct(){document.querySelectorAll("video[data-local-video]").forEach(function(t){if(t.__h)return;t.__h=1;var e=t.getAttribute("data-local-video")||"",s=e.split("|"),a=0;function d(r){var u=t.parentNode&&t.parentNode.querySelector(".cap span");u&&(u.textContent=r)}async function l(r){try{if(!DB.lessonVideos)throw new Error("no media");var u=await DB.lessonVideos.videoUrl(s[0],s[1]||"");t.src=u,t.muted=!1,t.volume=1,t.controls=!0,t.addEventListener("loadeddata",function(){if(t.parentNode&&!t.parentNode.querySelector(".sound-hint")&&!t.__playedOnce){var v=document.createElement("button");v.className="sound-hint",v.type="button",v.textContent="▶ اضغط للتشغيل بالصوت",v.style.cssText="position:absolute;top:10px;left:0;right:0;margin:auto;height:max-content;z-index:5;width:max-content;max-width:90%;padding:10px 16px;border-radius:999px;border:0;background:#0d9488;color:#fff;font:800 14px/1.2 system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 20px -8px #000",getComputedStyle(t.parentNode).position==="static"&&(t.parentNode.style.position="relative"),v.addEventListener("click",function(){t.muted=!1,t.volume=1;var i=t.play();i&&i.catch&&i.catch(function(){}),v.remove()}),t.parentNode.appendChild(v)}},{once:!0}),t.addEventListener("playing",function(){t.__playedOnce=1;var v=t.parentNode&&t.parentNode.querySelector(".sound-hint");v&&v.remove()}),r&&t.addEventListener("loadedmetadata",function(){try{t.currentTime=r.t,r.play&&t.play()}catch{}},{once:!0})}catch{t.__dead=1,t.parentNode&&t.parentNode.classList&&t.parentNode.classList.contains("video")?t.parentNode.innerHTML='<div style="padding:14px;border:1px solid var(--line);border-radius:12px;background:#f8fafc;font-size:13px;color:#475569">الفيديو لسه مش متاح للدرس ده</div>':t.style.display="none"}}t.addEventListener("loadedmetadata",function(){try{var r=t.duration;if(r&&isFinite(r)){var u=Math.floor(r/60),v=Math.round(r%60);d(u+":"+(v<10?"0":"")+v)}}catch{}});var c=0,o=!1;t.addEventListener("timeupdate",function(){t.currentTime>0&&(c=t.currentTime),o=!t.paused}),t.addEventListener("loadeddata",function(){a=0}),t.addEventListener("error",function(){a++<3?l({t:c,play:o}):d("تعذر تشغيل الفيديو، حدّث الصفحة")}),l()})}async function O(){ct();const t=Array.from(document.querySelectorAll("[data-comments]"));for(const e of t){const[s,a]=e.dataset.comments.split("|");try{e.innerHTML=ot(await DB.comments.list(s,a==="all"?null:a))}catch(d){e.innerHTML='<div class="empty">'+n(d.message)+"</div>"}}}function pt(t,e,s){return`<section class="cmt-inline" id="cmt-inline">
        <div class="dh"><div style="flex:1"><b>التعليقات</b><div class="hint">${n(s||"")}</div></div>
        <button class="btn btn-sm" data-act="close-drawer">× إغلاق</button></div>
        <div class="db" data-comments="${t}|${e}"></div>
        <div class="df"><form data-form="comment" data-lesson="${t}">
          <textarea name="body" placeholder="اكتب تعليقك…" required style="width:100%;min-height:64px;border:1px solid var(--line);border-radius:10px;padding:9px;font-family:inherit;font-size:13px;resize:vertical"></textarea>
          <button class="btn btn-primary btn-sm" type="submit" style="width:100%;margin-top:8px">إرسال التعليق</button>
          <div class="hint" style="margin-top:6px">التعليق بيتسجل باسمك ووقته، ومحدش يقدر يمسحه غيرك (أو الإدارة).</div>
        </form></div>
      </section>`}function ut(){const t=b.drawer;if(!t||document.getElementById("cmt-inline"))return;const e=t.block||"general",s=pt(t.lessonId,e,t.label);let a=null;try{const d=document.querySelectorAll('[data-act="open-comments"]');for(const l of d)if((l.dataset.block||"general")===e&&(a=l.closest(".block, .icard, .card, .pill-row"),a))break}catch{}if(a)a.insertAdjacentHTML("afterend",s);else{const d=document.getElementById("view");d&&d.insertAdjacentHTML("afterbegin",s)}try{O()}catch{}}function bt(t,e,s){return`<div class="card">
      <div class="pill-row" style="justify-content:space-between;padding:12px 14px;border-bottom:1px solid var(--line)">
        <b style="font-size:13px">${n(s)}</b>
        <button class="b-btn" data-act="open-comments" data-lesson="${t}" data-block="${e}" data-label="${n(s)}">${g("plus",11)} تعليق</button>
      </div>
      <div style="padding:12px 14px;max-height:520px;overflow:auto" data-comments="${t}|${e}"></div>
    </div>`}async function vt(t){if(t)return mt(t);if(DB.auth.current().role==="student")throw new Error("لوحة المعلم للمعلمين والإدارة بس.");const e=await DB.teacher.mySubjects(),s=await DB.uploads.mine();return`
      <div class="page-head">
        <div><div class="eyebrow">لوحة المعلم</div><h1 class="h1">موادي</h1>
        <div class="sub">ارفع ملفك باسم المادة اللي تحبها، وفريق المنصة بيحوّله وينشره — وتتابع الحالة من "طلباتي".</div></div>
      </div>
      <div class="grid g3" style="margin-bottom:16px">
        <div class="kpi"><b>${e.length}</b><span>مادة</span></div>
        <div class="kpi"><b>${e.reduce((a,d)=>a+d.lessons_count,0)}</b><span>درس</span></div>
        <div class="kpi"><b>${e.reduce((a,d)=>a+d.comments_count,0)}</b><span>تعليق من الطلبة</span></div>
      </div>
      <div class="grid g2">
        ${e.map(a=>`<div class="card pad">
          <div class="pill-row" style="justify-content:space-between">
            <span class="chip ${a.status==="published"?"green":a.status==="archived"?"red":"amber"}">${a.status==="published"?"منشورة":a.status==="archived"?"مؤرشفة":"مسودة"}</span>
            <span class="hint">${k(a.units_count)} · ${w(a.lessons_count)} · ${a.free_count} مجاني</span>
          </div>
          <h3 style="margin:10px 0 4px">${n(a.title)}</h3>
          <div class="sub">${n(a.grade||"")} ${n(a.term||"")}</div>
          <div class="pill-row" style="margin-top:12px">
            <a class="btn btn-primary btn-sm" href="#/teacher/${a.id}">إدارة المحتوى</a>
            ${a.status!=="published"?`<button class="btn btn-sm" data-act="publish" data-id="${a.id}" data-status="published">نشر</button>`:`<button class="btn btn-sm" data-act="publish" data-id="${a.id}" data-status="draft">إلغاء النشر</button>`}
          </div>
        </div>`).join("")}
      </div>
      <div class="card pad" style="margin-top:16px;border-color:var(--brand-100)">
        <h3 style="margin-bottom:6px">${g("plus",16)} ارفع مادة للتحويل والنشر</h3>
        <p class="sub">اختار الملف واسم المادة اللي تحب تظهر بيه. الفريق بيحوّله لتنسيق المنصة، يراجعه، وينشره — وتتابع الحالة من "طلباتي".</p>
        <form data-form="upload">           <div class="grid g3">             <div class="field"><label>اسم المادة</label><select name="title" required><option value="">اختار المادة</option>${e.map(a=>`<option value="${n(a.title)}">${n(a.title)}</option>`).join("")}<option value="__new">مادة جديدة</option></select><input name="title_new" placeholder="اسم المادة الجديدة" style="margin-top:8px"></div>             <div class="field"><label>الصف</label><select name="grade"><option value="">اختار الصف</option><option value="أولى ابتدائي">أولى ابتدائي</option><option value="تانية ابتدائي">تانية ابتدائي</option><option value="تالتة ابتدائي">تالتة ابتدائي</option><option value="رابعة ابتدائي">رابعة ابتدائي</option><option value="خامسة ابتدائي">خامسة ابتدائي</option><option value="سادسة ابتدائي">سادسة ابتدائي</option><option value="الأول الإعدادي">الأول الإعدادي</option><option value="الثاني الإعدادي">الثاني الإعدادي</option><option value="الثالث الإعدادي">الثالث الإعدادي</option><option value="الأول الثانوي">الأول الثانوي</option><option value="الثاني الثانوي">الثاني الثانوي</option><option value="الثالث الثانوي">الثالث الثانوي</option></select></div>             <div class="field"><label>الترم</label><select name="term"><option value="">اختار الترم</option><option value="الترم الأول">الترم الأول</option><option value="الترم الثاني">الترم الثاني</option></select></div></div>
          </div>
          <div class="grid g2">
            <div class="field"><label>الملف (نص / Markdown / JSON)</label><input type="file" name="file" accept=".txt,.md,.markdown,.json"></div>
            <div class="field"><label>أو الصق المحتوى</label><textarea name="text" placeholder="الوحدة 1: ...&#10;الدرس 1.1: ..."></textarea></div>
          </div>
          <div class="field"><label>ملاحظات للمراجعة</label><input name="note" placeholder="مثال: الدرس الثالث لسه ناقص"></div>
          <div class="sticky-submit"><a class="btn btn-sm" href="./templates/lesson-template.json" download>تحميل قالب نموذجي</a><button class="btn btn-primary btn-sm" type="submit">إرسال الطلب</button></div>
        </form>
      </div>
      <div class="card pad" style="margin-top:12px">
        <h3 style="margin-bottom:10px">طلباتي</h3>
        ${s.length?s.map(a=>`<div style="display:flex;gap:10px;align-items:center;border-bottom:1px solid var(--line);padding:9px 0">
          <div style="flex:1"><b>${n(a.title)}</b><div class="hint">${n(a.filename)} · ${y(a.created_at)}</div></div>
          <span class="chip ${C(a.status)}">${z(a.status)}</span>
          ${a.subject_id?`<a class="btn btn-sm" href="#/subject/${a.subject_id}">افتح المادة</a>`:""}
        </div>`).join(""):'<div class="empty">مفيش طلبات لسه.</div>'}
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
      </div>`}async function mt(t){const e=await DB.catalog.subject(t);if(!e.can_manage)throw new Error("المادة دي مش بتاعتك — مينفعش تعدل فيها.");const s=e.units.reduce((i,p)=>i+p.lessons.length,0),a=e.units.reduce((i,p)=>i.concat(p.lessons.map(f=>f.id)),[]),d=[];for(const i of a.slice(0,6))(await DB.comments.list(i,null)).forEach(p=>d.push(p));d.sort((i,p)=>new Date(p.created_at)-new Date(i.created_at)),d.splice(8);const l=await DB.moderation.list(e.id),c=await DB.codes.list(e.id),o=DB.auth.current().role==="admin"?await DB.admin.users():[],r=o.length?o:[{id:"u-student",name:"سارة محمد",role:"student"},{id:"u-student2",name:"يوسف علي",role:"student"}],u={};d.forEach(i=>{i.author_role==="student"&&(u[i.user_id]=!0)});const v=r.filter(i=>i.role==="student").sort((i,p)=>(u[p.id]?1:0)-(u[i.id]?1:0));return`
      <div class="page-head">
        <div><div class="eyebrow"><a href="#/teacher">لوحة المعلم</a> · إدارة المادة</div>
        <h1 class="h1">${n(e.title)}</h1>
        <div class="sub">${k(e.units.length)} · ${w(s)} · صاحبها: ${n(e.owner)}</div></div>
        <div class="spacer"></div>
        <div class="pill-row">
          <span class="chip ${e.status==="published"?"green":"amber"}">${e.status==="published"?"منشورة":"مسودة"}</span>
          ${e.status==="published"?`<button class="btn btn-sm" data-act="publish" data-id="${e.id}" data-status="draft">إلغاء النشر</button>`:`<button class="btn btn-primary btn-sm" data-act="publish" data-id="${e.id}" data-status="published">نشر المادة</button>`}
          <a class="btn btn-sm" href="#/subject/${e.id}">معاينة كطالب</a>
        </div>
      </div>
      <div class="grid g2">
        <div>
          ${e.units.map(i=>`<div class="unit">
            <div class="unit-head"><div class="unit-num">${i.n}</div>
              <div style="flex:1"><h4>${n(i.title)}</h4><div class="u-meta">${n(i.pages||"")} · ${i.lessons.length} دروس</div></div></div>
            <div class="unit-body">${i.lessons.map(p=>`<div class="lrow">
              <span class="code">${n(p.code)}</span>
              <div class="t">${n(p.title)}<div class="pg">${n(p.pages||"")} · ${(p.content.blocks||[]).length} فقرة · ${(p.content.cards||[]).length} كارت · ${(p.practice||[]).length} سؤال</div></div>
              <button class="b-btn" data-act="toggle-access" data-id="${p.id}" data-access="${p.access==="free"?"paid":"free"}" title="اضغط لتغيير النوع">${p.access==="free"?"مجاني":"مدفوع"}</button>
              <select data-act="tpl" data-id="${p.id}" style="font-size:11px;border-radius:8px;padding:4px 6px">
                ${DIAGRAMS.TYPES.map(f=>`<option value="${f.k}" ${(p.template||"radial")===f.k?"selected":""}>${f.short}</option>`).join("")}
              </select>
              <span class="chip ${p.status==="published"?"green":"gray"}" style="font-size:10px">${p.status==="published"?"منشور":"مسودة"}</span>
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
            <h3 style="margin-bottom:6px">${g("shield",16)} الإشراف على التعليقات</h3>
            <p class="sub">إخفاء تعليق مخالف، أو حظر طالب من التعليق على المادة دي. مفيش حذف نهائي — الإدارة تقدر ترجع أي إجراء.</p>
            <div class="sep"></div>
            <b style="font-size:13px">آخر التعليقات</b>
            <div style="margin-top:8px;max-height:260px;overflow:auto">
              ${d.length?d.map(i=>`<div class="cmt ${i.hidden?"deleted":""}">
                <div class="ch"><b>${n(i.author)}</b><span class="chip ${L(i.author_role)}" style="font-size:10px;padding:1px 6px">${_(i.author_role)}</span><span class="when">${y(i.created_at)}</span></div>
                <p>${$(i.body)}</p>
                <div class="acts">
                  ${i.hidden?`<span class="chip red" style="font-size:10px">مخفي</span><button class="b-btn" data-act="unhide-comment" data-id="${i.id}">${g("undo",11)} إرجاع</button>`:`<button class="b-btn" data-act="hide-comment" data-id="${i.id}">${g("shield",11)} إخفاء</button>`}
                  ${i.author_role==="student"?`<button class="b-btn" data-act="ban-now" data-id="${i.user_id}">حظر الطالب</button>`:""}
                </div></div>`).join(""):'<div class="empty">مفيش تعليقات على المادة دي.</div>'}
            </div>
            <div class="sep"></div>
            <b style="font-size:13px">المحظورون (${l.length})</b>
            ${l.length?l.map(i=>`<div style="display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:7px 0">
              <div style="flex:1"><b style="font-size:12.5px">${n(i.student)}</b><div class="hint">${n(i.reason)} · ${y(i.created_at)}</div></div>
              <button class="b-btn" data-act="unban" data-id="${i.id}">فك الحظر</button>
            </div>`).join(""):'<div class="hint" style="margin:6px 0">مفيش طلبة محظورين.</div>'}
            <form data-form="ban" data-subject="${e.id}" style="margin-top:10px">
              <div class="grid g2">
                <div class="field"><label>حظر طالب</label><select name="student">${v.map(i=>`<option value="${i.id}">${n(i.name)}</option>`).join("")}</select></div>
                <div class="field"><label>السبب</label><input name="reason" placeholder="مثال: إساءة أو كلام خارج الموضوع"></div>
              </div>
              <button class="btn btn-danger btn-sm" type="submit">حظر من التعليق على المادة</button>
            </form>
          </div>
          <div class="card pad">
            <h3 style="margin-bottom:6px">${g("spark",16)} استيراد محتوى من ملف</h3>
            <p class="sub">ارفع ملف (نص/Markdown/JSON) أو الصق المحتوى، والتحويل بيحصل جوه المنصة بدون أي خدمة مدفوعة، وتشوف معاينة قبل الحفظ.</p>
            <form data-form="import" data-subject="${e.id}">
              <div class="field"><label>الملف</label><input type="file" name="file" accept=".txt,.md,.markdown,.json"></div>
              <div class="field"><label>أو الصق المحتوى هنا</label><textarea name="text" placeholder="الوحدة 1: مدخل...&#10;الدرس 1.1: ...&#10;تعريف: ..."></textarea></div>
              <div class="field"><label>ضيف الدروس على وحدة</label>
                <select name="unit"><option value="new">وحدة جديدة (من الملف)</option>${e.units.map(i=>`<option value="${i.id}">${n(i.title)}</option>`).join("")}</select>
              </div>
              <button class="btn btn-primary btn-sm" type="submit" style="width:100%">حوّل وعاين</button>
            </form>
            <div class="small-note" style="margin-top:10px">التنسيق المطلوب: <b>الوحدة 1:</b> ثم <b>الدرس 1.1:</b> ثم فقرات، و«تعريف:» و«ملاحظة:» و«- » للنقاط، و«س: / ج:» للكروت، و«كويز:» للأسئلة.</div>
          </div>
          ${gt(e,c)}
          ${b.preview?ft():""}
        </div>
      </div>`}function ht(t){const e=t.max_uses||1,s=(t.used_count||0)>=e,a=t.expires_at&&new Date(t.expires_at).getTime()<Date.now();return s?["خلص","red"]:a?["منتهي","amber"]:["شغال","green"]}function gt(t,e){return`<div class="card pad" id="codes" style="margin-top:14px;border-color:var(--brand-100)">
      <div class="pill-row" style="justify-content:space-between">
        <h3 style="margin:0">${g("spark",16)} أكواد التفعيل</h3>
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
        <tbody>${e.map(s=>{const a=ht(s);return`<tr>
            <td class="mono" style="font-size:12.5px;letter-spacing:.5px">${n(s.code)}</td>
            <td>${s.days}</td>
            <td>${s.used_count||0} / ${s.max_uses||1}</td>
            <td class="hint">${s.expires_at?y(s.expires_at):"من غير انتهاء"}</td>
            <td class="hint">${y(s.created_at)}</td>
            <td><span class="chip ${a[1]}">${a[0]}</span></td>
            <td><button class="b-btn" data-act="copy-code" data-code="${n(s.code)}">نسخ</button></td>
          </tr>`}).join("")}</tbody></table></div>`:'<div class="empty">مفيش أكواد لسه — اعمل أول كود من الفورم فوق.</div>'}
    </div>`}function ft(){const t=b.preview,e=t.units[0]||{lessons:[]},s=e.lessons[0]||{blocks:[]};return`<div class="card pad" style="margin-top:12px;border-color:var(--brand-100)">
      <div class="pill-row" style="justify-content:space-between"><b>معاينة قبل الحفظ</b><span class="chip green">${k(t.stats.units)} · ${w(t.stats.lessons)}</span></div>
      ${t.warnings.length?`<div class="warnbox" style="margin-top:8px">${t.warnings.map(n).join("<br>")}</div>`:'<div class="okbox" style="margin-top:8px">الملف اتفهم كامل، مفيش تحذيرات.</div>'}
      <div class="imp-preview" style="margin-top:10px">
        <div class="eyebrow">${n(e.title||"")}</div>
        <b>${n(s.title||"")}</b>
        <div style="margin-top:6px;font-size:13px">
          ${(s.blocks||[]).slice(0,3).map(a=>a.t==="def"?`<div class="def">${$(a.x)}</div>`:a.t==="ul"?`<ul class="ul">${(a.x||[]).map(d=>`<li>${$(d)}</li>`).join("")}</ul>`:`<p>${$(a.x)}</p>`).join("")}
        </div>
      </div>
      <form data-form="import-save" style="margin-top:10px">
        <button class="btn btn-primary btn-sm" type="submit">حفظ ${t.stats.lessons} درس في المادة</button>
      </form>
    </div>`}function $t(){const t=b.preview,e=t.units.reduce((s,a)=>s+a.lessons.length,0);return`<div class="imp-preview" style="margin-top:12px">
      <div class="pill-row" style="justify-content:space-between">
        <b>${n(t.title)}</b><span class="chip green">${k(t.units.length)} · ${w(e)}</span>
      </div>
      ${t.warnings.length?`<div class="warnbox" style="margin-top:8px">${t.warnings.map(n).join("<br>")}</div>`:'<div class="okbox" style="margin-top:8px">الملف اتفهم كامل.</div>'}
      <div style="margin-top:8px;font-size:12.5px">${t.units.map(s=>`<div style="border-bottom:1px solid var(--line);padding:5px 0"><b>${n(s.title)}</b> — ${s.lessons.map(a=>n(a.title)).join(" · ")}</div>`).join("")}</div>
      <form data-form="admin-import-save" style="margin-top:10px">
        <button class="btn btn-primary btn-sm" type="submit">إنشاء المادة كمسودة (${e} درس)</button>
        <span class="hint" style="margin-inline-start:8px">بعد الإنشاء تفتح صفحة المادة وتراجعها وتنشرها.</span>
      </form>
    </div>`}async function yt(){const t=DB.auth.current();if(t.role!=="admin")throw new Error("لوحة المالك للإدارة بس.");const e=await DB.admin.stats(),s=await DB.catalog.subjects(),a=await DB.admin.codes(),d=await DB.uploads.list(),l=await DB.admin.audit(60),c=await DB.admin.users(),o=await DB.moderation.queue(),r=b.ownerTab||"overview",u=`<div class="tabs">${[["overview","نظرة عامة"],["subjects","المواد"],["users","المستخدمون"],["comments","التعليقات والمراجعة"],["codes","أكواد التفعيل"],["requests","طلبات المعلمين"],["audit","سجل التدقيق"]].map(([i,p])=>`<button class="tab ${r===i?"active":""}" data-act="owner-tab" data-tab="${i}">${p}${i==="comments"&&o.hidden.length?" · "+o.hidden.length:""}${i==="requests"&&d.filter(f=>f.status!=="published").length?" · "+d.filter(f=>f.status!=="published").length:""}</button>`).join("")}</div>`;let v="";return r==="overview"?v=`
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
            <div style="display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:8px 0"><div style="flex:1">تعليقات مخفية</div><span class="chip ${o.hidden.length?"amber":"gray"}">${o.hidden.length}</span></div>
            <div style="display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:8px 0"><div style="flex:1">طلبات معلمين مفتوحة</div><span class="chip ${d.filter(i=>i.status!=="published").length?"amber":"gray"}">${d.filter(i=>i.status!=="published").length}</span></div>
            <div style="display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:8px 0"><div style="flex:1">طلبة محظورين</div><span class="chip ${o.bans.length?"red":"gray"}">${o.bans.length}</span></div>
            <div style="display:flex;gap:8px;align-items:center;padding:8px 0"><div style="flex:1">محاولات مرفوضة</div><span class="chip ${e.denied?"red":"gray"}">${e.denied}</span></div>
          </div>
          <div class="card pad">
            <h3 style="margin-bottom:8px">آخر الحركات</h3>
            ${l.slice(0,6).map(i=>`<div style="display:flex;gap:8px;border-bottom:1px solid var(--line);padding:6px 0;font-size:12px">
              <span class="hint">${y(i.at)}</span><b>${n(i.actor_name)}</b><span style="flex:1">${n(i.action)}</span>
              <span class="${i.result==="denied"?"result-denied":"result-ok"}">${i.result==="denied"?"مرفوض":"تم"}</span></div>`).join("")}
          </div>
        </div>`:r==="subjects"?v=`<div class="card pad">
        <h3 style="margin-bottom:10px">المواد</h3>
        <div class="tbl-wrap"><table class="data">
          <thead><tr><th>المادة</th><th>المعلم</th><th>دروس</th><th>الحالة</th><th>إجراءات</th></tr></thead>
          <tbody>${s.map(i=>`<tr>
            <td><b>${n(i.title)}</b><div class="hint">${n(i.grade||"")}</div></td>
            <td>${n(i.owner)}</td><td>${i.lessons_count}</td>
            <td><span class="chip ${i.status==="published"?"green":"amber"}">${i.status==="published"?"منشورة":"مسودة"}</span></td>
            <td class="pill-row">
              <a class="b-btn" href="#/teacher/${i.id}">إدارة</a>
              ${i.status==="published"?`<button class="b-btn" data-act="publish" data-id="${i.id}" data-status="draft">إلغاء النشر</button>`:`<button class="b-btn" data-act="publish" data-id="${i.id}" data-status="published">نشر</button>`}
              <button class="b-btn" data-act="archive" data-id="${i.id}">أرشفة</button>
            </td></tr>`).join("")}</tbody>
        </table></div>
        <div class="hint" style="margin-top:8px">مفيش زرار "حذف" في المنصة كلها — أرشفة بس، والبيانات تفضل في السجل.</div>
      </div>`:r==="users"?v=`<div class="card pad">
        <h3 style="margin-bottom:10px">المستخدمون (${c.length})</h3>
        <div class="tbl-wrap"><table class="data">
          <thead><tr><th>الاسم</th><th>النوع</th><th>الدخول</th><th>تعليقات</th><th>اشتراك</th><th>حظر</th><th>الحالة</th><th></th></tr></thead>
          <tbody>${c.map(i=>`<tr>
            <td><b>${n(i.name)}</b></td>
            <td><span class="chip ${L(i.role)}">${_(i.role)}</span></td>
            <td class="hint" dir="ltr">${n(i.email||i.phone||"")}</td>
            <td>${i.comments}</td><td>${i.subs}</td><td>${i.bans}</td>
            <td><span class="chip ${i.status==="active"?"green":"red"}">${i.status==="active"?"نشط":"موقوف"}</span></td>
            <td>${i.id===t.id?"":`<button class="b-btn" data-act="suspend-user" data-id="${i.id}" data-status="${i.status==="active"?"suspended":"active"}">${i.status==="active"?"إيقاف":"تنشيط"}</button>`}</td>
          </tr>`).join("")}</tbody>
        </table></div>
      </div>`:r==="comments"?v=`<div class="grid g2">
        <div class="card pad">
          <h3 style="margin-bottom:8px">مخفي — محتاج مراجعة (${o.hidden.length})</h3>
          ${o.hidden.length?o.hidden.map(i=>`<div class="cmt deleted">
            <div class="ch"><b>${n(i.author)}</b><span class="when">${y(i.created_at)}</span></div>
            <p>${$(i.body)}</p>
            <div class="acts"><span class="anchor">${n(i.code||"")} · ${n(i.lesson||"")}</span>
            <span class="hint">أخفاه ${n(i.by_name)}</span>
            <button class="b-btn" data-act="unhide-comment" data-id="${i.id}">إرجاع</button></div>
          </div>`).join(""):'<div class="empty">مفيش تعليقات مخفية.</div>'}
        </div>
        <div class="card pad">
          <h3 style="margin-bottom:8px">آخر التعليقات الظاهرة</h3>
          ${o.latest.map(i=>`<div class="cmt">
            <div class="ch"><b>${n(i.author)}</b><span class="when">${y(i.created_at)}</span></div>
            <p>${$(i.body)}</p>
            <div class="acts"><span class="anchor">${n(i.code||"")} · ${n(i.lesson||"")}</span>
            <button class="b-btn" data-act="hide-comment" data-id="${i.id}">إخفاء</button></div>
          </div>`).join("")||'<div class="empty">مفيش تعليقات.</div>'}
        </div>
      </div>
      <div class="card pad" style="margin-top:14px">
        <h3 style="margin-bottom:8px">طلبة محظورين (${o.bans.length})</h3>
        ${o.bans.length?`<div class="tbl-wrap"><table class="data"><thead><tr><th>الطالب</th><th>المادة</th><th>السبب</th><th>مين</th><th></th></tr></thead>
          <tbody>${o.bans.map(i=>`<tr><td><b>${n(i.student)}</b></td><td>${n(i.subject||"")}</td><td>${n(i.reason)}</td><td class="hint">${n(i.by_name)} · ${y(i.created_at)}</td>
          <td><button class="b-btn" data-act="unban" data-id="${i.id}">فك الحظر</button></td></tr>`).join("")}</tbody></table></div>`:'<div class="empty">مفيش حظر نشط.</div>'}
      </div>`:r==="codes"?v=`<div class="grid g2">
        <div class="card pad">
          <h3 style="margin-bottom:10px">توليد أكواد</h3>
          <form data-form="codes">
            <div class="grid g2">
              <div class="field"><label>المادة</label><select name="subject">${s.map(i=>`<option value="${i.id}">${n(i.title)}</option>`).join("")}</select></div>
              <div class="field"><label>عدد الأيام</label><input name="days" type="number" value="30" min="1"></div>
              <div class="field"><label>عدد الأكواد</label><input name="count" type="number" value="3" min="1" max="50"></div>
              <div class="field"><label>مرات الاستخدام لكل كود</label><input name="maxUses" type="number" value="1" min="1" max="100"></div>
            </div>
            <button class="btn btn-primary btn-sm" type="submit">توليد</button>
          </form>
        </div>
        <div class="card pad">
          <h3 style="margin-bottom:10px">الأكواد (${a.length})</h3>
          <div style="max-height:420px;overflow:auto">${a.map(i=>`<div style="display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:7px 0">
            <b class="mono" style="font-size:12px">${n(i.code)}</b>
            <span class="hint">${i.days} يوم · ${i.used_by.length}/${i.max_uses}</span>
            <span class="chip ${i.used_by.length>=i.max_uses?"red":"green"}" style="margin-inline-start:auto;font-size:10px">${i.used_by.length>=i.max_uses?"مستنفد":"متاح"}</span>
          </div>`).join("")||'<div class="empty">مفيش أكواد.</div>'}</div>
        </div>
      </div>`:r==="requests"?v=`<div class="card pad">
        <h3 style="margin-bottom:10px">طلبات المعلمين</h3>
        ${d.length?`<div class="tbl-wrap"><table class="data">
          <thead><tr><th>المادة</th><th>المعلم</th><th>الملف</th><th>الحالة</th><th>إجراءات</th></tr></thead>
          <tbody>${d.map(i=>`<tr>
            <td><b>${n(i.title)}</b><div class="hint">${n(i.grade||"")} ${n(i.term||"")}</div></td>
            <td>${n(i.teacher)}</td>
            <td class="hint">${n(i.filename)}<div>${y(i.created_at)}</div></td>
            <td><span class="chip ${C(i.status)}">${z(i.status)}</span></td>
            <td class="pill-row">
              ${i.status==="submitted"?`<button class="b-btn" data-act="upload-review" data-id="${i.id}">بدء المراجعة</button>`:""}
              ${i.status!=="published"?`<button class="b-btn" data-act="upload-publish" data-id="${i.id}">حوّل وانشر</button>`:""}
              ${i.status!=="published"&&i.status!=="rejected"?`<button class="b-btn" data-act="upload-reject" data-id="${i.id}">رفض</button>`:""}
              ${i.subject_id?`<a class="b-btn" href="#/subject/${i.subject_id}">المادة</a>`:""}
            </td></tr>`).join("")}</tbody></table></div>`:'<div class="empty">مفيش طلبات.</div>'}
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
        ${b.preview&&b.preview.title?$t():""}
      </div>`:v=`<div class="card pad">
        <h3 style="margin-bottom:10px">سجل التدقيق (${l.length})</h3>
        <div class="tbl-wrap" style="max-height:600px"><table class="data">
          <thead><tr><th>الوقت</th><th>مين</th><th>العملية</th><th>التفاصيل</th><th>النتيجة</th></tr></thead>
          <tbody>${l.map(i=>`<tr>
            <td class="hint">${y(i.at)}</td><td>${n(i.actor_name)}</td>
            <td class="mono" style="font-size:11.5px">${n(i.action)}</td>
            <td class="hint">${n(i.detail||"")}</td>
            <td class="${i.result==="denied"?"result-denied":"result-ok"}">${i.result==="denied"?"مرفوض":"تم"}</td>
          </tr>`).join("")}</tbody>
        </table></div>
        <div class="hint" style="margin-top:8px">السجل append-only: محدش يقدر يعدله أو يمسح منه — حتى الإدارة.</div>
      </div>`,`
      <div class="page-head"><div><div class="eyebrow">لوحة المالك</div><h1 class="h1">كل حاجة في مكان واحد</h1>
      <div class="sub">المواد، المستخدمون، التعليقات والمراجعة، الأكواد، طلبات المعلمين، والسجل.</div></div></div>
      ${u}${v}`}window.__boot=async()=>{await DB.ready(),__LOC.hash||(__LOC.hash=DB.auth.current()?"#/home":"#/welcome"),await h()}})();
