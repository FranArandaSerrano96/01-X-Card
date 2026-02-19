
//!Características de las Props
/*
  -Son inmutableso deben de ser inmutables. Ejm: username="@"+username;Si lo necesito me declaro una nueva variable.
  Si recibo un vector de tamaño 4 y le añado un elemnto con push, estaría mal.
*/
//!Props de tipo children
/*
Se le llama children al elemento envuelto en otro.Ejm: El texto del buttom es el children del buttom. A su vez, buttum es el children de aside. Esto o podemos hacer a nivel de componentes. Para ello se utiliza el parámetro children. Vamos a posarle a nuestro componente el name mendiante children
*/

 export function XfollowingCard({username,children,isFollowing}){
    let url="https://unavatar.io/x/"+username;
    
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
        <button className="x-followCard-button">Seguir</button>
      </aside>
    </article> 
    )
}