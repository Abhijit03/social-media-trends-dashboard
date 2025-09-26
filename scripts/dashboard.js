// Update your existing functions to work with Bootstrap
function initializeDashboard() {
    // Bootstrap dropdowns
    const timeRangeDropdown = document.getElementById('timeRange');
    if (timeRangeDropdown) {
        timeRangeDropdown.addEventListener('change', function() {
            updateDashboardData(this.value);
        });
    }

    // Bootstrap card interactions
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            // Add Bootstrap classes for active state
            cards.forEach(c => c.classList.remove('border-primary'));
            this.classList.add('border-primary');
        });
    });

    // Bootstrap tab functionality for filters
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.classList.remove('btn-primary');
                btn.classList.add('btn-outline-primary');
            });
            
            // Add active class to clicked button
            this.classList.add('active');
            this.classList.remove('btn-outline-primary');
            this.classList.add('btn-primary');
            
            // Your existing filter logic
            filterTrends(this.textContent.trim());
        });
    });
}