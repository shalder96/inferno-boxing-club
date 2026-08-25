import Enquiry from "../models/Enquiry.js";

const ALLOWED_EXPERIENCE = [
  "Complete Beginner",
  "Some Boxing Experience",
  "Intermediate",
  "Advanced",
];

const ALLOWED_INTERESTS = [
  "Boxing Classes",
  "Trial Class",
  "Personal Training",
  "General Enquiry",
];

export async function createEnquiry(req, res) {
  try {
    const {
      name,
      phone,
      email,
      experience,
      interest,
      preferredTime,
      message,
      company,
    } = req.body;

    // Honeypot: quietly accept spam-looking submissions
    // without persisting them.
    if (company) {
      return res.status(201).json({
        success: true,
        message: "Enquiry received.",
      });
    }

    // Normalize phone number.
    const cleanPhone = String(phone || "")
      .replace(/\D/g, "")
      .slice(-10);

    // Required field validation.
    if (!name?.trim() || !/^[6-9]\d{9}$/.test(cleanPhone)) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide a valid name and 10-digit Indian phone number.",
      });
    }

    // Email validation.
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    // Validate experience when supplied.
    if (experience && !ALLOWED_EXPERIENCE.includes(experience)) {
      return res.status(400).json({
        success: false,
        message: "Invalid experience level.",
      });
    }

    // Validate enquiry interest when supplied.
    if (interest && !ALLOWED_INTERESTS.includes(interest)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry interest.",
      });
    }

    // MongoDB must be configured in production.
    if (!process.env.MONGO_URI) {
      return res.status(503).json({
        success: false,
        message: "Enquiry service is temporarily unavailable.",
      });
    }

    const enquiry = await Enquiry.create({
      name: name.trim(),
      phone: cleanPhone,
      email: email?.trim() || undefined,
      experience: experience || undefined,
      interest: interest || undefined,
      preferredTime: preferredTime?.trim() || undefined,
      message: message?.trim() || undefined,
      source: "website",
    });

    return res.status(201).json({
      success: true,
      id: enquiry._id,
      message: "Enquiry submitted successfully.",
    });
  } catch (error) {
    console.error("Create enquiry error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to process your enquiry right now.",
    });
  }
}
