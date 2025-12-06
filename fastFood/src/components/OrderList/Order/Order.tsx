interface Props extends React.PropsWithChildren {
  order: OrderType;
  deleteFood: () => void;
}

const Order: React.FC<Props> = ({ order, deleteFood }) => {

  return (
    <div className="grid grid-cols-[1fr_1fr] p-2 border-b-2 border-gray-700">
      <p className="flex items-center">{order.title}</p>
      <div className="grid grid-cols-[1fr_auto]">
        <span className={order.count > 1 ? `font-semibold` : ""}>X: {order.count}</span>
        <div>
          <p className="inline-block">{order.count * order.price} KGS</p>
          <button
            onClick={deleteFood}
            className="px-4 cursor-pointer"
            type="button"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default Order;

interface TotalPriceProps extends React.PropsWithChildren {
  totalPrice: number;
}

export const TotalPrice: React.FC<TotalPriceProps> = ({ totalPrice }) => {
  return (
    <div className="grid grid-cols-[1fr_1fr] p-2">
      <p className="flex items-center">Totla price: </p>
      <p className="text-end">{totalPrice} KGS</p>
    </div>
  );
}
