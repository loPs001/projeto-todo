import express from "express";
import tarefas from "./routesTarefas.js";

const routes = (app) => {
    app.route("/").get((req, res) => res.status(200).send("Funcionou!"));
    app.use(express.json(), tarefas);

};
export default routes;