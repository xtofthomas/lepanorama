// Barre de navigation et menu mobile, communs à toutes les pages
(function () {
  const $ = (id) => document.getElementById(id);

  // Barre compacte après l'accueil
  const bar = $("bar");
  const hero = $("accueil");
  if (hero && "IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => bar.classList.toggle("show", !e.isIntersecting), { rootMargin: "-80px 0px 0px 0px" }).observe(hero);
  }

  // Menu mobile
  const drawer = $("drawer");
  let lastFocus = null;
  const openMenu = () => {
    lastFocus = document.activeElement;
    drawer.hidden = false;
    document.body.style.overflow = "hidden";
    $("close-menu").focus();
  };
  const closeMenu = () => {
    drawer.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  };
  document.querySelectorAll("[data-open-menu]").forEach((b) => b.addEventListener("click", openMenu));
  $("close-menu").addEventListener("click", closeMenu);
  drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !drawer.hidden) closeMenu(); });
})();
