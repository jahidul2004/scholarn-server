const asyncHandler = (fn) => (req, res, next) => {
  try {
    fn(req, res, next);
  } catch (error) {
    console.error(
      res
        .status(error.status || 500)
        .json({ success: false, message: error.message })
    );
  }
};

export { asyncHandler };
