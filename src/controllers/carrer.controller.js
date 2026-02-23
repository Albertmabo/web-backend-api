import Carrer from "../models/carrer.js";
import asyncErrorHandler from "../utils/asyncErrorHandler.js";
import CustomError from "../utils/CustomError.js";

//@desc    Booking a service
//@route   POST /api/v1/booking
//@access  Public
const createApplicaion = asyncErrorHandler(async (req, res) => {

    console.log(req.body);
    
    const carrer = await Carrer.create(req.body);

    res.status(201).json({
        success: true,
        message: "Carrer Applicaion successfully bookled",
        data: carrer,
    });
});

//@desc    Get all booked client
//@route   GET /api/v1/booking
//@access  Admin, User

const getAllApplicaion = asyncErrorHandler(async (req, res) => {
    const carrer = await Carrer.find({});

    res.status(200).json({
        success: true,
        message: "Carrer Application retrieved successfully",
        meta: {
            total: carrer.length,
        },
        data: carrer,
    });
});

//@desc    Get a single booked client
//@route   GET /api/v1/booking/:id
//@access  Admin, User

const getsingleApplication = asyncErrorHandler(async (req, res) => {
    const { id: clientId } = req.params;
    const carrer = await Carrer.findById(clientId);
    if (!carrer) {
        throw new CustomError("Applicaion Not Found", 404);
    }

    res.status(200).json({
        success: true,
        message: "Carrer Applicaion  retrieved successfully",
        data: carrer,
    });
});

//@desc    Update a booked client
//@route   PATCH /api/v1/booking/:id
// @access  Admin

const updateApplication = asyncErrorHandler(async (req, res) => {
    const { id: clientId } = req.params;
    const carrer = await Carrer.findById(clientId);
    if (!carrer) {
        throw new CustomError("Applicaion Not Found", 404);
    }

    const updateApplication = await Carrer.findOneAndUpdate(
        { _id: clientId },
        req.body,
        {
            new: true,
            runValidation: true,
        },
    );

    res.status(200).json({
        success: true,
        message: "Application updated successfully",
        data: updateApplication,
    });
});

//@desc    Delete a booked client
//@route   DELETE /api/v1/booking/:id
//@access  Admin
const deleteAppliction = asyncErrorHandler(async (req, res) => {
    const { id: clientId } = req.params;
    const carrer = await Carrer.findById(clientId);
    if (!carrer) {
        throw new CustomError("Applicaion Not Found", 404);
    }

    await Carrer.findByIdAndDelete(clientId);

    res.status(200).json({
        success: true,
        message: "Application deleted successfully",
    });
});

export {
    createApplicaion,
    getAllApplicaion,
    getsingleApplication,
    updateApplication,
    deleteAppliction,
};