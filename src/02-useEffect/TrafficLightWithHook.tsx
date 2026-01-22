import { useTrafficLight } from "../hooks/useTrafficLight";

export const TrafficLightWithHook = () => {

  const { 
    countdown, 
    porcentage,
    greenLight,
    redLight,
    yellowLight
  } = useTrafficLight();
  
 
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 flex items-center justify-center p-4">
      <div className="flex flex-col items-center space-y-8">

        <h1 className="text-white text-3xl font-thin">Semáforo con useEffect</h1>
        <h2 className="text-white text-xl">Countdown: {countdown}</h2>
        {/* Barra de progreso */}
        <div className="w-64 bg-gray-700 rounded-full h-2">
          {/* Poner de color la barra y progreso*/}
          <div
            className="bg-blue-500 h-2 rounded-full transition-all duration-1000 ease-linear"
            style={{ width: `${porcentage}%`}}
          >

          </div>
        </div>

        <div className={`w-32 h-32 ${redLight} rounded-full`}></div>
        <div className={`w-32 h-32 ${yellowLight} rounded-full`}></div>
        <div className={`w-32 h-32 ${greenLight} rounded-full`}></div>
      </div>
    </div>
  );
};