const API_URL = "http://localhost:5096/usuarios";

export async function listarUsuarios() {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Erro ao buscar usuários");
    return response.json();
}
