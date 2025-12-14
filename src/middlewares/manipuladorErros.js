import mongoose from "mongoose";
import ErrorBase from "./errors/ErrorBase.js";
import RequisicaoInvalida from "./errors/RequisicaoInvalida.js";
import NaoEncontrado from "./errors/NaoeEncontrado.js";
import ErroNaValidacao from "./errors/ErroValidacao.js";

// eslint-disable-next-line no-unused-vars
function manipuladorDeErros ( error, req, res, next) {
    if (error instanceof mongoose.Error.CastError) {
        new RequisicaoInvalida().consolerError(res);
    } else if (error instanceof mongoose.Error.ValidationError) {
        new ErroNaValidacao(error).consolerError(res);
    } else if (error instanceof NaoEncontrado) {
        error.consolerError(res);
    } else {
        new ErrorBase().consolerError(res);
    }
}
 
export default manipuladorDeErros;