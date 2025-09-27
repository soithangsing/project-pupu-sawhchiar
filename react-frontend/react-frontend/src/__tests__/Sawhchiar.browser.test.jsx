import {render} from "vitest-browser-react";

import {expect, test} from "vitest";

import Sawhchiar from "../Sawhchiar";

test("alt text renders on Sawhchiar image", async () => {
    const name = "Curry Sawhchiar";
    const src = "https://picsum.photos/200";
    const screen = render(
        <Sawhchiar name={name} description="sawhchiar" image={src}/>
    );

    const img = await screen.getByRole("img");

    await expect.element(img).toBeInTheDocument();
    await expect.element(img).toHaveAttribute("alt", name);
    await expect.element(img).toHaveAttribute("src", src);
})