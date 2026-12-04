import { useEffect, useRef, useState } from "react";
import { NAV_LINKS } from "../config/content";
import { asset } from "../lib/asset";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    requestAnimationFrame(() => menuBtnRef.current?.focus());
  };

  return (
    <>
      <header className="hdr" id="siteHeader">
        <div className="hdr-in">
          <div className="hdr-bar">
            <a className="hdr-logo" href="#topo" aria-label="MedCall, voltar ao topo">
              <img
                src={asset("assets/img/logo-medcall-white.png")}
                alt="MedCall Concierge Médica"
                width={140}
                height={32}
              />
            </a>

            <nav className="hdr-nav" aria-label="Navegação principal">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>

            <a className="btn btn-primary hdr-cta" href="#agendar" data-magnetic>
              Agendar reunião
            </a>

            <button
              ref={menuBtnRef}
              type="button"
              className="hdr-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="mobileNavDrawer"
              onClick={() => setMenuOpen(true)}
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="mob-drawer-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeMenu();
          }}
        >
          <div
            id="mobileNavDrawer"
            className="mob-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
          >
            <div>
              <div className="mob-drawer-top">
                <img
                  src={asset("assets/img/logo-medcall-white.png")}
                  alt="MedCall Concierge Médica"
                  width={126}
                  height={28}
                />
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="mob-close-btn"
                  aria-label="Fechar menu"
                  onClick={closeMenu}
                >
                  Fechar
                </button>
              </div>

              <nav className="mob-drawer-links" aria-label="Seções da página">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <a
              className="btn btn-primary btn-block"
              href="#agendar"
              onClick={() => setMenuOpen(false)}
            >
              Quero agendar minha reunião
            </a>
          </div>
        </div>
      )}
    </>
  );
}
