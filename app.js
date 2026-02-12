import express from "express";
import notesRoute from "./routes/notesRoutes.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();

app.use(express.json());
app.use("/notes", notesRoute);
app.use(errorHandler);

export default app;
