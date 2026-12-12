import model from "./model";
import { v4 as uuidv4 } from "uuid";

export default function QuizAttemptsDao() {
  async function findLatestAttemptsForUser(userId, courseId) {
    const attempts = await model
      .find({ user: userId, course: courseId })
      .sort({ submittedAt: -1 });
    const latest = {};
    for (const attempt of attempts) {
      if (!latest[attempt.quiz]) latest[attempt.quiz] = attempt;
    }
    return Object.values(latest);
  }

  function findAttemptsForUserAndQuiz(userId, quizId) {
    return model.find({ user: userId, quiz: quizId }).sort({ submittedAt: -1 });
  }
  function createAttempt(attempt) {
    return model.create({ ...attempt, _id: uuidv4() });
  }

  return { findLatestAttemptsForUser, findAttemptsForUserAndQuiz, createAttempt };
}