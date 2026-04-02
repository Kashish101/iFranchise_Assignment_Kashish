// ── SMOOTH SCROLL BUTTONS ──
document.getElementById('navCta').addEventListener('click', function () {
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('heroBtn').addEventListener('click', function () {
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('heroBtn2').addEventListener('click', function () {
  document.getElementById('model').scrollIntoView({ behavior: 'smooth' });
});


// ── SCROLL REVEAL ──
var reveals = document.querySelectorAll('.reveal');

var revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry, i) {
    if (entry.isIntersecting) {
      setTimeout(function () {
        entry.target.classList.add('visible');
      }, i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

reveals.forEach(function (el) {
  revealObserver.observe(el);
});


// ── ANIMATED COUNTERS ──
function animateCounter(el, target, suffix) {
  var duration = 1800;
  var start = null;

  function tick(timestamp) {
    if (!start) start = timestamp;
    var progress = Math.min((timestamp - start) / duration, 1);
    var ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target) + suffix;
    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
}

var heroStats = document.querySelector('.hero-stats');

var statsObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      var nums = document.querySelectorAll('.stat-num');
      nums.forEach(function (el) {
        if (el.dataset.static) return; // skip static values like ₹3.2Cr
        var target = parseInt(el.dataset.target);
        var suffix = el.dataset.suffix || '';
        animateCounter(el, target, suffix);
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

if (heroStats) {
  statsObserver.observe(heroStats);
}


// ── FORM SUBMISSION ──
var form = document.getElementById('inquiryForm');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  var btn = form.querySelector('.form-submit');
  btn.textContent = 'Submitting…';
  btn.disabled = true;

  setTimeout(function () {
    form.reset();
    btn.textContent = 'Submit Inquiry →';
    btn.disabled = false;

    var toast = document.getElementById('toast');
    toast.classList.add('show');

    setTimeout(function () {
      toast.classList.remove('show');
    }, 4000);
  }, 1200);
});
