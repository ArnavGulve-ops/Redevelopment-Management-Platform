
export const roadmapPhases = [
    {
        id: 1,
        name: "Get Ready",
        steps: [1, 2, 3]
    },
    {
        id: 2,
        name: "Decide",
        steps: [4, 5, 6]
    },
    {
        id: 3,
        name: "Study",
        steps: [7, 8, 9]
    },
    {
        id: 4,
        name: "Choose Developer",
        steps: [10, 11, 12]
    },
    {
        id: 5,
        name: "Sign",
        steps: [13, 14]
    },
    {
        id: 6,
        name: "Approvals",
        steps: [15, 16, 17]
    },
    {
        id: 7,
        name: "Rebuild and Return",
        steps: [18, 19, 20]
    }
];


export const roadmapSteps = [
    // PHASE A — GET READY
    { id: 1, phaseId: 1, title: "Put the society's own house in order" },
    { id: 2, phaseId: 1, title: "Know the building's condition" },
    { id: 3, phaseId: 1, title: "Build the document file: title, approvals and members" },

    // PHASE B — DECIDE
    { id: 4, phaseId: 2, title: "Members' request and the PMC quotations" },
    { id: 5, phaseId: 2, title: "The first special general body meeting" },
    { id: 6, phaseId: 2, title: "Appoint the PMC properly" },

    // PHASE C — STUDY
    { id: 7, phaseId: 3, title: "The project report: what the society stands to gain" },
    { id: 8, phaseId: 3, title: "The committee approves the report and drafts the tender" },
    { id: 9, phaseId: 3, title: "The general body approves the tender, and it goes out" },

    // PHASE D — CHOOSE THE DEVELOPER
    { id: 10, phaseId: 4, title: "Open the bids in front of members" },
    { id: 11, phaseId: 4, title: "Check the developers before the vote" },
    { id: 12, phaseId: 4, title: "The selection meeting with the Registrar's officer" },

    // PHASE E — SIGN
    { id: 13, phaseId: 5, title: "The development agreement" },
    { id: 14, phaseId: 5, title: "Power of attorney and each member's PAAA" },

    // PHASE F — APPROVALS
    { id: 15, phaseId: 6, title: "CIDCO, the landlord" },
    { id: 16, phaseId: 6, title: "NMMC permissions and the NOCs" },
    { id: 17, phaseId: 6, title: "MahaRERA registration of the sale flats" },

    // PHASE G — REBUILD AND RETURN
    { id: 18, phaseId: 7, title: "Moving out" },
    { id: 19, phaseId: 7, title: "Construction: watching the developer" },
    { id: 20, phaseId: 7, title: "Completion, OC, allotment and handover" }
];
