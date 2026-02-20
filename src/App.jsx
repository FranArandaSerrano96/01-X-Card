import { useState } from "react";
import "./App.css"
import { XfollowingCard } from "./XFollowingCard";

function App(){
  //!Estado del componente Padre
  /*
  Defino un estado
  */
  let [name,setName]=useState("Profesor")//Creo un estado para que la variable name sea "Profesor" o "Alumno"
  let [isFollow,setIsFollowing]=useState(false)//Crea un estado para que la variable isFollow sea true o false y se la pasemos al componente hijo
  //El estado del componente padre no se propaga hacia abajo a sus componentes hijos, además es una mala práctica.
  console.log("Estado de APP(Padre):"+isFollow);
  function hacerClick(){
    setName("Alumno")
    setIsFollowing(!isFollow)
  }
  
  let userNameFormated=<span>@FranAranda</span>

  return(
    <>
      <section className="OneCard">
          <XfollowingCard formatUserName={userNameFormated} isFollowing={isFollow} username="Ar53764Fran" >{name}</XfollowingCard>
      </section>
      <section className="MoreCard">
          <XfollowingCard formatUserName={userNameFormated} isFollowing={false} username="Ar53764Fran"> Francisco Aranda Serrano</XfollowingCard>
          <XfollowingCard formatUserName={userNameFormated} isFollowing username="realDonaldTrump" >Donald Trump</XfollowingCard>
          <XfollowingCard formatUserName={userNameFormated} isFollowing username="TheBigBossPutin" >Vladimir Putin</XfollowingCard>
      </section>
      <button onClick={hacerClick}>Cambiar Nombre</button>
    </>
  );
}


export default App



