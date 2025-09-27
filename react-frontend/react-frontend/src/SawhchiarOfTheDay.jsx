import { useSawhchiarOfTheDay} from './useSawhchiarOfTheDay';

const intl = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
});

const SawhchiarOfTheDay = () => {
    const sawhchiarOfTheDay = useSawhchiarOfTheDay();

    if (!sawhchiarOfTheDay) {
        return <div>Loading...</div>;
    }

    return (
        <div className="sawhchiar-of-the-day">
            <h2>Sawhchiar of the Day</h2>
            <div>
                <div className="sawhchiar-of-the-day-info">
                    <h3>{sawhchiarOfTheDay.name}</h3>
                    <p>{sawhchiarOfTheDay.description}</p>
                    <p className='sawhchiar-of-the-day-price'>
                        From: {intl.format(Math.min(...Object.values(sawhchiarOfTheDay.sizes)))}
                    </p>
            </div>
            <img 
                className='sawhchiar-of-the-day-image'
                src={sawhchiarOfTheDay.image}
                alt={sawhchiarOfTheDay.name } />
            </div>
        </div>
    )
}

export default SawhchiarOfTheDay;