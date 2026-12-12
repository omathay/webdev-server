import model from "./model";
import { v4 as uuidv4 } from "uuid";

export default function QuizzesDao() {
  function findQuizzesForCourse(courseId, publishedOnly) {
    const filter = publishedOnly
      ? { course: courseId, published: true }
      : { course: courseId };
    return model.find(filter);
  }
  function findQuizById(quizId) {
    return model.findById(quizId);
  }
  function createQuiz(quiz) {
    return model.create({ ...quiz, _id: uuidv4() });
  }
  function deleteQuiz(quizId) {
    return model.deleteOne({ _id: quizId });
  }
  function updateQuiz(quizId, quizUpdates) {
    return model.findByIdAndUpdate(
      quizId,
      { $set: quizUpdates },
      { returnDocument: "after" },
    );
  }

  return {
    findQuizzesForCourse, findQuizById, createQuiz, deleteQuiz, updateQuiz,
  };
}