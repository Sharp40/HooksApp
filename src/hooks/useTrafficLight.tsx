import { useEffect, useState } from "react";
import { colors, type TrafficLightColor } from "../02-useEffect/colorsWithEffect";

export const useTrafficLight = () => {
  const [countdown, setCountdown] = useState<number>(5);
  const [light, setLight] = useState<TrafficLightColor>('red');

  // Coutdown effect
  useEffect(() => {
    if (countdown === 0) return;

    const intervalId = setInterval(() => {
        setCountdown(countdown - 1);
    }, 1000);

    // Clean up
    return () => {
        clearInterval(intervalId);
    };
  }, [countdown]);

  // Change color effect
  useEffect(() => {

    
    if (countdown > 0) return;

    if (countdown === 0) {
        setCountdown(5);
        if (light === 'red') {
            setLight('green');
            return;
        }

        if (light === 'yellow') {
            setLight('red');
            return;
        }

        if (light === 'green') {
            setLight('yellow');
            return;
        }
    }

  }, [countdown, light]);
  
  return {
    // Props
    countdown,
    light,
    colors,
    // Computed
    porcentage: (countdown / 5) * 100,
    greenLight:  light == 'green'  ? colors.green  : 'bg-gray-500',
    redLight:    light == 'red'    ? colors.red    : 'bg-gray-500',
    yellowLight: light == 'yellow' ? colors.yellow : 'bg-gray-500',

    // Methods

  }
}
