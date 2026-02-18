

/*
 export function XfollowingCard({username,name,isFollowing}){
    let url="https://unavatar.io/x/"+username;
    //!Parametrizar el componente
    Vamos a crear una función para que concatene el username con @
    

    function formatUserName(username){
        return "@"+username
    }

    return(
    
    <article className="x-followCard">
    
      <header className="x-followCard-header">
        <img className="x-followCard-avatar" src={url} alt="El avatar de X" />
        <div className="x-followCard-info">
            <strong>{name}</strong>
            <span className="x-followCard-infoUsername">{formatUserName(username)}</span>
        </div>
      </header>
      <aside>
        <button className="x-followCard-button">Seguir</button>
      </aside>
    </article> 
    )
}
*/

 export function XfollowingCard({formatUserName,username,name,isFollowing}){
    let url="https://unavatar.io/x/"+username;
    //!Parametrizar el componente
    /*Ahora mi componente no está recibiendo una función, sino un elemento.
    */

    return(
    
    <article className="x-followCard">
    {/*JSX*/}
      <header className="x-followCard-header">
        <img className="x-followCard-avatar" src={url} alt="El avatar de X" />
        <div className="x-followCard-info">
            <strong>{name}</strong>
            <span className="x-followCard-infoUsername">{formatUserName}</span>
        </div>
      </header>
      <aside>
        <button className="x-followCard-button">Seguir</button>
      </aside>
    </article> 
    )
}