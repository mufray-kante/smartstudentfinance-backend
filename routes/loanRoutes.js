import express from "express";
import { createLoan, getLoans, updateLoanStatus, getLoanStats } from "../controllers/loanController.js";
import { protect } from "../middleware/authMiddleware.js";
const router = express.Router();
router.post("/", protect(["student","admin"]), createLoan);
router.get("/", protect(["student","admin"]), getLoans);
router.patch("/:id/status", protect(["admin"]), updateLoanStatus);
router.get("/stats", protect(["admin"]), getLoanStats);
export default router;
