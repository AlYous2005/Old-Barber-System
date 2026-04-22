const { sendWhatsAppTextMessage } = require('../services/whatsappService');

const verifyWhatsAppWebhook = (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  const verifyToken = process.env.WHATSAPP_VERIFY_TOKEN;

  if (mode === 'subscribe' && token === verifyToken) {
    return res.status(200).send(challenge);
  }

  return res.sendStatus(403);
};

const receiveWhatsAppWebhook = async (req, res) => {
  try {
    const body = req.body;

    const message =
      body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0];

    const from = message?.from;
    const text = message?.text?.body;

    if (from && text) {
      console.log('Incoming WhatsApp message from:', from);
      console.log('Message text:', text);

      await sendWhatsAppTextMessage(
        from,
        `Received: ${text}`
      );
    }

    return res.sendStatus(200);
  } catch (error) {
    console.error('WhatsApp webhook error:', error.message);
    return res.sendStatus(500);
  }
};

module.exports = {
  verifyWhatsAppWebhook,
  receiveWhatsAppWebhook
};