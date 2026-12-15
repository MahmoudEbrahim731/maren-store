/**
 * auth.js — Login, Registration, Password visibility toggles, Demo Member Session,
 * and About Page Contact Form validation.
 */
(function (global) {
  'use strict';

  function initPasswordToggles() {
    var btns = document.querySelectorAll('[data-toggle-password]');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-toggle-password');
        var input = document.getElementById(targetId);
        if (!input) return;
        var show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.textContent = show ? 'Hide' : 'Show';
        btn.setAttribute('aria-pressed', show ? 'true' : 'false');
      });
    });
  }

  function setError(id, msg) {
    var input = document.getElementById(id);
    var err = document.getElementById(id + '-error');
    if (input) input.classList.toggle('is-invalid', Boolean(msg));
    if (err) err.textContent = msg || '';
    return Boolean(msg);
  }

  function initLoginPage() {
    var form = document.getElementById('login-form');
    var card = document.getElementById('login-form-card');
    var sessionCard = document.getElementById('member-session-card');
    if (!form) return;

    function renderSessionState() {
      var user = global.MarenStore.getUser();
      if (user && sessionCard && card) {
        card.style.display = 'none';
        sessionCard.style.display = 'block';
        var nameOut = document.getElementById('session-user-name');
        var emailOut = document.getElementById('session-user-email');
        var lineOut = document.getElementById('session-user-line');
        var ordersOut = document.getElementById('session-orders-list');
        if (nameOut) nameOut.textContent = user.name;
        if (emailOut) emailOut.textContent = user.email;
        if (lineOut) lineOut.textContent = user.preferredLine || 'Streetwear & Casual';
        if (ordersOut) {
          var orders = global.MarenStore.getOrders();
          ordersOut.innerHTML = orders.length
            ? orders.map(function (o) {
                return '<li style="padding:10px 0;border-bottom:1px solid var(--border-hairline);display:flex;justify-content:space-between;font-size:13px;"><span><strong>' + o.id + '</strong> · ' + o.date + '</span><span class="tabular-nums">' + global.MarenStore.formatMoney(o.total) + '</span></li>';
              }).join('')
            : '<li style="color:var(--text-muted);font-size:13px;">No orders placed yet in this browser.</li>';
        }
      } else if (sessionCard && card) {
        card.style.display = 'block';
        sessionCard.style.display = 'none';
      }
    }

    var logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        global.MarenStore.logoutUser();
        global.MarenStore.notify('Signed out of your MAREN session.');
        renderSessionState();
      });
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var emailEl = document.getElementById('login-email');
      var passEl = document.getElementById('login-password');
      var email = emailEl ? emailEl.value.trim() : '';
      var pass = passEl ? passEl.value : '';

      var badEmail = setError('login-email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Enter a valid email address.');
      var badPass = setError('login-password', pass.length >= 6 ? '' : 'Password must be at least 6 characters.');

      if (badEmail && emailEl) { emailEl.focus(); return; }
      if (badPass && passEl) { passEl.focus(); return; }

      var existing = null;
      try {
        var raw = global.localStorage.getItem('maren_registered_' + email.toLowerCase());
        if (raw) existing = JSON.parse(raw);
      } catch (err) {}

      var user = existing || {
        name: email.split('@')[0].replace(/[._-]/g, ' '),
        email: email,
        preferredLine: 'Streetwear, Sportswear & Casual'
      };
      global.MarenStore.setUser(user);
      global.MarenStore.notify('Signed in as ' + user.name + '.');
      renderSessionState();
    });

    renderSessionState();
  }

  function initRegisterPage() {
    var form = document.getElementById('register-form');
    if (!form) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var nameEl = document.getElementById('reg-name');
      var emailEl = document.getElementById('reg-email');
      var lineEl = document.getElementById('reg-line');
      var passEl = document.getElementById('reg-password');
      var confirmEl = document.getElementById('reg-confirm');

      var checks = [
        { el: nameEl, bad: setError('reg-name', nameEl.value.trim().length >= 2 ? '' : 'Enter your full name.') },
        { el: emailEl, bad: setError('reg-email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim()) ? '' : 'Enter a valid email address.') },
        { el: passEl, bad: setError('reg-password', passEl.value.length >= 6 ? '' : 'Use at least 6 characters.') },
        { el: confirmEl, bad: setError('reg-confirm', confirmEl.value === passEl.value && confirmEl.value.length > 0 ? '' : 'Passwords must match.') }
      ];

      var firstBad = checks.find(function (c) { return c.bad; });
      if (firstBad && firstBad.el) {
        firstBad.el.focus();
        return;
      }

      var user = {
        name: nameEl.value.trim(),
        email: emailEl.value.trim(),
        preferredLine: lineEl ? lineEl.value : 'Streetwear'
      };

      try {
        global.localStorage.setItem('maren_registered_' + user.email.toLowerCase(), JSON.stringify(user));
      } catch (err) {}

      global.MarenStore.setUser(user);
      global.MarenStore.notify('Account created. Welcome to MAREN, ' + user.name + '.');
      global.location.href = 'login.html';
    });
  }

  function initAboutContactForm() {
    var form = document.getElementById('contact-form');
    var statusEl = document.getElementById('contact-form-status');
    if (!form) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var nameEl = document.getElementById('contact-name');
      var emailEl = document.getElementById('contact-email');
      var msgEl = document.getElementById('contact-message');

      var badName = setError('contact-name', nameEl.value.trim().length >= 2 ? '' : 'Enter your name.');
      var badEmail = setError('contact-email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim()) ? '' : 'Enter a valid email address.');
      var badMsg = setError('contact-message', msgEl.value.trim().length >= 10 ? '' : 'Include at least 10 characters in your inquiry.');

      if (badName) { nameEl.focus(); return; }
      if (badEmail) { emailEl.focus(); return; }
      if (badMsg) { msgEl.focus(); return; }

      if (statusEl) {
        statusEl.textContent = 'Thank you, ' + nameEl.value.trim() + '. Our menswear styling team will reply to ' + emailEl.value.trim() + ' within one business day.';
      }
      global.MarenStore.notify('Message sent to MAREN Client Care.');
      form.reset();
    });
  }

  function init() {
    initPasswordToggles();
    initLoginPage();
    initRegisterPage();
    initAboutContactForm();
  }

  global.MarenAuth = { init: init };
})(window);
