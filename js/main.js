const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

const reveals = [...document.querySelectorAll(".reveal")];

function show(el) {
  el.classList.add("visible");
}

if (reveals.length && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          show(entry.target);
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );
  for (const el of reveals) io.observe(el);
  // First paint: show anything already on screen
  requestAnimationFrame(() => {
    for (const el of reveals) {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92 && r.bottom > 0) show(el);
    }
  });
} else {
  reveals.forEach(show);
}
