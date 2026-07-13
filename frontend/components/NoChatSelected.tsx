import styles from "./NoChatSelected.module.css";
export default function NoChatSelected() {
  return (
    <div className={styles.wrap}>
      <div className={styles.mark}>◆</div>
      <h2 className={styles.title}>TalkHub</h2>
      <p className={styles.sub}>
        Select a conversation from the sidebar
        <br />
        or search for a person to start chatting.
      </p>
      <div className={styles.tips}>
        <div className={styles.tip}>
          <span className={styles.tipTag}>GRP</span> Create a group with the
          button up top
        </div>
        <div className={styles.tip}>
          <span className={styles.tipTag}>⌕</span> Find people in the People
          tab
        </div>
        <div className={styles.tip}>
          <span className={styles.tipTag}>●</span> Messages arrive in real
          time
        </div>
      </div>
    </div>
  );
}