
import "./App.css"

function App(){
  //!Dar estilo a los componentes
  /*
  Estilo en linea
  <article style="display:flex"></article> Esto es erroneo
  Para poder hacerlo, el estilo ha que introducirlo como un objeto. Y las propiedades nombrarlas como camelCase, sino no funciona.

  <article style={{display:flex}}></article>
  Esta forma, no es la correcta e hacerlo ni la más cómoda. A veces si que es util. 

  Para hacerlo correctamente, mos creamos App.css donde le vamos a dar estilo a nuestro componente.
  Para los estilos de componentes se pueden utilizar otras tecnologías como css module, tailwind...
  */

  /*
  Para identificar a los elementos del html o podemos hacer con:
    -id: no es recomendable porqque nuestro objetivo es que nuestro componente sea reutilizable. El id no se puede repetir.
    -class: No es válido, ya que cuando se traduce jsx lo hace a javascript y la palabra class est´reservada.
    -className: Forma correcta. Puedes utilizar la nomenclatura que quieras.
  */

  return(

    <article className="x-followCard">
      <header className="x-followCard-header">
        <img className="x-followCard-avatar" src="https://unavatar.io/x/ar53764fran" alt="El avatar de X" />
        <div className="x-followCard-info">
            <strong>Francisco José Aranda Serrano</strong>
            <span className="x-followCard-infoUsername">@ar53764fran</span>
        </div>
      </header>
      <aside>
        <button className="x-followCard-button">Seguir</button>
      </aside>
    </article>

  );
}


export default App



