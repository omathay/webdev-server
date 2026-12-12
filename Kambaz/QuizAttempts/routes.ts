import QuizAttemptsDao from "./dao";
import QuizzesDao from "../Quizzes/dao";

const clean = (text) => String(text ?? "").trim().toLowerCase();

const isCorrect = (question, answer) => {
  if (!answer) return false;
  if (question.type === "MULTIPLE_CHOICE") {
    return (question.choices ?? []).some((c) => c._id === answer && c.correct);
  }
  if (question.type === "TRUE_FALSE") {
    return String(question.correctAnswer) === answer;
  }
  return (question.answers ?? []).some((a) => clean(a) !== "" && clean(a) === clean(answer));
};

const scoreAnswers = (questions, answers) =>
  (questions ?? []).reduce(
    (sum, q) => (isCorrect(q, answers[q._id]) ? sum + (Number(q.points) || 0) : sum),
    0,
  );

const allowedAttempts = (quiz) => (quiz.multipleAttempts ? quiz.howManyAttempts : 1);

export default function QuizAttemptRoutes(app) {
  const dao = QuizAttemptsDao();
  const quizzesDao = QuizzesDao();

  const findMyLatestAttempts = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const attempts = await dao.findLatestAttemptsForUser(
      currentUser._id,
      req.params.courseId,
    );
    res.json(attempts);
  };

  const findMyAttemptsForQuiz = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const attempts = await dao.findAttemptsForUserAndQuiz(
      currentUser._id,
      req.params.quizId,
    );
    res.json({ count: attempts.length, latest: attempts[0] ?? null });
  };

  const submitAttempt = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const quiz = await quizzesDao.findQuizById(req.params.quizId);
    if (!quiz || !quiz.published) {
      res.status(404).json({ message: "Quiz not found" });
      return;
    }
    const previous = await dao.findAttemptsForUserAndQuiz(currentUser._id, quiz._id);
    if (previous.length >= allowedAttempts(quiz)) {
      res.status(403).json({ message: "No attempts remaining" });
      return;
    }
    const answers = req.body.answers ?? {};
    const attempt = await dao.createAttempt({
      quiz: quiz._id,
      course: quiz.course,
      user: currentUser._id,
      answers,
      score: scoreAnswers(quiz.questions, answers),
    });
    res.json(attempt);
  };

  //get
  app.get("/api/courses/:courseId/quiz-attempts/latest", findMyLatestAttempts);
  app.get("/api/quizzes/:quizId/attempts/mine", findMyAttemptsForQuiz);
  //post
  app.post("/api/quizzes/:quizId/attempts", submitAttempt);
}