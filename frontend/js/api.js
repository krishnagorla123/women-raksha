/* ==========================================================================
   Raksha Platform - Frontend REST API Client
   ========================================================================== */

const API_BASE_URL = (typeof window !== 'undefined' && window.location && window.location.origin && window.location.origin.startsWith('http')) 
  ? `${window.location.origin}/api` 
  : 'http://localhost:5000/api';

const API = {
  // Helper to append Authorization header
  getHeaders(isFormData = false) {
    const headers = {};
    if (!isFormData) {
      headers['Content-Type'] = 'application/json';
    }
    const token = localStorage.getItem('raksha_token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  },

  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const headers = this.getHeaders(options.isFormData);

    const config = {
      method: options.method || 'GET',
      headers: { ...headers, ...(options.headers || {}) }
    };

    if (options.body) {
      config.body = options.isFormData ? options.body : JSON.stringify(options.body);
    }

    try {
      const response = await fetch(url, config);
      let data = null;
      try {
        data = await response.json();
      } catch (_) {
        data = null;
      }

      if (!response.ok) {
        // If server provided structured error JSON, return it directly so UI can display specific message
        if (data && typeof data === 'object') {
          return { success: false, ...data };
        }
        return { success: false, error: `Server error (${response.status})` };
      }
      return data;
    } catch (err) {
      console.warn(`[Raksha API Client] REST Endpoint ${endpoint} network warning: ${err.message}`);
      return { success: false, error: 'Unable to connect to server. Please try again.', networkError: true };
    }
  },

  // Auth APIs
  sendOtp(data) {
    return this.request('/auth/send-otp', { method: 'POST', body: data });
  },
  verifyOtp(data) {
    return this.request('/auth/verify-otp', { method: 'POST', body: data });
  },
  loginUser(credentials) {
    return this.request('/auth/login', { method: 'POST', body: credentials });
  },
  loginFace(faceData) {
    return this.request('/auth/login-face', { method: 'POST', body: faceData });
  },
  loginPhoneOtp(otpData) {
    return this.request('/auth/verify-otp', { method: 'POST', body: otpData });
  },
  sendPhoneOtp(phoneData) {
    return this.request('/auth/send-otp', { method: 'POST', body: phoneData });
  },
  verifyPhoneOtp(otpData) {
    return this.request('/auth/verify-otp', { method: 'POST', body: otpData });
  },

  sendAadhaarOtp(aadhaarData) {
    return this.request('/auth/send-aadhaar-otp', { method: 'POST', body: aadhaarData });
  },
  verifyAadhaarOtp(otpData) {
    return this.request('/auth/verify-aadhaar-otp', { method: 'POST', body: otpData });
  },

  loginAdmin(credentials) {
    return this.request('/auth/admin-login', { method: 'POST', body: credentials });
  },
  register(userData) {
    return this.request('/auth/register', { method: 'POST', body: userData });
  },
  getProfile() {
    return this.request('/auth/profile');
  },
  updateProfile(profileData) {
    return this.request('/auth/profile', { method: 'PUT', body: profileData });
  },


  // Emergency SOS APIs
  sendSOSAlert(alertData) {
    return this.request('/emergency', { method: 'POST', body: alertData });
  },
  getEmergencies() {
    return this.request('/emergency');
  },
  updateEmergencyStatus(id, status) {
    return this.request(`/emergency/${id}/status`, { method: 'PUT', body: { status } });
  },
  updateLiveLocation(locationData) {
    return this.request('/emergency/live-location', { method: 'POST', body: locationData });
  },
  getLiveLocations() {
    return this.request('/emergency/live-locations');
  },
  stopLiveLocation(alertId) {
    return this.request('/emergency/stop-live-location', { method: 'POST', body: { alertId } });
  },


  // Complaint APIs
  createComplaint(complaintData) {
    return this.request('/complaints', { method: 'POST', body: complaintData });
  },
  getComplaints() {
    return this.request('/complaints');
  },
  updateComplaintStatus(id, statusData) {
    return this.request(`/complaints/${id}/status`, { method: 'PUT', body: statusData });
  },

  // Evidence APIs
  uploadEvidence(formData) {
    return this.request('/evidence/upload', { method: 'POST', body: formData, isFormData: true });
  },
  getEvidenceList() {
    return this.request('/evidence');
  },
  deleteEvidence(id) {
    return this.request(`/evidence/${id}`, { method: 'DELETE' });
  },

  // AI & Legal APIs
  askAIChatbot(message) {
    return this.request('/ai/chat', { method: 'POST', body: { message } });
  },
  getLegalResources(query = '') {
    return this.request(`/legal?query=${encodeURIComponent(query)}`);
  },
  getSupportResources() {
    return this.request('/legal/resources');
  },

  // Admin APIs
  getAdminAnalytics() {
    return this.request('/admin/analytics');
  },
  getAuditLogs() {
    return this.request('/admin/audit-logs');
  },
  getNotifications() {
    return this.request('/notifications');
  },
  liftCall(callId) {
    return this.request(`/calls/${callId}/lift`, { method: 'PUT' });
  }
};
