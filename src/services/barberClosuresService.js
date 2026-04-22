const { supabase } = require('../lib/supabase');

const getBarberClosures = async (barberId) => {
  const { data, error } = await supabase
    .from('barber_closures')
    .select('*')
    .eq('barber_id', barberId)
    .order('closure_date', { ascending: true });

  if (error) {
    throw error;
  }

  return data || [];
};

const createBarberClosure = async ({ barber_id, closure_date, reason }) => {
  if (!barber_id) {
    throw new Error('barber_id مطلوب');
  }

  if (!closure_date) {
    throw new Error('closure_date مطلوب');
  }

  const { data, error } = await supabase
    .from('barber_closures')
    .insert([
      {
        barber_id,
        closure_date,
        reason: reason?.trim() || null,
      },
    ])
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
};

const updateBarberClosure = async (closureId, { closure_date, reason }) => {
  if (!closure_date) {
    throw new Error('closure_date مطلوب');
  }

  const { data, error } = await supabase
    .from('barber_closures')
    .update({
      closure_date,
      reason: reason?.trim() || null,
    })
    .eq('id', closureId)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
};

const deleteBarberClosure = async (closureId) => {
  const { error } = await supabase
    .from('barber_closures')
    .delete()
    .eq('id', closureId);

  if (error) {
    throw error;
  }

  return true;
};

module.exports = {
  getBarberClosures,
  createBarberClosure,
  updateBarberClosure,
  deleteBarberClosure,
};