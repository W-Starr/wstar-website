'use strict';
const copy = document.querySelector('#copy');
const status = document.querySelector('#copy-status');
if (copy && status && navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('https://www.wstartech.ng/nexus/register.html');
      status.textContent = 'Link copied. Paste it into a private or incognito tab.';
    } catch {
      status.textContent = 'Could not copy automatically. Copy the address from your browser.';
    }
  });
}
