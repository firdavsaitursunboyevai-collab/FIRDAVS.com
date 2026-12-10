var MY_TELEGRAM_USERNAME = "Fss_rikxxxxxxxxxxxxxxxxxxxxxxxxx";

const engData=[
{t:"Grammar • 1",h:"To Be fe'li",d:"Hozirgi zamon shakllari (am, is, are).",f:"I am | He/She/It is | We/You/They are",full:"Ingliz tilida 'to be' fe'li gapda asosiy fe'l bo'lmaganda ishlatiladi. I bilan 'am', birlikda 'is', ko'plikda 'are' keladi.",ex:["I am a student. — Men o'quvchiman.","She is very smart. — U juda aqlli.","They are ready. — Ular tayyor."]},
{t:"Tenses • 2",h:"Present Simple & Continuous",d:"Doimiy va hozirgi davomiy zamon.",f:"V1(s/es)  |  am/is/are + V-ing",full:"Present Simple har kuni takrorlanadigan odatlar uchun, Present Continuous esa ayni damda sodir bo'layotgan harakatlar uchun ishlatiladi.",ex:["He works every day. — U har kuni ishlaydi.","Look! It is raining now. — Qarang! Hozir yomg'ir yog'yapti."]},
{t:"Tenses • 3",h:"Past Simple & Continuous",d:"O'tgan tugallangan va davomiy zamon.",f:"V2 (-ed)  |  was/were + V-ing",full:"Past Simple o'tgan zamonda tugallangan harakatni, Past Continuous esa o'tmishda ma'lum paytda davom etgan harakatni bildiradi.",ex:["I visited Samarkand yesterday. — Kecha Samarqandga bordim.","She was reading at 5 PM. — U soat 5 da o'qiyotgan edi."]},
{t:"Tenses • 4",h:"Present & Past Perfect",d:"Natijasi bog'liq o'tgan zamon.",f:"have/has + V3  |  had + V3",full:"Present Perfect natijasi hozir ko'rinib turgan harakatlarni ifodalaydi.",ex:["I have already finished. — Men tugatib bo'ldim.","She has never been to London. — U Londonda bo'lmagan."]},
{t:"Tenses • 5",h:"Future (Will vs Going to)",d:"Kelajak rejalari va qarorlar.",f:"will + V1  |  am/is/are going to + V1",full:"'Will' tezkor qarorlar uchun, 'be going to' esa oldindan rejalashtirilgan maqsadlar uchun qo'llaniladi.",ex:["I think it will rain. — Menimcha yomg'ir yog'adi.","I am going to study math. — Matematika o'qimoqchiman."]},
{t:"Grammar • 6",h:"Modal Fe'llar",d:"Qobiliyat, majburiyat, maslahat.",f:"Can, Must, Should, May + V1",full:"Modal fe'llardan keyin asosiy fe'l 'to' siz (V1) keladi.",ex:["You must wear a seatbelt. — Kamar taqishingiz shart.","You should practice daily. — Har kuni mashq qilishingiz kerak."]},
{t:"Grammar • 7",h:"Passive Voice (Majhul nisbat)",d:"Obyektga urg'u berilganda.",f:"To be + V3 (is written, was built)",full:"Harakatni kim bajargani noma'lum bo'lsa yoki harakat muhimroq bo'lsa Passive Voice ishlatiladi.",ex:["This book was written by Navoi. — Kitob Navoiy tomonidan yozilgan.","English is spoken everywhere. — Ingliz tili hamma joyda gaplashiladi."]},
{t:"Grammar • 8",h:"Conditionals (If gaplar)",d:"Shart ergash gaplar formulasi.",f:"If + Present Simple, will + V1",full:"1-tur shart ergash gaplar kelajakda amalga oshishi mumkin bo'lgan real shartlarni bildiradi.",ex:["If you study hard, you will pass. — Qattiq o'qisangiz, o'tasiz."]},
{t:"Grammar • 9",h:"Articles & Prepositions",d:"Artikllar va vaqt/joy predloglari.",f:"In (oy/yil), On (kun), At (soat)",full:"Vaqt predloglari: In (yil, oy), On (kun), At (soat).",ex:["I wake up at 7 o'clock.","My birthday is on Monday."]},
{t:"Vocab • 10",h:"Math English (SAT)",d:"Matematik atamalar ingliz tilida.",f:"Fraction (Kasr), Equation (Tenglama), Triangle (Uchburchak)",full:"Xalqaro imtihonlar uchun eng muhim matematik terminlar lug'ati.",ex:["Addition (+) — Qo'shish | Subtraction (-) — Ayirish","Multiplication (×) — Ko'paytirish | Division (÷) — Bo'lish"]}
];

