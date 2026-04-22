const {
  getAllBarbersService,
  getBarberByIdService,
  updateBarberByIdService,
  uploadBarberProfileImageService,
} = require('../services/serviceService');

const getAllBarbers = async (req, res) => {
  try {
    const data = await getAllBarbersService();

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

const getBarberById = async (req, res) => {
  try {
    const { barberId } = req.params;

    const data = await getBarberByIdService(barberId);

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

const updateBarberById = async (req, res) => {
  try {
    const { barberId } = req.params;
    const {
      name,
      phone,
      whatsapp_number,
      messenger_page_id,
      address,
      bio,
      profile_image_url,
    } = req.body || {};

    const data = await updateBarberByIdService(barberId, {
      name,
      phone,
      whatsapp_number,
      messenger_page_id,
      address,
      bio,
      profile_image_url,
    });

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

const uploadBarberProfileImage = async (req, res) => {
  try {
    const { barberId } = req.params;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'Image file is required',
      });
    }

    const data = await uploadBarberProfileImageService(barberId, req.file);

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

module.exports = {
  getAllBarbers,
  getBarberById,
  updateBarberById,
  uploadBarberProfileImage,
};