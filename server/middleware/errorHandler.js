const errorHandler = (err, req, res, next) => {
  console.error('🔥 Error Handler Caught:');
  console.error('Message:', err.message);
  console.error('Code:', err.code);
  console.error('Stack:', err.stack);

  // PostgreSQL error handling
  if (err.code === '23505') {
    return res.status(400).json({
      success: false,
      message: 'Duplicate entry',
      error: err.message,
    });
  }

  if (err.code === '22P02') {
    return res.status(400).json({
      success: false,
      message: 'Invalid input syntax',
      error: err.message,
    });
  }

  if (err.code === '42P01') {
    return res.status(500).json({
      success: false,
      message: 'Table does not exist',
      error: err.message,
    });
  }

  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err.message : {},
  });
};

module.exports = errorHandler;