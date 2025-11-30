import { ArrowLeft } from '@phosphor-icons/react';
import { SummaryCard } from '../components/SummaryCard';
import styles from './Metrics.module.css';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { api } from '../lib/api';

export function Metrics() {
    const navigate = useNavigate();
    const [metrics, setMetrics] = useState(null);

    useEffect(() => {
        async function fetchMetrics() {
            try {
                const response = await api.get('/meals/metrics/overview');
                setMetrics(response.data);
            } catch (error) {
                console.error("Failed to fetch metrics", error);
            }
        }
        fetchMetrics();
    }, []);

    function handleGoBack() {
        navigate(-1);
    }

    if (!metrics) {
        return <div className={styles.container} />;
    }

    const percentage = metrics.totalMeals > 0
        ? ((metrics.totalMealsOnDiet / metrics.totalMeals) * 100).toFixed(2).replace('.', ',')
        : '0,00';

    const isPositive = metrics.totalMealsOnDiet >= metrics.totalMealsOffDiet;

    return (
        <div className={styles.container}>
            <header className={`${styles.header} ${isPositive ? styles.greenHeader : styles.redHeader}`}>
                <button onClick={handleGoBack} className={`${styles.backButton} ${isPositive ? styles.greenText : styles.redText}`}>
                    <ArrowLeft size={24} />
                </button>
                <div className={styles.headerContent}>
                    <h1>{percentage}%</h1>
                    <p>das refeições dentro da dieta</p>
                </div>
            </header>

            <div className={styles.content}>
                <h2 className={styles.title}>Estatísticas gerais</h2>

                <div className={styles.cards}>
                    <SummaryCard
                        title={metrics.bestSequence.toString()}
                        subtitle="melhor sequência de pratos dentro da dieta"
                        size="small"
                    />
                    <SummaryCard
                        title={metrics.totalMeals.toString()}
                        subtitle="refeições registradas"
                        size="small"
                    />

                    <div className={styles.row}>
                        <SummaryCard
                            title={metrics.totalMealsOnDiet.toString()}
                            subtitle="refeições dentro da dieta"
                            variant="green"
                            size="small"
                        />
                        <SummaryCard
                            title={metrics.totalMealsOffDiet.toString()}
                            subtitle="refeições fora da dieta"
                            variant="red"
                            size="small"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
