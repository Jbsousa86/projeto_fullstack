import styles from './Header.module.css';
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../contexts/UserContext';

export function Header() {
    const { user, logout } = useContext(UserContext);
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate('/');
    }

    return (
        <header className={styles.header}>
            <div className={styles.logoContainer}>
                <span style={{ fontWeight: 'bold', fontSize: '1.5rem' }}>Daily Diet</span>
            </div>
            <div className={styles.userContainer}>
                {user?.name && (
                    <>
                        <span className={styles.userName}>Olá, {user.name}</span>
                        <button className={styles.logoutButton} onClick={handleLogout}>
                            Sair
                        </button>
                    </>
                )}
            </div>
        </header>
    );
}
