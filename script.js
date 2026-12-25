// ================================
// PORTFOLIO WEBSITE JAVASCRIPT
// ================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all features
    initializeNavigation();
    initializeThemeToggle();
    initializeSmoothScrolling();
    initializeAnimations();
    initializeSkillBars();
    initializeActivityModals();
    initializeJobModals();
    initializeProjectModals();
    initializeContactForm();
    initializeMobileMenu();
    
    console.log('Portfolio website initialized successfully!');
});

// ================================
// NAVIGATION FUNCTIONALITY
// ================================

function initializeNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Add scroll effect to navbar
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            if (document.documentElement.getAttribute('data-theme') === 'dark') {
                navbar.style.background = 'rgba(15, 23, 42, 0.98)';
            }
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            if (document.documentElement.getAttribute('data-theme') === 'dark') {
                navbar.style.background = 'rgba(15, 23, 42, 0.95)';
            }
        }
    });
    
    // Add active state to navigation links based on scroll position
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ================================
// DARK MODE TOGGLE FUNCTIONALITY
// ================================

function initializeThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const html = document.documentElement;
    
    // Check for saved theme preference or default to dark mode
    const savedTheme = localStorage.getItem('theme') || 'dark';
    html.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    // Theme toggle event listener
    themeToggle.addEventListener('click', function() {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Add animation effect
        themeToggle.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            themeToggle.style.transform = 'rotate(0deg)';
        }, 300);
    });
    
    function updateThemeIcon(theme) {
        const icon = themeToggle.querySelector('i');
        if (theme === 'dark') {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }
}

// ================================
// SMOOTH SCROLLING FUNCTIONALITY
// ================================

function initializeSmoothScrolling() {
    // Add smooth scrolling to all navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Account for navbar height
                
                // Add click animation using CSS class
                if (this.classList.contains('nav-link')) {
                    const linkElement = this;
                    
                    // Add animation class for text
                    linkElement.classList.add('nav-clicked');
                    
                    // Create a temporary element to show underline growth
                    const underline = document.createElement('div');
                    underline.style.cssText = `
                        position: absolute;
                        bottom: -5px;
                        left: 0;
                        width: 100%;
                        height: 3px;
                        background-color: var(--primary-color);
                        transform-origin: center;
                        animation: underlineGrow 0.8s ease-out;
                        pointer-events: none;
                        z-index: 10;
                    `;
                    linkElement.style.position = 'relative';
                    linkElement.appendChild(underline);
                    
                    // Remove animation after scroll completes
                    setTimeout(() => {
                        linkElement.classList.remove('nav-clicked');
                        if (underline && underline.parentNode) {
                            underline.remove();
                        }
                    }, 800);
                }
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const mobileMenu = document.getElementById('nav-menu');
                const mobileToggle = document.getElementById('mobile-menu-toggle');
                mobileMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
            }
        });
    });
}

// ================================
// ANIMATION INITIALIZATION
// ================================

function initializeAnimations() {
    // Initialize AOS (Animate On Scroll) library
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
    }
    
    // Custom animations for hero section
    initializeHeroAnimations();
    
    // Add hover effects to project cards
    initializeProjectHoverEffects();
    
    // Add typing animation to hero tagline (optional enhancement)
    initializeTypingAnimation();
}

function initializeHeroAnimations() {
    // Add stagger animation to hero elements
    const heroElements = document.querySelectorAll('.hero-content > *');
    
    heroElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.8s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, (index + 1) * 200);
    });
    
    // Initialize background animation
    console.log('About to initialize background animation...');
    // Add delay to ensure DOM is ready
    setTimeout(() => {
        initializeBackgroundAnimation();
    }, 100);
}

function initializeProjectHoverEffects() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

function initializeTypingAnimation() {
    const tagline = document.querySelector('.hero-tagline');
    if (!tagline) return;
    
    const text = tagline.textContent;
    tagline.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            tagline.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    
    // Start typing animation after hero name animation
    setTimeout(typeWriter, 1500);
}

// ================================
// SKILLS PROGRESS BARS ANIMATION
// ================================

function initializeSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    // Create intersection observer for skill bars animation
    if ('IntersectionObserver' in window) {
        const skillObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const skillBar = entry.target;
                    const skillLevel = skillBar.getAttribute('data-skill');
                    
                    // Animate the skill bar
                    setTimeout(() => {
                        skillBar.style.width = skillLevel + '%';
                    }, 300);
                    
                    // Stop observing this element
                    observer.unobserve(skillBar);
                }
            });
        }, {
            threshold: 0.5,
            rootMargin: '0px 0px -100px 0px'
        });
        
        skillBars.forEach(bar => skillObserver.observe(bar));
    } else {
        // Fallback for browsers without IntersectionObserver
        skillBars.forEach(bar => {
            const skillLevel = bar.getAttribute('data-skill');
            bar.style.width = skillLevel + '%';
        });
    }
}

// ================================
// ACTIVITY MODALS FUNCTIONALITY
// ================================

