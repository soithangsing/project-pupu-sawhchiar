import {expect, test, vi} from 'vitest';
import {renderHook, waitFor} from '@testing-library/react';
import createFetchMock from 'vitest-fetch-mock';
import { useSawhchiarOfTheDay } from '../useSawhchiarOfTheDay';

const fetchMocker = createFetchMock(vi);
fetchMocker.enableMocks();

const testSawhchiar = {
    id:"classic_sawhchiar",
    name: "Classic Sawhchiar",
    category: "Classic",
    description: "The original Pupu Sawhchiar recipe, with a perfect balance of sweet and savory flavors.",
    image: "/public/sawhchiars/classic_sawhchiar.jpg",
    size: {S: 5, M: 7, L: 9},
};

// function getSawhchiarOfTheDay() {
//     let sawhchiar;

//     function TestComponent() {
//         sawhchiar = useSawhchiarOfTheDay();
//         return null;
//     }

//     render(<TestComponent />);

//     return sawhchiar;
// }

test("gives null when first called", async() => {
    fetch.mockResponseOnce(JSON.stringify(testSawhchiar));
    const {result} = renderHook(() => useSawhchiarOfTheDay());
    expect(result.current).toBe(null);
})

test("to call the API and give back sawhchiar of the day", async() => {
    fetch.mockResponseOnce(JSON.stringify(testSawhchiar));
    const {result} = renderHook(() => useSawhchiarOfTheDay());
    await waitFor(() => {expect(result.current).toEqual(testSawhchiar)});
    expect(fetchMocker).toBeCalledWith("/api/sawhchiar-of-the-day");
});