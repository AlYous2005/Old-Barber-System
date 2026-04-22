const express = require('express');
const webPush = require('web-push');
const { createClient } = require('@supabase/supabase-js');


const router = express.Router();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

webPush.setVapidDetails(
  process.env.VAPID_SUBJECT || 'mailto:admin@barber-booking.local',
  process.env.VAPID_PUBLIC_KEY,
  process.env.VAPID_PRIVATE_KEY
);

router.post('/push-subscriptions', async (req, res) => {
  try {
    const { barber_id, endpoint, p256dh, auth, device_label } = req.body || {};

    if (!barber_id || !endpoint || !p256dh || !auth) {
      return res.status(400).json({
        success: false,
        message: 'barber_id, endpoint, p256dh, and auth are required',
      });
    }

    const { data: existingSubscription, error: findError } = await supabase
      .from('push_subscriptions')
      .select('id')
      .eq('barber_id', barber_id)
      .eq('endpoint', endpoint)
      .maybeSingle();

    if (findError) {
      throw findError;
    }

    let savedRow = null;

    if (existingSubscription) {
      const { data, error } = await supabase
        .from('push_subscriptions')
        .update({
          p256dh,
          auth,
          device_label: device_label || null,
          is_active: true,
          updated_at: new Date().toISOString(),
        })
        .eq('id', existingSubscription.id)
        .select()
        .single();

      if (error) {
        throw error;
      }

      savedRow = data;
    } else {
      const { data, error } = await supabase
        .from('push_subscriptions')
        .insert({
          barber_id,
          endpoint,
          p256dh,
          auth,
          device_label: device_label || null,
          is_active: true,
        })
        .select()
        .single();

      if (error) {
        throw error;
      }

      savedRow = data;
    }

    return res.status(200).json({
      success: true,
      data: savedRow,
    });
  } catch (error) {
    console.error('Save push subscription error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to save push subscription',
    });
  }
});

router.post('/push-subscriptions/status', async (req, res) => {
  try {
    const { barber_id, endpoint } = req.body || {};

    if (!barber_id || !endpoint) {
      return res.status(400).json({
        success: false,
        message: 'barber_id and endpoint are required',
      });
    }

    const { data, error } = await supabase
      .from('push_subscriptions')
      .select('id, is_active, endpoint, device_label, updated_at')
      .eq('barber_id', barber_id)
      .eq('endpoint', endpoint)
      .maybeSingle();

    if (error) {
      throw error;
    }

    return res.status(200).json({
      success: true,
      found: Boolean(data),
      data: data || null,
    });
  } catch (error) {
    console.error('Read push subscription status error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to read push subscription status',
    });
  }
});

router.patch('/push-subscriptions/status', async (req, res) => {
  try {
    const { barber_id, endpoint, is_active } = req.body || {};

    if (!barber_id || !endpoint || typeof is_active !== 'boolean') {
      return res.status(400).json({
        success: false,
        message: 'barber_id, endpoint, and boolean is_active are required',
      });
    }

    const { data: existingSubscription, error: findError } = await supabase
      .from('push_subscriptions')
      .select('id')
      .eq('barber_id', barber_id)
      .eq('endpoint', endpoint)
      .maybeSingle();

    if (findError) {
      throw findError;
    }

    if (!existingSubscription) {
      return res.status(404).json({
        success: false,
        message: 'Push subscription not found for this device',
      });
    }

    const { data, error } = await supabase
      .from('push_subscriptions')
      .update({
        is_active,
        updated_at: new Date().toISOString(),
      })
      .eq('id', existingSubscription.id)
      .select()
      .single();

    if (error) {
      throw error;
    }

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error('Update push subscription status error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to update push subscription status',
    });
  }
});
router.post('/push-subscriptions/test', async (req, res) => {
  try {
    const { barber_id } = req.body || {};

    if (!barber_id) {
      return res.status(400).json({
        success: false,
        message: 'barber_id is required',
      });
    }

    const { data: subscriptions, error } = await supabase
      .from('push_subscriptions')
      .select('*')
      .eq('barber_id', barber_id)
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    if (!subscriptions || subscriptions.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No active push subscriptions found for this barber',
      });
    }

    const subscription = subscriptions[0];

    const pushSubscription = {
      endpoint: subscription.endpoint,
      keys: {
        p256dh: subscription.p256dh,
        auth: subscription.auth,
      },
    };

    const payload = JSON.stringify({
      title: 'تجربة إشعار',
      body: 'إذا وصلتك هذه الرسالة، فإشعارات التطبيق تعمل بنجاح',
      url: '/settings',
      type: 'test',
      tag: 'test-notification',
    });

    await webPush.sendNotification(pushSubscription, payload);

    return res.status(200).json({
      success: true,
      message: 'Test notification sent successfully',
    });
  } catch (error) {
  console.error('Test push notification error:', {
    message: error.message,
    statusCode: error.statusCode,
    body: error.body,
    headers: error.headers,
    endpoint: error.endpoint,
  });

  return res.status(500).json({
    success: false,
    message: error.message || 'Failed to send test notification',
    statusCode: error.statusCode || null,
    body: error.body || null,
  });
}
});


module.exports = router;