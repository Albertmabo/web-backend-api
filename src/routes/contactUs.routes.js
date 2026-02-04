import express from "express";
const router = express.Router();

import {
  createContact,
  getContact,
  getSingleContact,
  updateContact,
  deteteContact,
} from "../controllers/contact.controller.js";

router.route("/").post(createContact).get(getContact);
router.route("/:id").patch(updateContact).delete(deteteContact).get(getSingleContact);

export default router;
