import { Fragment, useContext } from "react";
import { ActionIcon, Flex, Image, Text, Divider } from "@mantine/core";
import AppContext from "../context/AppContext";
import "../styles/bascket.scss";
import minus from "../img/minus-button.svg";
import plus from "../img/plus-button.svg";
import cart_empty from "../img/cart_empty.svg";

type BascetProps = {
  changeVegetableCount: (id: number, delta: number) => void;
};

function Bascet({ changeVegetableCount }: BascetProps) {
  const card = useContext(AppContext);

  const sum = card.reduce((acc, item) => {
    return acc + item.sumPrice;
  }, 0);

  return (
    <Flex className="bascket" direction="column" role="region" aria-label="Корзина">
      {card.length === 0 ? (
        <Flex direction="column">
          <Image src={cart_empty} />
          <Text>You cart is empty!</Text>
        </Flex>
      ) : (
        <>
          {card.map((item) => (
            <Fragment key={item.id}>
               <Flex
              className="bascket__item"
              justify="space-between"
            >
              <Flex>
                <Image src={item.image} h={64} w={64} />

                <Flex direction="column" align="flex-start">
                  <Text>{item.name}</Text>
                  <Text>${item.price}</Text>
                </Flex>
              </Flex>

              <Flex>
                <ActionIcon
                  data-view="active"
                  onClick={() => changeVegetableCount(item.id, -1)}
                >
                  <Image src={minus} />
                </ActionIcon>

                <Text>{item.count}</Text>

                <ActionIcon
                  data-view="active"
                  onClick={() => changeVegetableCount(item.id, 1)}
                >
                  <Image src={plus} />
                </ActionIcon>
              </Flex>
            </Flex>
            <Divider my="md" ml="auto" color="#DEE2E6" size={1} w="80%" />
            </Fragment>
          ))}
          <Divider my="md" color="#DEE2E6" size={1} w="100%" />
          <Flex justify="space-between" w="100%">
            <Text>Total</Text>
            <Text>${sum}</Text>
          </Flex>
        </>
      )}
    </Flex>
  );
}

export default Bascet;
