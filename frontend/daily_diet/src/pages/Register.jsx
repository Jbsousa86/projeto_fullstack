// Register.jsx – página simples para criar um usuário
import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { ArrowLeft } from '@phosphor-icons/react';
import styles from './Register.module.css';
import { api } from '../lib/api';
import { UserContext } from '../contexts/UserContext';

export function Register() {
    const navigate = useNavigate();
    const { login } = useContext(UserContext);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    function handleGoBack() {
        navigate(-1);
    }

    async function handleRegister(e) {
        e.preventDefault();
        if (!name || !email || !password) {
            alert('Preencha todos os campos!');
            return;
        }
        try {
            const response = await api.post('/users', { name, email, password });
            const { id, name: userName } = response.data;
            login(id, userName);
            navigate('/home');
        } catch (error) {
            console.error('Falha ao criar usuário', error);
            const errorMsg = error.response?.data?.error;
            if (errorMsg === 'Email already exists') {
                alert('Este e-mail já está cadastrado. Por favor, use outro e-mail.');
            } else {
                alert(`Erro ao criar usuário: ${errorMsg || error.message}`);
            }
        }
    }

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <button onClick={handleGoBack} className={styles.backButton}>
                    <ArrowLeft size={24} />
                </button>
                <h2 className={styles.title}>Criar Usuário</h2>
            </header>
            <form className={styles.form} onSubmit={handleRegister}>
                <Input label="Nome" placeholder="Ex: João Silva" value={name} onChange={e => setName(e.target.value)} />
                <Input label="E‑mail" placeholder="exemplo@dominio.com" value={email} onChange={e => setEmail(e.target.value)} />
                <Input label="Senha" type="password" placeholder="********" value={password} onChange={e => setPassword(e.target.value)} />
                <div className={styles.footer}>
                    <Button title="Cadastrar" type="submit" />
                </div>
            </form>
        </div>
    );
}
