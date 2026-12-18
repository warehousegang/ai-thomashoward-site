// Shared header, footer and outside links, driven by config.js.
{
  const S = window.SITE || {};
  const here = location.pathname.split('/').pop() || 'index.html';
  const book = S.booking || S.linkedin;
  const links = [["audit.html","The audit"],["about.html","About"],["checklist.html","Free checklist"]];
  if (S.portfolio) links.push([S.portfolio, "Portfolio"]);

  const head = document.querySelector('header');
  if (head) head.innerHTML = `<div class="w"><a class="brand" href="index.html">${S.name} · Applied AI</a><nav>${
    links.map(([h,t]) => `<a class="hide" href="${h}"${h===here?' aria-current="page"':''}>${t}</a>`).join('')
  }<a class="btn" data-book href="#">Book a call</a></nav></div>`;

  const foot = document.querySelector('footer');
  if (foot) foot.innerHTML = `<div class="w"><span>${S.name} · ${S.tagline}</span><span><a href="${S.linkedin}">LinkedIn</a>${
    S.portfolio ? ` · <a href="${S.portfolio}">Portfolio</a>` : ''}${S.email ? ` · ${S.email}` : ''} · <a href="privacy.html">Privacy</a></span></div>`;

  document.querySelectorAll('[data-book]').forEach(a => { a.href = book; });
  document.querySelectorAll('[data-portfolio]').forEach(a => {
    if (S.portfolio) a.href = S.portfolio; else a.hidden = true;
  });

  // Email signup: posts to Kit when kitFormAction is set.
  document.querySelectorAll('form.signup').forEach(f => {
    const msg = f.parentElement.querySelector('.msg');
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const email = f.querySelector('input[type=email]').value.trim();
      if (!S.kitFormAction) { msg.textContent = 'Signup opens soon. Connect on LinkedIn in the meantime.'; return; }
      try {
        await fetch(S.kitFormAction, { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ email_address: email }) });
        msg.textContent = 'Almost done: click the confirm link in the email we just sent. If you don\'t see it in a few minutes, check your spam or junk folder and mark it as not spam.';
        f.reset();
      } catch { msg.textContent = 'Something went wrong. Please try again.'; }
    });
  });
}
