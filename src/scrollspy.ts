const SECTION_IDS = ["servicos", "sobre", "ia", "depoimentos", "contato"];

export function initScrollSpy(): void {
  const links = new Map<string, HTMLAnchorElement[]>();

  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    const id = a.hash.slice(1);
    if (!SECTION_IDS.includes(id)) return;
    const list = links.get(id) ?? [];
    list.push(a);
    links.set(id, list);
  });

  if (links.size === 0) return;

  const setActive = (id: string | null) => {
    links.forEach((anchors, key) => {
      anchors.forEach((a) => {
        const active = key === id;
        a.classList.toggle("menu-active", active);
        if (active) {
          a.setAttribute("aria-current", "true");
        } else {
          a.removeAttribute("aria-current");
        }
      });
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length > 0) setActive(visible[0].target.id);
    },
    { rootMargin: "-40% 0px -55% 0px" },
  );

  SECTION_IDS.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}
