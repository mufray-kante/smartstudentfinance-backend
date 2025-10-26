import mongoose from "mongoose";

const loanSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  fullName: { type: String, required: true },
  studentId: { type: String, required: true },
  loanAmount: { type: Number, required: true },
  reason: { type: String, required: true },
  status: { type: String, enum: ["Pending","Approved","Rejected"], default: "Pending" },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Loan", loanSchema);
