const path = require('path');
const supabase = require('../config/supabase');

const stripBarberSecrets = (row) => {
  if (!row || typeof row !== 'object') return row;
  const { password_hash, ...rest } = row;
  return rest;
};

const getAllBarbersService = async () => {
  const { data, error } = await supabase
    .from('barbers')
    .select('*')
    .order('id', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (data || []).map(stripBarberSecrets);
};

const getBarberByIdService = async (barberId) => {
  const { data, error } = await supabase
    .from('barbers')
    .select('*')
    .eq('id', barberId)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return stripBarberSecrets(data);
};

const updateBarberByIdService = async (barberId, updates) => {
  const payload = {
    ...updates,
    updated_at: new Date().toISOString(),
  };

  delete payload.password_hash;
  delete payload.password;
  delete payload.username;

  Object.keys(payload).forEach((key) => {
    if (payload[key] === undefined) {
      delete payload[key];
    }
  });

  const { data, error } = await supabase
    .from('barbers')
    .update(payload)
    .eq('id', barberId)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return stripBarberSecrets(data);
};

const uploadBarberProfileImageService = async (barberId, file) => {
  if (!file) {
    throw new Error('Image file is required');
  }

  if (!file.mimetype || !file.mimetype.startsWith('image/')) {
    throw new Error('Only image files are allowed');
  }

  const originalName = file.originalname || 'profile-image.jpg';
  const extension = path.extname(originalName) || '.jpg';

  const baseName = path
    .basename(originalName, extension)
    .toLowerCase()
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/^-+|-+$/g, '');

  const fileName = `${Date.now()}-${baseName || 'profile-image'}${extension}`;
  const filePath = `barber-${barberId}/${fileName}`;

  const { error: uploadError } = await supabase.storage
    .from('barber-profile-images')
    .upload(filePath, file.buffer, {
      contentType: file.mimetype,
      upsert: false,
    });

  if (uploadError) {
    throw new Error(uploadError.message);
  }

  const { data: publicUrlData } = supabase.storage
    .from('barber-profile-images')
    .getPublicUrl(filePath);

  const publicUrl = publicUrlData?.publicUrl;

  if (!publicUrl) {
    throw new Error('Failed to generate public image URL');
  }

  const { data, error } = await supabase
    .from('barbers')
    .update({
      profile_image_url: publicUrl,
      updated_at: new Date().toISOString(),
    })
    .eq('id', barberId)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return stripBarberSecrets(data);
};

// --- Services (جدول services) ---

const getServicesByBarberId = async (barberId) => {
  const { data, error } = await supabase
    .from('services')
    .select('id, barber_id, service_name, duration_minutes, service_price, is_active')
    .eq('barber_id', barberId)
    .order('id', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  // عرض الخدمات النشطة فقط (is_active !== false يشمل null للصفوف القديمة)
  return (data || []).filter((row) => row.is_active !== false);
};

const createService = async (barberId, serviceName, durationMinutes, servicePrice) => {
  const insertRow = {
    barber_id: barberId,
    service_name: serviceName,
    duration_minutes: durationMinutes,
    service_price: servicePrice,
    is_active: true,
  };

  const { data, error } = await supabase
    .from('services')
    .insert([insertRow])
    .select('id, barber_id, service_name, duration_minutes, service_price, is_active')
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

const updateServiceById = async (serviceId, serviceName, durationMinutes, servicePrice) => {
  const { data, error } = await supabase
    .from('services')
    .update({
      service_name: serviceName,
      duration_minutes: durationMinutes,
      service_price: servicePrice,
    })
    .eq('id', serviceId)
    .select('id, barber_id, service_name, duration_minutes, service_price, is_active')
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

const getTodayDateString = () => {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const archiveServiceById = async (serviceId, force) => {
  const { data: existing, error: fetchError } = await supabase
    .from('services')
    .select('id')
    .eq('id', serviceId)
    .maybeSingle();

  if (fetchError) {
    throw new Error(fetchError.message);
  }

  if (!existing) {
    throw new Error('Service not found');
  }

  if (!force) {
    const todayStr = getTodayDateString();

    const { count, error: countError } = await supabase
      .from('appointments')
      .select('id', { count: 'exact', head: true })
      .eq('service_id', serviceId)
      .in('status', ['booked', 'confirmed'])
      .gte('appointment_date', todayStr);

    if (countError) {
      throw new Error(countError.message);
    }

    if (count > 0) {
      const err = new Error('HAS_ACTIVE_APPOINTMENTS');
      err.code = 'HAS_ACTIVE_APPOINTMENTS';
      err.linkedAppointmentsCount = count;
      throw err;
    }
  }

  const { data, error } = await supabase
    .from('services')
    .update({ is_active: false })
    .eq('id', serviceId)
    .select('id, barber_id, service_name, duration_minutes, service_price, is_active')
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

module.exports = {
  getAllBarbersService,
  getBarberByIdService,
  updateBarberByIdService,
  uploadBarberProfileImageService,
  getServicesByBarberId,
  createService,
  updateServiceById,
  archiveServiceById,
};