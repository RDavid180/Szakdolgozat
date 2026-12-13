import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

export default function Login() {
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [message, setMessage] = useState("")

    async function register(e) {
        e.preventDefault()
        try {
            const response = await fetch("http://localhost:3000/api/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, email, password })
            })
            const data = await response.json()

            if (response.ok) {
                setUsername("")
                setEmail("")
                setPassword("")
                navigate("/login")
            } else {
                setMessage(data.message)
            }
        } catch (error) {
            alert("Szerverhiba!")
        }
    }
    const navigate = useNavigate()
    return (
        <>
            <h1>Bejelentkezés</h1>
            {message && <p className="text-danger">{message}</p>}
            <Form onSubmit={register}>
            <Form.Group className="mb-3" controlId="formName">
                <Form.Label>Felhasználó neve</Form.Label>
                <Form.Control type="text" placeholder="Felhasználó nevét adja meg!" value={username} onChange={(e) => setUsername(e.target.value)} required/>
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Email cím</Form.Label>
                <Form.Control type="email" placeholder="Email cím" value={email} onChange={(e) => setEmail(e.target.value)} required/>
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
                <Form.Label>Jelszó</Form.Label>
                <Form.Control type="password" placeholder="Jelszó" value={password} minLength={8} onChange={(e) => setPassword(e.target.value)} required/>
            </Form.Group>
            <Button variant="primary" type="submit">
                Bejelentkezés
            </Button>
        </Form>
        </>
    )
}