
import "./App.css"
import { XfollowingCard } from "./XFollowingCard";

function App(){
  //!Componente Reutilizable
  /*
  El componente que hemos definido, lo hemos nombrado como App, para hacerlo correctamente, deberiamos de asociarle un nombre afín a su objetivo, XFollowingCard.jsx e importarlo en  nuestro App.jsx.

  Un componente JSX debe de devolver un solo elemento Raiz.
    <XfollowingCard></XfollowingCard>
    <XfollowingCard></XfollowingCard>
    <XfollowingCard></XfollowingCard>
  Esto daría error.
  Para solucionarlo lo tengo que meter dentro de un contenedor, div, React.Fragment o lo más utilizado <></>

  Ahora si funciona, pero me doy cuenta que que si quiero personalizar mi componente igual que en las funciones tengo que parametrizarlas, de esta forma, me permite reutilizar los componentes.

  Vamos a parametrizar mi XFollowingCard.jsx

  Me doy cuenta de que cuando hay varios componentes juntos necesitan un padding, el problema es que si edito el estilo de mi componente App.css, puede haber ocasiones que un componente en solitario no lo necesite, para solucionar esto, los componentes se meten en otros contenedores, y se les da estilo a esos contenedores.

  Esos contenedores los estilizo en el index.css
  */


  return(
    <>
      <section className="OneCard">
          <XfollowingCard username="Ar53764Fran" name="Francisco Aranda Serrano"></XfollowingCard>
      </section>
      <section className="MoreCard">
          <XfollowingCard username="Ar53764Fran" name="Francisco Aranda Serrano"></XfollowingCard>
          <XfollowingCard username="realDonaldTrump" name="Donald Trump"></XfollowingCard>
          <XfollowingCard username="TheBigBossPutin" name="Vladimir Putin"></XfollowingCard>
      </section>
      
    </>
  );
}


export default App