const mathData=[
{t:"Arifmetika • 1",h:"EKUB va EKUK",d:"Bo'linish belgilari va karralilar.",f:"EKUB(a,b) × EKUK(a,b) = a × b",full:"EKUB — eng katta umumiy bo'luvchi. EKUK — eng kichik umumiy karrali.",ex:["EKUB(12, 18) = 6","EKUK(12, 18) = 36"]},
{t:"Kasrlar • 2",h:"Oddiy va O'nli kasrlar",d:"Kasrlarni qo'shish va bo'lish.",f:"a/b + c/d = (ad+bc)/bd",full:"Kasrlarni qo'shish uchun umumiy maxraj topiladi.",ex:["3/4 + 2/5 = 23/20 = 1.15"]},
{t:"Foiz • 3",h:"Foiz va Proporsiya",d:"Proporsiyaning asosiy xossasi.",f:"a:b = c:d  ⟹  ad = bc",full:"Proporsiyada chetki hadlar ko'paytmasi o'rta hadlar ko'paytmasiga teng.",ex:["200 ning 35% i = 70"]},
{t:"Algebra • 4",h:"Qisqa ko'paytirish",d:"Asosiy algebraik formulalar.",f:"(a±b)² = a²±2ab+b² | a²-b² = (a-b)(a+b)",full:"Algebraik ifodalarni soddalashtirish formulalari.",ex:["101² - 99² = 2 × 200 = 400"]},
{t:"Algebra • 5",h:"Daraja va Ildiz",d:"Daraja va kvadrat ildiz xossalari.",f:"aⁿ·aᵐ = aⁿ⁺ᵐ | √(ab) = √a·√b",full:"Asoslari bir xil darajalarni ko'paytirganda ko'rsatkichlar qo'shiladi.",ex:["2⁵ × 2³ = 2⁸ = 256"]},
{t:"Tenglama • 6",h:"Kvadrat tenglama",d:"Diskriminant va Viyet teoremasi.",f:"D = b²-4ac | x₁,₂ = (-b±√D)/2a",full:"ax² + bx + c = 0 tenglamani yechish formulasi.",ex:["x² - 5x + 6 = 0  ⟹  x₁ = 3, x₂ = 2"]},
{t:"Progressiya • 7",h:"Arifmetik & Geometrik",d:"n-hadni topish formulalari.",f:"aₙ = a₁+d(n-1) | bₙ = b₁·qⁿ⁻¹",full:"Sonli ketma-ketlik formulalari.",ex:["a₁ = 3, d = 4  ⟹  a₅ = 19"]},
{t:"Funksiya • 8",h:"Logarifm asoslari",d:"Logarifmning asosiy ayniyatlari.",f:"logₐ(xy) = logₐx + logₐy",full:"Logarifm xossalari.",ex:["log₂(32) = 5"]},
{t:"Geometriya • 9",h:"Uchburchak va Doira",d:"Pifagor teoremasi va yuzalar.",f:"a²+b² = c² | S(doira) = πR²",full:"To'g'ri burchakli uchburchak va aylana formulalari.",ex:["Katetlar 6 va 8 bo'lsa: c = 10"]},
{t:"Trigonometriya • 10",h:"Asosiy ayniyatlar",d:"Sinus, kosinus va tangens.",f:"sin²α + cos²α = 1 | tgα = sinα/cosα",full:"Asosiy trigonometrik ayniyatlar.",ex:["sin(30°) = 1/2 | cos(60°) = 1/2"]}
];
let curQ=[];

function buyPlusModal() {
    const curUser = JSON.parse(localStorage.getItem("edu_current_user") || '{"name":"O\'quvchi","login":"guest"}');
    const text = encodeURIComponent(`Assalomu alaykum! Men EduMaster PRO saytida 💎 PLUS tarifini sotib olmoqchiman.\n👤 Ismim: ${curUser.name}\n🔑 Loginim: ${curUser.login}`);
   window.open("https://t.me" + "/" + MY_TELEGRAM_USERNAME + "?text=" + text, "_blank");


}

function openTab(id){
    document.querySelectorAll('.tab').forEach(el=>el.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    document.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('active',b.getAttribute('data-t')===id));
    if(id==='results'||id==='home')loadStats();
    if(id==='admin')loadAdminPanel();
    if(id==='plus')loadLeaderboard();
        if(id==='plus')loadLeaderboard();
    if(id==='vocab')loadVocabTab();
    if(id==='cert')loadCertTab();
    window.scrollTo(0,0);

  
}

function render(){
    document.getElementById('list-eng').innerHTML=engData.map((x,idx)=>`<div class="card item" data-s="${(x.h+x.d+x.f).toLowerCase()}"><div><span class="tag">${x.t}</span><h3>${x.h}</h3><p style="color:#475569;font-size:14px">${x.d}</p><div class="formula">${x.f}</div></div><button class="btn btn-outline" onclick="openLesson('english',${idx})">📖 Mavzuga kirish →</button></div>`).join('');
    document.getElementById('list-math').innerHTML=mathData.map((x,idx)=>`<div class="card item" data-s="${(x.h+x.d+x.f).toLowerCase()}"><div><span class="tag">${x.t}</span><h3>${x.h}</h3><p style="color:#475569;font-size:14px">${x.d}</p><div class="formula">${x.f}</div></div><button class="btn btn-outline" onclick="openLesson('math',${idx})">📖 Mavzuga kirish →</button></div>`).join('');
}

