import { use, type Usable } from "react";
import { type User } from "./api/get-user.action";

// Usable puede ser un contexto o una promesa por resolver
//const userPromise = getUserAction(1);

interface Props {
  getUser: Usable<User>
}

export const ClientInformation = ({  getUser }: Props) => {
  const user = use(getUser)
  //const user = use(userPromise);

  return (
    <div className="bg-gradient flex flex-col gap-4">
        <h2 className="text-4xl font-thin text-white">{user.name} - #{user.role}</h2>
        
        <p className="text-white text-2xl">{user.location}</p>
        <p className="text-white text-xl">{user.role}</p>
    </div>
  )
}
