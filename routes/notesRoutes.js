import express from "express";
import {
  createNote,
  deleteNote,
  editNote,
  getAllNotes,
  getNoteById,
} from "../controller/notesController.js";
import { validateObjectId } from "../middlewares/validateObjectId.js";
import { validateNoteData } from "../middlewares/validateNoteData.js";

const notesRoute = express.Router();

// Obtener todas las notas
notesRoute.get("/", getAllNotes);

// Obtener nota por id
notesRoute.get("/:id", validateObjectId, getNoteById);

// Crear una nota
notesRoute.post("/", validateNoteData, createNote);

// Editar una nota
notesRoute.put("/:id", validateObjectId, validateNoteData, editNote);

// eliminar una nota
notesRoute.delete("/:id", validateObjectId, deleteNote);

export default notesRoute;
