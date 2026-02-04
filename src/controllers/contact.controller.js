import Contact from "../models/contact.js";
import asyncErrorHandler from "../utils/asyncErrorHandler.js";
import CustomError from "../utils/CustomError.js"

const createContact = asyncErrorHandler(async (req, res) => {
  const contact = await Contact.create(req.body);

  res.status(201).json({
    succes: true,
    message: "Contact created successfully",
    data: contact,
  });
});

const getContact = asyncErrorHandler(async (req, res) => {
  const contact = await Contact.find({});

  res.status(200).json({
    succes: true,
    message: "Contact retrieved successfully",
    meta: {
      total: contact.length,
    },
    data: contact,
  });
});

const getSingleContact = asyncErrorHandler(async (req, res, next) => {
  const { id: contactId } = req.params;
  const contact = await Contact.findById(contactId);

  if (!contact) {
    const error = new CustomError("Requested resource not found", 404);
    next(error)
  }

  res.status(200).json({
    success: true,
    message: "Contact retrueved successfully",
    data: contact,
  });
});

const updateContact = asyncErrorHandler(async (req, res, next) => {
  const { id: contactId } = req.params;

  const contactDetail = await Contact.findById(contactId);
  if (!contactDetail) {
    const error = new CustomError("Requested resource not found", 404);
    next(error);
  }

  const contact = await Contact.findOneAndUpdate({ _id: contactId }, req.body, {
    new: true,
    runValidation: true,
  });
  res.status(200).json({
    success: true,
    message: "Contact updated successfully",
    data: contact,
  });
});

const deteteContact = asyncErrorHandler(async (req, res) => {
  const { id: contactId } = req.params;

  const contactDetail = await Contact.findById(contactId);
  if (!contactDetail) {
    const error = new CustomError("Requested resource not found", 404)
    next(error)
  }

  await Contact.findByIdAndDelete(contactId);

  res.status(200).json({
    success: true,
    message: "Contact deleted successfully",
  });
});



export {
  createContact,
  getContact,
  getSingleContact,
  updateContact,
  deteteContact,
};
