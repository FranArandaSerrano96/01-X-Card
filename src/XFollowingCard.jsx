
import {useState } from "react";

//!Estados
/*
  El estado es similar a cuendo entramos en clase, puede estar la luz encendida o apagada en función de como esté la luz, la clase tiene una apariencia u otra. Este concepto es igual con los componentes y nos ayudan a que tengan vida.

  Vamos hacer que si pongo el ratón encima del botón cambie la estética en función de si lo estoy siguiendo o no.
*/


 export function XfollowingCard({username,children}){
    let url="https://unavatar.io/x/"+username;

    /*Vamos a quitar la prop isFollowing, porque el objetivo es que sea el propio componente el que determine el estado en el que se encuentra y no el usuario.Para lograrlo tenemos que imporat una utilidad en React, estas utilidades se llaman Hooks. Son funcionaliadad extra que le podemos dar a nuestros componentes:
        -Estados
        -Ciclos de vida
        -Contexto
    Libreria para estados useState
    */
  /*
  Creamos el estado de nuestro componente
  let estado=useState(false);//Al metodo le teenmos que pasar un parámetro qu ele indica el estado inicial del componente, es decir, nuestra clase esta con la luz apaga o con la luz encendida.Este método devuelve un array de 2 posiciones:
    -1ºPosición: Nos devuelve el valor del estado. Es decir, nos permite saber si está con la luz encendida o apagada.
    -2ºPosición: Es una función ya definida que nos permite cambiar el valor del estado, es decir, el interruptor.
      let isFollowing=estado[0];
      let setIsFollowing=estado[1];
    Para ahorrar código se hace de la siguiente forma

  */

    let [isFollowing,setIsFollowing]=useState(true);

    console.log(isFollowing);
    let texto=isFollowing ? "Siguiendo":"Seguir";

    function hacerClick(){
      setIsFollowing(!isFollowing);
      /*function setIsFollowing(valor){
        isFollowing=valor
      }
      */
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