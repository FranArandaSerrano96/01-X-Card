


 export function XfollowingCard({username,name,isFollowing}){

    //!Parametrizar el componente
    //Los parámetros se pasan como un objeto.

    //Javascript
    let url="https://unavatar.io/x/"+username;

    return(
    
    <article className="x-followCard">
    {/*JSX*/}
      <header className="x-followCard-header">
        <img className="x-followCard-avatar" src={url} alt="El avatar de X" />
        <div className="x-followCard-info">
            <strong>{name}</strong>
            <span className="x-followCard-infoUsername">@{username}</span>
        </div>
      </header>
      <aside>
        <button className="x-followCard-button">Seguir</button>
      </aside>
    </article> 
    )
}