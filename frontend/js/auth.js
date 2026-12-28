/* ==========================================================================
   Raksha Platform - Auth & Role Session Manager
   ========================================================================== */

const Auth = {
  getUser() {
    try {
      const u = localStorage.getItem('raksha_user');
      return u ? JSON.parse(u) : null;
    } catch(e) {
      return null;
    }
  },

  getToken() {
    return localStorage.getItem('raksha_token');
  },

  isLoggedIn() {
    return !!this.getToken();
  },

  isAdmin() {
    const user = this.getUser();
    return user && user.role === 'admin';
  },

  setSession(user, token) {
    localStorage.setItem('raksha_user', JSON.stringify(user));
    localStorage.setItem('raksha_token', token);
    this.updateUIState();
  },

  logout() {
    localStorage.removeItem('raksha_user');
    localStorage.removeItem('raksha_token');
    showToast('Logged out successfully.', 'info');
    this.updateUIState();
    switchTab('login');
  },

  updateUIState() {
    const user = this.getUser();
    const navUserElem = document.getElementById('nav-user-info');
    const adminTab = document.getElementById('nav-admin-tab');

    const reportTab = document.getElementById('nav-item-report');
    const reportCard = document.getElementById('dashboard-card-report');
    const aiTab = document.getElementById('nav-item-ai');
    const aiCard = document.getElementById('dashboard-card-ai');
    const sosTab = document.getElementById('nav-item-sos');
    const dashWhatsappCard = document.getElementById('dashboard-whatsapp-card');
    const dashWhatsappBtn = document.getElementById('btn-dashboard-whatsapp');
    const sosWhatsappBtn = document.getElementById('btn-sos-whatsapp');
    const dashSosBtn = document.getElementById('btn-dashboard-sos');
    const emergencyCard = document.getElementById('dashboard-emergency-card');
    const myComplaintsBtn = document.getElementById('nav-my-complaints');
    const myComplaintsTitleText = document.getElementById('my-complaints-title-text');

    if (user) {
      if (navUserElem) {
        navUserElem.innerHTML = `
          <div style="display: flex; align-items: center; gap: 0.5rem;">
            <span style="font-weight: 700; color: var(--text-primary); font-size: 0.9rem;">
              <i class="fa-solid ${user.role === 'admin' ? 'fa-user-shield' : 'fa-circle-user'}"></i> ${user.name}
            </span>
            <span class="vault-category-badge" style="background: ${user.role === 'admin' ? '#ef4444' : 'var(--accent-purple)'}; color: white;">
              ${user.role.toUpperCase()}
            </span>
            <button class="btn-secondary" style="padding: 0.3rem 0.6rem; font-size: 0.8rem;" onclick="Auth.logout()">
              <i class="fa-solid fa-arrow-right-from-bracket"></i> Logout
            </button>
          </div>
        `;
      }

      if (adminTab) {
        adminTab.style.display = user.role === 'admin' ? 'inline-block' : 'none';
      }

      if (myComplaintsBtn) {
        myComplaintsBtn.innerHTML = user.role === 'admin' 
          ? '<i class="fa-solid fa-list-check"></i> User Complaints' 
          : '<i class="fa-solid fa-list-check"></i> My Complaints';
      }
      if (myComplaintsTitleText) {
        myComplaintsTitleText.textContent = user.role === 'admin' 
          ? 'User Complaints & Status Timeline' 
          : 'My Complaints & Status Timeline';
      }

      // Hide User Features (Raise Complaint, AI Assistant, SOS/Emergency Call Card, WhatsApp Live Location) for Admin
      if (reportTab) {
        reportTab.style.display = user.role === 'admin' ? 'none' : 'inline-block';
      }
      if (reportCard) {
        reportCard.style.display = user.role === 'admin' ? 'none' : 'block';
      }
      if (aiTab) {
        aiTab.style.display = user.role === 'admin' ? 'none' : 'inline-block';
      }
      if (aiCard) {
        aiCard.style.display = user.role === 'admin' ? 'none' : 'block';
      }
      if (sosTab) {
        sosTab.style.display = user.role === 'admin' ? 'none' : 'inline-block';
      }
      if (dashWhatsappCard) {
        dashWhatsappCard.style.display = user.role === 'admin' ? 'none' : 'block';
      }
      if (dashWhatsappBtn) {
        dashWhatsappBtn.style.display = user.role === 'admin' ? 'none' : 'inline-block';
      }
      if (sosWhatsappBtn) {
        sosWhatsappBtn.style.display = user.role === 'admin' ? 'none' : 'inline-block';
      }
      if (dashSosBtn) {
        dashSosBtn.style.display = user.role === 'admin' ? 'none' : 'inline-block';
      }
      if (emergencyCard) {
        emergencyCard.style.display = user.role === 'admin' ? 'none' : 'block';
      }
    } else {
      if (navUserElem) {
        navUserElem.innerHTML = `
          <button class="btn-secondary" style="padding: 0.4rem 0.85rem; font-size: 0.85rem;" onclick="switchTab('login')">
            <i class="fa-solid fa-user"></i> User Login
          </button>
          <button class="btn-primary" style="padding: 0.4rem 0.85rem; font-size: 0.85rem; background: linear-gradient(135deg, #ef4444, #991b1b);" onclick="switchTab('admin-login')">
            <i class="fa-solid fa-user-shield"></i> Admin Login
          </button>
        `;
      }
      if (adminTab) adminTab.style.display = 'none';
      if (myComplaintsBtn) myComplaintsBtn.innerHTML = '<i class="fa-solid fa-list-check"></i> My Complaints';
      if (myComplaintsTitleText) myComplaintsTitleText.textContent = 'My Complaints & Status Timeline';
      if (reportTab) reportTab.style.display = 'inline-block';
      if (reportCard) reportCard.style.display = 'block';
      if (aiTab) aiTab.style.display = 'inline-block';
      if (aiCard) aiCard.style.display = 'block';
      if (sosTab) sosTab.style.display = 'inline-block';
      if (dashWhatsappCard) dashWhatsappCard.style.display = 'block';
      if (dashWhatsappBtn) dashWhatsappBtn.style.display = 'inline-block';
      if (sosWhatsappBtn) sosWhatsappBtn.style.display = 'inline-block';
      if (dashSosBtn) dashSosBtn.style.display = 'inline-block';
      if (emergencyCard) emergencyCard.style.display = 'block';
    }
  }

};
