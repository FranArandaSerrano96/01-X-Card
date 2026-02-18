
import "./App.css"
import { XfollowingCard } from "./XFollowingCard";

function App(){
  //!Componente Reutilizable
  /*
  Cuando el parámetro es booleano ,simplemente mencionándolo coge el valor True, si quiero que valga false no tengo que asignar.
  */
  return(
    <>
      <section className="OneCard">
          <XfollowingCard isFollowing username="Ar53764Fran" name="Francisco Aranda Serrano"></XfollowingCard>
      </section>
      <section className="MoreCard">
          <XfollowingCard isFollowing={false} username="Ar53764Fran" name="Francisco Aranda Serrano"></XfollowingCard>
          <XfollowingCard isFollowing username="realDonaldTrump" name="Donald Trump"></XfollowingCard>
          <XfollowingCard isFollowing username="TheBigBossPutin" name="Vladimir Putin"></XfollowingCard>
      </section>
      
    </>
  );
}


export default App



