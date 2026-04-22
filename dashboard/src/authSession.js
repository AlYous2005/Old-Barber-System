export const BARBER_SESSION_KEY = 'barber_session';
export const BARBER_REMEMBER_LOGIN_KEY = 'barber_remember_login';
export const BARBER_SAVED_USERNAME_KEY = 'barber_saved_username';

/** تفضيل «تذكر اسم المستخدم» فقط — لا تُخزَّن كلمة المرور نصًا */
export function getSavedUsernamePreference() {
  try {
    if (localStorage.getItem(BARBER_REMEMBER_LOGIN_KEY) !== '1') {
      return { remember: false, username: '' };
    }
    return {
      remember: true,
      username: localStorage.getItem(BARBER_SAVED_USERNAME_KEY) || '',
    };
  } catch {
    return { remember: false, username: '' };
  }
}

export function persistSavedLoginPreference(remember, usernameTrimmed) {
  try {
    if (remember && usernameTrimmed) {
      localStorage.setItem(BARBER_REMEMBER_LOGIN_KEY, '1');
      localStorage.setItem(BARBER_SAVED_USERNAME_KEY, usernameTrimmed);
    } else {
      localStorage.removeItem(BARBER_REMEMBER_LOGIN_KEY);
      localStorage.removeItem(BARBER_SAVED_USERNAME_KEY);
    }
  } catch {
    /* ignore */
  }
}

export function readStoredSession() {
  try {
    const raw = localStorage.getItem(BARBER_SESSION_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw);
    if (!s || !s.id) return null;
    return {
      id: Number(s.id),
      name: s.name || '',
      username: s.username || '',
      profile_image_url: s.profile_image_url || null,
    };
  } catch {
    return null;
  }
}

export function writeSession(barber) {
  const payload = {
    id: barber.id,
    name: barber.name,
    username: barber.username,
    profile_image_url: barber.profile_image_url ?? null,
  };
  localStorage.setItem(BARBER_SESSION_KEY, JSON.stringify(payload));
  return payload;
}

export function clearSession() {
  try {
    localStorage.removeItem(BARBER_SESSION_KEY);
  } catch {
    /* ignore */
  }
}
