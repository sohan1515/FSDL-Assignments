// Auto-close alerts after 5 seconds
document.addEventListener('DOMContentLoaded', function() {
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(alert => {
        setTimeout(() => {
            alert.style.display = 'none';
        }, 5000);
    });
});

// Form validation helper
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhoneNumber(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phone === '' || phoneRegex.test(phone);
}

// Export table to CSV
function exportTableToCSV(filename = 'export.csv') {
    const table = document.querySelector('table');
    if (!table) return;
    
    const rows = [];
    table.querySelectorAll('tr').forEach(row => {
        const cells = [];
        row.querySelectorAll('td, th').forEach(cell => {
            cells.push('"' + cell.textContent.trim().replace(/"/g, '""') + '"');
        });
        rows.push(cells.join(','));
    });
    
    const csv = rows.join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
}

// Confirm deletion
function confirmDelete(message = 'Are you sure?') {
    return confirm(message);
}

// Format date to readable format
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Load events via API
async function loadEvents() {
    try {
        const response = await fetch('/api/events');
        const events = await response.json();
        
        const eventsList = document.getElementById('events-list');
        if (eventsList) {
            eventsList.innerHTML = '';
            events.forEach(event => {
                const eventCard = createEventCard(event);
                eventsList.appendChild(eventCard);
            });
        }
    } catch (error) {
        console.error('Error loading events:', error);
    }
}

// Create event card element
function createEventCard(event) {
    const card = document.createElement('div');
    card.className = 'event-card';
    
    const isFull = event.is_full ? 'full' : 'available';
    const badgeText = event.is_full ? 'FULL' : `${event.registered}/${event.capacity}`;
    
    card.innerHTML = `
        <div class="event-header">
            <h3>${event.name}</h3>
            <span class="event-badge ${isFull}">${badgeText}</span>
        </div>
        <div class="event-body">
            <p class="event-date">📅 ${formatDate(event.event_date)}</p>
            ${event.location ? `<p class="event-location">📍 ${event.location}</p>` : ''}
        </div>
        <div class="event-footer">
            <a href="/event/${event.id}" class="btn btn-primary">View Details</a>
            ${!event.is_full ? `<a href="/event/${event.id}/register" class="btn btn-success">Register</a>` : ''}
        </div>
    `;
    
    return card;
}

// Load participants via API
async function loadParticipants(eventId) {
    try {
        const response = await fetch(`/api/event/${eventId}/participants`);
        if (!response.ok) throw new Error('Unauthorized');
        
        const participants = await response.json();
        const participantsList = document.getElementById('participants-list');
        
        if (participantsList) {
            participantsList.innerHTML = '';
            participants.forEach(participant => {
                const item = document.createElement('div');
                item.className = 'participant-item';
                item.innerHTML = `
                    <strong>${participant.name}</strong><br>
                    Email: ${participant.email}<br>
                    ${participant.phone ? `Phone: ${participant.phone}<br>` : ''}
                    ${participant.company ? `Company: ${participant.company}` : ''}
                `;
                participantsList.appendChild(item);
            });
        }
    } catch (error) {
        console.error('Error loading participants:', error);
    }
}

// Real-time form validation
function setupFormValidation() {
    const emailInputs = document.querySelectorAll('input[type="email"]');
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    
    emailInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                this.style.borderColor = 'var(--danger-color)';
                this.title = 'Please enter a valid email';
            } else {
                this.style.borderColor = '';
                this.title = '';
            }
        });
    });
    
    phoneInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value && !validatePhoneNumber(this.value)) {
                this.style.borderColor = 'var(--danger-color)';
                this.title = 'Please enter a valid phone number';
            } else {
                this.style.borderColor = '';
                this.title = '';
            }
        });
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    setupFormValidation();
});
