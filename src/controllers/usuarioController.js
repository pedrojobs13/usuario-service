const service = require("../services/usuarioService");
const model = require("../models/usuarioModel");

exports.create = async (req, res) => {
    try {
        const usuario = await service.create(req.body);
        res.status(201).json(usuario);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.getAll = async (req, res) => {
    const data = await model.findAll();
    res.json(data);
};

exports.getById = async (req, res) => {
    const data = await model.findById(req.params.id);
    res.json(data);
};

exports.update = async (req, res) => {
    await model.update(req.params.id, req.body);
    res.sendStatus(204);
};

exports.delete = async (req, res) => {
    await model.delete(req.params.id);
    res.sendStatus(204);
};

exports.auth = async (req, res) => {
    try {
        const { email, senha, password } = req.body;
        const senhaFinal = senha ?? password;

        if (!email || !senhaFinal) {
            return res.status(400).json({ error: "Email e senha são obrigatórios" });
        }

        const usuario = await service.auth(email, senhaFinal);
        return res.json(usuario);
    } catch (err) {
        // erros de credencial -> 401
        if (
            err.message === "Usuário não encontrado" ||
            err.message === "Senha inválida"
        ) {
            return res.status(401).json({ error: err.message });
        }

        // payload inválido -> 400
        if (err.message === "Email e senha são obrigatórios") {
            return res.status(400).json({ error: err.message });
        }

        // fallback
        return res.status(500).json({ error: "Erro interno" });
    }
};

