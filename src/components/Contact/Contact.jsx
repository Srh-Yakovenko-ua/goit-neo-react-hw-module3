import styles from "./Contact.module.css";
import { FaUser, FaPhoneAlt } from "react-icons/fa";

function Contact({ contact, onDeleteContact }) {
  return (
    <div className={styles.container}>
      <div className={styles.info}>
        <div className={styles.row}>
          <FaUser />
          <span>{contact.name}</span>
        </div>
        <div className={styles.row}>
          <FaPhoneAlt className="fas" />
          <span>{contact.number}</span>
        </div>
      </div>
      <button
        className={styles.deleteButton}
        onClick={() => onDeleteContact(contact.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default Contact;
