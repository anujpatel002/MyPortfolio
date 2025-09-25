// PDF Print Helper
function optimizeForPDF() {
    // Add page break classes to long sections
    const sections = document.querySelectorAll('.section');
    sections.forEach((section, index) => {
        const height = section.offsetHeight;
        
        // If section is too long, allow page breaks
        if (height > 600) {
            section.classList.add('allow-page-break');
        }
        
        // Add page breaks before major sections
        if (index === 3 || index === 5) { // Skills and Projects
            section.classList.add('page-break-before');
        }
    });
    
    // Optimize experience items
    const expItems = document.querySelectorAll('.experience-item');
    expItems.forEach(item => {
        if (item.offsetHeight > 200) {
            item.classList.add('allow-page-break');
        }
    });
}

// Auto-optimize when printing
window.addEventListener('beforeprint', optimizeForPDF);