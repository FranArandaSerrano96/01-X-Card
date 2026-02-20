
import {useState } from "react";

//!Componente Finalizado


 export function XfollowingCard({username,children,initialIsFollowing}){
    let url="https://unavatar.io/x/"+username;

    let [isFollowing,setIsFollowing]=useState(initialIsFollowing);//Utilizo la variable initialIsFollowing para inicializar el estado de mi componente

    let texto=isFollowing ? "Siguiendo":"Seguir";
    
    function hacerClick(){
      setIsFollowing(!isFollowing);
    }
    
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