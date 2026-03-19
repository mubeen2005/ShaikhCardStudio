
(function () {
    'use strict';

    /* ===== DATA ===== */
    const greetings = {
        'eid-fitr': { ar: 'عيد مبارك', en: 'Eid Mubarak', icon: '🌙', msg: 'May this Eid bring joy, peace, and endless blessings to your life. Wishing you and your family a very happy Eid! 🌙✨' },
        'eid-adha': { ar: 'عيد الأضحى مبارك', en: 'Eid ul-Adha Mubarak', icon: '🐐', msg: 'May the blessings of sacrifice fill your life with happiness and prosperity. Eid ul-Adha Mubarak! 🐐✨' },
        'eid-milad': { ar: 'عيد ميلاد النبی مبارک', en: 'Eid Milad un-Nabi', icon: '📖', msg: 'On this blessed occasion, may Allah shower his choicest blessings upon you. Eid Milad un-Nabi Mubarak! 📖✨' },
        'ramadan': { ar: 'رمضان کریم', en: 'Ramadan Mubarak', icon: '☪️', msg: 'May this Ramadan bring you peace, prosperity, and spiritual enlightenment. Ramadan Mubarak! ☪️✨' },
        'custom': { ar: '', en: '', icon: '✨', msg: '' }
    };

    let curTheme = 1;

    /* ===== INIT ===== */
    function init() {
        makeStars();
        makeParticles();
        render();
        setup3D();
        setupScroll();
        setTimeout(fireConfetti, 600);
    }

    /* Background Stars */
    function makeStars() {
        const f = document.getElementById('bgStars');
        for (let i = 0; i < 100; i++) {
            const s = document.createElement('div');
            s.className = 'star';
            const sz = Math.random() * 2 + 0.5;
            s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${sz}px;height:${sz}px;--dur:${2 + Math.random() * 4}s;--del:${Math.random() * 3}s;`;
            f.appendChild(s);
        }
    }

    /* Card Particles */
    function makeParticles() {
        const w = document.getElementById('elParticles');
        w.innerHTML = '';
        const cols = ['#ffd700', '#ff6b6b', '#4ecdc4', '#45b7d1', '#a29bfe', '#ffeaa7'];
        for (let i = 0; i < 18; i++) {
            const p = document.createElement('div');
            p.style.cssText = `position:absolute;bottom:-5px;left:${Math.random() * 100}%;width:${2 + Math.random() * 3}px;height:${2 + Math.random() * 3}px;background:${cols[Math.floor(Math.random() * cols.length)]};border-radius:50%;opacity:0;animation:partRise ${4 + Math.random() * 4}s ${Math.random() * 4}s infinite;`;
            w.appendChild(p);
        }
        if (!document.getElementById('partSty')) {
            const st = document.createElement('style');
            st.id = 'partSty';
            st.textContent = '@keyframes partRise{0%{transform:translateY(0) scale(0);opacity:0}20%{opacity:0.35}80%{opacity:0.15}100%{transform:translateY(-650px) scale(1);opacity:0}}';
            document.head.appendChild(st);
        }
    }

    /* 3D Hover */
    function setup3D() {
        const scene = document.getElementById('cardScene');
        const card = document.getElementById('eidCard');
        scene.addEventListener('mousemove', e => {
            const r = scene.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            card.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 7}deg) scale(1.02)`;
        });
        scene.addEventListener('mouseleave', () => {
            card.style.transform = 'rotateY(0) rotateX(0) scale(1)';
        });
    }

    /* Scroll Tracking */
    function setupScroll() {
        const steps = ['step1', 'step2', 'step3', 'step4', 'step5', 'step6'];
        const navs = ['nav1', 'nav2', 'nav3', 'nav4', 'nav5', 'nav6'];

        /* Intersection Observer */
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const idx = steps.indexOf(entry.target.id);
                    if (idx >= 0) setActiveNav(idx);
                }
            });
        }, { rootMargin: '-40% 0px -40% 0px', threshold: 0 });

        steps.forEach(id => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        /* Scroll progress */
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (scrollTop / docHeight) * 100;
            document.getElementById('scrollProgress').style.width = progress + '%';
        });
    }

    function setActiveNav(idx) {
        const navs = document.querySelectorAll('.step-btn');
        navs.forEach((n, i) => {
            n.classList.remove('active');
            if (i < idx) n.classList.add('done');
            if (i === idx) { n.classList.add('active'); n.classList.remove('done'); }
            if (i > idx) n.classList.remove('done');
        });
    }

    /* ===== SCROLL TO STEP ===== */
    window.scrollToStep = function (id) {
        document.getElementById(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    /* ===== RENDER ===== */
    window.render = function () {
        const eidType = document.getElementById('inpEidType').value;
        const recipient = document.getElementById('inpRecipient').value.trim() || 'Dear Friend';
        const sender = document.getElementById('inpSender').value.trim();
        const message = document.getElementById('inpMessage').value.trim();

        const arSize = document.getElementById('rngArabic').value;
        const enSize = document.getElementById('rngEnglish').value;
        const nmSize = document.getElementById('rngName').value;
        const mgSize = document.getElementById('rngMsg').value;

        const showLantern = document.getElementById('togLantern').checked;
        const showStar = document.getElementById('togStar').checked;
        const showBorder = document.getElementById('togBorder').checked;
        const showCorner = document.getElementById('togCorner').checked;
        const showYear = document.getElementById('togYear').checked;
        const showCrescent = document.getElementById('togCrescent').checked;
        const showParticle = document.getElementById('togParticle').checked;
        const showPattern = document.getElementById('togPattern').checked;

        /* Update range values */
        document.getElementById('valArabic').textContent = arSize;
        document.getElementById('valEnglish').textContent = enSize;
        document.getElementById('valName').textContent = nmSize;
        document.getElementById('valMsg').textContent = mgSize;

        /* Greeting */
        const g = greetings[eidType];
        const arText = eidType === 'custom' ? document.getElementById('inpCustomAr').value : g.ar;
        const enText = eidType === 'custom' ? document.getElementById('inpCustomEn').value : g.en;

        document.getElementById('cIcon').textContent = g.icon;
        document.getElementById('cArabic').textContent = arText || ' ';
        document.getElementById('cEnglish').textContent = enText || ' ';

        /* Font sizes */
        document.getElementById('cArabic').style.fontSize = arSize + 'rem';
        document.getElementById('cEnglish').style.fontSize = enSize + 'rem';
        document.getElementById('cMsg').style.fontSize = mgSize + 'rem';

        /* Name */
        let nameHTML = `<div class="card-name-label">TO</div><div class="card-name" style="font-size:${nmSize}rem">${esc(recipient)}</div>`;
        if (sender) {
            nameHTML += `<div class="card-name-label" style="margin-top:8px">FROM</div><div class="card-name" style="font-size:${nmSize}rem">${esc(sender)}</div>`;
            document.getElementById('cFrom').textContent = `With love, ${sender} ❤️`;
            document.getElementById('cFooter').textContent = `From ${sender} · Made with ❤️`;
        } else {
            document.getElementById('cFrom').textContent = '';
            document.getElementById('cFooter').textContent = '  Made with Love, Shaikh Card Studio ❤️';
        }
        document.getElementById('cNameBlock').innerHTML = nameHTML;

        /* Message */
        document.getElementById('cMsg').textContent = message || g.msg;

        /* Toggles */
        document.getElementById('elLanterns').style.display = showLantern ? 'block' : 'none';
        document.getElementById('elStars').style.display = showStar ? 'block' : 'none';
        document.getElementById('elInnerBorder').style.display = showBorder ? 'block' : 'none';
        document.getElementById('elDecoTop').style.display = showBorder ? 'flex' : 'none';
        document.getElementById('elDecoBot').style.display = showBorder ? 'flex' : 'none';
        [document.getElementById('elCTl'), document.getElementById('elCTr'), document.getElementById('elCBl'), document.getElementById('elCBr')].forEach(c => c.style.display = showCorner ? 'block' : 'none');
        document.getElementById('cYear').style.display = showYear ? 'block' : 'none';
        document.getElementById('elCr1').style.display = showCrescent ? 'block' : 'none';
        document.getElementById('elCr2').style.display = showCrescent ? 'block' : 'none';
        document.getElementById('elParticles').style.display = showParticle ? 'block' : 'none';
        document.getElementById('elPattern').style.display = showPattern ? 'block' : 'none';
    };

    /* ===== THEME ===== */
    window.pickTheme = function (n) {
        curTheme = n;
        const card = document.getElementById('eidCard');
        for (let i = 1; i <= 14; i++) card.classList.remove('th-' + i);
        card.classList.add('th-' + n);

        document.querySelectorAll('.tpl-card').forEach(c => {
            c.classList.toggle('active', parseInt(c.dataset.t) === n);
        });

        fireConfetti();
        markDone(0);
    };

    /* ===== EID TYPE CHANGE ===== */
    window.onTypeChange = function () {
        const t = document.getElementById('inpEidType').value;
        const isCustom = t === 'custom';
        document.getElementById('grpCustomAr').style.display = isCustom ? 'block' : 'none';
        document.getElementById('grpCustomEn').style.display = isCustom ? 'block' : 'none';
        if (!isCustom) document.getElementById('inpMessage').value = greetings[t].msg;
    };

    /* ===== MARK STEP DONE ===== */
    function markDone(idx) {
        const navs = document.querySelectorAll('.step-btn');
        if (navs[idx]) navs[idx].classList.add('done');
    }

    /* Track form changes to mark steps done */
    document.addEventListener('input', function (e) {
        const id = e.target.id;
        if (id === 'inpRecipient' || id === 'inpSender') markDone(1);
        if (id === 'inpEidType' || id === 'inpMessage' || id === 'inpCustomAr' || id === 'inpCustomEn') markDone(2);
        if (id.startsWith('rng')) markDone(3);
    });
    document.addEventListener('change', function (e) {
        if (e.target.id.startsWith('tog')) markDone(4);
    });

    /* ===== DOWNLOAD ===== */
    window.showModal = function () {
        document.getElementById('modalBg').classList.add('show');
    };
    window.closeModal = function () {
        document.getElementById('modalBg').classList.remove('show');
    };

    window.downloadCard = function () {
        closeModal();
        toast('⏳', 'Generating your card...');

        const card = document.getElementById('eidCard');
        const origT = card.style.transform;
        card.style.transform = 'none';

        html2canvas(card, {
            scale: 3,
            useCORS: true,
            backgroundColor: null,
            logging: false,
            allowTaint: true
        }).then(canvas => {
            const a = document.createElement('a');
            const name = (document.getElementById('inpRecipient').value || 'friend').replace(/\s+/g, '-');
            a.download = `Eid-Mubarak-${name}.png`;
            a.href = canvas.toDataURL('image/png', 1.0);
            a.click();

            card.style.transform = origT;
            fireConfetti();
            fireConfetti();
            toast('✅', 'Card downloaded successfully!');
            markDone(5);
        }).catch(err => {
            console.error(err);
            card.style.transform = origT;
            toast('❌', 'Download failed. Try again!');
        });
    };

    window.shareCard = function () {
        const card = document.getElementById('eidCard');
        const origT = card.style.transform;
        card.style.transform = 'none';

        html2canvas(card, { scale: 2, useCORS: true, backgroundColor: null }).then(canvas => {
            canvas.toBlob(async blob => {
                if (navigator.share && navigator.canShare) {
                    const file = new File([blob], 'eid-mubarak-card.png', { type: 'image/png' });
                    try {
                        await navigator.share({ title: '🌙 Eid Mubarak!', text: 'Eid Mubarak! 🌙✨', files: [file] });
                        toast('✅', 'Shared successfully!');
                    } catch (e) { dlFallback(blob); }
                } else { dlFallback(blob); }
                card.style.transform = origT;
            }, 'image/png');
        });
    };

    window.copyCard = function () {
        const card = document.getElementById('eidCard');
        const origT = card.style.transform;
        card.style.transform = 'none';

        html2canvas(card, { scale: 2, useCORS: true, backgroundColor: null }).then(canvas => {
            canvas.toBlob(async blob => {
                try {
                    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
                    toast('✅', 'Copied to clipboard!');
                } catch (e) {
                    toast('⚠️', 'Copy not supported — use Download instead.');
                }
                card.style.transform = origT;
            });
        });
    };

    function dlFallback(blob) {
        const u = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = u; a.download = 'eid-mubarak-card.png'; a.click();
        URL.revokeObjectURL(u);
        toast('✅', 'Card downloaded!');
    }

    /* ===== RESET ===== */
    window.resetAll = function () {
        document.getElementById('inpRecipient').value = 'Dear Friend';
        document.getElementById('inpSender').value = '';
        document.getElementById('inpEidType').value = 'eid-fitr';
        document.getElementById('inpMessage').value = greetings['eid-fitr'].msg;
        document.getElementById('rngArabic').value = 2.8;
        document.getElementById('rngEnglish').value = 1.7;
        document.getElementById('rngName').value = 1.5;
        document.getElementById('rngMsg').value = 0.95;

        ['togLantern', 'togStar', 'togBorder', 'togCorner', 'togYear', 'togCrescent', 'togParticle', 'togPattern'].forEach(id => {
            document.getElementById(id).checked = true;
        });

        document.getElementById('grpCustomAr').style.display = 'none';
        document.getElementById('grpCustomEn').style.display = 'none';

        pickTheme(1);
        render();
        toast('🔄', 'All settings reset!');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    /* ===== CONFETTI ===== */
    function fireConfetti() {
        const layer = document.getElementById('confettiLayer');
        const colors = ['#ffd700', '#ff6b6b', '#4ecdc4', '#45b7d1', '#a29bfe', '#ffeaa7', '#fd79a8', '#00e676', '#ff9800'];

        for (let i = 0; i < 50; i++) {
            const el = document.createElement('div');
            el.className = 'confetti-p';
            const c = colors[Math.floor(Math.random() * colors.length)];
            const sz = 5 + Math.random() * 8;
            const round = Math.random() > 0.5;

            el.style.cssText = `left:${Math.random() * 100}%;width:${sz}px;height:${round ? sz : sz * 0.6}px;background:${c};border-radius:${round ? '50%' : '2px'};--fd:${1.8 + Math.random() * 2}s;--fdel:${Math.random() * 0.4}s;--rot:${Math.random() * 1080}deg;`;
            layer.appendChild(el);
            setTimeout(() => el.remove(), 4500);
        }
    }

    /* ===== TOAST ===== */
    function toast(icon, msg) {
        const t = document.getElementById('toast');
        document.getElementById('toastI').textContent = icon;
        document.getElementById('toastM').textContent = msg;
        t.classList.add('show');
        setTimeout(() => t.classList.remove('show'), 3000);
    }

    /* ===== UTILS ===== */
    function esc(text) {
        const d = document.createElement('div');
        d.textContent = text;
        return d.innerHTML;
    }

    /* ===== START ===== */
    document.addEventListener('DOMContentLoaded', init);

})();
