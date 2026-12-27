// Light/dark toggle. Without a saved choice the site follows the device setting.
const root = document.documentElement;
const device = matchMedia('(prefers-color-scheme: dark)');
const toggle = document.querySelector('.theme-toggle');

const saved = () => {
  try { return localStorage.getItem('theme'); } catch (e) { return null; }
};
const current = () => root.dataset.theme || (device.matches ? 'dark' : 'light');
const label = () => toggle.setAttribute('aria-checked', current() === 'dark');

toggle.addEventListener('click', () => {
  root.dataset.theme = current() === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  label();
});
device.addEventListener('change', label);
// a page restored by the back button must pick up a choice made since it was left
addEventListener('pageshow', () => {
  if (saved()) root.dataset.theme = saved();
  label();
});
toggle.hidden = false;
label();
