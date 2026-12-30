// The contact form on both pages. Messages go through Web3Forms, which forwards them by email.
// KEY is Web3Forms' public form key. It stands in for the address, so no email address appears anywhere on the site.
// While KEY is empty, visitors get the LinkedIn link instead of a form that can't send.
const KEY = '';
export const READY = !!KEY;
const LINKEDIN = 'https://www.linkedin.com/in/arifjamaluddin/';
const CSS = `.reach p{margin:0 0 12px}.reach form{display:grid;gap:12px;margin:0}.reach label{display:grid;gap:4px;font-weight:700}
.reach input,.reach textarea{font:400 17px/1.4 Figtree,system-ui,sans-serif;width:100%;padding:9px 12px;border:2px solid #8b80b8;border-radius:12px;background:#fff;color:#2a1a63}
.reach textarea{min-height:104px;resize:vertical}@media(max-width:640px){.reach textarea{min-height:72px}}.reach input:focus,.reach textarea:focus{outline:3px solid #2a7fcf;outline-offset:0;border-color:#2a1a63}
.reach .trap{position:absolute;left:-9999px}.reach button,.reach .out{justify-self:start;display:inline-flex!important;align-items:center;font:700 17px/1 Figtree,system-ui,sans-serif;min-height:46px;padding:0 22px!important;border:0;border-radius:23px;background:#d92f45;color:#fff!important;cursor:pointer;text-decoration:none}
.reach button:hover,.reach .out:hover{background:#b92138}.reach button:disabled{opacity:.6;cursor:default}.reach .note{margin:0;min-height:1.5em;font-weight:700}.reach .note:empty{display:none}`;
export function mountForm(box, key = globalThis.__formKey || KEY) {
  const el = (t, o, ...kids) => { const e = Object.assign(document.createElement(t), o); e.append(...kids); return e; };
  if (!document.getElementById('reach-css')) document.head.append(el('style', { id: 'reach-css', textContent: CSS }));
  box.classList.add('reach');
  if (!key) { box.replaceChildren(el('p', { textContent: 'Working on something, or want to go surfing? Say hello.' }), el('a', { className: 'out', href: LINKEDIN, textContent: 'Message me on LinkedIn' })); return; }
  const name = el('input', { name: 'name', autocomplete: 'name', required: true, maxLength: 100 }), email = el('input', { name: 'email', type: 'email', autocomplete: 'email', required: true, maxLength: 200 }), text = el('textarea', { name: 'message', required: true, maxLength: 4000 });
  const trap = el('input', { type: 'checkbox', name: 'botcheck', className: 'trap', tabIndex: -1 }); trap.setAttribute('aria-hidden', 'true');
  const send = el('button', { type: 'submit', textContent: 'Send message' }), note = el('p', { className: 'note' }); note.setAttribute('role', 'status');
  const form = el('form', {}, el('label', {}, 'Your name', name), el('label', {}, 'Your email, so I can reply', email), el('label', {}, 'Message', text), trap, send, note);
  form.onsubmit = async e => {
    e.preventDefault(); if (trap.checked) return; send.disabled = true; send.textContent = 'Sending'; note.textContent = '';
    try {
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ access_key: key, subject: `Website message from ${name.value}`, from_name: 'arifjamaluddin.github.io', name: name.value, email: email.value, message: text.value }) });
      if (!r.ok) throw new Error(r.status);
      const again = el('button', { type: 'button', textContent: 'Write another' }); again.onclick = () => { form.reset(); box.replaceChildren(form); name.focus({ preventScroll: true }); };
      const done = el('p', { tabIndex: -1 }, el('strong', { textContent: `Sent. Thanks, ${name.value}!` }), ' I’ll reply by email.'); box.replaceChildren(done, again); done.focus({ preventScroll: true });
      dispatchEvent(new Event('message-sent'));
    } catch (err) { console.error(err); note.replaceChildren('That didn’t send. Your message is still here, so try again, or ', el('a', { href: LINKEDIN, textContent: 'use LinkedIn' }), '.'); }
    send.disabled = false; send.textContent = 'Send message';
  };
  box.replaceChildren(form);
}
