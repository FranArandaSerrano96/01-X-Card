import { useState } from "react";
import "./App.css"
import { XfollowingCard } from "./XFollowingCard";

function App(){
  //!Inicilizar Estados
  /*
  Cada vez que utilizo un componente puedo decirle el estado inicial en el que quiero reenderizarlo.
  */
  
  
  let userNameFormated=<span>@FranAranda</span>

  return(
    <>
      <section className="OneCard">
          <XfollowingCard  username="Ar53764Fran" initialIsFollowing={true} >Francisco Aranda Serrano</XfollowingCard>
      </section>
      <section className="MoreCard">
          <XfollowingCard  username="Ar53764Fran" initialIsFollowing={false}> Francisco Aranda Serrano</XfollowingCard>
          <XfollowingCard  username="realDonaldTrump" initialIsFollowing>Donald Trump</XfollowingCard>
          <XfollowingCard  username="TheBigBossPutin" initialIsFollowing={false}>Vladimir Putin</XfollowingCard>
      </section>
    </>
  );
}


export default App



