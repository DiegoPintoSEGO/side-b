import styles from './AnnouncementBar.module.css';

export const AnnouncementBar = ({ text }) => {
  return (
    <div className={styles.bar}>
      <p>{text}</p>
    </div>
  );
};
