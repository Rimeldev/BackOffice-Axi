import api from './api';

export async function login (credential, password) {
    try {
        const response = await api.post('api/auth/login', { json :  { credential, password } }).json();

         // ✅ L'API renvoie "data.access_token"
    if (response.data?.access_token) {
      localStorage.setItem('token', response.data.access_token);
    }

    return response;
  } catch (error) {
    const errData = await error.response?.json().catch(() => ({}));
    console.error('Erreur de connexion :', errData);
    throw new Error(errData.message || 'Erreur de connexion');
  }
}

export async function getProfile() {
  return await api.get('api/user/account-profile').json();
}

// 🔁 Renvoyer le code OTP
export const resendCode = async (email) => {
  return await api.post('api/auth/verify/code-resent', {
    json: { email },
  }).json();
};

// ✅ Vérifier le code OTP
export const verifyAccount = async (email, otp_code) => {
  return await api.post('api/auth/account-activation', {
    json: { email, otp_code },
  }).json();
};

// 🔒 Réinitialiser le mot de passe
export const resetPassword = async ({ email, otp_code, new_password, confirm_new_password }) => {
  return await api.post('api/auth/password-reset', {
    json: { email, otp_code, new_password, confirm_new_password },
  }).json();
};

// Forget Password - Demander la réinitialisation
export const requestPasswordReset = async (email) => {
    return await api.post('api/auth/password-forgotten', {
        json: { email },
    }).json();
};