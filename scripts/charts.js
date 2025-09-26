function initializeCharts() {
    // Make charts responsive with Bootstrap
    const chartContainers = document.querySelectorAll('.chart-container');
    
    chartContainers.forEach(container => {
        const canvas = container.querySelector('canvas');
        if (canvas) {
            // Set responsive behavior
            canvas.style.maxWidth = '100%';
            canvas.style.height = 'auto';
            
            // Your existing chart initialization
            initializeTrendChart(canvas);
        }
    });
    
    // Bootstrap responsive event listener
    window.addEventListener('resize', function() {
        // Redraw charts on resize for Bootstrap responsiveness
        redrawCharts();
    });
}