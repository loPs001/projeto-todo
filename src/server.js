import app from "./app.js";

const PORT = 3000;


app.listen (PORT, () => {
    console.log(`1.foi possível conectar ao server
2.Para mais informações acesse: http://localhost:${PORT}/`);
});