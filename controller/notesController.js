import {
  findAllNotes,
  findNoteById,
  findNoteByIdAndDelete,
  findNoteByIdAndUpdate,
  saveNote,
} from "../services/notesServices.js";
import { HttpError } from "../errors/httpError.js";

export const getAllNotes = async (req, res, next) => {
  try {
    const notes = await findAllNotes();
    if (notes.length === 0) {
      const err = new HttpError("No hay notas disponibles", 404);
      throw err;
    }
    res.status(200).json({ msg: "Las notas han sido encontradas", notes });
  } catch (error) {
    next(error);
  }
};

export const getNoteById = async (req, res, next) => {
  try {
    const id = req.params.id;
    const note = await findNoteById(id);
    if (!note) {
      const err = new HttpError("Nota no encontrada", 404);
      throw err;
    }
    res.status(200).json({ msg: "La nota ha sido encontrada", note });
  } catch (error) {
    next(error);
  }
};

export const createNote = async (req, res, next) => {
  try {
    const savedNote = await saveNote(req.body);

    res.status(201).json({ msg: "Nota creada correctamente", note: savedNote });
  } catch (error) {
    next(error);
  }
};

export const editNote = async (req, res, next) => {
  try {
    const id = req.params.id;
    const updatedNote = await findNoteByIdAndUpdate(id, req.body);
    if (!updatedNote) {
      const err = new HttpError("Nota no encontrada", 404);
      throw err;
    }
    res
      .status(200)
      .json({ msg: "Nota editada correctamente", note: updatedNote });
  } catch (error) {
    next(error);
  }
};

export const deleteNote = async (req, res, next) => {
  try {
    const id = req.params.id;
    const deletedNote = await findNoteByIdAndDelete(id);
    if (!deletedNote) {
      const err = new HttpError("Nota no encontrada", 404);
      throw err;
    }
    res
      .status(200)
      .json({ msg: `La nota ha sido eliminada`, note: deletedNote });
  } catch (error) {
    next(error);
  }
};
