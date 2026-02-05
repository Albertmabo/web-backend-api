import express from "express";
const router = express.Router();

import {
  createContact,
  getContact,
  getSingleContact,
  updateContact,
  deteteContact,
} from "../controllers/contact.controller.js";

import protect from "../middlewares/protect.middleware.js"

router.route("/").post(createContact).get(protect, getContact);
router.route("/:id").patch(updateContact).delete(deteteContact).get(getSingleContact);

export default router;
