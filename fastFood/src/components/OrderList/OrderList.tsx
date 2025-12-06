import Order, { TotalPrice } from "./Order/Order";
import EmptyList from "./EmptyList/EmptyList";

interface Props extends React.PropsWithChildren {
  orderList: OrderType[];
  delFood: (title: string) => void;
}

const OrderList: React.FC<Props> = ({ orderList, delFood }) => {

    const totlaPrice = orderList.reduce((acc, order) => {
        acc += order.count * order.price;
        return acc;
    }, 0)

    const content = (
      <>
        {orderList.map((order, index) => (
          <>
            <Order order={order} deleteFood={() => delFood(order.title)} />
            {index === orderList.length - 1
                ? <TotalPrice totalPrice={totlaPrice} />
                : null
            }
          </>
        ))}
      </>
    );
    

    return (
      <div className="rounded-md bg-sky-50 basis-1 p-5">
        <h1 className="text-lg mb-2">Order details:</h1>
        <div
          className={`p-3 transition-all ${
            orderList.length ? "bg-white rounded-md" : ""
          }`}
        >
          {orderList.length ? content : <EmptyList />}
        </div>
      </div>
    );
}

export default OrderList;