export interface User {
    id: number;
    name: string;
    location: string;
    role: string;
}

export const getUserAction = async (id: number) => {
    console.log('Función llamada');
    
    await new Promise(res => setTimeout(res, 200));

    console.log('Función resolvió');
    
    return {
        id: id,
        name: 'Ferchos',
        location: 'Otta, Canada',
        role: 'Software Engineer'
    }
};