// Shared data for portfolio and resume
const portfolioData = {
    personal: {
        name: "Anuj Patel",
        title: "Full Stack Developer & Tech Enthusiast",
        email: "anujvelani6@gmail.com",
        phone: "+91 6353432070",
        location: "Nadiad, Gujarat, India",
        linkedin: "linkedin.com/in/anuj-patel-5456bb2aa",
        github: "github.com/anujpatel002"
    },
    
    education: {
        bca: {
            degree: "Bachelor of Computer Applications (BCA)",
            institution: "Smt Chandaben Mohanbhai Patel Institute of Computer Applications (CMPICA), CHARUSAT",
            duration: "2022 - 2025",
            cgpa: "9.5/10"
        },
        hsc: {
            degree: "Higher Secondary Certificate (12th Standard)",
            institution: "Gujarat State Board",
            year: "2022",
            percentage: "63.5%"
        },
        ssc: {
            degree: "Secondary School Certificate (10th Standard)",
            institution: "Gujarat State Board",
            year: "2020",
            percentage: "68.5%"
        }
    },
    
    experience: [
        {
            title: "Web Designing Intern",
            company: "Inkulture Corporation",
            duration: "October 2023 - December 2023",
            achievements: [
                "Successfully completed comprehensive web designing program",
                "Mastered web development concepts and applications",
                "Demonstrated commitment to acquiring and applying development skills",
                "Recognized for accomplishments in web development training"
            ]
        }
    ],
    
    skills: {
        frontend: ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "Vue.js", "Bootstrap", "Tailwind CSS"],
        backend: ["Node.js", "Express.js", "Python", "MongoDB", "Firebase", "AWS", "Socket.IO"],
        tools: ["Git", "GitHub", "Docker", "VS Code", "JWT", "Razorpay"],
        ai: ["GitHub Copilot", "ChatGPT/AI Assistants", "Prompt Engineering", "OCR Integration", "Machine Learning"]
    },
    
    projects: [],
    certificates: []
};

// Function to update resume content
function updateResumeContent() {
    if (typeof document === 'undefined') return; // Check if running in browser
    
    const data = portfolioData;
    
    // Update personal info
    const nameEl = document.querySelector('.header h1');
    const titleEl = document.querySelector('.header h2');
    if (nameEl) nameEl.textContent = data.personal.name;
    if (titleEl) titleEl.textContent = data.personal.title;
    
    // Update contact info
    const contactInfo = document.querySelector('.contact-info');
    if (contactInfo) {
        contactInfo.innerHTML = `
            <span>📧 ${data.personal.email}</span>
            <span>📱 ${data.personal.phone}</span>
            <span>📍 ${data.personal.location}</span>
            <span>💼 ${data.personal.linkedin}</span>
            <span>🔗 ${data.personal.github}</span>
        `;
    }
    
    // Update education section
    const educationSection = document.querySelector('.section:has(h3:contains("Education"))');
    if (educationSection) {
        const educationContent = `
            <h3>Education</h3>
            <div class="education-item">
                <h4>${data.education.bca.degree}</h4>
                <div class="institution">${data.education.bca.institution}</div>
                <div class="date">${data.education.bca.duration} | CGPA: ${data.education.bca.cgpa}</div>
                <ul class="achievements">
                    <li>Specialization in Computer Science and Software Development</li>
                    <li>Relevant Coursework: Data Structures, Algorithms, Database Management, Web Development</li>
                    <li>Active participation in coding competitions and hackathons</li>
                </ul>
            </div>
            <div class="education-item">
                <h4>${data.education.hsc.degree}</h4>
                <div class="institution">${data.education.hsc.institution}</div>
                <div class="date">${data.education.hsc.year} | Percentage: ${data.education.hsc.percentage}</div>
            </div>
            <div class="education-item">
                <h4>${data.education.ssc.degree}</h4>
                <div class="institution">${data.education.ssc.institution}</div>
                <div class="date">${data.education.ssc.year} | Percentage: ${data.education.ssc.percentage}</div>
            </div>
        `;
        educationSection.innerHTML = educationContent;
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { portfolioData, updateResumeContent };
}