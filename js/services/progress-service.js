
import { roadmapPhases, roadmapSteps } from "../data/roadmap-data.js";

import {
    getCompletedSteps,
    getRecentActivities
} from "./storage-service.js";


// Get overall redevelopment progress
export function getOverallProgress() {

    const completedSteps = getCompletedSteps();

    const totalSteps = roadmapSteps.length;

    const validCompletedSteps = completedSteps.filter(stepId =>
        roadmapSteps.some(step => step.id === stepId)
    );

    const completedCount = new Set(validCompletedSteps).size;

    const pendingCount = totalSteps - completedCount;

    const percentage = totalSteps > 0
        ? Math.round((completedCount / totalSteps) * 100)
        : 0;

    return {
        totalSteps,
        completedCount,
        pendingCount,
        percentage
    };
}


// Get progress for an individual phase
export function getPhaseProgress(phaseId) {

    const completedSteps = getCompletedSteps();

    const phaseSteps = roadmapSteps.filter(
        step => step.phaseId === Number(phaseId)
    );

    const totalSteps = phaseSteps.length;

    const completedCount = phaseSteps.filter(
        step => completedSteps.includes(step.id)
    ).length;

    const percentage = totalSteps > 0
        ? Math.round((completedCount / totalSteps) * 100)
        : 0;

    return {
        phaseId: Number(phaseId),
        totalSteps,
        completedCount,
        pendingCount: totalSteps - completedCount,
        percentage
    };
}


// Get progress for all phases
export function getAllPhaseProgress() {

    return roadmapPhases.map(phase => ({
        ...phase,
        progress: getPhaseProgress(phase.id)
    }));
}


// Get complete dashboard progress summary
export function getProgressSummary() {

    return {
        overall: getOverallProgress(),
        phases: getAllPhaseProgress()
    };
}


// Get recent completed activities
export function getRecentActivitySummary() {

    const activities = getRecentActivities();

    return activities
        .map(activity => {

            const step = roadmapSteps.find(
                item => item.id === activity.stepId
            );

            if (!step) return null;

            const phase = roadmapPhases.find(
                item => item.id === step.phaseId
            );

            return {
                stepId: step.id,
                title: step.title,
                phaseName: phase ? phase.name : "Unknown Phase",
                completedAt: activity.completedAt
            };

        })
        .filter(Boolean)
        .sort((a, b) =>
            new Date(b.completedAt) - new Date(a.completedAt)
        )
        .slice(0, 5);
}
