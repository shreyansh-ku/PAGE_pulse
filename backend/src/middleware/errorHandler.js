export const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.code === "ENOTFOUND") {
    return res.status(404).json({
      success: false,
      message: "Website not found.",
    });
  }

  return res.status(500).json({
    success: false,
    message: "Something went wrong.",
  });
};