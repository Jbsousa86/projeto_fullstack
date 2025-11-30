import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { ArrowLeft, PencilSimpleLine, Trash } from '@phosphor-icons/react';
import styles from './MealDetails.module.css';
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { api } from '../lib/api';

export function MealDetails() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [meal, setMeal] = useState(null);

    useEffect(() => {
        async function fetchMeal() {
            try {
                const response = await api.get(`/meals/${id}`);
                setMeal(response.data);
            } catch (error) {
                console.error("Failed to fetch meal", error);
                navigate('/');
            }
        }
        fetchMeal();
    }, [id, navigate]);

    function handleGoBack() {
        navigate(-1);
    }

    function handleEdit() {
        navigate(`/meals/${id}/edit`);
    }

    async function handleDelete() {
        if (confirm("Deseja realmente excluir esta refeição?")) {
            try {
                await api.delete(`/meals/${id}`);
                navigate('/');
            } catch (error) {
                console.error("Failed to delete meal", error);
                alert("Erro ao excluir refeição");
            }
        }
    }

    if (!meal) {
        return <div className={styles.container} />; // Or a loading spinner
    }

    const dateObj = new Date(meal.date_time);
    const dateFormatted = dateObj.toLocaleDateString();
    const timeFormatted = dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    return (
        <div className={styles.container}>
            <header className={`${styles.header} ${meal.is_on_diet ? styles.greenHeader : styles.redHeader}`}>
                <button onClick={handleGoBack} className={styles.backButton}>
                    <ArrowLeft size={24} />
                </button>
                <h2 className={styles.title}>Refeição</h2>
            </header>

            <div className={styles.content}>
                <div className={styles.info}>
                    <h3>{meal.name}</h3>
                    <p>{meal.description}</p>

                    <h3>Data e hora</h3>
                    <p>{dateFormatted} às {timeFormatted}</p>

                    <div className={styles.tag}>
                        <div className={meal.is_on_diet ? styles.greenDot : styles.redDot} />
                        <span>{meal.is_on_diet ? 'dentro da dieta' : 'fora da dieta'}</span>
                    </div>
                </div>

                <div className={styles.footer}>
                    <Button title="Editar refeição" icon={PencilSimpleLine} onClick={handleEdit} />
                    <Button title="Excluir refeição" icon={Trash} variant="secondary" onClick={handleDelete} />
                </div>
            </div>
        </div>
    );
}
