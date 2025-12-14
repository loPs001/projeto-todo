import tarefa from "../models/Tarefas.js";

class TarefaController  {
    static async ListarTarefas (req, res, next) {
        try {
            const listarTarefas = await tarefa.find({});
        res.status(200).json(listarTarefas);
        } catch (error) {
            next(error);
        }
    }
    static async CriarTarefa (req, res, next) {
        const novaTarefa = req.body;
        try {
            const tarefaCriada = await tarefa.create(novaTarefa);
            res.status(201).json( {mensagem: "tarefa criada com sucesso!", tarefaCriada} );

        } catch (error) {
            next(error);
        }
    }
    static async DeletarTarefas (req, res, next) {
        try {
            const id = req.params.id;
            await tarefa.findByIdAndDelete(id);
            res.status(200).json( {mensagem: `tarefa deletada com sucesso!`} ); 
        } catch (error) {
            next(error);
        }
    }
    static async AlterarTarefa (req, res, next) {
        try {
            const id = req.params.id;
            await tarefa.findByIdAndUpdate(id, req.body);
            res.status(200).json( {mensagem: `tarefa alterada com sucesso!`} );
        } catch (error) {
            next(error);
        }
    }
}

export default TarefaController;