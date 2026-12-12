(() => {
    'use strict';
    const backdrop = document.getElementById('modalBackdrop');
    const dialog = document.getElementById('marketingDialog');
    const opener = document.getElementById('openModal');
    const close = document.getElementById('closeModal');
    const landing = document.querySelector('.landing');
    if (backdrop && dialog && opener && close) {
        let previousOverflow = '';
        const show = () => {
            if (!backdrop.hidden) return;
            previousOverflow = document.body.style.overflow;
            backdrop.hidden = false;
            opener.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
            if (landing) landing.inert = true;
            close.focus();
        };
        const hide = () => {
            if (backdrop.hidden) return;
            backdrop.hidden = true;
            if (landing) landing.inert = false;
            document.body.style.overflow = previousOverflow;
            opener.setAttribute('aria-expanded', 'false');
            opener.focus();
        };
        opener.addEventListener('click', event => { event.preventDefault(); show(); });
        opener.addEventListener('keydown', event => { if (event.key === ' ') { event.preventDefault(); show(); } });
        backdrop.querySelectorAll('[data-close-modal]').forEach(button => button.addEventListener('click', hide));
        backdrop.addEventListener('click', event => { if (event.target === backdrop) hide(); });
        document.addEventListener('keydown', event => {
            if (backdrop.hidden) return;
            if (event.key === 'Escape') { event.preventDefault(); hide(); }
            if (event.key === 'Tab') {
                const buttons = [...dialog.querySelectorAll('button:not([disabled]), a[href], [tabindex="0"]')];
                const first = buttons[0], last = buttons[buttons.length - 1];
                if (!first) { event.preventDefault(); dialog.focus(); return; }
                if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
                else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
            }
        });
    }
    // Use Calendly's popup when available; otherwise the normal link still works.
    const booking = document.getElementById('bookingLink');
    if (booking) booking.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        if (typeof window.Calendly?.initPopupWidget !== 'function') return;
        try {
            window.Calendly.initPopupWidget({ url: booking.href });
            event.preventDefault();
        } catch (error) {
            console.warn('Calendly popup unavailable; opening booking link.', error);
        }
    });
})();
