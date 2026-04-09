// Store PDF list
let pdfFiles = [];

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadPDFFiles();
    setupSearch();
    updateLastModified();
});

// Load PDF files from the pdf folder recursively
async function loadPDFFiles() {
    try {
        const response = await fetch('api/files');
        const data = await response.json();
        pdfFiles = data.files.filter(file => file.toLowerCase().endsWith('.pdf'));
        renderPDFs(pdfFiles);
    } catch (error) {
        console.warn('api/files endpoint unavailable. Falling back to pdf-list.json if present.');
        
        try {
            const fallbackResponse = await fetch('pdf-list.json');
            if (!fallbackResponse.ok) {
                throw new Error('pdf-list.json not available');
            }
            const fallbackData = await fallbackResponse.json();
            pdfFiles = fallbackData.files.filter(file => file.toLowerCase().endsWith('.pdf'));
            renderPDFs(pdfFiles);
        } catch (fallbackError) {
            const saved = localStorage.getItem('pdfFiles');
            if (saved) {
                pdfFiles = JSON.parse(saved);
                renderPDFs(pdfFiles);
            } else {
                showNoPDFsMessage();
            }
        }
    }
}

// Render PDF cards grouped by folder
function renderPDFs(files) {
    const container = document.getElementById('pdfContainer');
    
    if (files.length === 0) {
        showNoPDFsMessage();
        return;
    }

    const grouped = groupPDFFiles(files);
    container.innerHTML = Object.entries(grouped).map(([group, items]) => `
        <section class="pdf-group">
            <div class="group-header">
                <h2 class="group-title">${sanitizeGroupName(group)}</h2>
                <span class="group-count">${items.length} file${items.length === 1 ? '' : 's'}</span>
            </div>
            <div class="pdf-group-grid">
                ${items.map((file) => `
                    <div class="pdf-card" data-filename="${file}">
                        <div class="pdf-icon">📄</div>
                        <div class="pdf-name">${sanitizeFilename(file)}</div>
                        <div class="pdf-actions">
                            <a href="${file}" target="_blank" class="btn btn-view">View</a>
                            <a href="${file}" download="${file}" class="btn btn-download">Download</a>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>
    `).join('');

    document.getElementById('fileCount').textContent = files.length;
}

function groupPDFFiles(files) {
    return files.reduce((groups, file) => {
        const parts = file.split('/');
        const group = parts.length > 2 ? parts.slice(1, -1).join(' / ') : 'General';

        if (!groups[group]) {
            groups[group] = [];
        }
        groups[group].push(file);
        return groups;
    }, {});
}

function sanitizeGroupName(group) {
    return group === 'General' ? 'Main folder' : group;
}

// Show message when no PDFs found
function showNoPDFsMessage() {
    const container = document.getElementById('pdfContainer');
    container.innerHTML = `
        <div class="no-files">
            <div class="no-files-icon">📭</div>
            <h3>No PDF files found</h3>
            <p>Place your PDF files inside the <code>pdf/</code> folder and organize them into subfolders if needed.</p>
            <p style="margin-top: 10px; color: #aaa; font-size: 0.9em;">
                Tip: Use the Python server (python server.py) or create/refresh pdf-list.json for Live Server.
            </p>
        </div>
    `;
    document.getElementById('fileCount').textContent = '0';
}

// Setup search functionality
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', function(e) {
        const query = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('.pdf-card');
        
        cards.forEach(card => {
            const filename = card.getAttribute('data-filename').toLowerCase();
            if (filename.includes(query)) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });

        document.querySelectorAll('.pdf-group').forEach(group => {
            const groupCards = group.querySelectorAll('.pdf-card');
            const allHidden = Array.from(groupCards).every(card => card.classList.contains('hidden'));
            group.classList.toggle('hidden', allHidden);
        });
    });
}

// Sanitize filename for display
function sanitizeFilename(filename) {
    const baseName = filename.split('/').pop();
    return baseName
        .replace(/\.pdf$/i, '')
        .replace(/[_-]/g, ' ')
        .replace(/\b\w/g, l => l.toUpperCase());
}

// Update last modified time
function updateLastModified() {
    const now = new Date();
    const timeString = now.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    document.getElementById('lastUpdated').textContent = timeString;
}

// For manual PDF list management (if needed)
window.addPDFsManually = function(filenames) {
    pdfFiles = filenames.filter(f => f.toLowerCase().endsWith('.pdf'));
    localStorage.setItem('pdfFiles', JSON.stringify(pdfFiles));
    renderPDFs(pdfFiles);
};
