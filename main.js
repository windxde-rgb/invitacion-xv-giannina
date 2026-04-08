// --- Intersection Observer for Animations ---
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.fade-in-up').forEach(el => {
  observer.observe(el);
});

// --- Countdown Logic ---
const countDownDate = new Date("May 23, 2026 21:00:00").getTime();

const x = setInterval(function() {
  const now = new Date().getTime();
  const distance = countDownDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerHTML = days < 10 ? '0' + days : days;
  document.getElementById("hours").innerHTML = hours < 10 ? '0' + hours : hours;
  document.getElementById("minutes").innerHTML = minutes < 10 ? '0' + minutes : minutes;
  document.getElementById("seconds").innerHTML = seconds < 10 ? '0' + seconds : seconds;

  if (distance < 0) {
    clearInterval(x);
    document.getElementById("countdown").innerHTML = "<p>¡El día esperado ha llegado!</p>";
  }
}, 1000);

// --- Copy Content Logic ---
window.copyCBU = function() {
  navigator.clipboard.writeText("25765995").then(() => {
    alert("Número de cuenta copiado al portapapeles.");
  }).catch(err => {
    console.error('Error al copiar: ', err);
  });
}

// --- Dynamic Passes (Version 1 vs Version 2) ---
// Example usage: url.com/?v=1 (Amigos/Individual)  or ?v=2 (Familiares)
const urlParams = new URLSearchParams(window.location.search);
const version = urlParams.get('v') || '2'; // Default a versión 2 (Familiares) sin el pase

const passesDiv = document.getElementById("dynamic-passes");
let messageExt = "";

if (version === '1') {
  passesDiv.innerText = "Pase válido para 1 (una) persona";
  messageExt = " (Pase válido para 1 persona).";
} else {
  passesDiv.style.display = "none";
}

// --- WhatsApp Link Generation ---
// The number is 0972 971 500 in Paraguay (+595)
const whatsappNumber = "595972971500"; 
const btnWsp = document.getElementById("btn-whatsapp");

const wspMessage = encodeURIComponent(`¡Hola! Confirmo mi asistencia al cumpleaños de 15 de Giannina el 23 de mayo de 2026.${messageExt}`);
btnWsp.href = `https://wa.me/${whatsappNumber}?text=${wspMessage}`;
btnWsp.target = "_blank";
