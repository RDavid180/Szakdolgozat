import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

export default function Register()
{
    const [vezeteknev, setVezeteknev] = useState("")
    const [keresztnev, setKeresztnev] = useState("")
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [phone_number, setPhone_Number] = useState("")
    const [message, setMessage] = useState("")

    const navigate = useNavigate()

    async function login(e){
        e.preventDefault()
        try {
            const response = await fetch("http://localhost:3000/api/register",{
               method:"POST",
               headers: { "Content-Type" : "application/json"},
               body: JSON.stringify({vezeteknev, keresztnev, username, email, password, phone_number}) 
            })

            const data = await response.json()

            if(response.ok){
                localStorage.setItem("token", data.token),
                localStorage.setItem("user", JSON.stringify(data.user))

                setUserLogin(data.user)
                if(data.user.role === 1){
                    navigate("/adminHome")
                }else{
                    navigate("/profile")
                }
            }else{setMessage(data.message)}
        } catch (error) {
            alert("Szerverhiba!")
        }
    }
    return (
        <>
            <h1>Regisztráció</h1>
            {message && <p className="text-danger">{message}</p>}
            <Form onSubmit={login}>
                
            <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Vezetékneve</Form.Label>
                <Form.Control type="text" placeholder="Írja ide a vezetéknevét!" value={vezeteknev} onChange={(e) => setVezeteknev(e.target.value)} required/>
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Keresztneve</Form.Label>
                <Form.Control type="text" placeholder="Írja ide a keresztnevét!" value={keresztnev} onChange={(e) => setKeresztnev(e.target.value)} required/>
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Felhasználó neve</Form.Label>
                <Form.Control type="text" placeholder="írja ide a felhasználó nevét" value={username} onChange={(e) => setUsername(e.target.value)} required/>
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Email cím</Form.Label>
                <Form.Control type="email" placeholder="Email cím" value={email} onChange={(e) => setEmail(e.target.value)} required/>
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
                <Form.Label>Jelszó</Form.Label>
                <Form.Control type="password" placeholder="Jelszó" value={password} onChange={(e) => setPassword(e.target.value)} required/>
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Telefonszám</Form.Label>
                <Form.Control type="number" placeholder="Írja ide a telefonszámát!" value={phone_number} onChange={(e) => setPhone_Number(e.target.value)} required/>
            </Form.Group>

            <Button variant="primary" type="submit">
                Regisztráció
            </Button>
        </Form>
        </>
    )
}