import { useState, useEffect, useDebugValue} from 'react';

export const useSawhchiarOfTheDay = () => {
    const [sawhchiarOfTheDay, setSawhchiarOfTheDay] = useState(null);
    useDebugValue(sawhchiarOfTheDay ? `${sawhchiarOfTheDay.name}` : 'Loading...');

    useEffect(() => {
        async function fetchSawhchiarOfTheDay() {
            const response = await fetch('/api/sawhchiar-of-the-day');
            const data = await response.json();
            setSawhchiarOfTheDay(data);
        }

        fetchSawhchiarOfTheDay();
    },[]); 

    return sawhchiarOfTheDay;
}