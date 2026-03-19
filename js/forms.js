/* ============================================================
   BANAEXO — Forms: Job Application & Newsletter
   ============================================================ */

'use strict';

/* ---- Job Application Form ---- */
(function initJobForm() {
  const form = document.getElementById('job-form');
  const successMsg = document.getElementById('form-success');
  if (!form) return;

  // File input: show selected filename
  const fileInput = document.getElementById('cv-file');
  const fileText = document.getElementById('file-text');
  const fileWrap = document.getElementById('file-wrap');

  if (fileInput && fileText) {
    fileInput.addEventListener('change', () => {
      if (fileInput.files.length > 0) {
        fileText.textContent = fileInput.files[0].name;
      }
    });
  }
  if (fileWrap && fileInput) {
    fileWrap.addEventListener('click', () => fileInput.click());
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate required fields
    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      if (!field.value.trim()) {
        valid = false;
        field.style.borderColor = '#ef4444';
        field.addEventListener('input', () => { field.style.borderColor = ''; }, { once: true });
      }
    });

    if (!valid) {
      const firstInvalid = form.querySelector('[required]:invalid, [required][style*="border-color: rgb(239"]');
      if (firstInvalid) firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    // Simulate submission
    const btn = form.querySelector('.btn-submit');
    btn.textContent = 'جاري الإرسال...';
    btn.disabled = true;

    setTimeout(() => {
      form.style.display = 'none';
      if (successMsg) {
        successMsg.classList.add('show');
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 1200);
  });
})();

/* ---- Newsletter Form ---- */
document.querySelectorAll('.footer-newsletter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = btn.previousElementSibling;
    if (input && input.value.trim()) {
      btn.textContent = 'تم!';
      btn.style.background = '#22c55e';
      input.value = '';
      setTimeout(() => {
        btn.textContent = 'إرسال';
        btn.style.background = '';
      }, 2500);
    }
  });
});
