
const Sawhchiar = (props) => {
    return(
        <div className="sawhchiar"> 
            <h2>{props.name}</h2>
            <p>{props.desc}</p>
            <img src={props.image ? props.image : "https://picsum.photos/200"} alt={props.name} />
        </div>
    )
}

export default Sawhchiar;