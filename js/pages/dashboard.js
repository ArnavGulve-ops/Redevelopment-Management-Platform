
import { roadmapPhases } from "../data/roadmap-data.js";

import {
    getOverallProgress,
    getAllPhaseProgress,
    getRecentActivitySummary
} from "../services/progress-service.js";

import {
    getSocietyProfile,
    saveSocietyProfile
} from "../services/storage-service.js";

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
}



export function renderDashboardPage() {

    const mainContent = document.getElementById("main-content");

    if (!mainContent) return;


    // GET LIVE DATA
    const overallProgress = getOverallProgress();
    const phaseProgress = getAllPhaseProgress();
    const recentActivities = getRecentActivitySummary();
    const society = getSocietyProfile();


    // FORMAT ACTIVITY DATE
    function formatActivityDate(dateString) {

        const date = new Date(dateString);

        if (Number.isNaN(date.getTime())) {
            return "Date unavailable";
        }

        return new Intl.DateTimeFormat("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit"
        }).format(date);
    }


    // FORMAT PROFILE DATE
    function formatProfileDate(dateString) {

        if (!dateString) return "Not specified";

        const date = new Date(`${dateString}T00:00:00`);

        if (Number.isNaN(date.getTime())) {
            return "Not specified";
        }

        return new Intl.DateTimeFormat("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        }).format(date);
    }


    // RENDER DASHBOARD
    mainContent.innerHTML = `

        <section class="dashboard-page">


            <!-- PAGE HEADER -->
            <div class="page-header">

                <span class="hero-eyebrow">
                    SOCIETY OVERVIEW
                </span>

                <h1 class="page-title">
                    Redevelopment Dashboard
                </h1>

                <p class="page-subtitle">
                    Get a clear overview of your society's
                    redevelopment progress.
                </p>

            </div>


            <!-- SOCIETY PROFILE -->
            <section class="dashboard-profile-section">

                <div class="section-heading">

                    <h2>Society Profile</h2>

                    <p>
                        Manage your society's basic information
                        and redevelopment details.
                    </p>

                </div>


                <form id="society-profile-form">

                    <div class="profile-form-grid">


                        <!-- BASIC SOCIETY INFORMATION -->
                        <div class="profile-full-width">

                            <h3>Basic Society Information</h3>

                        </div>


                        <div class="form-group">

                            <label for="societyName">
                                Society Name
                            </label>

                            <input
                                type="text"
                                id="societyName"
                                name="societyName"
                                value="${escapeHTML(society.societyName)}"
                                placeholder="Enter society name"
                                required
                            >

                        </div>


                        <div class="form-group">

                            <label for="registrationNumber">
                                Registration Number
                            </label>

                            <input
                                type="text"
                                id="registrationNumber"
                                name="registrationNumber"
                                value="${escapeHTML(society.registrationNumber)}"
                                placeholder="Enter registration number"
                            >

                        </div>


                        <div class="form-group profile-full-width">

                            <label for="address">
                                Society Address
                            </label>

                            <input
                                type="text"
                                id="address"
                                name="address"
                                value="${escapeHTML(society.address)}"
                                placeholder="Enter complete address"
                            >

                        </div>


                        <div class="form-group">

                            <label for="city">
                                City
                            </label>

                            <input
                                type="text"
                                id="city"
                                name="city"
                                value="${escapeHTML(society.city)}"
                                placeholder="Enter city"
                            >

                        </div>


                        <div class="form-group">

                            <label for="pincode">
                                PIN Code
                            </label>

                            <input
                                type="text"
                                id="pincode"
                                name="pincode"
                                value="${escapeHTML(society.pincode)}"
                                placeholder="Enter PIN code"
                                maxlength="6"
                            >

                        </div>


                        <div class="form-group">

                            <label for="numberOfBuildings">
                                Number of Buildings
                            </label>

                            <input
                                type="number"
                                id="numberOfBuildings"
                                name="numberOfBuildings"
                                value="${Number(society.numberOfBuildings) || 0}"
                                min="0"
                            >

                        </div>


                        <div class="form-group">

                            <label for="totalMembers">
                                Total Society Members
                            </label>

                            <input
                                type="number"
                                id="totalMembers"
                                name="totalMembers"
                                value="${Number(society.totalMembers) || 0}"
                                min="0"
                            >

                        </div>


                        <!-- SECTION DIVIDER -->
                        <hr class="profile-section-divider">


                        <!-- REDEVELOPMENT INFORMATION -->
                        <div class="profile-full-width">

                            <h3>Redevelopment Information</h3>

                        </div>


                        <div class="form-group">

                            <label for="redevelopmentStatus">
                                Redevelopment Status
                            </label>

                            <select
                                id="redevelopmentStatus"
                                name="redevelopmentStatus"
                            >

                                <option value="Not Started"
                                    ${society.redevelopmentStatus === "Not Started" ? "selected" : ""}>
                                    Not Started
                                </option>

                                <option value="Preparation"
                                    ${society.redevelopmentStatus === "Preparation" ? "selected" : ""}>
                                    Preparation
                                </option>

                                <option value="PMC Appointment"
                                    ${society.redevelopmentStatus === "PMC Appointment" ? "selected" : ""}>
                                    PMC Appointment
                                </option>

                                <option value="Developer Selection"
                                    ${society.redevelopmentStatus === "Developer Selection" ? "selected" : ""}>
                                    Developer Selection
                                </option>

                                <option value="Agreement"
                                    ${society.redevelopmentStatus === "Agreement" ? "selected" : ""}>
                                    Agreement
                                </option>

                                <option value="Approvals"
                                    ${society.redevelopmentStatus === "Approvals" ? "selected" : ""}>
                                    Approvals
                                </option>

                                <option value="Construction"
                                    ${society.redevelopmentStatus === "Construction" ? "selected" : ""}>
                                    Construction
                                </option>

                                <option value="Completed"
                                    ${society.redevelopmentStatus === "Completed" ? "selected" : ""}>
                                    Completed
                                </option>

                            </select>

                        </div>


                        <div class="form-group">

                            <label for="projectStartDate">
                                Project Start Date
                            </label>

                            <input
                                type="date"
                                id="projectStartDate"
                                name="projectStartDate"
                                value="${escapeHTML(society.projectStartDate)}"
                            >

                        </div>


                        <div class="form-group">

                            <label for="expectedCompletionDate">
                                Expected Completion Date
                            </label>

                            <input
                                type="date"
                                id="expectedCompletionDate"
                                name="expectedCompletionDate"
                                value="${escapeHTML(society.expectedCompletionDate)}"
                            >

                        </div>


                    </div>


                    <!-- SAVE PROFILE -->
                    <div class="profile-form-actions">

                        <button
                            type="submit"
                            class="btn btn-primary"
                        >
                            Save Society Profile
                        </button>

                        <span
                            id="profile-save-message"
                            role="status"
                        ></span>

                    </div>

                </form>

            </section>


            <!-- OVERVIEW CARDS -->
            <div class="dashboard-grid">

                <article class="card">
                    <h3>Overall Progress</h3>
                    <p class="dashboard-stat">
                        ${overallProgress.percentage}%
                    </p>
                    <span>Project completion</span>
                </article>


                <article class="card">
                    <h3>Completed Steps</h3>
                    <p class="dashboard-stat">
                        ${overallProgress.completedCount}/${overallProgress.totalSteps}
                    </p>
                    <span>Roadmap activities</span>
                </article>


                <article class="card">
                    <h3>Pending Steps</h3>
                    <p class="dashboard-stat">
                        ${overallProgress.pendingCount}
                    </p>
                    <span>Activities remaining</span>
                </article>


                <article class="card">
                    <h3>Total Phases</h3>
                    <p class="dashboard-stat">
                        ${roadmapPhases.length}
                    </p>
                    <span>Redevelopment phases</span>
                </article>

            </div>


            <!-- PHASE-WISE PROGRESS -->
            <section class="dashboard-phase-section">

                <div class="section-heading">

                    <h2>Phase-wise Progress</h2>

                    <p>
                        Track your society's progress across
                        all seven redevelopment phases.
                    </p>

                </div>


                <div class="phase-progress-list">

                    ${phaseProgress.map(phase => `

                        <div class="phase-progress-item">

                            <div class="phase-progress-info">

                                <h3>
                                    Phase ${phase.id} — ${phase.name}
                                </h3>

                                <span>
                                    ${phase.progress.completedCount}
                                    of
                                    ${phase.progress.totalSteps}
                                    steps completed
                                </span>

                            </div>


                            <div class="progress-track">

                                <div
                                    class="progress-fill"
                                    style="width: ${phase.progress.percentage}%"
                                ></div>

                            </div>

                        </div>

                    `).join("")}

                </div>

            </section>


            <!-- RECENT ACTIVITY -->
            <section class="dashboard-activity-section">

                <div class="section-heading">

                    <h2>Recent Activity</h2>

                    <p>
                        Keep track of the latest completed
                        redevelopment activities.
                    </p>

                </div>


                <div class="activity-list">

                    ${
                        recentActivities.length > 0

                        ? recentActivities.map(activity => `

                            <article class="activity-item">

                                <div class="activity-icon">
                                    ✓
                                </div>

                                <div class="activity-content">

                                    <h3>
                                        Step ${activity.stepId} —
                                        ${activity.title}
                                    </h3>

                                    <p>${activity.phaseName}</p>

                                    <span>
                                        ${formatActivityDate(activity.completedAt)}
                                    </span>

                                </div>

                                <span class="activity-status">
                                    Completed
                                </span>

                            </article>

                        `).join("")

                        : `

                            <div class="activity-empty">

                                <div class="activity-empty-icon">
                                    ✓
                                </div>

                                <h3>No recent activity yet</h3>

                                <p>
                                    Completed roadmap steps will
                                    appear here.
                                </p>

                            </div>

                        `
                    }

                </div>

            </section>


        </section>

    `;


    // HANDLE SOCIETY PROFILE FORM
    const profileForm = document.getElementById(
        "society-profile-form"
    );

    profileForm.addEventListener("submit", event => {

        event.preventDefault();

        const formData = new FormData(profileForm);

        const profile = {

            societyName: formData.get("societyName").trim(),

            registrationNumber:
                formData.get("registrationNumber").trim(),

            address: formData.get("address").trim(),

            city: formData.get("city").trim(),

            pincode: formData.get("pincode").trim(),

            numberOfBuildings:
                Number(formData.get("numberOfBuildings")) || 0,

            totalMembers:
                Number(formData.get("totalMembers")) || 0,

            redevelopmentStatus:
                formData.get("redevelopmentStatus"),

            projectStartDate:
                formData.get("projectStartDate"),

            expectedCompletionDate:
                formData.get("expectedCompletionDate")

        };


        const saved = saveSocietyProfile(profile);

        const message = document.getElementById(
            "profile-save-message"
        );

        if (saved) {

            message.textContent = "Society profile saved successfully!";

            message.style.color = "#287A45";

        } else {

            message.textContent = "Unable to save profile. Please try again.";

            message.style.color = "#C0392B";

        }

    });

}
