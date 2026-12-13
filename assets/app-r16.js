(function(){const L=window.__BRAND||{},T=L.siteName||"Mr.learning",O=L.sectionName||"ابتدائي",D=(a,t)=>document.querySelector(a),n=a=>String(a??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),_arU=v=>{v=+v||0;return v===0?"\u0644\u0627 \u0648\u062d\u062f\u0627\u062a":v===1?"\u0648\u062d\u062f\u0629 \u0648\u0627\u062d\u062f\u0629":v===2?"\u0648\u062d\u062f\u062a\u0627\u0646":(v<=10?v+" \u0648\u062d\u062f\u0627\u062a":v+" \u0648\u062d\u062f\u0629")},_arL=v=>{v=+v||0;return v===0?"\u0644\u0627 \u062f\u0631\u0648\u0633":v===1?"\u062f\u0631\u0633 \u0648\u0627\u062d\u062f":v===2?"\u062f\u0631\u0633\u0627\u0646":(v<=10?v+" \u062f\u0631\u0648\u0633":v+" \u062f\u0631\u0633\u064b\u0627")},_mx=v=>{var s=String(v==null?"":v);if(!s)return "";if(!/[\u0621-\u064A]/.test(s))return '<span class="mtx">'+n(s)+"</span>";var re=/[0-9A-Za-z\u00B2\u00B3\u00B0\u221A\u221B\u00D7\u00F7\u003D\u002B\u2212\u002D\u005E\/()\[\]{}\u002E\u002C\u0025\s]+/g;var out="",last=0,m;while((m=re.exec(s))){var raw=m[0];var lead=raw.match(/^\s*/)[0].length;var trail=raw.match(/\s*$/)[0].length;var core=raw.slice(lead,raw.length-trail);out+=n(s.slice(last,m.index))+raw.slice(0,lead);if(core&&/[0-9]/.test(core))out+='<span class="mtx">'+n(core)+"</span>";else out+=n(core);out+=raw.slice(raw.length-trail);last=m.index+raw.length;}return out+n(s.slice(last))},y=a=>_mx(a).replace(/\n/g,"<br>"),u={route:{name:"home",id:"",q:new URLSearchParams},tab:"شرح",quiz:{},drawer:null,loginMode:"in",preview:null,ownerTab:"overview",openUnits:{},importing:!1,busy:!1},M=[{k:"شرح",label:"الشرح"},{k:"انفوجرافيك",label:"الإنفوجرافيك"},{k:"خريطة",label:"المخطط"},{k:"كروت",label:"الفلاش كاردز"},{k:"ورقة عمل",label:"ورقة العمل"},{k:"كويز",label:"الكويز"},{k:"فيديو",label:"الفيديو"}],F={home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h14V10"/>',teacher:'<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 6a3 3 0 0 1 0 6"/><path d="M17 14a5 5 0 0 1 4 5"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',lock:'<rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',film:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>',shield:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',comment:'<path d="M21 12a8 8 0 0 1-8 8H8l-5 3 1.5-5A8 8 0 1 1 21 12z"/>',trash:'<path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/>',undo:'<path d="M9 7 4 12l5 5"/><path d="M4 12h9a6 6 0 0 1 0 12h-2"/>',plus:'<path d="M12 5v14M5 12h14"/>',print:'<path d="M7 8V4h10v4"/><rect x="4" y="8" width="16" height="8" rx="2"/><path d="M7 16h10v4H7z"/>',play:'<path d="M8 5l11 7-11 7z"/>',check:'<path d="M4 12l5 5L20 6"/>',alert:'<path d="M12 4 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>'};function f(a,t){return'<svg width="'+(t||14)+'" height="'+(t||14)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;flex:0 0 auto">'+(F[a]||"")+"</svg>"}function V(a){const t=String(a||"").trim();if(!t)return"";if(/^[\w-]{11}$/.test(t))return t;const s=t.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);return s?s[1]:""}function m(a,t){const s=D("#toasts");if(!s){alert(a);return}const e=document.createElement("div");e.className="toast "+(t||""),e.innerHTML='<span class="tdot '+(t||"")+'"></span><span>'+n(a)+"</span>",s.appendChild(e),setTimeout(()=>{e.style.opacity="0",e.style.transform="translateY(6px)",e.style.transition=".3s",setTimeout(()=>e.remove(),320)},4200)}function w(a){if(!a)return"";const t=new Date(a),s=(Date.now()-t)/1e3;return s<60?"دلوقتي":s<3600?"قبل "+Math.floor(s/60)+" دقيقة":s<86400?"قبل "+Math.floor(s/3600)+" ساعة":s<86400*7?"قبل "+Math.floor(s/86400)+" يوم":t.toLocaleDateString("ar-EG",{day:"numeric",month:"short",year:"numeric"})}const E=a=>({submitted:"تم الإرسال",review:"تحت المراجعة",published:"منشور",rejected:"محتاج تعديل"})[a]||a,z=a=>({submitted:"gray",review:"amber",published:"green",rejected:"red"})[a]||"gray",_=a=>({student:"طالب",teacher:"معلم",admin:"إدارة"})[a]||a,B=a=>a==="teacher"?"violet":a==="admin"?"amber":"gray",I=a=>(a||"?").trim().charAt(0);function U(){const a=(__LOC.hash||"").replace(/^#\/?/,""),[t,s]=a.split("?"),e=t.split("/").filter(Boolean),g=new URLSearchParams(s||"");let nm=e[0]||"home",id=e[1]?decodeURIComponent(e[1]):"";if(nm==="lesson"){if(e.length>=3){g.set("s",decodeURIComponent(e[1]));id=decodeURIComponent(e[2])}else if(!g.get("s")){nm="subjects";id=""}}return{name:nm,id:id,q:g}}function R(a){if(!a)return[];const dh=a.role==="admin"?"#/admin":a.role==="teacher"?"#/teacher":"#/home";const dk=a.role==="admin"?"admin":a.role==="teacher"?"teacher":"home";return[{href:"#/home",label:"الرئيسية",icon:f("home",18),k:"home"},{href:"#",label:"المراحل",icon:f("spark",18),k:"stages",act:"open-stages"},{href:dh,label:"لوحتي",icon:f("teacher",18),k:dk,act:a.role==="admin"?"open-dash":""},{href:"#/me",label:"حسابي",icon:f("user",18),k:"me"}]}function H(a,t){if(!a)return t+'<div class="toasts" id="toasts"></div>';const s=R(a),e=u.route.name;return`
      <header class="topbar"><div class="topbar-in">
        <a class="logo" href="#/home"><img class="mark-img" src="./img/logo-ref.png" srcset="./img/logo-ref.png 1x, ./img/logo-ref@2x.png 2x" alt="Mr.learning" width="88" height="88"></a>
        <nav class="nav">
          ${s.map(i=>`<a href="${i.href}" data-act="${i.act||""}" class="${e===i.k?"active":""}">${i.label}</a>`).join("")}
        </nav>
        ${a?`<div class="userchip">
          <span class="avatar ${a.role==="teacher"?"t":a.role==="admin"?"a":""}">${n(I(a.name))}</span>
          <span class="who"><b>${n(a.name)}</b><span>${_(a.role)}</span></span>
        </div>`:""}
      </div></header>
      <main id="view">${t}</main>
      ${a?`<nav class="bottombar">${s.map(i=>`<a href="${i.href}" class="${e===i.k?"active":""}"><i>${i.icon}</i><span>${i.label}</span></a>`).join("")}</nav>`:""}
             <div class="ssheet" id="stagesheet"><div class="ss-bd" data-act="close-stages"></div><div class="ss-pn"><div class="ss-ttl">المراحل</div><a href="#/primary">ابتدائي</a><a href="#/stage/prep">إعدادي</a><a href="#/stage/sec">ثانوي</a><a href="#/stage/acc">محاسبة</a></div></div><div class="ssheet" id="dashsheet"><div class="ss-bd" data-act="close-dash"></div><div class="ss-pn"><div class="ss-ttl">اللوحات</div><a href="#/admin">لوحة المالك</a><a href="#/teacher">لوحة المعلم</a><a href="#/home">لوحة الطالب</a></div></div>       <div class="toasts" id="toasts"></div>`}function X(a){const t=a&&a.message||String(a);return`<div class="lockcard" style="max-width:560px;margin:40px auto">
      <div class="big" style="color:var(--brand-700)">${f("lock",34)}</div>
      <h3>الصفحة دي مش متاحة لحسابك</h3>
      <p class="sub">${n(t)}</p>
      <div class="pill-row"><a class="btn btn-primary" href="#/home">رجوع للرئيسية</a></div>
    </div>`}function j(){try{var a=document.querySelector(".acc-shell");a&&(a.scrollTop=0),document.scrollingElement&&(document.scrollingElement.scrollTop=0),window.scrollTo(0,0)}catch{}}let S=0;async function v(){const a=++S;u.primaryShell=!1,u.route=U(),u.route.name==="login"&&u.route.q.get("mode")==="signup"&&(u.loginMode="up");const t=DB.auth.current();if(window.__landing&&window.__landing.names[u.route.name]){const e=await window.__landing.html(u.route.name,!!t,u.route.id);if(a!==S)return;document.body.classList.remove("pr-shell"),D("#app").innerHTML=e+'<div class="toasts" id="toasts"></div>',j();return}if(!t&&u.route.name!=="login"){__LOC.hash="#/welcome";return}if(t&&u.route.name==="login"){__LOC.hash="#/home";return}let s="";try{s=await({login:N,home:q,subject:Y,lesson:W,paywall:P,teacher:vt,admin:wt,me:G}[u.route.name]||q)(u.route.id,u.route.q)}catch(e){console.error(e),s=X(e)}a===S&&(D("#app").innerHTML=H(t,s),document.body.classList.toggle("pr-shell",!!u.primaryShell),j(),A(),u.drawer&&bt(),setTimeout(j,0),setTimeout(j,60),setTimeout(j,200),setTimeout(j,500))}window.__render=v,window.__toast=m,window.__state=u,document.addEventListener("click",async a=>{const t=a.target.closest("[data-act]");if(!t)return;const s=t.dataset.act;try{if(s==="login-mode"){u.loginMode=t.dataset.mode,v();return}if(s==="open-stages"){var _a=document.getElementById("stagesheet");if(_a)_a.classList.add("on");return}if(s==="close-stages"){var _b=document.getElementById("stagesheet");if(_b)_b.classList.remove("on");return}if(s==="open-dash"){var _c=document.getElementById("dashsheet");if(_c)_c.classList.add("on");return}if(s==="close-dash"){var _d=document.getElementById("dashsheet");if(_d)_d.classList.remove("on");return}if(s==="toggle-unit"){const e=t.dataset.unit,i=!!(t.parentElement&&t.parentElement.querySelector(".unit-body"));u.openUnits[e]=!i,v();return}if(s==="open-lesson"){if(t.dataset.slug==="math-primary-1"){__LOC.hash="#/primary-lesson/"+encodeURIComponent(t.dataset.code);return}__LOC.hash="#/lesson/"+t.dataset.code+(t.dataset.subject?"?s="+encodeURIComponent(t.dataset.subject):"");return}if(s==="logout"){await DB.auth.signOut(),u.drawer=null,__LOC.hash="#/login";return}if(s==="tab"){u.tab=t.dataset.tab,v();return}if(s==="flip"){t.classList.toggle("on");return}if(s==="open-comments"){u.drawer={lessonId:t.dataset.lesson,block:t.dataset.block,label:t.dataset.label||"الدرس كله"},v();return}if(s==="close-drawer"){u.drawer=null,v();return}if(s==="del-comment"){await DB.comments.remove(t.dataset.id),m("تم حذف تعليقك (حذف ناعم — البيانات بتتحفظ في السجل).","ok"),v();return}if(s==="restore-comment"){await DB.comments.restore(t.dataset.id),m("تم استرجاع التعليق.","ok"),v();return}if(s==="tpl"){const i=t.tagName==="SELECT"?t.value:t.dataset.kind;await DB.teacher.setTemplate(t.dataset.id,i),m("تم تغيير شكل المخطط.","ok"),v();return}if(s==="opt"){const e=t.dataset.q,i=+t.dataset.i;u.quiz[e]={pick:i,checked:!0},v();return}if(s==="subscribe"){await DB.access.subscribe(t.dataset.subject,t.dataset.plan),m("تم تفعيل الاشتراك (وضع تجريبي).","ok"),__LOC.hash="#/subject/"+t.dataset.subject;return}if(s==="copy-code"){const e=t.dataset.code||"";try{await navigator.clipboard.writeText(e),m("تم نسخ الكود: "+e,"ok")}catch{m("الكود: "+e,"ok")}return}if(s==="focus-code"){const e=D('[data-form="redeem"] input[name="code"]');e&&(e.focus(),e.scrollIntoView({block:"center"}));return}if(s==="publish"){await DB.teacher.setStatus(t.dataset.id,t.dataset.status),m(t.dataset.status==="published"?"تم النشر.":"تم إلغاء النشر.","ok"),v();return}if(s==="archive"){await DB.teacher.archive(t.dataset.id),m("تمت الأرشفة (مفيش حذف نهائي).","warn"),v();return}if(s==="hide-comment"){await DB.moderation.hide(t.dataset.id,"مخالف لقواعد المنصة"),m("تم إخفاء التعليق (اتسجل في سجل التدقيق).","warn"),v();return}if(s==="unhide-comment"){await DB.moderation.unhide(t.dataset.id),m("تم إرجاع التعليق.","ok"),v();return}if(s==="ban-now"){const e=(__LOC.hash.split("/")[2]||"").split("?")[0];await DB.moderation.ban({subjectId:e,userId:t.dataset.id,reason:"مخالف لقواعد المنصة"}),m("تم حظر الطالب من التعليق على المادة.","warn"),v();return}if(s==="unban"){await DB.moderation.unban(t.dataset.id),m("تم فك الحظر.","ok"),v();return}if(s==="owner-tab"){u.ownerTab=t.dataset.tab,v();return}if(s==="suspend-user"){await DB.admin.setUserStatus(t.dataset.id,t.dataset.status),m(t.dataset.status==="active"?"تم تنشيط الحساب.":"تم إيقاف الحساب.","warn"),v();return}if(s==="upload-review"){await DB.uploads.setStatus(t.dataset.id,"review"),m("الطلب بقى تحت المراجعة.","ok"),v();return}if(s==="upload-reject"){await DB.uploads.setStatus(t.dataset.id,"rejected","محتاج تعديل — راجع الملاحظات"),m("تم رفض الطلب (مسجل في التدقيق).","warn"),v();return}if(s==="upload-publish"){const i=(await DB.uploads.list()).find(c=>c.id===t.dataset.id);if(!i)throw new Error("الطلب مش موجود.");const d=IMPORTER.parse(i.text);if(!d.units.length)throw new Error("الملف مش مفهوم — راجع التنسيق.");const r=await DB.teacher.createSubject({title:i.title,grade:i.grade,term:i.term,description:i.note});let o=0;for(const c of d.units){const h=await DB.teacher.addUnit({subjectId:r.id,title:c.title,pages:c.pages,big:c.big});for(const g of c.lessons)await DB.teacher.addLesson({subjectId:r.id,unitId:h.id,title:g.title,pages:g.pages,code:g.code,content:{blocks:g.blocks||[],infographics:[],cards:g.cards||[]},practice:g.practice||[]}),o++}await DB.teacher.setStatus(r.id,"published"),await DB.uploads.markPublished(i.id,r.id),m('اتنشرت مادة "'+i.title+'" بـ'+o+" درس.","ok"),__LOC.hash="#/subject/"+r.id;return}if(s==="toggle-access"){await DB.teacher.setLessonAccess(t.dataset.id,t.dataset.access),m("تم تغيير نوع الدرس (مجاني/مدفوع).","ok"),v();return}if(s==="mark-done"){await DB.catalog.markDone(t.dataset.id,t.dataset.done==="1"),v();return}if(s==="print"){window.print();return}if(s==="demo"){const e=t.dataset.role,i={student:["sara@mail.com","12345678"],teacher:["teacher@mail.com","12345678"],admin:["admin@mail.com","12345678"]}[e],d=D("#loginForm");d&&(d.identifier.value=i[0],d.password.value=i[1]),await DB.auth.signIn(i[0],i[1]),m("أهلاً بيك — دخلت كـ"+_(e),"ok"),__LOC.hash="#/home";return}if(s==="reset-demo"){DB.reset(),__LOC.hash="#/login",v();return}}catch(e){m(e.message||String(e),"err")}});async function C(a){if(a.__busy)return;const t=a.dataset.form,s=a.querySelector("button[type=submit]"),e=d=>a[d]?a[d].value:"",i=Array.from(a.querySelectorAll("[required]")).find(d=>!String(d.value||"").trim());if(i){i.focus(),m("املا الحقول المطلوبة الأول.","warn");return}a.__busy=!0;try{if(s&&(s.disabled=!0),t==="login")await DB.auth.signIn(e("identifier"),e("password")),m("أهلاً بيك 👋","ok"),__LOC.hash="#/home",v();else if(t==="signup")await DB.auth.signUp({name:e("name"),identifier:e("identifier"),password:e("password"),role:e("role"),stage:e("stage"),grade:e("grade")}),m("تم إنشاء الحساب.","ok"),__LOC.hash="#/stage/"+(e("stage")||"prep"),v();else if(t==="comment"){const d=u.drawer||{};await DB.comments.add({lessonId:a.dataset.lesson,blockRef:d.block||"general",body:e("body")}),a.reset(),m("تم إضافة تعليقك.","ok"),v()}else if(t==="redeem")await DB.access.redeem(e("code")),m("تم تفعيل الكود ✅","ok"),v();else if(t==="subject"){const d=await DB.teacher.createSubject({title:e("title"),grade:e("grade"),term:e("term"),description:e("description")});m("تم إنشاء المادة كمسودة.","ok"),__LOC.hash="#/teacher/"+d.id}else if(t==="unit")await DB.teacher.addUnit({subjectId:a.dataset.subject,title:e("title"),pages:e("pages"),big:e("big")}),m("تمت إضافة الوحدة.","ok"),v();else if(t==="lesson")await DB.teacher.addLesson({subjectId:a.dataset.subject,unitId:e("unit"),title:e("title"),pages:e("pages")}),m("تمت إضافة الدرس (مسودة).","ok"),v();else if(t==="video")await DB.media.set({lessonId:a.dataset.lesson,part:e("part"),title:e("title"),youtubeId:V(e("youtube"))}),m("تم حفظ مكان الفيديو.","ok"),v();else if(t==="ban")await DB.moderation.ban({subjectId:a.dataset.subject,userId:e("student"),reason:e("reason")}),m("تم حظر الطالب من التعليق على المادة دي.","warn"),v();else if(t==="upload"){const d=a.querySelector("input[type=file]");let r=e("text"),o="نص ملصوق";d&&d.files&&d.files[0]&&(r=await d.files[0].text(),o=d.files[0].name),await DB.uploads.create({title:(e("title")==="__new"?(e("title_new")||"مادة جديدة"):e("title")),grade:e("grade"),term:e("term"),note:e("note"),filename:o,text:r}),a.reset(),m('تم إرسال الملف — هيتحوّل ويتراجع ويتنشر باسم "'+e("title")+'".',"ok"),v()}else if(t==="admin-import"){const d=e("text"),r=a.querySelector("input[type=file]");let o=d;!o&&r&&r.files&&r.files[0]&&(o=await r.files[0].text());const c=IMPORTER.parse(o);u.preview=Object.assign({},c,{title:e("title")||"مادة جديدة",grade:e("grade"),term:e("term"),description:e("description")}),m("تم التحويل: "+c.stats.units+" وحدة، "+c.stats.lessons+" درس.","ok"),v()}else if(t==="admin-import-save"){const d=u.preview;if(!d)throw new Error("مفيش محتوى محوّل.");const r=await DB.teacher.createSubject({title:d.title,grade:d.grade,term:d.term,description:d.description});let o=0;for(const c of d.units){const h=await DB.teacher.addUnit({subjectId:r.id,title:c.title,pages:c.pages,big:c.big});for(const g of c.lessons)await DB.teacher.addLesson({subjectId:r.id,unitId:h.id,title:g.title,pages:g.pages,code:g.code,content:{blocks:g.blocks||[],infographics:[],cards:g.cards||[]},practice:g.practice||[]}),o++}u.preview=null,m("اتعملت المادة بـ"+o+" درس (مسودة). راجعها وبعدين انشرها.","ok"),__LOC.hash="#/teacher/"+r.id}else if(t==="gen-code"){const d=await DB.codes.create({subjectId:a.dataset.subject,days:+e("days")||30,maxUses:+e("maxUses")||1,expiresAt:e("expires")||null});m("تم إنشاء الكود: "+(d&&d.code?d.code:""),"ok"),v()}else if(t==="codes"){const d=await DB.admin.createCodes({subjectId:e("subject"),days:+e("days"),count:+e("count"),maxUses:+e("maxUses")});m("تم توليد "+d.length+" كود.","ok"),v()}else if(t==="import"){const d=e("text"),r=a.querySelector("input[type=file]");let o=d;!o&&r&&r.files&&r.files[0]&&(o=await r.files[0].text());const c=IMPORTER.parse(o);u.preview=Object.assign({},c,{subjectId:a.dataset.subject,unitId:e("unit")}),m("تم التحويل: "+c.stats.units+" وحدة، "+c.stats.lessons+" درس.","ok"),v()}else if(t==="import-save"){const d=u.preview;if(!d)throw new Error("مفيش محتوى محوّل.");let r=0,o=0;for(const c of d.units){let h=o===0&&d.unitId&&d.unitId!=="new"?d.unitId:null;h||(h=(await DB.teacher.addUnit({subjectId:d.subjectId,title:c.title||"وحدة جديدة",pages:c.pages||"",big:c.big||""})).id);for(const g of c.lessons)await DB.teacher.addLesson({subjectId:d.subjectId,unitId:h,title:g.title,pages:g.pages,code:g.code,content:{blocks:g.blocks||[],infographics:[],cards:g.cards||[]},practice:g.practice||[]}),r++;o++}u.preview=null,m("تم حفظ "+r+" درس في المادة.","ok"),__LOC.hash="#/teacher/"+d.subjectId}}catch(d){m(d.message||String(d),"err")}finally{s&&(s.disabled=!1),a.__busy=!1}}document.addEventListener("submit",a=>{const t=a.target.closest("form[data-form]");t&&(a.preventDefault(),C(t))}),document.addEventListener("click",a=>{const t=a.target.closest('button[type="submit"]');if(!t||t.disabled)return;const s=t.closest("form[data-form]");s&&(a.preventDefault(),C(s))}),window.addEventListener("hashchange",()=>{u.drawer=null,u.tab="شرح",v()});async function N(){const a=u.loginMode==="up";return`<div class="auth">
      <div class="brandside">
        <div>
          <div class="logo" style="color:#fff;font-size:18px"><img class="mark-img" src="./img/logo-ref.png" srcset="./img/logo-ref.png 1x, ./img/logo-ref@2x.png 2x" alt="Mr.learning" width="88" height="88"></div>
          <h2 style="margin-top:34px">مقرر المحاسبة التفاعلي<br>بقى منصة كاملة</h2>
          <p>دروس وإنفوجرافيك وكويزات وفيديوهات شرح — للطالب حساب، وللمعلم لوحة يضيف منها مادته.</p>
          <div class="feat">
            <div><i>${f("lock")}</i><span>دخول بالإيميل أو رقم الموبايل</span></div>
            <div><i>${f("film")}</i><span>فيديو شرح لكل جزء + تعليقات على أي سطر</span></div>
            <div><i>${f("teacher")}</i><span>المعلم يضيف مادته وأداة تحوّل ملفه لنفس التنسيق</span></div>
            <div><i>${f("shield")}</i><span>محدش يقدر يمسح بيانات حد تاني — محفوظة في سجل</span></div>
          </div>
        </div>
        <div style="font-size:12px;color:#99f6e4">${window.SB_LIVE?"نسخة حية · متوصل بالسيرفر (بيانات حقيقية) · آخر تحديث 3 ديسمبر 2026، 10:45 م":"نسخة تجريبية — البيانات بتتخزن على الجهاز ده بس"}</div>
      </div>
      <div class="authside"><div class="authbox">
        <h3 style="font-size:22px">${a?"إنشاء حساب جديد":"تسجيل الدخول"}</h3>
        <p class="sub" style="margin-bottom:16px">${a?"طالب أو معلم — الإدارة بتفعّل المواد.":"ادخل بالإيميل أو رقم الموبايل والباسورد."}</p>
        <div class="seg">
          <button data-act="login-mode" data-mode="in" class="${a?"":"on"}">دخول</button>
          <button data-act="login-mode" data-mode="up" class="${a?"on":""}">حساب جديد</button>
        </div>
        ${a?`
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
    </div>`}async function q(){const a=DB.auth.current(),t=await DB.catalog.subjects(),e=(await DB.access.mine()).filter(d=>new Date(d.ends_at)>new Date),i=t.filter(d=>d.status==="published").sort(function(x,y){var R=function(z){var g=String((z.slug||"")+" "+(z.grade||""));if(/accounting|محاسب/.test(g))return 3;if(/ابتدائ|primary/.test(g))return 0;if(/إعدادي|prep/.test(g))return 1;if(/ثانو|sec/.test(g))return 2;return 3;};return R(x)-R(y);});return`
      <div class="page-head">
        <div>
          <div class="eyebrow">لوحة الطالب</div>
          <h1 class="h1">أهلاً ${n(a.name.split(" ")[0])}</h1>
          <div class="sub">${a.role==="student"?"كمّل من حيث ما وقفت.":"أنت داخل بصلاحيات "+_(a.role)+"."}</div>
        </div>
        <div class="spacer"></div>
        ${e.length?`<span class="chip green">اشتراك فعّال لحد ${new Date(e[0].ends_at).toLocaleDateString("ar-EG",{day:"numeric",month:"long"})}</span>`:'<span class="chip">الخطة المجانية</span>'}
      </div>
      ${e.length?"":`<div class="card pad" style="margin-bottom:16px;display:flex;gap:12px;align-items:center;flex-wrap:wrap">
        <div style="flex:1;min-width:220px"><b>أنت على الخطة المجانية</b><div class="sub">الدرس الأول مفتوح كامل (شرح، إنفوجرافيك، كويز، تعليقات). الترقية تفتح باقي الدروس وفيديوهات الشرح.</div></div>
        <a class="btn btn-primary btn-sm" href="#/paywall/${i[0]?i[0].id:"s-acc"}">شوف خطط الترقية</a>
      </div>`}
      <div class="grid g2">
        ${i.map(d=>`
          <div class="card pad">
            <div class="pill-row" style="justify-content:space-between">
              <span class="chip">${_arU(d.units_count)} · ${_arL(d.lessons_count)}</span>
              ${d.subscribed?'<span class="chip green">مشترك</span>':'<span class="chip">مجاني</span>'}
            </div>
            <h3 style="margin:10px 0 4px;font-size:18px">${n(d.title)}</h3>
            <div class="sub">${n(d.grade)} · ${n(d.term)}</div>
            <p class="sub" style="margin-top:8px">${n(d.description||"")}</p>
            <div style="height:8px;border-radius:99px;background:#eef2f6;overflow:hidden;margin:12px 0 6px">
              <i style="display:block;height:100%;width:${d.lessons_count?Math.round(d.done_count/d.lessons_count*100):0}%;background:linear-gradient(90deg,#0d9488,#14b8a6)"></i>
            </div>
            <div class="hint">خلصت ${d.done_count} من ${_arL(d.lessons_count)}</div>
            <div class="pill-row" style="margin-top:12px">
              <a class="btn btn-primary btn-sm" href="#/subject/${d.id}">افتح المادة</a>
              ${d.can_manage?`<a class="btn btn-sm" href="#/teacher/${d.id}">إدارة المادة</a>`:""}
            </div>
          </div>`).join("")}
      </div>
      ${a.role==="teacher"||a.role==="admin"?`
      <div class="grid g2" style="margin-top:16px">
        <div class="card pad">
          <span class="chip violet">معلم</span>
          <h3 style="margin:8px 0 4px">لوحة المعلم</h3>
          <p class="sub">أضف مادة، وحدات ودروس، وحوّل ملفك لنفس تنسيق البرنامج بالذكاء الاصطناعي.</p>
          <a class="btn btn-primary btn-sm" href="#/teacher">افتح لوحة المعلم</a>
        </div>
        ${a.role==="admin"?`<div class="card pad">
          <span class="chip amber">إدارة</span>
          <h3 style="margin:8px 0 4px">لوحة التحكم</h3>
          <p class="sub">نشر المواد، أكواد التفعيل، وسجل التدقيق (كل محاولة حذف أو تعديل).</p>
          <a class="btn btn-primary btn-sm" href="#/admin">افتح لوحة التحكم</a>
        </div>`:""}
      </div>`:""}`}async function P(a){const t=await DB.catalog.subject(a),s=t.plans||[],e=s.find(d=>d.id==="free")||{name:"مجاني"},i=s.filter(d=>d.id!=="free");return`
      <div class="page-head"><div>
        <div class="eyebrow">الترقية</div>
        <h1 class="h1">اختار خطتك في ${n(t.title)}</h1>
        <div class="sub">التسجيل مجاني، والدرس الأول مفتوح. الترقية تفتح باقي المحتوى — والدفع يتفعّل وقت ما تحب.</div>
      </div></div>
      <div class="grid g2">
        <div class="card pad">
          <span class="chip">الخطة الحالية</span>
          <h3 style="margin:8px 0 4px">${n(e.name)}</h3>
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
          <h3 style="margin:8px 0 10px">تفتح باقي ${_arL(t.lessons_count)}</h3>
          ${i.map(d=>`
            <div style="border:1px solid var(--line);border-radius:14px;padding:13px;margin-bottom:9px;display:flex;align-items:center;gap:12px;background:#fff">
              <div style="flex:1"><b>${n(d.name)}</b><div class="hint">${d.days} يوم · كل الدروس + فيديوهات الشرح + التعليقات</div></div>
              <div style="font-weight:900;font-size:17px">${d.price} <small>ج.م</small></div>
              ${window.SB_LIVE?'<button class="btn btn-primary btn-sm" data-act="focus-code">فعّل بكود</button>':`<button class="btn btn-primary btn-sm" data-act="subscribe" data-subject="${t.id}" data-plan="${d.id}">ترقية</button>`}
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
      </div>`}async function G(){const a=DB.auth.current(),t=await DB.access.mine();return`
      <div class="page-head"><div><div class="eyebrow">حسابي</div><h1 class="h1">${n(a.name)}</h1>
      <div class="sub">${_(a.role)} · ${n(a.email||a.phone)}</div></div></div>
      <div class="grid g2">
        <div class="card pad">
          <h3 style="margin-bottom:10px">بيانات الحساب</h3>
          <div class="field"><label>الاسم</label><input value="${n(a.name)}" readonly></div>
          <div class="field"><label>الإيميل</label><input value="${n(a.email||"—")}" readonly></div>
          <div class="field"><label>الموبايل</label><input value="${n(a.phone||"—")}" readonly dir="ltr"></div>
          <div class="pill-row"><button class="btn" data-act="logout">تسجيل خروج</button>
          <button class="btn btn-danger" data-act="reset-demo">مسح بيانات النسخة التجريبية</button></div>
        </div>
        <div class="card pad">
          <h3 style="margin-bottom:10px">اشتراكاتي</h3>
          ${t.length?t.map(s=>`<div style="display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:9px 0">
            <div style="flex:1"><b>${n(s.subject?s.subject.title:"")}</b><div class="hint">لحد ${new Date(s.ends_at).toLocaleDateString("ar-EG")}</div></div>
            <span class="chip ${new Date(s.ends_at)>new Date?"green":"red"}">${new Date(s.ends_at)>new Date?"فعّال":"منتهي"}</span>
          </div>`).join(""):'<div class="empty">مفيش اشتراكات.</div>'}
          <a class="btn btn-sm" href="#/home">تصفح المواد</a>
        </div>
      </div>`}function J(a){const t=i=>String(i??"").replace(/[0-9]/g,d=>"٠١٢٣٤٥٦٧٨٩".charAt(+d)),s="<style>.prs{background:#0A2E4A;color:#F4FAFF;border-radius:22px;padding:16px;direction:rtl}.prs-hero{background:radial-gradient(760px 420px at 85% -20%,rgba(56,189,248,.42),transparent 62%);border-radius:18px;padding:16px;margin:0 0 14px}.prs-chip{display:inline-block;padding:5px 12px;border-radius:99px;background:rgba(250,204,21,.14);border:1px solid rgba(250,204,21,.55);color:#FACC15;font-size:12px;font-weight:900}.prs-h1{font-size:24px;font-weight:900;color:#fff;margin:10px 0 6px;line-height:1.4}.prs-h1 b{color:#FACC15}.prs-sub{color:#CFE6F5;font-size:13.5px;line-height:1.9;margin:0 0 12px}.prs-stats{display:flex;gap:8px;flex-wrap:wrap}.prs-stat{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:12px;padding:7px 12px;font-size:12px;font-weight:800;color:#DDEFFA}.prs-stat b{display:block;color:#FACC15;font-size:17px;line-height:1.3}.prs-sec h2{font-size:17px;font-weight:900;color:#fff;margin:14px 0 10px}.prs-row{display:flex;align-items:center;gap:12px;background:#fff;border-radius:16px;padding:11px 13px;margin-bottom:9px;border:1px solid #E3F0F8;color:#0B2A42}.prs-num{flex:none;width:46px;height:46px;border-radius:12px;display:grid;place-items:center;font-weight:900;font-size:15px;background:linear-gradient(135deg,#FACC15,#F59E0B);color:#3A2B00}.prs-t{display:block;font-weight:900;font-size:15px;color:#0B2A42;line-height:1.45}.prs-m{display:block;font-size:11.5px;color:#5B7A93;font-weight:800;margin-top:3px}.prs-go{margin-inline-start:auto;background:#0A2E4A;color:#FACC15;border-radius:10px;padding:9px 12px;font-size:12px;font-weight:900;white-space:nowrap}</style>",e=a.units.map(i=>{const d=i.lessons.map(r=>'<a class="prs-row" href="#/primary-lesson/'+encodeURIComponent(r.code)+'"><span class="prs-num">'+t(String(r.code).replace(".","-"))+'</span><span><span class="prs-t">'+n(r.title)+'</span><span class="prs-m">صفحة '+n(t(r.pages)||"—")+(r.access==="free"?" · مجاني":"")+'</span></span><span class="prs-go">شوف الدرس</span></a>').join("");return'<div class="prs-sec"><h2>الوحدة '+t(i.n)+": "+n(i.title)+"</h2>"+d+"</div>"}).join("");return s+'<div class="prs"><div class="prs-hero"><span class="prs-chip">ابتدائي · '+n(a.grade||"أولى ابتدائي")+'</span><h1 class="prs-h1">'+n(a.title)+"<br><b>"+n(a.term||"")+'</b></h1><p class="prs-sub">'+n(a.description||"")+'</p><div class="prs-stats"><div class="prs-stat"><b>'+t(a.lessons_count)+'</b>درس</div><div class="prs-stat"><b>'+t(a.units.length)+'</b>وحدة</div><div class="prs-stat"><b>مجاني</b>الوحدة الأولى</div></div></div>'+e+"</div>"}async function Y(a){const t=await DB.catalog.subject(a);if(t.slug==="math-primary-1")return u.primaryShell=!0,J(t);const s=DB.auth.current(),e=r=>s.role==="admin"||t.owner_id===s.id||t.subscribed||r.access==="free",i=t.lessons_count;let d=0;return t.units.forEach(r=>r.lessons.forEach(o=>{o.done&&d++})),`
      <div class="hero">
        <div class="pill-row">
          <span class="chip" style="background:rgba(255,255,255,.18);color:#fff;border-color:transparent">${n(t.grade)}</span>
          <span class="chip" style="background:rgba(255,255,255,.18);color:#fff;border-color:transparent">${n(t.term)}</span>
          ${t.status!=="published"?'<span class="chip amber">مسودة</span>':""}
        </div>
        <h2 style="margin-top:10px">${n(t.title)}</h2>
        <div style="color:#d1fae5;font-size:13.5px;margin-top:4px">${n(t.description||"")}</div>
        <div class="meta"><span>${_arU(t.units.length)}</span><span>${_arL(i)}</span><span>${t.subscribed?"اشتراكك فعّال":"مشتركش"}</span></div>
        <div class="bar"><i style="width:${i?Math.round(d/i*100):0}%"></i></div>
        <div style="color:#d1fae5;font-size:12px;margin-top:6px">خلصت ${d} من ${i}</div>
        <div class="pill-row" style="margin-top:14px">
          ${t.can_manage?`<a class="btn btn-sm" href="#/teacher/${t.id}">إدارة المادة</a>`:""}
          ${!t.subscribed&&s.role==="student"?`<a class="btn btn-sm" href="#/paywall/${t.id}">ترقية لفتح باقي الدروس</a>`:""}
        </div>
      </div>
      <div style="margin-top:18px">
        ${t.units.map((r,o)=>{const c=u.openUnits[r.id]!==!1&&(u.openUnits[r.id]||o===0);return`<div class="unit">
            <div class="unit-head" data-act="toggle-unit" data-unit="${r.id}">
              <div class="unit-num">${r.n}</div>
              <div style="flex:1"><h4>${n(r.title)}</h4><div class="u-meta">${n(r.pages||"")} · ${r.lessons.length} دروس</div></div>
              <span class="chip gray">${c?"▲":"▼"}</span>
            </div>
            ${c?`<div class="unit-body">${r.lessons.map(h=>`
              <div class="lrow" data-act="open-lesson" data-code="${h.code}" data-subject="${t.id}" data-slug="${n(t.slug||"")}">
                <span class="code">${n(h.code)}</span>
                <div class="t">${n(h.title)}<div class="pg">${n(h.pages||"")}</div></div>
                ${h.done?'<span class="chip green">خلصته</span>':""}
                ${h.media&&h.media.length?'<span class="badge">'+f("film",11)+"</span>":""}
                ${h.comments_count?`<span class="badge">${f("comment",11)} ${h.comments_count}</span>`:""}
                ${e(h)?h.access==="free"&&!t.subscribed?'<span class="chip" style="font-size:10px">مجاني</span>':"":'<span class="badge">'+f("lock",11)+" مدفوع</span>"}
              </div>`).join("")}</div>`:""}
          </div>`}).join("")}
      </div>`}async function W(a,t){let s=t&&t.get("s")||null;if(s&&!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s)){try{const sl=await DB.catalog.subjects(),mm=(sl||[]).filter(function(x){return x.slug===s})[0];s=mm?mm.id:s}catch(e){}}const e=await DB.catalog.lesson(a,s);if(e.subject&&e.subject.slug==="math-primary-1")return __LOC.hash="#/primary-lesson/"+encodeURIComponent(e.code),"";DB.auth.current();const i=DB.access.check(e),d=`
      <div class="page-head">
        <div>
          <div class="eyebrow"><a href="#/subject/${e.subject_id}">${n(e.subject.title)}</a> · الوحدة ${e.unit.n}</div>
          <h1 class="h1">${n(e.title)}</h1>
          <div class="sub">درس ${n(e.code)}${e.pages?" · "+n(e.pages):""} ${i.free?"· مفتوح مجانًا":""}
            ${e.needs_teacher&&["teacher","admin"].indexOf(DB.auth.current().role)>=0?'<span class="chip amber" style="margin-inline-start:6px">محتاج مراجعة معلم — محتواه قليل والأسئلة أقل من 5</span>':""}</div>
        </div>
        <div class="spacer"></div>
        ${i.allowed?`<button class="btn btn-sm ${e.done?"btn-ghost":""}" data-act="mark-done" data-id="${e.id}" data-done="${e.done?"0":"1"}">${e.done?f("check",12)+" خلصته":"علّمه كمكتمل"}</button>`:""}
      </div>`;if(!i.allowed)return d+`
        <div class="lockcard">
          <div class="big" style="color:var(--brand-700)">${f("lock",36)}</div>
          <h3>الدرس ده في الجزء المدفوع</h3>
          <p class="sub" style="max-width:46ch">الخطة المجانية بتفتح الدرس الأول بس. الترقية بتفتح باقي دروس ${n(e.subject.title)}: الشرح، الإنفوجرافيك، أوراق العمل، الكويزات، وفيديوهات الشرح.</p>
          <div class="pill-row">
            <a class="btn btn-primary" href="#/paywall/${e.subject_id}">ترقية الحساب</a>
            <a class="btn" href="#/subject/${e.id}">شوف درس مجاني</a>
          </div>
        </div>`;const r=await DB.comments.counts(e.id),o=`<div class="tabs">${M.map(h=>`<button class="tab ${u.tab===h.k?"active":""}" data-act="tab" data-tab="${h.k}">${h.label}${h.k==="فيديو"&&e.media.length?" ·":""}</button>`).join("")}</div>`;let c="";return u.tab==="شرح"?c=Q(e,r):u.tab==="انفوجرافيك"?c=at(e):u.tab==="خريطة"?c=tt(e):u.tab==="كروت"?c=et(e):u.tab==="ورقة عمل"?c=st(e):u.tab==="كويز"?c=it(e):c=ot(e),d+o+`<div class="lesson-grid">
      <div>${c}</div>
      <aside class="side-comments">${mt(e.id,"all","كل التعليقات")}</aside>
    </div>
    <div class="pill-row" style="margin-top:16px;justify-content:space-between">
      ${e.prev?`<a class="btn btn-sm" href="#/lesson/${e.subject.slug}/${encodeURIComponent(e.prev.code)}">→ ${n(e.prev.title)}</a>`:"<span></span>"}
      ${e.next?`<a class="btn btn-sm btn-primary" href="#/lesson/${e.subject.slug}/${encodeURIComponent(e.next.code)}">${n(e.next.title)} ←</a>`:"<span></span>"}
    </div>`}function K(a,t,s,e){const i=e&&e[t]?e[t]:0;return`<div class="b-tools"><button class="b-btn" data-act="open-comments" data-lesson="${a.id}" data-block="${t}" data-label="${n(s)}">${f("comment",11)} ${i?i+" تعليق":"علّق"}</button></div>`}function Q(a,t){const s=a.content.blocks||[];return s.length?'<div class="card pad">'+s.map((e,i)=>{const d="b:"+i,r="سطر "+(i+1);let o="";return e.t==="def"?o=`<div class="def">${y(e.x)}</div>`:e.t==="note"?o=`<div class="note"><b>ملاحظة: </b>${y(e.x)}</div>`:e.t==="ul"?o=`<ul class="ul">${(e.x||[]).map(c=>`<li>${y(c)}</li>`).join("")}</ul>`:e.t==="tbl"?o=`<table class="tbl"><thead><tr>${(e.head||[]).map(c=>`<th>${n(c)}</th>`).join("")}</tr></thead><tbody>${(e.rows||[]).map(c=>`<tr>${c.map(h=>`<td>${y(h)}</td>`).join("")}</tr>`).join("")}</tbody></table>`:o=`<p>${y(e.x)}</p>`,`<div class="block">${K(a,d,r,t)}${o}</div>`}).join("")+`<div class="sep"></div><div class="pill-row"><button class="btn btn-sm" data-act="open-comments" data-lesson="${a.id}" data-block="general" data-label="تعليق عام على الدرس">${f("comment",11)} أضف تعليق على الدرس</button></div></div>`:'<div class="card pad empty">مفيش شرح مكتوب للدرس ده لسه.</div>'}const x=(a,t)=>{const s=String(a||"").replace(/\s+/g," ").trim();if(s.length<=t)return s;const e=s.slice(0,t),i=e.lastIndexOf(" ");return(i>t*.6?e.slice(0,i):e).replace(/[،.:؛]$/,"")+"…"};function Z(a){const t=a.content||{},s=t.blocks||[],e=[],i=s.filter(b=>b.t==="p"&&b.x),d=s.find(b=>b.t==="def"&&b.x),r=s.filter(b=>b.t==="ul"),o=s.filter(b=>b.t==="tbl"),c=s.find(b=>b.t==="note"&&b.x),h=t.cards||[],p=(((t.infographics||[])[0]||{}).cards||[]).filter(b=>b.h);if(d?e.push({t:"المفهوم",c:"teal",leaves:[x(d.x,90)]}):i.length&&e.push({t:"المفهوم",c:"teal",leaves:[x(i[0].x,90)]}),r.length){const b=r.reduce(($,k)=>$.concat(k.x||[]),[]).slice(0,4).map($=>x($,55));b.length&&e.push({t:"النقاط الأساسية",c:"emerald",leaves:b})}o.slice(0,2).forEach(b=>{const $=(b.rows||[]).map(k=>x(k[0],45)).slice(0,4);$.length&&e.push({t:b.head&&b.head[0]||"جدول",c:"amber",leaves:$})}),c&&e.push({t:"مثال من الكتاب",c:"violet",leaves:[x(c.x,95)]});const l=d?i:i.slice(1);if(l.length&&e.length<5&&e.push({t:"من نص الدرس",c:"emerald",leaves:l.slice(0,3).map(b=>x(b.x,60))}),p.length&&e.length<5&&e.push({t:"أفكار الدرس",c:"violet",leaves:p.map(b=>x(b.h,40)).slice(0,4)}),h.length){const b=h.slice(0,3).map($=>x($[0],50)).filter(Boolean);b.length&&e.push({t:"أسئلة للمراجعة",c:"sky",leaves:b})}if((a.practice||[]).length&&e.push({t:"كويز الدرس",c:"rose",leaves:[a.practice.length+" أسئلة تفاعلية","بتصحيح وتفسير فوري"]}),e.length<3&&i.length){const $=String(i[0].x).split(/[.؟!،]\s*/).map(k=>k.trim()).filter(k=>k.length>12).slice(0,4).map(k=>x(k,45));$.length>=2&&e.push({t:"المطلوب منك",c:"amber",leaves:$})}return e.length<3&&t.sim&&e.push({t:"تدريب تفاعلي",c:"rose",leaves:["افتح تبويب الورقة وحل خطوة بخطوة","النتيجة بتتحفظ مع تقدّمك"]}),{center:a.title,code:a.code,pages:a.pages,branches:e.filter(b=>b.leaves.length).slice(0,6)}}function tt(a){const t=a.template||"radial",s=DB.auth.current(),i=s&&(s.role==="admin"||a.subject&&a.subject.owner_id===s.id)?`<div class="tpl-row">
      <span class="hint" style="font-weight:700">شكل المخطط:</span>
      ${DIAGRAMS.TYPES.map(r=>`<button class="tpl-btn ${r.k===t?"on":""}" data-act="tpl" data-id="${a.id}" data-kind="${r.k}">${r.name}</button>`).join("")}
    </div>`:"",d=t==="radial"&&window.NB?window.NB.boardFor(a):"";return d?i+'<div class="card pad">'+d+"</div>":i+DIAGRAMS.render(t,Z(a))}function at(a,t){const s=a.content.infographics||[],e=window.NB&&window.NB.boardFor?window.NB.boardFor(a):"",i=e?`<div class="card pad" style="margin-bottom:14px">${e}</div>`:"";return s.length?i+s.map((d,r)=>`<div class="card pad" style="margin-bottom:14px">
      <div class="pill-row" style="justify-content:space-between">
        <div><div class="eyebrow">${n(d.unitLabel||"")}</div><h3 style="font-size:17px">${n(d.title||"")}</h3>
        <div class="hint">${n(d.subtitle||"")}</div></div>
        <button class="b-btn" data-act="open-comments" data-lesson="${a.id}" data-block="info:${r}" data-label="إنفوجرافيك: ${n(d.title||"")}">${f("comment",11)} علّق على الإنفوجرافيك</button>
      </div>
      <div class="info-grid" style="margin-top:12px">
        ${(d.cards||[]).map(o=>`<div class="icard">
          <div class="n">${n(o.n)}</div><h5>${n(o.h)}</h5><p>${y(o.b)}</p>
          <div style="margin-top:8px"><button class="b-btn" data-act="open-comments" data-lesson="${a.id}" data-block="info:${r}:${n(o.n)}" data-label="كارت ${n(o.n)}: ${n(o.h)}">${f("comment",11)}</button></div>
        </div>`).join("")}
      </div></div>`).join(""):i||'<div class="card pad empty">الإنفوجرافيك لسه ما اتعملش للدرس ده.</div>'}function et(a,t){const s=a.content.cards||[];return s.length?`<div class="card pad"><div class="pill-row" style="justify-content:space-between;margin-bottom:10px">
      <div><b>${s.length} كارت</b> <span class="hint">اضغط على الكارت يظهر الجواب</span></div>
      <button class="b-btn" data-act="open-comments" data-lesson="${a.id}" data-block="cards" data-label="الفلاش كاردز">${f("comment",11)} تعليقات</button></div>
      <div class="flash">${s.map(e=>`<div class="flip" data-act="flip"><div class="q">${n(e[0])}</div><div class="a">${y(e[1])}</div></div>`).join("")}</div></div>`:'<div class="card pad empty">مفيش فلاش كاردز للدرس ده.</div>'}function st(a){const t=a.practice||[];return`<div class="card pad">
      <div class="pill-row" style="justify-content:space-between;margin-bottom:10px">
        <div><b>ورقة عمل: ${n(a.title)}</b><div class="hint">${n(a.pages||"")} · ${t.length} سؤال</div></div>
        <button class="btn btn-sm" data-act="print">${f("print",12)} طباعة / PDF</button>
      </div>
      ${t.length?t.map((s,e)=>`<div style="border-bottom:1px solid var(--line);padding:10px 0">
        <div style="font-weight:700;font-size:13.5px">${e+1}. ${n(s.q)}</div>
        <div class="hint" style="margin-top:4px">${(s.o||[]).map((i,d)=>["أ","ب","ج","د"][d]+") "+n(i[0])).join("   ")}</div>
      </div>`).join(""):'<div class="empty">مفيش أسئلة على الدرس ده.</div>'}
      <div class="small-note" style="margin-top:10px">في النسخة النهائية: ورقة العمل تتولد PDF باسم الطالب وتتصحح تلقائيًا.</div>
    </div>`}function it(a){const t=a.practice||[];if(!t.length)return'<div class="card pad empty">مفيش كويز على الدرس ده لسه.</div>';let s=0,e=0;return t.forEach(i=>{const d=u.quiz[i.id];d&&(e++,d.pick===i.a&&s++)}),`<div class="card pad">
      <div class="pill-row" style="justify-content:space-between;margin-bottom:12px">
        <div><b>كويز الدرس</b><div class="hint">${t.length} أسئلة اختيار من متعدد</div></div>
        <span class="chip ${e===t.length?s===t.length?"green":"amber":"gray"}">${e?s+" / "+t.length:"لسه مبدءتش"}</span>
      </div>
      ${t.map(i=>{const d=u.quiz[i.id]||{};return`<div class="q"><div class="qq">${_mx(i.q)}</div>
          ${(i.o||[]).map((r,o)=>`<div class="opt ${d.checked?o===i.a?"ok":d.pick===o?"bad":"":d.pick===o?"sel":""}" data-act="opt" data-q="${i.id}" data-i="${o}"><span class="k">${["أ","ب","ج","د"][o]}</span><span>${_mx(r[0])}</span></div>`).join("")}
          ${d.checked?`<div class="exp">${d.pick===i.a?"صح. ":"غلط — الإجابة الصح: "+["أ","ب","ج","د"][i.a]+". "}${n(i.e||"")}</div>`:""}
        </div>`}).join("")}
    </div>`}var nt={"1.1":["ماهية المحاسبة والمبادئ والأسس","6:15"],"1.2":["المعادلة المحاسبية وهيكل المركز المالي","5:08"],"1.3":["قاعدة القيد المزدوج وقواعد التسجيل","5:17"],"1.4":["ميزان المراجعة واكتشاف الأخطاء","5:30"],"1.5":["من ميزان المراجعة إلى الحسابات الختامية","5:35"],"1.6":["طريقة الإجابة التحليلية: الحكم - التفسير - الدليل","6:25"],"1.7":["سؤال JRE للوحدة الأولى وتطبيق تحليل المعاملات","6:39"],"1.8":["ورقة عمل: ميزان مراجعة منشأة سلمى","6:49"],"2.1":["قاعدة القيد المزدوج وتحليل المعاملة","6:12"],"2.2":["منطق المدين والدائن وتصنيف الحسابات","5:55"],"2.3":["حسابات الأستاذ وترحيل المعاملات","5:48"],"2.4":["ميزان المراجعة وأخطاؤه","5:51"],"2.5":["سؤال JRE للوحدة الثانية وحالة شركة النور","5:56"]},dt={"2.1":1,"2.2":1,"2.3":1,"2.4":1,"2.5":1};function lt(a){return'<div class="video" style="margin-bottom:12px"><video controls preload="metadata" playsinline style="width:100%;border-radius:12px;background:#000;display:block"'+(dt[String(a.code)]?' poster="./videos/lesson-'+String(a.code).replace(".","-")+'.jpg"':"")+' data-local-video="'+n(String(a.code))+'|'+n((a.subject&&a.subject.slug)||"")+'"></video><div class="cap"><b>'+n(a.title||"فيديو الشرح")+"</b><span></span></div></div>"}function ot(a){const t=a.media||[],s=DB.auth.current().role==="admin"||a.subject.owner_id===DB.auth.current().id;return`<div class="card pad">
      <h3 style="margin-bottom:10px">فيديوهات الشرح</h3>
      ${lt(a)}
      ${t.filter(function(e){return !!e.youtube_id}).length?t.filter(function(e){return !!e.youtube_id}).map(e=>`
        <div class="video ${e.youtube_id?"":"empty"}" style="margin-bottom:12px">
          <div class="frame">
            <span class="tag chip">${n(e.part||"شرح")}</span>
            ${e.youtube_id?`<iframe src="https://www.youtube-nocookie.com/embed/${n(e.youtube_id)}" title="${n(e.title||"")}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe>`:`<div class="play" data-act="open-comments" data-lesson="${a.id}" data-block="video" data-label="فيديو الشرح">${f("film",18)}</div>`}
          </div>
          <div class="cap"><b style="color:#fff">${n(e.title||"فيديو الشرح")}</b><span>${n(e.duration||"")}</span>
          <span style="margin-inline-start:auto">${e.youtube_id?"يوتيوب غير مدرج":"مكان الفيديو — لسه فاضي"}</span></div>
        </div>`).join(""):""}
      <div class="pill-row" style="margin-top:12px"><button class="btn btn-sm" data-act="open-comments" data-lesson="${a.id}" data-block="video" data-label="فيديو الشرح">💬 تعليقات على الفيديو</button></div>
      ${s?`<div class="sep"></div>
        <details><summary style="cursor:pointer;font-weight:800;font-size:13px">إضافة / تعديل فيديو الدرس</summary>
        <form data-form="video" data-lesson="${a.id}" style="margin-top:10px">
          <div class="grid g2">
            <div class="field"><label>الجزء</label><select name="part">${M.map(e=>`<option>${e.k}</option>`).join("")}</select></div>
            <div class="field"><label>لينك الفيديو من يوتيوب</label><input name="youtube" placeholder="https://youtu.be/XXXXXXXXXXX" dir="ltr"></div>
          </div>
          <div class="field"><label>عنوان الفيديو</label><input name="title" placeholder="فيديو شرح: ..."></div>
          <button class="btn btn-primary btn-sm" type="submit">حفظ</button>
          <div class="hint" style="margin-top:6px">الفيديو يترفع على قناتك على يوتيوب (غير مدرج) واللينك بيتحط هنا — المشغّل جوه الدرس، ومفيش تكلفة استضافة عندنا.</div>
        </form></details>`:""}
    </div>`}function rt(a){return a.length?(DB.auth.current(),a.map(t=>`<div class="cmt ${t.deleted_at?"deleted":""}">
      <div class="ch">
        <span class="avatar ${t.author_role==="teacher"?"t":t.author_role==="admin"?"a":""}" style="width:22px;height:22px;font-size:10px">${n(I(t.author))}</span>
        <b>${n(t.author)}</b>
        <span class="chip ${B(t.author_role)}" style="font-size:10px;padding:1px 6px">${_(t.author_role)}</span>
        <span class="when">${w(t.created_at)}</span>
      </div>
      <p>${y(t.body)}</p>
      ${t.hidden?`<div class="warnbox" style="margin:6px 0;font-size:11.5px">مخفي ${t.hidden_by_name?"بواسطة "+n(t.hidden_by_name):""}${t.hidden_reason?" — "+n(t.hidden_reason):""}</div>`:""}
      <div class="acts">
        ${t.block_ref&&t.block_ref!=="general"?`<span class="anchor">${n(ct(t.block_ref))}</span>`:""}
        ${t.deleted_at?`<span class="hint">محذوف ${t.deleted_by_name?"بواسطة "+n(t.deleted_by_name):""} — البيانات محفوظة في السجل</span>`:""}
        ${t.can_hide?`<button class="b-btn" data-act="hide-comment" data-id="${t.id}">${f("shield",11)} إخفاء</button>`:""}
        ${t.can_unhide?`<button class="b-btn" data-act="unhide-comment" data-id="${t.id}">${f("undo",11)} إرجاع</button>`:""}
        ${t.can_delete?`<button class="b-btn" data-act="del-comment" data-id="${t.id}">${f("trash",11)} حذف</button>`:""}
        ${t.can_restore?`<button class="b-btn" data-act="restore-comment" data-id="${t.id}">${f("undo",11)} استرجاع</button>`:""}
      </div></div>`).join("")):'<div class="empty">مفيش تعليقات هنا لسه. كن أول واحد يعلّق.</div>'}function ct(a){return a.startsWith("b:")?"سطر "+(+a.slice(2)+1):a.startsWith("info:")?"إنفوجرافيك":a==="video"?"فيديو الشرح":a==="cards"?"فلاش كاردز":a}function pt(){document.querySelectorAll("video[data-local-video]").forEach(function(a){if(a.__h)return;a.__h=1;var t=a.getAttribute("data-local-video")||"",tp=t.split("|"),s=0;function e(o){var c=a.parentNode&&a.parentNode.querySelector(".cap span");c&&(c.textContent=o)}async function i(o){try{if(!DB.lessonVideos)throw new Error("no media");var c=await DB.lessonVideos.videoUrl(tp[0],tp[1]||"");a.src=c,a.muted=!1,a.volume=1,a.controls=!0,a.addEventListener("loadeddata",function(){if(a.parentNode&&!a.parentNode.querySelector(".sound-hint")&&!a.__playedOnce){var b=document.createElement("button");b.className="sound-hint";b.type="button";b.textContent="▶ اضغط للتشغيل بالصوت";b.style.cssText="position:absolute;top:10px;left:0;right:0;margin:auto;height:max-content;z-index:5;width:max-content;max-width:90%;padding:10px 16px;border-radius:999px;border:0;background:#0d9488;color:#fff;font:800 14px/1.2 system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 20px -8px #000";if(getComputedStyle(a.parentNode).position==="static")a.parentNode.style.position="relative";b.addEventListener("click",function(){a.muted=!1;a.volume=1;var pr=a.play();if(pr&&pr.catch)pr.catch(function(){});b.remove();});a.parentNode.appendChild(b);}},{once:!0}),a.addEventListener("playing",function(){a.__playedOnce=1;var h=a.parentNode&&a.parentNode.querySelector(".sound-hint");if(h)h.remove();}),o&&a.addEventListener("loadedmetadata",function(){try{a.currentTime=o.t,o.play&&a.play()}catch{}},{once:!0})}catch{a.__dead=1;if(a.parentNode&&a.parentNode.classList&&a.parentNode.classList.contains("video")){a.parentNode.innerHTML='<div style="padding:14px;border:1px solid var(--line);border-radius:12px;background:#f8fafc;font-size:13px;color:#475569">الفيديو لسه مش متاح للدرس ده</div>'}else{a.style.display="none"}}}a.addEventListener("loadedmetadata",function(){try{var du=a.duration;if(du&&isFinite(du)){var mi=Math.floor(du/60),se=Math.round(du%60);e(mi+":"+(se<10?"0":"")+se)}}catch(x){}});var d=0,r=!1;a.addEventListener("timeupdate",function(){a.currentTime>0&&(d=a.currentTime),r=!a.paused}),a.addEventListener("loadeddata",function(){s=0}),a.addEventListener("error",function(){s++<3?i({t:d,play:r}):e("تعذر تشغيل الفيديو، حدّث الصفحة")}),i()})}async function A(){pt();const a=Array.from(document.querySelectorAll("[data-comments]"));for(const t of a){const[s,e]=t.dataset.comments.split("|");try{t.innerHTML=rt(await DB.comments.list(s,e==="all"?null:e))}catch(i){t.innerHTML='<div class="empty">'+n(i.message)+"</div>"}}}function ut(a,t,s){return`<section class="cmt-inline" id="cmt-inline">
        <div class="dh"><div style="flex:1"><b>التعليقات</b><div class="hint">${n(s||"")}</div></div>
        <button class="btn btn-sm" data-act="close-drawer">× إغلاق</button></div>
        <div class="db" data-comments="${a}|${t}"></div>
        <div class="df"><form data-form="comment" data-lesson="${a}">
          <textarea name="body" placeholder="اكتب تعليقك…" required style="width:100%;min-height:64px;border:1px solid var(--line);border-radius:10px;padding:9px;font-family:inherit;font-size:13px;resize:vertical"></textarea>
          <button class="btn btn-primary btn-sm" type="submit" style="width:100%;margin-top:8px">إرسال التعليق</button>
          <div class="hint" style="margin-top:6px">التعليق بيتسجل باسمك ووقته، ومحدش يقدر يمسحه غيرك (أو الإدارة).</div>
        </form></div>
      </section>`}function bt(){const a=u.drawer;if(!a||document.getElementById("cmt-inline"))return;const t=a.block||"general",s=ut(a.lessonId,t,a.label);let e=null;try{const i=document.querySelectorAll('[data-act="open-comments"]');for(const d of i)if((d.dataset.block||"general")===t&&(e=d.closest(".block, .icard, .card, .pill-row"),e))break}catch{}if(e)e.insertAdjacentHTML("afterend",s);else{const i=document.getElementById("view");i&&i.insertAdjacentHTML("afterbegin",s)}try{A()}catch{}}function mt(a,t,s){return`<div class="card">
      <div class="pill-row" style="justify-content:space-between;padding:12px 14px;border-bottom:1px solid var(--line)">
        <b style="font-size:13px">${n(s)}</b>
        <button class="b-btn" data-act="open-comments" data-lesson="${a}" data-block="${t}" data-label="${n(s)}">${f("plus",11)} تعليق</button>
      </div>
      <div style="padding:12px 14px;max-height:520px;overflow:auto" data-comments="${a}|${t}"></div>
    </div>`}async function vt(a){if(a)return ht(a);if(DB.auth.current().role==="student")throw new Error("لوحة المعلم للمعلمين والإدارة بس.");const s=await DB.teacher.mySubjects(),e=await DB.uploads.mine();return`
      <div class="page-head">
        <div><div class="eyebrow">لوحة المعلم</div><h1 class="h1">موادي</h1>
        <div class="sub">ارفع ملفك باسم المادة اللي تحبها، وفريق المنصة بيحوّله وينشره — وتتابع الحالة من "طلباتي".</div></div>
      </div>
      <div class="grid g3" style="margin-bottom:16px">
        <div class="kpi"><b>${s.length}</b><span>مادة</span></div>
        <div class="kpi"><b>${s.reduce((i,d)=>i+d.lessons_count,0)}</b><span>درس</span></div>
        <div class="kpi"><b>${s.reduce((i,d)=>i+d.comments_count,0)}</b><span>تعليق من الطلبة</span></div>
      </div>
      <div class="grid g2">
        ${s.map(i=>`<div class="card pad">
          <div class="pill-row" style="justify-content:space-between">
            <span class="chip ${i.status==="published"?"green":i.status==="archived"?"red":"amber"}">${i.status==="published"?"منشورة":i.status==="archived"?"مؤرشفة":"مسودة"}</span>
            <span class="hint">${_arU(i.units_count)} · ${_arL(i.lessons_count)} · ${i.free_count} مجاني</span>
          </div>
          <h3 style="margin:10px 0 4px">${n(i.title)}</h3>
          <div class="sub">${n(i.grade||"")} ${n(i.term||"")}</div>
          <div class="pill-row" style="margin-top:12px">
            <a class="btn btn-primary btn-sm" href="#/teacher/${i.id}">إدارة المحتوى</a>
            ${i.status!=="published"?`<button class="btn btn-sm" data-act="publish" data-id="${i.id}" data-status="published">نشر</button>`:`<button class="btn btn-sm" data-act="publish" data-id="${i.id}" data-status="draft">إلغاء النشر</button>`}
          </div>
        </div>`).join("")}
      </div>
      <div class="card pad" style="margin-top:16px;border-color:var(--brand-100)">
        <h3 style="margin-bottom:6px">${f("plus",16)} ارفع مادة للتحويل والنشر</h3>
        <p class="sub">اختار الملف واسم المادة اللي تحب تظهر بيه. الفريق بيحوّله لتنسيق المنصة، يراجعه، وينشره — وتتابع الحالة من "طلباتي".</p>
        <form data-form="upload">           <div class="grid g3">             <div class="field"><label>اسم المادة</label><select name="title" required><option value="">اختار المادة</option>${s.map(x=>`<option value="${n(x.title)}">${n(x.title)}</option>`).join("")}<option value="__new">مادة جديدة</option></select><input name="title_new" placeholder="اسم المادة الجديدة" style="margin-top:8px"></div>             <div class="field"><label>الصف</label><select name="grade"><option value="">اختار الصف</option><option value="أولى ابتدائي">أولى ابتدائي</option><option value="تانية ابتدائي">تانية ابتدائي</option><option value="تالتة ابتدائي">تالتة ابتدائي</option><option value="رابعة ابتدائي">رابعة ابتدائي</option><option value="خامسة ابتدائي">خامسة ابتدائي</option><option value="سادسة ابتدائي">سادسة ابتدائي</option><option value="الأول الإعدادي">الأول الإعدادي</option><option value="الثاني الإعدادي">الثاني الإعدادي</option><option value="الثالث الإعدادي">الثالث الإعدادي</option><option value="الأول الثانوي">الأول الثانوي</option><option value="الثاني الثانوي">الثاني الثانوي</option><option value="الثالث الثانوي">الثالث الثانوي</option></select></div>             <div class="field"><label>الترم</label><select name="term"><option value="">اختار الترم</option><option value="الترم الأول">الترم الأول</option><option value="الترم الثاني">الترم الثاني</option></select></div></div>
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
        ${e.length?e.map(i=>`<div style="display:flex;gap:10px;align-items:center;border-bottom:1px solid var(--line);padding:9px 0">
          <div style="flex:1"><b>${n(i.title)}</b><div class="hint">${n(i.filename)} · ${w(i.created_at)}</div></div>
          <span class="chip ${z(i.status)}">${E(i.status)}</span>
          ${i.subject_id?`<a class="btn btn-sm" href="#/subject/${i.subject_id}">افتح المادة</a>`:""}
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
      </div>`}async function ht(a){const t=await DB.catalog.subject(a);if(!t.can_manage)throw new Error("المادة دي مش بتاعتك — مينفعش تعدل فيها.");const s=t.units.reduce((p,l)=>p+l.lessons.length,0),e=t.units.reduce((p,l)=>p.concat(l.lessons.map(b=>b.id)),[]),i=[];for(const p of e.slice(0,6))(await DB.comments.list(p,null)).forEach(b=>i.push(b));i.sort((p,l)=>new Date(l.created_at)-new Date(p.created_at)),i.splice(8);const d=await DB.moderation.list(t.id),r=await DB.codes.list(t.id),o=DB.auth.current().role==="admin"?await DB.admin.users():[],c=o.length?o:[{id:"u-student",name:"سارة محمد",role:"student"},{id:"u-student2",name:"يوسف علي",role:"student"}],h={};i.forEach(p=>{p.author_role==="student"&&(h[p.user_id]=!0)});const g=c.filter(p=>p.role==="student").sort((p,l)=>(h[l.id]?1:0)-(h[p.id]?1:0));return`
      <div class="page-head">
        <div><div class="eyebrow"><a href="#/teacher">لوحة المعلم</a> · إدارة المادة</div>
        <h1 class="h1">${n(t.title)}</h1>
        <div class="sub">${_arU(t.units.length)} · ${_arL(s)} · صاحبها: ${n(t.owner)}</div></div>
        <div class="spacer"></div>
        <div class="pill-row">
          <span class="chip ${t.status==="published"?"green":"amber"}">${t.status==="published"?"منشورة":"مسودة"}</span>
          ${t.status==="published"?`<button class="btn btn-sm" data-act="publish" data-id="${t.id}" data-status="draft">إلغاء النشر</button>`:`<button class="btn btn-primary btn-sm" data-act="publish" data-id="${t.id}" data-status="published">نشر المادة</button>`}
          <a class="btn btn-sm" href="#/subject/${t.id}">معاينة كطالب</a>
        </div>
      </div>
      <div class="grid g2">
        <div>
          ${t.units.map(p=>`<div class="unit">
            <div class="unit-head"><div class="unit-num">${p.n}</div>
              <div style="flex:1"><h4>${n(p.title)}</h4><div class="u-meta">${n(p.pages||"")} · ${p.lessons.length} دروس</div></div></div>
            <div class="unit-body">${p.lessons.map(l=>`<div class="lrow">
              <span class="code">${n(l.code)}</span>
              <div class="t">${n(l.title)}<div class="pg">${n(l.pages||"")} · ${(l.content.blocks||[]).length} فقرة · ${(l.content.cards||[]).length} كارت · ${(l.practice||[]).length} سؤال</div></div>
              <button class="b-btn" data-act="toggle-access" data-id="${l.id}" data-access="${l.access==="free"?"paid":"free"}" title="اضغط لتغيير النوع">${l.access==="free"?"مجاني":"مدفوع"}</button>
              <select data-act="tpl" data-id="${l.id}" style="font-size:11px;border-radius:8px;padding:4px 6px">
                ${DIAGRAMS.TYPES.map(b=>`<option value="${b.k}" ${(l.template||"radial")===b.k?"selected":""}>${b.short}</option>`).join("")}
              </select>
              <span class="chip ${l.status==="published"?"green":"gray"}" style="font-size:10px">${l.status==="published"?"منشور":"مسودة"}</span>
            </div>`).join("")||'<div class="empty">مفيش دروس في الوحدة دي.</div>'}</div>
          </div>`).join("")||'<div class="card pad empty">مفيش وحدات. ابدأ بإضافة وحدة.</div>'}
          <div class="card pad" style="margin-top:12px">
            <h3 style="margin-bottom:10px">إضافة وحدة</h3>
            <form data-form="unit" data-subject="${t.id}">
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
            <h3 style="margin-bottom:6px">${f("shield",16)} الإشراف على التعليقات</h3>
            <p class="sub">إخفاء تعليق مخالف، أو حظر طالب من التعليق على المادة دي. مفيش حذف نهائي — الإدارة تقدر ترجع أي إجراء.</p>
            <div class="sep"></div>
            <b style="font-size:13px">آخر التعليقات</b>
            <div style="margin-top:8px;max-height:260px;overflow:auto">
              ${i.length?i.map(p=>`<div class="cmt ${p.hidden?"deleted":""}">
                <div class="ch"><b>${n(p.author)}</b><span class="chip ${B(p.author_role)}" style="font-size:10px;padding:1px 6px">${_(p.author_role)}</span><span class="when">${w(p.created_at)}</span></div>
                <p>${y(p.body)}</p>
                <div class="acts">
                  ${p.hidden?`<span class="chip red" style="font-size:10px">مخفي</span><button class="b-btn" data-act="unhide-comment" data-id="${p.id}">${f("undo",11)} إرجاع</button>`:`<button class="b-btn" data-act="hide-comment" data-id="${p.id}">${f("shield",11)} إخفاء</button>`}
                  ${p.author_role==="student"?`<button class="b-btn" data-act="ban-now" data-id="${p.user_id}">حظر الطالب</button>`:""}
                </div></div>`).join(""):'<div class="empty">مفيش تعليقات على المادة دي.</div>'}
            </div>
            <div class="sep"></div>
            <b style="font-size:13px">المحظورون (${d.length})</b>
            ${d.length?d.map(p=>`<div style="display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:7px 0">
              <div style="flex:1"><b style="font-size:12.5px">${n(p.student)}</b><div class="hint">${n(p.reason)} · ${w(p.created_at)}</div></div>
              <button class="b-btn" data-act="unban" data-id="${p.id}">فك الحظر</button>
            </div>`).join(""):'<div class="hint" style="margin:6px 0">مفيش طلبة محظورين.</div>'}
            <form data-form="ban" data-subject="${t.id}" style="margin-top:10px">
              <div class="grid g2">
                <div class="field"><label>حظر طالب</label><select name="student">${g.map(p=>`<option value="${p.id}">${n(p.name)}</option>`).join("")}</select></div>
                <div class="field"><label>السبب</label><input name="reason" placeholder="مثال: إساءة أو كلام خارج الموضوع"></div>
              </div>
              <button class="btn btn-danger btn-sm" type="submit">حظر من التعليق على المادة</button>
            </form>
          </div>
          <div class="card pad">
            <h3 style="margin-bottom:6px">${f("spark",16)} استيراد محتوى من ملف</h3>
            <p class="sub">ارفع ملف (نص/Markdown/JSON) أو الصق المحتوى، والتحويل بيحصل جوه المنصة بدون أي خدمة مدفوعة، وتشوف معاينة قبل الحفظ.</p>
            <form data-form="import" data-subject="${t.id}">
              <div class="field"><label>الملف</label><input type="file" name="file" accept=".txt,.md,.markdown,.json"></div>
              <div class="field"><label>أو الصق المحتوى هنا</label><textarea name="text" placeholder="الوحدة 1: مدخل...&#10;الدرس 1.1: ...&#10;تعريف: ..."></textarea></div>
              <div class="field"><label>ضيف الدروس على وحدة</label>
                <select name="unit"><option value="new">وحدة جديدة (من الملف)</option>${t.units.map(p=>`<option value="${p.id}">${n(p.title)}</option>`).join("")}</select>
              </div>
              <button class="btn btn-primary btn-sm" type="submit" style="width:100%">حوّل وعاين</button>
            </form>
            <div class="small-note" style="margin-top:10px">التنسيق المطلوب: <b>الوحدة 1:</b> ثم <b>الدرس 1.1:</b> ثم فقرات، و«تعريف:» و«ملاحظة:» و«- » للنقاط، و«س: / ج:» للكروت، و«كويز:» للأسئلة.</div>
          </div>
          ${gt(t,r)}
          ${u.preview?$t():""}
        </div>
      </div>`}function ft(a){const t=a.max_uses||1,s=(a.used_count||0)>=t,e=a.expires_at&&new Date(a.expires_at).getTime()<Date.now();return s?["خلص","red"]:e?["منتهي","amber"]:["شغال","green"]}function gt(a,t){return`<div class="card pad" id="codes" style="margin-top:14px;border-color:var(--brand-100)">
      <div class="pill-row" style="justify-content:space-between">
        <h3 style="margin:0">${f("spark",16)} أكواد التفعيل</h3>
        <span class="chip">${t.length} كود</span>
      </div>
      <p class="sub" style="margin:6px 0 10px">الكود بيفتح باقي دروس المادة للطالب لمدة الأيام اللي تحددها، وبيتقفل بعد عدد الاستخدامات.</p>
      <form data-form="gen-code" data-subject="${a.id}">
        <div class="grid g3">
          <div class="field"><label>عدد الأيام</label><input name="days" type="number" min="1" value="30" required></div>
          <div class="field"><label>عدد الاستخدامات</label><input name="maxUses" type="number" min="1" value="5" required></div>
          <div class="field"><label>ينتهي في (اختياري)</label><input name="expires" type="date"></div>
        </div>
        <button class="btn btn-primary btn-sm" type="submit">إنشاء كود</button>
      </form>
      <div class="sep"></div>
      ${t.length?`<div class="tbl-wrap"><table class="data">
        <thead><tr><th>الكود</th><th>الأيام</th><th>الاستخدامات</th><th>الانتهاء</th><th>الإنشاء</th><th>الحالة</th><th></th></tr></thead>
        <tbody>${t.map(s=>{const e=ft(s);return`<tr>
            <td class="mono" style="font-size:12.5px;letter-spacing:.5px">${n(s.code)}</td>
            <td>${s.days}</td>
            <td>${s.used_count||0} / ${s.max_uses||1}</td>
            <td class="hint">${s.expires_at?w(s.expires_at):"من غير انتهاء"}</td>
            <td class="hint">${w(s.created_at)}</td>
            <td><span class="chip ${e[1]}">${e[0]}</span></td>
            <td><button class="b-btn" data-act="copy-code" data-code="${n(s.code)}">نسخ</button></td>
          </tr>`}).join("")}</tbody></table></div>`:'<div class="empty">مفيش أكواد لسه — اعمل أول كود من الفورم فوق.</div>'}
    </div>`}function $t(){const a=u.preview,t=a.units[0]||{lessons:[]},s=t.lessons[0]||{blocks:[]};return`<div class="card pad" style="margin-top:12px;border-color:var(--brand-100)">
      <div class="pill-row" style="justify-content:space-between"><b>معاينة قبل الحفظ</b><span class="chip green">${_arU(a.stats.units)} · ${_arL(a.stats.lessons)}</span></div>
      ${a.warnings.length?`<div class="warnbox" style="margin-top:8px">${a.warnings.map(n).join("<br>")}</div>`:'<div class="okbox" style="margin-top:8px">الملف اتفهم كامل، مفيش تحذيرات.</div>'}
      <div class="imp-preview" style="margin-top:10px">
        <div class="eyebrow">${n(t.title||"")}</div>
        <b>${n(s.title||"")}</b>
        <div style="margin-top:6px;font-size:13px">
          ${(s.blocks||[]).slice(0,3).map(e=>e.t==="def"?`<div class="def">${y(e.x)}</div>`:e.t==="ul"?`<ul class="ul">${(e.x||[]).map(i=>`<li>${y(i)}</li>`).join("")}</ul>`:`<p>${y(e.x)}</p>`).join("")}
        </div>
      </div>
      <form data-form="import-save" style="margin-top:10px">
        <button class="btn btn-primary btn-sm" type="submit">حفظ ${a.stats.lessons} درس في المادة</button>
      </form>
    </div>`}function yt(){const a=u.preview,t=a.units.reduce((s,e)=>s+e.lessons.length,0);return`<div class="imp-preview" style="margin-top:12px">
      <div class="pill-row" style="justify-content:space-between">
        <b>${n(a.title)}</b><span class="chip green">${_arU(a.units.length)} · ${_arL(t)}</span>
      </div>
      ${a.warnings.length?`<div class="warnbox" style="margin-top:8px">${a.warnings.map(n).join("<br>")}</div>`:'<div class="okbox" style="margin-top:8px">الملف اتفهم كامل.</div>'}
      <div style="margin-top:8px;font-size:12.5px">${a.units.map(s=>`<div style="border-bottom:1px solid var(--line);padding:5px 0"><b>${n(s.title)}</b> — ${s.lessons.map(e=>n(e.title)).join(" · ")}</div>`).join("")}</div>
      <form data-form="admin-import-save" style="margin-top:10px">
        <button class="btn btn-primary btn-sm" type="submit">إنشاء المادة كمسودة (${t} درس)</button>
        <span class="hint" style="margin-inline-start:8px">بعد الإنشاء تفتح صفحة المادة وتراجعها وتنشرها.</span>
      </form>
    </div>`}async function wt(){const a=DB.auth.current();if(a.role!=="admin")throw new Error("لوحة المالك للإدارة بس.");const t=await DB.admin.stats(),s=await DB.catalog.subjects(),e=await DB.admin.codes(),i=await DB.uploads.list(),d=await DB.admin.audit(60),r=await DB.admin.users(),o=await DB.moderation.queue(),c=u.ownerTab||"overview",g=`<div class="tabs">${[["overview","نظرة عامة"],["subjects","المواد"],["users","المستخدمون"],["comments","التعليقات والمراجعة"],["codes","أكواد التفعيل"],["requests","طلبات المعلمين"],["audit","سجل التدقيق"]].map(([l,b])=>`<button class="tab ${c===l?"active":""}" data-act="owner-tab" data-tab="${l}">${b}${l==="comments"&&o.hidden.length?" · "+o.hidden.length:""}${l==="requests"&&i.filter($=>$.status!=="published").length?" · "+i.filter($=>$.status!=="published").length:""}</button>`).join("")}</div>`;let p="";return c==="overview"?p=`
        <div class="grid g3" style="margin-bottom:16px">
          <div class="kpi"><b>${t.students}</b><span>طالب</span></div>
          <div class="kpi"><b>${t.teachers}</b><span>معلم</span></div>
          <div class="kpi"><b>${t.subjects}</b><span>مادة</span></div>
          <div class="kpi"><b>${t.lessons}</b><span>درس</span></div>
          <div class="kpi"><b>${t.comments}</b><span>تعليق ظاهر</span></div>
          <div class="kpi"><b class="${t.denied?"result-denied":""}">${t.denied}</b><span>محاولة مرفوضة</span></div>
        </div>
        <div class="grid g2">
          <div class="card pad">
            <h3 style="margin-bottom:8px">محتاج نظرة</h3>
            <div style="display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:8px 0"><div style="flex:1">تعليقات مخفية</div><span class="chip ${o.hidden.length?"amber":"gray"}">${o.hidden.length}</span></div>
            <div style="display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:8px 0"><div style="flex:1">طلبات معلمين مفتوحة</div><span class="chip ${i.filter(l=>l.status!=="published").length?"amber":"gray"}">${i.filter(l=>l.status!=="published").length}</span></div>
            <div style="display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:8px 0"><div style="flex:1">طلبة محظورين</div><span class="chip ${o.bans.length?"red":"gray"}">${o.bans.length}</span></div>
            <div style="display:flex;gap:8px;align-items:center;padding:8px 0"><div style="flex:1">محاولات مرفوضة</div><span class="chip ${t.denied?"red":"gray"}">${t.denied}</span></div>
          </div>
          <div class="card pad">
            <h3 style="margin-bottom:8px">آخر الحركات</h3>
            ${d.slice(0,6).map(l=>`<div style="display:flex;gap:8px;border-bottom:1px solid var(--line);padding:6px 0;font-size:12px">
              <span class="hint">${w(l.at)}</span><b>${n(l.actor_name)}</b><span style="flex:1">${n(l.action)}</span>
              <span class="${l.result==="denied"?"result-denied":"result-ok"}">${l.result==="denied"?"مرفوض":"تم"}</span></div>`).join("")}
          </div>
        </div>`:c==="subjects"?p=`<div class="card pad">
        <h3 style="margin-bottom:10px">المواد</h3>
        <div class="tbl-wrap"><table class="data">
          <thead><tr><th>المادة</th><th>المعلم</th><th>دروس</th><th>الحالة</th><th>إجراءات</th></tr></thead>
          <tbody>${s.map(l=>`<tr>
            <td><b>${n(l.title)}</b><div class="hint">${n(l.grade||"")}</div></td>
            <td>${n(l.owner)}</td><td>${l.lessons_count}</td>
            <td><span class="chip ${l.status==="published"?"green":"amber"}">${l.status==="published"?"منشورة":"مسودة"}</span></td>
            <td class="pill-row">
              <a class="b-btn" href="#/teacher/${l.id}">إدارة</a>
              ${l.status==="published"?`<button class="b-btn" data-act="publish" data-id="${l.id}" data-status="draft">إلغاء النشر</button>`:`<button class="b-btn" data-act="publish" data-id="${l.id}" data-status="published">نشر</button>`}
              <button class="b-btn" data-act="archive" data-id="${l.id}">أرشفة</button>
            </td></tr>`).join("")}</tbody>
        </table></div>
        <div class="hint" style="margin-top:8px">مفيش زرار "حذف" في المنصة كلها — أرشفة بس، والبيانات تفضل في السجل.</div>
      </div>`:c==="users"?p=`<div class="card pad">
        <h3 style="margin-bottom:10px">المستخدمون (${r.length})</h3>
        <div class="tbl-wrap"><table class="data">
          <thead><tr><th>الاسم</th><th>النوع</th><th>الدخول</th><th>تعليقات</th><th>اشتراك</th><th>حظر</th><th>الحالة</th><th></th></tr></thead>
          <tbody>${r.map(l=>`<tr>
            <td><b>${n(l.name)}</b></td>
            <td><span class="chip ${B(l.role)}">${_(l.role)}</span></td>
            <td class="hint" dir="ltr">${n(l.email||l.phone||"")}</td>
            <td>${l.comments}</td><td>${l.subs}</td><td>${l.bans}</td>
            <td><span class="chip ${l.status==="active"?"green":"red"}">${l.status==="active"?"نشط":"موقوف"}</span></td>
            <td>${l.id===a.id?"":`<button class="b-btn" data-act="suspend-user" data-id="${l.id}" data-status="${l.status==="active"?"suspended":"active"}">${l.status==="active"?"إيقاف":"تنشيط"}</button>`}</td>
          </tr>`).join("")}</tbody>
        </table></div>
      </div>`:c==="comments"?p=`<div class="grid g2">
        <div class="card pad">
          <h3 style="margin-bottom:8px">مخفي — محتاج مراجعة (${o.hidden.length})</h3>
          ${o.hidden.length?o.hidden.map(l=>`<div class="cmt deleted">
            <div class="ch"><b>${n(l.author)}</b><span class="when">${w(l.created_at)}</span></div>
            <p>${y(l.body)}</p>
            <div class="acts"><span class="anchor">${n(l.code||"")} · ${n(l.lesson||"")}</span>
            <span class="hint">أخفاه ${n(l.by_name)}</span>
            <button class="b-btn" data-act="unhide-comment" data-id="${l.id}">إرجاع</button></div>
          </div>`).join(""):'<div class="empty">مفيش تعليقات مخفية.</div>'}
        </div>
        <div class="card pad">
          <h3 style="margin-bottom:8px">آخر التعليقات الظاهرة</h3>
          ${o.latest.map(l=>`<div class="cmt">
            <div class="ch"><b>${n(l.author)}</b><span class="when">${w(l.created_at)}</span></div>
            <p>${y(l.body)}</p>
            <div class="acts"><span class="anchor">${n(l.code||"")} · ${n(l.lesson||"")}</span>
            <button class="b-btn" data-act="hide-comment" data-id="${l.id}">إخفاء</button></div>
          </div>`).join("")||'<div class="empty">مفيش تعليقات.</div>'}
        </div>
      </div>
      <div class="card pad" style="margin-top:14px">
        <h3 style="margin-bottom:8px">طلبة محظورين (${o.bans.length})</h3>
        ${o.bans.length?`<div class="tbl-wrap"><table class="data"><thead><tr><th>الطالب</th><th>المادة</th><th>السبب</th><th>مين</th><th></th></tr></thead>
          <tbody>${o.bans.map(l=>`<tr><td><b>${n(l.student)}</b></td><td>${n(l.subject||"")}</td><td>${n(l.reason)}</td><td class="hint">${n(l.by_name)} · ${w(l.created_at)}</td>
          <td><button class="b-btn" data-act="unban" data-id="${l.id}">فك الحظر</button></td></tr>`).join("")}</tbody></table></div>`:'<div class="empty">مفيش حظر نشط.</div>'}
      </div>`:c==="codes"?p=`<div class="grid g2">
        <div class="card pad">
          <h3 style="margin-bottom:10px">توليد أكواد</h3>
          <form data-form="codes">
            <div class="grid g2">
              <div class="field"><label>المادة</label><select name="subject">${s.map(l=>`<option value="${l.id}">${n(l.title)}</option>`).join("")}</select></div>
              <div class="field"><label>عدد الأيام</label><input name="days" type="number" value="30" min="1"></div>
              <div class="field"><label>عدد الأكواد</label><input name="count" type="number" value="3" min="1" max="50"></div>
              <div class="field"><label>مرات الاستخدام لكل كود</label><input name="maxUses" type="number" value="1" min="1" max="100"></div>
            </div>
            <button class="btn btn-primary btn-sm" type="submit">توليد</button>
          </form>
        </div>
        <div class="card pad">
          <h3 style="margin-bottom:10px">الأكواد (${e.length})</h3>
          <div style="max-height:420px;overflow:auto">${e.map(l=>`<div style="display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:7px 0">
            <b class="mono" style="font-size:12px">${n(l.code)}</b>
            <span class="hint">${l.days} يوم · ${l.used_by.length}/${l.max_uses}</span>
            <span class="chip ${l.used_by.length>=l.max_uses?"red":"green"}" style="margin-inline-start:auto;font-size:10px">${l.used_by.length>=l.max_uses?"مستنفد":"متاح"}</span>
          </div>`).join("")||'<div class="empty">مفيش أكواد.</div>'}</div>
        </div>
      </div>`:c==="requests"?p=`<div class="card pad">
        <h3 style="margin-bottom:10px">طلبات المعلمين</h3>
        ${i.length?`<div class="tbl-wrap"><table class="data">
          <thead><tr><th>المادة</th><th>المعلم</th><th>الملف</th><th>الحالة</th><th>إجراءات</th></tr></thead>
          <tbody>${i.map(l=>`<tr>
            <td><b>${n(l.title)}</b><div class="hint">${n(l.grade||"")} ${n(l.term||"")}</div></td>
            <td>${n(l.teacher)}</td>
            <td class="hint">${n(l.filename)}<div>${w(l.created_at)}</div></td>
            <td><span class="chip ${z(l.status)}">${E(l.status)}</span></td>
            <td class="pill-row">
              ${l.status==="submitted"?`<button class="b-btn" data-act="upload-review" data-id="${l.id}">بدء المراجعة</button>`:""}
              ${l.status!=="published"?`<button class="b-btn" data-act="upload-publish" data-id="${l.id}">حوّل وانشر</button>`:""}
              ${l.status!=="published"&&l.status!=="rejected"?`<button class="b-btn" data-act="upload-reject" data-id="${l.id}">رفض</button>`:""}
              ${l.subject_id?`<a class="b-btn" href="#/subject/${l.subject_id}">المادة</a>`:""}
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
        ${u.preview&&u.preview.title?yt():""}
      </div>`:p=`<div class="card pad">
        <h3 style="margin-bottom:10px">سجل التدقيق (${d.length})</h3>
        <div class="tbl-wrap" style="max-height:600px"><table class="data">
          <thead><tr><th>الوقت</th><th>مين</th><th>العملية</th><th>التفاصيل</th><th>النتيجة</th></tr></thead>
          <tbody>${d.map(l=>`<tr>
            <td class="hint">${w(l.at)}</td><td>${n(l.actor_name)}</td>
            <td class="mono" style="font-size:11.5px">${n(l.action)}</td>
            <td class="hint">${n(l.detail||"")}</td>
            <td class="${l.result==="denied"?"result-denied":"result-ok"}">${l.result==="denied"?"مرفوض":"تم"}</td>
          </tr>`).join("")}</tbody>
        </table></div>
        <div class="hint" style="margin-top:8px">السجل append-only: محدش يقدر يعدله أو يمسح منه — حتى الإدارة.</div>
      </div>`,`
      <div class="page-head"><div><div class="eyebrow">لوحة المالك</div><h1 class="h1">كل حاجة في مكان واحد</h1>
      <div class="sub">المواد، المستخدمون، التعليقات والمراجعة، الأكواد، طلبات المعلمين، والسجل.</div></div></div>
      ${g}${p}`}window.__boot=async()=>{await DB.ready(),__LOC.hash||(__LOC.hash=DB.auth.current()?"#/home":"#/welcome"),await v()}})();
