// The contact form on both pages. Messages go to a private Google Form, which emails its owner about each new one.
// KEY is the Google Form's public id, so no email address appears anywhere on the site. FIELDS are its question ids.
// Google doesn't let another site read its reply, so only a failed connection shows as an error.
// While KEY is empty, visitors get the LinkedIn link instead of a form that can't send.
const KEY = '1FAIpQLSf8v8Vptva_jf75jZ-8lEcLN9W4_ie1OJprPdmQn2yPnMKq3Q', FIELDS = { name: 'entry.246018556', email: 'entry.816512025', message: 'entry.840705716' };
export const READY = !!KEY;
const LINKEDIN = 'https://www.linkedin.com/in/arifjamaluddin/';
const CSS = `.reach p{margin:0 0 12px}.reach form{display:grid;gap:12px;margin:0}.reach label{display:grid;gap:4px;font-weight:700}
.reach input,.reach textarea{font:400 17px/1.4 Figtree,system-ui,sans-serif;width:100%;padding:9px 12px;border:2px solid #8b80b8;border-radius:12px;background:#fff;color:#2a1a63}
.reach textarea{min-height:104px;resize:vertical}@media(max-width:640px){.reach textarea{min-height:72px}}.reach input:focus,.reach textarea:focus{outline:3px solid #2a7fcf;outline-offset:0;border-color:#2a1a63}
.reach .trap{position:absolute;left:-9999px}.reach button,.reach .out{justify-self:start;display:inline-flex!important;align-items:center;font:700 17px/1 Figtree,system-ui,sans-serif;min-height:46px;padding:0 22px!important;border:0;border-radius:23px;background:#d92f45;color:#fff!important;cursor:pointer;text-decoration:none}
.reach button:hover,.reach .out:hover{background:#b92138}.reach button:disabled{opacity:.6;cursor:default}.reach .acts{display:flex;flex-wrap:wrap;gap:8px}.reach .acts>*{font-size:15px;padding:0 14px!important}.reach .out.alt{background:#fff;color:#2a1a63!important;box-shadow:inset 0 0 0 2px #2a1a63}.reach .out.alt:hover{background:#ece9f7}.reach .note{margin:0;min-height:1.5em;font-weight:700}.reach .note:empty{display:none}`;
export function mountForm(box, key = globalThis.__formKey || KEY) {
  const el = (t, o, ...kids) => { const e = Object.assign(document.createElement(t), o); e.append(...kids); return e; };
  if (!document.getElementById('reach-css')) document.head.append(el('style', { id: 'reach-css', textContent: CSS }));
  box.classList.add('reach');
  if (!key) { box.replaceChildren(el('p', { textContent: 'Working on something, or want to go surfing? Say hello.' }), el('a', { className: 'out', href: LINKEDIN, textContent: 'Message me on LinkedIn' })); return; }
  const name = el('input', { name: 'name', autocomplete: 'name', required: true, maxLength: 100 }), email = el('input', { name: 'email', type: 'email', autocomplete: 'email', required: true, maxLength: 200 }), text = el('textarea', { name: 'message', required: true, maxLength: 4000 });
  const trap = el('input', { type: 'checkbox', name: 'botcheck', className: 'trap', tabIndex: -1 }); trap.setAttribute('aria-hidden', 'true');
  const send = el('button', { type: 'submit', textContent: 'Send message' }), note = el('p', { className: 'note' }); note.setAttribute('role', 'status');
  const alt = () => el('a', { className: 'out alt', href: LINKEDIN, textContent: 'Message on LinkedIn' });
  const form = el('form', {}, el('label', {}, 'Your name', name), el('label', {}, 'Your email, so I can reply', email), el('label', {}, 'Message', text), trap, el('div', { className: 'acts' }, send, alt()), note);
  form.onsubmit = async e => {
    e.preventDefault(); if (trap.checked) return; send.disabled = true; send.textContent = 'Sending'; note.textContent = '';
    try {
      await fetch(`https://docs.google.com/forms/d/e/${key}/formResponse`, { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ [FIELDS.name]: name.value, [FIELDS.email]: email.value, [FIELDS.message]: text.value }) });
      const again = el('button', { type: 'button', textContent: 'Write another' }); again.onclick = () => { form.reset(); box.replaceChildren(form); name.focus({ preventScroll: true }); };
      const done = el('p', { tabIndex: -1 }, el('strong', { textContent: `Sent. Thanks, ${name.value}!` }), ' I’ll reply by email.'); box.replaceChildren(done, el('div', { className: 'acts' }, again, alt())); done.focus({ preventScroll: true });
      dispatchEvent(new Event('message-sent'));
    } catch (err) { console.error(err); note.replaceChildren('That didn’t send. Your message is still here, so try again, or ', el('a', { href: LINKEDIN, textContent: 'use LinkedIn' }), '.'); }
    send.disabled = false; send.textContent = 'Send message';
  };
  box.replaceChildren(form);
}
