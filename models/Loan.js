import mongoose from "mongoose";

const loanSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    studentId: { type: String, required: true },
    loanAmount: { type: Number, required: true },
    reason: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

const Loan = mongoose.model("Loan", loanSchema);

export default Loan;
