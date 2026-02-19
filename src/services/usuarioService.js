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


exports.auth = async (email, senha) => {
    if (!email || !senha) throw new Error("Email e senha são obrigatórios");

    const usuario = await model.findByEmail(email);
    if (!usuario) throw new Error("Usuário não encontrado");

    const ok = await bcrypt.compare(senha, usuario.senha);
    if (!ok) throw new Error("Senha inválida");

    return { id: usuario.id, nome: usuario.nome, email: usuario.email };
};
