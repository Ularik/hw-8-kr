import Menu from "../components/Menu/Menu";
import OrderList from "../components/OrderList/OrderList";
import { useState } from "react";

const MenuOrders = () => {
  const [orderList, SetOrderList] = useState<OrderType[]>([]);


  const addFood = (foodData: FoodData) => {
    orderList
  }
    return (
      <div className="grid grid-cols-[1fr_1fr] gap-3">
        <OrderList />
        <Menu addFood={addFood} />
      </div>
    );
}

export default MenuOrders;