function openLesson(type,idx){
    const data=type==='english'?engData[idx]:mathData[idx];
    const backTab=type==='english'?'english':'math';
    document.getElementById('lesson-detail-content').innerHTML=`<button class="btn btn-gray" style="margin-bottom:16px" onclick="openTab('${backTab}')">← Ortga qaytish</button><div class="lesson-view"><span class="tag">${data.t}</span><h1 style="font-size:24px;margin-bottom:12px">${data.h}</h1><p style="font-size:16px;color:#334155;margin-bottom:16px">${data.full}</p><div class="formula" style="font-size:15px;padding:14px;margin-bottom:20px">${data.f}</div>${data.ex.map(e=>`<div class="example-box"><b>•</b> ${e}</div>`).join('')}<button class="btn btn-primary" style="margin-top:20px" onclick="openTab('quiz');document.getElementById('q-cat').value='${type}';startQuiz()">⚡ Shu fandan test ishlash</button></div>`;
    openTab('lesson-detail');
}

function filter(type){
    const v=document.getElementById('s-'+type).value.toLowerCase();
    document.querySelectorAll('#list-'+type+' .item').forEach(c=>c.style.display=c.getAttribute('data-s').includes(v)?'block':'none');
}

function shuffle(arr){
    let a=[...arr];
    for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
    return a;
}

function startQuiz(){
    const curUser = JSON.parse(localStorage.getItem("edu_current_user") || '{}');
    const cat = document.getElementById('q-cat').value;
    const num = parseInt(document.getElementById('q-num').value);

    if (num >= 50 && !curUser.isPlus) {
        if (confirm("🔒 50 va 100 talik katta imtihon testlari faqat 💎 PLUS tarifida ochiq!\n\nPLUS olish uchun Telegramga o'tasizmi?")) {
            buyPlusModal();
        }
        return;
    }

    let pool=cat==='all'?qBank:qBank.filter(x=>x.c===cat);
    curQ=shuffle(pool).slice(0,Math.min(num,pool.length)).map(q=>{
        let correct=q.o[q.a];
        let opts=shuffle(q.o);
        return{q:q.q,c:q.c,opts:opts,ans:opts.indexOf(correct)};
    });
    document.getElementById('q-setup').classList.add('hidden');
    document.getElementById('q-res').classList.add('hidden');
    document.getElementById('q-box').classList.remove('hidden');
    document.getElementById('q-items').innerHTML=curQ.map((item,i)=>`<div class="card" style="margin-bottom:14px"><span class="tag">${item.c==='english'?'🇬🇧 English':'📐 Math'} • ${i+1}-savol</span><h4>${item.q}</h4>${item.opts.map((o,oi)=>`<label class="opt"><input type="radio" name="q${i}" value="${oi}"> ${o}</label>`).join('')}</div>`).join('');
}

function cancelQuiz(){
    document.getElementById('q-box').classList.add('hidden');
    document.getElementById('q-setup').classList.remove('hidden');
}

async function finishQuiz(){
    let score=0,review='';
    curQ.forEach((item,i)=>{
        let sel=document.querySelector(`input[name="q${i}"]:checked`);
        let val=sel?parseInt(sel.value):-1;
        let ok=val===item.ans;
        if(ok)score++;
        review+=`<div class="card" style="margin-bottom:10px;border-left:5px solid ${ok?'#10b981':'#ef4444'}"><b>${i+1}. ${item.q}</b><p style="font-size:14px;margin-top:4px">Sizning javob: <b>${val>-1?item.opts[val]:'Belgilanmagan'}</b> ${ok?'✅':'❌'}</p>${!ok?`<p style="color:#10b981;font-size:14px">To'g'ri javob: <b>${item.opts[item.ans]}</b></p>`:''}</div>`;
    });
    let pct=Math.round((score/curQ.length)*100);
    let catSelect=document.getElementById('q-cat');
    let catName=catSelect.options[catSelect.selectedIndex].text;
    const curUser=JSON.parse(localStorage.getItem("edu_current_user")||'{"name":"O\'quvchi","login":"guest"}');

    const record={name:curUser.name,login:curUser.login,cat:catName,score:`${score}/${curQ.length}`,pct:pct,correct_count:score,date:new Date().toLocaleString("uz-UZ",{dateStyle:"short",timeStyle:"short"})};
    try{await sbFetch("results","POST",record);}catch(e){alert("Baza xatosi: "+e.message);}

    document.getElementById('q-box').classList.add('hidden');
    const resDiv=document.getElementById('q-res');
    resDiv.classList.remove('hidden');

    const certBtn = (curUser.isPlus && pct >= 80)
        ? `<button class="btn" style="background:#f59e0b;color:#fff" onclick="downloadCert('${curUser.name}', '${catName}', ${pct})">🎓 Sertifikatni yuklash</button>`
        : '';

    resDiv.innerHTML=`<div class="card" style="text-align:center;margin-bottom:18px"><h2>🎉 Natija: ${score} / ${curQ.length} (${pct}%)</h2><p style="color:#64748b;margin:8px 0 16px">Natijangiz saqlandi!</p><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button class="btn btn-primary" onclick="cancelQuiz();resDiv.classList.add('hidden')">🔄 Yana test ishlash</button><button class="btn btn-green" onclick="openTab('plus')">🌍 Reytingni ko'rish</button>${certBtn}</div></div>${review}`;
    loadStats();
    window.scrollTo(0,0);
}

