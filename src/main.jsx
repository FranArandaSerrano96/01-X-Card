import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'



//!Creamos la raiz del React 
let root=createRoot(document.getElementById("root"));

//!Creación de Componentes
//La creación de componentes la hacemos en el fichero /src/App.jsx tiene la extensión .jsx para devirle a VITE que contiene jsx y que lo tiene que traducir a javascript.

//!Reenderizar los componentes

root.render(
    //Puedo utilizar las etiquetas vacías para sustituir React.Fragment
    <>
        {/* Para reenderizar componentes que no reciben ningún parámetro*/}
        <App/>
    </>
);

//!Damos estilo  a nuestra web en /src/index.css
//!Damos estilo a nuestros componentes /src/App.css
