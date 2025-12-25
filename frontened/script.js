// script.js - COMPLETE WORKING VERSION FOR YOUR SPECIFIC HTML
document.addEventListener('DOMContentLoaded', function() {
    console.log('ALERT NET - Script loaded');
    
    // Check which page we're on
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    console.log('Current page:', currentPage);
    
    // Setup based on current page
    switch(currentPage) {
        case 'index.html':
        case '':
            setupHomePage();
            break;
        case 'login.html':
            setupLoginPage();
            break;
        case 'register.html':
            setupRegisterPage();
            break;
        case 'report-incident.html':
            setupReportPage();
            break;
        case 'warden-dashboard.html':
            setupWardenDashboard();
            break;
        case 'admin-dashboard.html':
            setupAdminDashboard();
            break;
        default:
            // Check for other pages
            if (currentPage.includes('login')) setupLoginPage();
            else if (currentPage.includes('register')) setupRegisterPage();
            break;
    }
    
    // Setup logout if user is logged in
    checkAndSetupLogout();
});

// ====== HOME PAGE ======
function setupHomePage() {
    console.log('Home page loaded');
    // Nothing special needed for home page
}

// ====== LOGIN PAGE ======
function setupLoginPage() {
    console.log('Setting up login page');
    
    // Setup role selector
    setupRoleSelector('login');
    
    // Handle form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email')?.value;
            const password = document.getElementById('password')?.value;
            const activeRole = document.querySelector('.role-btn.active');
            const role = activeRole ? activeRole.getAttribute('data-role') : 'student';
            
            if (!email || !password) {
                alert('Please enter email and password');
                return;
            }
            
            // Show loading
            const submitBtn = this.querySelector('.btn-primary');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Logging in...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                // Store user data
                localStorage.setItem('currentUser', JSON.stringify({
                    name: role === 'admin' ? 'Dr Rehmat Ullah Khattak' : 'Student User',
                    email: email,
                    role: role,
                    token: 'mock-token-' + Date.now()
                }));
                
                alert(`Login successful as ${role}!`);
                
                // Redirect based on role
                if (role === 'admin') {
                    window.location.href = 'admin-dashboard.html';
                } else if (role === 'warden') {
                    window.location.href = 'warden-dashboard.html';
                } else {
                    window.location.href = 'report-incident.html';
                }
                
                // Reset button
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1000);
        });
    }
}

// ====== REGISTER PAGE ======
function setupRegisterPage() {
    console.log('Setting up register page');
    
    // Setup role selector
    setupRoleSelector('register');
    
    // Handle form submission
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('fullName')?.value;
            const email = document.getElementById('regEmail')?.value;
            const password = document.getElementById('regPassword')?.value;
            const confirmPassword = document.getElementById('confirmPassword')?.value;
            const activeRole = document.querySelector('.role-btn.active');
            const role = activeRole ? activeRole.getAttribute('data-role') : 'student';
            
            // Validation
            if (!name || !email || !password || !confirmPassword) {
                alert('Please fill all required fields');
                return;
            }
            
            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }
            
            if (password.length < 6) {
                alert('Password must be at least 6 characters');
                return;
            }
            
            // Show loading
            const submitBtn = this.querySelector('.btn-primary');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Registering...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                // Store user data
                localStorage.setItem('currentUser', JSON.stringify({
                    name: name,
                    email: email,
                    role: role,
                    token: 'mock-token-' + Date.now()
                }));
                
                alert(`Registration successful as ${role}!\nName: ${name}\nEmail: ${email}`);
                
                // Redirect based on role
                if (role === 'admin') {
                    window.location.href = 'admin-dashboard.html';
                } else if (role === 'warden') {
                    window.location.href = 'warden-dashboard.html';
                } else {
                    window.location.href = 'login.html';
                }
                
                // Reset button
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1000);
        });
    }
}

// ====== ROLE SELECTOR (WORKS FOR BOTH LOGIN & REGISTER) ======
function setupRoleSelector(pageType) {
    const roleButtons = document.querySelectorAll('.role-btn');
    const formTitle = document.getElementById('formTitle');
    const formSubtitle = document.getElementById('formSubtitle');
    const submitBtn = document.getElementById('submitBtn');
    
    if (!roleButtons.length) {
        console.log('No role buttons found');
        return;
    }
    
    console.log(`Found ${roleButtons.length} role buttons for ${pageType}`);
    
    // Add click handlers to role buttons
    roleButtons.forEach(button => {
        button.addEventListener('click', function() {
            console.log('Role button clicked:', this.getAttribute('data-role'));
            
            // Remove active class from all buttons
            roleButtons.forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Update form based on selected role
            const role = this.getAttribute('data-role');
            updateFormForRole(role, pageType, formTitle, formSubtitle, submitBtn);
        });
    });
    
    // Initialize with active role
    const activeBtn = document.querySelector('.role-btn.active');
    if (activeBtn) {
        const role = activeBtn.getAttribute('data-role');
        updateFormForRole(role, pageType, formTitle, formSubtitle, submitBtn);
    }
}