async function loadStats(){
    const curUser=JSON.parse(localStorage.getItem("edu_current_user")||'null');
    if(!curUser)return;
    let list=[];
    try{
        const myRes=await sbFetch("results","GET",null,`?login=eq.${curUser.login}&order=id.desc`);
        if(Array.isArray(myRes))list=myRes;
    }catch(e){}
    document.getElementById('st-count').innerText=list.length;
    document.getElementById('st-avg').innerText=list.length?Math.round(list.reduce((a,b)=>a+b.pct,0)/list.length)+'%':'0%';
    document.getElementById('res-body').innerHTML=list.length?list.map(x=>`<tr><td><b>${x.name}</b></td><td>${x.cat}</td><td><b>${x.score}</b></td><td><b>${x.pct}%</b></td><td>${x.date}</td></tr>`).join(''):'<tr><td colspan="5" style="text-align:center">Hozircha natijalaringiz yo\'q</td></tr>';
}

async function loadLeaderboard() {
    const curUser = JSON.parse(localStorage.getItem("edu_current_user") || '{}');
    const buyBtn = document.getElementById("buy-plus-btn");
    if (curUser.isPlus && buyBtn) {
        buyBtn.innerText = "✅ Sizda PLUS tarifi faol!";
        buyBtn.style.background = "#10b981";
    }

    const tbody = document.getElementById("leaderboard-body");
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center">Yuklanmoqda...</td></tr>';

    try {
        const allRes = await sbFetch("results", "GET", null, "?order=id.desc");
        const users = await sbFetch("users", "GET", null, "");
        const plusMap = {};
        if (Array.isArray(users)) users.forEach(u => plusMap[u.login] = u.is_plus);

        const stats = {};
        allRes.forEach(r => {
            if (!stats[r.login]) stats[r.login] = { name: r.name, login: r.login, totalCorrect: 0, tests: 0, pctSum: 0 };
            const corr = r.correct_count || parseInt((r.score || "0").split("/")[0]) || 0;
            stats[r.login].totalCorrect += corr;
            stats[r.login].tests += 1;
            stats[r.login].pctSum += r.pct;
        });

        const sorted = Object.values(stats).sort((a, b) => b.totalCorrect - a.totalCorrect);
        const medals = ["🥇 1-o'rin", "🥈 2-o'rin", "🥉 3-o'rin"];

        tbody.innerHTML = sorted.length
            ? sorted.map((s, idx) => `
                <tr style="${s.login === curUser.login ? 'background:#fefce8;' : ''}">
                    <td><b>${medals[idx] || (idx + 1) + "-o'rin"}</b></td>
                    <td><b>${s.name}</b> ${plusMap[s.login] ? '💎' : ''}</td>
                    <td><b style="color:#4f46e5;font-size:16px">${s.totalCorrect} ta</b></td>
                    <td>${s.tests} ta test</td>
                    <td><b>${Math.round(s.pctSum / s.tests)}%</b></td>
                </tr>`).join("")
            : '<tr><td colspan="5" style="text-align:center">Hali natijalar yo\'q</td></tr>';
    } catch (e) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:red">Yuklashda xatolik: ' + e.message + '</td></tr>';
    }
}

