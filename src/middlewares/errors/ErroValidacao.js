import ErrorBase from "./ErrorBase.js";

class ErroNaValidacao extends ErrorBase{
    constructor(error){
        const mensagemDeErro = Object.values(error.errors)
        .map(error => error.message)
        .join("; ");

        super(`erros fornecidos: ${mensagemDeErro}`);
    }
}

export default ErroNaValidacao;