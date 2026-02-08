import express from "express";
const router = express.Router();

import {
    createApplicaion,
    getAllApplicaion,
    getsingleApplication,
    updateApplication,
    deleteAppliction,
} from "../controllers/carrer.controller.js";

import protect from "../middlewares/protect.middleware.js";
import { adminAndUserRbac } from "../middlewares/rbac.middleware.js";

router
    .route("/")
    .get(protect, adminAndUserRbac, getAllApplicaion)
    .post(createApplicaion);
router
    .route("/:id")
    .get(protect, adminAndUserRbac, getsingleApplication)
    .patch(protect, adminAndUserRbac, updateApplication)
    .delete(protect, adminAndUserRbac, deleteAppliction);

export default router;
