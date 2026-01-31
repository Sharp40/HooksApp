import { useCallback, useState } from "react"
import { MyTitle } from "./ui/MyTitle"
import { MySubtitle } from "./ui/MySubtitle";


// Tip: si se pone la funcion llamar a la API afuera del componente ya no es necesario usar
// useCallback
export const MemoHook = () => {

  const [title, setTitle] = useState('Hola');
  const [subtitle, setSubTitle] = useState('Mundo');

  // Sin argumento
//   const handleMyApiCall = useCallback(() => {
//     console.log('Llamar a la api');     
//   }, []);

// con argumentos
  const handleMyApiCall = useCallback(() => {
    console.log('Llamar a la api - ', subtitle);     
  }, [subtitle]);

  return (
    <div className="bg-gradient flex flex-col gap-4">
        <h1 className="text-2xl font-thin text-while">Memo App</h1>

        <MyTitle title={title} />
        <MySubtitle subtitle={subtitle}  callMyAPi={handleMyApiCall}/> 


        <button 
            className="bg-blue-500 text-while px-4 py-2 rounded-md cursor pointer"
            onClick={() => setTitle('Hello' + new Date().getTime())}
        >
            Cambiar titulo
        </button>

        <button 
            className="bg-blue-500 text-while px-4 py-2 rounded-md cursor pointer"
            // onClick={() => setSubTitle('World' + + new Date().getTime())}
            onClick={() => setSubTitle('World')}
        >
            Cambiar subtitulo
        </button>

    </div>
  )
}
