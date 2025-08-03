import { useEffect, useState } from "react";
import { listarUsuarios } from "../api/usuarios";
import UsuarioItem from "../components/UsuarioItem";

export default function ListaUsuarios() {
    const [usuarios, setUsuarios] = useState([]);
    const [erro, setErro] = useState(null);

    useEffect(() => {
        listarUsuarios()
            .then(setUsuarios)
            .catch(err => setErro(err.message));
    }, []);

    if (erro) return <p>Erro: {erro}</p>;

    return (
        <div>
            <h1>Lista de Usuários</h1>
            <ul>
                {usuarios.map(u => <UsuarioItem key={u.id} usuario={u} />)}
            </ul>
        </div>
    );
}
