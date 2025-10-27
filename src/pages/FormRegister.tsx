import { useEffect, useState } from "react"
import { supabase } from "../services/supabaseClient"
import { Link, useNavigate } from "react-router-dom"

export const FormRegister: React.FC = () => {

    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [validPassword, setValidPassword] = useState<boolean>(false)

    const navigate = useNavigate()

    useEffect(() => {
        setValidPassword(password.length >= 6)
    }, [password])

    const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!validPassword) return

        const { error, data } = await supabase.auth.signUp({ email, password })
        if (error) {
            console.log("Error registering:", error.message)
        }
        console.log("Registration data:", data)

        navigate("/login")

    }

    return (
        <>
            <h1>Register</h1>
            <form onSubmit={handleRegister}>
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <input type="password" placeholder="Password (min 6 characters)" value={password} onChange={(e) => setPassword(e.target.value)} />
                {!validPassword && password && <p>Password must be at least 6 characters long.</p>}

                <button type="submit">Register</button>

                <p>
                    ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
                </p>
            </form>
        </>
    )
}