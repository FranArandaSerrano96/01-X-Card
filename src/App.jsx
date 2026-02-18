
import "./App.css"
import { XfollowingCard } from "./XFollowingCard";

function App(){
  //!Componente Reutilizable
  /*
  Defino un elemento que le voy a enviar a mi componente
  */
  let userNameFormated=<span>@FranAranda</span>

  return(
    <>
      <section className="OneCard">
          <XfollowingCard formatUserName={userNameFormated} isFollowing username="Ar53764Fran" name="Francisco Aranda Serrano"></XfollowingCard>
      </section>
      <section className="MoreCard">
          <XfollowingCard formatUserName={userNameFormated} isFollowing={false} username="Ar53764Fran" name="Francisco Aranda Serrano"></XfollowingCard>"
          <XfollowingCard formatUserName={userNameFormated} isFollowing username="realDonaldTrump" name="Donald Trump"></XfollowingCard>
          <XfollowingCard formatUserName={userNameFormated} isFollowing username="TheBigBossPutin" name="Vladimir Putin"></XfollowingCard>
      </section>
      
    </>
  );
}


export default App



