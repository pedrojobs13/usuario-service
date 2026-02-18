const bcrypt = require("bcryptjs");
const model = require("../src/models/usuarioModel");

jest.mock("uuid", () => ({
    v4: () => "uuid-123",
}));

jest.mock("../src/models/usuarioModel", () => ({
    findByEmail: jest.fn(),
    create: jest.fn(),
}));

jest.mock("bcryptjs", () => ({
    hash: jest.fn(),
}));

const service = require("../src/services/usuarioService");

describe("usuarioService.create", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("cria usuario com senha hash quando email nao existe", async () => {
        model.findByEmail.mockResolvedValue(null);
        bcrypt.hash.mockResolvedValue("hash123");

        const data = { nome: "Ana", email: "ana@email.com", senha: "123" };
        const usuario = await service.create(data);

        expect(model.findByEmail).toHaveBeenCalledWith(data.email);
        expect(bcrypt.hash).toHaveBeenCalledWith(data.senha, 10);
        expect(model.create).toHaveBeenCalledWith(
            expect.objectContaining({
                nome: data.nome,
                email: data.email,
                senha: "hash123",
            })
        );
        expect(usuario).toEqual(
            expect.objectContaining({
                nome: data.nome,
                email: data.email,
                senha: "hash123",
            })
        );
    });

    it("falha quando email ja existe", async () => {
        model.findByEmail.mockResolvedValue({ id: "1" });

        await expect(
            service.create({ nome: "Ana", email: "ana@email.com", senha: "123" })
        ).rejects.toThrow("Email já cadastrado");

        expect(bcrypt.hash).not.toHaveBeenCalled();
        expect(model.create).not.toHaveBeenCalled();
    });
});
