import styles from "./ContactList.module.css";
import Contact from "../Contact/Contact";

function ContactList({ contacts, onDeleteContact }) {
  return (
    <div className={styles.container}>
      <h2>Contacts</h2>

      {contacts.length === 0 ? (
        <p className={styles.emptyMessage}>No contacts found.</p>
      ) : (
        contacts.map((c) => <Contact key={c.id} contact={c} onDeleteContact={onDeleteContact} />)
      )}
    </div>
  );
}

export default ContactList;
