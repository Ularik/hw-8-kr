import { useState } from "react";
import Order from "./Order/Order";


const OrderList = () => {

    return (
      <div className="rounded-md bg-sky-50 basis-1 p-5">
        <h1 className="text-lg mb-2">Order details:</h1>
        <div>
          {orderList.map((order) => (
            <Order order={order} />
          ))}
        </div>
      </div>
    );
}

export default OrderList;