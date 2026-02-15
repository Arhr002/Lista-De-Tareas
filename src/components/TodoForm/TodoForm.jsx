// Importa los estilos CSS específicos para este formulario.
import styles from './todoForm.module.css';
// Importa el hook 'useState' de React para manejar el estado del campo de texto.
import { useState } from "react";
// Importa el icono 'Plus' de 'lucide-react' para el botón de agregar.
import { Plus } from 'lucide-react';

// Define el componente funcional 'TodoForm'.
// Recibe una prop 'onAgregarNota', que es una función que se llamará cuando se agregue una nueva nota.
// Se le asigna una función vacía por defecto para evitar errores si no se pasa la prop.
const TodoForm = ({ onAgregarNota = () => {} }) => {
    // Declara el estado 'textNote' para almacenar el valor del campo de texto del formulario.
    // 'setTextNote' es la función para actualizar este estado. Se inicializa como una cadena vacía.
    const [textNote, setTextNote] = useState("");

    // 'handleSubmit' es la función que se ejecuta cuando se envía el formulario.
    const handleSubmit = (event) => {
        // 'event.preventDefault()' evita que la página se recargue, que es el comportamiento por defecto de un formulario HTML.
        event.preventDefault();

        // 'trim()' elimina los espacios en blanco al principio y al final de la cadena.
        // Este 'if' comprueba si el campo de texto está vacío.
        if(textNote.trim() === "") {
            console.log("No se puede agregar una nota vacía");
            // Si está vacío, no hace nada más.
            return;
        }
        
        // Crea un objeto 'newNote' con el texto de la nota y el estado 'completed' en 'false'.
        const newNote = {
            text: textNote,
            completed: false
        }
        // Realiza una petición POST a la API para crear una nueva nota en el servidor.
        fetch('http://localhost:3000/notas', {
           method: 'POST',
           headers: {
            'Content-Type': 'application/json' // Indica que el cuerpo de la petición es JSON.
        },
        body: JSON.stringify(newNote) // Convierte el objeto 'newNote' a una cadena JSON.
        })
        .then(response => response.json() ) // Convierte la respuesta de la API a JSON.
        .then(data => {
            // Llama a la función 'onAgregarNota' (pasada como prop desde TodoApp) con la nueva nota creada.
            // Esto actualiza el estado en el componente padre y muestra la nueva nota en la lista.
            onAgregarNota(data);
            // Limpia el campo de texto después de agregar la nota.
            setTextNote("");
        })
    }

    // El 'return' del componente renderiza el formulario.
    return (
        <div className={styles.formContainer}>
            <h2>Todo Form</h2>
            {/* El atributo 'onSubmit' del formulario se asigna a la función 'handleSubmit'. */}
            <form onSubmit={handleSubmit}>
                <input 
                type="text" 
                id="nota" 
                name="nota" 
                value={textNote} // El valor del input está controlado por el estado 'textNote'.
                // 'onChange' se ejecuta cada vez que el usuario escribe en el campo de texto.
                // Actualiza el estado 'textNote' con el nuevo valor.
                onChange={(event) => setTextNote(event.target.value)}
                />
                <button type="submit">
                    <Plus size={16} />
                    Add
                </button>
            </form>
        </div>  
    )
}

// Exporta el componente para que pueda ser utilizado en otros archivos.
export default TodoForm;