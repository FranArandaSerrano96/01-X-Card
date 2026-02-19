
//!Estados
/*
  El estado es similar a cuendo entramos en clase, puede estar la luz encendida o apagada en función de como esté la luz, la clase tiene una apariencia u otra. Este concepto es igual con los componentes y nos ayudan a que tengan vida.

  Vamos hacer que si pongo el ratón encima del botón cambie la estética en función de si lo estoy siguiendo o no.
*/


 export function XfollowingCard({username,children,isFollowing}){
    let url="https://unavatar.io/x/"+username;

    let texto=isFollowing ? "Siguiendo":"Seguir";//Es una ternaria, si isFollowing es true, el texto="Siguiendo" si es false texto="seguir"
    /*
    if(isFollowing){
      texto="Siguiendo"
    }else{
      texto="Seguir"
    }
    */
   let buttonClassName=isFollowing ? "x-followCard-button is-following":"x-followCard-button"
    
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
        <button className={buttonClassName}>{texto}</button>
      </aside>
    </article> 
    )
}