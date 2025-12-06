import MenuList from "../../globalFoodData";
import FoodCard from "./FoodCard/FoodCard";

interface Props extends React.PropsWithChildren {
  addFood: (foodData:FoodData) => void;
}

const Menu: React.FC<Props> = ({ addFood }) => {
  const selectFood = (foodData: FoodData) => {
    addFood(foodData)
  };

  return (
    <div className="rounded-md bg-sky-100 p-5 ">
      <h1 className="text-lg mb-3">Menu:</h1>
      <div className="flex flex-wrap gap-4">
        {MenuList.map((foodData) => (
          <FoodCard
            foodData={foodData}
            selectFood={() => selectFood(foodData)}
          />
        ))}
      </div>
    </div>
  );
};

export default Menu;