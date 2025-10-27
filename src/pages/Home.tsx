import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import type { RootState } from "../redux/store"
import { supabase } from "../services/supabaseClient"

export const Home: React.FC = () => {

    const navigate = useNavigate()
    const user = useSelector((state: RootState) => state.auth.session?.user)

    const handleCloseSession = async () => {

        const { error } = await supabase.auth.signOut();
        if (error) {
            console.log("Error signing out:", error.message)
            return
        }

        navigate("/login")
    }

    return (
        <>
            <h1>Welcome {user?.email}</h1>
            <button onClick={handleCloseSession}>Log Out</button>
        </>
    )
}