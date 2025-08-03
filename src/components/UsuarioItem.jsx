export default function UsuarioItem({ usuario }) {
    return (
        <li>
            <strong>{usuario.nome}</strong> – {usuario.email}
        </li>
    );
}
