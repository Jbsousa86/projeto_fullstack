import styles from './SummaryCard.module.css';
import { ArrowUpRight, ArrowDownRight } from '@phosphor-icons/react';

export function SummaryCard({ title, subtitle, variant = 'default', size = 'normal' }) {
    const isGreen = variant === 'green';
    const isRed = variant === 'red';

    return (
        <div
            className={`
        ${styles.container} 
        ${isGreen ? styles.green : ''} 
        ${isRed ? styles.red : ''}
        ${size === 'small' ? styles.small : ''}
      `}
        >
            <header className={styles.header}>
                {isGreen && <ArrowUpRight size={24} className={styles.iconGreen} />}
                {isRed && <ArrowDownRight size={24} className={styles.iconRed} />}
            </header>

            <div className={styles.content}>
                <strong>{title}</strong>
                <span>{subtitle}</span>
            </div>
        </div>
    );
}
