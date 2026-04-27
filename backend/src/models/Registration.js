import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema(
  {
    names: {
      type: String,
      required: true,
      trim: true,
      minlength: 2
    },
    lastNames: {
      type: String,
      required: true,
      trim: true,
      minlength: 2
    },
    documentId: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      match: /^[0-9A-Za-z-]{6,16}$/
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      match: /^[0-9+()\s-]{7,20}$/
    },
    institution: {
      type: String,
      required: true,
      trim: true,
      minlength: 2
    },
    role: {
      type: String,
      required: true,
      enum: ["Estudiante", "Docente", "Profesional", "Investigador", "Egresado"]
    },
    attendance: {
      type: String,
      required: true,
      enum: ["Presencial", "Virtual"]
    },
    interest: {
      type: String,
      required: true,
      trim: true,
      minlength: 3
    },
    acceptTerms: {
      type: Boolean,
      required: true,
      validate: {
        validator: Boolean,
        message: "Debes aceptar el tratamiento de datos."
      }
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

registrationSchema.index({ email: 1 }, { unique: true });
registrationSchema.index({ documentId: 1 }, { unique: true });

export const Registration = mongoose.model("Registration", registrationSchema);
