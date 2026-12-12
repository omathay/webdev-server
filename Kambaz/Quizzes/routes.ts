import QuizzesDao from "./dao";
import requireFaculty from "../requireFaculty";

const isFaculty = (user) =>
  !!user && (user.role === "FACULTY" || user.role === "ADMIN");

export default function QuizRoutes(app) {
  const dao = QuizzesDao();
  const findQuizzesForCourse = async (req, res) => {
    const currentUser = req.session["currentUser"];
    const quizzes = await dao.findQuizzesForCourse(
      req.params.courseId,
      !isFaculty(currentUser),
    );
    res.json(quizzes);
  };
  const createQuizForCourse = async (req, res) => {
    const quiz = await dao.createQuiz({
      ...req.body,
      course: req.params.courseId,
    });
    res.json(quiz);
  };
  const findQuizById = async (req, res) => {
    const quiz = await dao.findQuizById(req.params.quizId);
    if (!quiz || (!quiz.published && !isFaculty(req.session["currentUser"]))) {
      res.status(404).json({ message: "Quiz not found" });
      return;
    }
    res.json(quiz);
  };
  const updateQuiz = async (req, res) => {
    const quiz = await dao.updateQuiz(req.params.quizId, req.body);
    if (!quiz) {
      res.status(404).json({ message: "Quiz not found" });
      return;
    }
    res.json(quiz);
  };
  const deleteQuiz = async (req, res) => {
    const status = await dao.deleteQuiz(req.params.quizId);
    res.send(status);
  };
  //get
  app.get("/api/courses/:courseId/quizzes", findQuizzesForCourse);
  app.get("/api/quizzes/:quizId", findQuizById);
  //post
  app.post("/api/courses/:courseId/quizzes", requireFaculty, createQuizForCourse);
  //put
  app.put("/api/quizzes/:quizId", requireFaculty, updateQuiz);
  //delete
  app.delete("/api/quizzes/:quizId", requireFaculty, deleteQuiz);
}