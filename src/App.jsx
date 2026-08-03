import { useState } from "react";

const App = () => {

  const [contacts, setContacts] = useState([]);

  return (<div>
    <h1>Contact List</h1>
    <p>Welcome to the Contact List App</p>
    <p>This is a simple contact list app built with React to help keep your loved ones contacts such as their names, phonenumber, physical address, email and occupation</p>
     <ul>
      {contacts.map((contact, index) => (
        <li key={index}>
          <div>
            <h2>{contact.name}</h2>
            <p>{contact.phone}</p>
            <p>{contact.address}</p>
            <p>{contact.email}</p>
            <p>{contact.occupation}</p>
          </div>
        </li>
      ))}
    </ul>
  </div>)
}
export default App;