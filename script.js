// Job filtering functionality
class JobFilter {
    constructor() {
        this.jobs = [];
        this.filters = {
            team: 'all',
            location: 'all',
            search: ''
        };
        
        try {
            this.init();
        } catch (error) {
            console.error('Failed to initialize job filter:', error);
        }
    }

    init() {
        // Parse jobs from DOM
        this.parseJobs();
        
        // Populate location dropdown
        this.populateLocationDropdown();
        
        // Set up event listeners
        this.setupEventListeners();
    }

    parseJobs() {
        const jobElements = document.querySelectorAll('.job-item');
        
        jobElements.forEach((element, index) => {
            const job = {
                element: element,
                department: element.getAttribute('data-department'),
                title: element.getAttribute('data-title'),
                location: element.getAttribute('data-location'),
                originalIndex: index
            };
            
            this.jobs.push(job);
        });
    }

    populateLocationDropdown() {
        const locationSelect = document.getElementById('location-filter');
        const locations = new Set();
        
        this.jobs.forEach(job => {
            locations.add(job.location);
        });
        
        const sortedLocations = Array.from(locations).sort();
        
        sortedLocations.forEach(location => {
            const option = document.createElement('option');
            option.value = location.toLowerCase();
            option.textContent = location;
            locationSelect.appendChild(option);
        });
    }

    setupEventListeners() {
        const teamSelect = document.getElementById('team-filter');
        const locationSelect = document.getElementById('location-filter');
        const searchInput = document.getElementById('search-filter');
        
        teamSelect.addEventListener('change', (e) => {
            this.filters.team = e.target.value;
            this.applyFilters();
        });
        
        locationSelect.addEventListener('change', (e) => {
            this.filters.location = e.target.value;
            this.applyFilters();
        });
        
        // Debounce search input
        let searchTimeout;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                this.filters.search = e.target.value.toLowerCase().trim();
                this.applyFilters();
            }, 300);
        });
    }

    applyFilters() {
        let visibleJobs = this.jobs;
        
        // Filter by team/department
        if (this.filters.team !== 'all') {
            visibleJobs = visibleJobs.filter(job => 
                job.department === this.filters.team
            );
        }
        
        // Filter by location
        if (this.filters.location !== 'all') {
            visibleJobs = visibleJobs.filter(job => 
                job.location.toLowerCase() === this.filters.location
            );
        }
        
        // Filter by search text
        if (this.filters.search) {
            visibleJobs = visibleJobs.filter(job => 
                job.title.toLowerCase().includes(this.filters.search)
            );
        }
        
        // Update DOM
        this.updateDisplay(visibleJobs);
    }

    updateDisplay(visibleJobs) {
        const visibleJobElements = new Set(visibleJobs.map(job => job.element));
        
        // Hide/show jobs with smooth transitions
        this.jobs.forEach(job => {
            if (visibleJobElements.has(job.element)) {
                job.element.classList.remove('hidden');
                job.element.setAttribute('aria-hidden', 'false');
            } else {
                job.element.classList.add('hidden');
                job.element.setAttribute('aria-hidden', 'true');
            }
        });
        
        // Update department counts and visibility
        const departments = document.querySelectorAll('.department-section');
        let anyVisible = false;
        
        departments.forEach(dept => {
            const deptName = dept.getAttribute('data-department');
            const visibleJobsInDept = visibleJobs.filter(job => 
                job.department === deptName
            );
            
            const countElement = dept.querySelector('.job-count');
            const jobList = dept.querySelector('.job-list');
            
            if (visibleJobsInDept.length > 0) {
                dept.classList.remove('hidden');
                dept.setAttribute('aria-hidden', 'false');
                countElement.textContent = `[${visibleJobsInDept.length.toString().padStart(2, '0')}]`;
                
                // Renumber visible jobs in this department
                let jobIndex = 1;
                const jobItems = dept.querySelectorAll('.job-item:not(.hidden)');
                jobItems.forEach(item => {
                    const numberElement = item.querySelector('.job-number');
                    if (numberElement) {
                        numberElement.textContent = `[${jobIndex.toString().padStart(2, '0')}]`;
                        jobIndex++;
                    }
                });
                
                anyVisible = true;
            } else {
                dept.classList.add('hidden');
                dept.setAttribute('aria-hidden', 'true');
            }
        });
        
        // Show/hide no results message
        const noResults = document.getElementById('no-results');
        if (!anyVisible) {
            noResults.style.display = 'block';
        } else {
            noResults.style.display = 'none';
        }
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new JobFilter();
    });
} else {
    new JobFilter();
}

// Smooth scroll for CTA button
document.addEventListener('DOMContentLoaded', () => {
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
