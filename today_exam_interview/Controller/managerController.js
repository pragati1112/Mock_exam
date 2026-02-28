import Manager from "../models/Manager.js";

export const createManager = async (req, res) => {
  try {
    const {
      name,
      email,
      salary,
      designation,
      status,
      created_date,
      updated_date
    } = req.body;

    if (!name || !email || !salary || !designation || status === undefined || !created_date || !updated_date) {
      return res.status(400).json({
        status: "error",
        message: "All fields are required"
      });
    }

    const existing = await Manager.findOne({ email });

    if (existing) {
      return res.status(400).json({
        status: "error",
        message: "Manager with this email already exists"
      });
    }

    const manager = await Manager.create({
      name,
      email,
      salary,
      designation,
      status,
      created_date,
      updated_date
    });

    res.status(201).json({
      status: "success",
      message: "Manager created successfully",
      data: manager
    });

  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message
    });
  }
};