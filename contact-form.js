// Contact page: menu, small UI behaviour, and the form itself.
// The message is delivered by Web3Forms straight to Ahmed's inbox, from this page.
(function () {
  'use strict';

  var WEB3FORMS_ACCESS_KEY = 'ed940e1c-04af-412f-8db9-115cd2c06a2d';

  /* ---------- mobile menu ---------- */
  var toggle = document.getElementById('burger');
  var menu = document.getElementById('menu');

  function setOpen(open) {
    if (!toggle || !menu) return;
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setOpen(false);
    });
  }

  /* ---------- floating buttons ---------- */
  var toTop = document.getElementById('topbtn');
  var whatsapp = document.querySelector('.whatsapp');

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (toTop) toTop.classList.toggle('show', y > 600);
    if (whatsapp) whatsapp.classList.toggle('show', y > 200);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- contact form ---------- */
  var form = document.getElementById('contact-form');
  if (!form) return;

  var button = document.getElementById('submit-btn');
  var status = document.getElementById('form-status');
  var idleText = status ? status.textContent.trim() : '';

  function say(text, state) {
    if (!status) return;
    status.textContent = text;
    status.className = 'form-note' + (state ? ' is-' + state : '');
  }

  form.addEventListener('submit', async function (event) {
    event.preventDefault();

    var name = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      say('Name, email and a message are all needed.', 'error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      say('That email address does not look complete.', 'error');
      return;
    }

    button.disabled = true;
    var label = button.textContent;
    button.textContent = 'Sending...';
    say('Sending...', null);

    try {
      var response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: 'Portfolio contact from ' + name,
          name: name,
          email: email,
          message: message
        })
      });

      var result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || 'send-failed');

      form.reset();
      button.textContent = 'Sent';
      say('Sent. I read every message and answer within a day.', 'ok');
      window.setTimeout(function () {
        button.textContent = label;
        button.disabled = false;
        say(idleText, null);
      }, 6000);
    } catch (error) {
      button.textContent = label;
      button.disabled = false;
      say('That did not go through. Email ah.sobhy07@gmail.com or message me on WhatsApp.', 'error');
    }
  });
})();
