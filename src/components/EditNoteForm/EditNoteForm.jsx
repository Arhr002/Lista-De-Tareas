// Importa el hook 'useState' de React para manejar el estado del campo de texto de edición.
import { useState } from "react";
// Importa los estilos del componente 'TodoApp'. Esto puede ser para reutilizar algunas clases de CSS.
import styles from "../todoApp.module.css";

// Define el componente funcional 'EditNoteForm'.
// Recibe tres props:
// - 'nota': el objeto de la nota que se está editando.
// - 'onEditarNota': una función que se llamará para actualizar la nota en el estado principal.
// - 'onCancelar': una función que se llamará para ocultar el formulario de edición.
const EditNoteForm = ({ nota, onEditarNota, onCancelar }) => {
    // Declara el estado 'textoEditado' para almacenar el nuevo texto de la nota.
    // Se inicializa con el texto actual de la nota que se está editando ('nota.text').
    const [textoEditado, setTextoEditado] = useState(nota.text);

    // 'handleSubmit' es la función que se ejecuta cuando se envía el formulario de edición.
    const handleSubmit = async (event) => {
        // Evita que la página se recargue.
        event.preventDefault();

        try {
            // Realiza una petición PUT a la API para actualizar la nota en el servidor.
            // La URL incluye el 'id' de la nota para identificar cuál actualizar.
            const response = await fetch(`http://localhost:3000/notas/${nota.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                // Envía solo el campo 'text' actualizado en el cuerpo de la petición.
                body: JSON.stringify({
                    text: textoEditado,
                })
            });
            // Si la respuesta de la API no es exitosa, lanza un error.
            if (!response.ok) {
                throw new Error(`Error al editar la nota: ${response.status}`);
            }
            // Convierte la respuesta de la API (la nota actualizada) a formato JSON.
            const notaActualizada = await response.json();
            // Llama a la función 'onEditarNota' (pasada como prop) con la nota actualizada
            // para reflejar los cambios en la interfaz de usuario.
            onEditarNota(notaActualizada);
            // Llama a la función 'onCancelar' para cerrar el formulario de edición.
            onCancelar();
        } catch (error) {
            // Si ocurre un error, lo muestra en la consola.
            console.error("Error al editar la nota:", error);
        }
    };

    // El 'return' del componente renderiza el formulario de edición.
    return (
        <form onSubmit={handleSubmit} className={styles.editForm}>
            <input
                type="text"
                value={textoEditado} // El valor del input está controlado por el estado 'textoEditado'.
                onChange={(e) => setTextoEditado(e.target.value)} // Actualiza el estado cuando el usuario escribe.
                className={styles.editInput}
            />
            <button type="submit" className={styles.saveButton}>Guardar</button>
            <button type="button" onClick={onCancelar} className={styles.cancelButton}>Cancelar</button>
        </form>
    )
}

// Exporta el componente para que pueda ser utilizado en otros archivos.
export default EditNoteForm;