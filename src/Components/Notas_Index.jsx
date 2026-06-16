//import styles from "./todoApp.module.css";
import { useState, useEffect } from "react";
import AgregarNota from "./AgregarNota/agregarNota";
import EditarNota from "./EditarNota/editarNota";
import ModalConfirmar from "./ModalConfirmar/modalConfirmar";
import { SquarePen, Trash } from "lucide-react";

function Notas_Index() {
    const [notas, setNotas] = useState([]);
    const [notaEditandoId, setNotaEditandoId] = useState(null);
    const [notaEliminandoId, setNotaEliminandoId] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch("http://localhost:3000/notas");

                if (!response.ok) {
                    throw new Error(`Error http: ${response.status}`);
                }

                const data = await response.json();
                setNotas(data);
                console.log("NOTAS CARGADAS");
            } catch (error) {
                console.log(error);
            }
        };

        fetchData();
    }, []);

    const agregarNota = (nuevaNota) => {
        setNotas([...notas, nuevaNota]);
    };

    const eliminarNota = (id) => {
        setNotas(notas.filter((nota) => nota.id !== id));
        setNotaEliminandoId(null);
        fetch(`http://localhost:3000/notas/${id}`, {
            method: "DELETE",
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error(
                        `Error al eliminar la nota: ${response.status}`
                    );
                }
                console.log("Nota eliminada correctamente");
            })
            .catch((error) => console.error(error));
    };

    const actualizarNota = (notaActualizada) => {
        setNotas(
            notas.map((nota) => {
                return nota.id === notaActualizada.id ? notaActualizada : nota;
            })
        );
    };

    const marcarComoCompleta = async (notaId) => {
        try {
            const nota = notas.find((nota) => nota.id === notaId);
            const response = await fetch(
                `http://localhost:3000/notas/${notaId}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ completed: !nota.completed }),
                }
            );

            if (!response.ok) {
                throw new Error(
                    `Error al actualizar una nota: ${response.status}`
                );
            }

            const notaActualizada = await response.json();
            setNotas(
                notas.map((nota) =>
                    nota.id === notaId ? notaActualizada : nota
                )
            );
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <>
            {notaEditandoId !== null && (
                <div className="modalOverlay">
                    <div className="modalBox">
                        <EditarNota
                            nota={notas.find((n) => n.id === notaEditandoId)}
                            onEditarNota={actualizarNota}
                            onCancelar={() => setNotaEditandoId(null)}
                        />
                    </div>
                </div>
            )}
            {notaEliminandoId !== null && (
                <ModalConfirmar
                    mensaje="¿Estás seguro de que deseas eliminar esta nota?"
                    onAceptar={() => eliminarNota(notaEliminandoId)}
                    onCancelar={() => setNotaEliminandoId(null)}
                />
            )}
            <h1>Notas</h1>
            <AgregarNota onAgregarNota={agregarNota} nextId={notas.length > 0 ? Math.max(...notas.map(n => n.id)) + 1 : 1} />
            <ul>
                {notas.map((nota) => (
                    <li key={nota.id} className="noteItem">
                        <span>
                            {nota.text} {nota.completed ? '✓' : '✗'}
                        </span>
                        <div className="iconsContainer">
                            <button onClick={() => marcarComoCompleta(nota.id)}>
                                {nota.completed ? "Desmarcar" : "Completar"}
                            </button>
                            <SquarePen
                                onClick={() => setNotaEditandoId(nota.id)}
                                size={26}
                            />
                            <Trash
                                onClick={() => setNotaEliminandoId(nota.id)}
                                size={26}
                            />
                        </div>
                    </li>
                ))}
            </ul>
        </>
    );
}

export default Notas_Index;