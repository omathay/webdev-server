import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    _id: String,
    quiz: String,
    course: String,
    user: String,
    score: Number,
    answers: { type: mongoose.Schema.Types.Mixed, default: {} },
    submittedAt: { type: Date, default: Date.now },
  },
  { collection: "quizAttempts" },
);

export default schema;