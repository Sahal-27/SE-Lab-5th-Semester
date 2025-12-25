// api.js - COMPLETE FILE (copy and paste this entire content)
const API_BASE_URL = 'http://localhost:5002/api';

// API Request Helper
async function apiRequest(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const token = AuthManager.getToken();
    
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };
    
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    
    try {
        const response = await fetch(url, {
            ...options,
            headers,
            mode: 'cors'
        });
        
        const contentType = response.headers.get('content-type');
        const isJson = contentType && contentType.includes('application/json');
        
        if (!response.ok) {
            if (isJson) {
                const errorData = await response.json();
                throw new Error(errorData.error || `HTTP ${response.status}`);
            } else {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
        }
        
        return isJson ? await response.json() : {};
    } catch (error) {
        console.error(`API Error [${endpoint}]:`, error);
        throw error;
    }
}

// Authentication Manager
const AuthManager = {
    setToken(token) {
        localStorage.setItem('alert_net_token', token);
    },
    
    getToken() {
        return localStorage.getItem('alert_net_token');
    },
    
    clearToken() {
        localStorage.removeItem('alert_net_token');
        localStorage.removeItem('alert_net_user');
    },
    
    setUser(user) {
        localStorage.setItem('alert_net_user', JSON.stringify(user));
    },
    
    getUser() {
        const userStr = localStorage.getItem('alert_net_user');
        return userStr ? JSON.parse(userStr) : null;
    },
    
    isAuthenticated() {
        return !!this.getToken();
    },
    
    getRole() {
        const user = this.getUser();
        return user ? user.role : null;
    }
};

// Authentication API
export const authAPI = {
    async login(credentials) {
        const loginData = {
            username: credentials.username || credentials.email,
            password: credentials.password
        };
        
        const data = await apiRequest('/auth/login', {
            method: 'POST',
            body: JSON.stringify(loginData)
        });
        
        if (data.access_token) {
            AuthManager.setToken(data.access_token);
            AuthManager.setUser(data.user);
        }
        
        return data;
    },
    
    async register(userData) {
        const registerData = {
            username: userData.email.split('@')[0],
            email: userData.email,
            password: userData.password,
            role: userData.role || 'student',
            full_name: userData.name
        };
        
        const data = await apiRequest('/auth/register', {
            method: 'POST',
            body: JSON.stringify(registerData)
        });
        
        if (data.access_token) {
            AuthManager.setToken(data.access_token);
            AuthManager.setUser(data.user);
        }
        
        return data;
    },
    
    async logout() {
        try {
            await apiRequest('/auth/logout', { method: 'POST' });
        } finally {
            AuthManager.clearToken();
        }
    },
    
    getCurrentUser() {
        return AuthManager.getUser();
    }
};

// Incidents API
export const incidentsAPI = {
    async getAll(filters = {}) {
        const params = new URLSearchParams();
        Object.keys(filters).forEach(key => {
            if (filters[key]) params.append(key, filters[key]);
        });
        
        const query = params.toString() ? `?${params.toString()}` : '';
        return apiRequest(`/incidents${query}`);
    },
    
    async getById(id) {
        return apiRequest(`/incidents/${id}`);
    },
    
    async create(incidentData) {
        const formattedData = {
            incident_type: incidentData.type,
            location: incidentData.location,
            description: incidentData.description,
            is_anonymous: incidentData.anonymous || false
        };
        
        return apiRequest('/incidents', {
            method: 'POST',
            body: JSON.stringify(formattedData)
        });
    },
    
    async assign(incidentId, assigneeId) {
        return apiRequest(`/incidents/${incidentId}/assign`, {
            method: 'POST',
            body: JSON.stringify({ assignee_id: assigneeId })
        });
    },
    
    async addComment(incidentId, content) {
        return apiRequest(`/incidents/${incidentId}/comments`, {
            method: 'POST',
            body: JSON.stringify({ content })
        });
    }
};

// Dashboard API
export const dashboardAPI = {
    async getStats() {
        return apiRequest('/admin/dashboard');
    }
};

// Simulation API
export const simulationAPI = {
    async start(duration = 60, speed = 1.0) {
        return apiRequest('/simulation/start', {
            method: 'POST',
            body: JSON.stringify({ duration, speed })
        });
    },
    
    async getMetrics() {
        return apiRequest('/simulation/metrics');
    },
    
    async getHeatmap() {
        return apiRequest('/simulation/heatmap');
    }
};

// Health Check
export async function checkBackendHealth() {
    try {
        const response = await fetch(`${API_BASE_URL}/health`);
        return response.ok;
    } catch (error) {
        console.error('Backend is not reachable:', error);
        return false;
    }
}

// Export AuthManager for global use
export { AuthManager };