const { v4: uuid } = require("uuid");
const bcrypt = require("bcryptjs");
const model = require("../models/usuarioModel");

exports.create = async (data) => {
    const exists = await model.findByEmail(data.email);

    if (exists) {
        throw new Error("Email já cadastrado");
    }

    const senhaHash = await bcrypt.hash(data.senha, 10);

    const usuario = {
        id: uuid(),
        nome: data.nome,
        email: data.email,
        senha: senhaHash,
    };

    await model.create(usuario);
    return usuario;
};