function initializeActivityModals() {
    // Activity data - replace with your actual content
    const activityData = {
        activity1: {
            title: "College Ambassador, KrazyBee (RVCE)",
            timeline: "Sept 2016 - Oct 2018",
            icon: "fas fa-bullhorn",
            placeTitle: "KrazyBee",
            placeDescription: "KrazyBee was a Bengaluru-based student credit and micro-lending platform.",
            roleImpact: "As College Ambassador for KrazyBee at RVCE, I was responsible for driving student registrations and increasing brand visibility on campus. During our annual college fest, our booth faced a major challenge — it saw almost no footfall, despite a formal marketing plan to drive engagement. At the same time, the fest committee was short on funds, and students were reluctant to buy concert passes. I proposed a solution that aligned everyone's interests: I negotiated with the fest committee to purchase 1,000 concert passes for ₹50,000 and tied them to KrazyBee sign-ups as free incentives. The result: over 400 registrations in just three days, a packed booth, and much-needed funding for the fest. I was later invited to join KrazyBee's city-level promotions team."
        },
        activity2: {
            title: "Football Team, RVCE",
            timeline: "Aug 2017 - May 2019",
            icon: "fas fa-futbol",
            placeTitle: "RVCE Football Team",
            placeDescription: "The official football team of RV College of Engineering competes in university and state-level tournaments",
            roleImpact: "I joined RVCE's Football B Team in 2017, earned promotion to the A Team within six months, and was named Vice-Captain in 2018. Alongside my captain, I helped lead the team to our first-ever appearance in the VTU Finals — a milestone for the college. We trained rigorously for 2 hours a day, 5 days a week, year-round, with only a short break during the academic offseason. Beyond my role on the field, I focused on building team cohesion — organizing practice drills, motivating junior players, and coordinating match-day strategy."
        },
        activity2_old: {
            title: "Data Enrichment Initiative",
            year: "2024",
            category: "Leadership",
            icon: "fas fa-database",
            description: "Led a cross-functional data enrichment initiative across multiple vendor datasets using advanced ML techniques. Spearheaded the implementation of canopy clustering and similarity scoring algorithms (TF-IDF, Jaccard, JSD), followed by Smith-Waterman sequence alignment and XGBoost-based pairwise classification to dramatically improve data matching precision.",
            achievements: [
                "Achieved 30% increase in patient data fill rate across vendor datasets",
                "Led cross-functional team implementing advanced ML matching algorithms",
                "Delivered probabilistic imputations enhancing data quality and completeness"
            ],
            skills: ["Team Leadership", "XGBoost", "Data Engineering", "ML Algorithms"]
        },
        activity3: {
            title: "Research Intern, DARE(DRDO)",
            timeline: "Jan 2019 - Jun 2019",
            icon: "fas fa-satellite-dish",
            placeTitle: "DARE, DRDO",
            placeDescription: "The Defence Avionics Research Establishment(DARE) develops advanced avionics, electronic warfare, and drone systems for India's defense.",
            roleImpact: "Worked alongside scientists and defense engineers on signal processing modules for radar and avionics. Developed a bidirectional hybrid coupler in 8-12 GHz plan with minimum energy loss for MiG Sukhoi Su-30MKI. Ran and build simulation models to test waveform stability and signal noise response under extreme operational conditions."
        },
        activity4: {
            title: "Analytics Intern, Unacademy",
            timeline: "Oct 2019 - Dec 2019",
            icon: "fas fa-chart-bar",
            placeTitle: "Unacademy",
            placeDescription: "India's one of the largest ed-tech platforms, offering live and recorded courses by educators across competitive exams and skills",
            roleImpact: "Started with the Operations team, where I identified recurring scheduling conflicts that forced students to choose between popular classes. I proposed a demand-based scheduling model that prioritized sessions by student engagement and tutor preference, replacing manual coordination with data-driven logic. I was moved to the Product team, where the system was automated. The new model resolved scheduling conflicts, improved traffic, and boosted satisfaction for both students and tutors."
        },
        activity5: {
            title: "Volunteer, CUPA",
            timeline: "Jan 2020 - Oct 2022",
            icon: "fas fa-paw",
            placeTitle: "CUPA",
            placeDescription: "Compassion Unlimited Plus Action (CUPA) is a Bangalore-based animal welfare NGO dedicated to the rescue, treatment, and rehabilitation of injured and abandoned animals.",
            roleImpact: "During the COVID-19 lockdown, when shelter staff shortages and stray animal distress were at their peak, I volunteered at CUPA. I assisted in the daily care and rehabilitation of rescued dogs, many of whom were injured, abandoned, or in need of medical support. I also contributed to adoption drives, helping connect animals with prospective families, and took part in awareness campaigns on responsible pet ownership and foster programs. I also encouraged friends to volunteer, one of whom adopted a stray from a drive."
        },
    };
    
    // Make functions globally available
    window.openActivityModal = function(activityId) {
        const modal = document.getElementById('activity-modal');
        const activity = activityData[activityId];
        
        if (!activity || !modal) return;
        
        // Check if this is the new format (has placeTitle and roleImpact)
        const isNewFormat = activity.placeTitle && activity.roleImpact;
        
        // Update modal icon - use company logo if available (for activity4 - Unacademy)
        const iconContainer = document.getElementById('activity-modal-icon-container');
        if (activityId === 'activity4') {
            iconContainer.innerHTML = '<img src="attached_assets/Unacademy Logo_1755871378047.jpeg" alt="Unacademy" style="width: 100%; height: 100%; object-fit: contain; border-radius: var(--radius-md);" />';
            iconContainer.className = 'modal-icon company-logo';
        } else {
            iconContainer.innerHTML = `<i id="modal-icon" class="${activity.icon}"></i>`;
            iconContainer.className = 'modal-icon';
        }
        
        document.getElementById('modal-title').textContent = activity.title;
        
        if (isNewFormat) {
            // New format: show place and Role & Impact
            const modalHeader = document.querySelector('.modal-header');
            const existingMeta = modalHeader.querySelector('.modal-meta');
            if (existingMeta) existingMeta.style.display = 'none';
            
            document.getElementById('modal-description').innerHTML = `
                <div style="margin-bottom: 1.5rem;">
                    <h4 style="color: var(--primary); font-size: 1.1rem; margin-bottom: 0.5rem; font-weight: 600;">${activity.placeTitle}</h4>
                    <p style="color: var(--text-secondary); line-height: 1.6;">${activity.placeDescription}</p>
                </div>
                <div>
                    <h4 style="color: var(--primary); font-size: 1.1rem; margin-bottom: 0.75rem; font-weight: 600;">Role & Impact:</h4>
                    <p style="color: var(--text); line-height: 1.8;">${activity.roleImpact}</p>
                </div>
            `;
            
            // Hide achievements and skills sections for new format
            const achievementsSection = document.querySelector('.modal-achievements');
            const skillsSection = document.querySelector('.modal-skills');
            if (achievementsSection) achievementsSection.style.display = 'none';
            if (skillsSection) skillsSection.style.display = 'none';
        } else {
            // Old format: keep existing behavior
            const modalHeader = document.querySelector('.modal-header');
            const existingMeta = modalHeader.querySelector('.modal-meta');
            if (existingMeta) existingMeta.style.display = 'flex';
            
            document.getElementById('modal-year').textContent = activity.year;
            document.getElementById('modal-category').textContent = activity.category;
            document.getElementById('modal-description').textContent = activity.description;
            
            // Update achievements
            const achievementsList = document.getElementById('modal-achievements');
            achievementsList.innerHTML = activity.achievements.map(achievement => 
                `<li>${achievement}</li>`
            ).join('');
            
            // Update skills
            const skillsContainer = document.getElementById('modal-skills');
            skillsContainer.innerHTML = activity.skills.map(skill => 
                `<span class="skill-tag">${skill}</span>`
            ).join('');
            
            // Show achievements and skills sections for old format
            const achievementsSection = document.querySelector('.modal-achievements');
            const skillsSection = document.querySelector('.modal-skills');
            if (achievementsSection) achievementsSection.style.display = 'block';
            if (skillsSection) skillsSection.style.display = 'block';
        }
        
        // Show modal with animation
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };
    
    window.closeActivityModal = function() {
        const modal = document.getElementById('activity-modal');
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    };
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            window.closeActivityModal();
            if (window.closeJobModal) {
                window.closeJobModal();
            }
        }
    });
}

