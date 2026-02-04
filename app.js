import express from "express";
import morgan from "morgan"
const app = express()


import Contact from "./src/routes/contactUs.routes.js";
import globalErrorHandler from "./src/middlewares/globalErrorHandler.middleware.js"

app.use(express.json())
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

app.use("/api/v1/contact", Contact);

app.use(globalErrorHandler);

export default app;