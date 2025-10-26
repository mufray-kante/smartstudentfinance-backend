import express from "express";
import Loan from "../models/Loan.js"; // connects to your MongoDB model

const router = express.Router();

// Submit a new loan
router.post("/", async (req, res) => {
    try {
        const { name, studentId, amount, reason } = req.body;

        if (!name || !studentId || !amount || !reason) {
            return res.status(400).json({ message: "All fields are required." });
        }

        const newLoan = new Loan({
            fullName: name,
            studentId,
            loanAmount: amount,
            reason
        });

        await newLoan.save();
        res.status(201).json({ message: "✅ Loan request saved successfully!", loan: newLoan });

    } catch (err) {
        console.error("❌ Error saving loan:", err);
        res.status(500).json({ message: "Server error while saving loan." });
    }
});

// Get all loans
router.get("/", async (req, res) => {
    try {
        const loans = await Loan.find();
        res.json(loans);
    } catch (err) {
        console.error("❌ Error fetching loans:", err);
        res.status(500).json({ message: "Server error while fetching loans." });
    }
});

export default router;