// ================================
// JOB EXPERIENCE MODALS FUNCTIONALITY  
// ================================

function initializeJobModals() {
    // Job data - exactly like activityData structure
    const jobData = {
        job1: {
            title: "Senior Data Scientist",
            company: "Definitive Healthcare",
            duration: "Aug 2024 - Present",
            icon: "fas fa-building",
            description: "Leading GenAI and data strategy initiatives in healthcare analytics. Responsible for building GenAI-powered pipelines for sentiment mapping and developing data enrichment solutions. Mentoring analysts on technical skills, ownership, and professional ethos.",
            achievements: [
                "Led a data enrichment initiative integrating two vendor datasets on anonymized IDs, resulting in a 30% increase in data fill rate.",
                "Applied canopy clustering to block similar records, Jaccard/JSD to measure attribute overlap and distributional divergence, and Smith–Waterman to align temporal treatment patterns.",
                "Augmented outputs with an XGBoost-based pairwise classifier to improve match precision, enriched by probabilistic imputation.",
                "Built a GenAI-powered pipeline analysing 25K+ patient forum posts (Reddit, Inspire) using GPT-3.5 to generate insights that informed the client's patient engagement strategy.",
                "Automated data extraction with Selenium, used spaCy to structure unstructured text, and applied BERT-based thematic clustering to generate sentiment maps.",
                "Developed a mentoring framework for junior team members to track progress in technical and business skills; assessed strengths and gaps, identified areas of improvement, and balanced delegation to support both upskilling and delivery needs."
            ],
            skills: ["Python", "SQL", "XGBoost", "Clustering", "Statistical Algorithms", "Selenium", "SpaCy", "Applied LLM(GenAI)", "Behavioral Analytics", "Automation", "AWS (Glue, Redshift, SageMaker)", "Dataiku", "Team Management", "Leadership", "Stakeholder Management"]
        },
        job2: {
            title: "Data Scientist", 
            company: "Definitive Healthcare",
            duration: "Jul 2023 - Jul 2024",
            icon: "fas fa-laptop-code",
            description: "Developed predictive models for multiple rare diseases to identify high-probability patients, mapped associated physicians, and supported targeted marketing strategy design. Built a multimodal prediction framework that was standardized into a reusable methodology and later used to win further client engagements.",
            achievements: [
                "Developed a patient predictive model for a rare disease orphan drug client, resulting in 50% diagnosis among highly predicted patients within six months, projecting a 60% market share increase.",
                "Conducted clinical research to identify cohorts and assign weighted features, trained an XGBoost model, and applied BIRCH clustering to refine patient-level predictions.",
                "Identified top associated physicians using Bayesian scoring and specialty affinity modeling, and deployed outputs via a BI dashboard alongside a targeted marketing strategy informed by prior physician network analysis",
                "Designed a multimodal predictive model by integrating image-based features with structured patient attributes using TensorFlow CNNs, expanding predictive accuracy for a new disease area",
                "Parameterized and formalized the modeling methodology into an adaptive framework, enabling scalability across disease areas and serving as the basis for successful pitches that secured additional client projects"
            ],
            skills: ["Python", "SQL", "XGBoost", "Clustering", "Statistical Algorithms", "Selenium", "SpaCy", "Applied LLM(GenAI)", "Behavioral Analytics", "Automation", "AWS (Glue, Redshift, SageMaker)", "Dataiku", "Team Management", "Leadership", "Stakeholder Management"]
        },
        job3: {
            title: "Data Science Analyst",
            company: "Definitive Healthcare", 
            duration: "Jul 2022 - Jun 2023",
            icon: "fas fa-database",
            description: "Built a physician segmentation strategy for optimised marketing costs and expanding reach. Built and automated analytics dashboards to deliver healthcare market insights.",
            achievements: [
                "Designed a physician segmentation strategy to optimize resource allocation in marketing, achieving a projected 12% market share increase and 10% reduction in marketing costs.",
                "Identified high-impact physician groups by clustering referral patterns, measured influence through network centrality graphs.",
                "Built and automated COVID-19 dashboards providing biweekly updates to stakeholders on COVID-19 US market",
                "Identified a region of interest and proposed a territory-specific plan that improved market visibility and sales performance within two months."
            ],
            skills: ["Python", "SQL", "Clustering", "Network Centrality(Louvain, Leiden)", "Commercial Analytics", "Automation", "Data Storytelling", "Snowflake", "Databricks", "Power BI", "Stakeholder Management"]
        },
        job4: {
            title: "Business Process Analyst",
            company: "IBM",
            duration: "Jun 2021 - Apr 2022", 
            icon: "fas fa-chart-line",
            description: "Solved a long-stalled inventory reconciliation issue by converting it into a scalable enhancement later adopted across all APAC centres. Supported enterprise-scale data migration and optimization initiatives, ensuring zero data loss and effective cross-functional collaboration.",
            achievements: [
                "Transformed a 6-month manual inventory reconciliation (product expiry) process into an automated enhancement, reducing manual intervention by 50%+; piloted in Singapore warehouse and scaled across all APAC centres.",
                "Analysed 5 years of system logs to identify terminal issues; collaborated with Procurement, Material Management, and Sales & Distribution teams to design a SQL function, integrated it into existing jobs, and monitored performance for 4 weeks.",
                "Contributed to migration of 4.2B+ records from legacy SAP ECC systems to SAP S/4HANA, ensuring zero data loss and full audit traceability."
            ],
            skills: ["SQL", "Supply Chain Analytics", "Data Strategy", "SAP BODS", "Automation", "Cross Functional Collaboration", "Stakeholder Management"]
        }
    };
    
    // Make functions globally available - exactly like activity modal
    window.openJobModal = function(jobId) {
        const modal = document.getElementById('job-modal');
        const job = jobData[jobId];
        
        if (!job || !modal) return;
        
        // Update modal icon - use company logo if available
        const iconContainer = document.getElementById('job-modal-icon-container');
        if (job.company === 'Definitive Healthcare') {
            iconContainer.innerHTML = '<img src="attached_assets/Definitive Healthcare Logo_1755871172336.png" alt="Definitive Healthcare" style="width: 100%; height: 100%; object-fit: contain; border-radius: var(--radius-md);" />';
            iconContainer.className = 'modal-icon company-logo';
        } else if (job.company === 'IBM') {
            iconContainer.innerHTML = '<img src="attached_assets/IBM Logo_1755871297851.png" alt="IBM" style="width: 100%; height: 100%; object-fit: contain; border-radius: var(--radius-md);" />';
            iconContainer.className = 'modal-icon company-logo';
        } else {
            iconContainer.innerHTML = `<i id="job-modal-icon" class="${job.icon}"></i>`;
            iconContainer.className = 'modal-icon';
        }
        
        document.getElementById('job-modal-title').textContent = job.title;
        document.getElementById('job-modal-company').textContent = job.company;
        document.getElementById('job-modal-duration').textContent = job.duration;
        document.getElementById('job-modal-description').textContent = job.description;
        
        // Update achievements
        const achievementsList = document.getElementById('job-modal-achievements');
        achievementsList.innerHTML = job.achievements.map(achievement => 
            `<li>${achievement}</li>`
        ).join('');
        
        // Update skills
        const skillsContainer = document.getElementById('job-modal-skills');
        skillsContainer.innerHTML = job.skills.map(skill => 
            `<span class="skill-tag">${skill}</span>`
        ).join('');
        
        // Show modal with animation
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };
    
    window.closeJobModal = function() {
        const modal = document.getElementById('job-modal');
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    };
}

