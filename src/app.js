import express from "express";
import conectadaBanco from "./connection/dbConnect.js";
import routes from "./routes/index.js";
import manipuladorDeErros from "./middlewares/manipuladorErros.js";
import manipulador404 from "./middlewares/manipulador404.js";
//html:

const conexao = await conectadaBanco();
conexao.on("error", (error) => {
    console.error("erro ao conectar no banco de dados...", error);
});
conexao.once ("open", () => {
    console.log("conectado com o banco de dados com sucesso...");
});

const app = express();

app.use(express.static("public"));

routes(app);

//Middlewares
app.use(manipulador404);
app.use(manipuladorDeErros);



export default app;