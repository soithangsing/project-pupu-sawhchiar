import {render, cleanup} from "@testing-library/react";
import {expect, test, afterEach} from "vitest";
import Sawhchiar from "../Sawhchiar";

afterEach(cleanup);

test("alt text renders on Sawhchiar image", async () => {
    const name = "Curry Sawhchiar";
    const src = "https://picsum.photos/200";
    const screen = render(
        <Sawhchiar name={name} description="sawhchiar" image={src}/>
    );

    const img = screen.getByRole("img");
    expect(img.src).toBe(src);
    expect(img.alt).toBe(name);
})

test("to have a default image if none is provided", async() => {
    const screen = render(
        <Sawhchiar name="Dog Meat Sawhchiar" description="Sawhchiar made with Dog meat" />
    );

    const img = screen.getByRole("img");
    expect(img.src).not.toBe("");
})