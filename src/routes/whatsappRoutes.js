const express = require('express');
const router = express.Router();

const {
  verifyWhatsAppWebhook,
  receiveWhatsAppWebhook
} = require('../controllers/whatsappController');

router.get('/webhook', verifyWhatsAppWebhook);
router.post('/webhook', receiveWhatsAppWebhook);

module.exports = router;