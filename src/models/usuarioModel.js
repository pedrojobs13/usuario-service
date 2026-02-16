const db = require("../config/db");

exports.create = async (usuario) => {
    const sql = "INSERT INTO usuarios VALUES (?, ?, ?, ?, NOW())";
    await db.execute(sql, Object.values(usuario));
};

exports.findAll = async () => {
    const [rows] = await db.execute("SELECT id, nome, email FROM usuarios");
    return rows;
};

exports.findById = async (id) => {
    const [rows] = await db.execute(
        "SELECT id, nome, email FROM usuarios WHERE id = ?",
        [id]
    );
    return rows[0];
};

exports.findByEmail = async (email) => {
    const [rows] = await db.execute(
        "SELECT * FROM usuarios WHERE email = ?",
        [email]
    );
    return rows[0];
};

exports.update = async (id, data) => {
    await db.execute(
        "UPDATE usuarios SET nome=?, email=? WHERE id=?",
        [data.nome, data.email, id]
    );
};

exports.delete = async (id) => {
    await db.execute("DELETE FROM usuarios WHERE id=?", [id]);
};
