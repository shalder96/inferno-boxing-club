import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },

    phone: {
      type: String,
      required: true,
      match: /^[6-9]\d{9}$/,
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 160,
    },

    experience: {
      type: String,
      enum: [
        "Complete Beginner",
        "Some Boxing Experience",
        "Intermediate",
        "Advanced",
      ],
    },

    interest: {
      type: String,
      enum: [
        "Boxing Classes",
        "Trial Class",
        "Personal Training",
        "General Enquiry",
      ],
      default: "General Enquiry",
    },

    preferredTime: {
      type: String,
      trim: true,
      maxlength: 100,
    },

    message: {
      type: String,
      trim: true,
      maxlength: 1000,
    },

    source: {
      type: String,
      default: "website",
      trim: true,
    },

    status: {
      type: String,
      enum: ["new", "contacted", "qualified", "closed"],
      default: "new",
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Enquiry", enquirySchema);
