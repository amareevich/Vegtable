import { Image, Flex, Text, Badge } from "@mantine/core";
import navCart from "../img/navCart.svg";
import { MenuButton } from "./Button.tsx";
import { NavigationFlex } from "./NavigationFlex.tsx";

type propsBascet = {
  bascet: () => void;
  total: number;
};

function Nav({ bascet, total }: propsBascet) {
  return (
    <>
      <NavigationFlex >
        <Flex>
          <Text>Vegtable</Text>
          <MenuButton>SHOP</MenuButton>
        </Flex>
        <Flex>
          <MenuButton
            onClick={bascet}
            rightSection={<Image src={navCart} />}
          >
            {total ? <Badge mr={10}>{total}</Badge> : null}
            Cart
          </MenuButton>
        </Flex>
      </NavigationFlex>
    </>
  );
}

export default Nav;
