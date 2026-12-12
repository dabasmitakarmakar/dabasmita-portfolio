// =========================================
// Dabasmita's Assistant: a small chat widget that answers common questions
// from the site's own content. No AI service, no data leaves the page.
// To change an answer, edit the ANSWERS list below.
// =========================================
(function () {
    const BOOK_URL = 'https://calendar.app.google/QCSGcgBmVAa1bjWG8';
    const EMAIL = 'dabasmitakarmakar.01@gmail.com';
    const INSTAGRAM = 'https://www.instagram.com/dabasmita24fps/';
    const whatsappUrl = () => {
        const digits = (window.CONTACT && window.CONTACT.whatsappNumber || '').replace(/\D/g, '');
        const text = (window.CONTACT && window.CONTACT.whatsappMessage) || '';
        return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}` : BOOK_URL;
    };

    // Buttons that can be attached to an answer
    const ACTIONS = {
        book: () => ({ label: '📞 Book a call', href: BOOK_URL }),
        whatsapp: () => ({ label: '💬 Text me on WhatsApp', href: whatsappUrl() }),
        pricing: () => ({ label: 'See packages', scroll: '#pricing' }),
        work: () => ({ label: 'Watch my work', scroll: '#featured-work' }),
        process: () => ({ label: 'See the process', scroll: '#process' }),
        email: () => ({ label: '✉️ Email me', href: `mailto:${EMAIL}` }),
    };

    // Each answer: keywords to match, the reply, and optional buttons
    const ANSWERS = [
        {
            id: 'pricing',
            keys: ['price', 'pricing', 'cost', 'charge', 'rate', 'budget', 'package', 'plan', 'how much', 'fee', 'dollar', '$', 'pay', 'expensive', 'cheap', 'afford'],
            text: 'Here are my monthly packages:<br><br>' +
                '<b>Basic: from $149</b><br>4 short-form videos, captions, clean cuts, 1 revision each.<br><br>' +
                '<b>Standard: from $349</b> (most popular)<br>8 short-form videos, stronger hooks, b-roll, sound design, 2 revisions each.<br><br>' +
                '<b>Premium: from $649</b><br>12 to 16 videos, motion graphics, premium captions, priority delivery, 3 revisions each.<br><br>' +
                'Need something different? I also do custom plans.',
            actions: ['pricing', 'book'],
        },
        {
            id: 'delivery',
            keys: ['delivery', 'deliver', 'turnaround', 'how long', 'how fast', 'deadline', 'time', 'days', 'urgent', 'quick', 'fast', 'rush', 'when'],
            text: 'Delivery depends on the plan:<br><br>' +
                '• <b>Basic:</b> 3 to 5 days per video<br>' +
                '• <b>Standard:</b> 2 to 4 days per video<br>' +
                '• <b>Premium:</b> 24 to 72 hours, depending on complexity<br><br>' +
                'Have a tight deadline? Message me and we can work it out.',
            actions: ['whatsapp'],
        },
        {
            id: 'services',
            keys: ['service', 'what do you', 'what kind', 'type of video', 'edit what', 'offer', 'talking head', 'reel', 'short', 'tiktok', 'podcast', 'youtube', 'long form', 'long-form', 'motion', 'graphics', 'caption', 'b-roll', 'broll', 'sound'],
            text: 'I edit:<br><br>' +
                '🎙️ <b>Talking-head videos</b> for coaches, creators and personal brands<br>' +
                '📱 <b>Reels, Shorts and TikToks</b> built to stop the scroll<br>' +
                '🎧 <b>Podcasts and long-form YouTube</b> with clean cuts and audio cleanup<br>' +
                '✨ <b>Motion graphics and polish:</b> animated text, b-roll, sound design',
            actions: ['work', 'book'],
        },
        {
            id: 'process',
            keys: ['how it work', 'how does it work', 'process', 'steps', 'start', 'get started', 'begin', 'workflow', 'how do we'],
            text: 'It\'s simple:<br><br>' +
                '<b>1.</b> You send your footage, references and goals.<br>' +
                '<b>2.</b> I edit: story, cuts, captions, motion and sound.<br>' +
                '<b>3.</b> You review and send feedback.<br>' +
                '<b>4.</b> You get the final video, ready to upload.',
            actions: ['process', 'book'],
        },
        {
            id: 'footage',
            keys: ['send footage', 'send files', 'upload', 'share files', 'drive', 'dropbox', 'raw', 'file', 'footage'],
            text: 'You can share your footage with a Google Drive, Dropbox or any file-sharing link.',
            actions: ['whatsapp'],
        },
        {
            id: 'revisions',
            keys: ['revision', 'revise', 'change', 'feedback', 'edit again', 'not happy', 'fix'],
            text: 'Yes, every package includes revisions: 1 per video on Basic, 2 on Standard and 3 on Premium. Custom plans can include more.',
            actions: ['pricing'],
        },
        {
            id: 'brand',
            keys: ['brand', 'style', 'match', 'font', 'color', 'colour', 'reference', 'template', 'look'],
            text: 'Yes, I can match your brand style. Send me references, brand colors, fonts and past videos, and I\'ll follow them.',
            actions: ['book'],
        },
        {
            id: 'monthly',
            keys: ['monthly', 'one time', 'one-time', 'single video', 'project', 'long term', 'retainer', 'ongoing', 'contract'],
            text: 'Both work. You can book a one-time project or a monthly editing plan.',
            actions: ['pricing', 'book'],
        },
        {
            id: 'work',
            keys: ['portfolio', 'sample', 'example', 'see work', 'your work', 'previous', 'past work', 'show me', 'showreel', 'demo'],
            text: 'Take a look at my featured edits and recent work below.',
            actions: ['work'],
        },
        {
            id: 'tools',
            keys: ['software', 'premiere', 'after effects', 'tool', 'app', 'davinci', 'capcut', 'final cut', 'use to edit'],
            text: 'I edit in <b>Adobe Premiere Pro</b> and do motion graphics in <b>After Effects</b>.',
        },
        {
            id: 'book',
            keys: ['book', 'call', 'meeting', 'schedule', 'appointment', 'talk', 'discuss', 'hire', 'work with you', 'work together', 'collab'],
            text: 'Let\'s talk! Book a free call at a time that suits you, or message me on WhatsApp.',
            actions: ['book', 'whatsapp'],
        },
        {
            id: 'contact',
            keys: ['contact', 'whatsapp', 'email', 'mail', 'reach', 'message', 'dm', 'phone', 'number', 'instagram'],
            text: 'The fastest way to reach me is WhatsApp. You can also email me or book a call.',
            actions: ['whatsapp', 'email', 'book'],
        },
        {
            id: 'about',
            keys: ['who are you', 'about you', 'about', 'experience', 'yourself', 'dabasmita', 'background'],
            text: 'I\'m Dabasmita, a video editor (and Harry Potter fan 🪄). I help creators and brands turn raw footage into videos people actually want to watch, focusing on rhythm, emotion and clarity.',
            actions: ['work', 'book'],
        },
        {
            id: 'hello',
            keys: ['hi', 'hello', 'hey', 'salam', 'assalamualaikum', 'good morning', 'good evening', 'yo'],
            text: 'Hi! 👋 What would you like to know? Pick a topic below or type your question.',
        },
        {
            id: 'thanks',
            keys: ['thank', 'thanks', 'great', 'awesome', 'cool', 'perfect', 'ok', 'okay', 'nice', 'love', 'amazing', 'wow'],
            text: 'You\'re welcome! Anything else I can help with?',
        },
    ];

    const FALLBACK = {
        text: 'I\'m not sure about that one, but I\'d love to help! Message me directly and I\'ll get back to you.',
        actions: ['whatsapp', 'book'],
    };

    const CHIPS = [
        { label: '💰 Pricing', id: 'pricing' },
        { label: '⚡ Delivery time', id: 'delivery' },
        { label: '🎬 Services', id: 'services' },
        { label: '🛠️ How it works', id: 'process' },
        { label: '👀 See work', id: 'work' },
        { label: '📞 Book a call', id: 'book' },
    ];

    // Match a typed question to the best answer
    function findAnswer(question) {
        const q = ' ' + question.toLowerCase().replace(/[?!.,]/g, ' ').replace(/\s+/g, ' ') + ' ';
        let best = null;
        let bestScore = 0;
        ANSWERS.forEach(a => {
            let score = 0;
            a.keys.forEach(k => {
                // Short words must match as whole words ("hi" should not match "this")
                const hit = k.length <= 3 ? q.includes(' ' + k + ' ') : q.includes(k);
                if (hit) score += k.length > 4 ? 2 : 1;
            });
            if (score > bestScore) { bestScore = score; best = a; }
        });
        return best || FALLBACK;
    }

    // ---------- Build the widget ----------
    const root = document.createElement('div');
    root.className = 'assistant';
    root.innerHTML = `
        <div class="assistant-teaser" hidden>
            <button class="assistant-teaser-close" type="button" aria-label="Dismiss">&times;</button>
            <strong>Hi there! 👋</strong>
            <span>Need help with a video?</span>
            <small>Ask me anything.</small>
        </div>

        <section class="assistant-panel" role="dialog" aria-label="Dabasmita's Assistant" hidden>
            <header class="assistant-header">
                <img src="assets/memoji.png" alt="" class="assistant-avatar" width="40" height="40">
                <div class="assistant-title">
                    <strong>Dabasmita's Assistant</strong>
                    <span><i class="assistant-dot"></i> Online · usually replies instantly</span>
                </div>
                <button class="assistant-close" type="button" aria-label="Close chat">&times;</button>
            </header>
            <div class="assistant-messages" aria-live="polite"></div>
            <div class="assistant-chips"></div>
            <form class="assistant-form" autocomplete="off">
                <input type="text" class="assistant-input" placeholder="Type your question..." aria-label="Type your question" maxlength="300">
                <button type="submit" class="assistant-send" aria-label="Send">
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M3.4 20.4 21 12 3.4 3.6 3.4 10.2 15 12 3.4 13.8z"/></svg>
                </button>
            </form>
        </section>

        <button class="assistant-launcher" type="button" aria-label="Open chat with Dabasmita's assistant" aria-expanded="false">
            <img src="assets/memoji.png" alt="" width="64" height="64">
            <span class="assistant-badge" aria-hidden="true">1</span>
        </button>
    `;
    document.body.appendChild(root);

    const panel = root.querySelector('.assistant-panel');
    const launcher = root.querySelector('.assistant-launcher');
    const badge = root.querySelector('.assistant-badge');
    const teaser = root.querySelector('.assistant-teaser');
    const messages = root.querySelector('.assistant-messages');
    const chipsBox = root.querySelector('.assistant-chips');
    const form = root.querySelector('.assistant-form');
    const input = root.querySelector('.assistant-input');
    let started = false;

    const escapeHtml = (t) => t.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    function addMessage(html, from, actions) {
        const msg = document.createElement('div');
        msg.className = `assistant-msg ${from}`;
        msg.innerHTML = `<div class="assistant-bubble">${html}</div>`;
        if (actions && actions.length) {
            const row = document.createElement('div');
            row.className = 'assistant-actions';
            actions.forEach(key => {
                const a = ACTIONS[key]();
                const link = document.createElement('a');
                link.className = 'assistant-action';
                link.textContent = a.label;
                if (a.href) {
                    link.href = a.href;
                    if (!a.href.startsWith('mailto:')) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
                } else {
                    link.href = a.scroll;
                    link.addEventListener('click', (e) => {
                        e.preventDefault();
                        const target = document.querySelector(a.scroll);
                        const nav = document.querySelector('.navbar');
                        if (target) window.scrollTo({ top: target.offsetTop - (nav ? nav.offsetHeight : 0), behavior: 'smooth' });
                        if (window.innerWidth < 600) closePanel();
                    });
                }
                row.appendChild(link);
            });
            msg.appendChild(row);
        }
        messages.appendChild(msg);
        messages.scrollTop = messages.scrollHeight;
    }

    function reply(answer) {
        const typing = document.createElement('div');
        typing.className = 'assistant-msg bot';
        typing.innerHTML = '<div class="assistant-bubble assistant-typing"><span></span><span></span><span></span></div>';
        messages.appendChild(typing);
        messages.scrollTop = messages.scrollHeight;
        setTimeout(() => {
            typing.remove();
            addMessage(answer.text, 'bot', answer.actions);
        }, 650);
    }

    function ask(questionText, answer) {
        addMessage(escapeHtml(questionText), 'user');
        reply(answer || findAnswer(questionText));
    }

    CHIPS.forEach(c => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'assistant-chip';
        chip.textContent = c.label;
        chip.addEventListener('click', () => ask(c.label.replace(/^\S+\s/, ''), ANSWERS.find(a => a.id === c.id)));
        chipsBox.appendChild(chip);
    });

    function openPanel() {
        panel.hidden = false;
        requestAnimationFrame(() => panel.classList.add('is-open'));
        root.classList.add('is-open');
        launcher.setAttribute('aria-expanded', 'true');
        launcher.setAttribute('aria-label', 'Close chat');
        badge.hidden = true;
        hideTeaser();
        if (!started) {
            started = true;
            addMessage('Hi! 👋 I\'m Dabasmita\'s assistant.<br>How can I help you today? Pick an option below or type your question.', 'bot');
        }
        if (window.matchMedia('(hover: hover)').matches) setTimeout(() => input.focus(), 250);
    }
    function closePanel() {
        panel.classList.remove('is-open');
        root.classList.remove('is-open');
        launcher.setAttribute('aria-expanded', 'false');
        launcher.setAttribute('aria-label', "Open chat with Dabasmita's assistant");
        setTimeout(() => { if (!panel.classList.contains('is-open')) panel.hidden = true; }, 250);
    }
    function hideTeaser() {
        teaser.hidden = true;
        try { sessionStorage.setItem('assistantTeaserSeen', '1'); } catch (e) { /* private mode */ }
    }

    launcher.addEventListener('click', () => (panel.classList.contains('is-open') ? closePanel() : openPanel()));
    root.querySelector('.assistant-close').addEventListener('click', closePanel);
    teaser.addEventListener('click', (e) => {
        if (e.target.closest('.assistant-teaser-close')) hideTeaser();
        else openPanel();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && panel.classList.contains('is-open')) { closePanel(); launcher.focus(); }
    });
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = input.value.trim();
        if (!q) return;
        input.value = '';
        ask(q);
    });

    // Friendly greeting bubble, once per visit
    let seen = false;
    try { seen = sessionStorage.getItem('assistantTeaserSeen') === '1'; } catch (e) { /* private mode */ }
    if (!seen) {
        setTimeout(() => { if (!panel.classList.contains('is-open')) teaser.hidden = false; }, 4000);
    }
})();
