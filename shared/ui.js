// Shared UI helpers. One toast and one dialog for every app, so the same action
// never looks different depending on which app you are in.
//
//   import { toast, confirmDialog } from '/shared/ui.js';
//   toast('Образ сохранён');
//   toast('Drive 403: нет доступа', { type: 'error' });
//   if (await confirmDialog({ message: 'Удалить образ?', confirmText: 'Удалить' })) ...

let currentToast = null;

export function toast(message, { type = 'ok', timeout = 2600 } = {}) {
  if (!document.body) return;
  if (currentToast) currentToast.remove();
  const el = document.createElement('div');
  el.className = 'p-toast' + (type === 'error' ? ' p-toast--error' : '');
  el.setAttribute('role', type === 'error' ? 'alert' : 'status');
  el.setAttribute('aria-live', type === 'error' ? 'assertive' : 'polite');
  el.textContent = message;
  document.body.append(el);
  currentToast = el;
  const hide = () => {
    el.remove();
    if (currentToast === el) currentToast = null;
  };
  setTimeout(hide, type === 'error' ? Math.max(timeout, 4000) : timeout);
  return hide;
}

export function confirmDialog({
  message,
  title = '',
  confirmText = 'OK',
  cancelText = 'Cancel',
  danger = false,
} = {}) {
  return new Promise(resolve => {
    const dlg = document.createElement('dialog');
    dlg.className = 'p-dialog';

    const heading = title ? `<h2 class="p-dialog__title">${escapeHtml(title)}</h2>` : '';
    dlg.innerHTML = `${heading}<p class="p-dialog__text">${escapeHtml(message)}</p>
      <div class="p-dialog__actions">
        <button type="button" class="p-btn" data-act="cancel">${escapeHtml(cancelText)}</button>
        <button type="button" class="p-btn ${danger ? 'p-btn--danger' : 'p-btn--primary'}" data-act="ok">${escapeHtml(confirmText)}</button>
      </div>`;

    let answered = false;
    const done = value => {
      if (answered) return;
      answered = true;
      dlg.close();
      resolve(value);
    };
    dlg.addEventListener('close', () => done(false));
    dlg.querySelector('[data-act="cancel"]').addEventListener('click', () => done(false));
    dlg.querySelector('[data-act="ok"]').addEventListener('click', () => done(true));
    dlg.addEventListener('cancel', e => { e.preventDefault(); done(false); });

    document.body.append(dlg);
    dlg.showModal();
    dlg.querySelector('[data-act="ok"]').focus();
  });
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
  ));
}
