import styles from './Button.module.css';

export function Button({ title, icon: Icon, variant = 'primary', ...props }) {
    return (
        <button
            className={`${styles.container} ${variant === 'secondary' ? styles.secondary : styles.primary}`}
            {...props}
        >
            {Icon && <Icon size={18} />}
            {title}
        </button>
    );
}
