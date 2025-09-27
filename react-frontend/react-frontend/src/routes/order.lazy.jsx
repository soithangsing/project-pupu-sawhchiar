import {useEffect,useState,useContext} from "react";
import { createLazyFileRoute } from "@tanstack/react-router";
import Sawhchiar from "../Sawhchiar";
import Cart from "../Cart";
import { CartContext } from "../contexts";

export const Route = createLazyFileRoute("/order")({
    component: Order,
})

const intl = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"});

function Order() {
    // const sawhchiarType = "chicken";
    // const sawhchiarSize = "M";

    const [sawhchiarTypes, setsawhchiarTypes] = useState([]);
    const [sawhchiarType, setSawhchiarType] = useState("chicken");
    const [sawhchiarSize, setSawhchiarSize] = useState("M");
    const [loading, setLoading] = useState(true);

    const [cart, setCart] = useContext(CartContext);

    async function checkout() {
        setLoading(true);

        await fetch("/api/order", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({cart})
        });

        setCart([]);
        setLoading(false);
    }

    let price, selectedSawhchiar;

    if (!loading) {
        selectedSawhchiar = sawhchiarTypes.find((sawhchiar) => sawhchiarType === sawhchiar.id);
    }

    useEffect(() => {
        fetchSawhchiarTypes();
    }, [])

    async function fetchSawhchiarTypes() {

        const sawhchiarRes = await fetch("/api/sawhchiar");
        const sawhchiarJson = await sawhchiarRes.json();
        setsawhchiarTypes(sawhchiarJson);

        /* ✅ Set default sawhchiarType to first item's id <-- Fix for TypeError: Cannot read properties of undefined (reading 'name')
        at Order (Order.jsx:100:49) */

        if(sawhchiarJson.length > 0) {
            setSawhchiarType(sawhchiarJson[0].id);
            }
        
        setLoading(false);
    }

    price = selectedSawhchiar?.sizes?.[sawhchiarSize] ?? 0;

    function addToCart() {
        setCart([...cart, {sawhchiar: selectedSawhchiar, size: sawhchiarSize, price} ])
    }

    return(
        <div className="order-page">
        <div className="order">
            <h2>Create Order</h2>

            <form action={addToCart}>
                <div>
                    <div>
                        <label htmlFor="sawhchiar-type" >Sawhchiar Type</label>
                        <select 
                            onChange={(e) => setSawhchiarType(e.target.value)}
                            name="sawhchiar-type" value={sawhchiarType} 
                        >
                            {
                                sawhchiarTypes.map((sawhchiar) => (
                                    <option key={sawhchiar.id} value={sawhchiar.id}>
                                        {sawhchiar.name}
                                    </option>
                                ))
                            }
                        </select>
                    </div>
                    <div>
                        <label htmlFor="sawhchiar-size" >Sawhchiar Size</label>
                        <div>
                            <span>
                                <input
                                    checked={sawhchiarSize === "S"}
                                    type="radio"
                                    name="sawhchiar-size"
                                    value="S"
                                    id="sawhchiar-size-s"
                                    onChange={(e) => setSawhchiarSize(e.target.value)}
                                /> 
                                <label htmlFor="sawhchiar-size-s">Small</label>
                            </span>
                            <span>
                                <input
                                    checked={sawhchiarSize === "M"}
                                    type="radio"
                                    name="sawhchiar-size"
                                    value="M"
                                    id="sawhchiar-size-m"
                                    onChange={(e) => setSawhchiarSize(e.target.value)}
                                />
                                <label htmlFor="sawhchiar-size-m">Medium</label>
                            </span>
                            <span>
                                <input
                                    checked={sawhchiarSize === "L"}
                                    type="radio"
                                    name="sawhchiar-size"
                                    value="L"
                                    id="sawhchiar-size-l"
                                    onChange={(e) => setSawhchiarSize(e.target.value)}
                                />
                                <label htmlFor="sawhchiar-size-l">Large</label>
                            </span>
                        </div>
                    </div>
                    <button type="submit">Add to Cart</button>
                </div>
                {loading ? (<h3> LOADING ...</h3>) : (
                <div className="order-sawhchiar">
                    <Sawhchiar 
                        name={selectedSawhchiar.name}
                        desc={selectedSawhchiar.description}
                        image={selectedSawhchiar.image}
                    />
                    <p>{intl.format(price)}</p>
                </div>
                ) }
            </form>
        </div>
            {
                loading ? <h2>Loading ...</h2> : <Cart cart={cart} checkout={checkout}/>
            }
        </div>
    )
}