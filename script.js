  /* Scroll reveal */
  const io = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('in'), i * 80);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* Save image */
  function guardar(src, name) {
    const a = document.createElement('a');
    a.href = src; a.download = name + '.png'; a.click();
  }
