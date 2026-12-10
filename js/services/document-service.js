const DOCUMENTS_STORAGE_KEY = "redevelopment_documents";

export function getDocuments() {
    try {
        const raw = localStorage.getItem(DOCUMENTS_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error("Unable to retrieve documents:", error);
        return [];
    }
}

function saveDocuments(documents) {
    try {
        localStorage.setItem(DOCUMENTS_STORAGE_KEY, JSON.stringify(documents));
        return true;
    } catch (error) {
        console.error("Unable to save documents:", error);
        return false;
    }
}

export function addDocument(fileRecord) {
    if (!fileRecord?.name || !fileRecord?.data) return null;
    const documents = getDocuments();
    const newDocument = {
        id: globalThis.crypto?.randomUUID?.() || `doc-${Date.now()}-${Math.random().toString(16).slice(2)}`,
        name: String(fileRecord.name),
        category: String(fileRecord.category || "Other"),
        type: String(fileRecord.type || "application/octet-stream"),
        size: Number(fileRecord.size) || 0,
        uploadedAt: new Date().toISOString(),
        data: fileRecord.data
    };
    documents.unshift(newDocument);
    return saveDocuments(documents) ? newDocument : null;
}

export function deleteDocument(documentId) {
    const documents = getDocuments();
    const updated = documents.filter(item => item.id !== documentId);
    if (updated.length === documents.length) return false;
    return saveDocuments(updated);
}

export function getDocumentById(documentId) {
    return getDocuments().find(item => item.id === documentId) || null;
}
