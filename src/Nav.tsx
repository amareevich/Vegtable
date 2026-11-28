import { Button, Image, Flex, Text, Badge } from "@mantine/core";
import navCart from "./img/navCart.svg";
import "./nav.scss";

type propsBascet = {
  bascet: () => void;
  total: number;
};

function Nav({ bascet, total }: propsBascet) {
  return (
    <>
      <nav className="navigation">
        <Flex>
          <Text>Vegtable</Text>
          <Button data-view="navigation__button">SHOP</Button>
        </Flex>
        <Flex>
          <Button
            data-view="navigation__button"
            rightSection={<Image src={navCart} />}
            onClick={bascet}
          >
            {total ? <Badge mr={10} >{total}</Badge> : null}
            Cart
          </Button>
        </Flex>
      </nav>
    </>
  );
}

export default Nav;