function updateFormForRole(role, pageType, formTitle, formSubtitle, submitBtn) {
    if (!formTitle || !formSubtitle || !submitBtn) {
        console.log('Missing form elements');
        return;
    }
    
    console.log(`Updating form for ${role} on ${pageType} page`);
    
    if (pageType === 'login') {
        if (role === 'admin') {
            formTitle.textContent = 'Admin Login';
            formSubtitle.textContent = 'Access the admin dashboard to manage the ALERT NET system.';
            submitBtn.textContent = 'Log in as Admin';
            const emailInput = document.getElementById('email');
            if (emailInput) emailInput.placeholder = 'admin@alertnet.edu';
        } else {
            formTitle.textContent = 'Welcome Back';
            formSubtitle.textContent = 'Please log in to your account to continue.';
            submitBtn.textContent = 'Log in as Student';
            const emailInput = document.getElementById('email');
            if (emailInput) emailInput.placeholder = 'student@university.edu';
        }
    } else { // register page
        if (role === 'admin') {
            formTitle.textContent = 'Register as Admin';
            formSubtitle.textContent = 'Register as administrator for ALERT NET system.';
            submitBtn.textContent = 'Register as Admin';
            const nameInput = document.getElementById('fullName');
            if (nameInput) nameInput.placeholder = 'Dr. Rehmat Ullah Khattak';
        } else {
            formTitle.textContent = 'Register as Student';
            formSubtitle.textContent = 'Join our platform to access learning resources.';
            submitBtn.textContent = 'Register as Student';
            const nameInput = document.getElementById('fullName');
            if (nameInput) nameInput.placeholder = 'John Doe';
        }
    }
}

// ====== WARDEN DASHBOARD (YOUR SPECIFIC HTML) ======
function setupWardenDashboard() {
    console.log('Setting up warden dashboard');
    
    // Update user info
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        const userInfo = document.querySelector('.user-info');
        if (!userInfo) {
            // Create user info if it doesn't exist
            const dashboardHeader = document.querySelector('.dashboard-header');
            if (dashboardHeader) {
                const userDiv = document.createElement('div');
                userDiv.className = 'user-info';
                userDiv.innerHTML = `Logged in as: <strong>${currentUser.name}</strong>`;
                dashboardHeader.appendChild(userDiv);
            }
        }
    }
    
    // Load and display incidents from localStorage
    loadAndDisplayIncidents();
    
    // Setup button actions
    window.assignIncident = function(incidentId) {
        alert(`Incident ${incidentId} assigned successfully!`);
        // Update incident status
        updateIncidentStatus(incidentId, 'assigned');
    };
    
    window.acceptIncident = function(incidentId) {
        alert(`Incident ${incidentId} accepted and marked as in-progress!`);
        // Update incident status
        updateIncidentStatus(incidentId, 'in-progress');
    };
    
    window.viewDetails = function(incidentId) {
        alert(`Viewing details for incident ${incidentId}`);
        // In real app: window.location.href = `incident-details.html?id=${incidentId}`;
    };
    
    window.viewAllIncidents = function() {
        alert('Redirecting to all incidents view...');
        // In real app: window.location.href = 'all-incidents.html';
    };
}

function loadAndDisplayIncidents() {
    const incidents = JSON.parse(localStorage.getItem('incidents') || '[]');
    const container = document.querySelector('.alerts-list');
    
    if (!container) return;
    
    if (incidents.length === 0) {
        container.innerHTML = `
            <div class="alert-item">
                <div class="alert-header">
                    <span class="alert-title">No incidents reported yet</span>
                </div>
                <p>Incidents will appear here once reported by students.</p>
            </div>
        `;
    } else {
        container.innerHTML = incidents.map(inc => `
            <div class="alert-item ${inc.priority}-priority">
                <div class="alert-header">
                    <span class="priority-badge ${inc.priority}">${inc.priority}</span>
                    <span class="alert-title">${inc.type} - ${inc.location}</span>
                    <span class="alert-time">${inc.time}</span>
                </div>
                <p>${inc.description}</p>
                <div class="alert-actions">
                    <button class="btn btn-small" onclick="assignIncident(${inc.id})">
                        Assign
                    </button>
                    <button class="btn btn-small btn-secondary" onclick="acceptIncident(${inc.id})">
                        Accept
                    </button>
                    <button class="btn btn-small btn-primary" onclick="viewDetails(${inc.id})">
                        Details
                    </button>
                </div>
            </div>
        `).join('');
    }
}

