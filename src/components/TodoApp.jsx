// Importa los estilos CSS específicos para este componente.
// El uso de 'styles' (CSS Modules) ayuda a evitar conflictos de nombres de clases en la aplicación.
import styles from './todoApp.module.css';

// Importa los hooks 'useState' y 'useEffect' de React.
// useState: permite a los componentes funcionales tener un estado local.
// useEffect: permite realizar efectos secundarios en componentes funcionales (por ejemplo, peticiones a una API).
import { useState, useEffect } from 'react';

// Importa los componentes de formulario para agregar y editar notas.
import TodoForm from './TodoForm/TodoForm';
import EditNoteForm from './EditNoteForm/EditNoteForm';

// Importa iconos desde la biblioteca 'lucide-react' para mejorar la interfaz de usuario.
import { SquarePen, Trash } from 'lucide-react';

// Define el componente funcional 'TodoApp'.
function TodoApp() {
  // Declara el estado 'notas' para almacenar la lista de tareas.
  // 'setNotas' es la función para actualizar este estado. Se inicializa como un array vacío.
  const [notas, setNotas] = useState([]);

  // Declara el estado 'notaEditandoId' para saber qué nota se está editando.
  // Se inicializa como 'null' porque al principio no se está editando ninguna nota.
  const [notaEditandoId, setNotaEditandoId] = useState(null);

  // 'useEffect' se ejecuta después de que el componente se renderiza por primera vez.
  // El array vacío '[]' como segundo argumento significa que solo se ejecutará una vez, similar a 'componentDidMount'.
  useEffect(() => {
    // 'fetchData' es una función asíncrona para obtener las notas de la API.
    const fetchData = async () => {
      try {
        // Realiza una petición GET a la URL para obtener las notas.
        const response = await fetch('http://localhost:3000/notas');

        // Si la respuesta no es exitosa (por ejemplo, un error 404 o 500), lanza un error.
        if (!response.ok) {
          throw new Error(`Error http: ${response.status}`);
        }
        // Convierte la respuesta a formato JSON.
        const data = await response.json();
        // Actualiza el estado 'notas' con los datos recibidos de la API.
        setNotas(data);
        console.log("Notas cargadas")
      } catch (error) {
        // Si ocurre un error durante la petición, lo muestra en la consola.
        console.log(error)
      }
    };

    // Llama a la función para obtener los datos.
    fetchData();
  }, []); // El array vacío asegura que el efecto se ejecute solo una vez.

  // 'agregarNota' es una función que agrega una nueva nota al estado 'notas'.
  // Utiliza el callback de 'setNotas' para asegurarse de que está trabajando con el estado más reciente.
  const agregarNota = (nuevaNota) => {
    setNotas(prev => [...prev, nuevaNota]);
  }

  // 'eliminarNota' filtra el array de notas para eliminar la nota con el 'id' proporcionado.
  const eliminarNota = (id) => {
    setNotas(prev => prev.filter(nota => nota.id !== id));
    // Realiza una petición DELETE a la API para eliminar la nota en el servidor.
    fetch(`http://localhost:3000/notas/${id}`, {
      method: 'DELETE'
    })
    .then(response => {
      if(!response.ok) {
        throw new Error(`Error al eliminar la nota: ${response.status}`);
      }
      console.log("Nota eliminada");
    })
    .catch(error => {
      console.log(error);
    });
  }

  // 'actualizarNota' actualiza una nota existente en el estado.
  // Recorre el array de notas y reemplaza la nota que coincide con 'notaActualizada.id'.
  const actualizarNota = (notaActualizada) => {
    setNotas(prev => prev.map(nota => {
      return nota.id === notaActualizada.id ? notaActualizada : nota
    })
  );
  };

  // 'marcarComoCompleta' cambia el estado 'completed' de una nota.
  const marcarComoCompleta = (id) => {
    // Encuentra la nota por su 'id'.
    const nota = notas.find(nota => nota.id === id);
    // Si no se encuentra la nota, no hace nada.
    if (!nota) return;
    // Invierte el valor de 'completed' (si era true, lo pone en false, y viceversa).
    nota.completed = !nota.completed;

    // Llama a 'actualizarNota' para reflejar el cambio en la interfaz de usuario.
    actualizarNota(nota);
    // Realiza una petición PUT a la API para actualizar la nota en el servidor.
    fetch(`http://localhost:3000/notas/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(nota) // Envía la nota actualizada en el cuerpo de la petición.
    })
    .then(response => {
      if(!response.ok) {
        throw new Error(`Error al marcar como completada: ${response.status}`);
      }
      console.log("Nota marcada como completada");
    })
    .catch(error => {
      console.log(error);
    });
  };

  
  // El 'return' del componente define qué se va a renderizar en la pantalla.
  return (
    <>
      <h1 className={styles.titulo}>Notas</h1>
      {/* Renderiza el formulario para agregar notas y le pasa la función 'agregarNota' como prop. */}
      <TodoForm onAgregarNota={agregarNota} />
      {/* 'ul' es la lista no ordenada que contendrá las notas. */}
      <ul className={styles.noteList}>
        {/* '.map' itera sobre el array 'notas' y renderiza un elemento 'li' por cada nota. */}
        {notas.map((nota) => (
          // 'key' es un atributo especial de React que ayuda a identificar de manera única cada elemento en una lista.
          <li className={styles.noteItem} key={nota.id}>
            <span>
              {/* Muestra el texto de la nota y un emoji dependiendo de si está completada o no. */}
              {nota.text} {nota.completed ? "✅" : "❌"}
            </span>
            <div className={styles.iconsContainer}>
              {/* Botón para marcar/desmarcar una nota como completada. */}
              <button onClick={() => marcarComoCompleta(nota.id)}>
                {
                  // El texto del botón cambia según el estado 'completed' de la nota.
                  nota.completed ? "Desmarcar" : "Completar"
                }
              </button>
              {/* Icono para editar la nota. Al hacer clic, se establece el 'id' de la nota que se está editando. */}
              <SquarePen size={26} color='#4dff00' onClick={() => setNotaEditandoId(nota.id)} />
              {/* Icono para eliminar la nota. */}
              <Trash size={26} color="#ff0000" onClick={() => eliminarNota(nota.id)} />
            </div>
            {
              // Renderizado condicional: si 'notaEditandoId' es igual al 'id' de esta nota,
              // se muestra el formulario para editarla.
              notaEditandoId === nota.id && (
                <EditNoteForm 
                  nota={nota} // Pasa la nota actual al formulario de edición.
                  onEditarNota={actualizarNota} // Pasa la función para actualizar la nota.
                  onCancelar={() => setNotaEditandoId(null)} // Pasa una función para cancelar la edición.
                />
              )
            }
          </li>
        ))}
      </ul>
    </>
  )
}

// Exporta el componente para que pueda ser usado en otros lugares de la aplicación.
export default TodoApp;