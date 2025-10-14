const http = require("http");
const Pessoa = require("./models/Pessoa");


const send = (res, status, data) => {
    res.writeHead(status, { //writeHead escrito errado
        "Content-Type": "application/json; charset=utf-8",
    });
    res.end(JSON.stringify(data));
};

const getBody = (req) => new Promise((resolve) => { //Promise escrito errado
    let body = ""; //Faltou ponto e virgula
    req.on("data", (c) => (body += c));
    req.on("end", () => {
        try {
            resolve(body ? JSON.parse(body) : {});
        } catch (err) { //catch sem erro
            resolve(null);
        }
    });
});

function startServer(port = 3000) {
    const server = http.createServer(async (req, res) => {
        //POST /pessoas
        if (req.url === "/pessoas" && req.method === "POST") {
            const body = await getBody(req);

            if (!body) return send(res, 400, { erro: "JSON inválido" });

            const { nome, email } = body;

            if (!nome || !email) return send(res, 400, { erro: "nome e email são obrigatórios!" }); //condição escrita errada

            try {
                const p = await Pessoa.create({ nome, email });
                return send(res, 201, { id: p._id.toString(), nome: p.nome, email: p.email });
            } catch (err) { // catch sem var
                return send(res, 500, { erro: "erro ao criar" });
            }
        }

        // GET /Pessoas (Listar todas as pessoas)
        if (req.url === "/pessoas" && req.method === "GET") {
            try {
                const pessoas = await Pessoa.find();
                return send(
                    res,
                    200,
                    pessoas.map((p) => ({
                        id: p._id.toString(),
                        nome: p.nome,
                        email: p.email,
                    }))
                );
            } catch (err) { //catch sem var
                return send(res, 500, { erro: "erro ao listar pessoas" });
            }
        }

        //GET /Pessoas/id
        if (req.url.startsWith("/pessoas") && req.method === "GET") {
            const partes = req.url.split("/"); //quebra a url em pedaços ("", pessoas, id)
            const id = partes[2]

            if (!id) return send(res, 400, { erro: "id inválido" }); //estava sem negação

            try {
                const p = await Pessoa.findById(id);

                if (!p) return send(res, 404, { erro: "Não encontrado" });

                return send(res, 200, {
                    id: p._id.toString(),
                    nome: p.nome,
                    email: p.email,
                });
            } catch (err) { //catch sem err
                return send(res, 400, { erro: "id inválido!" });
            }
        }

        //fallback
        send(res, 404, { erro: "erro ao criar" });
    });

    server.listen(port, () => console.log(`HTTP http://localhost:${port}`));//interpolação errada
}

module.exports = { startServer }; // faltou s no exports