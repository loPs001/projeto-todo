import express from "express";
import TarefaController from "../controllers/controllerTarefas.js";

const routes = express.Router();

routes.get("/tarefas", TarefaController.ListarTarefas);
routes.post("/tarefas", TarefaController.CriarTarefa);
routes.put("/tarefas/:id", TarefaController.AlterarTarefa);
routes.delete ("/tarefas/:id", TarefaController.DeletarTarefas);


export default routes;