import Booking from "../models/booking.js";
import asyncErrorHandler from "../utils/asyncErrorHandler.js";
import CustomError from "../utils/CustomError.js";
import bookingInputValidation from "../validations/bookingValidation.js";

//@desc    Booking a service
//@route   POST /api/v1/booking
//@access  Public
const bookService = asyncErrorHandler(async (req, res) => {
    
  const { error, value } = bookingInputValidation.validate(req.body, {
    abortEarly: true,
  });

  if (error) {
    throw new CustomError(
      error.details.map((values) => {
        return values.message;
      }),
      400,
    );
  }

  const booking = await Booking.create(value);

  res.status(201).json({
    success: true,
    message: "client successfully booked",
    data: booking,
  });
});

//@desc    Get all booked client
//@route   GET /api/v1/booking
//@access  Admin, User

const getAllBookings = asyncErrorHandler(async (req, res) => {
  const booking = await Booking.find({});

  res.status(200).json({
    success: true,
    message: "client booking details retrieved successfully",
    meta: {
      total: booking.length,
    },
    data: booking,
  });
});

//@desc    Get a single booked client
//@route   GET /api/v1/booking/:id
//@access  Admin, User

const getsingleBooking = asyncErrorHandler(async (req, res) => {
  const { id: clientId } = req.params;
  const booking = await Booking.findById(clientId);
  if (!booking) {
    throw new CustomError("Booking not found", 404);
  }

  res.status(200).json({
    success: true,
    message: "client booking details retrieved successfully",
    data: booking,
  });
});

//@desc    Update a booked client
//@route   PATCH /api/v1/booking/:id
// @access  Admin

const updateBooking = asyncErrorHandler(async (req, res) => {
  const { id: clientId } = req.params;
  const booking = await Booking.findById(clientId);
  if (!booking) {
    throw new CustomError("Booking not found", 404);
  }
  const updateBooking = await Booking.findOneAndUpdate(
    { _id: clientId },
    req.body,
    {
      new: true,
      runValidation: true,
    },
  );

  res.status(200).json({
    success: true,
    message: "Booking updated successfully",
    data: updateBooking,
  });
});

//@desc    Delete a booked client
//@route   DELETE /api/v1/booking/:id
//@access  Admin
const deleteBooking = asyncErrorHandler(async (req, res) => {
  const { id: clientId } = req.params;
  const booking = await Booking.findById(clientId);
  if (!booking) {
    throw new CustomError("Booking not found", 404);
  }
  await Booking.findByIdAndDelete(clientId);

  res.status(200).json({
    success: true,
    message: "Booking deleted successfully",
  });
});

export {
  bookService,
  getAllBookings,
  getsingleBooking,
  updateBooking,
  deleteBooking,
};