function downloadCert(name, subject, pct) {
    const w = window.open("", "_blank");
    w.document.write(`
        <div style="border:12px double #4f46e5;padding:50px;text-align:center;font-family:sans-serif;max-width:750px;margin:30px auto;background:#fffbeb">
            <h1 style="color:#4f46e5;font-size:36px;margin-bottom:10px">🎓 SERTIFIKAT</h1>
            <p style="color:#64748b;font-size:16px">EduMaster PRO Xalqaro Ta'lim Platformasi</p>
            <hr style="margin:25px 0;border:1px solid #e2e8f0">
            <p style="font-size:18px">Ushbu sertifikat egasi:</p>
            <h2 style="font-size:32px;color:#0f172a;margin:12px 0">${name}</h2>
            <p style="font-size:18px;line-height:1.6"><b>${subject}</b> yo'nalishi bo'yicha imtihondan <b>${pct}%</b> natija ko'rsatib, muvaffaqiyatli tamomladi.</p>
            <p style="margin-top:40px;color:#64748b;font-size:14px">Sana: ${new Date().toLocaleDateString("uz-UZ")} • Tasdiqlangan: 💎 EduMaster PRO</p>
            <button onclick="window.print()" style="margin-top:25px;padding:12px 24px;background:#4f46e5;color:#fff;border:none;border-radius:8px;font-size:16px;cursor:pointer">🖨️ Chop etish / PDF saqlash</button>
        </div>
    `);
}
const dailyFormulas = [
    { t: "Pifagor Teoremasi", f: "a² + b² = c²" },
    { t: "Kvadrat Tenglama Diskriminanti", f: "D = b² - 4ac  |  x₁,₂ = (-b ± √D) / 2a" },
    { t: "Qisqa Ko'paytirish Formulasi", f: "(a + b)² = a² + 2ab + b²  |  a² - b² = (a - b)(a + b)" },
    { t: "Asosiy Trigonometrik Ayniyat", f: "sin²α + cos²α = 1  |  tgα = sinα / cosα" },
    { t: "Doira Yuzi va Uzunligi", f: "S = πR²  |  L = 2πR" }
];

let currentDailyWord = "Achieve";
function initHomeWidgets() {
    if (typeof vocabBank !== "undefined" && vocabBank.length > 0) {
        const w = vocabBank[Math.floor(Math.random() * vocabBank.length)];
        currentDailyWord = w.w;
        const elW = document.getElementById("daily-word");
        if (elW) {
            elW.innerText = w.w;
            document.getElementById("daily-word-tr").innerText = w.tr;
            document.getElementById("daily-word-ex").innerText = `"${w.ex}"`;
        }
    }
    const df = dailyFormulas[Math.floor(Math.random() * dailyFormulas.length)];
    const elF = document.getElementById("daily-formula-title");
    if (elF) {
        elF.innerText = df.t;
        document.getElementById("daily-formula-code").innerText = df.f;
    }
}

function speakDailyWord() {
    if (typeof speakWord === "function") speakWord(currentDailyWord);
}

render();
initHomeWidgets();
checkAuthSession();
function toggleTheme() {
    const isDark = document.body.classList.toggle("dark-mode");
    localStorage.setItem("edu_dark_mode", isDark ? "1" : "0");
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) btn.innerText = isDark ? "☀️" : "🌙";
}

if (localStorage.getItem("edu_dark_mode") === "1") {
    document.body.classList.add("dark-mode");
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) btn.innerText = "☀️";
}

