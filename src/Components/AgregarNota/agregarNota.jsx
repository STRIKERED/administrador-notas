import { useState } from "react"
import { Plus } from "lucide-react"

const TodoForm = ({ onAgregarNota, nextId }) => {
    const [textNote, setTextNote] = useState("")

    const handleSubmit = (event) => {
        event.preventDefault()

        if(textNote === "") {
            console.log("No se puede agregar notas vacias")
            return
        }
        const newNote = {
            id: nextId,
            text: textNote,
            completed: false
        }

        fetch("http://localhost:3000/notas", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newNote)
        })
        .then(response => response.json())
        .then(data => {
            onAgregarNota(data)
            setTextNote("")
        })
    }

    return(
        <div className="formContainer">
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    id="nota" 
                    name="nota" 
                    value={textNote} 
                    onChange={(event) => setTextNote(event.target.value)}
                    />
                <button type="submit">
                    <Plus size={16} />
                    Crear nota
                </button>
            </form>
        </div>
    )
}

export default TodoForm