// ---- PAGE ROUTER ----
var currentPage = 'home';
function showPage(name) {
    document.querySelectorAll('.page').forEach(function (p) { p.classList.remove('active'); });
    document.getElementById('page-' + name).classList.add('active');
    currentPage = name;
    ['home', 'about', 'contact'].forEach(function (n) {
        var el = document.getElementById('nav-' + n);
        if (el) el.classList.toggle('active', n === name);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(triggerFades, 80);
}

function scrollTo(id) {
    setTimeout(function () {
        var el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

// ---- NAVBAR SCROLL ----
window.addEventListener('scroll', function () {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 30);
});

// ---- MOBILE MENU ----
function toggleMenu() {
    document.getElementById('mobileMenu').classList.toggle('open');
}

// ---- INTERSECTION OBSERVER (fade-in) ----
function triggerFades() {
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('in'); });
    }, { threshold: 0.12 });
    document.querySelectorAll('.page.active .fade').forEach(function (el) {
        if (!el.classList.contains('in')) observer.observe(el);
    });
}
window.addEventListener('DOMContentLoaded', function () { setTimeout(triggerFades, 120); });

// ---- PRODUCT ORDER ----
function orderProduct(name) {
    var msg = encodeURIComponent('Hi PearlSmile! I want to order: ' + name);
    window.open('https://wa.me/918766619779?text=' + msg, '_blank');
}

// ---- CONTACT FORM ----
function submitForm() {
    var fn = document.getElementById('fFname').value.trim();
    var ln = document.getElementById('fLname').value.trim();
    var ph = document.getElementById('fPhone').value.trim();
    var svc = document.getElementById('fService').value;
    var dt = document.getElementById('fDate').value;
    var msg = document.getElementById('fMsg').value.trim();
    if (!fn || !ph) { alert('Please enter your name and phone number.'); return; }
    var text = 'Hi PearlSmile! Appointment request:%0AName: ' + encodeURIComponent(fn + ' ' + ln) + '%0APhone: ' + encodeURIComponent(ph) + (svc ? '%0AService: ' + encodeURIComponent(svc) : '') + (dt ? '%0APreferred: ' + encodeURIComponent(dt) : '') + (msg ? '%0ANote: ' + encodeURIComponent(msg) : '');
    window.open('https://wa.me/918766619779?text=' + text, '_blank');
    document.getElementById('fSuccess').style.display = 'block';
}

// ---- CALCULATOR ----
var cA = {};
function cpick(el, step) {
    document.querySelectorAll('#cS' + step + ' .c-opt').forEach(function (o) { o.classList.remove('sel'); });
    el.classList.add('sel');
    cA['s' + step] = el.getAttribute('data-v');
}
function cgo(n) {
    document.querySelectorAll('.c-step').forEach(function (s) { s.classList.remove('show'); });
    document.getElementById('cS' + n).classList.add('show');
    document.getElementById('cBar').style.width = (Math.min(n, 5) * 20) + '%';
}
function cShowResult() {
    var sc = 0;
    if (cA.s2 === 'throbbing') sc += 3; else if (cA.s2 === 'sharp') sc += 2; else if (cA.s2 === 'sensitivity') sc += 1;
    if (cA.s3 === 'long') sc += 3; else if (cA.s3 === 'week') sc += 2; else if (cA.s3 === 'days') sc += 1;
    if (cA.s4 === 'swelling') sc += 4; else if (cA.s4 === 'broken') sc += 3; else if (cA.s4 === 'cavity') sc += 2;
    if (cA.s5 === 'extreme') sc += 4; else if (cA.s5 === 'severe') sc += 3; else if (cA.s5 === 'moderate') sc += 1;
    if (cA.s1 === 'jaw') sc += 1;
    var wa = 'https://wa.me/918766619779?text=Hi%20PearlSmile!%20I%20used%20the%20tooth%20pain%20calculator%20and%20need%20an%20appointment.';
    var html = '';
    if (sc <= 3) {
        html = '<div class="c-result low"><h4>🟢 Low Concern — Likely Minor Sensitivity</h4><p>Your symptoms suggest mild sensitivity or early-stage irritation — possibly from brushing too hard, minor gum irritation, or surface enamel erosion.</p><ul><li>Use a soft-bristle toothbrush and fluoride toothpaste</li><li>Avoid very acidic or temperature-extreme foods temporarily</li><li>Schedule a routine checkup within 2–4 weeks</li></ul></div><a class="c-wa-btn" href="' + wa + '" target="_blank">💬 Book a Routine Checkup on WhatsApp</a>';
    } else if (sc <= 7) {
        html = '<div class="c-result med"><h4>🟡 Moderate Concern — Needs Attention Soon</h4><p>Your symptoms point to a moderate dental issue — possibly a deepening cavity, early pulp irritation, or a small fracture. Book within the next 2–5 days.</p><ul><li>Take ibuprofen for temporary relief if needed</li><li>Avoid chewing on the affected side</li><li>Do not delay — moderate issues escalate quickly</li></ul></div><a class="c-wa-btn" href="' + wa + '" target="_blank">💬 Book Appointment – 2–3 Day Window</a>';
    } else {
        html = '<div class="c-result high"><h4>🔴 Urgent — Please See a Dentist Today</h4><p>Your symptoms are consistent with a serious dental emergency — such as an abscess, deep pulp infection, or severe fracture. <strong>Please contact a dentist today.</strong> Dental infections can spread rapidly.</p><ul><li>Do NOT wait or hope it improves on its own</li><li>Apply a cold compress to your cheek for swelling</li><li>Contact PearlSmile immediately for emergency care</li></ul></div><a class="c-wa-btn" href="' + wa + '" target="_blank">🚨 Emergency WhatsApp Booking – Contact Now</a>';
    }
    document.getElementById('cResultBox').innerHTML = html;
    document.querySelectorAll('.c-step').forEach(function (s) { s.classList.remove('show'); });
    document.getElementById('cSR').classList.add('show');
    document.getElementById('cBar').style.width = '100%';
}
function cReset() {
    cA = {};
    document.querySelectorAll('.c-opt').forEach(function (o) { o.classList.remove('sel'); });
    cgo(1);
}