// ================================
// PROJECT MODALS FUNCTIONALITY
// ================================

function initializeProjectModals() {
    // Project data - detailed information for each project
    const projectData = {
        project1: {
            title: "HCP Influence Network",
            year: "2025",
            category: "Machine Learning / Network Science",
            icon: "fas fa-project-diagram",
            description: "Designed and developed an HCP Influence Network to augment traditional target list generation by incorporating real-world physician influence and referral dynamics. While existing targeting approaches relied primarily on patient interaction attributes, this project introduced network-based influence modeling to capture how HCPs impact prescribing behavior through professional connections, referrals, and market positioning. By modeling HCPs as nodes within a healthcare interaction graph, the solution enabled a more holistic and realistic view of physician importance—leading to optimized targeting strategies and improved marketing reach for client campaigns. The solution was highly appreciated internally and has since been adopted as a standard component across all HCP targeting engagements.",
            achievements: [
                "Introduced network centrality–based influence scoring (PageRank, Degree, Betweenness) to quantify real-world HCP impact beyond patient volume",
                "Built HCP referral and interaction graphs using longitudinal patient journeys and referral patterns",
                "Applied Louvain community detection to uncover natural HCP clusters driven by referral behavior, geography, and patient demographics",
                "Enhanced HCP tiering logic by combining patient-based metrics with network influence signals, improving prioritization accuracy",
                "Enabled community-aware targeting, allowing clients to focus on high-influence HCPs with maximum downstream reach",
                "Delivered actionable insights for precision marketing, improving campaign efficiency and reducing redundant outreach"
            ],
            skills: ["Python", "NetworkX", "Scikit-learn", "Pandas", "Graph Analytics", "Healthcare Analytics", "Data Engineering"]
        },
        project2: {
            title: "GenAI-Powered Patient Voice Intelligence Engine",
            year: "2024", 
            category: "Generative AI / Applied NLP",
            icon: "fas fa-robot",
            description: "Designed and built a GenAI-driven patient insights engine to extract structured, decision-ready intelligence from large volumes of unstructured patient narratives. The platform ingests and processes 25,000+ patient forum posts from sources such as Reddit and Inspire, transforming raw conversations into interpretable sentiment, themes, and engagement drivers. The pipeline combines scalable web ingestion, privacy-first text processing, and LLM-assisted semantic understanding to surface patterns that are difficult to capture through traditional NLP alone. By leveraging GPT-based thematic abstraction alongside classical preprocessing, the solution enabled stakeholders to directly access the voice of the patient at scale—bridging qualitative experience with quantitative insight.",
            achievements: [
                "Engineered an end-to-end GenAI pipeline to convert unstructured patient narratives into structured insight layers",
                "Processed 25K+ patient posts, capturing sentiment, emotional tone, and experiential signals across disease journeys",
                "Implemented LLM-driven thematic clustering to identify recurring concerns, unmet needs, and engagement triggers",
                "Built semantic sentiment maps translating free-text narratives into actionable strategy inputs for client teams",
                "Applied regex-based and rule-driven de-identification to ensure privacy preservation and HIPAA-aligned compliance",
                "Enabled rapid exploration of patient discourse without manual annotation, significantly reducing analysis turnaround time"
            ],
            skills: ["GPT-3.5", "Python", "Selenium", "NLP", "LLM-based Thematic Modeling", "Sentiment Analysis", "Data Privacy & De-identification", "Web Scraping"]
        },
        project3: {
            title: "Rare Disease Patient Identification – PROS",
            year: "2023–2024",
            category: "Machine Learning / Healthcare Analytics",
            icon: "fas fa-heartbeat",
            description: "Led a predictive analytics initiative in the rare disease PROS (PIK3CA-Related Overgrowth Spectrum) to identify undiagnosed patients from large-scale, noisy healthcare datasets. After conducting in-depth disease research, I identified a key limitation in the original approach: relying solely on supervised learning risked missing heterogeneous clinical presentations inherent to rare diseases. To address this, I proposed and implemented a parallel clustering framework alongside the supervised model to uncover latent phenotypic patterns. I took full ownership of this analysis, enabling stakeholders to move beyond binary predictions and gain visibility into distinct plausible phenotypes driving patient risk. The solution significantly expanded the scope and depth of patient identification and was instrumental in improving downstream clinical outcomes.",
            achievements: [
                "Designed a dual-track modeling approach combining supervised prediction with unsupervised clustering on clinical phenotypes",
                "Identified and surfaced distinct patient subgroups representing heterogeneous PROS presentations",
                "Enriched feature engineering by incorporating phenotype-driven signals into the predictive pipeline",
                "Enabled stakeholders to interpret why patients were flagged, not just who was flagged",
                "Achieved strong real-world impact, with over 50% of prioritized patients formally diagnosed within months",
                "Earned sustained client trust, leading to continued involvement across six subsequent engagements and designation as the primary point of contact",
                "Currently leading the next-generation PROS framework, focused on building a scalable, reusable pipeline adaptable across multiple rare disease areas"
            ],
            skills: ["Python", "Scikit-learn", "XGBoost", "Clustering Algorithms", "Pandas", "Healthcare Analytics", "Feature Engineering"]
        }
    };
    
    // Global function to open project modal
    window.openProjectModal = function(id) {
        const project = projectData[id];
        if (!project) return;
        
        const modal = document.getElementById('project-modal');
        if (!modal) return;
        
        // Populate modal content
        document.getElementById('project-modal-icon').className = project.icon;
        document.getElementById('project-modal-title').textContent = project.title;
        document.getElementById('project-modal-year').textContent = project.year;
        document.getElementById('project-modal-category').textContent = project.category;
        document.getElementById('project-modal-description').textContent = project.description;
        
        // Project links removed as requested
        
        // Populate achievements
        const achievementsList = document.getElementById('project-modal-achievements');
        achievementsList.innerHTML = '';
        project.achievements.forEach(achievement => {
            const li = document.createElement('li');
            li.textContent = achievement;
            achievementsList.appendChild(li);
        });
        
        // Populate skills
        const skillsContainer = document.getElementById('project-modal-skills');
        skillsContainer.innerHTML = '';
        project.skills.forEach(skill => {
            const span = document.createElement('span');
            span.className = 'skill-tag';
            span.textContent = skill;
            skillsContainer.appendChild(span);
        });
        
        // Show modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };
    
    // Global function to close project modal
    window.closeProjectModal = function() {
        const modal = document.getElementById('project-modal');
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    };
    
    // Close modal when clicking outside
    const modal = document.getElementById('project-modal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeProjectModal();
            }
        });
        
        // Close modal on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeProjectModal();
            }
        });
    }
    
    console.log('Project modals initialized successfully');
}

