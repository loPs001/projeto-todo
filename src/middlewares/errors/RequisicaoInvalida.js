import ErrorBase from "./ErrorBase.js";

class RequisicaoInvalida extends ErrorBase {
    constructor () {
        super(`As requições fornecidas estão incorretas...`, 400);
    }
}

export default RequisicaoInvalida;