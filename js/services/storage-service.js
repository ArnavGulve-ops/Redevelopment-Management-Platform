
import { defaultSocietyProfile } from "../data/sample-society.js";

const STORAGE_KEY = "redevelopment_completed_steps";
const ACTIVITY_KEY = "redevelopment_recent_activities";
const SOCIETY_KEY = "redevelopment_society_profile";


// =====================================
// ROADMAP PROGRESS STORAGE
// =====================================

// Get all completed steps
export function getCompletedSteps() {
    try {
        const storedData = localStorage.getItem(STORAGE_KEY);

        if (!storedData) return [];

        const completedSteps = JSON.parse(storedData);

        return Array.isArray(completedSteps)
            ? completedSteps
            : [];

    } catch (error) {
        console.error("Error retrieving completed steps:", error);
        return [];
    }
}


// Save completed steps
export function saveCompletedSteps(completedSteps) {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(completedSteps)
        );

    } catch (error) {
        console.error("Error saving completed steps:", error);
    }
}


// Check whether a step is completed
export function isStepCompleted(stepId) {
    const completedSteps = getCompletedSteps();

    return completedSteps.includes(Number(stepId));
}


// Mark a step as completed
export function completeStep(stepId) {
    const completedSteps = getCompletedSteps();
    const id = Number(stepId);

    if (!completedSteps.includes(id)) {

        completedSteps.push(id);

        saveCompletedSteps(completedSteps);

        const activities = getRecentActivities();

        activities.push({
            stepId: id,
            completedAt: new Date().toISOString()
        });

        saveRecentActivities(activities);
    }
}


// Mark a step as incomplete
export function uncompleteStep(stepId) {
    const id = Number(stepId);

    const completedSteps = getCompletedSteps();

    const updatedSteps = completedSteps.filter(
        step => step !== id
    );

    saveCompletedSteps(updatedSteps);

    const activities = getRecentActivities();

    const updatedActivities = activities.filter(
        activity => activity.stepId !== id
    );

    saveRecentActivities(updatedActivities);
}


// =====================================
// RECENT ACTIVITY STORAGE
// =====================================

// Get recent activity records
export function getRecentActivities() {
    try {
        const storedData = localStorage.getItem(ACTIVITY_KEY);

        if (!storedData) return [];

        const activities = JSON.parse(storedData);

        return Array.isArray(activities)
            ? activities
            : [];

    } catch (error) {
        console.error("Error retrieving recent activities:", error);
        return [];
    }
}


// Save recent activity records
function saveRecentActivities(activities) {
    try {
        localStorage.setItem(
            ACTIVITY_KEY,
            JSON.stringify(activities)
        );

    } catch (error) {
        console.error("Error saving recent activities:", error);
    }
}


// =====================================
// SOCIETY PROFILE STORAGE
// =====================================

// Get society profile
export function getSocietyProfile() {
    try {
        const storedData = localStorage.getItem(SOCIETY_KEY);

        if (!storedData) {
            return { ...defaultSocietyProfile };
        }

        const savedProfile = JSON.parse(storedData);

        return {
            ...defaultSocietyProfile,
            ...savedProfile
        };

    } catch (error) {
        console.error("Error retrieving society profile:", error);

        return { ...defaultSocietyProfile };
    }
}


// Save society profile
export function saveSocietyProfile(profile) {
    try {
        const updatedProfile = {
            ...defaultSocietyProfile,
            ...profile
        };

        localStorage.setItem(
            SOCIETY_KEY,
            JSON.stringify(updatedProfile)
        );

        return true;

    } catch (error) {
        console.error("Error saving society profile:", error);

        return false;
    }
}
