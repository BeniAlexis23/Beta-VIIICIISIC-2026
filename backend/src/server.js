import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import registrationRoutes from "./routes/registration.routes.js";
import { connectDatabase } from "./config/database.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();
const PORT = Number(process.env.PORT || 3000);
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";

app.use(helmet());
app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "VIII CIISIC API", database: "MongoDB" });
});

app.use("/api/registrations", registrationRoutes);
app.use(errorHandler);

connectDatabase(process.env.MONGODB_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`API VIII CIISIC lista en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("No se pudo conectar a MongoDB:", error.message);
    process.exit(1);
  });
