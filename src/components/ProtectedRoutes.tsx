import { useSelector } from "react-redux"
import type { RootState } from "../redux/store"
import { Navigate } from "react-router-dom"

export const ProtectedRoutes: React.FC<{children: React.ReactNode}> = ({ children }) => {

    const session = useSelector((state: RootState) => state.auth.session)
    const isLoading = useSelector((state: RootState) => state.auth.isLoading)

    console.log("Session:", session)
    console.log("Loading:", isLoading)

    if(isLoading) return <div>Loading...</div>
    if(!session?.user) return <Navigate to="/login" replace />

    return children
}