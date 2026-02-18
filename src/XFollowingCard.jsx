


 export function XfollowingCard({username,name,isFollowing}){

    //!Parametrizar el componente
    /*Si nos damos cuenta, el parámetro isFollowing no se ha utilizado.
    Si un parámetro no se iniciliza o no se pasa, tiene el valor undefined no false.
    */
    //Javascript
    let url="https://unavatar.io/x/"+username;

    console.log(isFollowing)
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