export const errorHandler = (err, req, res, next) => {
  console.error("Error middleware");
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({
    msg: "Ha ocurrido un error inesperado. Contacte con el administrador.",
    error: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
};
