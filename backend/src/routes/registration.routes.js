import { Router } from "express";
import { Registration } from "../models/Registration.js";

const router = Router();

function cleanText(value) {
  return String(value || "").trim().replace(/\s+/g, " ");
}

function normalizeRegistration(input) {
  return {
    names: cleanText(input.names),
    lastNames: cleanText(input.lastNames),
    documentId: cleanText(input.documentId),
    email: cleanText(input.email).toLowerCase(),
    phone: cleanText(input.phone),
    institution: cleanText(input.institution),
    role: cleanText(input.role),
    attendance: cleanText(input.attendance),
    interest: cleanText(input.interest),
    acceptTerms: Boolean(input.acceptTerms)
  };
}

router.post("/", async (req, res, next) => {
  try {
    const registration = await Registration.create(normalizeRegistration(req.body));

    res.status(201).json({
      ok: true,
      message: "Registro recibido correctamente.",
      registration: {
        id: registration.id,
        names: registration.names,
        email: registration.email,
        createdAt: registration.createdAt
      }
    });
  } catch (error) {
    next(error);
  }
});

export default router;
