// Portfolio-Resume Sync System
class PortfolioSync {
    constructor() {
        this.data = portfolioData;
    }
    
    // Update personal information
    updatePersonal(field, value) {
        this.data.personal[field] = value;
        this.syncToResume();
        this.syncToPortfolio();
    }
    
    // Update education information
    updateEducation(level, field, value) {
        this.data.education[level][field] = value;
        this.syncToResume();
    }
    
    // Update experience
    updateExperience(index, field, value) {
        if (this.data.experience[index]) {
            this.data.experience[index][field] = value;
            this.syncToResume();
        }
    }
    
    // Sync data to resume
    syncToResume() {
        if (typeof updateResumeContent === 'function') {
            updateResumeContent();
        }
    }
    
    // Sync data to portfolio
    syncToPortfolio() {
        // Update portfolio elements if on portfolio page
        const heroTitle = document.querySelector('.hero-title .highlight');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        
        if (heroTitle) heroTitle.textContent = this.data.personal.name;
        if (heroSubtitle) heroSubtitle.textContent = this.data.personal.title;
        
        // Update projects section
        this.updateProjectsSection();
        this.updateCertificatesSection();
        this.updateExperienceSection();
    }
    
    updateProjectsSection() {
        const projectsGrid = document.querySelector('.projects-grid');
        if (!projectsGrid || !this.data.projects) return;
        
        this.data.projects.forEach(project => {
            const projectCard = document.createElement('div');
            projectCard.className = 'project-card';
            projectCard.innerHTML = `
                <div class="project-content">
                    <h3>${project.name}</h3>
                    <p>${project.description}</p>
                    <div class="project-tags">
                        ${project.technologies.map(tech => `<span class="tag">${tech}</span>`).join('')}
                    </div>
                </div>
            `;
            projectsGrid.appendChild(projectCard);
        });
    }
    
    updateCertificatesSection() {
        const certsGrid = document.querySelector('.certificates-grid');
        if (!certsGrid || !this.data.certificates) return;
        
        this.data.certificates.forEach(cert => {
            const certCard = document.createElement('div');
            certCard.className = 'certificate-card';
            certCard.innerHTML = `
                <h3>${cert.name}</h3>
                <p class="certificate-issuer">${cert.issuer}</p>
                <p class="certificate-date">${cert.date}</p>
                <div class="certificate-skills">
                    ${cert.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
            `;
            certsGrid.appendChild(certCard);
        });
    }
    
    updateExperienceSection() {
        const timeline = document.querySelector('.timeline');
        if (!timeline) return;
        
        // Add new experiences from data
        this.data.experience.forEach((exp, index) => {
            if (index === 0) return; // Skip first one as it's already in HTML
            
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item';
            timelineItem.innerHTML = `
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                    <h3>${exp.title}</h3>
                    <h4>${exp.company}</h4>
                    <span class="timeline-date">${exp.duration || exp.startDate + ' - ' + exp.endDate}</span>
                    <p>${exp.description || ''}</p>
                    <ul>
                        ${exp.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
                    </ul>
                </div>
            `;
            timeline.appendChild(timelineItem);
        });
    }
    
    // Save data to localStorage for persistence
    saveData() {
        localStorage.setItem('portfolioData', JSON.stringify(this.data));
    }
    
    // Load data from localStorage
    loadData() {
        const saved = localStorage.getItem('portfolioData');
        if (saved) {
            this.data = JSON.parse(saved);
            portfolioData = this.data; // Update global data
        }
    }
}

// Initialize sync system
const portfolioSync = new PortfolioSync();

// Auto-load saved data on page load
document.addEventListener('DOMContentLoaded', function() {
    portfolioSync.loadData();
    portfolioSync.syncToResume();
    portfolioSync.syncToPortfolio();
});

// Save data before page unload
window.addEventListener('beforeunload', function() {
    portfolioSync.saveData();
});