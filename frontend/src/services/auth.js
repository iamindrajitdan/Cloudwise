import { CognitoUserPool, CognitoUser, AuthenticationDetails } from 'amazon-cognito-identity-js';

const poolData = {
  UserPoolId: import.meta.env.VITE_COGNITO_USER_POOL_ID,
  ClientId: import.meta.env.VITE_COGNITO_CLIENT_ID
};

const userPool = new CognitoUserPool(poolData);

class AuthService {
  login(username, password) {
    return new Promise((resolve, reject) => {
      const authenticationDetails = new AuthenticationDetails({
        Username: username,
        Password: password
      });

      const cognitoUser = new CognitoUser({
        Username: username,
        Pool: userPool
      });

      cognitoUser.authenticateUser(authenticationDetails, {
        onSuccess: (result) => {
          localStorage.setItem('idToken', result.getIdToken().getJwtToken());
          localStorage.setItem('accessToken', result.getAccessToken().getJwtToken());
          resolve(result);
        },
        onFailure: (err) => {
          reject(err);
        }
      });
    });
  }

  logout() {
    const cognitoUser = userPool.getCurrentUser();
    if (cognitoUser) {
      cognitoUser.signOut();
    }
    localStorage.removeItem('idToken');
    localStorage.removeItem('accessToken');
  }

  async isAuthenticated() {
    return new Promise((resolve) => {
      const cognitoUser = userPool.getCurrentUser();
      if (!cognitoUser) {
        resolve(false);
        return;
      }

      cognitoUser.getSession((err, session) => {
        if (err || !session.isValid()) {
          resolve(false);
        } else {
          resolve(true);
        }
      });
    });
  }

  getToken() {
    return localStorage.getItem('idToken');
  }
}

export const authService = new AuthService();
