import React from "react";
import Card from "./Card";
import contact from "../contacts";
import Avater from "./Avater";

const createCard = (contacts) => {
   return (<Card 
        id={contacts.id}
        key={contacts.id}
        name={contacts.name}
        imgURL={contacts.imgURL}
        phone={contacts.phone}
        email={contacts.email}
    
    />);
}
const App = () => {
    console.log(contact);
    return (
        <div>
            <h1 className="heading">Hello Mr Clinton</h1>
            <Avater imgURL={contact[0].imgURL} />
            { contact.map(createCard) }                    
            
        </div>
    )
}

export default App;