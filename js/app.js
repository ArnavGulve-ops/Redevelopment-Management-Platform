import { initApp } from "./config.js";
import { renderLandingPage } from "./pages/landing.js";
import { renderRoadmapPage } from "./pages/roadmap.js";
import { renderDashboardPage } from "./pages/dashboard.js";
import { renderDocumentsPage } from "./pages/documents.js";
import { renderReportsPage } from "./pages/reports.js";
import { renderNavbar } from "./components/navbar.js";

const pageRenderers = {
    home: renderLandingPage,
    roadmap: renderRoadmapPage,
    dashboard: renderDashboardPage,
    documents: renderDocumentsPage,
    reports: renderReportsPage
};

function navigateTo(page, { updateHistory = false } = {}) {
    const selectedPage = pageRenderers[page] ? page : "home";
    pageRenderers[selectedPage]();
    document.querySelectorAll(".navbar-links a").forEach(link => {
        const active = link.getAttribute("href") === `#${selectedPage}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
    });
    if (updateHistory && window.location.hash !== `#${selectedPage}`) {
        window.history.pushState({ page: selectedPage }, "", `#${selectedPage}`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("DOMContentLoaded", () => {
    initApp();
    renderNavbar();
    const initialPage = window.location.hash.slice(1) || "home";
    navigateTo(initialPage);

    document.addEventListener("click", event => {
        const link = event.target.closest('a[href^="#"]');
        if (!link) return;
        const page = link.getAttribute("href").slice(1);
        if (!pageRenderers[page]) return;
        event.preventDefault();
        navigateTo(page, { updateHistory: true });
    });

    window.addEventListener("popstate", () => {
        navigateTo(window.location.hash.slice(1) || "home");
    });
});