// ================================
// CONTACT FORM FUNCTIONALITY
// ================================

function initializeContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };
            
            // Validate form
            if (validateForm(formData)) {
                // Simulate form submission (since this is frontend-only)
                showFormSuccess();
                contactForm.reset();
            }
        });
    }
}

function validateForm(data) {
    const errors = [];
    
    // Name validation
    if (!data.name.trim()) {
        errors.push('Name is required');
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim()) {
        errors.push('Email is required');
    } else if (!emailRegex.test(data.email)) {
        errors.push('Please enter a valid email address');
    }
    
    // Message validation
    if (!data.message.trim()) {
        errors.push('Message is required');
    } else if (data.message.trim().length < 10) {
        errors.push('Message must be at least 10 characters long');
    }
    
    // Show errors if any
    if (errors.length > 0) {
        showFormErrors(errors);
        return false;
    }
    
    return true;
}

function showFormErrors(errors) {
    // Remove existing error messages
    const existingErrors = document.querySelectorAll('.form-error');
    existingErrors.forEach(error => error.remove());
    
    // Create error container
    const errorContainer = document.createElement('div');
    errorContainer.className = 'form-error';
    errorContainer.style.cssText = `
        background-color: #fee2e2;
        color: #dc2626;
        padding: 1rem;
        border-radius: 0.5rem;
        margin-bottom: 1rem;
        border: 1px solid #fecaca;
    `;
    
    // Add error messages
    const errorList = document.createElement('ul');
    errorList.style.cssText = 'margin: 0; padding-left: 1.5rem;';
    
    errors.forEach(error => {
        const errorItem = document.createElement('li');
        errorItem.textContent = error;
        errorList.appendChild(errorItem);
    });
    
    errorContainer.appendChild(errorList);
    
    // Insert error container at the beginning of the form
    const form = document.getElementById('contact-form');
    form.insertBefore(errorContainer, form.firstChild);
    
    // Scroll to error
    errorContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function showFormSuccess() {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.form-error, .form-success');
    existingMessages.forEach(message => message.remove());
    
    // Create success message
    const successContainer = document.createElement('div');
    successContainer.className = 'form-success';
    successContainer.style.cssText = `
        background-color: #d1fae5;
        color: #065f46;
        padding: 1rem;
        border-radius: 0.5rem;
        margin-bottom: 1rem;
        border: 1px solid #a7f3d0;
        text-align: center;
    `;
    
    successContainer.innerHTML = `
        <i class="fas fa-check-circle" style="margin-right: 0.5rem;"></i>
        Thank you for your message! I'll get back to you soon.
    `;
    
    // Insert success message at the beginning of the form
    const form = document.getElementById('contact-form');
    form.insertBefore(successContainer, form.firstChild);
    
    // Remove success message after 5 seconds
    setTimeout(() => {
        successContainer.remove();
    }, 5000);
    
    // Scroll to success message
    successContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ================================
// MOBILE MENU FUNCTIONALITY
// ================================

function initializeMobileMenu() {
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (mobileToggle && mobileMenu) {
        // Toggle mobile menu
        mobileToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            mobileMenu.classList.toggle('active');
            mobileToggle.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            if (mobileMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
        
        // Close mobile menu when clicking nav links
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
                mobileMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        // Close mobile menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        // Close mobile menu on window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                mobileMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        // Add touch support for better mobile interaction
        let touchStartY = 0;
        mobileMenu.addEventListener('touchstart', function(e) {
            touchStartY = e.touches[0].clientY;
        });
        
        mobileMenu.addEventListener('touchmove', function(e) {
            const touchCurrentY = e.touches[0].clientY;
            const touchDiff = touchStartY - touchCurrentY;
            
            // If scrolling up at the top of menu, prevent default to avoid page scroll
            if (mobileMenu.scrollTop <= 0 && touchDiff < 0) {
                e.preventDefault();
            }
        });
    }
}

// ================================
// UTILITY FUNCTIONS
// ================================

// Debounce function for performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Add optimized scroll listener
const optimizedScrollHandler = throttle(function() {
    // Handle scroll-based functionality here if needed
}, 100);

window.addEventListener('scroll', optimizedScrollHandler);

// ================================
// ADDITIONAL INTERACTIVE FEATURES
// ================================

// Add parallax effect to hero section (optional)
function initializeParallaxEffect() {
    const hero = document.querySelector('.hero-section');
    
    if (hero) {
        window.addEventListener('scroll', throttle(function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        }, 10));
    }
}

// Add loading animation (optional)
function showLoadingAnimation() {
    const loadingOverlay = document.createElement('div');
    loadingOverlay.id = 'loading-overlay';
    loadingOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: var(--bg-color);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        transition: opacity 0.5s ease;
    `;
    
    loadingOverlay.innerHTML = `
        <div style="text-align: center;">
            <div style="width: 50px; height: 50px; border: 3px solid var(--border-color); border-top: 3px solid var(--primary-color); border-radius: 50%; animation: spin 1s linear infinite; margin-bottom: 1rem;"></div>
            <p style="color: var(--text-muted);">Loading...</p>
        </div>
    `;
    
    // Add spin animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(loadingOverlay);
    
    // Remove loading overlay after page load
    window.addEventListener('load', function() {
        setTimeout(() => {
            loadingOverlay.style.opacity = '0';
            setTimeout(() => {
                loadingOverlay.remove();
            }, 500);
        }, 1000);
    });
}

// ================================
// SPACE TRAVELING STARFIELD ANIMATION
// ================================

function initializeBackgroundAnimation() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) {
        console.warn('Particles canvas not found');
        return;
    }
    
    console.log('Initializing space starfield animation...');
    const ctx = canvas.getContext('2d');
    let stars = [];
    let animationId;
    let mouseX = 0;
    let mouseY = 0;
    
    // Responsive canvas sizing
    function resizeCanvas() {
        const container = canvas.parentElement;
        canvas.width = container.offsetWidth;
        canvas.height = container.offsetHeight;
    }
    
    // Star class for space traveling effect
    class Star {
        constructor() {
            this.reset();
        }
        
        reset() {
            // Position stars in 3D space
            this.x = (Math.random() - 0.5) * canvas.width * 2;
            this.y = (Math.random() - 0.5) * canvas.height * 2;
            this.z = Math.random() * 2000 + 1000; // Start far away
            
            // Star properties
            const colorRand = Math.random();
            if (colorRand < 0.7) {
                // 70% white stars
                this.color = `rgba(255, 255, 255, ${0.8 + Math.random() * 0.2})`;
                this.baseOpacity = 0.8 + Math.random() * 0.2;
            } else if (colorRand < 0.9) {
                // 20% yellow stars
                this.color = `rgba(255, 255, 200, ${0.7 + Math.random() * 0.3})`;
                this.baseOpacity = 0.7 + Math.random() * 0.3;
            } else {
                // 10% dimmer stars for depth
                this.color = `rgba(200, 200, 220, ${0.3 + Math.random() * 0.2})`;
                this.baseOpacity = 0.3 + Math.random() * 0.2;
            }
            
            // Size variation
            this.size = Math.random() * 2 + 0.5;
            
            // Optional twinkle effect
            this.twinkleSpeed = 0.02 + Math.random() * 0.03;
            this.twinkleOffset = Math.random() * Math.PI * 2;
        }
        
        update(speed, parallaxX = 0, parallaxY = 0) {
            // Move star toward viewer (decrease z)
            this.z -= speed;
            
            // Apply subtle parallax effect from mouse
            const parallaxStrength = 0.02;
            this.x += parallaxX * parallaxStrength;
            this.y += parallaxY * parallaxStrength;
            
            // Reset star when it passes the viewer
            if (this.z <= 1) {
                this.reset();
            }
        }
        
        draw(time) {
            // Project 3D position to 2D screen
            const perspective = 1000;
            const scale = perspective / this.z;
            
            const screenX = (this.x * scale) + canvas.width / 2;
            const screenY = (this.y * scale) + canvas.height / 2;
            
            // Calculate size based on distance
            const size = this.size * scale;
            
            // Calculate opacity (fade out as star gets close)
            const distanceFade = Math.min(this.z / 500, 1);
            const twinkle = Math.sin(time * this.twinkleSpeed + this.twinkleOffset) * 0.3 + 0.7;
            const opacity = this.baseOpacity * distanceFade * twinkle;
            
            // Only draw if star is on screen
            if (screenX >= -50 && screenX <= canvas.width + 50 &&
                screenY >= -50 && screenY <= canvas.height + 50 &&
                size > 0.1) {
                
                ctx.save();
                
                // Draw glow for larger stars
                if (size > 1.5) {
                    ctx.globalAlpha = opacity * 0.3;
                    ctx.fillStyle = this.color;
                    ctx.shadowBlur = size * 3;
                    ctx.shadowColor = this.color;
                    ctx.beginPath();
                    ctx.arc(screenX, screenY, size * 2, 0, Math.PI * 2);
                    ctx.fill();
                }
                
                // Draw main star
                ctx.globalAlpha = opacity;
                ctx.fillStyle = this.color;
                ctx.shadowBlur = size * 2;
                ctx.shadowColor = this.color;
                ctx.beginPath();
                ctx.arc(screenX, screenY, size, 0, Math.PI * 2);
                ctx.fill();
                
                // Draw star trail for fast-moving stars
                if (size > 2) {
                    const trailLength = size * 3;
                    const gradient = ctx.createLinearGradient(
                        screenX,
                        screenY,
                        screenX - (this.x / this.z) * trailLength,
                        screenY - (this.y / this.z) * trailLength
                    );
                    gradient.addColorStop(0, this.color.replace(/[\d.]+\)$/g, `${opacity})`));
                    gradient.addColorStop(1, this.color.replace(/[\d.]+\)$/g, '0)'));
                    
                    ctx.globalAlpha = opacity * 0.5;
                    ctx.strokeStyle = gradient;
                    ctx.lineWidth = size * 0.5;
                    ctx.beginPath();
                    ctx.moveTo(screenX, screenY);
                    ctx.lineTo(
                        screenX - (this.x / this.z) * trailLength,
                        screenY - (this.y / this.z) * trailLength
                    );
                    ctx.stroke();
                }
                
                ctx.restore();
            }
        }
    }
    
    // Initialize stars
    function initStars() {
        stars = [];
        const isMobile = window.innerWidth <= 768;
        const starCount = isMobile ? 150 : 250;
        
        for (let i = 0; i < starCount; i++) {
            const star = new Star();
            // Distribute stars evenly in z-space for seamless loop
            star.z = (i / starCount) * 2000 + 1000;
            stars.push(star);
        }
        console.log(`Initialized ${starCount} stars for space travel`);
    }
    
    // Animation loop
    function animate() {
        const time = Date.now() * 0.001;
        
        // Clear canvas with fade effect for trails
        ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Base speed - gentle, immersive motion
        const baseSpeed = 3;
        
        // Update and draw all stars
        stars.forEach(star => {
            star.update(baseSpeed, mouseX, mouseY);
            star.draw(time);
        });
        
        animationId = requestAnimationFrame(animate);
    }
    
    // Mouse movement for subtle parallax
    function handleMouseMove(e) {
        const rect = canvas.getBoundingClientRect();
        mouseX = (e.clientX - rect.left - canvas.width / 2) * 0.05;
        mouseY = (e.clientY - rect.top - canvas.height / 2) * 0.05;
    }
    
    // Initialize and start animation
    function startAnimation() {
        console.log('Starting space starfield animation...');
        resizeCanvas();
        initStars();
        animate();
    }
    
    // Handle window resize
    const debouncedResize = debounce(() => {
        resizeCanvas();
        initStars();
    }, 250);
    
    // Event listeners
    window.addEventListener('resize', debouncedResize);
    canvas.addEventListener('mousemove', handleMouseMove);
    
    // Reduced motion support
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!prefersReducedMotion.matches) {
        startAnimation();
    }
    
    // Listen for reduced motion changes
    prefersReducedMotion.addEventListener('change', () => {
        if (prefersReducedMotion.matches) {
            cancelAnimationFrame(animationId);
        } else {
            startAnimation();
        }
    });
    
    // Cleanup function
    return function cleanup() {
        if (animationId) {
            cancelAnimationFrame(animationId);
        }
        window.removeEventListener('resize', debouncedResize);
        canvas.removeEventListener('mousemove', handleMouseMove);
    };
}

// Initialize loading animation
// showLoadingAnimation(); // Uncomment to enable loading animation

// ================================
// PERFORMANCE OPTIMIZATIONS
// ================================

// Lazy load images (if you add more images later)
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for browsers without IntersectionObserver
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    }
}

// Add scroll-to-top button (optional)
function initializeScrollToTop() {
    const scrollButton = document.createElement('button');
    scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollButton.className = 'scroll-to-top';
    scrollButton.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background-color: var(--primary-color);
        color: white;
        border: none;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: var(--shadow-lg);
    `;
    
    document.body.appendChild(scrollButton);
    
    // Show/hide scroll button based on scroll position
    window.addEventListener('scroll', throttle(function() {
        if (window.scrollY > 500) {
            scrollButton.style.opacity = '1';
            scrollButton.style.visibility = 'visible';
        } else {
            scrollButton.style.opacity = '0';
            scrollButton.style.visibility = 'hidden';
        }
    }, 100));
    
    // Scroll to top when clicked
    scrollButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize scroll-to-top button
// initializeScrollToTop(); // Uncomment to enable scroll-to-top button

console.log('Portfolio JavaScript loaded successfully! 🚀');
