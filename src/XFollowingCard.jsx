
import {useState } from "react";

//!Estados Inicialización
/*
Nuestro componente ahora no necesit que el usuario le indique el estado en el que se encuentra. Pero si es conveniente que el usuario le diga el estado inicial. Para eso, declaramos una props initialIsFollowing para inicializar nuestro componente.
*/

 export function XfollowingCard({username,children,initialIsFollowing}){
    let url="https://unavatar.io/x/"+username;

    let [isFollowing,setIsFollowing]=useState(initialIsFollowing);//Utilizo la variable initialIsFollowing para inicializar el estado de mi componente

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