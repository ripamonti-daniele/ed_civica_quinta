/* Lavoro & Futuro — logica della pagina */

// Configurazione di Tailwind (deve essere caricata prima del rendering della pagina)
tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'Helvetica Neue', 'Arial', 'sans-serif'],
                        serif: ['Lora', 'Georgia', 'Times New Roman', 'serif'],
                    },
                    colors: {
                        paper: '#f7f5f0',
                        ink: '#1a202c',
                        terracotta: {
                            DEFAULT: '#d9531e',
                            light: '#ff7a45',
                            soft: '#fdf0ea'
                        },
                        ocean: {
                            DEFAULT: '#1f5f8b',
                            light: '#6cb4e4',
                            soft: '#eef6fb'
                        },
                        darkbg: '#11151d',
                        darksurf: '#19202c',
                        darkline: '#2a3344'
                    }
                }
            }
        }

document.addEventListener('DOMContentLoaded', function () {
        // 1. Theme Toggle Logic (Light / Dark)
        (function () {
            const root = document.documentElement;
            const toggleBtn = document.getElementById('themeToggle');
            const themeIcon = document.getElementById('themeIcon');
            const themeLabel = document.getElementById('themeLabel');

            function applyTheme(isDark) {
                if (isDark) {
                    root.classList.add('dark');
                    themeIcon.textContent = '☀️';
                    themeLabel.textContent = 'Chiaro';
                } else {
                    root.classList.remove('dark');
                    themeIcon.textContent = '🌙';
                    themeLabel.textContent = 'Scuro';
                }
            }

            // Detect system preference initially
            const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
            let isDark = prefersDark;
            applyTheme(isDark);

            toggleBtn.addEventListener('click', function () {
                isDark = !isDark;
                applyTheme(isDark);
            });
        })();

        // 2. Interactive Filter Tabs for Growing / New Careers
        (function () {
            const filterBtns = document.querySelectorAll('.filter-btn');
            const sectorCards = document.querySelectorAll('.sector-card');

            filterBtns.forEach(function (btn) {
                btn.addEventListener('click', function () {
                    const selected = btn.getAttribute('data-filter');

                    // Update active button styles
                    filterBtns.forEach(function (b) {
                        b.classList.remove('bg-ocean', 'text-white', 'shadow-sm');
                        b.classList.add('bg-white', 'dark:bg-darksurf', 'text-ink', 'dark:text-[#d1d6e0]', 'border', 'border-[#e2ded4]', 'dark:border-darkline');
                    });
                    btn.classList.remove('bg-white', 'dark:bg-darksurf', 'text-ink', 'dark:text-[#d1d6e0]', 'border', 'border-[#e2ded4]', 'dark:border-darkline');
                    btn.classList.add('bg-ocean', 'text-white', 'shadow-sm');

                    // Filter cards
                    sectorCards.forEach(function (card) {
                        const sector = card.getAttribute('data-sector');
                        if (selected === 'all' || sector === selected) {
                            card.style.display = '';
                        } else {
                            card.style.display = 'none';
                        }
                    });
                });
            });
        })();

        // 3. Interactive Quiz Logic
        (function () {
            const questions = [
                {
                    q: "Secondo il Future of Jobs Report 2025 del World Economic Forum, qual è il saldo occupazionale previsto entro il 2030?",
                    options: [
                        "Circa +78 milioni di posti (170 milioni nuovi contro 92 milioni eliminati)",
                        "Un calo netto di 100 milioni di posti in tutto il mondo",
                        "Nessun cambiamento significativo nelle competenze richieste"
                    ],
                    answer: 0,
                    explanation: "Il report prevede 170 milioni di nuovi ruoli e 92 milioni di posti eliminati entro il 2030, con un saldo positivo di circa +78 milioni."
                },
                {
                    q: "Come si sta trasformando il lavoro dello sviluppatore software o del radiologo con l'arrivo dell'IA?",
                    options: [
                        "L'IA sostituisce completamente la figura umana in ogni decisione",
                        "L'IA automatizza le parti ripetitive (bozze di codice o segnalazione anomalie), mentre il professionista verifica, progetta e decide",
                        "Non cambia nulla rispetto a vent'anni fa"
                    ],
                    answer: 1,
                    explanation: "La maggior parte dei mestieri si trasforma: l'IA accelera l'analisi o la scrittura di base, ma responsabilità, architettura e diagnosi restano umane."
                },
                {
                    q: "Quale tra queste è considerata la competenza trasversale più importante per non restare indietro?",
                    options: [
                        "Saper usare un solo programma specifico per tutta la vita",
                        "La curiosità e l'apprendimento continuo, perché le singole competenze tecniche scadono",
                        "L'inserimento manuale rapido di dati su fogli cartacei"
                    ],
                    answer: 1,
                    explanation: "Poiché il 39% delle competenze cambierà entro il 2030, la capacità di continuare a imparare è la risorsa più preziosa."
                },
                {
                    q: "Qual è la situazione dei lavori manuali e tecnici qualificati (es. elettricisti, idraulici, tecnici HVAC) in Italia?",
                    options: [
                        "Sono destinati a sparire entro due anni",
                        "Sono difficili da automatizzare e c'è una forte carenza di personale qualificato",
                        "Non richiedono alcuna formazione tecnica"
                    ],
                    answer: 1,
                    explanation: "I mestieri tecnici e manuali qualificati richiedono adattabilità fisica e sono molto ricercati dalle aziende italiane."
                },
                {
                    q: "Quale articolo della Costituzione italiana stabilisce che la Repubblica cura la formazione e l'elevazione professionale dei lavoratori?",
                    options: [
                        "Articolo 35",
                        "Articolo 12",
                        "Articolo 9"
                    ],
                    answer: 0,
                    explanation: "L'Art. 35 tutela il lavoro in tutte le sue forme e impegna la Repubblica nella formazione professionale dei lavoratori."
                }
            ];

            let currentIndex = 0;
            let score = 0;

            const container = document.getElementById('quizContainer');
            const feedback = document.getElementById('quizFeedback');
            const progressEl = document.getElementById('quizProgress');
            const scoreBadge = document.getElementById('quizScoreBadge');

            function renderQuestion() {
                container.innerHTML = '';
                feedback.textContent = '';
                feedback.className = 'mt-4 font-sans text-sm font-medium min-h-[1.5rem]';

                if (currentIndex >= questions.length) {
                    progressEl.textContent = 'Quiz completato';
                    const resultWrap = document.createElement('div');
                    resultWrap.className = 'text-center py-4';

                    const title = document.createElement('h3');
                    title.className = 'font-sans font-extrabold text-2xl text-ink dark:text-white';
                    title.textContent = `Hai totalizzato ${score} su ${questions.length}!`;

                    const msg = document.createElement('p');
                    msg.className = 'mt-2 text-base text-[#5b6475] dark:text-[#9aa3b3]';
                    msg.textContent = score >= 4
                        ? 'Ottimo risultato! Hai colto i punti chiave del cambiamento del lavoro e delle competenze future.'
                        : 'Buon inizio! Puoi rileggere le sezioni sopra e riprovare per fissare tutti i concetti.';

                    const restartBtn = document.createElement('button');
                    restartBtn.type = 'button';
                    restartBtn.textContent = 'Ricomincia il quiz';
                    restartBtn.className = 'mt-6 font-sans font-bold text-sm px-6 py-3 rounded-xl bg-terracotta text-white hover:opacity-90 transition-opacity cursor-pointer shadow-sm';
                    restartBtn.addEventListener('click', function () {
                        currentIndex = 0;
                        score = 0;
                        scoreBadge.textContent = 'Punteggio: 0';
                        renderQuestion();
                    });

                    resultWrap.appendChild(title);
                    resultWrap.appendChild(msg);
                    resultWrap.appendChild(restartBtn);
                    container.appendChild(resultWrap);
                    return;
                }

                const item = questions[currentIndex];
                progressEl.textContent = `Domanda ${currentIndex + 1} di ${questions.length}`;

                const qTitle = document.createElement('h3');
                qTitle.className = 'font-sans font-bold text-lg sm:text-xl text-ink dark:text-white mb-4';
                qTitle.textContent = item.q;
                container.appendChild(qTitle);

                const list = document.createElement('div');
                list.className = 'space-y-2.5';

                item.options.forEach(function (optText, idx) {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.textContent = optText;
                    btn.className = 'w-full text-left font-sans text-sm sm:text-base p-4 rounded-xl border border-[#e2ded4] dark:border-darkline bg-paper/70 dark:bg-darkbg text-ink dark:text-[#eceae4] hover:border-ocean dark:hover:border-ocean-light transition-all cursor-pointer';

                    btn.addEventListener('click', function () {
                        const allBtns = list.querySelectorAll('button');
                        allBtns.forEach(function (b) {
                            b.disabled = true;
                            b.classList.remove('cursor-pointer', 'hover:border-ocean', 'dark:hover:border-ocean-light');
                        });

                        // Highlight correct option
                        allBtns[item.answer].classList.remove('bg-paper/70', 'dark:bg-darkbg', 'border-[#e2ded4]', 'dark:border-darkline');
                        allBtns[item.answer].classList.add('bg-emerald-600', 'text-white', 'border-emerald-600', 'font-semibold');

                        if (idx === item.answer) {
                            score++;
                            scoreBadge.textContent = `Punteggio: ${score}`;
                            feedback.classList.add('text-emerald-700', 'dark:text-emerald-400');
                            feedback.textContent = '✓ Risposta esatta! ' + item.explanation;
                        } else {
                            btn.classList.remove('bg-paper/70', 'dark:bg-darkbg', 'border-[#e2ded4]', 'dark:border-darkline');
                            btn.classList.add('bg-rose-600', 'text-white', 'border-rose-600');
                            feedback.classList.add('text-rose-700', 'dark:text-rose-400');
                            feedback.textContent = '✗ Non esattamente. ' + item.explanation;
                        }

                        const nextBtn = document.createElement('button');
                        nextBtn.type = 'button';
                        nextBtn.textContent = currentIndex < questions.length - 1 ? 'Prossima domanda →' : 'Vedi il risultato finale';
                        nextBtn.className = 'mt-5 font-sans font-bold text-sm px-5 py-2.5 rounded-xl bg-ocean text-white hover:opacity-90 transition-opacity cursor-pointer shadow-sm';
                        nextBtn.addEventListener('click', function () {
                            currentIndex++;
                            renderQuestion();
                        });
                        container.appendChild(nextBtn);
                    });

                    list.appendChild(btn);
                });

                container.appendChild(list);
            }

            renderQuestion();
        })();


    // 4. Immagini: dissolvenza al caricamento e fallback se non si caricano
    (function () {
        document.querySelectorAll('img.web-img').forEach(function (img) {
            const box = img.closest('.fig, .gallery-item');
            function ok() { img.classList.add('loaded'); if (box) box.classList.add('is-loaded'); }
            function ko() { if (box) { box.classList.add('img-failed', 'is-loaded'); } }
            if (img.complete && img.naturalWidth > 0) { ok(); }
            img.addEventListener('load', ok);
            img.addEventListener('error', ko);
            // proporzioni della galleria
            if (box && box.classList.contains('gallery-item')) {
                box.style.setProperty('--ratio', img.getAttribute('width') + ' / ' + img.getAttribute('height'));
            }
        });
    })();

    // 5. Lightbox della galleria
    (function () {
        const items = document.querySelectorAll('.gallery-item');
        if (!items.length) return;

        const box = document.createElement('div');
        box.id = 'lightbox';
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-modal', 'true');
        box.setAttribute('aria-label', 'Immagine ingrandita');
        box.innerHTML = '<button type="button" class="lb-close" aria-label="Chiudi">✕</button><figure><img alt=""><figcaption></figcaption></figure>';
        document.body.appendChild(box);

        const bigImg = box.querySelector('img');
        const bigCap = box.querySelector('figcaption');
        let lastFocus = null;

        function open(item) {
            const src = item.querySelector('img');
            bigImg.src = src.src;
            bigImg.alt = src.alt;
            bigCap.textContent = item.querySelector('.cap').textContent;
            lastFocus = item;
            box.classList.add('open');
            document.body.style.overflow = 'hidden';
            box.querySelector('.lb-close').focus();
        }
        function close() {
            box.classList.remove('open');
            document.body.style.overflow = '';
            if (lastFocus) lastFocus.focus();
        }

        items.forEach(function (item) { item.addEventListener('click', function () { open(item); }); });
        box.addEventListener('click', function (e) { if (e.target === box || e.target.classList.contains('lb-close')) close(); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('open')) close(); });
    })();

    // 6. Anno nel footer
    (function () {
        const y = document.getElementById('footerYear');
        if (y) y.textContent = new Date().getFullYear();
    })();
});
