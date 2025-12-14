class ErrorBase extends Error{
    constructor (mensagem = `houve um problema técnico em nosso sistema...`, status = 500) {
        super();
        this.message = mensagem;
        this.status = status;
    }

    consolerError(res) {
        res.status(this.status).send({
            mensagem: this.message,
            status: this.status
        });
    }
}

export default ErrorBase;