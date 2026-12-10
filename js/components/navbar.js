export function renderNavbar() {
    const navbar = document.getElementById("navbar");
    if (!navbar) return;

    navbar.innerHTML = `
        <nav class="navbar" aria-label="Main navigation">
            <a href="#home" class="navbar-brand" aria-label="Redevelop home">
                REDEVELOP<span>.</span>
            </a>
            <button class="navbar-menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded="false">
                <span></span><span></span><span></span>
            </button>
            <div class="navbar-links">
                <a href="#home">Home</a>
                <a href="#roadmap">Roadmap</a>
                <a href="#dashboard">Dashboard</a>
                <a href="#documents">Documents</a>
                <a href="#reports">Reports</a>
            </div>
            <a href="#dashboard" class="navbar-cta">Get Started</a>
        </nav>
    `;

    const toggle = navbar.querySelector(".navbar-menu-toggle");
    const links = navbar.querySelector(".navbar-links");
    toggle.addEventListener("click", () => {
        const expanded = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!expanded));
        links.classList.toggle("is-open", !expanded);
    });
    links.addEventListener("click", event => {
        if (event.target.closest("a")) {
            links.classList.remove("is-open");
            toggle.setAttribute("aria-expanded", "false");
        }
    });
}
