// Footer copyright: 2026 until the end of 2026, then 2026–<current year>.
const year = new Date().getFullYear();
if (year > 2026) {
  for (const el of document.querySelectorAll('[data-year]')) el.textContent = `2026–${year}`;
}
