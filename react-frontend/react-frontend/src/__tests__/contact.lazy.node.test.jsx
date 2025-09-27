import {render} from '@testing-library/react';
import {expect, test, vi} from 'vitest';
import createFetchMock from 'vitest-fetch-mock';
import { QueryClientProvider, QueryClient} from '@tanstack/react-query';
import {Route} from "../routes/contact.lazy";
import { userEvent } from '@testing-library/react';


const queryClient = new QueryClient();

const fetchMocker = createFetchMock(vi);
fetchMocker.enableMocks();

test("can submit contact form", async() => {
    fetchMocker.mockResponse(JSON.stringify({status: "ok"}));
    const screen = render(
        <QueryClientProvider client={queryClient}>
            <Route.options.component />
        </QueryClientProvider>
    );

    const nameInput = screen.getByPlaceholderText("Name");
    const emailInput = screen.getByPlaceholderText("Email");
    const msgTextArea = screen.getByPlaceholderText("Message");

    const testData = {
        name: "Brian",
        email: "brian.taylor@hatemail.com",
        message: "I love Pupu Sawhchiar!"
    };


await userEvent.type(nameInput, testData.name);
await userEvent.type(emailInput, testData.email);
await userEvent.type(msgTextArea, testData.message);

    // nameInput.value = testData.name;
    // emailInput.value = testData.email;
    // msgTextArea.value = testData.message;

    const btn = screen.getByRole("button");
    await userEvent.click(btn);
    // btn.click();

    const h3 = await screen.findByRole("heading", {level: 3});

    expect(h3.innerText).toContain("Submitted");

    const requests = fetchMocker.requests();
    expect(requests).toHaveLength(1);
    expect(requests[0].url).toBe("/api/contact");
    expect(fetchMocker).toHaveBeenCalledWith("/api/contact", {
        body: JSON.stringify(testData),
        headers: {"Content-Type": "application/json"},
        method: "POST",
    })
})
