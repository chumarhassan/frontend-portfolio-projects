document.addEventListener("DOMContentLoaded", () => {
    const htmlEl = document.documentElement;
    const A11Y_KEYS = ["high-contrast", "colorblind", "grayscale", "large-text", "readable-font", "reduced-motion"];

    const createIcons = () => {
        if (typeof lucide !== "undefined") {
            lucide.createIcons();
        }
    };
    const syncBrandLogos = () => {
        const dark = htmlEl.getAttribute("data-dark-mode") === "true";
        const logoSrc = dark ? "logos/logo-light.svg" : "logos/gradient-premium.svg";
        document.querySelectorAll(".site-logo, .splash-logo").forEach((logo) => {
            if (logo instanceof HTMLImageElement) {
                logo.src = logoSrc;
            }
        });
        document.querySelectorAll(".footer-logo").forEach((logo) => {
            if (logo instanceof HTMLImageElement) {
                logo.src = "logos/logo-light.svg";
            }
        });
    };

    const initBrandLogos = () => {
        htmlEl.removeAttribute("data-dark-mode");
        localStorage.removeItem("dark-mode");
        localStorage.removeItem("trygg-dark-mode");
        document.querySelectorAll("#nav-theme-toggle").forEach((button) => button.remove());
        syncBrandLogos();
    };

    const initMobileNav = () => {
        const mobileToggle = document.querySelector(".mobile-toggle");
        const navLinks = document.querySelector(".nav-links");
        if (!mobileToggle || !navLinks) return;

        const closeNav = () => {
            navLinks.classList.remove("nav-open");
            mobileToggle.setAttribute("aria-expanded", "false");
        };

        mobileToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("nav-open");
            mobileToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeNav);
        });

        document.addEventListener("click", (event) => {
            const target = event.target;
            if (!(target instanceof Element)) return;
            if (!mobileToggle.contains(target) && !navLinks.contains(target)) {
                closeNav();
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeNav();
            }
        });
    };

    const initHeaderScroll = () => {
        const header = document.querySelector(".header");
        if (!header) return;

        const updateHeader = () => {
            if (window.scrollY > 16) {
                header.classList.add("header-scrolled");
            } else {
                header.classList.remove("header-scrolled");
            }
        };

        updateHeader();
        window.addEventListener("scroll", updateHeader, { passive: true });
    };

    const initSplashScreen = () => {};

    const initScrollReveal = () => {
        const revealEls = Array.from(document.querySelectorAll(".scroll-reveal"));
        if (revealEls.length === 0) return;

        if ("IntersectionObserver" in window) {
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add("visible");
                        }
                    });
                },
                { threshold: 0.15 }
            );
            revealEls.forEach((el) => observer.observe(el));
        } else {
            revealEls.forEach((el) => el.classList.add("visible"));
        }
    };

    const initAccessibilityPanel = () => {
        if (document.getElementById("a11y-panel")) return;

        document.body.insertAdjacentHTML(
            "beforeend",
            `
            <div id="a11y-panel" aria-label="Tilgjengelighet">
                <button id="a11y-toggle-btn" type="button" aria-expanded="false" aria-controls="a11y-options" aria-label="Åpne tilgjengelighetsinnstillinger">
                    <i data-lucide="accessibility"></i>
                </button>
                <div id="a11y-options" hidden>
                    <div class="a11y-title">Tilgjengelighet</div>
                    <button type="button" class="a11y-option-btn" data-a11y="high-contrast"><i data-lucide="contrast"></i>Høy kontrast</button>
                    <button type="button" class="a11y-option-btn" data-a11y="colorblind"><i data-lucide="palette"></i>Fargeblind-vennlig</button>
                    <button type="button" class="a11y-option-btn" data-a11y="grayscale"><i data-lucide="circle"></i>Gråskala</button>
                    <button type="button" class="a11y-option-btn" data-a11y="large-text"><i data-lucide="type"></i>Stor tekst</button>
                    <button type="button" class="a11y-option-btn" data-a11y="readable-font"><i data-lucide="book-open"></i>Lettlest font</button>
                    <button type="button" class="a11y-option-btn" data-a11y="reduced-motion"><i data-lucide="activity"></i>Redusert bevegelse</button>
                    <button type="button" class="a11y-option-btn" data-a11y="reset-all"><i data-lucide="rotate-ccw"></i>Slå av alle</button>
                </div>
            </div>
            `
        );

        const panel = document.getElementById("a11y-panel");
        const toggleBtn = document.getElementById("a11y-toggle-btn");
        const options = document.getElementById("a11y-options");
        const optionButtons = Array.from(document.querySelectorAll(".a11y-option-btn"));
        if (!panel || !toggleBtn || !options) return;

        const setA11yState = (key, enabled) => {
            localStorage.setItem(`a11y-${key}`, enabled ? "true" : "false");
        };

        const getA11yState = (key) => localStorage.getItem(`a11y-${key}`) === "true";

        const applyA11yState = (key, enabled) => {
            switch (key) {
                case "high-contrast":
                    if (enabled) htmlEl.setAttribute("data-theme", "high-contrast");
                    else htmlEl.removeAttribute("data-theme");
                    break;
                case "colorblind":
                    if (enabled) htmlEl.setAttribute("data-colorblind", "true");
                    else htmlEl.removeAttribute("data-colorblind");
                    break;
                case "grayscale":
                    if (enabled) htmlEl.setAttribute("data-grayscale", "true");
                    else htmlEl.removeAttribute("data-grayscale");
                    break;
                case "large-text":
                    if (enabled) htmlEl.setAttribute("data-large-text", "true");
                    else htmlEl.removeAttribute("data-large-text");
                    break;
                case "readable-font":
                    if (enabled) htmlEl.setAttribute("data-readable-font", "true");
                    else htmlEl.removeAttribute("data-readable-font");
                    break;
                case "reduced-motion":
                    if (enabled) htmlEl.setAttribute("data-reduced-motion", "true");
                    else htmlEl.removeAttribute("data-reduced-motion");
                    break;
                default:
                    break;
            }
        };

        const refreshButtonStates = () => {
            optionButtons.forEach((btn) => {
                const key = btn.getAttribute("data-a11y");
                if (!key || key === "reset-all") return;
                btn.classList.toggle("active", getA11yState(key));
            });
        };

        const resetAllA11y = () => {
            A11Y_KEYS.forEach((key) => {
                setA11yState(key, false);
                applyA11yState(key, false);
            });
            refreshButtonStates();
        };

        optionButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                const key = btn.getAttribute("data-a11y");
                if (!key) return;
                if (key === "reset-all") {
                    resetAllA11y();
                    return;
                }
                const next = !getA11yState(key);
                setA11yState(key, next);
                applyA11yState(key, next);
                refreshButtonStates();
                createIcons();
            });
        });

        A11Y_KEYS.forEach((key) => {
            applyA11yState(key, getA11yState(key));
        });
        refreshButtonStates();

        options.hidden = true;
        toggleBtn.setAttribute("aria-expanded", "false");

        toggleBtn.addEventListener("click", () => {
            const isOpen = !options.hidden;
            options.hidden = isOpen;
            toggleBtn.setAttribute("aria-expanded", String(!isOpen));
        });

        document.addEventListener("click", (event) => {
            const target = event.target;
            if (!(target instanceof Element)) return;
            if (!panel.contains(target)) {
                options.hidden = true;
                toggleBtn.setAttribute("aria-expanded", "false");
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                options.hidden = true;
                toggleBtn.setAttribute("aria-expanded", "false");
            }
        });

        createIcons();
    };

    const initCookieConsent = () => {
        const consentKey = "cookie-consent-status";
        if (localStorage.getItem(consentKey) || document.getElementById("cookie-consent-banner")) return;

        document.body.insertAdjacentHTML(
            "beforeend",
            `
            <section id="cookie-consent-banner" role="dialog" aria-live="polite" aria-label="Informasjon om informasjonskapsler">
                <div class="cookie-consent-content">
                    <p>Vi bruker informasjonskapsler for å forbedre brukeropplevelsen på nettsiden.</p>
                    <div class="cookie-consent-actions">
                        <button type="button" class="btn btn-primary" data-cookie-action="accept">Godta</button>
                        <button type="button" class="btn btn-outline" data-cookie-action="decline">Avslå</button>
                        <a href="privacy-policy.html">Les personvernerklæring</a>
                    </div>
                </div>
            </section>
            `
        );

        const banner = document.getElementById("cookie-consent-banner");
        if (!banner) return;

        banner.querySelectorAll("[data-cookie-action]").forEach((button) => {
            button.addEventListener("click", () => {
                const action = button.getAttribute("data-cookie-action") || "decline";
                localStorage.setItem(consentKey, action);
                banner.remove();
            });
        });
    };

    const initContactForm = () => {
        const form = document.querySelector("[data-contact-form]");
        if (!(form instanceof HTMLFormElement)) return;

        const status = form.querySelector("[data-form-status]");
        const submitButton = form.querySelector("button[type='submit']");
        const nextField = form.querySelector("input[name='_next']");
        const ajaxEndpoint = "https://formsubmit.co/ajax/tryggoppforing@outlook.com";
        const fallbackEmail = "tryggoppforing@outlook.com";

        const setStatus = (type, message) => {
            if (!(status instanceof HTMLElement)) return;
            status.className = `form-status is-visible is-${type}`;
            status.innerHTML = message;
        };

        const setSubmitting = (isSubmitting) => {
            if (!(submitButton instanceof HTMLButtonElement)) return;
            submitButton.disabled = isSubmitting;
            submitButton.textContent = isSubmitting ? "Sender..." : "Send melding";
        };

        form.addEventListener("submit", async (event) => {
            event.preventDefault();

            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            const honey = form.querySelector("input[name='_honey']");
            if (honey instanceof HTMLInputElement && honey.value.trim()) return;

            setSubmitting(true);
            setStatus("success", "Sender meldingen din...");

            const controller = new AbortController();
            const timeout = window.setTimeout(() => controller.abort(), 15000);

            try {
                const response = await fetch(ajaxEndpoint, {
                    method: "POST",
                    body: new FormData(form),
                    headers: { Accept: "application/json" },
                    signal: controller.signal
                });

                window.clearTimeout(timeout);

                let result = {};
                try {
                    result = await response.json();
                } catch (error) {
                    result = {};
                }

                if (!response.ok || result.success === false) {
                    throw new Error(result.message || "FormSubmit svarte ikke med OK.");
                }

                const nextUrl = form.dataset.next || (nextField instanceof HTMLInputElement ? nextField.value : "thank-you.html");
                window.location.href = nextUrl || "thank-you.html";
            } catch (error) {
                window.clearTimeout(timeout);
                setStatus(
                    "error",
                    `Meldingstjenesten svarer ikke akkurat n&aring;. Pr&oslash;v igjen om litt, eller send e-post direkte til <a href="mailto:${fallbackEmail}">${fallbackEmail}</a>.`
                );
                setSubmitting(false);
            }
        });
    };

    const initQuickContactWidgets = () => {
        if (document.getElementById("contact-widget-stack")) return;

        document.body.insertAdjacentHTML(
            "beforeend",
            `
            <div id="contact-widget-stack" aria-label="Hurtig kontakt">
                <div id="email-panel" class="quick-widget-panel" hidden>
                    <strong>Send oss en e-post</strong>
                    <p>Vi håndterer alle henvendelser via e-post for rask og ryddig oppfølging.</p>
                    <a href="mailto:tryggoppforing@outlook.com" class="btn btn-accent">Skriv e-post</a>
                </div>
                <button id="email-toggle" type="button" class="quick-widget-btn email-btn" aria-expanded="false" aria-controls="email-panel" aria-label="Åpne e-postkontakt">
                    <i data-lucide="mail"></i>
                </button>

                <div id="ai-bot-panel" class="quick-widget-panel ai-bot-panel" hidden>
                    <div class="ai-bot-header">
                        <strong>TryggOppføring AI</strong>
                        <span>Velg et spørsmål</span>
                    </div>
                    <div class="ai-question-list">
                        <button type="button" data-answer="Vi bygger moderne bedriftsnettsider med mobiltilpasset design, SEO-struktur, tydelige kontaktpunkter og løpende vedlikehold.">Hva tilbyr dere?</button>
                        <button type="button" data-answer="En vanlig bedriftsnettside tar ofte 2-4 uker, avhengig av innhold, antall sider og hvor raskt vi får tilbakemeldinger.">Hvor lang tid tar en nettside?</button>
                        <button type="button" data-answer="AI-assistenten kan svare på spørsmål, ta imot bestillinger og hjelpe restauranter når telefonen er opptatt eller personalet er i rush.">Hvordan fungerer AI-assistenten?</button>
                        <button type="button" data-answer="Ja. Vi kan starte med en uforpliktende vurdering og anbefale en løsning som passer bedriften, budsjettet og målene dine.">Kan vi få et tilbud?</button>
                        <button type="button" data-answer="Ja, vi tilbyr både engangsløsninger og fast vedlikehold med oppdateringer, sikkerhet og løpende forbedringer.">Tilbyr dere vedlikehold?</button>
                        <button type="button" data-answer="Absolutt. Vi kan oppgradere eksisterende sider med nytt design, bedre struktur og raskere ytelse uten å starte helt på nytt.">Kan dere forbedre eksisterende nettside?</button>
                        <button type="button" data-answer="Ja, alle nettsider leveres med grunnleggende SEO-oppsett: metadata, struktur, internlenking og ytelsesoptimalisering.">Er nettsiden SEO-optimalisert?</button>
                        <button type="button" data-answer="Vi tilbyr norsk support via e-post. Du får raske svar og tydelige neste steg når du trenger hjelp.">Hvordan fungerer support?</button>
                        <button type="button" data-answer="Ja, AI-assistenten kan settes opp til å håndtere norsk, engelsk og flere språk basert på målgruppen deres.">Kan AI snakke flere språk?</button>
                        <button type="button" data-answer="For å starte trenger vi kort informasjon om tjenester, målgruppe, ønsket stil og kontaktpunkter. Vi hjelper deg med resten.">Hva trenger dere for å starte prosjektet?</button>
                    </div>
                    <div id="ai-bot-answer">Klikk på et spørsmål for å se svaret her.</div>
                    <div class="ai-bot-input-wrap">
                        <input id="ai-bot-input" type="text" placeholder="Skriv et spørsmål..." aria-label="Skriv spørsmål til boten">
                        <button id="ai-bot-send" type="button" class="btn btn-accent">Send</button>
                    </div>
                    <a href="contact.html" class="btn btn-primary">Kontakt oss</a>
                </div>
                <button id="ai-bot-toggle" type="button" class="quick-widget-btn ai-btn" aria-expanded="false" aria-controls="ai-bot-panel" aria-label="Åpne AI spørsmål">
                    <i data-lucide="bot"></i>
                </button>
            </div>
            `
        );

        const emailToggle = document.getElementById("email-toggle");
        const emailPanel = document.getElementById("email-panel");
        const aiToggle = document.getElementById("ai-bot-toggle");
        const aiPanel = document.getElementById("ai-bot-panel");
        const aiAnswer = document.getElementById("ai-bot-answer");
        const aiInput = document.getElementById("ai-bot-input");
        const aiSend = document.getElementById("ai-bot-send");
        if (!emailToggle || !emailPanel || !aiToggle || !aiPanel || !aiAnswer || !aiInput || !aiSend) return;

        const closePanels = () => {
            emailPanel.hidden = true;
            aiPanel.hidden = true;
            emailToggle.setAttribute("aria-expanded", "false");
            aiToggle.setAttribute("aria-expanded", "false");
        };

        emailToggle.addEventListener("click", () => {
            const nextOpen = emailPanel.hidden;
            closePanels();
            emailPanel.hidden = !nextOpen;
            emailToggle.setAttribute("aria-expanded", String(nextOpen));
        });

        aiToggle.addEventListener("click", () => {
            const nextOpen = aiPanel.hidden;
            closePanels();
            aiPanel.hidden = !nextOpen;
            aiToggle.setAttribute("aria-expanded", String(nextOpen));
        });

        aiPanel.querySelectorAll("[data-answer]").forEach((button) => {
            button.addEventListener("click", () => {
                aiPanel.querySelectorAll("[data-answer]").forEach((btn) => btn.classList.remove("active"));
                button.classList.add("active");
                aiAnswer.textContent = button.getAttribute("data-answer") || "";
            });
        });

        const botKnowledge = [
            { keywords: ["pris", "koster", "kostnad", "budsjett"], answer: "Pris avhenger av løsning og omfang. Send oss en kort beskrivelse, så får du et konkret og uforpliktende tilbud." },
            { keywords: ["tid", "hvor lang", "levering", "uke"], answer: "En vanlig bedriftsnettside leveres ofte på 2-4 uker. Vi gir tydelig plan etter første samtale." },
            { keywords: ["ai", "assistent", "restaurant", "bestilling"], answer: "AI-assistenten kan svare kunder, håndtere spørsmål og ta bestillinger hele døgnet." },
            { keywords: ["support", "hjelp", "kontakt"], answer: "Du kan kontakte oss på tryggoppforing@outlook.com, så svarer vi raskt med neste steg." },
            { keywords: ["seo", "google", "synlighet"], answer: "Ja, vi bygger med SEO-struktur, metadata og ytelse slik at siden står bedre i søk." }
        ];

        const answerUserQuestion = () => {
            const raw = aiInput.value.trim();
            if (!raw) return;

            const question = raw.toLowerCase();
            const match = botKnowledge.find((item) => item.keywords.some((keyword) => question.includes(keyword)));
            aiAnswer.textContent = match
                ? match.answer
                : "Takk for spørsmålet. Vi svarer gjerne mer konkret via kontaktsiden eller e-post: tryggoppforing@outlook.com.";
            aiInput.value = "";
        };

        aiSend.addEventListener("click", answerUserQuestion);
        aiInput.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                event.preventDefault();
                answerUserQuestion();
            }
        });

        document.addEventListener("click", (event) => {
            const target = event.target;
            if (!(target instanceof Element)) return;
            if (!target.closest("#contact-widget-stack")) {
                closePanels();
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") closePanels();
        });

        createIcons();
    };

    createIcons();
    initBrandLogos();
    initMobileNav();
    initHeaderScroll();
    initSplashScreen();
    initScrollReveal();
    initAccessibilityPanel();
    initCookieConsent();
    initContactForm();
    initQuickContactWidgets();
});
