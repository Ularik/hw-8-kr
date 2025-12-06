
interface Props extends React.PropsWithChildren {
    foodData: FoodData;
    selectFood: () => void;
}

const FoodCard: React.FC<Props> = ({ foodData, selectFood }) => {
  return (
    <div
      onClick={selectFood}
      className="shadow-md rounded-md p-3 grid grid-cols-[100px_1fr] gap-2 cursor-pointer bg-white"
    >
      <div className="w-full">
        <img
          className="size-full object-cover"
          src={foodData.image}
          alt={foodData.title}
        />
      </div>
      <div className="flex flex-col">
        <h3 className="font-semibold my-2">{foodData.title}</h3>
        <p className="text-sm mt-auto">Price: {foodData.price} KGS</p>
      </div>
    </div>
  );
};

export default FoodCard;