// AI-generated JavaScript — AI-enhanced version only
const form = document.getElementById("fanForm");
if (form) {
  form.addEventListener("submit", function(event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const name = document.getElementById("name").value.trim();
    const driver = document.getElementById("driver").selectedOptions[0].text;
    const team = document.getElementById("team").selectedOptions[0].text;
    document.getElementById("result").textContent =
      "Thanks, " + name + "! Your choices are " + driver + " and " + team + ".";
  });
}
const progress = document.createElement('div');
progress.className = 'scroll-progress';
document.body.appendChild(progress);
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? (window.scrollY / max * 100) : 0) + '%';
}
window.addEventListener('scroll', updateProgress, {passive:true});
updateProgress();
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduced && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    });
  }, {threshold:.07});
  document.querySelectorAll('main > h2, main > p, main > figure, main > table, main > form, main > section, .stats-strip, .feature-links').forEach(el => {
    el.classList.add('reveal'); observer.observe(el);
  });
}
const topLink = document.createElement('a');
topLink.className = 'back-top'; topLink.href = '#top'; topLink.textContent = '↑'; topLink.setAttribute('aria-label','Back to top');
document.body.appendChild(topLink);
