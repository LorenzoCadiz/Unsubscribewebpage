// ── Unsubscribe Confirmation Page — main.js ──────────────────

(function () {
  'use strict';

  // Pull email from query param (?email=...) for personalisation
  // In production this would be set by the TD delivery system
  function getQueryParam(name) {
    var params = new URLSearchParams(window.location.search);
    return params.get(name);
  }

  var email = getQueryParam('email');
  var emailDisplay = document.getElementById('email-display');
  if (emailDisplay && email) {
    emailDisplay.textContent = decodeURIComponent(email);
  }

  // Re-subscribe toggle
  var resubscribeBtn   = document.getElementById('resubscribe-btn');
  var resubscribePanel = document.getElementById('resubscribe-panel');
  var resubscribedState = document.getElementById('resubscribed-state');

  if (resubscribeBtn && resubscribePanel && resubscribedState) {
    resubscribeBtn.addEventListener('click', function () {
      // Simulate API call — swap panels
      resubscribePanel.classList.add('hidden');
      resubscribedState.classList.remove('hidden');
    });
  }
})();
