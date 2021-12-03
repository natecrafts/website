const links = [
  ["/", "Home"],
  ["/about/", "About"],
  ["/tags/", "Tags"],
];

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    /* Storage may be disabled. */
  }
}

export function Header({ path }: { path: string }) {
  return (
    <header id="header" className="header">
      <div id="navbar" className="navbar">
        <a id="logo-text" href="/">
          <span className="brand-name">natecrafts</span>
          <span className="brand-tld">.com</span>
        </a>

        <nav id="nav" aria-label="Main navigation">
          <ul>
            {links.map(([href, label]) => {
              const active = path === href || (href === "/tags/" && path.startsWith(href));
              return (
                <li className="nav-item" key={href}>
                  <a
                    className={active ? "nav-item-link active" : "nav-item-link"}
                    href={href}
                    aria-current={active ? "page" : undefined}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
            <li className="nav-item nav-item-toggle">
              <button
                onClick={toggleTheme}
                id="theme-toggle"
                aria-label="Toggle Light/Dark theme"
                title="Toggle Light/Dark theme"
                className="theme-toggle"
              >
                <svg
                  className="icon-sun"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4"></circle>
                  <path d="M12 2v2"></path>
                  <path d="M12 20v2"></path>
                  <path d="m4.93 4.93 1.41 1.41"></path>
                  <path d="m17.66 17.66 1.41 1.41"></path>
                  <path d="M2 12h2"></path>
                  <path d="M20 12h2"></path>
                  <path d="m6.34 17.66-1.41 1.41"></path>
                  <path d="m19.07 4.93-1.41 1.41"></path>
                </svg>
                <svg
                  className="icon-moon"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
                </svg>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
