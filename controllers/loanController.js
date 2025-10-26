import Loan from "../models/Loan.js";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    service: "Gmail",
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
});

export const createLoan = async (req,res) => {
    const { fullName, studentId, loanAmount, reason } = req.body;
    try {
        const loan = await Loan.create({ student:req.user.id, fullName, studentId, loanAmount, reason });
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: req.user.email,
            subject: "Loan Request Submitted",
            text: `Hi ${fullName}, your loan request has been submitted and is pending approval.`
        });
        res.json(loan);
    } catch(err) {
        res.status(400).json({ message: err.message });
    }
};

export const getLoans = async (req,res) => {
    try {
        const loans = req.user.role==="admin" ? await Loan.find().populate("student","fullName email") : await Loan.find({ student:req.user.id });
        res.json(loans);
    } catch(err) {
        res.status(500).json({ message: err.message });
    }
};

export const updateLoanStatus = async (req,res) => {
    const { status } = req.body;
    try {
        const loan = await Loan.findById(req.params.id).populate("student","fullName email");
        if(!loan) return res.status(404).json({ message:"Loan not found" });
        loan.status = status;
        await loan.save();
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: loan.student.email,
            subject: `Loan ${status}`,
            text: `Hi ${loan.fullName}, your loan request has been ${status.toLowerCase()}.`
        });
        res.json(loan);
    } catch(err) {
        res.status(500).json({ message: err.message });
    }
};

export const getLoanStats = async (req,res) => {
    try {
        const totalLoans = await Loan.countDocuments();
        const approved = await Loan.countDocuments({ status:"Approved" });
        const rejected = await Loan.countDocuments({ status:"Rejected" });
        const pending = await Loan.countDocuments({ status:"Pending" });
        const totalAmount = await Loan.aggregate([{ $group: { _id:null, total: { $sum:"$loanAmount" } } }]);
        res.json({ totalLoans, approved, rejected, pending, totalAmount: totalAmount[0]?.total || 0 });
    } catch(err) {
        res.status(500).json({ message: err.message });
    }
};
