import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { ArrowLeft } from '@phosphor-icons/react';
import styles from './EditMeal.module.css';
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { api } from '../lib/api';

export function EditMeal() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [isOnDiet, setIsOnDiet] = useState(null);

    useEffect(() => {
        async function fetchMeal() {
            try {
                const response = await api.get(`/meals/${id}`);
                const meal = response.data;

                setName(meal.name);
                setDescription(meal.description || '');

                const dateObj = new Date(meal.date_time);
                setDate(dateObj.toISOString().split('T')[0]);
                setTime(dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

                setIsOnDiet(meal.is_on_diet);
            } catch (error) {
                console.error("Failed to fetch meal", error);
            }
        }
        fetchMeal();
    }, [id]);

    function handleGoBack() {
        navigate(-1);
    }

    async function handleUpdateMeal(e) {
        e.preventDefault();

        if (!name || !date || !time || isOnDiet === null) {
            alert("Preencha todos os campos!");
            return;
        }

        try {
            const dateTime = new Date(`${date}T${time}`).toISOString();

            await api.put(`/meals/${id}`, {
                name,
                description,
                date_time: dateTime,
                is_on_diet: isOnDiet
            });

            navigate('/');
        } catch (error) {
            console.error("Failed to update meal", error);
            alert("Erro ao atualizar refeição");
        }
    }

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <button onClick={handleGoBack} className={styles.backButton}>
                    <ArrowLeft size={24} />
                </button>
                <h2 className={styles.title}>Editar refeição</h2>
            </header>

            <form className={styles.form} onSubmit={handleUpdateMeal}>
                <Input
                    label="Nome"
                    placeholder="Ex: Sanduíche"
                    value={name}
                    onChange={e => setName(e.target.value)}
                />
                <Input
                    label="Descrição"
                    placeholder="Ex: Sanduíche de pão integral com atum e salada"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                />

                <div className={styles.row}>
                    <Input
                        label="Data"
                        type="date"
                        value={date}
                        onChange={e => setDate(e.target.value)}
                    />
                    <Input
                        label="Hora"
                        type="time"
                        value={time}
                        onChange={e => setTime(e.target.value)}
                    />
                </div>

                <div className={styles.dietSection}>
                    <label>Está dentro da dieta?</label>
                    <div className={styles.dietButtons}>
                        <button
                            type="button"
                            className={`${styles.dietButton} ${isOnDiet === true ? styles.activeGreen : ''}`}
                            onClick={() => setIsOnDiet(true)}
                        >
                            <div className={styles.greenDot} />
                            Sim
                        </button>
                        <button
                            type="button"
                            className={`${styles.dietButton} ${isOnDiet === false ? styles.activeRed : ''}`}
                            onClick={() => setIsOnDiet(false)}
                        >
                            <div className={styles.redDot} />
                            Não
                        </button>
                    </div>
                </div>

                <div className={styles.footer}>
                    <Button title="Salvar alterações" type="submit" />
                </div>
            </form>
        </div>
    );
}
