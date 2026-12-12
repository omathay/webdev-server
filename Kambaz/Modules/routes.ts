import ModulesDao from "./dao";
import requireFaculty from "../requireFaculty";

export default function ModuleRoutes(app) {
  const dao = ModulesDao();
  const findModulesForCourse = async (req, res) => {
    const { courseId } = req.params;
    const modules = await dao.findModulesForCourse(courseId);
    res.json(modules);
  };
  const createModuleForCourse = async (req, res) => {
    const { courseId } = req.params;
    const created = await dao.createModule({
      ...req.body,
      course: courseId,
    });
    res.json(created);
  };
  const deleteModule = async (req, res) => {
    const status = await dao.deleteModule(req.params.moduleId);
    res.send(status);
  };
  const updateModule = async (req, res) => {
    const status = await dao.updateModule(
      req.params.moduleId,
      req.body,
    );
    res.send(status);
  };

  //get
  app.get("/api/courses/:courseId/modules", findModulesForCourse);
  //post
  app.post("/api/courses/:courseId/modules", requireFaculty, createModuleForCourse);
  // delete
  app.delete("/api/modules/:moduleId", requireFaculty, deleteModule);
  //put
  app.put("/api/modules/:moduleId", requireFaculty, updateModule);
}