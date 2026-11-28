import { useEffect, useState } from "react";
import {
  ActionIcon,
  Button,
  Card,
  Flex,
  Image,
  SimpleGrid,
  Text,
} from "@mantine/core";

import Nav from "./Nav";
import Bascet from "./components/Bascket.tsx";
import AppContext from "./context/AppContext.tsx";

import loadingImg from "./img/loading.svg";
import minus from "./img/minus-button.svg";
import plus from "./img/plus-button.svg";
import cart from "./img/cart.svg";
import "./App.scss";

type Vegetable = {
  category: string;
  id: number;
  name: string;
  image: string;
  price: number;
};

type BasketState = {
  counts: Record<number, number>;
  itemIds: number[];
};

function App() {
  const [loading, setLoading] = useState<boolean>(false);
  const [vegetable, setVegetable] = useState<Vegetable[]>([]);

  const [basket, setBasket] = useState<BasketState>({
    counts: {},
    itemIds: [],
  });

  const [bascketVisible, setBascetvisible] = useState<boolean>(false);

  const toggleBascket = () => {
    setBascetvisible((prev) => !prev);
  };

  const changeVegetableCount = (id: number, delta: number) => {
    setBasket((prev) => {
      const count = Math.max(0, (prev.counts[id] ?? 0) + delta);

      return {
        counts: {
          ...prev.counts,
          [id]: count,
        },
        itemIds:
          count === 0
            ? prev.itemIds.filter((itemId) => itemId !== id)
            : prev.itemIds,
      };
    });
  };

  const changeCard = (id: number) => {
    setBasket((prev) => {
      const count = prev.counts[id] ?? 0;

      if (count === 0 || prev.itemIds.includes(id)) {
        return prev;
      }

      return {
        ...prev,
        itemIds: [...prev.itemIds, id],
      };
    });
  };

  const card = vegetable
    .filter((item) => basket.itemIds.includes(item.id))
    .map((item) => {
      const count = basket.counts[item.id] ?? 0;

      return {
        ...item,
        count,
        sumPrice: item.price * count,
      };
    });

  useEffect(() => {
    setLoading(true);

    async function loadVegetables() {
      try {
        const res = await fetch(
          "https://res.cloudinary.com/sivadass/raw/upload/v1535817394/json/products.json",
        );

        if (!res.ok) {
          throw new Error(`Ошибка запроса: ${res.status}`);
        }

        const data: Vegetable[] = await res.json();
        setVegetable(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    const timeoutId = setTimeout(() => {
      void loadVegetables();
    }, 1000);

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <>
      <Nav bascet={toggleBascket} total={card.length}/>

      {bascketVisible && (
        <AppContext.Provider value={card}>
          <Bascet changeVegetableCount={changeVegetableCount} />
        </AppContext.Provider>
      )}

      <h1>Catalog</h1>

      <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }} bg="#F3F5FA" data-testid="catalog-grid">
        {loading
          ? Array.from({ length: 8 }, (_, index) => (
              <Card key={index}>
                <Card.Section>
                  <Image src={loadingImg} />
                </Card.Section>
              </Card>
            ))
          : vegetable.map((item) => (
              <Card key={item.id}>
                <Card.Section>
                  <Image src={item.image} alt={item.name}/>
                </Card.Section>

                <Flex>
                  <Text>{item.name}</Text>

                  <Flex>
                    <ActionIcon
                      aria-label={`Уменьшить количество ${item.name}`}
                      data-view="active"
                      onClick={() => changeVegetableCount(item.id, -1)}
                    >
                      <Image src={minus} />
                    </ActionIcon>

                    <Text data-testid={`count-${item.id}`}>{basket.counts[item.id] ?? 0}</Text>

                    <ActionIcon
                      aria-label={`Увеличить количество ${item.name}`}
                      data-view="active"
                      onClick={() => changeVegetableCount(item.id, 1)}
                    >
                      <Image src={plus} />
                    </ActionIcon>
                  </Flex>
                </Flex>

                <Flex>
                  <span>${item.price}</span>

                  <Button
                    data-view="list__button"
                    rightSection={<Image src={cart}/>}
                    onClick={() => changeCard(item.id)}
                  >
                    Add to cart
                  </Button>
                </Flex>
              </Card>
            ))}
      </SimpleGrid>
    </>
  );
}

export default App;
