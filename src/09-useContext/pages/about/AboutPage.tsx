import { UserContext } from "@/09-useContext/context/UserContext"
import { Button } from "@/components/ui/button";
import { useContext } from "react"
import { Link } from "react-router"

export const AboutPage = () => {

  const { isAuthenticated, logout } = useContext(UserContext);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-4xl font-bold">Página sobre mi</h1>
        <hr/>

        <div className="flex flex-col gap-2">
            {/* <a href="/profile">Perfil</a> Esto recarga la pagina , mejor usar Link*/} 
            <Link to="/profile" className="hover:text-blue-500 underline text-2xl">
                Perfil
            </Link>
            {
                isAuthenticated ? (
                    <Button variant='destructive' className="mt-4" onClick={logout}>
                        Salir
                    </Button>
                ) : (
                <Link to="/login" className="hover:text-blue-500 underline text-2xl">
                    Iniciar sesión
                </Link>
                )
            }
            
        </div>
    </div>
  )
}
