const { loginWithCredentials, AUTH_ERROR_MESSAGE } = require('../services/authService');

const login = async (req, res) => {
  try {
    const { username, password } = req.body || {};
    const barber = await loginWithCredentials(username, password);

    return res.status(200).json({
      success: true,
      data: {
        barber,
      },
    });
  } catch (err) {
    if (err.code === 'AUTH_INVALID') {
      return res.status(401).json({
        success: false,
        error: err.message || AUTH_ERROR_MESSAGE,
      });
    }

    return res.status(500).json({
      success: false,
      error: err.message || 'حدث خطأ أثناء تسجيل الدخول',
    });
  }
};

module.exports = {
  login,
};
