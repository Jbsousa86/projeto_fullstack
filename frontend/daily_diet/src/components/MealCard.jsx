import styles from './MealCard.module.css';

export function MealCard({ meal, onClick }) {
    const time = new Date(meal.date_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    return (
        <div className={styles.container} onClick={onClick}>
            <span className={styles.time}>{time}</span>
            <div className={styles.divider} />
            <span className={styles.name}>{meal.name}</span>
            <div className={`${styles.status} ${meal.is_on_diet ? styles.green : styles.red}`} />
        </div>
    );
}
