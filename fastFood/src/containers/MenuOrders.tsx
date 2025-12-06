import Menu from "../components/Menu/Menu";
import OrderList from "../components/OrderList/OrderList";
import { useState } from "react";

const MenuOrders = () => {
  const [orderList, SetOrderList] = useState<OrderType[]>([]);


  const addFood = (foodData: FoodData) => {
    const onlyTitle = orderList.map(order => order.title);

    if (onlyTitle.includes(foodData.title)) {
          const newOrderList = orderList.map((order) => {
            if (foodData.title === order.title) order.count++;
            return order;
          });
          SetOrderList(newOrderList);
    } else {
      SetOrderList([...orderList, {title: foodData.title, count: 1, price: foodData.price}])
    }
  }

  const delFood = (title: string) => {
    SetOrderList(orderList.filter(order => order.title !== title));
  }

    return (
      <div className="grid grid-cols-[1fr_1fr] gap-3">
        <OrderList orderList={orderList} delFood={delFood} />
        <Menu addFood={addFood} />
      </div>
    );
}

export default MenuOrders;