const supabase = require('../config/supabase');

const ALLOWED_TYPES = new Set(['recurring_working_days', 'specific_date']);

const timeToMinutes = (timeString) => {
  if (!timeString) return null;
  const parts = String(timeString).split(':').map(Number);
  const hours = parts[0];
  const minutes = parts[1];
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return null;
  return hours * 60 + minutes;
};

const validatePayload = (body, { partial } = {}) => {
  const errors = [];

  const block_type = body.block_type;
  const specific_date = body.specific_date === '' ? null : body.specific_date;
  const start_time = body.start_time;
  const end_time = body.end_time;
  const reason = body.reason;
  const is_active = body.is_active;

  if (!partial || body.block_type !== undefined) {
    if (!block_type || !ALLOWED_TYPES.has(block_type)) {
      errors.push('نوع الفترة غير صالح');
    }
  }

  if (!partial || body.specific_date !== undefined || body.block_type !== undefined) {
    const effectiveType = partial && body.block_type === undefined ? null : block_type;
    if (effectiveType === 'specific_date' && !specific_date) {
      errors.push('تاريخ محدد مطلوب لهذا النوع');
    }
    if (effectiveType === 'recurring_working_days' && specific_date) {
      errors.push('الفترة المتكررة لا يجب أن تحتوي على تاريخ محدد');
    }
  }

  if (!partial || body.start_time !== undefined || body.end_time !== undefined) {
    if (!start_time || !end_time) {
      errors.push('وقت البداية ووقت النهاية مطلوبان');
    } else {
      const sm = timeToMinutes(start_time);
      const em = timeToMinutes(end_time);
      if (sm === null || em === null) {
        errors.push('صيغة الوقت غير صالحة');
      } else if (sm >= em) {
        errors.push('وقت البداية يجب أن يكون قبل وقت النهاية');
      }
    }
  }

  if (partial && body.is_active !== undefined && typeof body.is_active !== 'boolean') {
    errors.push('قيمة is_active غير صالحة');
  }

  return {
    errors,
    normalized: {
      block_type,
      specific_date: specific_date || null,
      start_time,
      end_time,
      reason: reason === undefined || reason === null ? null : String(reason).trim() || null,
      is_active: is_active === undefined ? undefined : Boolean(is_active),
    },
  };
};

const listTimeBlocksByBarber = async (barberId) => {
  const { data, error } = await supabase
    .from('barber_time_blocks')
    .select('*')
    .eq('barber_id', barberId)
    .order('block_type', { ascending: true })
    .order('specific_date', { ascending: true, nullsFirst: false })
    .order('start_time', { ascending: true });

  if (error) throw new Error(error.message);
  return data || [];
};

const createTimeBlock = async (payload) => {
  const { errors, normalized } = validatePayload(payload, { partial: false });
  if (errors.length) {
    const err = new Error(errors[0]);
    err.validationErrors = errors;
    throw err;
  }

  const insertRow = {
    barber_id: payload.barber_id,
    block_type: normalized.block_type,
    specific_date: normalized.specific_date,
    start_time: normalized.start_time,
    end_time: normalized.end_time,
    reason: normalized.reason,
    is_active: true,
  };

  const { data, error } = await supabase
    .from('barber_time_blocks')
    .insert([insertRow])
    .select('*')
    .single();

  if (error) throw new Error(error.message);
  return data;
};

const updateTimeBlock = async (blockId, body) => {
  const { data: existing, error: exErr } = await supabase
    .from('barber_time_blocks')
    .select('*')
    .eq('id', blockId)
    .single();

  if (exErr || !existing) {
    const err = new Error('الفترة غير موجودة');
    err.statusCode = 404;
    throw err;
  }

  const merged = {
    block_type: body.block_type !== undefined ? body.block_type : existing.block_type,
    specific_date:
      body.specific_date !== undefined ? body.specific_date : existing.specific_date,
    start_time: body.start_time !== undefined ? body.start_time : existing.start_time,
    end_time: body.end_time !== undefined ? body.end_time : existing.end_time,
    reason: body.reason !== undefined ? body.reason : existing.reason,
    is_active: body.is_active !== undefined ? body.is_active : existing.is_active,
  };

  if (merged.block_type === 'recurring_working_days') {
    merged.specific_date = null;
  }

  const { errors, normalized } = validatePayload(
    {
      barber_id: existing.barber_id,
      block_type: merged.block_type,
      specific_date: merged.specific_date,
      start_time: merged.start_time,
      end_time: merged.end_time,
      reason: merged.reason,
    },
    { partial: false }
  );
  if (errors.length) {
    const err = new Error(errors[0]);
    err.validationErrors = errors;
    throw err;
  }

  const patch = {
    block_type: normalized.block_type,
    specific_date: normalized.specific_date,
    start_time: normalized.start_time,
    end_time: normalized.end_time,
    reason: normalized.reason,
    is_active: Boolean(merged.is_active),
    updated_at: new Date().toISOString(),
  };

  const { data, error } = await supabase
    .from('barber_time_blocks')
    .update(patch)
    .eq('id', blockId)
    .select('*')
    .single();

  if (error) throw new Error(error.message);
  return data;
};

const deleteTimeBlock = async (blockId) => {
  const { error } = await supabase.from('barber_time_blocks').delete().eq('id', blockId);
  if (error) throw new Error(error.message);
};

module.exports = {
  listTimeBlocksByBarber,
  createTimeBlock,
  updateTimeBlock,
  deleteTimeBlock,
  validatePayload,
};
