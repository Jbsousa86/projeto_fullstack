import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import styles from './Login.module.css';
import { api } from '../lib/api';
import { UserContext } from '../contexts/UserContext';

export function Login() {
    const navigate = useNavigate();
    const { login } = useContext(UserContext);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    async function handleLogin(e) {
        e.preventDefault();
        if (!email || !password) {
            alert('Preencha todos os campos!');
            return;
        }
        try {
            const response = await api.post('/users/session', { email, password });
            const { id, name } = response.data;
            login(id, name);
            navigate('/home');
        } catch (error) {
            console.error('Falha ao fazer login', error);
            const errorMsg = error.response?.data?.error;
            if (errorMsg === 'Invalid credentials') {
                alert('E-mail ou senha incorretos.');
            } else {
                alert(`Erro ao fazer login: ${errorMsg || error.message}`);
            }
        }
    }

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h1 className={styles.title}>Daily Diet</h1>
                <p className={styles.subtitle}>Faça login para continuar</p>

                <form className={styles.form} onSubmit={handleLogin}>
                    <Input
                        label="E-mail"
                        type="email"
                        placeholder="seu@email.com"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />
                    <Input
                        label="Senha"
                        type="password"
                        placeholder="********"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />

                    <Button title="Entrar" type="submit" />
                </form>

                <div className={styles.footer}>
                    <p>Não tem uma conta?</p>
                    <button
                        className={styles.linkButton}
                        onClick={() => navigate('/register')}
                    >
                        Criar conta
                    </button>
                </div>
            </div>
        </div>
    );
}
