import Note from "../model/noteModel.js";

export const findAllNotes = async () => {
  return await Note.find();
};

export const findNoteById = async (id) => {
  return await Note.findById(id);
};

export const saveNote = async (body) => {
  const newNote = new Note(body);
  return await newNote.save();
};

export const findNoteByIdAndUpdate = async (id, body) => {
  return await Note.findByIdAndUpdate(id, body, {
    new: true, // devuelve el nuevo documento, no el antiguo
    runValidators: true, // mongoose hace las validaciones del modelo, sino no las hace porq son metódos directos de mongo
  });
};

export const findNoteByIdAndDelete = async (id) => {
  return await Note.findByIdAndDelete(id);
};
