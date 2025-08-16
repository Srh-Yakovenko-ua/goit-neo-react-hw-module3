import styles from "./App.module.css";
import ContactForm from "../ContactForm/ContactForm";
import SearchBox from "../SearchBox/SearchBox";
import ContactList from "../ContactList/ContactList";
import initialContacts from "../../data.json";
import { nanoid } from "nanoid";
import { useState } from "react";
import useLocalStorage from "../../hooks/useLocalStorage";

function App() {
  const [contacts, setContacts] = useLocalStorage("contacts", initialContacts);

  const [searchTerm, setSearchTerm] = useState("");
  const updateSearchTerm = (term) => setSearchTerm(term.toLowerCase());

  const addContact = (newContact) => {
    newContact.id = nanoid();
    setContacts([newContact, ...contacts]);
  };

  const deleteContact = (id) => {
    const contact = contacts.find((x) => x.id === id);
    const confirmed = window.confirm(`Delete contact "${contact.name}"?`);
    if (!confirmed) return;

    setContacts(contacts.filter((x) => x.id !== id));
  };

  const filteredContacts = searchTerm
    ? contacts.filter((x) => x.name.toLowerCase().indexOf(searchTerm) !== -1)
    : contacts;

  return (
    <div className={styles.container}>
      <h1>Phonebook</h1>
      <ContactForm onAddContact={addContact} />
      <SearchBox onSearchTermChange={updateSearchTerm} />
      <ContactList
        contacts={filteredContacts}
        onDeleteContact={deleteContact}
      />
    </div>
  );
}

export default App;
