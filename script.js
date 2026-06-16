/* ══════════════════════════════════════
   script.js — Flowdesk Product Showcase
   ══════════════════════════════════════ */

/* ── FAQ Accordion ──────────────────────────────────────────────────────────
   Execution flow:
   1. Wait for the DOM to be fully parsed (DOMContentLoaded).
   2. Select every .faq-toggle button on the page.
   3. Attach a click listener to each button.
   4. On click:
      a. Find the parent .faq-item of the clicked button.
      b. Check whether it is already open.
      c. Close ALL open items (collapse any previously expanded answer).
      d. If the clicked item was NOT already open, open it now.
   ─────────────────────────────────────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {

  /* Step 2 — collect all accordion toggle buttons */
  const toggles = document.querySelectorAll('.faq-toggle');

  /* Step 3 — attach click listener to each button */
  toggles.forEach(btn => {
    btn.addEventListener('click', () => {

      /* Step 4a — get the parent FAQ item */
      const clickedItem = btn.closest('.faq-item');

      /* Step 4b — snapshot: was this item already open? */
      const wasOpen = clickedItem.classList.contains('open');

      /* Step 4c — close every open item */
      closeAll();

      /* Step 4d — if it wasn't open before, open it now */
      if (!wasOpen) {
        open(clickedItem);
      }
    });
  });

  /* ── Helpers ── */

  /**
   * closeAll — removes 'open' class from every .faq-item
   * and sets aria-expanded="false" on every toggle button.
   */
  function closeAll() {
    document.querySelectorAll('.faq-item').forEach(item => {
      item.classList.remove('open');
      item.querySelector('.faq-toggle').setAttribute('aria-expanded', 'false');
    });
  }

  /**
   * open(item) — adds 'open' class to a single .faq-item
   * and sets aria-expanded="true" on its toggle button.
   * @param {HTMLElement} item - the .faq-item element to open
   */
  function open(item) {
    item.classList.add('open');
    item.querySelector('.faq-toggle').setAttribute('aria-expanded', 'true');
  }

});