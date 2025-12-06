interface Props extends React.PropsWithChildren {
  order: OrderType;
}

const Order: React.FC<Props> = ({ order }) => {
  return (
    <div>
      <p>{order.title}</p>
      <span>X: {order.count}</span>
      <p>{order.count * order.price} KGS</p>
    </div>
  );
};

export default Order;