function updateIncidentStatus(incidentId, status) {
    const incidents = JSON.parse(localStorage.getItem('incidents') || '[]');
    const incidentIndex = incidents.findIndex(inc => inc.id === incidentId);
    
    if (incidentIndex !== -1) {
        incidents[incidentIndex].status = status;
        incidents[incidentIndex].updated = new Date().toLocaleString();
        localStorage.setItem('incidents', JSON.stringify(incidents));
    }
}

// ====== ADMIN DASHBOARD (YOUR SPECIFIC HTML) ======
function setupAdminDashboard() {
    console.log('Setting up admin dashboard');
    
    // Update user info
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        const userInfo = document.querySelector('.user-info');
        if (userInfo) {
            userInfo.innerHTML = `Logged in as: <strong>${currentUser.name}</strong>`;
        }
    }
    
    // NEW: Load and display incidents in admin dashboard
    loadAndDisplayIncidentsForAdmin();
    
    // Setup simulation controls
    const playBtn = document.getElementById('playBtn');
    const stopBtn = document.getElementById('stopBtn');
    const speedBtns = document.querySelectorAll('.speed-btn');
    
    if (playBtn) {
        playBtn.addEventListener('click', function() {
            if (this.textContent === 'Play') {
                this.textContent = 'Running...';
                this.disabled = true;
                
                setTimeout(() => {
                    alert('Simulation completed successfully!');
                    this.textContent = 'Play';
                    this.disabled = false;
                }, 2000);
            }
        });
    }
    
    if (stopBtn) {
        stopBtn.addEventListener('click', function() {
            if (playBtn) {
                playBtn.textContent = 'Play';
                playBtn.disabled = false;
            }
            alert('Simulation stopped');
        });
    }
    
    if (speedBtns.length > 0) {
        speedBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                speedBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                alert(`Speed set to ${this.textContent}`);
            });
        });
    }
    
    // Setup incident filter
    const incidentFilter = document.getElementById('incidentFilter');
    if (incidentFilter) {
        incidentFilter.addEventListener('change', function() {
            alert(`Filter changed to: ${this.value}`);
        });
    }
}

