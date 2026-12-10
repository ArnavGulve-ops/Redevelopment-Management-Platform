
import { roadmapPhases, roadmapSteps } from "../data/roadmap-data.js";

import {
    isStepCompleted,
    completeStep,
    uncompleteStep
} from "../services/storage-service.js";


export function renderRoadmapPage() {

    const mainContent = document.getElementById("main-content");

    if (!mainContent) return;

    // RENDER ROADMAP HTML
    mainContent.innerHTML = `

        <section class="roadmap-page">

            <!-- PAGE HEADER -->
            <div class="page-header">

                <span class="hero-eyebrow">
                    THE REDEVELOPMENT JOURNEY
                </span>

                <h1 class="page-title">
                    Your Redevelopment Roadmap
                </h1>

                <p class="page-subtitle">
                    Follow all seven phases and twenty steps
                    of your society's redevelopment journey.
                </p>

            </div>


            <!-- ROADMAP PHASES -->
            <div class="roadmap-list">

                ${roadmapPhases.map(phase => `

                    <article class="card">

                        <!-- PHASE HEADER -->
                        <div class="roadmap-phase-header">

                            <span class="badge badge-neutral">
                                PHASE ${String.fromCharCode(64 + phase.id)}
                            </span>

                            <h2>${phase.name}</h2>

                            <p>${phase.steps.length} steps</p>

                        </div>


                        <!-- PHASE STEPS -->
                        <div class="roadmap-steps">

                            ${roadmapSteps
                                .filter(step => step.phaseId === phase.id)
                                .map(step => `

                                    <div class="roadmap-item">

                                        <span class="step-number">
                                            ${step.id}
                                        </span>

                                        <div class="roadmap-step-content">

                                            <h3>${step.title}</h3>

                                            <p>
                                                Step ${step.id} of 20
                                            </p>

                                        </div>

                                        <label class="roadmap-completion">

                                            <input
                                                type="checkbox"
                                                class="roadmap-checkbox"
                                                data-step-id="${step.id}"
                                                ${isStepCompleted(step.id) ? "checked" : ""}
                                            >

                                            <span class="roadmap-completion-text">
                                                ${isStepCompleted(step.id) ? "Completed" : "Mark complete"}
                                            </span>

                                        </label>

                                    </div>

                                `).join("")}

                        </div>

                    </article>

                `).join("")}

            </div>

        </section>
    `;


    // HANDLE CHECKBOX CHANGES
    const checkboxes = mainContent.querySelectorAll(
        ".roadmap-checkbox"
    );

    checkboxes.forEach(checkbox => {

        checkbox.addEventListener("change", () => {

            const stepId = Number(checkbox.dataset.stepId);

            const completionText = checkbox.parentElement.querySelector(
                ".roadmap-completion-text"
            );

            if (checkbox.checked) {

                completeStep(stepId);
                completionText.textContent = "Completed";

            } else {

                uncompleteStep(stepId);
                completionText.textContent = "Mark complete";

            }

        });

    });

}
