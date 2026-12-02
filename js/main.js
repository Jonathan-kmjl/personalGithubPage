if (document.querySelector(".hero-grid") && !location.hash) {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.scrollTo(0, 0);
}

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

const shotImgs = [...document.querySelectorAll(".shot img")];
if (shotImgs.length && typeof HTMLDialogElement !== "undefined") {
  const lightbox = document.createElement("dialog");
  lightbox.className = "shot-lightbox";
  lightbox.innerHTML =
    '<form method="dialog"><button class="shot-lightbox-close" type="submit" aria-label="Close">×</button></form><img alt="" />';
  document.body.appendChild(lightbox);
  const lbImg = lightbox.querySelector("img");

  function openShot(img) {
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt || "";
    lightbox.showModal();
  }

  for (const img of shotImgs) {
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", (img.alt || "Screenshot") + " — enlarge");
    img.addEventListener("click", () => openShot(img));
    img.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openShot(img);
      }
    });
  }

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.close();
  });
}
