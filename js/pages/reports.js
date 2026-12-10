import { getOverallProgress, getAllPhaseProgress, getRecentActivitySummary } from "../services/progress-service.js";
import { getSocietyProfile } from "../services/storage-service.js";
import { getDocuments } from "../services/document-service.js";

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

export function renderReportsPage() {
    const mainContent = document.getElementById("main-content");
    if (!mainContent) return;

    const society = getSocietyProfile();
    const overall = getOverallProgress();
    const phases = getAllPhaseProgress();
    const activities = getRecentActivitySummary();
    const documents = getDocuments();
    const reportDate = new Intl.DateTimeFormat("en-IN", { dateStyle: "long" }).format(new Date());
    const safeSocietyName = society.societyName || "Society not configured";

    mainContent.innerHTML = `
        <section class="dashboard-page reports-page">
            <div class="page-header reports-header">
                <div>
                    <span class="hero-eyebrow">PROJECT INSIGHTS</span>
                    <h1 class="page-title">Reports & Analytics</h1>
                    <p class="page-subtitle">A printable snapshot of your society's redevelopment progress.</p>
                </div>
                <div class="report-actions no-print">
                    <button type="button" class="btn btn-secondary" id="export-report-csv">Export CSV</button>
                    <button type="button" class="btn btn-primary" id="print-report">Print / Save PDF</button>
                </div>
            </div>

            <section class="report-intro-card">
                <div><span class="report-overline">SOCIETY REPORT</span><h2>${escapeHTML(safeSocietyName)}</h2><p>${escapeHTML([society.address, society.city, society.pincode].filter(Boolean).join(", ") || "Society address not added")}</p></div>
                <div class="report-generated"><span>Generated on</span><strong>${reportDate}</strong><span>Status: ${escapeHTML(society.redevelopmentStatus || "Not Started")}</span></div>
            </section>

            <div class="dashboard-grid report-stat-grid">
                <article class="card"><h3>Overall Progress</h3><p class="dashboard-stat">${overall.percentage}%</p><span>Roadmap steps completed</span></article>
                <article class="card"><h3>Completed Steps</h3><p class="dashboard-stat">${overall.completedCount}/${overall.totalSteps}</p><span>Verified by checklist selection</span></article>
                <article class="card"><h3>Pending Steps</h3><p class="dashboard-stat">${overall.pendingCount}</p><span>Remaining roadmap steps</span></article>
                <article class="card"><h3>Stored Documents</h3><p class="dashboard-stat">${documents.length}</p><span>Saved in this browser</span></article>
            </div>

            <section class="dashboard-profile-section">
                <div class="section-heading"><h2>Phase-wise progress</h2><p>Completion across the seven roadmap phases.</p></div>
                <div class="report-phase-list">
                    ${phases.map(phase => `
                        <div class="report-phase-row">
                            <div class="report-phase-heading"><strong>Phase ${phase.id} — ${escapeHTML(phase.name)}</strong><span>${phase.progress.completedCount} / ${phase.progress.totalSteps} · ${phase.progress.percentage}%</span></div>
                            <div class="progress-track"><div class="progress-fill" style="width:${phase.progress.percentage}%"></div></div>
                        </div>
                    `).join("")}
                </div>
            </section>

            <section class="dashboard-profile-section">
                <div class="section-heading"><h2>Society snapshot</h2><p>Details currently saved in the Society Profile.</p></div>
                <div class="report-details-grid">
                    <div><span>Registration number</span><strong>${escapeHTML(society.registrationNumber || "Not provided")}</strong></div>
                    <div><span>Number of buildings</span><strong>${Number(society.numberOfBuildings) || 0}</strong></div>
                    <div><span>Total members</span><strong>${Number(society.totalMembers) || 0}</strong></div>
                    <div><span>Project start date</span><strong>${escapeHTML(society.projectStartDate || "Not provided")}</strong></div>
                    <div><span>Expected completion</span><strong>${escapeHTML(society.expectedCompletionDate || "Not provided")}</strong></div>
                    <div><span>Redevelopment status</span><strong>${escapeHTML(society.redevelopmentStatus || "Not Started")}</strong></div>
                </div>
            </section>

            <section class="dashboard-profile-section">
                <div class="section-heading"><h2>Recent completed activities</h2><p>Latest checklist updates recorded in this browser.</p></div>
                ${activities.length ? `<div class="report-activity-list">${activities.map(activity => `<div class="report-activity-row"><div><strong>Step ${activity.stepId} — ${escapeHTML(activity.title)}</strong><span>${escapeHTML(activity.phaseName)}</span></div><time>${new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" }).format(new Date(activity.completedAt))}</time></div>`).join("")}</div>` : `<div class="activity-empty"><h3>No completed activities yet</h3><p>Mark roadmap steps as completed to populate this report.</p></div>`}
            </section>
            <p class="report-disclaimer">This report reflects information entered into this browser-based prototype. It is an operational summary, not a legal, engineering, financial or statutory certification.</p>
        </section>
    `;

    document.getElementById("print-report").addEventListener("click", () => window.print());
    document.getElementById("export-report-csv").addEventListener("click", () => {
        const rows = [
            ["Section", "Metric", "Value"],
            ["Society", "Name", society.societyName || ""],
            ["Society", "Registration number", society.registrationNumber || ""],
            ["Society", "Status", society.redevelopmentStatus || ""],
            ["Progress", "Overall percentage", `${overall.percentage}%`],
            ["Progress", "Completed steps", overall.completedCount],
            ["Progress", "Pending steps", overall.pendingCount],
            ["Documents", "Stored document count", documents.length],
            ...phases.map(phase => ["Phase", phase.name, `${phase.progress.completedCount}/${phase.progress.totalSteps} (${phase.progress.percentage}%)`])
        ];
        const csv = rows.map(row => row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(",")).join("\r\n");
        const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "redevelopment-progress-report.csv";
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
}
