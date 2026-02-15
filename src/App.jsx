// Importa el archivo de estilos CSS 'index.css'.
// Estos estilos se aplicarán a los componentes dentro de este archivo y sus hijos.
import "./index.css";

// Importa el componente 'TodoApp' desde la ruta './components/TodoApp'.
// 'TodoApp' es el componente que contiene la lógica y la interfaz de la lista de tareas.
import TodoApp from './components/TodoApp';

// Define el componente funcional 'App'.
// Este es el componente principal de la aplicación.
function App() {
  
  // El método 'return' renderiza el JSX (una sintaxis similar a HTML) que define la estructura del componente.
  return (
    // 'section' es un contenedor principal para la aplicación de lista de tareas.
    // 'className' se utiliza en lugar de 'class' en JSX para asignar clases de CSS.
    <section className='containerTodoApp'>
      {/* Renderiza el componente 'TodoApp' que importamos anteriormente.
          Esto significa que todo el contenido y la funcionalidad de 'TodoApp' se mostrarán aquí. */}
      <TodoApp></TodoApp>
    </section>
  );
}

// Exporta el componente 'App' para que pueda ser utilizado en otros archivos,
// como en 'src/main.jsx', que es el punto de entrada de la aplicación.
export default App;