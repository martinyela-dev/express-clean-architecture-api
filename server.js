import mongoose from "mongoose";
import dotenv from "dotenv";
import app from "./app.js";

dotenv.config();

const PORT = process.env.PORT || 3001;
mongoose
  .connect(process.env.MONGO_DB_URI)
  .then(() => {
    console.log("DATABASE conectada");

    app.listen(PORT, () => {
      console.log(`Aplicación corriendo en puerto ${PORT}`);
    });
  })
  .catch((err) => console.log(err));
