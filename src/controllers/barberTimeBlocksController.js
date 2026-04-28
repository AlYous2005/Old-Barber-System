const {
  listTimeBlocksByBarber,
  createTimeBlock,
  updateTimeBlock,
  deleteTimeBlock,
} = require('../services/barberTimeBlocksService');

const getTimeBlocksByBarber = async (req, res) => {
  try {
    const { barberId } = req.params;
    const data = await listTimeBlocksByBarber(barberId);
    return res.json({ success: true, data });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

const createBlock = async (req, res) => {
  try {
    const { barber_id, block_type, specific_date, start_time, end_time, reason } = req.body;

    if (!barber_id) {
      return res.status(400).json({
        success: false,
        error: 'barber_id مطلوب',
      });
    }

    const data = await createTimeBlock({
      barber_id,
      block_type,
      specific_date,
      start_time,
      end_time,
      reason,
    });

    return res.status(201).json({ success: true, data });
  } catch (err) {
    const status = err.validationErrors ? 400 : 500;
    return res.status(status).json({
      success: false,
      error: err.message,
    });
  }
};

const updateBlock = async (req, res) => {
  try {
    const { blockId } = req.params;

    if (!blockId) {
      return res.status(400).json({
        success: false,
        error: 'blockId مطلوب',
      });
    }

    const data = await updateTimeBlock(blockId, req.body);
    return res.json({ success: true, data });
  } catch (err) {
    const status =
      err.statusCode === 404 ? 404 : err.validationErrors ? 400 : 500;
    return res.status(status).json({
      success: false,
      error: err.message,
    });
  }
};

const deleteBlock = async (req, res) => {
  try {
    const { blockId } = req.params;

    if (!blockId) {
      return res.status(400).json({
        success: false,
        error: 'blockId مطلوب',
      });
    }

    await deleteTimeBlock(blockId);
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

module.exports = {
  getTimeBlocksByBarber,
  createBlock,
  updateBlock,
  deleteBlock,
};
