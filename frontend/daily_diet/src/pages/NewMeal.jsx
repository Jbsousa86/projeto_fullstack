import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { ArrowLeft } from '@phosphor-icons/react';
import styles from './NewMeal.module.css';
import { useNavigate } from 'react-router-dom';
import { useState, useContext } from 'react';
import { api } from '../lib/api';
import { UserContext } from '../contexts/UserContext';

export function NewMeal() {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [isOnDiet, setIsOnDiet] = useState(null);

    const { user } = useContext(UserContext);

    // If user is not yet loaded, show a loading indicator
    if (!user) {
        return (
            <div className={styles.container}>
                <p>Carregando usuário...</p>
            </div>
        );
    }

    function handleGoBack() {
        navigate(-1);
    }

    async function handleCreateMeal(e) {
        e.preventDefault();

        if (!name || !date || !time || isOnDiet === null) {
            alert("Preencha todos os campos!");
            return;
        }

        try {
            const dateTime = new Date(`${date}T${time}`).toISOString();

            await api.post('/meals', {
                name,
                description,
                date_time: dateTime,
                is_on_diet: isOnDiet
            });

            navigate('/');
        } catch (error) {
            console.error("Failed to create meal", error);
            const errorMessage = error.response?.data?.error || error.message;
            alert(`Erro ao criar refeição: ${errorMessage}`);
        }
    }

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <button onClick={handleGoBack} className={styles.backButton}>
                    <ArrowLeft size={24} />
                </button>
                <h2 className={styles.title}>Nova refeição</h2>
            </header>

            <form className={styles.form} onSubmit={handleCreateMeal}>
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
                    <Button title="Cadastrar refeição" type="submit" />
                </div>
            </form>
        </div>
    );
}
