(() => {
  const footer = document.querySelector("footer#filiais");
  const button = document.querySelector(".whatsapp-float");
  if (!footer || !button) return;

  const originalTabIndex = button.getAttribute("tabindex");
  const originalAriaHidden = button.getAttribute("aria-hidden");

  function setFooterVisible(visible) {
    button.classList.toggle("is-footer-hidden", visible);
    if (visible) {
      if (document.activeElement === button) button.blur();
      button.setAttribute("tabindex", "-1");
      button.setAttribute("aria-hidden", "true");
    } else {
      if (originalTabIndex === null) button.removeAttribute("tabindex");
      else button.setAttribute("tabindex", originalTabIndex);
      if (originalAriaHidden === null) button.removeAttribute("aria-hidden");
      else button.setAttribute("aria-hidden", originalAriaHidden);
    }
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      setFooterVisible(entry.isIntersecting);
    });
    observer.observe(footer);
  } else {
    const update = () => {
      const bounds = footer.getBoundingClientRect();
      setFooterVisible(bounds.top < window.innerHeight && bounds.bottom > 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }
})();
