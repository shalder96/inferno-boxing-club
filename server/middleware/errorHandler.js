export function notFound(req, res) {
  res.status(404).json({
    success: false,
    message: "API route not found.",
  });
}

export function errorHandler(err, req, res, next) {
  console.error("API Error:", err.message);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal server error.",
  });
}
