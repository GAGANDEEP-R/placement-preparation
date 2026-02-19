/* KodNest Premium Build System - Main Logic */

document.addEventListener('DOMContentLoaded', () => {
    console.log('KodNest Premium System Initialized');

    // Example: Proof Footer Logic (To be expanded)
    const checkboxes = document.querySelectorAll('.proof-item input[type="checkbox"]');
    const statusBadge = document.getElementById('status-badge');

    function updateStatus() {
        if (!statusBadge) return;
        
        const allChecked = Array.from(checkboxes).every(cb => cb.checked);
        const someChecked = Array.from(checkboxes).some(cb => cb.checked);

        if (allChecked) {
            statusBadge.textContent = 'Shipped';
            statusBadge.className = 'status-badge status-shipped';
        } else if (someChecked) {
            statusBadge.textContent = 'In Progress';
            statusBadge.className = 'status-badge status-in-progress';
        } else {
            statusBadge.textContent = 'Not Started';
            statusBadge.className = 'status-badge status-not-started';
        }
    }

    checkboxes.forEach(cb => {
        cb.addEventListener('change', updateStatus);
    });
});
