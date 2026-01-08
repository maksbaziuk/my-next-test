import Notes from '@/app/notes/page';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Notes />
      </main>
    </div>
  );
}
