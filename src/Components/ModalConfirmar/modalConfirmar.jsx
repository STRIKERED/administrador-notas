const ModalConfirmar = ({ mensaje, onAceptar, onCancelar }) => {
    return (
        <div className="modalOverlay">
            <div className="modalBox">
                <p>{mensaje}</p>
                <div className="modalButtons">
                    <button className="modalAceptar" onClick={onAceptar}>Aceptar</button>
                    <button className="modalCancelar" onClick={onCancelar}>Cancelar</button>
                </div>
            </div>
        </div>
    );
};

export default ModalConfirmar;
