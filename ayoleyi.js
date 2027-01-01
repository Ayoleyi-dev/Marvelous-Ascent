/* The two buttons under the message to forward. The words live in ayoleyi/index.html (#message). */
(() => {
  'use strict';
  const message = document.getElementById('message');
  const copy = document.getElementById('copy');
  const status = document.getElementById('copy-status');
  if (!message || !copy || !status) return;
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(message.textContent.trim());
      status.textContent = 'Copied. Paste it into any chat.';
    } catch (_) {
      // Some in-app browsers block copying, so select the words instead.
      getSelection().selectAllChildren(message);
      status.textContent = 'The message is selected. Press and hold it to copy.';
    }
  });
})();
