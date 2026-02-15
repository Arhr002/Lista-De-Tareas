// Importa la función 'createRoot' desde la biblioteca 'react-dom/client'.
// 'createRoot' es la nueva API en React 18 para renderizar la aplicación.
// Permite que React maneje la renderización del árbol de componentes de una manera más eficiente y concurrente.
import { createRoot } from 'react-dom/client'

// Importa el archivo de estilos CSS global 'index.css'.
// Estos estilos se aplicarán a toda la aplicación.
import './index.css'

// Importa el componente principal de la aplicación, llamado 'App', desde el archivo './App.jsx'.
// Este componente es el punto de partida de la interfaz de usuario de tu aplicación.
import App from './App.jsx'

// Utiliza 'createRoot' para crear una "raíz" de renderizado de React en el elemento del DOM con el id 'root'.
// Este elemento 'root' se encuentra generalmente en el archivo public/index.html y sirve como contenedor para toda la aplicación de React.
// Luego, el método '.render()' se utiliza para renderizar el componente 'App' dentro de esa raíz.
createRoot(document.getElementById('root')).render(<App />)