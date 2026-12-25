import { createContext } from "react";

export type CardItem = {
  category: string;
  id: number;
  name: string;
  image: string;
  price: number;
  count: number;
  sumPrice: number;
};


const  AppContext = createContext<CardItem[]>([]);

export default AppContext;