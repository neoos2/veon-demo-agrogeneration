// Mobile menu: closes the <details> after choosing an anchor or pressing Escape; adds header border after scroll.
const menu = document.querySelector<HTMLDetailsElement>("details.menu");
menu?.addEventListener("click", (e) => {
  if ((e.target as HTMLElement).closest("a")) menu.open = false;
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu?.open) { menu.open = false; menu.querySelector("summary")?.focus(); }
});
const header = document.querySelector<HTMLElement>(".site-header");
const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });
