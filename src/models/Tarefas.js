import mongoose from "mongoose";

const tarefaSchema = mongoose.Schema({
    titulo: {
        type:String ,
        required: [true, `O titulo é um campo obrigatório...`]
    },
    descricao: {
        type: String,
        maxlength: [200, `o limite máximo são 200 caracteres... QTD:{VALUE.length}`]
    },
    status: {
        type:Boolean,
        default: false,
    },
    dataCreate: {
        type: Date,
        default: Date.now
    }
}, {versionKey: false});

const tarefa = mongoose.model("tarefas", tarefaSchema);
export default tarefa;