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
        <>
         <form onSubmit={handleLogin}>
                    <label htmlFor="username">Username</label>
                    <input id="username" name="username" type="text" placeholder="Indtast brugernavn" value={username} onChange={(event) => setUsername(event.target.value)}/>
                    

                    <label htmlFor="password">Password</label>
                    <input id="password" name="password" type="password" placeholder="Indtast password" value={password} onChange={(event) => setPassword(event.target.value)}/>
                    <p>{error}</p>
                    <button type="submit">Log ind</button>
                </form>
        </>

    );
};

export default Login;