
import "./App.css"
import { XfollowingCard } from "./XFollowingCard";

function App(){
  //!Componente Reutilizable
  /*
  Defino mi función fuera del componente
  */
  function formateo(username){
        return "@"+username
  }

  return(
    <>
      <section className="OneCard">
          <XfollowingCard formatUserName={formateo} isFollowing username="Ar53764Fran" name="Francisco Aranda Serrano"></XfollowingCard>
      </section>
      <section className="MoreCard">
          <XfollowingCard formatUserName={formateo} isFollowing={false} username="Ar53764Fran" name="Francisco Aranda Serrano"></XfollowingCard>
          <XfollowingCard formatUserName={formateo} isFollowing username="realDonaldTrump" name="Donald Trump"></XfollowingCard>
          <XfollowingCard formatUserName={formateo} isFollowing username="TheBigBossPutin" name="Vladimir Putin"></XfollowingCard>
      </section>
      
    </>
  );
}


export default App



