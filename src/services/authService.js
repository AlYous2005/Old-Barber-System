const bcrypt = require('bcryptjs');
const supabase = require('../config/supabase');

const AUTH_ERROR_MESSAGE = 'اسم المستخدم أو كلمة المرور غير صحيحة';

const loginWithCredentials = async (username, password) => {
  const rawUsername = typeof username === 'string' ? username.trim() : '';
  const u = rawUsername.toLowerCase();
  const p = typeof password === 'string' ? password : '';

  if (!u || !p) {
    const err = new Error(AUTH_ERROR_MESSAGE);
    err.code = 'AUTH_INVALID';
    throw err;
  }

  // Prefer exact match on normalized lowercase (see database/add_barber_auth_columns.sql).
  // Fallback: original trimmed string, then case-insensitive match among candidates.
  let row = null;
  const selectCols = 'id, name, username, profile_image_url, password_hash';

  const { data: byLower, error: errLower } = await supabase
    .from('barbers')
    .select(selectCols)
    .eq('username', u)
    .maybeSingle();

  if (errLower) {
    throw errLower;
  }
  row = byLower;

  if (!row && rawUsername && rawUsername !== u) {
    const { data: byRaw, error: errRaw } = await supabase
      .from('barbers')
      .select(selectCols)
      .eq('username', rawUsername)
      .maybeSingle();
    if (errRaw) {
      throw errRaw;
    }
    row = byRaw;
  }

  if (!row) {
    const { data: candidates, error: errIlike } = await supabase
      .from('barbers')
      .select(selectCols)
      .ilike('username', u);

    if (errIlike) {
      throw errIlike;
    }
    const list = Array.isArray(candidates) ? candidates : [];
    row =
      list.find((b) => (b.username || '').trim().toLowerCase() === u) ||
      list.find((b) => (b.username || '').trim() === rawUsername) ||
      null;
  }

  if (!row || !row.password_hash) {
    const err = new Error(AUTH_ERROR_MESSAGE);
    err.code = 'AUTH_INVALID';
    throw err;
  }

  const ok = await bcrypt.compare(p, row.password_hash);
  if (!ok) {
    const err = new Error(AUTH_ERROR_MESSAGE);
    err.code = 'AUTH_INVALID';
    throw err;
  }

  return {
    id: row.id,
    name: row.name,
    username: row.username,
    profile_image_url: row.profile_image_url || null,
  };
};

module.exports = {
  loginWithCredentials,
  AUTH_ERROR_MESSAGE,
};
