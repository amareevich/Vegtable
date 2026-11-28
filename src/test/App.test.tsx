import { cleanup, render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MantineProvider } from "@mantine/core";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import App from "../App.tsx";

function renderApp() {
  return render(
    <MantineProvider>
      <App />
    </MantineProvider>,
  );
};

beforeEach(() => {
  vi.spyOn(globalThis, "fetch").mockImplementation(async () => {
    return new Response(
      JSON.stringify([
        {
          category: "vegetable",
          id: 1,
          name: "Tomato",
          price: 10,
          image: "tomato.png",
        },
      ]),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      },
    );
  });
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

test("отображает Catalog", () => {
  renderApp();
  expect(screen.getByTestId("catalog-grid")).toBeInTheDocument();
});

test("отображает кнопку в карточке товара", async () => {
  renderApp();

  const button = await screen.findByRole(
    "button",
    {
      name: "Add to cart",
    },
    { timeout: 1500 },
  );

  expect(button).toBeInTheDocument();
});

test("нажимает кнопку добавления товара", async () => {
  const user = userEvent.setup();

  renderApp();
  const button = await screen.findByRole(
    "button",
    {
      name: "Add to cart",
    },
    { timeout: 1500 },
  );

  expect(button).toBeInTheDocument();

  await user.click(button);
});

test("отображает картинку товара", async () => {
  renderApp();

  const image = await screen.findByRole(
    "img",
    { name: "Tomato" },
    { timeout: 1500 },
  );

  expect(image).toHaveAttribute("src", "tomato.png");
});

test("открывает корзину после нажатия на кнопку Cart" , async () => {
  renderApp();
  const user = userEvent.setup();
  const button = screen.getByRole("button", {name : "Cart"});
  await user.click(button);
  expect(await screen.findByRole("region", {name : "Корзина"})).toBeInTheDocument()
});


test("изменяет кол-во товара в карточке" , async () => {
  renderApp();

  const count = await screen.findByTestId("count-1", {}, {timeout: 1500});
  expect(count.textContent).toBe("0");

  const user = userEvent.setup();
  const plusButton = await screen.findByRole("button", {name: "Увеличить количество Tomato"}, {timeout: 1500});
  const minusButton = await screen.findByRole("button", {name: "Уменьшить количество Tomato"}, {timeout: 1500});

  await user.click(plusButton);
  expect(count.textContent).toBe("1");
  await user.click(minusButton);
  expect(count.textContent).toBe("0");

});