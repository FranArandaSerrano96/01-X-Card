import { useState } from "react";
import "./App.css"
import { XfollowingCard } from "./XFollowingCard";

function App(){
  //!Componente Finalizado
  /*
  Vamos a simular que hacemos una petición a una API con fetch o con axios.get()...nos devuelve un array de objetos. Lo que tendríamos que hacer es reenderizar esos objetos.
  */

  //Creamos un array de objetos
  let usuarios=[
    {
      userName:"Ar53764Fran",
      name:"Francisco Aranda Serrano",
      isFollow:true
    },
    {
      userName:"realDonaldTrump",
      name:"Donald Trump",
      isFollow:false
    },
    {
      userName:"TheBigBossPutin",
      name:"Vladimir Putin",
      isFollow:true
    }
  ]
  
  //Ahora quiero reenderizar estos objetos con mi componentes XFollowingCard. Para ello, utilizamos javascript. Se suele utilizar el método map.Tenemos que conseguir que el vector de objetos Usuario se convierta en un vector de componentes XFollowingCard con la información de los usarios.

  /*Ejemplo de map

  let numeros=[1,2,6,3,8]

  let numerosDuplicados=numeros.map(
    function(numero){
      return numero*2
    }
  )
  console.log(numeros)
  console.log(numerosDuplicados)
  */

  

  return(
    <>
      <section className="MoreCard">
         {
          /* Esto se puede hacer aún más eficiente
          usuarios.map(
            usuario=>{
              return(
                <XfollowingCard initialIsFollowing={usuario.isFollow}username={usuario.userName}>{usuario.name}</XfollowingCard>
              )
            }
          )
         }*/

          usuarios.map(
            ({userName,name,isFollow})=>{
              return(
                <XfollowingCard initialIsFollowing={isFollow} username={userName}>{name}</XfollowingCard>
              )
            }
          )
         }
      </section>
    </>
  );
}


export default App



