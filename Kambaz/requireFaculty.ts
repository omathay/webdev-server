export default function requireFaculty(req, res, next) {
  const user = req.session["currentUser"];
  if (!user) {
    res.sendStatus(401);
    return;
  }
  if (user.role !== "FACULTY" && user.role !== "ADMIN") {
    res.sendStatus(403);
    return;
  }
  next();
}