// NEW FUNCTION: Display incidents in Admin Dashboard
function loadAndDisplayIncidentsForAdmin() {
    const incidents = JSON.parse(localStorage.getItem('incidents') || '[]');
    
    // Create incidents section if it doesn't exist
    let incidentsContainer = document.getElementById('adminIncidentsList');
    
    if (!incidentsContainer) {
        // Find the dashboard grid
        const dashboardGrid = document.querySelector('.dashboard-grid');
        if (!dashboardGrid) return;
        
        // Create incidents card
        const incidentsCard = document.createElement('div');
        incidentsCard.className = 'dashboard-card full-width';
        incidentsCard.innerHTML = `
            <h2>Recent Reported Incidents</h2>
            <div id="adminIncidentsList" class="alerts-list">
                <!-- Incidents will load here -->
            </div>
        `;
        
        // Insert after the heatmap card (first card)
        const heatmapCard = document.querySelector('.dashboard-card.full-width');
        if (heatmapCard) {
            heatmapCard.insertAdjacentElement('afterend', incidentsCard);
        } else {
            dashboardGrid.prepend(incidentsCard);
        }
        
        incidentsContainer = document.getElementById('adminIncidentsList');
    }
    
    // Display incidents
    if (incidents.length === 0) {
        incidentsContainer.innerHTML = `
            <div class="alert-item">
                <div class="alert-header">
                    <span class="alert-title">No incidents reported yet</span>
                </div>
                <p>Incidents will appear here once reported by students.</p>
            </div>
        `;
    } else {
        incidentsContainer.innerHTML = incidents.map(inc => `
            <div class="alert-item ${inc.priority}-priority">
                <div class="alert-header">
                    <span class="priority-badge ${inc.priority}">${inc.priority}</span>
                    <span class="alert-title">${inc.type} - ${inc.location}</span>
                    <span class="alert-time">${inc.time} | Status: ${inc.status || 'reported'}</span>
                </div>
                <p>${inc.description}</p>
                <div class="alert-actions">
                    <button class="btn btn-small" onclick="adminAssignIncident(${inc.id})">
                        Assign to Warden
                    </button>
                    <button class="btn btn-small btn-primary" onclick="adminViewDetails(${inc.id})">
                        View Details
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    // Add admin-specific incident functions
    window.adminAssignIncident = function(incidentId) {
        alert(`Admin: Incident #${incidentId} assigned to warden!`);
        updateIncidentStatus(incidentId, 'assigned-by-admin');
    };
    
    window.adminViewDetails = function(incidentId) {
        const incidents = JSON.parse(localStorage.getItem('incidents') || '[]');
        const incident = incidents.find(inc => inc.id === incidentId);
        
        if (incident) {
            alert(`Incident #${incidentId} Details:\n
            Type: ${incident.type}\n
            Location: ${incident.location}\n
            Description: ${incident.description}\n
            Priority: ${incident.priority}\n
            Time: ${incident.time}\n
            Status: ${incident.status || 'reported'}
            `);
        } else {
            alert(`Incident #${incidentId} not found.`);
        }
    };
}

// ====== REPORT INCIDENT PAGE ======
function setupReportPage() {
    console.log('Setting up report page');
    
    const form = document.getElementById('incidentForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const type = document.getElementById('incidentType')?.value;
            const location = document.getElementById('location')?.value;
            const description = document.getElementById('description')?.value;
            
            if (!type || !location || !description) {
                alert('Please fill all fields');
                return;
            }
            
            // Show loading
            const submitBtn = this.querySelector('.btn-primary');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Reporting...';
            submitBtn.disabled = true;
            
            // Store incident
            setTimeout(() => {
                const incidents = JSON.parse(localStorage.getItem('incidents') || '[]');
                const newIncident = {
                    id: incidents.length + 1,
                    type: type,
                    location: location,
                    description: description,
                    priority: type === 'emergency' ? 'high' : 'medium',
                    time: new Date().toLocaleString(),
                    status: 'reported',
                    reportedBy: JSON.parse(localStorage.getItem('currentUser'))?.name || 'Anonymous'
                };
                incidents.push(newIncident);
                localStorage.setItem('incidents', JSON.stringify(incidents));
                
                // Generate ticket ID
                const ticketId = 'ALERT-' + Date.now().toString().slice(-6);
                localStorage.setItem('lastTicket', ticketId);
                
                alert(`Incident reported successfully!\nTicket ID: ${ticketId}`);
                window.location.href = 'incident-success.html';
                
                // Reset button
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1000);
        });
    }
}

// ====== LOGOUT FUNCTIONALITY ======
function checkAndSetupLogout() {
    const logoutLinks = document.querySelectorAll('a[href="login.html"]');
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (currentUser && logoutLinks.length > 0) {
        logoutLinks.forEach(link => {
            // Only update if it's not already a logout link
            if (link.textContent === 'Login' || link.textContent === 'Logout') {
                link.textContent = 'Logout';
                link.href = '#';
                link.onclick = function(e) {
                    e.preventDefault();
                    localStorage.removeItem('currentUser');
                    alert('Logged out successfully!');
                    window.location.href = 'index.html';
                };
            }
        });
    }
    
    // Update user info in dashboard if present
    const userInfo = document.querySelector('.user-info');
    if (userInfo && currentUser) {
        const strongElement = userInfo.querySelector('strong');
        if (strongElement) {
            strongElement.textContent = currentUser.name;
        }
    }
}

// ====== GLOBAL FUNCTIONS ======
window.goToLogin = function() {
    window.location.href = 'login.html';
};

window.goToRegister = function() {
    window.location.href = 'register.html';
};

window.showLoginModal = function() {
    window.location.href = 'login.html';
};

window.showRegisterModal = function() {
    window.location.href = 'register.html';
};

// Debug helper
window.clearLocalStorage = function() {
    localStorage.clear();
    alert('Local storage cleared!');
    location.reload();
};

// Test function to see stored incidents
window.showAllIncidents = function() {
    const incidents = JSON.parse(localStorage.getItem('incidents') || '[]');
    console.log('All stored incidents:', incidents);
    alert(`Total incidents: ${incidents.length}\n\n${JSON.stringify(incidents, null, 2)}`);
};