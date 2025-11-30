import { Header } from '../components/Header';
import { SummaryCard } from '../components/SummaryCard';
import { Button } from '../components/Button';
import { MealCard } from '../components/MealCard';
import { Plus } from '@phosphor-icons/react';
import styles from './Home.module.css';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState, useContext } from 'react';
import { api } from '../lib/api';
import { UserContext } from '../contexts/UserContext';

export function Home() {
    const navigate = useNavigate();
    const { user } = useContext(UserContext);
    const [meals, setMeals] = useState([]);
    const [metrics, setMetrics] = useState({ totalMeals: 0, totalMealsOnDiet: 0, totalMealsOffDiet: 0, bestSequence: 0 });

    useEffect(() => {
        if (user) {
            fetchData();
        }
    }, [user]);

    async function fetchData() {
        try {
            const [mealsResponse, metricsResponse] = await Promise.all([
                api.get('/meals'),
                api.get('/meals/metrics/overview')
            ]);

            setMeals(mealsResponse.data);
            setMetrics(metricsResponse.data);
        } catch (error) {
            console.error("Failed to fetch data", error);
        }
    }

    function handleNewMeal() {
        navigate('/new');
    }

    function handleOpenMetrics() {
        navigate('/metrics');
    }

    const percentage = metrics.totalMeals > 0
        ? ((metrics.totalMealsOnDiet / metrics.totalMeals) * 100).toFixed(2).replace('.', ',')
        : '0,00';

    return (
        <div className={styles.container}>
            <Header />

            <div onClick={handleOpenMetrics} style={{ cursor: 'pointer' }}>
                <SummaryCard
                    title={`${percentage}%`}
                    subtitle="das refeições dentro da dieta"
                    variant={metrics.totalMealsOnDiet >= metrics.totalMealsOffDiet ? "green" : "red"}
                />
            </div>

            <div className={styles.newMealContainer}>
                <span>Refeições</span>
                <Button title="Nova refeição" icon={Plus} onClick={handleNewMeal} />
            </div>

            <div className={styles.mealsList}>
                {meals.map(meal => (
                    <MealCard
                        key={meal.id}
                        meal={meal}
                        onClick={() => navigate(`/meals/${meal.id}`)}
                    />
                ))}
            </div>
        </div>
    );
}
