import { useState } from "react";

const EditarNota = ({ nota, onEditarNota, onCancelar }) => {
    const [textoEditado, setTextoEditado] = useState(nota.text);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                `http://localhost:3000/notas/${nota.id}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ text: textoEditado }),
                }
            );

            if (!response.ok) {
                throw new Error(`Error http:${response.status}`);
            }

            const notaActualizada = await response.json();
            onEditarNota(notaActualizada);
            onCancelar();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="editarNota">
            <input
                type="text"
                value={textoEditado}
                onChange={(e) => setTextoEditado(e.target.value)}
                className="editInput"
            />

            <div className="editButtons">
                <button type="submit" className="saveButton">
                    Guardar
                </button>
                <button
                    type="button"
                    onClick={onCancelar}
                    className="cancelButton"
                >
                    Cancelar
                </button>
            </div>
        </form>
    );
};

export default EditarNota;