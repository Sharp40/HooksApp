import { UserContext } from "@/09-useContext/context/UserContext";
import { Button } from "@/components/ui/button"
import { useContext, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router"
import { toast } from "sonner";

export const LoginPage = () => {

  const { login } = useContext(UserContext);
  const [userId, setUserId] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const result = login(+userId);

    if (!result) {
      toast.error('Usuario no encontrado');
      return;
    }

    navigate('/profile');
    
  };
  
  return (
    <div className="flex flex-col items-center min-h-screen">
        <h1 className="text-4xl font-bold">Iniciar sesión</h1>
        <hr />

        <form 
          className="flex flex-col gap-2 my-10"
          onSubmit={handleSubmit}
        >
          <input 
            type="number" 
            placeholder="ID del usuario"
            value={userId}
            onChange={event => setUserId(event.target.value)}
          />

          <Button type="submit">Login</Button>
          <Link to='/about'>
            <Button variant="ghost">Volver a la página principal</Button>
          </Link>
        </form>
    </div>
  )
}
