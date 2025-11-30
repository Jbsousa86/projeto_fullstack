import { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../contexts/UserContext';
import { Button } from '../components/Button';
import styles from './Welcome.module.css';

export function Welcome() {
    const navigate = useNavigate();
    const { user } = useContext(UserContext);

    // Se o usuário já estiver logado, redireciona para a home
    useEffect(() => {
        if (user && user.name && user.name !== 'Guest User') {
            navigate('/home');
        }
    }, [user, navigate]);

    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <h1 className={styles.title}>Daily Diet</h1>
                <p className={styles.subtitle}>
                    Gerencie suas refeições e acompanhe sua dieta de forma simples e eficiente
                </p>

                <div className={styles.features}>
                    <div className={styles.feature}>
                        <span className={styles.featureIcon}>🍽️</span>
                        <h3>Registre suas refeições</h3>
                        <p>Adicione nome, descrição, data e hora</p>
                    </div>
                    <div className={styles.feature}>
                        <span className={styles.featureIcon}>📊</span>
                        <h3>Acompanhe métricas</h3>
                        <p>Veja seu progresso e estatísticas</p>
                    </div>
                    <div className={styles.feature}>
                        <span className={styles.featureIcon}>✅</span>
                        <h3>Marque refeições</h3>
                        <p>Dentro ou fora da dieta</p>
                    </div>
                </div>

                <div className={styles.actions}>
                    <Button
                        title="Entrar"
                        onClick={() => navigate('/login')}
                    />
                    <Button
                        title="Criar conta"
                        variant="secondary"
                        onClick={() => navigate('/register')}
                    />
                </div>
            </div>
        </div>
    );
}
