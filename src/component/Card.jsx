import React from "react";
import Avater from "./Avater";
import Detail from "./Detail";



const Card = (props) => {
    return (
        <div className="card">
            <div className="top">
                <p>{props.id}</p>
                <h2 className="name">{props.name}</h2>
                <Avater imgURL={props.imgURL} />
            </div>
            <div className="bottom">                
                <Detail detailInfo={props.phone}  />
                <Detail detailInfo={props.email}  />
            </div>
        </div>
    )
}

export default Card;