document.addEventListener('DOMContentLoaded', () => {
    // Portfolio data 
    const portfolio = {
        skills: [
            { name: "HTML", level: 95 },
            { name: "CSS", level: 90 },
            { name: "JavaScript", level: 85 },
            { name: "React.js", level: 80 },
            { name: "Python", level: 75 },
            { name: "Node.js", level: 70 },
            { name: "Git", level: 95}
        ],
        services: [
            { title: "Front-End Development", description: "Crafting beautiful and responsive user interfaces using React.js and modern CSS frameworks." },
            { title: "Back-End Development", description: "Building robust and scalable server-side applications and APIs with Node.js." },
            { title: "Database Management", description: "Designing and managing efficient databases for applications, primarily using MongoDB." },
            { title: "UI/UX Design", description: "Creating intuitive and user-friendly designs that enhance the overall user experience." }
        ],
        projects: [
            {
                title: "E-commerce Platform",
                description: "A full-stack e-commerce site with user authentication, product management, and a secure checkout process.",
                media: [
                    { type: 'video', url: "https://screenrec.com/share/fJU5KgnoOs" },
                    { type: 'video', url: "https://screenrec.com/share/lgKchfY76A" },
                     { type: 'video', url: "https://screenrec.com/share/lgKchfY76A" },
                ]
            },
            {
                title: "Portfolio Website v2",
                description: "An updated version of my personal portfolio website, showcasing new projects and skills with improved design and functionality.",
                media: [
                    { type: 'image', url: "./portfolio-screenshot-1.jpg" },
                    { type: 'video', url: "https://screenrec.com/share/xI3tRAX4E6" },
                    { type: 'image', url: "./portfolio-screenshot-2.jpg" }
                ]
            }
        ],
        social: {
            github: "https://github.com/your-username",
            linkedin: "https://linkedin.com/in/your-username",
            twitter: "https://twitter.com/your-username",
            whatsapp: "https://wa.me/256700737997", // WhatsApp added to data
            tiktok: "https://www.tiktok.com/@your-username",
            instagram: "https://www.instagram.com/your-username",
            youtube: "https://www.youtube.com/channel/your-channel-id"
        }
    };

    // ------------------------------------
    // --- Typing Animation Logic ---
    // ------------------------------------
    const typingTextElement = document.getElementById('typing-text-h1'); 
    const words = ['Hi am Bright Jemimmah']; 
    let wordIndex = 0;
    let charIndex = 0;
    
    function type() {
        if (!typingTextElement) return;
        const currentWord = words[wordIndex];
        const speed = 100; 

        if (charIndex < currentWord.length) {
            typingTextElement.textContent += currentWord.charAt(charIndex);
            charIndex++;
            setTimeout(type, speed); 
        } else {
            const cursor = document.querySelector('.cursor');
            if (cursor) cursor.classList.add('blinking');
        }
    }
    
    if (typingTextElement) {
        type();
    }


    // --- Dynamic Content Rendering ---
    const servicesGrid = document.querySelector('.services-grid');
    if (servicesGrid) {
        const servicesHtml = portfolio.services.map(service => `
            <div class="service-card">
                <h3>${service.title}</h3>
                <p>${service.description}</p>
            </div>
        `).join('');
        servicesGrid.insertAdjacentHTML('beforeend', servicesHtml);
    }

    const skillsGrid = document.querySelector('.skills-grid');
    if (skillsGrid) {
        const skillsHtml = portfolio.skills.map(skill => `
            <div class="skill-card">
                <div class="skill-header">
                    <span>${skill.name}</span>
                    <span>${skill.level}%</span>
                </div>
                <div class="skill-bar">
                    <div class="skill-level" style="width: ${skill.level}%;"></div>
                </div>
            </div>
        `).join('');
        skillsGrid.insertAdjacentHTML('beforeend', skillsHtml);
    }

    const projectsGrid = document.querySelector('.projects-grid');
    if (projectsGrid) {
        const projectsHtml = portfolio.projects.map((project, index) => `
            <div class="project-card">
                <div>
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                </div>
                <button class="demo-btn" data-project-index="${index}">Watch Demo</button>
            </div>
        `).join('');
        projectsGrid.insertAdjacentHTML('beforeend', projectsHtml);
    }

    // --- Social Links Dynamic Rendering (Excludes WhatsApp, which is fixed) ---
    const socialLinksContainer = document.querySelector('.social-links');
    if (socialLinksContainer) {
        const socialLinksHtml = Object.entries(portfolio.social).map(([platform, url]) => {
            if (platform === 'whatsapp') return ''; // Skip WhatsApp as it is now a floating icon
            
            let iconClass = platform;
            if (platform === 'linkedin') {
                iconClass = 'linkedin-in';
            }
            
            return `
                <a href="${url}" aria-label="${platform} profile" target="_blank" rel="noopener noreferrer">
                    <i class="fab fa-${iconClass}"></i>
                </a>
            `;
        }).join('');
        socialLinksContainer.insertAdjacentHTML('beforeend', socialLinksHtml);
    }

    // --- Media Modal Logic ---
    const mediaModal = document.getElementById('media-modal');
    const mediaDisplay = document.getElementById('modal-media-display');
    const closeMediaBtn = document.querySelector('#media-modal .close-modal');
    const prevMediaBtn = document.getElementById('prev-media-btn');
    const nextMediaBtn = document.getElementById('next-media-btn');
    const mediaCounter = document.getElementById('media-counter');
    const demoBtns = document.querySelectorAll('.demo-btn');

    let currentProjectIndex = -1;
    let currentMediaIndex = -1;

    function loadMedia(projectIndex, mediaIndex, direction = 'next') {
        const project = portfolio.projects[projectIndex];
        const media = project.media[mediaIndex];

        const existingMedia = mediaDisplay.querySelectorAll('iframe, img');
        existingMedia.forEach(el => {
            el.classList.remove('active');
            if (direction === 'next') {
                el.classList.add('inactive-left');
            } else {
                el.style.transform = 'translateX(100%)';
            }
            el.addEventListener('transitionend', () => el.remove(), { once: true });
            if (el.tagName === 'IFRAME') {
                el.src = ''; 
            }
        });

        let newMediaElement;
        if (media.type === 'video') {
            newMediaElement = document.createElement('iframe');
            newMediaElement.src = media.url;
            newMediaElement.setAttribute('allowfullscreen', '');
            newMediaElement.setAttribute('allow', 'autoplay; encrypted-media');
        } else if (media.type === 'image') {
            newMediaElement = document.createElement('img');
            newMediaElement.src = media.url;
            newMediaElement.alt = project.title + " Demo " + (mediaIndex + 1);
        }

        if (newMediaElement) {
            if (direction === 'next') {
                newMediaElement.style.transform = 'translateX(100%)';
            } else {
                newMediaElement.style.transform = 'translateX(-100%)';
            }
            newMediaElement.style.opacity = '0';

            mediaDisplay.appendChild(newMediaElement);

            void newMediaElement.offsetWidth;

            newMediaElement.classList.add('active');
            newMediaElement.style.transform = 'translateX(0)';
            newMediaElement.style.opacity = '1';
        }

        mediaCounter.textContent = `${mediaIndex + 1} / ${project.media.length}`;
        updateNavButtons(project.media.length);
    }

    function updateNavButtons(totalMedia) {
        prevMediaBtn.disabled = (currentMediaIndex === 0);
        nextMediaBtn.disabled = (currentMediaIndex === totalMedia - 1);
    }

    function closeMediaModal() {
        mediaModal.classList.remove('visible');
        mediaDisplay.querySelectorAll('iframe').forEach(iframe => iframe.src = '');
        mediaDisplay.innerHTML = ''; 
        currentProjectIndex = -1;
        currentMediaIndex = -1;
    }

    demoBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentProjectIndex = parseInt(btn.getAttribute('data-project-index'));
            currentMediaIndex = 0; 
            mediaModal.classList.add('visible');
            loadMedia(currentProjectIndex, currentMediaIndex, 'next'); 
        });
    });

    prevMediaBtn.addEventListener('click', () => {
        if (currentMediaIndex > 0) {
            currentMediaIndex--;
            loadMedia(currentProjectIndex, currentMediaIndex, 'prev');
        }
    });

    nextMediaBtn.addEventListener('click', () => {
        const project = portfolio.projects[currentProjectIndex];
        if (currentMediaIndex < project.media.length - 1) {
            currentMediaIndex++;
            loadMedia(currentProjectIndex, currentMediaIndex, 'next');
        }
    });

    closeMediaBtn.addEventListener('click', closeMediaModal);

    mediaModal.addEventListener('click', (e) => {
        if (e.target === mediaModal) {
            closeMediaModal();
        }
    });

    // --- Contact Form Logic (Uses Mailto) ---
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');
    const errorMsg = document.getElementById('form-error');
    const sendBtn = document.getElementById('send-message-btn');

    if (sendBtn) {
        sendBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (!nameInput.value || !emailInput.value || !messageInput.value) {
                errorMsg.textContent = 'Please fill out all fields.';
                return;
            }

            errorMsg.textContent = '';
            const subject = encodeURIComponent(`Message from ${nameInput.value}`);
            const body = encodeURIComponent(`Hello Bright, \n\n${messageInput.value}\n\nMy email is ${emailInput.value}`);
            window.location.href = `mailto:jemimmahbright@gmail.com?subject=${subject}&body=${body}`;
        });
    }
});