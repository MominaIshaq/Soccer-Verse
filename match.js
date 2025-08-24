document.addEventListener("DOMContentLoaded", () => {
  const matchesSection = document.getElementById("matches");

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            matchesSection.classList.add("visible");
            obs.unobserve(matchesSection);
          }
        });
      },
      {
        threshold: 0.1,
      }
    );
    observer.observe(matchesSection);
  } else {
    // Fallback: if IntersectionObserver not supported, show immediately
    matchesSection.classList.add("visible");
  }
});
