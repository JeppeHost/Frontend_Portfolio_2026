import styles from "./Login.module.css";
import { useState } from "react";
import { API_BASE } from "../api";

function Login({ onLogin }){

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    async function handleLogin(event){
        event.preventDefault();
        setError('');

        const loginData = {
            username: username,
            password: password
        };

        try {

        

        const response = await fetch(`${API_BASE}/auth/login`, {method:"POST", headers: {'Content-Type': 'application/json'}, body: JSON.stringify(loginData)});
        console.log(response.status);

        if(response.status === 401){
            setError("Login mislykkedes. Forkert brugernavn eller adgangskode.");
            return;
        }

        if(!response.ok){
            setError("Der opstod en fejl ved login. Prøv igen senere.");
            return;
        }

        const data = await response.json();
        onLogin(data.token);

        } catch (error) {
            setError("Kunne ikke kontakte serveren. Prøv igen senere.");
            return;
        }
    }

    

    return (
        <form className={styles.form} onSubmit={handleLogin}>
            <h2>Log ind</h2>

            <div className={styles.field}>
                <label htmlFor="username">Brugernavn</label>
                <input id="username" name="username" type="text" autoComplete="username"
                    value={username} onChange={(event) => setUsername(event.target.value)} />
            </div>

            <div className={styles.field}>
                <label htmlFor="password">Adgangskode</label>
                <input id="password" name="password" type="password" autoComplete="current-password"
                    value={password} onChange={(event) => setPassword(event.target.value)} />
            </div>

            {error && <p role="alert">{error}</p>}
            <button type="submit">Log ind</button>
        </form>
    );
};

export default Login;