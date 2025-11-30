import styles from './Input.module.css';

export function Input({ label, ...props }) {
    return (
        <div className={styles.container}>
            <label className={styles.label}>{label}</label>
            <input className={styles.input} {...props} />
        </div>
    );
}
