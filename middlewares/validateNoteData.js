export const validateNoteData = (req, res, next) => {
  const { title, content } = req.body;

  if (typeof title !== "string") {
    return res.status(400).json({ msg: "El título no es válido" });
  }
  if (typeof content !== "string") {
    return res.status(400).json({ msg: "El contenido no es válido" });
  }
  next();
};
