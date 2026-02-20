
import {useState } from "react";

//!Estados
/*
  El estado es similar a cuendo entramos en clase, puede estar la luz encendida o apagada en función de como esté la luz, la clase tiene una apariencia u otra. Este concepto es igual con los componentes y nos ayudan a que tengan vida.

  Vamos hacer que si pongo el ratón encima del botón cambie la estética en función de si lo estoy siguiendo o no.
*/

//!Reenderizado
/*
Si nos damos cuenta cada vez que cambia de estado un componente, se reenderiza de nuevo, todo el html?no, solamente el elemento que haya cambiado con respecto al estado inicial.Cómo lo hace? React hace una foto inicial de todo el DOM que reenderiza al inicio y luego solamente se centra en los elementos que cambian. Ventajas? Mayor velocidad y menor carga en nuestro sitio web.React viene de Reaccionar, cada vez que un componente cambia de estado se renderiza de nuevo
*/


 export function XfollowingCard({username,children}){
    let url="https://unavatar.io/x/"+username;

    let [isFollowing,setIsFollowing]=useState(false);

    let texto=isFollowing ? "Siguiendo":"Seguir";
    
    function hacerClick(){
      setIsFollowing(!isFollowing);
    }
  
    console.log("Estado de XFollowing(Hijo):"+isFollowing);

   let buttonClassName=isFollowing ? "x-followCard-button is-following":"x-followCard-button"
    
    return(
    
    <article className="x-followCard">
    {/*JSX*/}
      <header className="x-followCard-header">
        <img className="x-followCard-avatar" src={url} alt="El avatar de X" />
        <div className="x-followCard-info">
            <strong>{children}</strong>
            <span className="x-followCard-infoUsername">@{username}</span>
        </div>
      </header>
      <aside>
        <button className={buttonClassName} onClick={hacerClick}>{texto}</button>
      </aside>
    </article> 
    )
}