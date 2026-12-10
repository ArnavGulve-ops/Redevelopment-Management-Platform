import { getDocuments, addDocument, deleteDocument, getDocumentById } from "../services/document-service.js";

const CATEGORIES = ["Legal", "Financial", "Technical", "Approvals", "Other"];
const MAX_FILE_SIZE = 1024 * 1024;
const ALLOWED_EXTENSIONS = ["pdf", "doc", "docx", "xls", "xlsx", "png", "jpg", "jpeg"];

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
}

function formatFileSize(bytes) {
    if (!Number.isFinite(Number(bytes))) return "—";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Date unavailable";
    return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(date);
}

export function renderDocumentsPage() {
    const mainContent = document.getElementById("main-content");
    if (!mainContent) return;

    mainContent.innerHTML = `
        <section class="dashboard-page">
            <div class="page-header">
                <span class="hero-eyebrow">DOCUMENT MANAGEMENT</span>
                <h1 class="page-title">Society Documents</h1>
                <p class="page-subtitle">Organise and manage important redevelopment documents in one place.</p>
            </div>

            <section class="dashboard-profile-section">
                <div class="section-heading">
                    <h2>Upload Documents</h2>
                    <p>Add important documents related to your society's redevelopment project.</p>
                </div>
                <form id="document-upload-form">
                    <div class="profile-form-grid">
                        <div class="form-group profile-full-width">
                            <label for="documentFile">Select Document</label>
                            <input type="file" id="documentFile" name="documentFile" accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg" required>
                            <small>PDF, DOC, DOCX, XLS, XLSX, JPG or PNG · Maximum 1 MB per file</small>
                        </div>
                        <div class="form-group">
                            <label for="documentCategory">Document Category</label>
                            <select id="documentCategory" name="documentCategory" required>
                                ${CATEGORIES.map(category => `<option value="${category}">${category}</option>`).join("")}
                            </select>
                        </div>
                    </div>
                    <div class="profile-form-actions">
                        <button type="submit" class="btn btn-primary">Upload Document</button>
                        <span id="document-upload-message" role="status" aria-live="polite"></span>
                    </div>
                </form>
                <p class="document-storage-notice"><strong>Prototype storage:</strong> files are saved in this browser only. Do not upload confidential or sensitive society documents. Browser storage can fill up; keep files small.</p>
            </section>

            <section class="dashboard-profile-section">
                <div class="section-heading">
                    <h2>Document Library</h2>
                    <p>Search, filter, download and manage uploaded documents.</p>
                </div>
                <div class="document-toolbar">
                    <div class="form-group document-search-group">
                        <label for="documentSearch">Search documents</label>
                        <input type="search" id="documentSearch" placeholder="Search by file name...">
                    </div>
                    <div class="form-group document-filter-group">
                        <label for="documentFilter">Filter by category</label>
                        <select id="documentFilter">
                            <option value="all">All categories</option>
                            ${CATEGORIES.map(category => `<option value="${category}">${category}</option>`).join("")}
                        </select>
                    </div>
                    <p class="document-count" id="document-count" aria-live="polite"></p>
                </div>
                <div id="document-list"></div>
            </section>
        </section>
    `;

    const uploadForm = document.getElementById("document-upload-form");
    const fileInput = document.getElementById("documentFile");
    const categoryInput = document.getElementById("documentCategory");
    const message = document.getElementById("document-upload-message");
    const searchInput = document.getElementById("documentSearch");
    const filterInput = document.getElementById("documentFilter");

    function showMessage(text, type = "success") {
        message.textContent = text;
        message.className = `document-message is-${type}`;
    }

    function renderDocumentList() {
        const list = document.getElementById("document-list");
        const count = document.getElementById("document-count");
        if (!list || !count) return;

        const allDocuments = getDocuments();
        const query = searchInput.value.trim().toLowerCase();
        const category = filterInput.value;
        const filtered = allDocuments.filter(item => {
            const matchesName = String(item.name || "").toLowerCase().includes(query);
            const matchesCategory = category === "all" || item.category === category;
            return matchesName && matchesCategory;
        });
        count.textContent = `${filtered.length} of ${allDocuments.length} document${allDocuments.length === 1 ? "" : "s"}`;

        if (!allDocuments.length) {
            list.innerHTML = `<div class="activity-empty"><div class="activity-empty-icon">📁</div><h3>No documents uploaded yet</h3><p>Upload your first redevelopment document to get started.</p></div>`;
            return;
        }
        if (!filtered.length) {
            list.innerHTML = `<div class="activity-empty"><div class="activity-empty-icon">⌕</div><h3>No matching documents</h3><p>Try another search term or category.</p></div>`;
            return;
        }

        list.innerHTML = `
            <div class="document-table-wrapper">
                <table class="document-table">
                    <thead><tr><th>Document Name</th><th>Category</th><th>File Size</th><th>Upload Date</th><th>Actions</th></tr></thead>
                    <tbody>
                        ${filtered.map(item => `
                            <tr>
                                <td><strong>${escapeHTML(item.name)}</strong></td>
                                <td><span class="document-category">${escapeHTML(item.category)}</span></td>
                                <td>${formatFileSize(item.size)}</td>
                                <td>${formatDate(item.uploadedAt)}</td>
                                <td><div class="document-actions">
                                    <button type="button" class="document-download-btn" data-download-id="${escapeHTML(item.id)}">Download</button>
                                    <button type="button" class="document-delete-btn" data-delete-id="${escapeHTML(item.id)}">Delete</button>
                                </div></td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>`;
    }

    uploadForm.addEventListener("submit", event => {
        event.preventDefault();
        const file = fileInput.files?.[0];
        if (!file) return showMessage("Choose a file before uploading.", "error");
        if (file.size > MAX_FILE_SIZE) return showMessage("File is too large. Maximum allowed size is 1 MB.", "error");
        const extension = file.name.split(".").pop().toLowerCase();
        if (!ALLOWED_EXTENSIONS.includes(extension)) return showMessage("This file format is not supported.", "error");
        if (file.size === 0) return showMessage("This file is empty. Choose another file.", "error");

        const reader = new FileReader();
        showMessage("Reading and saving document...", "info");
        reader.onload = () => {
            const saved = addDocument({
                name: file.name,
                category: categoryInput.value,
                type: file.type || "application/octet-stream",
                size: file.size,
                data: reader.result
            });
            if (!saved) return showMessage("Could not save the file. Browser storage may be full; remove an old file or use a smaller one.", "error");
            uploadForm.reset();
            showMessage("Document uploaded successfully.", "success");
            renderDocumentList();
        };
        reader.onerror = () => showMessage("The browser could not read this file. Please try again.", "error");
        reader.readAsDataURL(file);
    });

    searchInput.addEventListener("input", renderDocumentList);
    filterInput.addEventListener("change", renderDocumentList);

    mainContent.addEventListener("click", async event => {
        const downloadButton = event.target.closest("[data-download-id]");
        const deleteButton = event.target.closest("[data-delete-id]");

        if (downloadButton) {
            const item = getDocumentById(downloadButton.dataset.downloadId);
            if (!item?.data) {
                showMessage("This document's stored file data could not be found.", "error");
                return;
            }
            try {
                const response = await fetch(item.data);
                if (!response.ok) throw new Error("Unable to read stored file data");
                const blob = await response.blob();
                const objectUrl = URL.createObjectURL(blob);
                const link = window.document.createElement("a");
                link.href = objectUrl;
                link.download = item.name || "download";
                link.style.display = "none";
                window.document.body.appendChild(link);
                link.click();
                link.remove();
                window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
                showMessage(`Download started: ${item.name}`, "success");
            } catch (error) {
                console.error("Document download failed:", error);
                showMessage("Download failed. Please try again or re-upload this file.", "error");
            }
        }

        if (deleteButton) {
            const item = getDocumentById(deleteButton.dataset.deleteId);
            if (!item) return;
            if (!window.confirm(`Delete "${item.name}" from this browser? This cannot be undone.`)) return;
            if (deleteDocument(item.id)) {
                showMessage("Document deleted.", "success");
                renderDocumentList();
            } else {
                showMessage("Unable to delete this document. Please try again.", "error");
            }
        }
    });

    renderDocumentList();
}
