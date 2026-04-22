const supabase = require('../config/supabase');

const getClosuresByBarber = async (req, res) => {
  try {
    const { barberId } = req.params;

    const { data, error } = await supabase
      .from('barber_closures')
      .select('*')
      .eq('barber_id', barberId)
      .order('closure_date', { ascending: true });

    if (error) {
      return res.status(500).json({
        success: false,
        error: error.message,
      });
    }

    return res.json({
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

const createClosure = async (req, res) => {
  try {
    const { barber_id, closure_date, reason } = req.body;

    if (!barber_id) {
      return res.status(400).json({
        success: false,
        error: 'barber_id مطلوب',
      });
    }

    if (!closure_date) {
      return res.status(400).json({
        success: false,
        error: 'closure_date مطلوب',
      });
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
      console.error('[CREATE closure] Supabase error:', error);
      return res.status(400).json({
        success: false,
        error:
          error.code === '23505'
            ? 'يوجد يوم إغلاق مسجل مسبقًا لهذا التاريخ'
            : error.message,
      });
    }

    return res.status(201).json({
      success: true,
      message: 'تمت إضافة يوم الإغلاق بنجاح',
      data,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

const updateClosure = async (req, res) => {
  try {
    const { closureId } = req.params;
    const { closure_date, reason } = req.body;

    if (!closureId) {
      return res.status(400).json({
        success: false,
        error: 'closureId مطلوب',
      });
    }

    if (!closure_date) {
      return res.status(400).json({
        success: false,
        error: 'closure_date مطلوب',
      });
    }

    const { data, error } = await supabase
      .from('barber_closures')
      .update({
        closure_date,
        reason: reason?.trim() || null,
      })
      .eq('id', closureId)
      .select();

    if (error) {
      console.error('[UPDATE closure] Supabase error:', error);

      return res.status(400).json({
        success: false,
        error:
          error.code === '23505'
            ? 'يوجد يوم إغلاق آخر بنفس التاريخ لهذا الحلاق'
            : error.message,
      });
    }

    if (!data || data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'لم يتم تعديل أي سجل. قد تكون الصلاحيات أو الشرط هو السبب.',
      });
    }

    return res.json({
      success: true,
      message: 'تم تعديل يوم الإغلاق بنجاح',
      data: data[0],
    });
  } catch (err) {
    console.error('[UPDATE closure] catch error:', err);

    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

const deleteClosure = async (req, res) => {
  try {
    const { closureId } = req.params;

    if (!closureId) {
      return res.status(400).json({
        success: false,
        error: 'closureId مطلوب',
      });
    }

    const { data, error } = await supabase
      .from('barber_closures')
      .delete()
      .eq('id', closureId)
      .select();

    if (error) {
      console.error('[DELETE closure] Supabase error:', error);

      return res.status(400).json({
        success: false,
        error: error.message,
      });
    }

    if (!data || data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'لم يتم حذف أي سجل. قد تكون الصلاحيات أو الشرط هو السبب.',
      });
    }

    return res.json({
      success: true,
      message: 'تم حذف يوم الإغلاق بنجاح',
      data,
    });
  } catch (err) {
    console.error('[DELETE closure] catch error:', err);

    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

module.exports = {
  getClosuresByBarber,
  createClosure,
  updateClosure,
  deleteClosure,
};