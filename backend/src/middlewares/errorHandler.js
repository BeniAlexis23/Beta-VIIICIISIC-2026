export function errorHandler(error, req, res, next) {
  if (error?.code === 11000) {
    return res.status(409).json({
      ok: false,
      message: "Ya existe un registro con ese correo o documento."
    });
  }

  if (error?.name === "ValidationError") {
    const errors = Object.fromEntries(
      Object.entries(error.errors).map(([field, detail]) => [field, detail.message])
    );

    return res.status(422).json({
      ok: false,
      message: "Revisa los datos enviados.",
      errors
    });
  }

  console.error(error);
  return res.status(error.status || 500).json({
    ok: false,
    message: error.message || "Error interno del servidor."
  });
}
