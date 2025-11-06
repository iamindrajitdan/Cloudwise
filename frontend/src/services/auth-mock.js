class MockAuthService {
  login(username, password) {
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('mockAuth', 'true');
      return Promise.resolve({ success: true });
    }
    return Promise.reject(new Error('Invalid username or password'));
  }

  logout() {
    localStorage.removeItem('mockAuth');
  }

  async isAuthenticated() {
    return localStorage.getItem('mockAuth') === 'true';
  }

  getToken() {
    return 'mock-token';
  }
}

export const authService = new MockAuthService();
