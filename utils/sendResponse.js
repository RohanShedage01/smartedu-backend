// Standardized API response helper
const sendResponse = (res, statusCode, success, message, data = null) => {
  const response = {
    success,
    message,
    statusCode
  };

  if (data) {
    response.data = data;
  }

  res.status(statusCode).json(response);
};

// Success response
const sendSuccess = (res, message, data = null, statusCode = 200) => {
  sendResponse(res, statusCode, true, message, data);
};

// Error response
const sendError = (res, message, statusCode = 500, data = null) => {
  sendResponse(res, statusCode, false, message, data);
};

module.exports = {
  sendResponse,
  sendSuccess,
  sendError
};
