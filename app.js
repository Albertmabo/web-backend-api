import express from "express";
import morgan from "morgan"
const app = express()


import contactRoute from "./src/routes/contactUs.routes.js";
import authRoute from "./src/routes/auth.routes.js";
import bookingRoute from "./src/routes/booking.routes.js"
import carrerRoute from "./src/routes/carrer.routes.js"
import globalErrorHandler from "./src/middlewares/globalErrorHandler.middleware.js"

app.use(express.json())
if (process.env.NODE_ENV === "development") {
}

app.use("/api/v1/contact", contactRoute);
app.use("/api/v1/user", authRoute);
app.use("/api/v1/booking", bookingRoute);
app.use("/api/v1/carrer", carrerRoute);

app.use(globalErrorHandler);

export default app;