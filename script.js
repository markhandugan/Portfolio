// --- 1. Floating Image Logic ---
// Select all project images
const projectImages = document.querySelectorAll('.proj-card img');
const imageModal = document.getElementById('imageModal');
const floatingImg = document.getElementById('floatingImg');

projectImages.forEach(img => {
    img.style.cursor = 'zoom-in'; // Change cursor to indicate clickability
    img.onclick = () => {
        imageModal.style.display = 'flex';
        setTimeout(() => imageModal.classList.add('active'), 10);
        floatingImg.src = img.src;
    };
});

function closeImageModal() {
    imageModal.classList.remove('active');
    setTimeout(() => imageModal.style.display = 'none', 300);
}

// --- 2. Success Modal Logic ---
function sendMsg(e) {
    e.preventDefault(); // Stop page refresh

    const modal = document.getElementById('successModal');

    // Show the modal
    modal.classList.add('active');

    // Optional: Reset the form fields
    e.target.reset();
}

function closeModal() {
    const modal = document.getElementById('successModal');
    modal.classList.remove('active');
}

// Close modal if user clicks outside the card
window.onclick = function (event) {
    const modal = document.getElementById('successModal');
    if (event.target == modal) {
        closeModal();
    }
}



// Scroll-reveal
const obs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
        if (e.isIntersecting) setTimeout(() => e.target.classList.add('visible'), i * 65);
    });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

// Active nav
const secs = document.querySelectorAll('section');
const links = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
    let cur = '';
    secs.forEach(s => { if (window.scrollY >= s.offsetTop - 220) cur = s.id; });
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${cur}`));
});

// Form submit
function sendMsg(e) {
    e.preventDefault();
    const btn = document.getElementById('sendBtn');
    btn.textContent = '✓ Message Sent!';
    btn.style.background = 'linear-gradient(135deg, #4ade80, #22c55e)';
    setTimeout(() => {
        btn.textContent = 'Send Message';
        btn.style.background = '';
        e.target.reset();
    }, 3000);
}