function openTab(id) {
    document.querySelectorAll('.tab').forEach(el => el.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    document.querySelectorAll('[data-t]').forEach(b => b.classList.toggle('active', b.getAttribute('data-t') === id));
    if (id === 'home') loadStats();
    if (id === 'plus') loadLeaderboard();
    if (id === 'dict') loadDictTab();
    if (id === 'cert') loadCertTab();
    if (id === 'admin') loadAdminPanel();
    window.scrollTo(0, 0);
}

function renderLaws() {
    document.getElementById('list-const').innerHTML = constData.map((x, i) => `
        <div class="card item" data-s="${(x.h + x.d + x.law).toLowerCase()}">
            <div>
                <span class="tag">${x.t}</span>
                <h3>${x.h}</h3>
                <p style="color:#475569;font-size:14px;margin-top:4px">${x.d}</p>
                <div class="law-box"><b>📌 Asosiy qoida:</b> ${x.law}</div>
            </div>
            <button class="btn btn-outline" onclick="openLawDetail('const', ${i})">📖 Batafsil o'qish →</button>
        </div>`).join('');

    document.getElementById('list-codes').innerHTML = codesData.map((x, i) => `
        <div class="card item" data-s="${(x.h + x.d + x.law).toLowerCase()}">
            <div>
                <span class="tag">${x.t}</span>
                <h3>${x.h}</h3>
                <p style="color:#475569;font-size:14px;margin-top:4px">${x.d}</p>
                <div class="law-box"><b>⚖️ Norma:</b> ${x.law}</div>
            </div>
            <button class="btn btn-outline" onclick="openLawDetail('codes', ${i})">📖 Batafsil o'qish →</button>
        </div>`).join('');
}

function openLawDetail(type, idx) {
    const item = type === 'const' ? constData[idx] : codesData[idx];
    document.getElementById('lesson-detail-content').innerHTML = `
        <button class="btn btn-gray" style="margin-bottom:16px" onclick="openTab('${type}')">← Ortga qaytish</button>
        <div class="card" style="padding:28px">
            <span class="tag">${item.t}</span>
            <h1 style="font-size:24px;margin-bottom:12px">${item.h}</h1>
            <p style="font-size:16px;line-height:1.6;margin-bottom:16px">${item.full}</p>
            <div class="law-box" style="font-size:15px;padding:14px;margin-bottom:18px"><b>⚖️ ${item.law}</b></div>
            <h4 style="margin-bottom:10px">Muhim huquqiy nuqtalar:</h4>
            ${item.points.map(p => `<div style="padding:10px;border-left:3px solid #10b981;background:#f8fafc;margin-bottom:8px;border-radius:6px">• ${p}</div>`).join('')}
            <button class="btn btn-primary" style="margin-top:20px" onclick="openTab('quiz');document.getElementById('q-cat').value='${type}';startQuiz()">⚡ Shu bo'limdan test ishlash</button>
        </div>`;
    openTab('lesson-detail');
}

function filterCards(type) {
    const v = document.getElementById('s-' + type).value.toLowerCase();
    document.querySelectorAll('#list-' + type + ' .item').forEach(c => c.style.display = c.getAttribute('data-s').includes(v) ? 'block' : 'none');
}

function shuffle(arr) {
    let a = [...arr];
    for (let i = a.length - 1; i > 0; i--) { let j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
}

function startQuiz() {
    const cur = JSON.parse(localStorage.getItem("edu_current_user") || "{}");
    const cat = document.getElementById("q-cat").value;
    const num = parseInt(document.getElementById("q-num").value, 10) || 10;

    if (num >= 20 && !cur.isPlus && !cur.isAdmin) {
        if (confirm("20+ savollik test faqat PLUS tarifida ochiq. PLUS sahifasiga o'tasizmi?")) {
            openTab("plus");
        }
        return;
    }

    const pool = cat === "all" ? qBank : qBank.filter(x => x.c === cat);
    curQ = shuffle(pool).slice(0, Math.min(num, pool.length)).map(q => {
        const correct = q.o[q.a];
        const opts = shuffle(q.o);
        return { q: q.q, c: q.c, opts, ans: opts.indexOf(correct) };
    });

    document.getElementById("q-setup").classList.add("hidden");
    document.getElementById("q-res").classList.add("hidden");
    document.getElementById("q-box").classList.remove("hidden");
    document.getElementById("q-items").innerHTML = curQ.map((item, i) => `
        <div class="card" style="margin-bottom:14px">
            <span class="tag">${item.c === "english" ? "🇬🇧 English" : "📐 Math"} • ${i + 1}/${curQ.length}</span>
            <h4>${item.q}</h4>
            ${item.opts.map((o, oi) => `<label class="opt"><input type="radio" name="q${i}" value="${oi}"> ${o}</label>`).join("")}
        </div>
    `).join("");
}


function cancelQuiz() {
    document.getElementById('q-box').classList.add('hidden');
    document.getElementById('q-setup').classList.remove('hidden');
}

async function finishQuiz() {
    let score = 0, review = '';
    curQ.forEach((item, i) => {
        let sel = document.querySelector(`input[name="q${i}"]:checked`);
        let val = sel ? parseInt(sel.value) : -1;
        let ok = val === item.ans;
        if (ok) score++;
        review += `<div class="card" style="margin-bottom:10px;border-left:5px solid ${ok ? '#10b981' : '#ef4444'}"><b>${i + 1}. ${item.q}</b><p style="font-size:14px;margin-top:4px">Sizning javob: <b>${val > -1 ? item.opts[val] : 'Belgilanmagan'}</b> ${ok ? '✅' : '❌'}</p>${!ok ? `<p style="color:#10b981;font-size:14px">To'g'ri javob: <b>${item.opts[item.ans]}</b></p>` : ''}</div>`;
    });

    let pct = Math.round((score / curQ.length) * 100);
    const cur = JSON.parse(localStorage.getItem("dh_current_user") || '{"name":"Foydalanuvchi","login":"guest"}');
    try {
        await dhFetch("dh_results", "POST", { name: cur.name, login: cur.login, score: `${score}/${curQ.length}`, correct: score, pct, date: new Date().toLocaleDateString("uz-UZ") });
    } catch (e) {}

    document.getElementById('q-box').classList.add('hidden');
    const resDiv = document.getElementById('q-res');
    resDiv.classList.remove('hidden');
    resDiv.innerHTML = `<div class="card" style="text-align:center;margin-bottom:18px"><h2>🎉 Natija: ${score} / ${curQ.length} (${pct}%)</h2><div style="display:flex;gap:8px;justify-content:center;margin-top:14px"><button class="btn btn-primary" onclick="cancelQuiz();resDiv.classList.add('hidden')">🔄 Yana ishlash</button><button class="btn btn-gold" onclick="openTab('plus')">🌍 Reytingni ko'rish</button></div></div>${review}`;
    loadStats();
    window.scrollTo(0, 0);
}
async function loadStats() {
    const cur = JSON.parse(localStorage.getItem("dh_current_user") || 'null');
    if (!cur) return;
    try {
        const my = await dhFetch("dh_results", "GET", null, `?login=eq.${cur.login}&order=id.desc`);
        document.getElementById('st-count').innerText = my.length;
        document.getElementById('st-avg').innerText = my.length ? Math.round(my.reduce((a, b) => a + b.pct, 0) / my.length) + '%' : '0%';
        document.getElementById('user-rank-title').innerText = my.length >= 10 ? "👑 Yetuk Yurist" : (my.length >= 3 ? "⚖️ Huquq Bilimdoni" : "🌱 Yosh Huquqshunos");
    } catch (e) {}
}

async function loadLeaderboard() {
    const tbody = document.getElementById("leaderboard-body");
    if (!tbody) return;
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center">Yuklanmoqda...</td></tr>';

    try {
        const all = await sbFetch("results", "GET", null, "?order=id.desc");
        const users = await sbFetch("users", "GET", null, "");
        const stats = {};

        (all || []).forEach(r => {
            const login = (r.login || "").trim().toLowerCase();
            if (!login) return;
            if (!stats[login]) stats[login] = { name: r.name || login, login, corr: 0, cnt: 0, pct: 0 };
            stats[login].corr += (r.correct_count ?? r.correct ?? 0);
            stats[login].cnt += 1;
            stats[login].pct += (r.pct || 0);
        });

        const sorted = Object.values(stats).sort((a, b) => b.corr - a.corr);
        const medals = ["🥇 1-o'rin", "🥈 2-o'rin", "🥉 3-o'rin"];

        tbody.innerHTML = sorted.length
            ? sorted.map((s, i) => `
                <tr>
                    <td><b>${medals[i] || (i + 1) + "-o'rin"}</b></td>
                    <td><b>${s.name}</b> ${(users || []).some(u => (u.login || "").trim().toLowerCase() === s.login && u.is_plus) ? "💎" : ""}</td>
                    <td><b style="color:#4f46e5">${s.corr} ta</b></td>
                    <td>${s.cnt} ta</td>
                    <td><b>${Math.round(s.pct / s.cnt)}%</b></td>
                </tr>`).join("")
            : '<tr><td colspan="5" style="text-align:center">Hali natijalar yo\'q</td></tr>';
    } catch (e) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:red">Xatolik: ' + e.message + '</td></tr>';
    }
}


function loadDictTab() {
    const cur = JSON.parse(localStorage.getItem("dh_current_user") || '{}');
    const open = cur.isPlus || cur.isAdmin;
    document.getElementById("dict-locked").classList.toggle("hidden", open);
    document.getElementById("dict-open").classList.toggle("hidden", !open);
    if (open) renderDict(dictBank);
}
function renderDict(list) {
    document.getElementById("dict-list").innerHTML = list.map(d => `<div class="card"><h3 style="color:#1d4ed8">${d.w}</h3><p style="font-weight:700;margin:4px 0">${d.tr}</p><p style="font-size:13px;color:#64748b">${d.ex}</p></div>`).join('');
}
function filterDict() {
    const q = document.getElementById("s-dict").value.toLowerCase();
    renderDict(dictBank.filter(d => d.w.toLowerCase().includes(q) || d.tr.toLowerCase().includes(q)));
}

function loadCertTab() {
    const cur = JSON.parse(localStorage.getItem("dh_current_user") || '{}');
    const open = cur.isPlus || cur.isAdmin;
    document.getElementById("cert-locked").classList.toggle("hidden", open);
    document.getElementById("cert-open").classList.toggle("hidden", !open);
}
function startCertExam() {
    certQ = shuffle(lawQuizBank).slice(0, 15).map(q => { let c = q.o[q.a]; let opts = shuffle(q.o); return { q: q.q, opts, ans: opts.indexOf(c) }; });
    document.getElementById("cert-intro").classList.add("hidden");
    document.getElementById("cert-result-box").classList.add("hidden");
    document.getElementById("cert-exam-box").classList.remove("hidden");
    document.getElementById("cert-items").innerHTML = certQ.map((item, i) => `<div class="card" style="margin-bottom:12px"><h4>${i + 1}. ${item.q}</h4>${item.opts.map((o, oi) => `<label class="opt"><input type="radio" name="cq${i}" value="${oi}"> ${o}</label>`).join('')}</div>`).join('');
}
function finishCertExam() {
    let score = 0;
    certQ.forEach((item, i) => { let sel = document.querySelector(`input[name="cq${i}"]:checked`); if (sel && parseInt(sel.value) === item.ans) score++; });
    const pct = Math.round((score / certQ.length) * 100);
    const cur = JSON.parse(localStorage.getItem("dh_current_user") || '{}');
    document.getElementById("cert-exam-box").classList.add("hidden");
    const box = document.getElementById("cert-result-box");
    box.classList.remove("hidden");
    box.innerHTML = `<div class="card" style="text-align:center;padding:28px"><h2>${pct >= 80 ? '🎉 Tabriklaymiz!' : '😔 Ball yetarli emas'}</h2><p style="margin:10px 0">Natija: <b>${score}/15 (${pct}%)</b></p>${pct >= 80 ? `<button class="btn btn-gold" onclick="printLawCert('${cur.name}', ${pct})">🎓 Sertifikatni Yuklash</button>` : '<p style="color:#64748b">Kamida 80% to\'plash kerak.</p>'}</div>`;
}
function printLawCert(name, pct) {
    const w = window.open("", "_blank");
    w.document.write(`<div style="border:12px double #1d4ed8;padding:45px;text-align:center;font-family:sans-serif;max-width:750px;margin:20px auto;background:#eff6ff"><h1 style="color:#1e3a8a;font-size:34px">⚖️ HUQUQIY SERTIFIKAT</h1><p style="color:#64748b">DilnuraLowAcademy PRO — O'zbekiston Qonunchiligi Portali</p><hr style="margin:20px 0"><p>Ushbu sertifikat egasi:</p><h2 style="font-size:30px;margin:10px 0">${name}</h2><p>O'zbekiston Respublikasi Konstitutsiyasi va Kodekslari bo'yicha imtihondan <b>${pct}%</b> natija ko'rsatdi.</p><p style="margin-top:30px;color:#64748b">Sana: ${new Date().toLocaleDateString("uz-UZ")}</p><button onclick="window.print()" style="margin-top:20px;padding:10px 22px;background:#1d4ed8;color:#fff;border:none;border-radius:8px;cursor:pointer">🖨️ Chop etish / PDF</button></div>`);
}




checkAuthSession();
function copyRefLink() {
    const cur = JSON.parse(localStorage.getItem("edu_current_user") || "{}");
    if (!cur.login || cur.isAdmin) return alert("Avval oddiy profil bilan kiring.");
    const link = `${location.origin}${location.pathname}?ref=${encodeURIComponent(cur.login)}`;
    navigator.clipboard.writeText(link).then(() => alert("Nusxalandi:\n" + link)).catch(() => prompt("Havola:", link));
}

async function loadContest() {
    const cur = JSON.parse(localStorage.getItem("edu_current_user") || "{}");
    const box = document.getElementById("ref-leaders");
    const tbody = document.getElementById("ref-leaderboard-body");
    if (tbody) tbody.innerHTML = '<tr><td colspan="4" style="text-align:center">Yuklanmoqda...</td></tr>';

    try {
        const users = await sbFetch("users", "GET", null, "");
        const results = await sbFetch("results", "GET", null, "");
        const tested = new Set((results || []).map(r => (r.login || "").trim().toLowerCase()));
        const map = {};

        (users || []).forEach(u => {
            const login = (u.login || "").trim().toLowerCase();
            if (!login) return;
            map[login] = { login, name: u.name || login, isPlus: !!u.is_plus, valid: 0, total: 0 };
        });

        (users || []).forEach(u => {
            const login = (u.login || "").trim().toLowerCase();
            const ref = (u.referred_by || "").trim().toLowerCase();
            if (!ref || ref === login || !map[ref]) return;
            map[ref].total += 1;
            if (tested.has(login)) map[ref].valid += 1;
        });

        const myLogin = (cur.login || "").trim().toLowerCase();
        const myValid = map[myLogin] ? map[myLogin].valid : 0;
        const myEl = document.getElementById("my-ref-count");
        const tabMyEl = document.getElementById("contest-my-count");
        if (myEl) myEl.innerText = `${myValid} ta`;
        if (tabMyEl) tabMyEl.innerText = `${myValid} ta`;

        const sorted = Object.values(map)
            .filter(x => x.total > 0)
            .sort((a, b) => (b.valid - a.valid) || (b.total - a.total));

        const medals = ["🥇 1-o'rin", "🥈 2-o'rin", "🥉 3-o'rin"];

        if (box) {
            const top = sorted.filter(x => x.valid > 0).slice(0, 3);
            box.innerHTML = top.length
                ? "<b>Top taklifchilar:</b> " + top.map((x, i) => `${medals[i].split(" ")[0]} ${x.name} (${x.valid})`).join(" • ")
                : "Hali hisoblangan taklif yo'q — do'stingiz kamida 1 ta test ishlasin.";
        }

        if (tbody) {
            tbody.innerHTML = sorted.length
                ? sorted.map((x, i) => `
                    <tr style="${x.login === myLogin ? "background:#fefce8;" : ""}">
                        <td><b>${medals[i] || (i + 1) + "-o'rin"}</b></td>
                        <td><b>${x.name}</b> ${x.isPlus ? "💎" : ""}</td>
                        <td><b style="color:#d97706">${x.valid} ta</b></td>
                        <td>${x.total} ta</td>
                    </tr>`).join("")
                : '<tr><td colspan="4" style="text-align:center">Hali takliflar yo\'q</td></tr>';
        }
    } catch (e) {
        if (box) box.innerText = "Konkurs reytingi yuklanmadi.";
        if (tbody) tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;color:red">Yuklashda xatolik</td></tr>';
    }
}

loadContest();
