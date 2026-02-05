import express from "express";
const router = express.Router();

import {
  bookService,
  getAllBookings,
  getsingleBooking,
  updateBooking,
  deleteBooking,
} from "../controllers/booking.controller.js";

import protect from "../middlewares/protect.middleware.js";
import {
  userRbac,
  adminRbac,
  adminAndUserRbac,
} from "../middlewares/rbac.middleware.js";

router
  .route("/")
  .get(protect, adminAndUserRbac, getAllBookings)
  .post(bookService);
router
  .route("/:id")
  .get(protect, adminAndUserRbac, getsingleBooking)
  .delete(protect, adminRbac, deleteBooking)
  .patch(protect, adminRbac, updateBooking);

export default router;
