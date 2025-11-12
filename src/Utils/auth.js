import doctorCards from '../data/doctorCards';
import storage from './storage';

// Validate and authenticate doctor card
export function validateDoctorCard(cardNumber) {
  if (!cardNumber) return null;
  const normalizedCard = cardNumber.replace(/\D/g, '');
  const doctorCardKey = `DOC${normalizedCard}`;
  
  if (doctorCards[doctorCardKey]) {
    return {
      ...doctorCards[doctorCardKey],
      cardNumber: doctorCardKey
    };
  }
  return null;
}

// Validate and create patient card display
export function validatePatientCard(cardNumber) {
  const digits = cardNumber.replace(/\D/g, '');
  const last4 = digits.slice(-4).padStart(4, '*');
  const display = `FAM ****${last4}`;
  return {
    name: display,
    cardLast4: last4,
    role: 'patient'
  };
}

// Main authentication function
export async function authenticateUser(cardNumber) {
  const normalizedCard = cardNumber.replace(/\D/g, '');
  
  // First check if it's a doctor card
  const doctorId = `DOC${normalizedCard}`;
  const doctorInfo = doctorCards[doctorId];
  
  if (doctorInfo) {
    try {
      const userInfo = {
        ...doctorInfo,
        cardNumber: doctorId,
        role: 'doctor',
        isAuthenticated: true
      };
      storage.setJSON('hp_user', userInfo);
      window.dispatchEvent(new Event('hp_auth_changed'));
      return { success: true, user: userInfo, redirectTo: '/doctor-profile' };
    } catch (err) {
      console.error('Could not save doctor info to localStorage', err);
      return { success: false, error: 'Storage error' };
    }
  }

  // Try server-side patient login
  try {
    const resp = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ card: cardNumber })
    });

    const data = await resp.json();
    if (resp.ok && data.user) {
      const localUser = {
        ...data.user,
        role: 'patient'
      };
      storage.setJSON('hp_user', localUser);
      window.dispatchEvent(new Event('hp_auth_changed'));
      return { success: true, user: localUser, redirectTo: '/' };
    }
  } catch (err) {
    console.warn('Server login failed, falling back to local login', err);
  }

  // Fallback: Create basic patient info
  const patientInfo = validatePatientCard(cardNumber);
  try {
    storage.setJSON('hp_user', patientInfo);
    window.dispatchEvent(new Event('hp_auth_changed'));
    return { success: true, user: patientInfo, redirectTo: '/' };
  } catch (err) {
    console.error('Could not save user to localStorage', err);
    return { success: false, error: 'Storage error' };
  }
}