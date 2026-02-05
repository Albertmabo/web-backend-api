import express from "express";
const router = express.Router();

import {
  createContact,
  getContact,
  getSingleContact,
  updateContact,
  deteteContact,
} from "../controllers/contact.controller.js";

import protect from "../middlewares/protect.middleware.js";
import {
  userRbac,
  adminRbac,
  adminAndUserRbac,
} from "../middlewares/rbac.middleware.js";

router
  .route("/")
  .post(createContact)
  .get(protect, adminAndUserRbac, getContact);
router
  .route("/:id")
  .patch(protect, adminRbac, updateContact)
  .delete(protect, adminRbac, deteteContact)
  .get(protect, userRbac, getSingleContact);

export default router;
