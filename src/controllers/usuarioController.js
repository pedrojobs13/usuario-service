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
