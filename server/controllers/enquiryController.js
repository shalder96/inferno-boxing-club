import Enquiry from "../models/Enquiry.js";

export async function createEnquiry(req, res) {
  try {
    const { name, phone, email, experience, preferredTime, message, company } = req.body;

    // Honeypot: quietly accept spam-looking submissions without persisting them.
    if (company) {
      return res.status(201).json({ success: true, message: "Enquiry received." });
    }

    const cleanPhone = String(phone || "").replace(/\D/g, "").slice(-10);

    if (!name?.trim() || !/^[6-9]\d{9}$/.test(cleanPhone)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid name and 10-digit Indian phone number.",
      });
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, message: "Please provide a valid email address." });
    }

    if (!process.env.MONGO_URI) {
      return res.status(201).json({
        success: true,
        message: "Enquiry validated. Configure MongoDB to persist leads.",
      });
    }

    const enquiry = await Enquiry.create({
      name: name.trim(),
      phone: cleanPhone,
      email: email?.trim() || undefined,
      experience,
      preferredTime: preferredTime?.trim(),
      message: message?.trim(),
    });

    return res.status(201).json({ success: true, id: enquiry._id });
  } catch (error) {
    console.error("Create enquiry error:", error);
    return res.status(500).json({ success: false, message: "Unable to process your enquiry right now." });
  }
}
