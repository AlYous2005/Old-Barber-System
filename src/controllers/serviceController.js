const {
  getServicesByBarberId,
  createService,
  updateServiceById,
  archiveServiceById,
} = require('../services/serviceService');

const getServicesByBarber = async (req, res) => {
  try {
    const { barberId } = req.params;
    const data = await getServicesByBarberId(barberId);

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error('Get services error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch services',
    });
  }
};

const createNewService = async (req, res) => {
  try {
    const { barber_id, service_name, duration_minutes, service_price } = req.body;

    if (
      !barber_id ||
      !service_name ||
      duration_minutes === undefined ||
      service_price === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: 'barber_id, service_name, duration_minutes, and service_price are required',
      });
    }

    const durationValue = Number(duration_minutes);
    const priceValue = Number(service_price);

    if (Number.isNaN(durationValue) || durationValue <= 0) {
      return res.status(400).json({
        success: false,
        message: 'duration_minutes must be a valid positive number',
      });
    }

    if (Number.isNaN(priceValue) || priceValue < 0) {
      return res.status(400).json({
        success: false,
        message: 'service_price must be a valid non-negative number',
      });
    }

    const data = await createService(
      barber_id,
      service_name,
      durationValue,
      priceValue
    );

    return res.status(201).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error('Create service error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to create service',
    });
  }
};

const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const { service_name, duration_minutes, service_price } = req.body;

    if (
      !service_name ||
      duration_minutes === undefined ||
      service_price === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: 'service_name, duration_minutes, and service_price are required',
      });
    }

    const durationValue = Number(duration_minutes);
    const priceValue = Number(service_price);

    if (Number.isNaN(durationValue) || durationValue <= 0) {
      return res.status(400).json({
        success: false,
        message: 'duration_minutes must be a valid positive number',
      });
    }

    if (Number.isNaN(priceValue) || priceValue < 0) {
      return res.status(400).json({
        success: false,
        message: 'service_price must be a valid non-negative number',
      });
    }

    const data = await updateServiceById(
      id,
      service_name,
      durationValue,
      priceValue
    );

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error('Update service error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to update service',
    });
  }
};

const deleteService = async (req, res) => {
  try {
    const { id } = req.params;
    const { force } = req.query;

    const data = await archiveServiceById(id, force === 'true');

    return res.status(200).json({
      success: true,
      message: 'تم تعطيل الخدمة بنجاح',
      data,
    });
  } catch (error) {
    console.error('Archive service error:', error.message);

    if (error.code === 'HAS_ACTIVE_APPOINTMENTS') {
      return res.status(400).json({
        success: false,
        code: 'HAS_ACTIVE_APPOINTMENTS',
        message: 'هذه الخدمة مرتبطة بمواعيد حالية أو قادمة',
        linkedAppointmentsCount: error.linkedAppointmentsCount || 0,
      });
    }

    return res.status(500).json({
      success: false,
      message: 'تعذر تعطيل الخدمة حاليًا',
    });
  }
};

module.exports = {
  getServicesByBarber,
  createNewService,
  updateService,
  deleteService,
};